// Exercises for two hands, made anew every time. Each finger keeps its own key: the right hand has
// C4 to G4, the left hand C3 to G3.
//   phrase: four birds for one hand, then four for the other       turns:  one hand after the other
//   mirror: both hands together, moving apart and back             holdl:  long left note, moving right hand
//   holdr:  long right note, moving left hand                      half:   two right notes for each left one
//   swap:   the long note changes hands in every bar               waltz:  left on one, right on two and three
//   apart:  each hand goes its own way                             mix, mix2: some of everything, for a chase
(function(root,make){const m=make(typeof require==='function'?require('./songs.js'):root.Songs);if(typeof module==='object'&&module.exports)module.exports=m;else root.Hands=m})
(typeof self!=='undefined'?self:this,function(Songs){
'use strict';
const R=['C4','D4','E4','F4','G4'],L=['C3','D3','E3','F3','G3'];
// the higher key hides in the sound of the lower one, so the two are not asked for together
const hides=(r,l)=>[12,19].includes(12+[0,2,4,5,7][r]-[0,2,4,5,7][l]);
const any=n=>Math.floor(Math.random()*n);
// the next finger: mostly the one beside it, sometimes one further, never the same twice
function next(from,ok){
  const c=[];for(let k=0;k<5;k++){const d=Math.abs(k-from);if(!d||d>3||ok&&!ok(k))continue;for(let q=[0,6,3,1][d];q>0;q--)c.push(k)}
  return c.length?c[any(c.length)]:(from+1)%5;
}
// long left notes follow a small chord pattern, and the right hand begins each of them with a note that fits
const WAYS=[[0,3,4,0],[0,2,3,4],[0,4,3,4],[0,1,4,0],[0,3,1,4]],FIT=[[2],[3],[4,0],[0],[1,3]];
const root=s=>{if(!s.way||!s.way.length)s.way=WAYS[any(WAYS.length)].slice();return s.l=s.way.shift()};
const fit=s=>{const f=FIT[s.l];return s.r=f[any(f.length)]};
const T=(name,d)=>d===1?name:name+':'+d;
// one bar of each exercise: s remembers where the two hands are; r and l get the notes
const BAR={
  phrase(s,r,l,k){const left=k%2,o=left?l:r;for(let i=0;i<4;i++){const f=left?(s.l=next(s.l)):(s.r=next(s.r));o.push((left?L:R)[f])}(left?r:l).push('R:4')},
  turns(s,r,l,k){const two=k%4>1;for(let i=0;i<4;i++){const left=two?i>1:i%2;if(left){s.l=next(s.l);l.push(L[s.l]);r.push('R')}else{s.r=next(s.r);r.push(R[s.r]);l.push('R')}}},
  mirror(s,r,l){for(let i=0;i<2;i++){s.m=s.m===undefined?0:s.m===0?1:s.m===4?3:s.m+(s.up=any(4)?s.up||1:-(s.up||1));r.push(T(R[s.m],2));l.push(T(L[4-s.m],2))}},
  holdl(s,r,l){l.push(T(L[root(s)],4));r.push(R[fit(s)]);for(let i=0;i<3;i++){s.r=next(s.r,q=>!hides(q,s.l));r.push(R[s.r])}},
  holdr(s,r,l){s.r=next(s.r);r.push(T(R[s.r],4));for(let i=0;i<4;i++){s.l=next(s.l,q=>i||!hides(s.r,q));l.push(L[s.l])}},
  half(s,r,l){for(let i=0;i<2;i++){if(i)s.l=next(s.l);else root(s);l.push(T(L[s.l],2));r.push(R[fit(s)]);s.r=next(s.r,q=>!hides(q,s.l));r.push(R[s.r])}},
  swap(s,r,l,k){BAR[k%2?'holdr':'holdl'](s,r,l)},
  waltz(s,r,l){l.push(T(L[root(s)],3));r.push('R',R[fit(s)]);s.r=next(s.r,q=>!hides(q,s.l));r.push(R[s.r])},
  apart(s,r,l){for(let i=0;i<4;i++){const w=any(5);if(w<4){s.r=next(s.r)}if(w>1||w===0){s.l=next(s.l,w<4?q=>!hides(s.r,q):null)}
    r.push(w<4?R[s.r]:'R');l.push(w>1||w===0?L[s.l]:'R')}},
  mix(s,r,l){BAR[['phrase','turns','mirror','holdl'][any(4)]](s,r,l,any(4))},
  mix2(s,r,l){BAR[['turns','mirror','holdl','holdr','half','swap'][any(6)]](s,r,l,any(4))}
};
// a list of about n birds
function make(kind,n){
  const r=[],l=[],s={r:0,l:4};let k=0;const count=()=>r.concat(l).filter(w=>w[0]!=='R').length;
  while(count()<n-2&&k<200)BAR[kind](s,r,l,k++);
  // it comes home at the end
  r.push('E4:4');l.push('C3:4');
  return Songs.join(Songs.read(r.join(' ')),Songs.read(l.join(' ')));
}
return {make,KINDS:Object.keys(BAR)};
});
