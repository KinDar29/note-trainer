// Menus, microphone, rewards and rounds.
(function(){
'use strict';
const VERSION='2.0.1';
const $=id=>document.getElementById(id), S=Songs, L=Levels, A=Art, ic=A.icon;
const NAMES=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
const midi=f=>69+12*Math.log2(f/440);
const pick=a=>a[Math.floor(Math.random()*a.length)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};

// ---------------------------------------------------------------- saved data
const load=(k,d)=>{try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)??d}catch(e){return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
let cal=load('nt_cal',{}),profiles=load('nt_profiles',{}),active=load('nt_active',''),stats=load('nt_stats',{}),scores=load('nt_scores',{});
let set={sens:70,any:false,unlock:false,solfa:false,lives:1,start:'easy',ltr:false,ok:false,...load('nt_set',{})};
let prog=upgrade(load('nt_prog',{}));
// the first version kept stars by level number and called gems "points"
function upgrade(p){
  if(p.v===2)return {stars:{},songs:{},gems:0,notes:0,badges:[],birds:['maya'],bird:'maya',days:{},daily:{},...p};
  const q={v:2,stars:{},songs:{},gems:Math.floor((p.points||0)/10),notes:p.notes||0,badges:p.badges||[],birds:['maya'],bird:'maya',days:{},daily:{}};
  for(const k in p.stars||{})if(L.OLD[k])q.stars[L.OLD[k]]=Math.max(q.stars[L.OLD[k]]||0,p.stars[k]);
  return q;
}
const keep=()=>save('nt_prog',prog);
const starSum=()=>Object.values(prog.stars).reduce((a,b)=>a+b,0);
const player=()=>load('nt_player','')||'Player';

// ---------------------------------------------------------------- names of notes
const SOLFA=['Do','Re','Mi','Fa','Sol','La','Ti'];
const mark=n=>n.acc>0?'\u266f':n.acc<0?'\u266d':'';
const name=n=>(set.solfa?SOLFA[((n.step%7)+7)%7]:NoteLook.letter(n))+mark(n);
const keyName=m=>{const s=[0,0,1,2,2,3,3,4,4,5,6,6][m%12],a=[0,1,0,-1,0,0,1,0,1,0,-1,0][m%12];return name({step:s,acc:a})};

// ---------------------------------------------------------------- sounds: only while the game is not listening
let ctx=null;
function audio(){if(!ctx){const C=window.AudioContext||window.webkitAudioContext;ctx=new C({latencyHint:'interactive'})}if(ctx.state!=='running')ctx.resume();return ctx}
function tone(m,at,dur,vol){
  const c=ctx,g=c.createGain(),f=440*Math.pow(2,(m-69)/12);g.connect(c.destination);
  g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(vol||.22,at+.008);g.gain.exponentialRampToValueAtTime(.0008,at+Math.max(.25,dur*1.15));
  [[1,1],[2,.42],[3,.16],[4,.07]].forEach(([k,a])=>{const o=c.createOscillator(),q=c.createGain();o.frequency.value=f*k;q.gain.value=a;o.connect(q).connect(g);o.start(at);o.stop(at+Math.max(.3,dur*1.2))});
  return g;
}
const jingle=ns=>{audio();const t=ctx.currentTime+.06;ns.forEach(([m,a,d])=>tone(m,t+a,d,.16))};

// ---------------------------------------------------------------- the microphone
let an=null,buf=null,stream=null,ear=null,timer=0,level=0;
const offsetFor=m=>{const k=Object.keys(cal).map(Number).sort((a,b)=>a-b);if(!k.length)return 0;if(m<=k[0])return cal[k[0]];if(m>=k[k.length-1])return cal[k[k.length-1]];let i=0;while(k[i+1]<m)i++;return cal[k[i]]+(cal[k[i+1]]-cal[k[i]])*(m-k[i])/(k[i+1]-k[i])};
const gate=()=>.002+(100-set.sens)*.0004;
async function openMic(){
  audio();if(stream&&stream.active)return true;
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){noMic('old');return false}
  try{
    stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});
  }catch(e){noMic(e.name==='NotFoundError'?'none':e.name==='NotReadableError'||e.name==='AbortError'?'busy':'blocked');return false}
  await ctx.resume();
  an=ctx.createAnalyser();an.fftSize=4096;an.smoothingTimeConstant=0;buf=new Float32Array(4096);
  ctx.createMediaStreamSource(stream).connect(an);
  ear=new NoteEar(ctx.sampleRate);ear.offset=offsetFor;
  clearInterval(timer);timer=setInterval(listen,16);return true;
}
function closeMic(){clearInterval(timer);timer=0;if(stream)stream.getTracks().forEach(t=>t.stop());stream=null;an=null;level=0}
let shown=0;
function listen(){
  if(!an||!G||G.paused||G.listen)return;
  an.getFloatTimeDomainData(buf);
  const w=G.target(),ev=ear.frame(buf,ctx.currentTime,w?w.m:null,gate());
  level=Math.max(ear.level,level*.9);
  if(++shown%6===0)$('mic').className=level>gate()?'hear':'';
  if(probe)measuring();
  if(ev)G.heard?G.heard(ev):G.key(ev);
}
// How far a key is from standard pitch, in cents: the middle of several readings, taken
// after the hammer noise. High keys fade fast, so they are read sooner.
let probe=null;
const measure=(m,done)=>{const t=ctx.currentTime;probe={m,done,from:t+(m>=76?.05:.14),to:t+.55,v:[]}};
function measuring(){
  const p=probe,t=ctx.currentTime;if(t<p.from)return;
  if(ear.level>gate()*.1){
    const hz=k=>440*Math.pow(2,(k-69)/12),len=Math.min(buf.length,Math.max(2048,Math.round(6*ctx.sampleRate/hz(p.m)))),r=NoteEar.yin(buf,buf.length-len,buf.length,ctx.sampleRate,hz(p.m-1),hz(p.m+1),.2);
    if(r)p.v.push((midi(r.f)-p.m)*100);
  }
  if(p.v.length>=9||t>p.to){probe=null;p.v.sort((a,b)=>a-b);p.done(p.v.length>=4?p.v[p.v.length>>1]:null)}
}
function noMic(why){
  const t={blocked:'The game cannot hear your piano yet. It needs permission to use the microphone.',none:'This device has no microphone the game can use.',busy:'The microphone did not start. Another app may be using it. Close that app, then try again.',old:'This browser cannot use the microphone. Update Chrome or Android System WebView, then open the game again.'}[why];
  const more=why==='blocked'&&window.NoteApp?'<button class="key go wide" id="perm">Open settings</button>':'';
  sheet(`<h2 class="big">No microphone</h2><p>${t}</p>${why==='blocked'&&!window.NoteApp?'<p class="note">Tap the lock or settings icon beside the address, allow the microphone, then reload.</p>':''}<div class="btns">${more}<button class="key wide" id="ok">Back</button></div>`);
  if($('perm'))$('perm').onclick=()=>window.NoteApp.openSettings();
  $('ok').onclick=leave;
}

// ---------------------------------------------------------------- sheets
function sheet(html,cls){$('sheet').className=cls||'';$('sheet').innerHTML=html;$('veil').hidden=false;$('sheet').scrollTop=0;$('sheet').focus({preventScroll:true})}
const shut=()=>{$('veil').hidden=true;$('sheet').innerHTML=''};
$('veil').addEventListener('click',e=>{if(e.target===$('veil')&&$('sheet').dataset.easy==='1')shut()});
const easy=v=>$('sheet').dataset.easy=v?'1':'';
const starRow=n=>`<div class="stars" role="img" aria-label="${n} of 3 stars">${[1,2,3].map(k=>`<span class="${k<=n?'on':''}">${ic('star')}</span>`).join('')}</div>`;
const smallStars=n=>[1,2,3].map(k=>`<span class="${k<=n?'on':''}">${ic('star')}</span>`).join('');

