// NoteEar: hears which piano key was just pressed, even while earlier ones still ring.
//
//  1. YIN pitch detection on a window that is only as long as the expected note needs.
//  2. A ringing note repeats every period, so subtracting the sound one period earlier
//     removes it. What is left is the newly pressed key.
//  3. The same subtraction leaves a short burst at every key press. That separates a key
//     pressed again from one that is only ringing on.
//  4. For two hands: take one or both wanted keys out of the sound and compare what is left.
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
  constructor(sr){this.sr=sr;this.hop=0.02;this.offset=()=>0;this.setRange(36,96);this.tune={};this.y=new Float32Array(4096);this.z=new Float32Array(4096);this.w=new Float32Array(4096);this.reset()}
  // lowest and highest key the current game can ask for
  setRange(lo,hi){this.lo=lo;this.hi=hi;this.fmin=hz(Math.max(33,lo-5));this.fmax=hz(Math.min(99,hi+8))}
  reset(){this.bad=null;this.newStep();this.calm=this.tb=undefined;this.ring=[];this.past={};this.oct=null;this.cand=null;this.t=null;this.quiet=0;this.burst=this.soft=this.rise=this.loud=this.jump=-9;this.base=.04;this.lv=[];this.level=0;this.heard=null}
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

  // ---------------------------------------------------------------- two hands
  // With two hands several keys sound together. The game knows which keys it waits for and which ones
  // were pressed before, so the question is only: did a wanted key join in?
  // newStep() starts a new moment. What sounds from then on is compared with how it was at the start.
  newStep(){this.t0=null;this.up=[];this.hit={t:-9,peak:0,rise:1,base:0};this.blows=0;this.press=-9;this.levels=[];this.leap={};this.seen={};this.low={};this.now={};this.past2={};this.odd={};this.since=undefined;this.min=undefined}
  freq(m){return hz(m)*Math.pow(2,(this.offset(m)+(this.tune[m]||0))/1200)}
  // Taking a key out over several of its periods at once tells it apart from its neighbours much better.
  many(f){return f/Math.max(1,Math.min(4,Math.floor(f*.0205)))}
  // the part of the sound that stays when these frequencies and all their overtones are taken out
  rest(x,list){
    const N=x.length,W=1536;if(!list.length)return 1;
    const y=this.cancel(x,N-W,list.map(f=>({f})),this.w);let e=0,q=1e-12;for(let i=N-W;i<N;i++){e+=y[i]*y[i];q+=x[i]*x[i]}
    return e/q/(1<<list.length);
  }
  // A key going down breaks the rhythm of the sound for a moment, even when its tone hides inside
  // another one: what is left after taking the known notes out jumps up for a few milliseconds.
  // Returns how strong the last such blow was.
  blow(x,t,list){
    const N=x.length,fresh=this.tb===undefined?1024:Math.min(1600,Math.max(128,Math.round((t-this.tb)*this.sr))),span=fresh+192;this.tb=t;
    let k=0;for(let i=N-512;i<N;i++)k+=x[i]*x[i];k=Math.sqrt(k/512);
    this.up=this.up.filter(v=>t-v[0]<.13);const rise=k/Math.min(1e9,...this.up.filter(v=>t-v[0]>.012).map(v=>v[1]));this.up.push([t,k]);
    let peak=0;
    if(list.length){const y=this.cancel(x,N-span,list.map(f=>({f})),this.w),n=1<<list.length;
      for(let b=N-128;b>=N-span;b-=64){let ey=0,ex=1e-12;for(let i=b;i<b+128;i++){ey+=y[i]*y[i];ex+=x[i]*x[i]}peak=Math.max(peak,ey/ex/n)}}
    const base=this.calm===undefined?peak:this.calm,h=this.hit;
    if(rise>1.15||list.length&&peak>Math.max(.05,2.2*base)){
      if(t-h.t>.05){h.peak=peak;h.rise=rise;h.base=base}else{h.peak=Math.max(h.peak,peak);h.rise=Math.max(h.rise,rise)}
      h.t=t;
    }else this.calm=base+(Math.min(peak,.5)-base)*.12;
    const log=(v,a,b)=>Math.log(Math.max(a,Math.min(b,v)));
    return t-h.t<.35?.4*log(h.peak/Math.max(h.base,.004),1,300)+2.6*log(h.rise,1,8):-1;
  }
  // wants: keys of this moment that were not heard yet, got: the ones already heard, prev: keys pressed
  // just before that may still ring. Returns a list of {note,f,t}; a wrong key comes with wrong:true
  // and the key it was pressed instead of, the right letter in another octave with octave:true.
  hands(x,t,wants,got,prev,gate=.006){
    const N=x.length;let e=1e-12;for(let i=N-1536;i<N;i++)e+=x[i]*x[i];const lvl=this.level=Math.sqrt(e/1536);this.t=t;
    if(!this.seen||this.t0===undefined)this.newStep();if(this.t0===null)this.t0=t;
    // how often a key went down since then: each time the sound gets louder
    this.levels=this.levels.filter(v=>t-v[0]<.2);const old50=this.levels.filter(v=>t-v[0]>.05).map(v=>v[1]);this.levels.push([t,lvl]);
    if(old50.length&&lvl>gate&&lvl>1.15*Math.min(...old50)&&t-this.press>.3){this.blows++;this.press=t}
    // a wrong key that was named may ring on, until the next key goes down
    if(this.bad&&this.press>this.bad.t){this.bad=null;this.odd={}}
    if(this.bad)prev=prev.concat(this.bad.n);
    const force=this.blow(x,t,prev.concat(got).filter((m,i,a)=>a.indexOf(m)===i).slice(-3).map(m=>this.freq(m)));
    if(lvl<gate){this.seen={};this.odd={};for(const w of wants){this.low[w]=0;this.past2[w]=[[t,0,0]]}this.min=0;return []}
    const all=wants.concat(got),F=all.map(m=>this.freq(m)),old=prev.filter((m,i)=>!all.includes(m)&&prev.indexOf(m)===i),Fo=old.map(m=>this.freq(m));
    // older notes that still ring are taken out too, but only if that explains something
    let R=[],r0=this.rest(x,F);const still=[];
    for(;;){if(r0<.05||R.length===old.length)break;let b=null,br=r0*.6;for(const f of Fo)if(!R.includes(f)){const r=this.rest(x,F.concat(R,f));if(r<br){br=r;b=f}}if(b===null)break;R.push(b);still.push(old[Fo.indexOf(b)]);r0=br}
    // a piano is never exactly in tune: try each wanted key a little lower and higher
    if(r0>.04&&r0<.5)for(let k=0;k<F.length;k++){const f0=F[k];for(const c of [-12,-8,-4,4,8,12]){const l=F.slice();l[k]=f0*Math.pow(2,c/1200);const r=this.rest(x,l.concat(R));if(r<r0){r0=r;F[k]=l[k]}}}
    // has anything new begun to sound since this moment was asked for?
    const u=this.rest(x,Fo)*e;if(this.min===undefined||u<this.min)this.min=u;
    if(u<1.3*this.min)this.since=undefined;else if(this.since===undefined&&u>3*this.min&&u>.1*e)this.since=t;
    const out=[];let claim=null;                       // the best explanation by a wrong key
    wants.forEach((w,i)=>{
      const g=F.filter((_,k)=>k!==i),gR=g.concat(R),rw=this.rest(x,gR);
      // 1. Without this key much more of the sound stays, and that part has grown since the moment
      //    began (otherwise it is only ringing on from before).
      const g1=g.concat(Fo.filter((_,k)=>!HIDES.includes(w-old[k]))),grown=Math.max(0,this.rest(x,g1)-this.rest(x,g1.concat(F[i])))*e;
      if(this.low[w]===undefined||grown<this.low[w])this.low[w]=grown;this.now[w]=grown;
      const plain=force>1.2&&rw/Math.max(r0,.002)>2.6&&rw>.05&&r0<.25&&grown>2.2*this.low[w]&&grown>.02*e;
      // 2. The key hides inside a note that still rings, or it was pressed again. Then the sound at its
      //    own overtones jumps up, together with a clear blow, while everything else stays as it was.
      const U=this.rest(x,g.concat(this.many(F[i])))*e,A=Math.max(0,this.rest(x,g)*e-U),h=this.past2[w]=(this.past2[w]||[]).filter(v=>t-v[0]<.12),was=h.filter(v=>t-v[0]>.04&&t-v[0]<.1);
      if(was.length&&force>=0){
        const lo=was.reduce((a,v)=>v[1]<a[1]?v:a),d=A-lo[1],dU=U-lo[2];
        if(A>1.9*lo[1]&&d>.1*e&&dU<.5*d&&force+4.4*Math.min(1.2,A/e)>4)this.leap[w]=[t,lo[1]];
        // a clear blow, and nothing is left over that another key could have made
        else if(force>2.2&&A>1.1*lo[1]&&A>.45*e&&d>.1*e&&dU<.1*e&&r0<.05)this.leap[w]=[t,.73*lo[1]];
      }
      const q=this.leap[w],jump=!!q&&t-q[0]<.1&&A>1.5*q[1]&&r0<.3;h.push([t,A,U]);
      // 3. An octave or a twelfth above another key of this moment: it can't be told apart, so believe it.
      const under=force>=0&&r0<.15&&!(this.bad&&this.bad.w===w)&&all.some((m,k)=>k!==i&&HIDES.includes(w-m)&&(got.includes(m)||this.seen[m]>=1));
      // 4. The third try in a row: nobody should be stuck on a key that is right but hard to hear. What
      //    sounds must still fit this key.
      const third=this.blows>2&&t-this.press<.35&&r0<.1&&all.concat(old).some(m=>HIDES.includes(w-m)&&!(this.bad&&this.bad.n===m));
      let ok=plain||jump||under||third,alt=null,sure=false,far=0,br=.35;
      // The right letter an octave too high has only every second overtone of this key. (That can't be
      // told while a lower note covers this key anyway.)
      if(ok&&!all.concat(still).some(m=>HIDES.includes(w-m))&&(br=this.rest(x,gR.concat(this.freq(w+12))))<1.6*r0+.012){ok=false;far=w+12}else br=.35;
      // If a neighbour of this key explains the sound better, that one was pressed instead.
      if(ok||!far&&r0>=.15&&lvl>gate*1.5){
        const left=(f,r)=>Math.max(r===undefined?this.rest(x,gR.concat(f)):r,this.rest(x,gR.concat(this.many(f)))),own=left(F[i]);
        if(own>.03){
          const near=[];for(const d of [-12,-5,-4,-3,-2,-1,1,2,3,4,5]){const n=w+d;if(!all.includes(n)){const f=this.freq(n);near.push([this.rest(x,gR.concat(f)),n,f])}}
          // (the octave below always fits a little better, so it has to fit much better)
          for(const c of near.sort((a,b)=>a[0]-b[0]).slice(0,3)){const r=left(c[2],c[0]);if(r<br&&(c[1]===w-12?own>.12&&r<own*.35:r<own*.6)){br=r;alt=c[1]}}
          // (an older note that is still fading says nothing against an octave)
          if(alt!==null&&!(under&&!plain&&!jump&&old.includes(alt))&&!(third&&br>.25*own)){
            ok=false;
            // and not one of its overtones (2 or 3 times as high), which would be a key of the other hand
            sure=br<own*.4&&own>.08&&[12,19].every(k=>this.rest(x,gR.concat(this.freq(alt+k)))>1.6*br+.012);
          }
        }
      }
      if(sure&&alt===w-12)far=alt;
      const odd=far||(sure?alt:0);if(odd&&!old.includes(odd)&&(!claim||br<claim.r))claim={w,n:odd,far,r:br};
      this.seen[w]=ok?(this.seen[w]||0)+1:Math.max(0,(this.seen[w]||0)-1);
      if(this.seen[w]>=3){
        out.push({note:w,f:F[i],t});
        // remember how far this key is from perfect tuning
        const c=1200*Math.log2(F[i]/hz(w))-this.offset(w);this.tune[w]=Math.max(-20,Math.min(20,.5*(this.tune[w]||0)+.5*c));
      }
    });
    // a wrong key has to be the best explanation for a while before the game says so
    if(claim&&this.since!==undefined&&t-this.since>.09&&force>=0&&!out.length){
      const {w,n,far}=claim,o=this.odd,k=o.n===n&&o.w===w?o.k+1:1;this.odd={n,w,k};
      if(k===8){
        // from here on the wanted key has to rise anew
        this.bad={n,w,t};this.blows=0;this.low[w]=this.now[w];
        out.push({note:n,f:this.freq(n),t,want:w,...(far?{octave:true}:{wrong:true})})}
    }
    return out;
  }
}
const HIDES=[12,19,24,28,31,34,36];
NoteEar.yin=yin;
return NoteEar;
});
