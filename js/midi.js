// Reads a MIDI file and turns two of its parts into a song: one note at a time for each hand.
(function(root,make){const m=make();if(typeof module==='object'&&module.exports)module.exports=m;else root.Midi=m})
(typeof self!=='undefined'?self:this,function(){
'use strict';
const KIND=['Piano','Bells','Organ','Guitar','Bass','Strings','Choir','Brass','Reeds','Flute','Synth','Synth','Effects','World','Drums','Sounds'];
const text=b=>{let s;try{s=new TextDecoder('utf-8',{fatal:true}).decode(b)}catch(e){s=String.fromCharCode(...b)}return s.replace(/[\u0000-\u001f\u007f]/g,' ').trim().slice(0,60)};

// -> {title, bpm, bar, key, parts:[{name, notes:[{m,beat,dur}], avg}]}, or null when it is not a MIDI file
function read(u){
  const id=(p,s)=>[...s].every((c,i)=>u[p+i]===c.charCodeAt(0)),n32=p=>(u[p]<<24|u[p+1]<<16|u[p+2]<<8|u[p+3])>>>0,n16=p=>u[p]<<8|u[p+1];
  let p=0;while(p<Math.min(u.length,2048)&&!id(p,'MThd'))p++;
  if(!id(p,'MThd')||p+14>u.length)return null;
  const div=n16(p+12);
  // ticks in one beat; files that count film frames get two beats in a second
  const tick=div&0x8000?(256-(div>>8))*(div&255)/2:div||480;
  p+=8+n32(p+4);
  let title='',tempo=null,bar=null,key=null;const parts=new Map();
  for(let tr=0;p+8<=u.length;tr++){
    const end=Math.min(u.length,p+8+n32(p+4)),ok=id(p,'MTrk');let q=p+8;p=end;if(!ok)continue;
    let at=0,status=0,name='';const prog={},open={};
    const len=()=>{let v=0,b,k=0;do{b=u[q++];v=v<<7|b&127}while(b&128&&++k<4&&q<end);return v};
    const part=ch=>{const k=tr+'/'+ch;if(!parts.has(k))parts.set(k,{tr,ch,notes:[]});return parts.get(k)};
    const off=(ch,m)=>{const l=open[ch*128+m];if(l&&l.length){const n=l.shift();n.dur=at/tick-n.beat}};
    while(q<end){
      at+=len();if(q>=end)break;
      if(u[q]&128)status=u[q++];
      if(status===0xff){
        const type=u[q++],n=len(),b=u.subarray(q,Math.min(end,q+n));q+=n;status=0;
        if(type===3&&!name){name=text(b);if(tr===0)title=name}
        else if(type===0x51&&b.length>2){const t=b[0]<<16|b[1]<<8|b[2];if(t)(tempo=tempo||[]).push([at/tick,6e7/t])}
        else if(type===0x58&&b.length>1&&!bar&&b[0])bar=b[0]*4/Math.pow(2,b[1]);
        else if(type===0x59&&b.length>1&&key===null)key=b[0]>127?b[0]-256:b[0];
        else if(type===0x2f)break;
      }else if(status===0xf0||status===0xf7){q+=len();status=0}
      else if(status>=0x80&&status<0xf0){
        const kind=status>>4,ch=status&15,a=u[q++],b=kind===12||kind===13?0:u[q++];if(q>end)break;
        if(kind===9&&b>0){const n={m:a,beat:at/tick,dur:0};part(ch).notes.push(n);(open[ch*128+a]=open[ch*128+a]||[]).push(n)}
        else if(kind===8||kind===9)off(ch,a);
        else if(kind===12&&prog[ch]===undefined){prog[ch]=a;part(ch).prog=a}
      }else if(status>=0xf0){status=0}
      else q++;                                       // damaged: look for the next event
    }
    for(const k in open)for(const n of open[k])n.dur=Math.max(.25,at/tick-n.beat);
    for(const x of parts.values())if(x.tr===tr)x.track=name;
  }
  // drums have no pitch, and a part with a note or two is not a tune
  const list=[...parts.values()].filter(x=>x.ch!==9&&x.notes.length>2);
  for(const x of list){
    x.notes.sort((a,b)=>a.beat-b.beat||a.m-b.m);
    x.kind=KIND[(x.prog||0)>>3];const same=list.filter(y=>y.track===x.track).length>1;
    x.name=x.track&&(!same||x.track.toLowerCase().includes(x.kind.toLowerCase()))?x.track:x.track&&x.track!==title?x.track+', '+x.kind:x.kind;
    x.avg=x.notes.reduce((a,n)=>a+n.m,0)/x.notes.length;
  }
  // two parts of the same name get numbers
  const seen={};for(const x of list)seen[x.name]=(seen[x.name]||0)+1;
  const k={};for(const x of list)if(seen[x.name]>1){k[x.name]=(k[x.name]||0)+1;x.name+=' '+k[x.name]}
  const first=Math.min(...list.map(x=>x.notes[0].beat)),t=(tempo||[]).filter(v=>v[0]<=first+1e-6).pop()||(tempo||[])[0];
  return {title,bpm:Math.round(Math.max(40,Math.min(200,t?t[1]:120))),bar:bar&&bar>=1&&bar<=8?bar:4,key:key||0,parts:list};
}

// which part each hand most likely plays: [right, left], left is -1 when there is none
function guess(f){
  const P=f.parts,say=re=>P.findIndex(x=>re.test(x.track||''));if(!P.length)return [-1,-1];
  if(P.length===1)return [0,P[0].notes.some(n=>n.m<58)&&P[0].notes.some(n=>n.m>=60)?0:-1];
  let r=say(/right|\brh\b|r\.h|melod|vocal|voice|lead|treble|sopran|kanan/i),l=say(/left|\blh\b|l\.h|kaliwa/i);
  // the tune is high, but not the highest squeak, and has a fair number of notes
  const most=Math.max(...P.map(x=>x.notes.length));
  const best=(skip,f)=>P.map((x,i)=>[i===skip?-1e9:f(x),i]).sort((a,b)=>b[0]-a[0])[0][1];
  if(r<0)r=best(l,x=>-Math.abs(x.avg-70)*(x.avg<70?1.4:1)+12*Math.min(1,2*x.notes.length/most)-(x.kind==='Bass'?40:0));
  if(l<0){l=say(/bass/i);if(l<0||l===r)l=best(r,x=>-x.avg+(x.kind==='Piano'||x.kind==='Bass'?14:0)+10*Math.min(1,2*x.notes.length/most))}
  return [r,l===r||P[l].avg>=P[r].avg?-1:l];
}

const SHARP=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'],FLAT=['C','Db','D','Eb','E','F','Gb','G','Ab','A','Bb','B'],MIX=['C','C#','D','Eb','E','F','F#','G','G#','A','Bb','B'];
const near=(x,k)=>Math.round(x*k)/k, same=(a,b)=>Math.abs(a-b)<1e-4;
// the closest place on a grid of quarter and third beats; plain beats and halves win a close call
function grid(b){const c=[[near(b,2),0],[near(b,4),.03],[near(b,3),.05]];return c.reduce((a,x)=>Math.abs(x[0]-b)+x[1]<Math.abs(a[0]-b)+a[1]-1e-9?x:a)[0]}
const LONG=[4,3,2,1.5,1,.75,2/3,.5,1/3,.25];
const num=x=>same(x*4,Math.round(x*4))?String(+(Math.round(x*4)/4).toFixed(2)):Math.round(x*3)+'/3';
// one note at a time: the highest of every chord for the right hand, the lowest for the left
function line(notes,high,lo,hi){
  const out=[];
  for(const n of notes){const b=grid(n.beat),o=out[out.length-1];if(o&&same(o.beat,b)){if(high?n.m>o.m:n.m<o.m){o.m=n.m;o.dur=n.dur}}else out.push({m:n.m,beat:b,dur:n.dur})}
  if(!out.length)return out;
  // whole octaves up or down until most notes fit the staff, then the few others
  const bad=k=>out.reduce((a,n)=>a+(n.m+k<lo||n.m+k>hi),0);let k=0;for(const q of [-12,12,-24,24,-36,36])if(bad(q)<bad(k))k=q;
  for(const n of out){n.m+=k;while(n.m<lo)n.m+=12;while(n.m>hi)n.m-=12}
  return out;
}
function words(ns,start,key){
  const S=key<0?FLAT:key>0?SHARP:MIX,out=[];let at=start;
  const rest=x=>{if(x>1e-4)out.push('R:'+(same(x*4,Math.round(x*4))||same(x*3,Math.round(x*3))?num(x):String(+x.toFixed(4))))};
  ns.forEach((n,i)=>{
    rest(n.beat-at);const room=i+1<ns.length?ns[i+1].beat-n.beat:Math.max(1,grid(n.dur));
    let d=Math.min(room,Math.max(.25,grid(n.dur)));if(room-d<=.5&&room<=4)d=room;
    const len=LONG.find(x=>x<=d+1e-4)||.25,name=S[n.m%12]+(Math.floor(n.m/12)-1);
    out.push(same(len,1)?name:name+':'+num(len));at=n.beat+Math.min(len,room);
  });
  return out.join(' ');
}
// a long silence in both hands becomes a bar or two
function tighten(r,l,bar){
  let end=null,cut=0;
  for(const n of r.concat(l).sort((a,b)=>a.beat-b.beat)){
    const at=n.beat;if(end!==null&&at-end>2*bar)cut+=Math.floor((at-end-bar)/bar)*bar;
    end=Math.max(end===null?at:end,at+Math.min(n.dur,2*bar));n.beat=at-cut;
  }
}
const MOST=800;
// right and left: numbers of the parts, left may be -1. One part for both hands is shared at middle C.
function song(f,right,left){
  const both=right===left,R=f.parts[right].notes,L=left<0?[]:f.parts[left].notes;
  let r=line(both?R.filter(n=>n.m>=60):R,true,55,88),l=line(both?L.filter(n=>n.m<60):L,false,36,64);
  if(!r.length){r=l;l=[]}
  tighten(r,l,f.bar);
  const cut=r.length>MOST?r[MOST].beat:Infinity;r=r.slice(0,MOST);l=l.filter(n=>n.beat<cut).slice(0,MOST);
  const first=Math.min(r[0].beat,l.length?l[0].beat:Infinity),start=Math.floor(first/f.bar+1e-6)*f.bar;
  return {n:words(r,start,f.key),l:l.length>1?words(l,start,f.key):'',bpm:f.bpm,bar:f.bar,cut:cut<Infinity};
}
return {read,guess,song};
});