// ---------------------------------------------------------------- rounds
const stage=new Stage($('cv'));let G=null,raf=0,lastT=0,again=null;
function loop(ts){
  if($('play').hidden){raf=0;return}
  raf=requestAnimationFrame(loop);                  // first, so that no error can ever stop the picture
  const t=ts/1000,dt=Math.min(.05,Math.max(0,t-lastT));lastT=t;
  if(G){stage.game=G;G.update(dt,t);stage.draw(t)}
}
const roll=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)};
const say=(t,c)=>{const p=$('say').lastElementChild.previousElementSibling;p.textContent=t;p.className=c||''};
let bannerT=0;const banner=t=>{const b=$('banner');b.textContent=t;b.classList.add('on');clearTimeout(bannerT);bannerT=setTimeout(()=>b.classList.remove('on'),2200)};
const CHEER=['Lovely!','Super!','Galing!','Sharp eyes!','Beautiful!','Wow!'];
// the bar shows birds freed in a song, time left in a sprint, and speed in a nonstop run
let barAt=-1;const bar=v=>{const p=Math.round(200*Math.min(1,Math.max(0,v)))/2;if(p!==barAt){barAt=p;$('track').firstElementChild.style.width=p+'%'}};
const ui={
  progress(i,n){if(!G||!G.more)bar(i/n)},
  hearts(k,n){$('hearts').innerHTML=n>1?[...Array(n)].map((_,i)=>`<span class="${i<k?'':'gone'}">${ic('heart')}</span>`).join(''):''},
  clock(s){const t=s+' s';if($('clock').textContent!==t){$('clock').textContent=t;bar(s/G.seconds)}},
  speed(x){if(!G.more)return;const t=x.toFixed(1)+'\u00d7';if($('speed').textContent!==t)$('speed').textContent=t;if(G.most)bar(Math.log(x)/Math.log(G.most))},
  freed(n,good,g){
    prog.gems++;prog.notes++;const s=stats[n.m]||(stats[n.m]={r:0,w:0});if(good)s.r++;
    if(g.type==='chase'||g.type==='nonstop'||g.type==='sprint')$('count').textContent=g.freed;
    say(g.streak>0&&g.streak%10===0?`${g.streak} in a row! ${pick(CHEER)}`:name(n)+'!','ok');
    goal('freed',1);goal('streak',g.streak,true);
    badge('first');if(g.streak>=10)badge('streak');if(g.streak>=30)badge('streak30');if(prog.notes>=100)badge('hundred');if(prog.notes>=1000)badge('thousand');
    piano(g);
  },
  wrong(n,m,tries,g){
    const s=stats[n.m]||(stats[n.m]={r:0,w:0});if(tries===1)s.w++;
    if(m===null)say('Muning got there first!','bad');
    else say(tries>=2&&!g.moving?`That was ${keyName(m)}. Find ${name(n)}.`:`That was ${keyName(m)}. Look again.`,'bad');
    piano(g);
  },
  octave(n,m){say(m>n.m?`Right letter! Now the ${name(n)} further left.`:`Right letter! Now the ${name(n)} further right.`,'bad')},
  title:banner,
  stuck(n){G.tries[G.i]=Math.max(2,G.tries[G.i]||0);say(`This one is ${name(n)}. Press the lit key.`);piano(G)},
  done(g){piano(g);if(g.after)setTimeout(()=>{if(G===g)g.after(g)},g.won?900:1500)}
};
// a small keyboard under the wires; the wanted key lights up when help is due
let pianoKey='';
function piano(g){
  const n=g.notes[g.i],h=n?g.help(g.i):{},lit=n&&!g.over&&(n.fresh||(g.tries[g.i]||0)>=2)?n.m:0;
  const ks=g.span||[60,72];let lo=ks[0]-ks[0]%12,hi=ks[1]+(11-ks[1]%12);if(ks[1]%12===0)hi=ks[1];if(hi-lo<12)hi=lo+12;
  const id=[lo,hi,lit,!!g.letters,set.solfa,h.letter].join();if(id===pianoKey)return;pianoKey=id;
  let w='',b='',x=0;const W=20,H=58;
  for(let m=lo;m<=hi;m++){
    if([1,3,6,8,10].includes(m%12)){b+=`<rect x="${x-6}" y="0" width="12" height="36" rx="1.5" fill="${m===lit?'#ffc531':'#1b2a49'}" stroke="#1b2a49" stroke-width="1.6"/>`;continue}
    w+=`<rect x="${x}" y="0" width="${W}" height="${H}" rx="2.5" fill="${m===lit?'#ffc531':'#fff'}" stroke="#1b2a49" stroke-width="1.6"/>`;
    if(m%12===0||m===lit||g.letters)w+=`<text x="${x+W/2}" y="${H-6}" font-family="Grandstander" font-weight="700" font-size="${set.solfa?8.5:11}" text-anchor="middle" fill="${m%12===0||m===lit?'#1b2a49':'#7c89a3'}">${keyName(m)}</text>`;
    x+=W;
  }
  $('piano').innerHTML=A.svg(x+2,H+2,`<g transform="translate(1 1)">${w}${b}</g>`);
}
async function round(o,list){
  shut();$('home').hidden=true;$('play').hidden=false;$('play').classList.toggle('moving',!!o.moving);
  for(const k of ['hearts','clock','speed','count'])$(k).textContent='';
  $('pal').innerHTML=A.bird(prog.bird);$('mic').innerHTML=ic('ear');pianoKey='';
  const g=new Game(stage,{name,anyOctave:set.any,...o},ui);if(list)g.add(list);if(g.more)g.more(g);
  const ms=g.keys;g.span=o.span||[Math.min(...ms),Math.max(...ms)];
  G=g;stage.fly=[];stage.game=g;await stage.setScene(o.scene||'rice');
  if(ear){const wide=g.moving?0:6;ear.setRange(g.span[0]-wide,g.span[1]+(wide?3:0));ear.reset()}
  $('track').hidden=g.type==='practice'||g.type==='check';barAt=-1;bar(g.seconds?1:0);ui.hearts(g.left,g.hearts);if(g.type==='chase'||g.type==='nonstop'||g.type==='sprint')$('count').textContent='0';
  $('skip').textContent=o.type==='check'?'Skip this check':'Skip this bird';$('skip').hidden=o.type==='cal'||!!o.listen;
  piano(g);say(o.hello||'Press the key for the glowing bird.');
  g.cam=-1e9;g.cam=g.notes[0].x-(g.moving?g.lead()+4:g.anchor()+7);g.paused=false;
  awake(true);lastT=performance.now()/1000;roll();
}
function leave(){
  if(G)G.paused=true;G=null;stopTune();awake(false);closeMic();shut();$('play').hidden=true;$('home').hidden=false;keep();save('nt_stats',stats);save('nt_scores',scores);draw();
}
function pause(){
  if(!G||G.over||G.paused)return;G.paused=true;stopTune();
  sheet(`<h2 class="big mid">Paused</h2><div class="btns"><button class="key go wide" id="p1">Keep playing</button><button class="key wide" id="p2">Start again</button><button class="key wide" id="p3">Stop</button></div>`);
  $('p1').onclick=async()=>{const g=G;if(g.listen){shut();again();return}if(!await openMic())return;shut();ear.reset();if(g.moving)g.hold=Math.max(g.hold,1.4);g.paused=false;roll()};
  $('p2').onclick=()=>again&&again();$('p3').onclick=leave;
}
$('pause').innerHTML=ic('pause');$('pause').onclick=pause;
$('skip').onclick=()=>{if(G&&G.onSkip){G.onSkip();return}if(G&&!G.over&&!G.moving&&!G.listen&&G.i<G.notes.length){G.tries[G.i]=9;G.free(1,true);piano(G);say('Skipped. Here is the next bird.')}};
let lock=null;
async function awake(on){if(window.NoteApp){window.NoteApp.awake(!!on);return}try{if(on&&navigator.wakeLock)lock=await navigator.wakeLock.request('screen');else if(lock){lock.release();lock=null}}catch(e){}}

