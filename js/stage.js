// The playing screen: five wires, birds as notes, and Muning the cat.
(function(root){
'use strict';
const Songs=root.Songs,Art=root.Art,Glyphs=root.Glyphs,judge=root.Judge;
const INK=Art.INK, LETTERS='CDEFGAB';
const COLOR=['#e0343f','#e86f12','#b98a00','#2f9a49','#0c8d9d','#2b67d9','#8548cf'];
const PLAIN='#24365f', HAND={r:'255,190,40',l:'60,165,245'};   // the glow of the right hand and of the left hand
const GAP=d=>d<=.25?2.9:d<=.5?3.3:d<=.75?3.8:d<=1?4:d<=1.5?4.6:d<=2?5.2:d<=3?6:6.8;
const third=d=>Math.abs(d*3-Math.round(d*3))<.02&&Math.abs(d*4-Math.round(d*4))>.02;     // one note of a triplet
const GATE=5.4;                       // where Muning waits, in wire gaps from the left
const paths={};const path=n=>paths[n]||(paths[n]=new Path2D(Glyphs[n].d));
const calm=()=>root.matchMedia&&root.matchMedia('(prefers-reduced-motion: reduce)').matches;
const shade=(hex,k)=>{const v=parseInt(hex.slice(1),16),f=c=>Math.max(0,Math.min(255,Math.round(k<0?c*(1+k):c+(255-c)*k)));return `rgb(${f(v>>16)},${f(v>>8&255)},${f(v&255)})`};
const pics={};
function pic(key,src){if(!pics[key]){const i=new Image();i.src=Art.uri(src);pics[key]=i}return pics[key]}
const ready=i=>i.complete&&i.naturalWidth?Promise.resolve():new Promise(r=>{i.onload=i.onerror=()=>r()});
const letter=n=>LETTERS[((n.step%7)+7)%7];

class Stage{
  constructor(canvas){this.cv=canvas;this.c=canvas.getContext('2d');this.game=null;this.fly=[];this.W=this.H=this.frames=0}
  // loads the pictures of a place ahead of time, so a round opens at once
  static warm(id){for(const p of ['sky','far','near'])pic(id+p[0],Art.scene(id,p));if(Art.SCENES[id].top)pic(id+'t',Art.scene(id,'top'));for(const p of ['sleep','sit','crouch','pounce','dizzy'])pic('cat'+p,Art.cat(p))}
  async setScene(id){
    this.scene=id;const s=Art.SCENES[id];this.dark=!!s.dark;
    this.im={sky:pic(id+'s',Art.scene(id,'sky')),far:pic(id+'f',Art.scene(id,'far')),near:pic(id+'n',Art.scene(id,'near')),top:s.top?pic(id+'t',Art.scene(id,'top')):null};
    for(const p of ['sleep','sit','crouch','pounce','dizzy'])pic('cat'+p,Art.cat(p));
    await Promise.all([...Object.values(this.im).filter(Boolean),...['sleep','sit','crouch','pounce','dizzy'].map(p=>pics['cat'+p])].map(ready));
    // paint again even when the size and the range of notes are the same as in the round before
    this.key='';this.layout();
  }
  layout(){
    const r=this.cv.getBoundingClientRect();if(!r.width||!r.height||!this.im)return;
    const d=Math.min(root.devicePixelRatio||1,2.5),W=r.width,H=r.height,g=this.game;
    const grand=g&&g.clef==='grand';
    let hi=grand?38:g&&g.clef==='bass'?26:38,lo=grand?0:g&&g.clef==='bass'?18:30;
    if(g&&!grand)for(const n of g.notes){hi=Math.max(hi,n.step);lo=Math.min(lo,n.step)}
    const key=[W,H,d,hi,lo,grand,this.scene].join();if(key===this.key&&this.W)return;this.key=key;
    this.W=W;this.H=H;this.d=d;this.cv.width=Math.round(W*d);this.cv.height=Math.round(H*d);
    // room above for Muning and wings, below for the letter
    const up=5.2,down=2.9,span=grand?(38-30)/2+5.4+4+2.4:(hi-lo)/2;
    const S=this.S=Math.max(9,Math.min(W/(W>H?26:20),H/(span+up+down),34));
    const free=H-(span+up+down)*S;
    if(grand){this.yT=free*.5+(up+1)*S+4*S;this.yB=this.yT+5.4*S+4*S}
    else{this.yT=this.yB=free*.5+up*S+(hi-(g&&g.clef==='bass'?18:30))/2*S}
    // where the letters go: one row under the lowest bird of each staff
    this.yLow=this.yT+Math.max(0,((g&&g.clef==='bass'?18:30)-lo)/2)*S;
    // the still part of the scenery is painted once
    const mk=()=>{const k=document.createElement('canvas');k.width=this.cv.width;k.height=this.cv.height;return k};
    const cover=(k,im,y)=>{const x=k.getContext('2d'),q=Math.max(k.width/1200,k.height/700);x.drawImage(im,(k.width-1200*q)/2,y==='top'?0:k.height-700*q,1200*q,700*q)};
    this.back=mk();cover(this.back,this.im.sky);cover(this.back,this.im.far);
    const q=this.q=Math.max(this.cv.width/1200,this.cv.height/700);
    this.nearCv=document.createElement('canvas');this.nearCv.width=Math.round(1200*q);this.nearCv.height=this.cv.height;
    // one pixel wider than the strip, so its edges leave no line where strips meet
    this.nearCv.getContext('2d').drawImage(this.im.near,-1,this.cv.height-700*q,this.nearCv.width+2,700*q);
    if(this.im.top){const h=Math.min(this.cv.height*.24,190*q),k=h/190;this.topCv=document.createElement('canvas');this.topCv.width=Math.round(1200*k);this.topCv.height=Math.round(h);this.topCv.getContext('2d').drawImage(this.im.top,-1,0,this.topCv.width+2,700*k)}else this.topCv=null;
  }
  // with two staves each has its own row of letters
  row(n){if(!this.game||this.game.clef!=='grand')return this.yLow;const b=n.clef==='bass';return b?this.yB+1.2*this.S:this.yT+(this.game.low||0)*this.S}
  y(n){const b=n.clef==='bass';return (b?this.yB:this.yT)-(n.step-(b?18:30))/2*this.S}
  glyph(name,x,y,k,color){const c=this.c,u=this.S/250*(k||1);c.save();c.translate(x,y);c.scale(u,-u);c.fillStyle=color||INK;c.fill(path(name));c.restore()}

  // ------------------------------------------------ one bird sitting on the wires
  bird(n,x,o){
    const c=this.c,S=this.S,y=this.y(n),b=n.clef==='bass',mid=b?22:34,up=n.step<mid,base=b?this.yB:this.yT;
    const col=o.color,hollow=n.dur>=2;
    c.lineCap='round';
    // short extra wires above or below the five
    c.strokeStyle=INK;c.lineWidth=Math.max(1.3,S*.11);
    for(let s=(b?18:30)-2;s>=n.step;s-=2){const ly=base-(s-(b?18:30))/2*S;c.beginPath();c.moveTo(x-1.25*S,ly);c.lineTo(x+1.25*S,ly);c.stroke()}
    for(let s=(b?26:38)+2;s<=n.step;s+=2){const ly=base-(s-(b?18:30))/2*S;c.beginPath();c.moveTo(x-1.25*S,ly);c.lineTo(x+1.25*S,ly);c.stroke()}
    if(o.halo){const r=S*(1.75+.12*Math.sin(o.time*4.5)),g=c.createRadialGradient(x,y,S*.5,x,y,r),q=HAND[o.halo];g.addColorStop(0,`rgba(${q},.95)`);g.addColorStop(.62,`rgba(${q},.5)`);g.addColorStop(1,`rgba(${q},0)`);c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
    const sx=x+(up?.62:-.62)*S,midY=base-2*S,end=n.dur<4?(up?Math.min(y-3.3*S,Math.abs(n.step-mid)>7?midY:1e9):Math.max(y+3.3*S,Math.abs(n.step-mid)>7?midY:-1e9)):y;
    if(n.dur<4){
      c.strokeStyle=col;c.lineWidth=Math.max(1.6,S*.14);c.beginPath();c.moveTo(sx,y+(up?-.12:.12)*S);c.lineTo(sx,end);c.stroke();
      const tr=third(n.dur);
      if(tr?n.dur<.6:n.dur<1)this.glyph((n.dur<.5&&!tr?'flag16':'flag8')+(up?'Up':'Down'),sx-(up?.05:.05)*S,end,1,col);
      if(tr){c.fillStyle=col;c.font=`italic 800 ${1.15*S}px Grandstander, sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText('3',sx,end+(up?-.75:.85)*S)}
    }
    const acc=n.acc>0?'sharp':n.acc<0?'flat':n.nat?'natural':null;
    if(acc)this.glyph(acc,x-(up?1.95:2.15)*S,y,1.08,col);
    if(n.dur===1.5||n.dur===.75||n.dur===3){c.fillStyle=col;c.beginPath();c.arc(x+1.3*S,y-(n.step%2===0?.28*S:0),S*.17,0,7);c.fill()}
    // body, then face and wing turned to the open side
    const dir=up?-1:1;
    c.save();c.translate(x,y);
    c.fillStyle=shade(col,-.25);c.beginPath();c.moveTo(-dir*.45*S,-.08*S);c.lineTo(-dir*1.02*S,-.32*S);c.lineTo(-dir*.96*S,.1*S);c.closePath();c.fill();
    c.fillStyle='#ffab1f';c.beginPath();c.moveTo(dir*.55*S,-.3*S);c.lineTo(dir*1.08*S,-.1*S);c.lineTo(dir*.6*S,.1*S);c.closePath();c.fill();
    c.save();c.rotate(-.34);c.beginPath();
    if(hollow){c.ellipse(0,0,.68*S,.47*S,0,0,7);c.fillStyle='#fff';c.fill();c.strokeStyle=col;c.lineWidth=.19*S;c.stroke()}
    else{c.ellipse(0,0,.74*S,.55*S,0,0,7);c.fillStyle=col;c.fill()}
    c.restore();
    c.fillStyle=hollow?shade(col,.35):shade(col,-.28);c.beginPath();c.ellipse(-dir*.17*S,.12*S,.27*S,.16*S,dir*.35,0,7);c.fill();
    c.fillStyle='#fff';c.beginPath();c.arc(dir*.32*S,-.17*S,.185*S,0,7);c.fill();
    c.fillStyle=INK;if(o.blink){c.fillRect(dir*.32*S-.17*S,-.2*S,.34*S,.07*S)}else{c.beginPath();c.arc(dir*.36*S,-.17*S,.105*S,0,7);c.fill()}
    c.restore();
    if(o.letter){
      const ly=Math.min(this.H-S*.95,Math.max(this.row(n),y)+(o.big?2.05:1.95)*S),r=(o.big?.98:.8)*S,text=o.letter;
      c.font=`700 ${(o.big?1.35:1.08)*S*(text.length>2?.78:1)}px Grandstander, sans-serif`;c.textAlign='center';c.textBaseline='middle';
      const w=Math.max(r,c.measureText(text).width/2+.35*S);
      c.fillStyle=o.color;c.beginPath();c.ellipse(x,ly,w,r,0,0,7);c.fill();c.fillStyle='#fff';c.fillText(text,x,ly+.1*S);
    }
  }
  flying(f,time){
    const c=this.c,S=this.S,t=(time-f.t0)/f.life,e=1-Math.pow(1-t,2);
    const x=f.x+f.dx*e*S*7,y=f.y-e*S*(6.5+f.h*2.5)+Math.sin(t*9+f.h*5)*S*.35,k=(1+.5*t),flap=Math.sin((time-f.t0)*26+f.h*6);
    c.save();c.globalAlpha=t>.7?(1-t)/.3:1;c.translate(x,y);c.scale((f.dx<0?-1:1)*k,k);c.rotate(-.25);
    c.fillStyle=shade(f.color,-.25);c.beginPath();c.moveTo(-.5*S,0);c.lineTo(-1.15*S,-.3*S);c.lineTo(-1.1*S,.2*S);c.closePath();c.fill();
    c.fillStyle='#ffab1f';c.beginPath();c.moveTo(.6*S,-.26*S);c.lineTo(1.12*S,-.08*S);c.lineTo(.6*S,.12*S);c.closePath();c.fill();
    c.fillStyle=f.color;c.beginPath();c.ellipse(0,0,.76*S,.54*S,0,0,7);c.fill();
    c.fillStyle='#fff';c.beginPath();c.arc(.36*S,-.15*S,.18*S,0,7);c.fill();c.fillStyle=INK;c.beginPath();c.arc(.4*S,-.15*S,.1*S,0,7);c.fill();
    c.fillStyle=shade(f.color,.25);c.beginPath();c.moveTo(.22*S,-.12*S);c.quadraticCurveTo(-.1*S,(-1.35*flap-.2)*S,-.75*S,(-1.15*flap)*S);c.quadraticCurveTo(-.5*S,-.1*S,-.3*S,.1*S);c.closePath();c.fill();
    c.restore();
  }
  cat(pose,x,feet,h){const im=pics['cat'+pose];if(im&&im.naturalWidth)this.c.drawImage(im,x,feet-h*.96,h*160/130,h)}

  draw(time){
    const g=this.game,c=this.c;if(!g||!this.im)return;this.layout();if(!this.W)return;
    const S=this.S,W=this.W,H=this.H,d=this.d,still=calm();
    c.setTransform(1,0,0,1,0,0);c.drawImage(this.back,0,0);
    const roll=still?0:Math.round(g.cam*S*d*.22),nw=this.nearCv.width;
    let nx=-(((roll%nw)+nw)%nw)-(this.cv.width<nw&&roll===0?(nw-this.cv.width)/2|0:0);
    for(;nx<this.cv.width;nx+=nw)c.drawImage(this.nearCv,nx,0);
    if(this.topCv){const tw=this.topCv.width;let tx=-(((Math.round(roll*.6)%tw)+tw)%tw);for(;tx<this.cv.width;tx+=tw)c.drawImage(this.topCv,tx,0)}
    c.setTransform(d,0,0,d,0,0);
    const X=u=>(u-g.cam)*S;                          // place on the wire -> place on the screen
    const staves=g.clef==='grand'?[[this.yT,'treble'],[this.yB,'bass']]:[[this.yT,g.clef||'treble']];
    const y0=staves[0][0]-4*S,y1=staves[staves.length-1][0];
    // a pale haze keeps the wires easy to read in every place
    const a=y0-3.6*S,b=y1+3.9*S,m=c.createLinearGradient(0,a,0,b),w=this.dark?.95:.88;
    m.addColorStop(0,'rgba(255,255,255,0)');m.addColorStop(.17,`rgba(255,255,255,${w})`);m.addColorStop(.84,`rgba(255,255,255,${w})`);m.addColorStop(1,'rgba(255,255,255,0)');
    c.fillStyle=m;c.fillRect(0,a,W,b-a);
    // the five wires on their pole
    for(const [yb,clef] of staves){
      c.strokeStyle=INK;c.lineWidth=Math.max(1.3,S*.11);
      for(let i=0;i<5;i++){c.beginPath();c.moveTo(.35*S,yb-i*S);c.lineTo(W,yb-i*S);c.stroke()}
      const cx=(g.hands?1.5:.95)*S;if(clef==='bass')this.glyph('fClef',cx,yb-3*S);else this.glyph('gClef',cx,yb-1*S);
    }
    c.fillStyle='#7d5530';c.fillRect(0,y0-1.1*S,.42*S,y1-y0+2.2*S);
    c.fillStyle='#e9eef6';for(const [yb] of staves)for(let i=0;i<5;i++){c.beginPath();c.arc(.42*S,yb-i*S,.2*S,0,7);c.fill()}
    if(g.hands)for(const [yb,clef] of staves){
      const l=clef==='bass',x=.8*S,y=yb-2*S,r=.68*S;c.fillStyle=`rgb(${HAND[l?'l':'r']})`;c.strokeStyle=INK;c.lineWidth=Math.max(1.4,S*.1);c.beginPath();c.arc(x,y,r,0,7);c.fill();c.stroke();
      c.fillStyle=INK;c.font=`800 ${.95*S}px Grandstander, sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(l?'L':'R',x,y+.07*S);
    }
    // birds
    const n=g.notes,i=g.i,shake=time-g.shakeT<.35?Math.sin((time-g.shakeT)*70)*S*.22*(1-(time-g.shakeT)/.35):0;
    for(let k=Math.min(n.length-1,i+(g.hands?32:18));k>=i;k--){
      let x=X(n[k].x);if(x>W+3*S||g.write&&x<4.6*S)continue;const next=!g.over&&(g.hands?n[k].mo===n[i].mo:k===(g.write?n.length-1:i));
      // a thin rope joins two birds that belong to the same moment
      if(g.hands&&k>i&&n[k-1].mo===n[k].mo){const q=next&&g.moving?Math.max(x,(GATE-.1)*S):x;c.strokeStyle='rgba(27,42,73,.3)';c.lineWidth=Math.max(1.5,S*.16);c.setLineDash([S*.32,S*.26]);c.beginPath();c.moveTo(q,this.y(n[k]));c.lineTo(q,this.y(n[k-1]));c.stroke();c.setLineDash([])}
      if(next&&g.moving)x=Math.max(x,(GATE-.1)*S);
      const help=g.help(k);
      this.bird(n[k],x+(next?shake:0),{color:help.color?COLOR[((n[k].step%7)+7)%7]:PLAIN,halo:next?n[k].hand||'r':null,time,letter:help.letter?g.name(n[k]):null,big:next,blink:(time*.9+k*.37)%3.1<.12});
    }
    if(g.ghost&&time-g.ghost.t<1.5){c.globalAlpha=.5*Math.min(1,(1.5-(time-g.ghost.t))*2);this.bird(g.ghost.n,X(n[i]?n[i].x:g.cam+8)-2.7*S,{color:'#7c879e',time,letter:g.name(g.ghost.n)});c.globalAlpha=1}
    // Muning sits on the top wire, just past the clef
    const near=n[i]?X(n[i].x)/S-GATE:9,h=Math.min(4.5*S,y0-4),feet=y0+.1*S;
    if(h>16&&g.type!=='check'&&g.type!=='cal'&&g.type!=='write'){
      const pose=g.over?(g.won?'dizzy':'sit'):!g.moving?'sleep':near<2.6?'pounce':'crouch';
      this.cat(pose,2.7*S+(pose==='pounce'?Math.sin(time*16)*S*.08:0),feet,h);
      if(pose==='sleep'){c.fillStyle=INK;for(let z=0;z<3;z++){const q=(time*.45+z/3)%1;c.globalAlpha=(1-q)*.8;c.font=`700 ${(.7+.5*q)*S}px Grandstander, sans-serif`;c.fillText('z',2.7*S+h*1.12+q*S*1.1,feet-h*.62-q*S*1.7)}c.globalAlpha=1}
    }
    this.fly=this.fly.filter(f=>time-f.t0<f.life);for(const f of this.fly)this.flying(f,time);
    this.frames++;                                  // lets a test see that the picture is alive
  }
}

// ---------------------------------------------------------------- one round of play
class Game{
  // o: type, clef, moving, speed(t) in wire gaps per second, hearts, letters, colors, seconds, more(), count
  constructor(stage,o,ui){
    Object.assign(this,{type:'song',clef:'treble',moving:false,hearts:0,letters:false,colors:false,seconds:0,name:n=>letter(n)},o);
    this.stage=stage;this.ui=ui;this.notes=[];this.keys=[];this.i=0;this.cam=-1e9;this.end=0;this.left=this.hearts;
    this.freed=0;this.clean=0;this.streak=0;this.best=0;this.tries={};this.t=0;this.last=null;this.forgiven=-9;
    this.lost=0;this.mos=0;this.pairs=0;this.together=0;this.first=null;this.odd=[];this.low=0;
    this.shakeT=-9;this.ghost=null;this.over=false;this.won=false;this.paused=true;this.hold=0;this.late=0;this.quiet=0;this.titles=[];
  }
  add(list,title){
    let x=this.notes.length?this.end+(title?5.5:0):0;
    if(title)this.titles.push({at:this.notes.length,title});
    // two hands: birds of one moment sit above each other
    if(this.hands){
      list.forEach((n,k)=>{
        if((!k||list[k-1].mo!==n.mo)&&list.slice(k,k+2).some(q=>q.mo===n.mo&&(q.acc||q.nat)))x+=.8;
        this.notes.push({...n,mo:this.mos+n.mo,x});this.keys.push(n.m);if(n.gap)x+=GAP(n.gap);else this.pairs++;
      });
      if(list.length)this.mos+=list[list.length-1].mo+1;
    }else list.forEach((n,k)=>{if(n.acc||n.nat)x+=.8;const clef=n.clef||(this.clef==='grand'?(n.m<60?'bass':'treble'):this.clef);this.notes.push({...n,clef,x});this.keys.push(n.m);x+=GAP(n.dur)});
    this.end=x;
    if(this.clef==='grand')for(const n of this.notes)if(n.clef!=='bass')this.low=Math.max(this.low,Math.min(2,(30-n.step)/2));
    if(this.cam<-1e8&&this.notes.length)this.cam=this.moving?this.notes[0].x-this.lead()-6:this.notes[0].x-this.anchor()-7;
  }
  units(){return this.stage.W?this.stage.W/this.stage.S:22}
  anchor(){return Math.min(9.4,this.units()*.42)}
  lead(){return this.units()*.66}
  // letters and colours for bird k; after two wrong tries the letter appears anyway
  help(k){const n=this.notes[k],f=n.fresh;return {letter:this.letters||f||(this.tries[k]||0)>=2,color:this.colors||this.letters||f}}
  target(){return this.over||this.paused||this.write||this.i>=this.notes.length?null:this.notes[this.i]}

  update(dt,time){
    if(this.paused)return;
    this.t+=dt;this.time=time;const n=this.notes;
    if(this.over){this.cam+=dt*.4;return}
    // writing a song: the newest bird stays in view, the oldest ones scroll away
    if(this.write){const l=n[n.length-1],to=(l?l.x:0)-this.units()*.66;this.i=Math.max(0,n.length-16);if(l)this.cam+=(to-this.cam)*(1-Math.exp(-dt*7));return}
    if(this.more&&n.length-this.i<30)this.more(this);
    if(this.seconds){const s=this.seconds-this.t;this.ui.clock(Math.max(0,Math.ceil(s)));if(s<=0){this.finish(true);return}}
    if(this.i>=n.length){if(this.listen&&(time-this.t0)*this.bpm/60<(this.beats||0))return;this.finish(true);return}
    const x=n[this.i].x;
    if(this.listen){
      const beat=(time-this.t0)*this.bpm/60;
      while(this.i<n.length&&beat>=n[this.i].beat)this.free(1,true);
      if(this.i>=n.length)return;
      this.cam+=(n[this.i].x-this.anchor()-this.cam)*(1-Math.exp(-dt*6));return;
    }
    if(!this.moving){
      this.cam+=(x-this.anchor()-this.cam)*(1-Math.exp(-dt*7));this.quiet+=dt;
      // one of two keys was heard: say which hand is missing
      if(this.hands&&this.first&&this.first.mo===n[this.i].mo&&this.half>=0){this.half+=dt;if(this.half>1.3){this.half=-1;this.ui.half(n[this.i])}}
      if(this.quiet>9){this.quiet=0;this.ui.stuck(n[this.i])}return}
    if(this.hold>0){this.hold-=dt;return}
    this.cam+=this.speed(this)*dt;
    // a quick player never waits for the next bird
    const far=x-this.cam-this.lead();if(far>0)this.cam+=far*(1-Math.exp(-dt*2.6));
    if(x-this.cam<GATE){this.late+=dt;if(this.late>.3)this.lose(null)}else this.late=0;
    this.ui.speed(this.speed(this)/this.speed({t:0,i:0,notes:n}));
  }
  // two hands: the keys of this moment that are still missing, the ones already heard, and what may ring on
  wants(){
    if(this.over||this.paused||this.i>=this.notes.length)return null;
    const n=this.notes,i=this.i,mo=n[i].mo,want=[],got=[],l=[],r=[];
    for(let k=i;k<n.length&&n[k].mo===mo;k++)want.push(n[k].m);
    let k=i-1;for(;k>=0&&n[k].mo===mo;k--)got.push(n[k].m);
    for(;k>=0&&k>i-14&&(l.length<1||r.length<2);k--)if(n[k].hand==='l'){if(!l.length)l.push(n[k].m)}else if(r.length<2)r.unshift(n[k].m);
    return {mo,want,got,prev:l.concat(r,this.odd)};
  }
  // two hands: one of the wanted keys was heard, or a wrong one
  hand(ev){
    if(this.over||this.paused||this.listen||this.i>=this.notes.length)return null;
    this.quiet=0;const n=this.notes,i=this.i,mo=n[i].mo,m=ev.want===undefined?ev.note:ev.want;
    // the birds of a moment may leave in any order: the one meant now comes first
    let j=i;while(j<n.length&&n[j].mo===mo&&n[j].m!==m)j++;if(j>=n.length||n[j].mo!==mo)return null;
    if(j!==i){for(const a of [n,this.keys]){const q=a[i];a[i]=a[j];a[j]=q}const q=this.tries[i];this.tries[i]=this.tries[j];this.tries[j]=q}
    // one wrong key costs one heart, even if it is named twice while it rings on
    if(ev.wrong){if(this.moving&&this.hold>.3)return null;this.lose(ev);return 'wrong'}
    if(ev.octave&&!this.anyOctave){this.shakeT=this.time;this.see(ev.note);this.ui.octave(n[i],ev.note);return 'octave'}
    const f=this.first,two=f&&f.mo===mo;this.first={mo,t:ev.t,n:n[i]};this.odd=ev.octave?[ev.note]:[];   // (what really rings on)
    this.half=0;this.free(1);
    // an octave or a twelfth takes the ear a little longer, so it gets more time to count as one
    if(two&&ev.t-f.t<([12,19,24,28,31].includes(Math.abs(n[i].m-f.n.m))?.55:.3)){this.together++;if(!this.over)this.ui.together(f.n,n[i],this)}
    return 'hit';
  }
  // the ear reports a pressed key
  key(ev){
    if(this.over||this.paused||this.listen||this.i>=this.notes.length)return null;
    this.quiet=0;
    const j=judge(this.keys,this.i,ev,this.last,this.anyOctave,this.moving&&this.i-this.forgiven>=8);
    if(j.type==='hit'){if(j.unheard)this.forgiven=this.i;this.last=ev;this.free(j.count)}
    else if(j.type==='octave'){this.shakeT=this.time;this.see(ev.note);this.ui.octave(this.notes[this.i],ev.note)}
    else if(j.type==='wrong')this.lose(ev);
    return j.type;
  }
  see(m){const w=this.notes[this.i],s=[0,0,1,2,2,3,3,4,4,5,6,6][m%12]+7*(Math.floor(m/12)-1),a=[0,1,0,-1,0,0,1,0,1,0,-1,0][m%12];
    if(Math.abs(s-w.step)<13)this.ghost={n:{m,step:s,acc:a,dur:1,clef:w.clef},t:this.time}}
  free(count,quiet){
    const st=this.stage,S=st.S;
    for(let k=0;k<count&&this.i<this.notes.length;k++){
      const n=this.notes[this.i],good=!(this.tries[this.i]>0),h=this.help(this.i);
      if(st.W)st.fly.push({x:Math.max(GATE*S,(n.x-this.cam)*S),y:st.y(n),color:h.color?COLOR[((n.step%7)+7)%7]:PLAIN,t0:this.time||0,life:calm()?.5:1.05,dx:.6+Math.random()*.7,h:Math.random()});
      this.i++;if(quiet)continue;
      this.freed++;if(good)this.clean++;this.streak=good?this.streak+1:0;this.best=Math.max(this.best,this.streak);
      this.ui.freed(n,good,this);
    }
    this.ghost=null;this.late=0;
    if(quiet)return this.ui.progress(this.i,this.notes.length);
    // a new verse, or a while without a mistake, brings a lost heart back
    const t=this.titles.find(t=>t.at===this.i),again=this.moving&&this.hearts>1&&this.left<this.hearts&&(t||this.back&&this.freed%this.back===0);
    if(again){this.left++;this.ui.hearts(this.left,this.hearts)}
    if(t)this.ui.title(t.title+(again?': a heart is back':''));else if(again)this.ui.title('A heart is back!');
    this.ui.progress(this.i,this.notes.length);
  }
  // a wrong key, or a bird that Muning reached (ev is null)
  lose(ev){
    const n=this.notes[this.i];if(!n)return;
    this.tries[this.i]=(this.tries[this.i]||0)+1;this.streak=0;this.shakeT=this.time;
    if(ev)this.see(ev.note);
    this.ui.wrong(n,ev?ev.note:null,this.tries[this.i],this);
    if(!this.moving)return;
    this.lost++;if(this.hearts){this.left--;this.ui.hearts(this.left,this.hearts)}
    if(this.left<=0){this.finish(false);return}
    if(!ev){
      // both birds of a moment go together and cost one heart
      const st=this.stage;do{st.fly.push({x:GATE*st.S,y:st.y(this.notes[this.i]),color:'#8a93a8',t0:this.time,life:1.1,dx:1.4,h:.9});this.i++}while(this.hands&&this.i<this.notes.length&&this.notes[this.i].mo===n.mo);
      this.late=0;this.ui.progress(this.i,this.notes.length)}
    this.hold=1.1;                                  // a short rest after losing a heart
    const nx=this.notes[this.i];if(nx&&nx.x-this.cam<GATE+5)this.cam=Math.min(this.cam,nx.x-GATE-5);
  }
  finish(won){
    if(this.over)return;this.over=true;this.won=won;
    if(!won){const st=this.stage;for(let k=this.i;k<this.notes.length;k++){const x=(this.notes[k].x-this.cam)*st.S;if(x>st.W)break;st.fly.push({x,y:st.y(this.notes[k]),color:PLAIN,t0:this.time+k%5*.05,life:1.3,dx:.4+Math.random(),h:Math.random()})}this.notes.length=this.i}
    this.ui.done(this);
  }
}
root.Stage=Stage;root.Game=Game;root.NoteLook={COLOR,PLAIN,letter,GATE};
})(self);
