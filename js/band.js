// The backing band for "With the band": drums, bass and chords, all made with Web Audio.
// It plays only while the microphone is off, so it can never be mistaken for the piano.
(function(root,make){const m=make();if(typeof module==='object'&&module.exports)module.exports=m;else root.Band=m})
(typeof self!=='undefined'?self:this,function(){
'use strict';
// Each pattern has four steps to a beat. Drums: x hit, o soft hit.
// bass: r root, f fifth, o octave, t third, s sixth      chords: x let it ring, s short
const M={
  rock:{k:'x.......x.x.....',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.',b:'r.r.r.r.r.r.r.r.',c:'x.......x.......',v:'power'},
  punk:{k:'x...x...x...x...',s:'..x...x...x...x.',h:'x.x.x.x.x.x.x.x.',b:'r.r.r.r.r.r.r.r.',c:'s.s.s.s.s.s.s.s.',v:'power'},
  metal:{k:'x.xxx.xxx.xxx.xx',s:'....x.......x...',h:'x...x...x...x...',b:'r.rrr.rrr.rrr.rr',c:'x.sss.ssx.sss.ss',v:'power'},
  hard:{k:'x.....x.x.x.....',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.',b:'r..r..r.r..r..r.',c:'x..s..s.x..s..s.',v:'power'},
  power:{k:'x.......x.......',s:'....x.......x...',h:'x...x...x...x...',b:'r.......r...f...',c:'x...............',v:'power',pad:1},
  surf:{k:'x...x.x.x...x.x.',s:'....x..x....x...',h:'x.x.x.x.x.x.x.x.',b:'r...f...r...f...',c:'s.s.s.s.s.s.s.s.',v:'pluck'},
  jrock:{k:'x.x...x.x.x...x.',s:'....x.......x...',h:'xxx.xxx.xxx.xxx.',b:'r.r.r.r.o.o.r.r.',c:'x.....x...x.....',v:'power',pad:1},
  boogie:{k:'x...x...x...x...',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.',b:'r...t...f...s...',c:'..s...s...s...s.',v:'keys',sw:1},
  pop:{k:'x.....x.x.......',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.',b:'r.....r.r.......',c:'x...s...x...s...',v:'keys',clap:1},
  ballad:{k:'x.........x.....',s:'........x.......',h:'o...o...o...o...',b:'r.......f.......',c:'x...x...x...x...',v:'keys',pad:1},
  kpop:{k:'x...x...x...x...',s:'....x.......x...',h:'..x...x...x...x.',b:'r..r..r.r..r..r.',c:'x..s..x...s.x...',v:'saw',clap:1},
  hiphop:{k:'x..x......x.....',s:'....x.......x...',h:'x.x.x.x.x.x.x.xx',b:'r..r......r.....',c:'x...............',v:'ep',deep:1},
  lofi:{k:'x......x..x.....',s:'....x.......x...',h:'o.o.o.o.o.o.o.o.',b:'r......r........',c:'x.........x.....',v:'ep',sw:1,soft:1},
  folkpop:{k:'x...x...x...x...',s:'....o.......o...',h:'................',b:'r.......f.......',c:'x...s.s..s..s.s.',v:'strum',clap:1},
  disco:{k:'x...x...x...x...',s:'....x.......x...',h:'..x...x...x...x.',b:'r.o.r.o.r.o.r.o.',c:'..s...s...s...s.',v:'strings',open:1},
  chip:{k:'x...x...x...x...',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.',b:'r.o.r.o.r.o.r.o.',c:'s.s.s.s.s.s.s.s.',v:'chip',arp:1},
  synth:{k:'x...x...x...x...',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.',b:'r.r.r.r.r.r.r.r.',c:'x...............',v:'saw',pad:1},
  house:{k:'x...x...x...x...',s:'....x.......x...',h:'..x...x...x...x.',b:'..r...r...r...r.',c:'..s...s...s..s..',v:'ep',clap:1,open:1},
  budots:{k:'x...x...x...x...',s:'....x..x....x..x',h:'..x...x...x...x.',b:'r..r..r.r..r..r.',c:'..s...s...s...s.',v:'saw',tiw:'x..x..x...x.x...',open:1},
  funk:{k:'x..x..x...x..x..',s:'....x..o.o..x..o',h:'xxxxxxxxxxxxxxxx',b:'r..r..o...f.r...',c:'..s..s....s..s..',v:'clav'},
  trap:{k:'x.........x.....',s:'........x.......',h:'x.x.x.x.x.xxx.x.',b:'r.........r.....',c:'x...............',v:'bell',deep:1},
  dnb:{k:'x.........x.....',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.',b:'r.....r...f.....',c:'x...............',v:'saw',pad:1},
  blues:{k:'x.......x.......',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.',b:'r...t...f...t...',c:'..s...s...s...s.',v:'keys',sw:1},
  reggae:{k:'........x.......',s:'........o.......',h:'o.o.o.o.o.o.o.o.',b:'r..r....f..r....',c:'....s.......s...',v:'organ'},
  ska:{k:'x...x...x...x...',s:'....x.......x...',h:'..x...x...x...x.',b:'r...t...f...t...',c:'..s...s...s...s.',v:'organ'},
  chacha:{k:'x.......x.......',s:'................',h:'x...x...x...x...',b:'r.....f.r.......',c:'..s...s...s...s.',v:'keys',conga:'....x.......x.x.',bell:'x...x...x...x...'},
  bossa:{k:'x.....x.x.....x.',s:'................',h:'o.o.o.o.o.o.o.o.',b:'r.....f.f.....r.',c:'s..s..s...s..s..',v:'nylon',rim:'x..x..x...x..x..'},
  tango:{k:'x...............',s:'................',h:'................',b:'r...r...r...r.f.',c:'s...s...s...s.s.',v:'keys'},
  latin:{k:'x.......x.......',s:'................',h:'o.o.o.o.o.o.o.o.',b:'r.......f...f...',c:'....s.......s...',v:'nylon',rim:'x.....x.....x...'},
  country:{k:'x.......x.......',s:'....o.......o...',h:'................',b:'r.......f.......',c:'....s.s.....s.s.',v:'strum'},
  oldtime:{k:'x.......x.......',s:'....o.......o...',h:'................',b:'r.......f.......',c:'....s.......s...',v:'keys'},
  swing:{k:'x.......x.......',s:'....o.......o...',h:'x...x.x.x...x.x.',b:'r...t...f...t...',c:'....s.......s...',v:'keys',sw:1,ride:1},
  rag:{k:'................',s:'................',h:'................',b:'r.......f.......',c:'....s.......s...',v:'keys'},
  march:{k:'x.......x.......',s:'x.xxx.x.x.xxx.x.',h:'................',b:'r.......f.......',c:'....s.......s...',v:'keys',soft:1},
  soft:{k:'................',s:'................',h:'................',b:'r.......f.......',c:'....x.......x...',v:'nylon'},
  // three beats to a bar
  waltz:{n:3,k:'................',s:'................',h:'................',b:'r...........',c:'....s...s...',v:'keys'},
  harana:{n:3,k:'................',s:'................',h:'................',b:'r...........',c:'....x...x...',v:'nylon',pad:1},
  jig:{n:3,k:'x.....x.....',s:'................',h:'................',b:'r.....f.....',c:'....s.....s.',v:'strum'}
};
// how loud each band plays, measured so that the piano always stands out
const LOUD={soft:1.8,jig:1.15,rock:0.58,punk:0.63,metal:0.55,boogie:0.77,power:0.61,hard:0.65,surf:0.66,jrock:0.5,pop:0.86,ballad:1.09,kpop:0.77,hiphop:0.88,lofi:1.15,folkpop:0.94,waltz:1.9,march:0.84,oldtime:1.11,disco:0.83,chip:0.58,synth:0.77,house:0.79,budots:0.64,funk:0.77,trap:0.85,dnb:0.71,blues:1.04,swing:1.15,rag:1.8,reggae:1.4,chacha:0.88,bossa:0.89,ska:0.73,latin:1.12,tango:1.15,country:1.15,harana:1.6};
// what a song gets when it names no pattern of its own
const PLAIN={pop:'oldtime',rock:'rock',dance:'house',jazz:'swing',latin:'latin',country:'country',sea:'soft',folk:'soft',first:'soft',pinoy:'soft',classic:'soft'};
const groove=s=>s.bar===3?(s.gr&&M[s.gr].n===3?s.gr:'waltz'):s.gr||PLAIN[s.g]||'soft';

const KIND={'':[0,4,7],m:[0,3,7],5:[0,7,12],7:[0,4,7,10],m7:[0,3,7,10],maj7:[0,4,7,11],dim:[0,3,6,9],6:[0,4,7,9],aug:[0,4,8],sus4:[0,5,7]};
const hz=m=>440*Math.pow(2,(m-69)/12);

let kit=null,rate=0;
// every drum is drawn once into a short sample, so a hit costs almost nothing
function drums(c){
  if(kit&&rate===c.sampleRate)return kit;rate=c.sampleRate;kit={};
  let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/1073741823.5-1};
  const make=(name,len,fn)=>{const b=c.createBuffer(1,Math.ceil(len*rate),rate),d=b.getChannelData(0);fn(d);kit[name]=b};
  const noise=(d,hp,decay,vol,from)=>{let x0=0,y0=0;const a=1/(1+2*Math.PI*hp/rate);for(let i=from||0;i<d.length;i++){const x=rnd(),y=a*(y0+x-x0);x0=x;y0=y;d[i]+=y*vol*Math.exp(-(i-(from||0))/rate/decay)}};
  const sweep=(d,f0,f1,fall,decay,vol)=>{let p=0;for(let i=0;i<d.length;i++){const t=i/rate;p+=2*Math.PI*(f1+(f0-f1)*Math.exp(-t/fall))/rate;d[i]+=Math.sin(p)*vol*Math.exp(-t/decay)}};
  make('k',.4,d=>{sweep(d,160,48,.035,.13,1);noise(d,1500,.004,.35)});
  make('K',1.1,d=>{sweep(d,130,42,.05,.42,1);noise(d,1500,.003,.25)});
  make('s',.3,d=>{noise(d,900,.075,.8);sweep(d,260,185,.02,.07,.55)});
  make('c',.3,d=>{for(const t of [0,.011,.023])noise(d,1100,t===.023?.075:.008,.62,Math.floor(t*rate))});
  make('h',.09,d=>noise(d,7000,.018,.62));
  make('o',.4,d=>noise(d,6500,.12,.5));
  make('r',.5,d=>{noise(d,8000,.1,.28);sweep(d,5200,5200,1,.05,.12)});
  make('x',1.6,d=>noise(d,4200,.5,.55));
  make('rim',.06,d=>sweep(d,1750,1700,.01,.012,.8));
  make('bell',.22,d=>{sweep(d,812,812,1,.05,.4);sweep(d,545,545,1,.06,.4)});
  make('g',.28,d=>sweep(d,330,238,.03,.075,.9));
  make('G',.3,d=>sweep(d,215,160,.03,.09,.9));
  make('stick',.05,d=>{sweep(d,2300,2100,.01,.01,.8);noise(d,3000,.006,.25)});
  make('tiw',.16,d=>{let p=0;for(let i=0;i<d.length;i++){const t=i/rate;p+=2*Math.PI*(1500+5200*t)/rate;d[i]=Math.sin(p)*.5*Math.min(1,t*200)*Math.exp(-t/.06)}});
  return kit;
}

let now=null;                                       // the band that is playing
function stop(){
  if(!now)return;clearInterval(now.timer);const g=now.out.gain,t=now.c.currentTime;
  try{g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(0,t+.06)}catch(e){}
  const n=now;now=null;setTimeout(()=>{try{n.out.disconnect()}catch(e){}},300);
}
// bars: [{at,len}] in beats, chords: [{beat,root,kind}], t0: when beat 0 sounds, warp: swing
function play(c,song,bars,chords,t0,bpm,all){
  stop();
  const p=M[groove(song)],B=60/bpm,K=drums(c),out=c.createGain(),lim=c.createDynamicsCompressor();
  out.gain.value=.51*(LOUD[groove(song)]||.6);out.connect(lim).connect(c.destination);
  // one amplifier for all the electric guitar strings
  const amp=c.createGain(),bend=c.createWaveShaper(),box=c.createBiquadFilter(),low=c.createBiquadFilter(),av=c.createGain();
  const curve=new Float32Array(1024);for(let i=0;i<1024;i++)curve[i]=Math.tanh((i/511.5-1)*7);
  bend.curve=curve;box.type='lowpass';box.frequency.value=3300;low.type='highpass';low.frequency.value=90;av.gain.value=.17;amp.gain.value=.55;
  amp.connect(bend).connect(box).connect(low).connect(av).connect(out);
  const hit=(n,t,v)=>{const s=c.createBufferSource(),g=c.createGain();s.buffer=K[n];g.gain.value=v;s.connect(g).connect(out);s.start(Math.max(t,c.currentTime))};
  function osc(type,f,t,len,vol,o){
    const a=c.createOscillator(),g=c.createGain(),q=o||{};a.type=type;a.frequency.value=f;if(q.cents)a.detune.value=q.cents;
    const up=q.up||.006,end=t+len;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+up);
    if(q.hold){g.gain.setValueAtTime(vol,Math.max(t+up,end-.03));g.gain.linearRampToValueAtTime(0,end+.03)}else g.gain.exponentialRampToValueAtTime(.0006,end+.02);
    let k=a;if(q.cut){const w=c.createBiquadFilter();w.type='lowpass';w.frequency.setValueAtTime(q.cut,t);if(q.shut)w.frequency.exponentialRampToValueAtTime(q.shut,end);a.connect(w);k=w}
    k.connect(g).connect(q.to||out);a.start(t);a.stop(end+.08);
  }
  const VOICE={
    power:(ms,t,l,short)=>{for(const m of ms)osc('sawtooth',hz(m-12),t,short?Math.min(l,.16):l*.96,.34,{to:amp,hold:!short})},
    keys:(ms,t,l)=>{for(const m of ms){osc('triangle',hz(m),t,Math.max(.22,l),.085);osc('sine',hz(m+12),t,Math.max(.16,l*.6),.03)}},
    ep:(ms,t,l)=>{for(const m of ms){osc('sine',hz(m),t,Math.max(.3,l),.095);osc('sine',hz(m+24),t,.12,.016)}},
    organ:(ms,t,l)=>{for(const m of ms){osc('sine',hz(m),t,l*.8,.06,{hold:1});osc('sine',hz(m+12),t,l*.8,.035,{hold:1});osc('square',hz(m),t,l*.8,.008,{hold:1})}},
    strings:(ms,t,l)=>{for(const m of ms)osc('sawtooth',hz(m+12),t,Math.max(.1,l*.8),.03,{hold:1,up:.02,cut:2600})},
    saw:(ms,t,l)=>{for(const m of ms){osc('sawtooth',hz(m),t,l*.92,.032,{hold:1,cut:2400,cents:-7});osc('sawtooth',hz(m),t,l*.92,.032,{hold:1,cut:2400,cents:7})}},
    clav:(ms,t)=>{for(const m of ms)osc('square',hz(m),t,.11,.045,{cut:2200,shut:500})},
    pluck:(ms,t)=>{ms.forEach((m,i)=>osc('triangle',hz(m),t+i*.004,.2,.09))},
    strum:(ms,t,l,short)=>{ms.concat(ms[0]+12).forEach((m,i)=>{osc('triangle',hz(m),t+i*.012,short?.24:.7,.07);osc('sawtooth',hz(m),t+i*.012,short?.1:.2,.016,{cut:3000,shut:700})})},
    nylon:(ms,t,l)=>{ms.forEach((m,i)=>osc('triangle',hz(m),t+i*.018,Math.max(.35,l),.085,{cut:1700}))},
    bell:(ms,t,l)=>{for(const m of ms){osc('sine',hz(m+12),t,Math.max(.8,l),.05);osc('sine',hz(m+31),t,.5,.014)}},
    chip:(ms,t,l)=>{for(const m of ms)osc('square',hz(m),t,l*.8,.028,{hold:1})}
  };
  // everything the band plays, sorted by beat
  const list=[],n=p.n||4,at=b=>chords.reduce((a,x)=>x.beat<=b+1e-6?x:a,null)||chords[0];
  const notes=x=>{let r=48+x.root;while(r<55)r+=12;return KIND[x.kind].slice(0,4).map(k=>{let m=r+k;if(x.kind!=='5')while(m>70)m-=12;return m}).sort((a,b)=>a-b)};
  bars.forEach((bar,i)=>{
    const skip=i===0&&bar.len<song.bar?song.bar-bar.len:0,last=i===bars.length-1,big=song.bar;
    for(let q=0;q<bar.len*4-1e-6;q++){
      const st=q+skip*4,b=bar.at+q/4,s=st%(n*4),put=(f,w)=>list.push({b,f,w});
      const ch=(k)=>p[k]&&p[k][s]!=='.'&&p[k][s];
      if(last&&bar.len>=song.bar-1e-6&&st>=(song.bar>2?4:2)){continue}       // the last bar rings out
      const fill=!last&&big===4&&(i+1)%8===0&&s>=12&&!p.soft&&'rock punk metal hard surf jrock power pop kpop'.includes(song.gr||'-');
      if(fill){put(t=>hit(s%4<2?'g':'G',t,.55));continue}
      if(ch('k'))put(t=>hit(p.deep?'K':'k',t,.95));
      if(ch('s'))put(t=>hit('s',t,p.s[s]==='o'?.2:p.soft?.35:.62));
      if(p.clap&&p.s[s]==='x')put(t=>hit('c',t,.42));
      if(ch('h'))put(t=>hit(p.ride?'r':p.open&&s%4===2?'o':'h',t,p.h[s]==='o'?.16:s%4?.22:.32));
      if(p.conga&&p.conga[s]==='x')put(t=>hit(s>12?'G':'g',t,.5));
      if(p.bell&&p.bell[s]==='x')put(t=>hit('bell',t,.16));
      if(p.rim&&p.rim[s]==='x')put(t=>hit('rim',t,.3));
      if(p.tiw&&p.tiw[s]==='x'&&i%2)put(t=>hit('tiw',t,.3));
      if(st===0&&i%8===0&&i&&!p.soft&&p.k.includes('x')&&song.gr)put(t=>hit('x',t,.3));
      const x=at(b),bs=ch('b');
      if(bs){let r=36+x.root;while(r<40)r+=12;while(r>51)r-=12;const third=KIND[x.kind].includes(3)?3:4,m=r+(bs==='f'?(x.kind==='dim'?6:7):bs==='o'?12:bs==='t'?third:bs==='s'?9:0);
        let len=1;while(q+len<bar.len*4&&(!p.b[(st+len)%(n*4)]||p.b[(st+len)%(n*4)]==='.')&&len<8)len++;
        const w=Math.min(len/4*B*.94,p.deep?1.1:.9);
        put(t=>p.v==='chip'?osc('triangle',hz(m+12),t,w,.2,{hold:1}):p.v==='saw'||p.pad&&p.v==='power'?osc('sawtooth',hz(m),t,w,.15,{hold:1,cut:700}):p.deep?osc('sine',hz(m),t,w,.36):(osc('triangle',hz(m),t,Math.max(w,.2),.3),osc('sine',hz(m+12),t,Math.max(w*.7,.15),.12)))}
      const cs=ch('c');
      if(cs){let len=1;const short=cs==='s';while(q+len<bar.len*4&&p.c[(st+len)%(n*4)]==='.'&&len<16)len++;const nx=chords.find(y=>y.beat>b+1e-6);const L=Math.min(len/4,nx?nx.beat-b:99)*B,ms=notes(x);
        if(p.arp)put(t=>{for(let k=0;k<4;k++)osc('square',hz(ms[k%ms.length]+(k>2?12:0)),t+k*B/8,B/8*.9,.03,{hold:1})});
        else put(t=>VOICE[p.v](x.kind==='5'||p.v!=='power'?ms:[notes({root:x.root,kind:'5'})[0],notes({root:x.root,kind:'5'})[0]+7,notes({root:x.root,kind:'5'})[0]+12],t,short?Math.min(L,.17):L,short))}
      if(p.pad&&(st===0||x.beat>bar.at&&Math.abs(x.beat-b)<1e-6)){const nx=chords.find(y=>y.beat>b+1e-6),L=Math.min(bar.at+bar.len,nx?nx.beat:1e9)-b;put(t=>{for(const m of notes(x))osc('triangle',hz(m+12),t,L*B,.022,{hold:1,up:.12})})}
    }
    if(last&&bar.len>=song.bar-1e-6&&p.k.includes('x')&&song.gr)list.push({b:bar.at,f:t=>hit('x',t,.34)});
  });
  list.sort((a,b)=>a.b-b.b);
  // four taps of the sticks, then the song
  const first=bars[0].len<song.bar?bars[0].len-song.bar:0;
  for(let k=1;k<=count(song);k++){const t=t0+(first-k)*B;if(t>c.currentTime+.02)hit('stick',t,.4)}
  let i=0;const time=b=>t0+warp(p,b)*B;
  const tick=()=>{const till=all?1e9:c.currentTime+.7;for(;i<list.length&&time(list[i].b)<till;i++){const t=time(list[i].b);if(t>=c.currentTime-.02)list[i].f(Math.max(t,c.currentTime))}if(i>=list.length)clearInterval(now&&now.timer)};
  now={c,out,timer:all?0:setInterval(tick,120)};tick();
}
// swing: the second half of each beat comes a little late
const warp=(p,b)=>{if(!p.sw)return b;const w=Math.floor(b+1e-9),f=b-w;return w+(f<.5?f*4/3:2/3+(f-.5)*2/3)};
// how many taps come before the song
const count=s=>{const p=M[groove(s)];return s.bar===4&&p.k.includes('x')&&!p.soft?4:0};
return {play,stop,groove,count,warp:(song,b)=>warp(M[groove(song)],b),PATTERNS:M};
});