// microphone permission, then one middle C to be sure the game hears the piano
async function begin(play){
  again=()=>begin(play);
  if(!set.ok&&!(stream&&stream.active)){
    sheet(`<div class="pics">${A.bird(prog.bird)}</div><h2 class="big">Let the game hear your piano</h2><p>Note Adventure listens through the microphone to tell which key you press.</p><p class="note">The sound is used only at that moment. It is never recorded and never leaves this device.</p><div class="btns"><button class="key go wide" id="ok">Use the microphone</button><button class="plain" id="no">Not now</button></div>`);
    $('no').onclick=shut;$('ok').onclick=async()=>{if(await openMic())check(play)};return;
  }
  if(!await openMic())return;if(set.ok)play();else check(play);
}
function check(play){
  const c=S.pitch('C4');let ok=false;
  round({type:'check',letters:true,scene:'rice',hello:'Press middle C, the C nearest the middle of your keyboard.',span:[60,71],onSkip(){set.ok=true;save('nt_set',set);play()},
    heard(ev){const n=ev.note,g=G;if(ok)return;
      if(n===60){
        ok=true;g.key(ev);set.ok=true;save('nt_set',set);say('I can hear you!','ok');
        // a piano that is a little out of tune: remember by how much
        measure(60,c=>{if(c!==null&&!Object.keys(cal).length&&Math.abs(c)>8){cal={60:Math.round(c*10)/10};save('nt_cal',cal)}});
        setTimeout(()=>{if(G===g){g.paused=true;play()}},1000)}
      else if(n%12===0)say(n>60?'That is a higher C. Try the next C to the left.':'That is a lower C. Try the next C to the right.','bad');
      else say(`I heard ${keyName(n)}. If you pressed C, set Transpose to 0 on your keyboard.`,'bad')}},[{...c,dur:1,beat:0,fresh:true}]);
}

// ---------------------------------------------------------------- lists of random birds
function randomBirds(pool,n,fresh){
  const out=[],w=pool.map(p=>{const s=stats[p.m];return s?1+3*s.w/(s.r+s.w):1.6});let last=null,same=0;
  for(const p of fresh||[])for(let k=0;k<2;k++)out.push({...p,dur:1,fresh:k===0||fresh.length<3});
  while(out.length<n){
    let r=Math.random()*w.reduce((a,b)=>a+b,0),i=0;while(i<pool.length-1&&(r-=w[i])>0)i++;
    const p=pool[i];if(last&&p.m===last.m&&(pool.length>2||++same>1))continue;if(!last||p.m!==last.m)same=0;last=p;out.push({...p,dur:1});
  }
  return out.map((p,k)=>({...p,beat:k}));
}
const pools=l=>L.pool(l.notes);

function playLevel(id,opt){
  const l=L.byId[id],w=L.WORLDS[l.world],o={scene:w.id,clef:l.clef||'treble',after:g=>levelDone(l,g)};
  const letters=opt&&opt.letters!==undefined?opt.letters:!!l.letters;
  if(l.k==='song')round({...o,type:'song',letters,hello:'Play the tune. The birds wait for you.'},S.parse(l.song,l.shift));
  if(l.k==='run')round({...o,type:'run',letters,moving:true,hearts:3,speed:()=>l.v,hello:'Free each bird before it reaches Muning!'},S.parse(l.song,l.shift));
  if(l.k==='lesson'){const f=L.pool(l.fresh);round({...o,type:'lesson',letters:true,hello:'New birds! Press the lit key.'},randomBirds(pools(l),l.n,f))}
  if(l.k==='quiz')round({...o,type:'quiz',hello:'No letters now. Read the wires.'},randomBirds(pools(l),l.n));
  if(l.k==='chase')round({...o,type:'chase',moving:true,hearts:3,speed:g=>l.v*(1+.35*g.i/Math.max(1,g.notes.length)),hello:'Muning is hunting! Free the birds.'},randomBirds(pools(l),l.n));
}
const ratioStars=r=>r>=.9?3:r>=.75?2:r>=.5?1:0;
const starsOf=g=>g.moving?(!g.won?0:g.left===g.hearts?3:g.left===g.hearts-1?2:1):ratioStars(g.clean/g.notes.length);
function levelDone(l,g){
  const st=starsOf(g),before=prog.stars[l.id]||0,bonus=st*10;
  if(st>before)prog.stars[l.id]=st;if(l.song)songStars(l.song,st);
  prog.gems+=bonus;if(st){goal('level',1);if(l.song)goal('song',1)}if(st===3)goal('three',1);
  if(l.song&&st)badge('song');if(l.k==='chase'&&st)badge('chase');if(L.WORLDS[l.world].levels.every(x=>prog.stars[x.id]))badge('w'+(l.world+1));if(L.list.every(x=>prog.stars[x.id]))badge('champ');
  keep();
  const nx=L.list[l.pos+1];
  result({st,title:st?'Level complete':g.moving?'Muning won this time':'Almost there',
    line:st?`${g.clean} of ${g.notes.length} birds on the first try.`:g.moving?`You freed ${g.freed} birds. Try once more.`:`${g.clean} of ${g.notes.length} on the first try. Half of them wins a star.`,
    gain:g.freed+bonus,next:st&&nx&&open(nx)?()=>levelSheet(nx.id):null,again:()=>playLevel(l.id,{letters:g.letters}),cat:g.moving?(st?'dizzy':'sit'):null});
}
const songStars=(id,st)=>{if(st>(prog.songs[id]||0))prog.songs[id]=st};
function result(o){
  if(o.st)jingle([[72,0,.18],[76,.12,.18],[79,.24,.18],[84,.36,.6]]);else jingle([[67,0,.22],[64,.18,.4]]);
  sheet(`${o.cat?`<div class="pics">${A.cat(o.cat)}${A.bird(prog.bird)}</div>`:''}${o.st!==undefined?starRow(o.st):''}<h2 class="big mid">${o.title}</h2><p class="mid">${o.line}</p><p class="mid"><span class="gain">${ic('gem')} +${o.gain}</span></p>${newBadges()}<div class="btns">${o.next?'<button class="key go wide" id="nx">Next level</button>':''}<button class="key wide${o.next?'':' go'}" id="ag">Play again</button><button class="key wide" id="hm">Done</button></div>`);
  if(o.next)$('nx').onclick=o.next;$('ag').onclick=o.again;$('hm').onclick=leave;again=o.again;
}

// ---------------------------------------------------------------- hearing a song first
let tune=[];const stopTune=()=>{const t=ctx?ctx.currentTime:0;tune.forEach(g=>{try{g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(0,t)}catch(e){}});tune=[]};
async function hear(id,shift,back,scene,clef){
  audio();const ns=S.parse(id,shift),bpm=S.byId[id].bpm;again=()=>hear(id,shift,back,scene,clef);
  await round({type:'listen',listen:true,letters:true,scene,clef,bpm,hello:'Listen and watch the birds.',after:()=>back()},ns);
  const t=ctx.currentTime+1;G.t0=performance.now()/1000+1;tune=ns.map(n=>tone(n.m,t+n.beat*60/bpm,n.dur*60/bpm));
}

