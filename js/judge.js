// The rules the game applies to every key the detector reports. Shared by the game and the tests.
(function(root,make){const m=make();if(typeof module==='object'&&module.exports)module.exports=m;else root.Judge=m})
(typeof self!=='undefined'?self:this,function(){
'use strict';
// notes: list of keys to play, i: index of the key expected now, ev: {note,t}, last: {note,t} of the previous accepted key
// slack: the game may forgive one unheard key now (it allows this once every eight notes)
// returns {type:'hit',count} | {type:'octave'} | {type:'echo'} | {type:'wrong'}
return function judge(notes,i,ev,last,anyOctave,slack){
  const want=notes[i];
  if(ev.note===want||(anyOctave&&ev.note%12===want%12))return {type:'hit',count:1};
  // the key just played, still ringing
  if(last&&ev.note===last.note&&ev.t-last.t<.45)return {type:'echo'};
  // The microphone can miss a key, most often a repeated one. If the key after it arrives, count both.
  if(i+1<notes.length&&ev.note===notes[i+1]&&(slack||(i>0&&want===notes[i-1])))return {type:'hit',count:2,unheard:!(i>0&&want===notes[i-1])};
  if(ev.note%12===want%12)return {type:'octave'};
  // overtones of what is already sounding
  if(last&&ev.t-last.t<.45&&[12,19,24,-12].includes(ev.note-last.note))return {type:'echo'};
  if(Math.abs(ev.note-want)>16)return {type:'echo'};
  return {type:'wrong'};
};
});
