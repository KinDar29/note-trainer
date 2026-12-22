// NoteEar: hears which piano key was just pressed, even while earlier ones still ring.
//
//  1. YIN pitch detection on a window that is only as long as the expected note needs.
//  2. A ringing note repeats every period, so subtracting the sound one period earlier
//     removes it. What is left is the newly pressed key.
//  3. The same subtraction leaves a short burst at every key press. That separates a key
//     pressed again from one that is only ringing on.
(function(root,make){const m=make();if(typeof module==='object'&&module.exports)module.exports=m;else root.NoteEar=m})
(typeof self!=='undefined'?self:this,function(){
'use strict';
const hz=m=>440*Math.pow(2,(m-69)/12), midi=f=>69+12*Math.log2(f/440);

const D=new Float32Array(2600);
// YIN over x[from..to). Returns {f,q}: frequency and how un-periodic it is (0 = perfect).
function yin(x,from,to,sr,fmin,fmax,thr){
  const tmin=Math.max(2,Math.floor(sr/fmax)), tmax=Math.min(Math.ceil(sr/fmin)+2,(to-from)>>1,2590);
  const end=to-tmax;if(end-from<64||tmax<=tmin+2)return null;
  let sum=0;
  for(let t=1;t<=tmax;t++){
    let s=0;for(let i=from;i<end;i++){const d=x[i]-x[i+t];s+=d*d}
    sum+=s;D[t]=sum>0?s*t/sum:1;
  }
  for(let t=tmin;t<tmax;t++){
    if(D[t]<thr){
      while(t+1<tmax&&D[t+1]<D[t])t++;
      const a=D[t-1],b=D[t],c=D[t+1],den=a+c-2*b;
      return {f:sr/(t+(den>0?Math.max(-.5,Math.min(.5,(a-c)/(2*den))):0)),q:b};
    }
  }
  return null;
}

class NoteEar{
  constructor(sr){this.sr=sr;this.hop=0.02;this.offset=()=>0;this.setRange(36,96);this.y=new Float32Array(4096);this.z=new Float32Array(4096);this.w=new Float32Array(4096);this.reset()}
  // lowest and highest key the current game can ask for
  setRange(lo,hi){this.lo=lo;this.hi=hi;this.fmin=hz(Math.max(33,lo-5));this.fmax=hz(Math.min(99,hi+8))}
  reset(){this.ring=[];this.past={};this.oct=null;this.cand=null;this.t=null;this.quiet=0;this.burst=this.soft=this.rise=this.loud=this.jump=-9;this.base=.04;this.lv=[];this.level=0;this.heard=null}
  note(f){const x=midi(f),n=Math.round(x);return Math.round(x-this.offset(n)/100)}

  // out = x with the listed ringing notes removed, valid for samples [from..N)
  cancel(x,from,list,out){
    const N=x.length,per=list.map(r=>this.sr/r.f);
    let need=0;for(let i=1;i<per.length;i++)need+=Math.ceil(per[i])+4;
    let src=x;
    for(let i=0;i<per.length;i++){
      const k=Math.floor(per[i]),u=per[i]-k,start=Math.max(from-need,0);
      // 4-point interpolation of the sample one period earlier
      const a=-u*(1-u)*(2-u)/6,b=(1+u)*(1-u)*(2-u)/2,c=(1+u)*u*(2-u)/2,d=-(1+u)*u*(1-u)/6;
      for(let n=N-1;n>=start;n--){const j=n-k;out[n]=j<2?0:src[n]-(a*src[j+1]+b*src[j]+c*src[j-1]+d*src[j-2])}
      src=out;if(i+1<per.length)need-=Math.ceil(per[i+1])+4;
    }
    return out;
  }

  // x: newest samples (4096), t: time of the last sample in seconds, target: key the game waits for
  frame(x,t,target,gate=0.006){
    const N=x.length,sr=this.sr,has=target!==null&&target!==undefined;
    const fresh=this.t===null?N:Math.min(N,Math.max(128,Math.round((t-this.t)*sr)));this.t=t;
    let e=0;for(let i=N-1024;i<N;i++)e+=x[i]*x[i];
    const lvl=this.level=Math.sqrt(e/1024);
    if(lvl<gate){this.heard=null;if(++this.quiet>=2){this.ring=[];this.past={};this.oct=null;this.cand=null;this.lv=[]}return null}
    this.quiet=0;
    const ring=this.ring=this.ring.filter(r=>t-r.t<3),cur=ring[ring.length-1],last=ring.slice(-3).reverse();

    const P=sr/hz(has?target:this.lo), Ls=Math.round(Math.max(1100,Math.min(N,6.5*P)));
    const fmin=Math.max(this.fmin,sr/(Ls*.45));
    const a=yin(x,N-Ls,N,sr,fmin,this.fmax,.15), n=a?this.note(a.f):null;
    this.heard=n;

    let r=null,rf=0,ratio=0,all=0;
    if(cur){
      const span=Math.min(N-1600,fresh+192), from=Math.max(0,N-Math.max(Ls,span));
      const y=this.cancel(x,from,[cur],this.y), z=last.length>1?this.cancel(x,from,last,this.z):y;
      let peak=0;
      for(let b=N-128;b>=N-span;b-=64){
        let ey=0,ez=0,ex=1e-9;for(let i=b;i<b+128;i++){ey+=y[i]*y[i];ez+=z[i]*z[i];ex+=x[i]*x[i]}
        const v=Math.min(ey/2,ez/(1<<last.length))/ex;if(v>peak)peak=v;
      }
      this.pk=peak;
      const young=t-cur.t<.12;
      if(!young&&peak>Math.max(.08,this.base*1.8))this.soft=t;
      if(!young&&peak>Math.max(.10,this.base*3))this.burst=t;
      else this.base+=(Math.min(peak,.3)-this.base)*.15;
      let ey=0,ez=0,ex=1e-9;for(let i=N-512;i<N;i++){ey+=y[i]*y[i];ez+=z[i]*z[i];ex+=x[i]*x[i]}
      ratio=ey/(2*ex);all=Math.min(ratio,ez/(ex*(1<<last.length)));
      // forget older notes that no longer sound: removing them as well changes nothing
      if(ring.length>1&&t-this.burst>.05){
        for(const q of ring.slice(0,-1)){
          let gone=ratio<.05;
          if(!gone){const w=this.cancel(x,N-512,[cur,q],this.w);let ew=0;for(let i=N-512;i<N;i++)ew+=w[i]*w[i];gone=ew/(4*ex)>.6*ratio}
          q.off=gone?(q.off||0)+1:0;
        }
        this.ring=ring.filter(q=>{const keep=q===cur||!(q.off>1);if(!keep)this.past[q.n]=t;return keep});
      }
      if(ratio>.04){
        const c=yin(y,N-Ls,N,sr,fmin,this.fmax,.2);if(c){r=this.note(c.f);rf=c.f}
        if(last.length>1&&all>.03&&(r===null||ring.some(q=>q.n===r))){
          const d=yin(z,N-Ls,N,sr,fmin,this.fmax,.25);if(d){r=this.note(d.f);rf=d.f}
        }
      }
    }
    // has the sound just become louder? (needed before a ringing key counts as pressed again)
    let sh=0;for(let i=N-512;i<N;i++)sh+=x[i]*x[i];sh=Math.sqrt(sh/512);
    this.lv=this.lv.filter(v=>t-v[0]<.13);
    const up=this.lv.length?sh/Math.min(...this.lv.map(v=>v[1])):1;
    if(up>1.7)this.rise=t;if(up>2.2)this.loud=t;if(up>2.6)this.jump=t;
    this.lv.push([t,sh]);

    if(this.dbg)Object.assign(this.dbg,{n,r,ratio,all,peak:this.pk,base:this.base,b:t-this.soft<.13,ri:t-this.rise<.1});
    // a key one or two octaves (or a twelfth) above a ringing key hides inside it:
    // its press makes the rest of the ringing note relatively weaker
    let hidden=false;
    if(has&&cur&&ratio<.2){
      const k=Math.round(hz(target)/cur.f*1000)/1000,m=Math.round(k);
      if(m>=2&&m<=4&&Math.abs(k/m-1)<.02){
        const w=this.cancel(x,N-1024,[{f:cur.f*m}],this.w);let ew=0,ex=1e-9;for(let i=N-1024;i<N;i++){ew+=w[i]*w[i];ex+=x[i]*x[i]}
        const v=ew/(2*ex);
        if(this.oct&&this.oct.n===target&&this.oct.c===cur.n){
          if(v<.55*this.oct.v&&t-this.soft<.2)hidden=true;
          else if(t-this.soft>.13)this.oct.v+=(v-this.oct.v)*.3;
        }else this.oct={n:target,c:cur.n,v};
      }
    }
    // seen fading a moment ago: only a fresh burst makes it a new press
    const fresh2=t-this.soft<.13, faded=m=>t-(this.past[m]||-9)<1.2&&!fresh2;
    const rings=m=>ring.some(q=>q.n===m)||faded(m), busy=ring.length>1||Object.values(this.past).some(q=>t-q<.25),
      again=!!cur&&t-cur.t>.13&&((t-this.soft<.13&&t-this.rise<.1)||(!busy&&t-this.jump<.1));
    let c=null,f=0;
    if(has){
      if(n===target&&((!rings(n)&&(!cur||all>.04))||(again&&all<.3&&ring.some(q=>q.n===n)))){c=n;f=a.f}
      else if(r===target&&((!rings(r)&&all>.07)||(ring.some(q=>q.n===r)&&again&&all<.15)))c=r;
      else if(hidden)c=target;
    }
    if(c===null&&(!cur||t-this.burst<.3||t-this.soft<.2)){
      if(n!==null&&!rings(n)&&(!cur||all>.08)){c=n;f=a.f}
      else if(r!==null&&!rings(r)&&all>.25)c=r;
      // the previous key pressed once more although another one is expected
      else if(n!==null&&cur&&n===cur.n&&n!==target&&t-cur.t>.2&&!busy&&all<.3&&t-this.soft<.2&&t-this.loud<.2){c=n;f=a.f}
    }
    if(c===null){if(this.cand&&++this.cand.gap>1)this.cand=null;return null}
    if(!this.cand||this.cand.n!==c)this.cand={n:c,k:0,t0:t,f:0,gap:0,fs:[]};
    const k=this.cand;k.k++;k.gap=0;if(f)k.f=f;
    {const g=f||rf;if(g){k.fs.push(g);if(k.fs.length>4)k.fs.shift()}}
    const lone=!cur||ratio<.04||ratio>.9;
    const lo=Math.min(...k.fs),hi=Math.max(...k.fs);
    const steady=k.fs.length>3&&hi/lo<(lone?1.004:1.03)&&Math.abs(midi((lo+hi)/2)-this.offset(c)/100-c)<(lone?.4:.45);
    if(c===target?k.k>=2:(k.k>=4&&t-k.t0>=.07&&steady)){
      const ev={note:c,f:k.f||hz(c)*Math.pow(2,this.offset(c)/1200),t};
      delete this.past[c];this.oct=null;this.ring=ring.filter(q=>q.n!==c);this.ring.push({n:c,f:ev.f,t});
      if(this.ring.length>4)this.ring.shift();
      this.cand=null;this.burst=this.soft=this.rise=this.loud=this.jump=-9;this.base=.04;this.lv=[];
      return ev;
    }
    return null;
  }
}
NoteEar.yin=yin;
return NoteEar;
});