// ---------------------------------------------------------------- songs, nonstop, sprint, practice
function playSong(id,o){
  const s=S.byId[id],sc=sceneOf(s);
  const done=g=>{const st=starsOf(g),bonus=st*10;songStars(id,st);prog.gems+=bonus;if(st){goal('song',1);badge('song')}if(st===3)goal('three',1);keep();
    result({st,title:st?s.t:g.moving?'Muning won this time':'Almost there',line:g.moving&&!st?`You freed ${g.freed} birds.`:`${g.clean} of ${g.notes.length} notes on the first try.`,gain:g.freed+bonus,again:()=>playSong(id,o),cat:g.moving?(st?'dizzy':'sit'):null})};
  if(o.race)round({type:'run',scene:sc,letters:o.letters,moving:true,hearts:3,speed:()=>o.v,hello:'Free each bird before it reaches Muning!',after:done},S.parse(id));
  else round({type:'song',scene:sc,letters:o.letters,hello:'Play the tune. The birds wait for you.',after:done},S.parse(id));
}
const sceneOf=s=>({first:'rice',pinoy:'fiesta',folk:'village',xmas:'xmas',classic:'hall'}[s.g]);
// Songs follow one another. The wire speeds up a little every moment and levels off near the
// fastest pace at which the microphone still hears every key.
const runKey=(lv,lives)=>`Nonstop ${lv}${lives>1?', 3 hearts':''}${set.ltr?', letters':''}`;
const PACE={easy:{v:1.35,up:.0095,top:7.2},medium:{v:2,up:.0085,top:8.2},hard:{v:2.8,up:.0075,top:9.2}};
function playNonstop(){
  const lv=set.start,p=PACE[lv],lives=set.lives,order=L.NONSTOP[lv].slice();let bag=[],n=0;const scenes=['rice','village','beach','fiesta','windy','xmas','hall'];
  const deal=()=>{if(!bag.length){bag=order.slice();for(let i=bag.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[bag[i],bag[j]]=[bag[j],bag[i]]}
    if(n===0){const f=order.slice(0,4),k=bag.indexOf(pick(f));bag.push(bag.splice(k,1)[0])}}return bag.pop()};
  round({type:'nonstop',scene:pick(scenes),moving:true,hearts:lives,letters:set.ltr,colors:lv==='easy',most:p.top/p.v,span:lv==='easy'?[60,72]:lv==='medium'?[55,79]:[57,84],
    speed:g=>p.v+(p.top-p.v)*(1-Math.exp(-g.t*p.up*p.v/(p.top-p.v))),
    more(g){const id=deal(),s=S.byId[id];n++;g.add(S.parse(id),n>1?s.t:null);if(n===1)setTimeout(()=>banner(s.t),500)},
    hello:lives===1?'One mistake ends the run. Go!':'Three hearts. Go!',
    after(g){
      const key=runKey(lv,lives),best=record(key,g.freed),top=g.speed(g)/g.speed({t:0}),e=g.why;
      goal('nonstop',1);if(g.freed>=50)badge('run50');if(g.freed>=150)badge('run150');keep();
      result({title:best?'New best run!':'Good run!',line:`You freed <b>${g.freed} birds</b> and reached ${top.toFixed(1)}\u00d7 speed.${e?`<br><span class="note">${e}</span>`:''}`,gain:g.freed,again:playNonstop,cat:'sit'});
    }});
}
function playSprint(lv){
  const pool=L.pool({Easy:'C4 D4 E4 F4 G4',Medium:'C4 D4 E4 F4 G4 A4 B4 C5 D5 E5 F5 G5',Hard:'G3 A3 B3 C4 D4 E4 F4 G4 A4 B4 C5 D5 E5 F5 G5 A5'}[lv]);
  round({type:'sprint',scene:'windy',seconds:60,span:[pool[0].m,pool[pool.length-1].m],more:g=>g.add(randomBirds(pool,40)),hello:'60 seconds. How many birds can you free?',
    after(g){const best=record(`Star Sprint: ${lv}`,g.freed);goal('sprint',1);if(g.freed>=15)badge('sprint');keep();result({title:best?'New best sprint!':'Time!',line:`You freed <b>${g.freed} birds</b> in 60 seconds.`,gain:g.freed,again:()=>playSprint(lv)})}});
}
function practice(lo,hi,sharps){
  const pool=[];for(let m=lo;m<=hi;m++){const b=[1,3,6,8,10].includes(m%12);if(b&&!sharps)continue;pool.push(S.pitch((['C','C#','D','Eb','E','F','F#','G','G#','A','Bb','B'][m%12])+(Math.floor(m/12)-1)))}
  const clef=hi<=60?'bass':lo>=55?'treble':'grand';
  round({type:'practice',scene:'village',clef,span:[lo,hi],more:g=>g.add(randomBirds(pool,40)),hello:'Free practice. Stop when you like.',after(){}});
}
function record(key,score){
  if(score<=0)return false;const l=scores[key]||[],best=!l.length||score>l[0].s;
  l.push({n:player(),s:score});l.sort((a,b)=>b.s-a.s);scores[key]=l.slice(0,5);save('nt_scores',scores);return best;
}
// remember what ended a run, in words that help next time
const lose0=Game.prototype.lose;Game.prototype.lose=function(ev){const n=this.notes[this.i];if(n)this.why=ev?`You pressed ${keyName(ev.note)}, the bird was ${name(n)}.`:`The last bird was ${name(n)}. Muning reached it first.`;return lose0.call(this,ev)};

// ---------------------------------------------------------------- badges and daily quests
const BADGES={first:['note','First bird'],streak:['star','10 in a row'],streak30:['star','30 in a row'],hundred:['nest','100 birds'],thousand:['nest','1,000 birds'],song:['note','First song'],chase:['run','Beat Muning'],sprint:['run','15 in a sprint'],run50:['run','50 nonstop'],run150:['run','150 nonstop'],days3:['check','3 days in a row'],days7:['check','7 days in a row'],
  ...Object.fromEntries(L.WORLDS.map((w,i)=>['w'+(i+1),['house',w.name]])),champ:['star','Quest champion']};
let fresh=[];
function badge(id){if(!BADGES[id]||prog.badges.includes(id))return;prog.badges.push(id);prog.gems+=15;fresh.push(id);if(G&&!G.over)banner('New badge: '+BADGES[id][1])}
const newBadges=()=>{const f=fresh;fresh=[];return f.length?`<div class="badges">${f.map(k=>`<span class="badge"><i>${ic(BADGES[k][0])}</i>${BADGES[k][1]}</span>`).join('')}</div>`:''};
const GOALS=[['freed',40,'Free 40 birds',20],['freed',80,'Free 80 birds',35],['level',2,'Finish 2 levels',25],['song',1,'Play a whole song',20],['song',3,'Play 3 songs',35],['streak',12,'Free 12 birds in a row',25],['three',1,'Win 3 stars once',30],['nonstop',1,'Try a Nonstop run',20],['sprint',1,'Try a Star Sprint',20]];
function daily(){
  const d=today();if(prog.daily.day===d)return prog.daily;
  let r=[...d].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);const next=()=>(r=(r*1103515245+12345)>>>0)/4294967296,used=[],list=[];
  // a new player starts with three simple ones
  if(prog.notes<60)for(const i of [0,2,3]){const g=GOALS[i];used.push(g[0]);list.push({k:g[0],need:g[1],t:g[2],win:g[3],now:0})}
  while(list.length<3){const g=GOALS[Math.floor(next()*GOALS.length)];if(used.includes(g[0]))continue;used.push(g[0]);list.push({k:g[0],need:g[1],t:g[2],win:g[3],now:0})}
  prog.daily={day:d,list};return prog.daily;
}
function goal(k,v,max){
  const d=daily();
  for(const g of d.list)if(g.k===k&&g.now<g.need){g.now=Math.min(g.need,max?Math.max(g.now,v):g.now+v);if(g.now>=g.need){prog.gems+=g.win;if(G)banner(`Quest done: ${g.t}`)}}
  if(prog.days.last!==d.day){const y=new Date();y.setDate(y.getDate()-1);const ys=y.getFullYear()+'-'+String(y.getMonth()+1).padStart(2,'0')+'-'+String(y.getDate()).padStart(2,'0');prog.days={last:d.day,count:prog.days.last===ys?(prog.days.count||0)+1:1};if(prog.days.count>=3)badge('days3');if(prog.days.count>=7)badge('days7')}
}

// ---------------------------------------------------------------- home: header and tabs
let tab='quest';
function draw(){
  $('pet').innerHTML=A.bird(prog.bird);$('nick').textContent=player();
  $('stars').innerHTML=ic('star')+starSum();$('gems').innerHTML=ic('gem')+prog.gems;
  ({quest:drawQuest,songs:drawSongs,nonstop:drawNonstop,nest:drawNest,grown:drawGrown})[tab]();
}
function go(t){
  tab=t;document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('on',x.id==='t-'+t));
  document.querySelectorAll('#nav button').forEach(x=>x.classList.toggle('on',x.dataset.t===t));
  draw();document.querySelector('main').scrollTop=0;if(t==='quest')toNext();
}
$('nav').innerHTML=[['quest','house','Quest'],['songs','note','Songs'],['nonstop','run','Nonstop'],['nest','nest','My nest']].map(([t,i,n])=>`<button data-t="${t}" class="${t==='quest'?'on':''}">${ic(i)}<span>${n}</span></button>`).join('');
$('nav').querySelectorAll('button').forEach(b=>b.onclick=()=>go(b.dataset.t));
$('who').onclick=()=>go('nest');
// grown-ups: hold the gear for a moment
(()=>{const b=$('gear');b.insertAdjacentHTML('beforeend',ic('gear'));let t0=0,id=0;
  const step=()=>{const p=Math.min(1,(performance.now()-t0)/1100);b.firstElementChild.style.setProperty('--p',p*100+'%');if(p>=1){stop();go('grown')}else id=requestAnimationFrame(step)};
  const stop=()=>{cancelAnimationFrame(id);id=0;b.firstElementChild.style.setProperty('--p','0%')};
  b.addEventListener('pointerdown',e=>{e.preventDefault();t0=performance.now();stop();id=requestAnimationFrame(step)});
  for(const e of ['pointerup','pointerleave','pointercancel'])b.addEventListener(e,()=>{if(id&&performance.now()-t0<900){toast('Grown-ups: press and hold this button.')}stop()});
  b.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')go('grown')});b.addEventListener('contextmenu',e=>e.preventDefault());
})();
let toastT=0;function toast(t){let b=$('toast');if(!b){b=document.createElement('div');b.id='toast';b.style.cssText='position:fixed;left:50%;bottom:86px;transform:translateX(-50%);background:#1b2a49;color:#fff;font-weight:700;padding:11px 18px 8px;border-radius:8px;max-width:92vw;text-align:center;z-index:9';b.setAttribute('role','status');document.body.append(b)}b.textContent=t;b.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>b.hidden=true,2600)}

// ---------------------------------------------------------------- the quest map
const furthest=()=>L.list.reduce((a,l)=>prog.stars[l.id]?Math.max(a,l.pos):a,-1);
const season=w=>w.season&&[10,11,0].includes(new Date().getMonth());
// the next two levels are always open, so nobody gets stuck on one
const open=l=>set.unlock||l.pos<=furthest()+2||season(L.WORLDS[l.world]);
const nextLevel=()=>L.list.find(l=>!prog.stars[l.id]&&l.pos<=furthest()+2)||L.list.find(l=>!prog.stars[l.id]);
function houseSvg(l,ok){
  const st=prog.stars[l.id]||0,wall=!ok?'#c9d5e6':st?'#ffc531':'#fff',roof=!ok?'#93a4bf':A.SCENES[L.WORLDS[l.world].id].accent,hole=ok?'#1b2a49':'#7f90ad';
  const n=L.WORLDS[l.world].levels.indexOf(l)+1;
  const inner=!ok?`<g transform="translate(26 45) scale(.7)" color="#fff">${A.icon('lock').replace(/<svg[^>]*>|<\/svg>/g,'')}</g>`
    :l.k==='chase'?`<svg x="23" y="38" width="34" height="36" viewBox="60 2 78 80">${A.cat('sit').replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg>`
    :`<text x="40" y="66" font-family="Grandstander" font-weight="800" font-size="25" text-anchor="middle" fill="#fff">${n}</text>`;
  return A.svg(80,92,`<path d="M40 0v12" stroke="#1b2a49" stroke-width="3"/><rect x="13" y="32" width="54" height="52" rx="4" fill="${wall}" stroke="#1b2a49" stroke-width="3"/><path d="M4 38L40 9l36 29z" fill="${roof}" stroke="#1b2a49" stroke-width="3" stroke-linejoin="round"/><circle cx="40" cy="57" r="17.500" fill="${l.k==='chase'&&ok?'#dcf0fb':hole}"${l.k==='chase'&&ok?' stroke="#1b2a49" stroke-width="2.500"':''}/>${inner}<path d="M34 84h12" stroke="#1b2a49" stroke-width="6" stroke-linecap="round"/>`,'aria-hidden="true"');
}
function drawQuest(){
  const d=daily(),nx=nextLevel();
  const goals=d.list.map(g=>`<div class="goal${g.now>=g.need?' done':''}"><b>${g.t}</b><span class="win">${g.now>=g.need?ic('check'):ic('gem')+g.win}</span><div class="bar"><i style="width:${100*g.now/g.need}%"></i></div></div>`).join('');
  const days=prog.days.last&&prog.days.count>1?`<b>${prog.days.count} days in a row</b>`:'';
  const wire=ls=>`<div class="wire"><svg viewBox="0 0 400 26" preserveAspectRatio="none" aria-hidden="true"><path d="M0 3Q200 25 400 3" fill="none" stroke="#1b2a49" stroke-width="2.600" vector-effect="non-scaling-stroke"/></svg>${ls.map(l=>{const ok=open(l),st=prog.stars[l.id]||0;return `<button class="lv${nx&&l.id===nx.id?' next':''}" data-id="${l.id}"${ok?'':' disabled'} aria-label="${esc(l.t)}, ${ok?st+' of 3 stars':'locked'}"><span class="box">${houseSvg(l,ok)}</span><span class="st">${smallStars(st)}</span><span class="nm">${esc(l.t)}</span></button>`}).join('')}</div>`;
  $('t-quest').innerHTML=`<div id="today"><div class="head"><h3>Today</h3>${days}</div>${goals}</div>`+L.WORLDS.map(w=>`<div class="place" style="background-image:url(&quot;${A.uri(A.scene(w.id)).replace(/"/g,'%22')}&quot;)"><div class="sign"><h2>${w.name}</h2><p>${w.about}</p></div><div class="wires">${wire(w.levels.slice(0,4))}${wire(w.levels.slice(4))}</div></div>`).join('');
  $('t-quest').querySelectorAll('.lv').forEach(b=>b.onclick=()=>levelSheet(b.dataset.id));
}
function toNext(){const b=document.querySelector('.lv.next');if(b&&furthest()>=0)b.closest('.place').scrollIntoView({block:'center'})}
function levelSheet(id){
  const l=L.byId[id],w=L.WORLDS[l.world],n=w.levels.indexOf(l)+1,s=l.song&&S.byId[l.song],hist=prog.stars[id]||0;
  const text={lesson:`New birds: <b>${l.fresh?L.pool(l.fresh).map(name).join(', '):''}</b>. The key lights up the first time.`,quiz:'No letters this time. Read the wires, then press the key.',song:'Play the tune at your own pace. The birds wait for you.',run:'The birds are moving. Free each one before it reaches Muning. You have 3 hearts.',chase:`Muning is hunting. Free all ${l.n} birds. You have 3 hearts.`}[l.k];
  sheet(`<div class="pics">${l.k==='run'||l.k==='chase'?A.cat('crouch'):''}${A.bird(prog.bird)}</div><p class="note">${w.name}, level ${n} of 8</p><h2 class="big">${esc(l.t)}</h2><p>${text}</p>${s?`<p class="note">${esc(s.by)}${s.note?', '+s.note:''}</p>`:''}${hist?`<p class="song" style="border:0;min-height:0;display:block;padding:0"><span class="st">${smallStars(hist)}</span></p>`:''}${s?`<label class="tick"><input type="checkbox" id="lt"${l.letters?' checked':''}> Show letters</label>`:''}<div class="btns"><button class="key go wide" id="st">Start</button>${s?'<button class="key wide" id="hr">Listen first</button>':''}<button class="plain" id="cl">Close</button></div>`);easy(true);
  const lt=()=>$('lt')?{letters:$('lt').checked}:undefined;
  $('st').onclick=()=>{const o=lt();begin(()=>playLevel(id,o))};$('cl').onclick=()=>$('play').hidden?shut():leave();
  if(s)$('hr').onclick=()=>hear(l.song,l.shift,()=>{leave();levelSheet(id)},w.id,l.clef);
}

// ---------------------------------------------------------------- songs
const GROUPS=[['first','First songs'],['pinoy','Filipino songs'],['xmas','Christmas songs'],['folk','Songs from many places'],['classic','Classical pieces']];
function drawSongs(){
  const xm=season({season:true}),order=xm?['xmas','first','pinoy','folk','classic']:['first','pinoy','folk','classic','xmas'];
  $('t-songs').innerHTML=`<h2>${S.list.length} songs to play</h2>`+order.map(g=>{const nm=GROUPS.find(x=>x[0]===g)[1];
    return `<div class="group"><h3>${nm}</h3>${S.list.filter(s=>s.g===g).sort((a,b)=>a.lv-b.lv).map(s=>`<button class="song" data-id="${s.id}"><span class="bd">${A.bird(A.BIRDS[(s.lv*2+s.id.length)%A.BIRDS.length].id)}</span><span><b>${esc(s.t)}</b><small>${esc(s.by)}, ${HARD[s.lv]}</small></span><span class="st">${smallStars(prog.songs[s.id]||0)}</span></button>`).join('')}</div>`}).join('');
  $('t-songs').querySelectorAll('.song').forEach(b=>b.onclick=()=>songSheet(b.dataset.id));
}
function songSheet(id){
  const s=S.byId[id];
  sheet(`<h2 class="big">${esc(s.t)}</h2><p class="note">${esc(s.by)}${s.note?', '+s.note:''}</p><label class="tick"><input type="checkbox" id="lt"${s.lv<3?' checked':''}> Show letters</label><div class="btns"><button class="key go wide" id="a1">Play at my own pace</button><button class="key wide" id="a2">Race Muning</button></div><label>Race speed <small id="vv"></small><input type="range" id="v" min="14" max="45" value="22"></label><div class="btns"><button class="key wide" id="a3">Listen</button><button class="plain" id="cl">Close</button></div>`);easy(true);
  const v=()=>$('v').value/10,sh=()=>$('vv').textContent=v()<1.9?'slow':v()<2.8?'medium':v()<3.7?'fast':'very fast';sh();$('v').oninput=sh;
  const o=r=>({letters:$('lt').checked,race:r,v:v()});
  $('a1').onclick=()=>{const q=o(false);begin(()=>playSong(id,q))};$('a2').onclick=()=>{const q=o(true);begin(()=>playSong(id,q))};
  $('a3').onclick=()=>hear(id,0,()=>{leave();songSheet(id)},sceneOf(s));$('cl').onclick=shut;
}

// ---------------------------------------------------------------- nonstop
function drawNonstop(){
  const l=scores[runKey(set.start,set.lives)]||[];
  const P=(id,opts,v)=>`<div class="pick${opts.length===2?' two':''}" id="${id}" role="group">${opts.map(([k,t])=>`<button data-v="${k}" aria-pressed="${String(v)===String(k)}">${t}</button>`).join('')}</div>`;
  $('t-nonstop').innerHTML=`<div class="stack"><div class="hero" style="background-image:url(&quot;${A.uri(A.scene('village')).replace(/"/g,'%22')}&quot;)">${[0,1,2,3,4].map(i=>`<div class="w" style="top:${92+i*17}px"></div>`).join('')}<div class="ct" style="top:-26px">${A.cat('crouch')}</div><div class="bd" style="right:30%;top:66px">${A.bird(prog.bird)}</div><div class="bd" style="right:6%;top:100px">${A.bird('pipit')}</div></div>
  <h2>Nonstop</h2><p>Song after song without a break. The wires speed up little by little, and the run lasts until you make a mistake.</p>
  <h3>Songs</h3>${P('n1',[['easy','Easy'],['medium','Medium'],['hard','Hard']],set.start)}
  <h3>Mistakes</h3>${P('n2',[[1,'One ends it'],[3,'3 hearts']],set.lives)}
  <h3>Letters under the birds</h3>${P('n3',[['false','Hide'],['true','Show']],set.ltr)}
  <button class="key go wide" id="ns" style="margin-top:22px">Start the run</button>
  <h3>Best runs</h3>${board(l,' birds')}
  <h2 style="margin-top:34px">Star Sprint</h2><p>How many birds can you free in 60 seconds?</p>
  <div class="row" id="sp">${['Easy','Medium','Hard'].map(k=>`<button class="key" data-v="${k}">${k}</button>`).join('')}</div>
  <ul class="board">${['Easy','Medium','Hard'].map(k=>[k,scores['Star Sprint: '+k]]).filter(x=>x[1]&&x[1].length).map(([k,x])=>`<li><span>${k}: ${esc(x[0].n)}</span><b>${x[0].s} birds</b></li>`).join('')}</ul></div>`;
  $('n1').querySelectorAll('button').forEach(b=>b.onclick=()=>{set.start=b.dataset.v;save('nt_set',set);drawNonstop()});
  $('n2').querySelectorAll('button').forEach(b=>b.onclick=()=>{set.lives=+b.dataset.v;save('nt_set',set);drawNonstop()});
  $('n3').querySelectorAll('button').forEach(b=>b.onclick=()=>{set.ltr=b.dataset.v==='true';save('nt_set',set);drawNonstop()});
  $('ns').onclick=()=>begin(playNonstop);$('sp').querySelectorAll('button').forEach(b=>b.onclick=()=>begin(()=>playSprint(b.dataset.v)));
}
const HARD=['','easy','easy','medium','hard','hard'];
const board=(l,u)=>l.length?`<ol class="board">${l.map(r=>`<li><span>${esc(r.n)}</span><b>${r.s}${u}</b></li>`).join('')}</ol>`:'<p class="note">No runs yet. Yours will be the first.</p>';

// ---------------------------------------------------------------- the nest
function drawNest(){
  const old=Object.entries(scores).filter(([k])=>!/^(Nonstop|Star Sprint)/.test(k));
  $('t-nest').innerHTML=`<div class="stack"><label><h3>Your name</h3><input type="text" id="nm" maxlength="14" placeholder="Nickname" autocomplete="off" value="${esc(load('nt_player',''))}"></label>
  <h2>Birds</h2><p class="note">Every bird you free gives a gem. Spend gems to invite new birds.</p>
  <div class="birds">${A.BIRDS.map(b=>{const own=prog.birds.includes(b.id),me=prog.bird===b.id;return `<button data-id="${b.id}" class="${me?'me':own?'':'off'}" aria-label="${b.name}, ${b.en}${own?'':', '+b.cost+' gems'}"><span class="bd">${A.bird(b.id)}</span>${b.name}<br><small>${me?'Flying with you':own?b.en:`<span class="cost">${ic('gem')}${b.cost}</span>`}</small></button>`}).join('')}</div>
  <h2>Badges</h2><div class="badges">${Object.entries(BADGES).map(([k,[i,t]])=>`<span class="badge${prog.badges.includes(k)?'':' off'}"><i>${ic(i)}</i>${t}</span>`).join('')}</div>
  <h2>Birds freed so far</h2><p><b>${prog.notes.toLocaleString('en')}</b></p>
  ${old.length?`<details><summary>Scores from the first version</summary>${old.map(([k,l])=>`<p><b>${esc(k)}</b></p>${board(l,'')}`).join('')}</details>`:''}</div>`;
  $('nm').onchange=()=>{save('nt_player',$('nm').value.trim());$('nick').textContent=player()};
  $('t-nest').querySelectorAll('.birds button').forEach(b=>b.onclick=()=>{
    const x=A.birdById[b.dataset.id];
    if(prog.birds.includes(x.id)){prog.bird=x.id;keep();draw();return}
    if(prog.gems<x.cost){toast(`${x.name} costs ${x.cost} gems. You need ${x.cost-prog.gems} more.`);return}
    sheet(`<div class="pics">${A.bird(x.id)}</div><h2 class="big mid">Invite ${x.name}?</h2><p class="mid">${x.en}, for ${x.cost} gems.</p><div class="btns"><button class="key go wide" id="y">Invite</button><button class="key wide" id="n">Not now</button></div>`);easy(true);
    $('n').onclick=shut;$('y').onclick=()=>{prog.gems-=x.cost;prog.birds.push(x.id);prog.bird=x.id;keep();audio();jingle([[76,0,.15],[79,.1,.15],[84,.2,.5]]);shut();draw()};
  });
}

// ---------------------------------------------------------------- grown-ups
function calLine(){const n=Object.keys(cal).length,own=Object.prototype.hasOwnProperty.call(profiles,active);return n?`In use: ${own?esc(active):'not named'}, ${n} ${n===1?'key':'keys'}${own&&JSON.stringify(cal)!==JSON.stringify(profiles[active])?' (changed since you saved it)':''}.`:'Not calibrated. That is fine for most electronic keyboards.'}
function drawGrown(){
  const weak=Object.entries(stats).filter(([,s])=>s.w).sort((a,b)=>b[1].w/(b[1].r+b[1].w)-a[1].w/(a[1].r+a[1].w)).slice(0,6);
  const tk=(id,t,v)=>`<label class="tick"><input type="checkbox" id="${id}"${v?' checked':''}> ${t}</label>`;
  $('t-grown').innerHTML=`<h3>Notes that need practice</h3><div class="stack"><p>${weak.length?weak.map(([m,s])=>`<b>${keyName(+m)}${Math.floor(m/12)-1}</b> missed ${s.w} of ${s.r+s.w}`).join('<br>'):'None yet.'}</p>
  <div class="row"><select id="rg" aria-label="Range"><option value="60,79">Treble, C4 to G5</option><option value="48,60">Bass, C3 to C4</option><option value="48,84">Both clefs, C3 to C6</option><option value="36,96">All 61 keys</option></select></div>${tk('sh','Sharps and flats',false)}<button class="key" id="pr">Free practice</button></div>
  <h3>So the game hears well</h3><div class="stack"><ul class="tips"><li>Put the phone or tablet close to the keyboard's speaker, and turn the volume up a little.</li><li>Choose a piano sound. Electric piano, organ and strings are harder to tell apart.</li><li>Turn off rhythm, sustain and Transpose.</li><li>Lift each finger when the next key goes down. Holding many keys together confuses the game.</li></ul></div>
  <h3>Settings</h3><div class="stack">${tk('s1','Accept the right letter in any octave',set.any)}${tk('s2','Open every quest level',set.unlock)}${tk('s3','Say Do, Re, Mi instead of C, D, E',set.solfa)}
  <label>Microphone sensitivity <small>(move right if soft notes are missed)</small><input type="range" id="sn" min="1" max="100" value="${set.sens}"></label>
  <button class="key" id="sc">Test the microphone</button></div>
  <h3>Calibration</h3><div class="stack"><p class="note">Only needed if the game hears the wrong key. Set Transpose to 0, turn rhythm and sustain off, choose a piano sound, and press one key at a time.</p><p id="cl0"><b>${calLine()}</b></p>
  <div class="row"><button class="key" id="c1">Calibrate every C and G</button></div>
  <div class="row"><select id="ck" aria-label="Key">${[...Array(61)].map((_,i)=>`<option value="${36+i}"${i===24?' selected':''}>${NAMES[i%12]}${Math.floor((36+i)/12)-1}</option>`).join('')}</select><button class="key" id="c2">Calibrate one key</button></div>
  <div class="row"><input type="text" id="pn" maxlength="40" placeholder="Name, e.g. Living room" value="${esc(active)}" style="flex:1;min-width:150px"><button class="key" id="ps">Save</button></div>
  <div class="row"><select id="pf" aria-label="Saved calibrations"><option value="">${Object.keys(profiles).length?'Load a saved one':'Nothing saved yet'}</option>${Object.keys(profiles).map(k=>`<option${k===active?' selected':''}>${esc(k)}</option>`).join('')}</select><button class="plain" id="pd">Delete</button><button class="plain" id="cc">Clear</button></div></div>
  <h3>Backup, or move to another device</h3><div class="stack"><p class="note">The code holds stars, gems, scores and calibration. Make it here, then paste it on the other device and tap Restore.</p><textarea id="bk" rows="3" aria-label="Backup code"></textarea><div class="row"><button class="key" id="b1">Make the code</button><button class="key" id="b2">Restore</button></div></div>
  <h3>Start over</h3><div class="stack"><button class="plain" id="rs">Erase stars, gems and scores</button></div>
  <h3>Privacy</h3><div class="stack"><p>Note Adventure collects nothing. The microphone sound is checked on this device, at that moment, to tell which key was pressed. It is never recorded, stored or sent. Stars, scores and the nickname stay on this device. There are no ads, accounts or purchases.</p><p class="note">Full policy: kindar29.github.io/note-trainer/privacy.html</p></div>
  <h3>About</h3><div class="stack"><p class="note">Version ${VERSION}. All melodies are traditional or by composers whose works are in the public domain. Typeface: Grandstander. Music symbols: from a font by Steinberg. Both are used under the SIL Open Font License 1.1.</p></div>`;
  const bind=(id,k)=>$(id).onchange=()=>{set[k]=$(id).checked;save('nt_set',set)};bind('s1','any');bind('s2','unlock');bind('s3','solfa');
  $('sn').onchange=()=>{set.sens=+$('sn').value;save('nt_set',set)};
  $('pr').onclick=()=>{const [a,b]=$('rg').value.split(',').map(Number),q=$('sh').checked;begin(()=>practice(a,b,q))};
  $('sc').onclick=()=>{again=$('sc').onclick;openMic().then(ok=>ok&&check(()=>{toast('The game hears your piano.');leave()}))};
  $('c1').onclick=()=>calibrate([36,43,48,55,60,67,72,79,84,91,96]);$('c2').onclick=()=>calibrate([+$('ck').value]);
  $('cc').onclick=()=>{cal={};active='';save('nt_cal',cal);save('nt_active','');drawGrown();toast('Calibration cleared. Saved ones are kept.')};
  $('ps').onclick=()=>{const n=$('pn').value.trim();if(!n)return toast('Type a name first.');if(!Object.keys(cal).length)return toast('Calibrate first, then save.');profiles={...profiles,[n]:{...cal}};active=n;const ok=save('nt_profiles',profiles)&&save('nt_active',n);drawGrown();toast(ok?`Saved ${n}.`:'This browser blocks storage, so it will not be kept.')};
  $('pf').onchange=()=>{const n=$('pf').value;if(!n)return;active=n;cal={...profiles[n]};save('nt_active',n);save('nt_cal',cal);drawGrown();toast(`Loaded ${n}.`)};
  $('pd').onclick=()=>{const n=$('pf').value;if(!n)return toast('Choose a saved one to delete.');ask(`Delete ${esc(n)}?`,'Delete',()=>{delete profiles[n];if(active===n){active='';save('nt_active','')}save('nt_profiles',profiles);drawGrown()})};
  $('rs').onclick=()=>ask('Erase all stars, gems and scores?','Erase',()=>{prog=upgrade({});scores={};stats={};keep();save('nt_scores',scores);save('nt_stats',stats);draw();toast('Erased. Calibration is kept.')});
  $('b1').onclick=()=>{const t=$('bk');t.value=JSON.stringify({app:'note-adventure',v:2,cal,active,profiles,prog,scores,stats,set,player:load('nt_player','')});t.focus();t.select();(window.NoteApp?Promise.resolve(window.NoteApp.copy(t.value)):navigator.clipboard?navigator.clipboard.writeText(t.value):Promise.reject()).then(()=>toast('Copied.'),()=>toast('Copy the selected code.'))};
  $('b2').onclick=()=>{if(restore($('bk').value)){draw();toast('Restored.')}else toast('That code is not complete. Copy it again.')};
}
function ask(q,yes,fn){sheet(`<h2 class="big">${q}</h2><div class="btns two"><button class="key" id="n">Keep</button><button class="key go" id="y">${yes}</button></div>`);easy(true);$('n').onclick=shut;$('y').onclick=()=>{shut();fn()}}
function restore(text){
  let d;try{d=JSON.parse(text.trim())}catch(e){return false}
  const num=(v,a,b)=>Number.isFinite(v)&&v>=a&&v<=b, goodCal=c=>c&&typeof c==='object'&&!Array.isArray(c)&&Object.entries(c).every(([k,v])=>num(+k,36,96)&&num(v,-50,50));
  if(!d||typeof d!=='object'||!goodCal(d.cal||{})||!Object.values(d.profiles||{}).every(goodCal))return false;
  cal=d.cal||{};profiles={...profiles,...(d.profiles||{})};active=String(d.active||'').slice(0,40);save('nt_cal',cal);save('nt_profiles',profiles);save('nt_active',active);
  if(d.prog&&typeof d.prog==='object'){
    const p=upgrade(d.prog),q=upgrade({});
    for(const l of L.list)if(num(p.stars[l.id],1,3))q.stars[l.id]=Math.floor(p.stars[l.id]);for(const s of S.list)if(num(p.songs[s.id],1,3))q.songs[s.id]=Math.floor(p.songs[s.id]);
    q.gems=num(p.gems,0,1e7)?Math.floor(p.gems):0;q.notes=num(p.notes,0,1e8)?Math.floor(p.notes):0;q.badges=(p.badges||[]).filter(b=>BADGES[b]);q.birds=[...new Set(['maya',...(p.birds||[]).filter(b=>A.birdById[b])])];q.bird=q.birds.includes(p.bird)?p.bird:'maya';
    if(p.days&&num(p.days.count,0,1e5)&&/^\d{4}-\d\d-\d\d$/.test(p.days.last))q.days={last:p.days.last,count:p.days.count};prog=q;keep();
  }
  if(d.scores&&typeof d.scores==='object'){const o={};for(const [k,l] of Object.entries(d.scores))if(Array.isArray(l))o[k.slice(0,60)]=l.filter(r=>r&&num(r.s,0,1e6)).slice(0,5).map(r=>({n:String(r.n||'').slice(0,14),s:r.s}));scores=o;save('nt_scores',scores)}
  if(d.stats&&typeof d.stats==='object'){const o={};for(const [k,s] of Object.entries(d.stats))if(num(+k,21,108)&&s&&num(s.r,0,1e7)&&num(s.w,0,1e7))o[k]={r:s.r,w:s.w};stats=o;save('nt_stats',stats)}
  if(d.set&&typeof d.set==='object'){for(const k of ['any','unlock','solfa'])if(typeof d.set[k]==='boolean')set[k]=d.set[k];if(num(d.set.sens,1,100))set.sens=d.set.sens;save('nt_set',set)}
  if(typeof d.player==='string')save('nt_player',d.player.slice(0,14));
  return true;
}
// three presses of each key, measured without any correction
function calibrate(keys){
  begin(()=>{
    let k=0,r=[],busy=false;const list=[];keys.forEach(m=>{for(let i=0;i<3;i++)list.push({...S.pitch((['C','C#','D','Eb','E','F','F#','G','G#','A','Bb','B'][m%12])+(Math.floor(m/12)-1)),dur:1,beat:list.length,fresh:true})});
    const lo=Math.min(...keys),hi=Math.max(...keys),clef=hi<60?'bass':lo>=60?'treble':'grand';
    const line=()=>k<keys.length?`Press ${NAMES[keys[k]%12]}${Math.floor(keys[k]/12)-1}, ${r.length+1} of 3. Let it stop first.`:'';
    round({type:'cal',letters:true,clef,scene:'village',span:[lo,Math.max(hi,lo+11)],hello:line(),
      heard(ev){
        if(busy||k>=keys.length)return;const m=keys[k],g=G;
        if(Math.abs(midi(ev.f)-m)>.6){const h=Math.round(midi(ev.f));say(`Heard ${NAMES[((h%12)+12)%12]}${Math.floor(h/12)-1}. Check the key, and set Transpose to 0.`,'bad');G.shakeT=G.time;return}
        busy=true;say('Keep holding it.','ok');
        measure(m,c=>{
          busy=false;if(G!==g)return;
          if(c===null){say('That was too short or too quiet. Hold the key for a second.','bad');return}
          r.push(c);g.tries[g.i]=0;g.free(1,true);
          if(r.length===3){r.sort((x,y)=>x-y);if(r[2]-r[0]>25){r=[];g.i-=3;g.over=false;say('Those three differ too much. Once more, slowly.','bad');piano(g);return}cal={...cal,[m]:Math.round(r[1]*10)/10};save('nt_cal',cal);k++;r=[]}
          piano(g);if(k<keys.length)say(line());
        })},
      after(){leave();go('grown');toast('Calibrated. Give it a name to keep it.')}},list);
    ear.offset=()=>0;
  });
}
const leave0=leave;leave=function(){probe=null;leave0();if(ear)ear.offset=offsetFor};

// ---------------------------------------------------------------- leaving and coming back
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(G&&!G.over&&!G.paused)pause();closeMic();keep();save('nt_stats',stats)}});
// the Android back button: true means the game used it
window.goBack=()=>{
  if(!$('play').hidden){if(!$('veil').hidden)leave();else pause();return true}
  if(!$('veil').hidden){shut();return true}
  if(tab!=='quest'){go('quest');return true}
  return false;
};
window.addEventListener('keydown',e=>{if(e.key==='Escape')window.goBack()});
window.NoteAdventure={version:VERSION,get round(){return G},get ear(){return ear},get prog(){return prog},stage};

document.fonts&&document.fonts.load('700 20px Grandstander').catch(()=>{});
draw();toNext();
setTimeout(()=>{const l=nextLevel();Stage.warm(l?L.WORLDS[l.world].id:'rice');Stage.warm('rice')},500);
})();
