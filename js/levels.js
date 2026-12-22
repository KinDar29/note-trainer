// The quest: thirteen places, eight levels each. The key of a place never changes, because the stars
// are saved under it: level 3 of the place with key 9 is "9-3".
//   lesson: new notes, with letters and a lit-up key     quiz: the same notes without help
//   song:   birds wait for you                           run:  birds move, Muning is awake
//   chase:  Muning hunts random notes at the end of each place
(function(root,make){const m=make(typeof require==='function'?require('./songs.js'):root.Songs);if(typeof module==='object'&&module.exports)module.exports=m;else root.Levels=m})
(typeof self!=='undefined'?self:this,function(Songs){
'use strict';
const P='C4 D4 E4 F4 G4', V=P+' A4 B4 C5', LOW='G3 A3 B3 C4', HIGH='C5 D5 E5 F5 G5', ALL='G3 A3 B3 '+V+' D5 E5 F5 G5';
const BASS='C3 D3 E3 F3 G3 A3 B3 C4', BLACK='C4 C#4 D4 Eb4 E4 F4 F#4 G4 G#4 A4 Bb4 B4 C5';
const WORLDS=[
 {key:1,id:'rice',name:'Rice Fields',about:'Five notes, C to G',levels:[
  {t:'Meet C and D',k:'lesson',notes:'C4 D4',fresh:'C4 D4',n:8},
  {t:'E joins in',k:'lesson',notes:'C4 D4 E4',fresh:'E4',n:10},
  {t:'Hot Cross Buns',k:'song',song:'hotcross',letters:1},
  {t:'F and G',k:'lesson',notes:P,fresh:'F4 G4',n:12},
  {t:'Little Lamb',k:'song',song:'mary',letters:1},
  {t:'Ode to Joy',k:'song',song:'ode',letters:1},
  {t:'No letters now',k:'quiz',notes:P,n:12},
  {t:'Muning wakes up',k:'chase',notes:P,n:14,v:1.7}]},
 {key:2,id:'village',name:'Village',about:'Up to high C',levels:[
  {t:'A, B and high C',k:'lesson',notes:V,fresh:'A4 B4 C5',n:14},
  {t:'Rain, Rain',k:'song',song:'rain',letters:1},
  {t:'Twinkle',k:'song',song:'twinkle',letters:1},
  {t:'Morning Mood',k:'song',song:'morning',letters:1},
  {t:'London Bridge',k:'run',song:'london',letters:1,v:1.9},
  {t:'Row Your Boat',k:'song',song:'row'},
  {t:'Eight notes',k:'quiz',notes:V,n:14},
  {t:'Village chase',k:'chase',notes:V,n:16,v:1.9}]},
 {key:9,id:'market',name:'Night Market',about:'Pop, reggae and a little country',levels:[
  {t:'Halo-Halo Pop',k:'song',song:'halo',letters:1},
  {t:'Siesta Reggae',k:'song',song:'siesta',letters:1},
  {t:'Michael, Row',k:'song',song:'michael',letters:1},
  {t:'Rain on the Roof',k:'song',song:'nipa'},
  {t:'Market eyes',k:'quiz',notes:V,n:14},
  {t:'Three Blind Mice',k:'run',song:'mice',v:2},
  {t:'Carabao Country',k:'song',song:'carabao'},
  {t:'Market chase',k:'chase',notes:V,n:18,v:2}]},
 {key:3,id:'beach',name:'Beach',about:'Low notes and high notes',levels:[
  {t:'Low B, A and G',k:'lesson',notes:LOW,fresh:'B3 A3 G3',n:12},
  {t:'Old MacDonald',k:'song',song:'macdonald',letters:1},
  {t:'Frere Jacques',k:'run',song:'frere',v:2.1},
  {t:'High D, E, F, G',k:'lesson',notes:HIGH,fresh:'D5 E5 F5 G5',n:14},
  {t:'Happy Birthday',k:'song',song:'birthday',letters:1},
  {t:'Canon',k:'song',song:'canon'},
  {t:'Low and high',k:'quiz',notes:ALL,n:16},
  {t:'Beach chase',k:'chase',notes:ALL,n:18,v:2.1}]},
 {key:10,id:'rooftop',name:'Rooftop',about:'Rock, punk and metal',levels:[
  {t:'Rooftop Rock',k:'song',song:'rooftop',letters:1},
  {t:'Garage Day',k:'run',song:'garage',v:2.1},
  {t:'Tricycle Punk',k:'song',song:'punk'},
  {t:'Fly, Agila, Fly',k:'song',song:'agila'},
  {t:'Sound check',k:'quiz',notes:ALL,n:18},
  {t:'Kulog',k:'song',song:'kulog'},
  {t:'Street Beat',k:'run',song:'street',v:2.3},
  {t:'Rooftop chase',k:'chase',notes:ALL,n:20,v:2.3}]},
 {key:5,id:'fiesta',name:'Fiesta',about:'Folk songs and faster birds',levels:[
  {t:'Leron Leron Sinta',k:'song',song:'leron',letters:1},
  {t:'Bahay Kubo',k:'song',song:'bahaykubo'},
  {t:'Quick eyes',k:'quiz',notes:V+' D5',n:18},
  {t:'Can-can',k:'run',song:'cancan',v:2.4},
  {t:'Sakura',k:'song',song:'sakura'},
  {t:'Auld Lang Syne',k:'song',song:'auld'},
  {t:'When the Saints',k:'run',song:'saints',v:2.5},
  {t:'Fiesta chase',k:'chase',notes:ALL,n:22,v:2.5}]},
 {key:11,id:'harbor',name:'Harbor',about:'Songs of the sea',levels:[
  {t:'My Bonnie',k:'song',song:'bonnie',letters:1},
  {t:'The Sailor',k:'song',song:'sailor'},
  {t:'Blow the Man Down',k:'run',song:'blowman',v:2.4},
  {t:'Skye Boat Song',k:'song',song:'skye'},
  {t:'Sea legs',k:'quiz',notes:ALL,n:20},
  {t:'Loch Lomond',k:'song',song:'lomond'},
  {t:'Star of the County',k:'run',song:'star',v:2.5},
  {t:'Harbor chase',k:'chase',notes:ALL,n:22,v:2.5}]},
 {key:6,id:'owls',name:'Night Owls',about:'The bass clef, for your left hand',levels:[
  {t:'Low C, D and E',k:'lesson',notes:'C3 D3 E3',fresh:'C3 D3 E3',n:12,clef:'bass'},
  {t:'Low Cross Buns',k:'song',song:'hotcross',shift:-1,letters:1,clef:'bass'},
  {t:'F and G below',k:'lesson',notes:'C3 D3 E3 F3 G3',fresh:'F3 G3',n:12,clef:'bass'},
  {t:'Low Ode to Joy',k:'song',song:'ode',shift:-1,clef:'bass',letters:1},
  {t:'Up to middle C',k:'lesson',notes:BASS,fresh:'A3 B3 C4',n:14,clef:'bass'},
  {t:'Low Rooftop Rock',k:'song',song:'rooftop',shift:-1,clef:'bass'},
  {t:'Owl eyes',k:'quiz',notes:BASS,n:16,clef:'bass'},
  {t:'Night chase',k:'chase',notes:BASS,n:18,v:2,clef:'bass'}]},
 {key:12,id:'ranch',name:'Ranch',about:'Country songs and gospel',levels:[
  {t:'Clementine',k:'song',song:'clementine',letters:1},
  {t:'Old Smoky',k:'song',song:'smoky'},
  {t:"'Round the Mountain",k:'run',song:'mountaincome',v:2.5},
  {t:'Home on the Range',k:'song',song:'range'},
  {t:'Count the herd',k:'quiz',notes:ALL,n:20},
  {t:'Red River Valley',k:'song',song:'redriver'},
  {t:'The Whole World',k:'run',song:'wholeworld',v:2.6},
  {t:'Ranch chase',k:'chase',notes:ALL,n:24,v:2.6}]},
 {key:7,id:'windy',name:'Windy Hill',about:'Black keys: sharps and flats',levels:[
  {t:'F sharp',k:'lesson',notes:'E4 F4 F#4 G4 A4',fresh:'F#4',n:12},
  {t:'Surprise Symphony',k:'song',song:'surprise'},
  {t:'B flat and E flat',k:'lesson',notes:'D4 Eb4 F4 G4 A4 Bb4 C5',fresh:'Bb4 Eb4',n:14},
  {t:'Toreador Song',k:'song',song:'toreador'},
  {t:'G sharp and C sharp',k:'lesson',notes:'C4 C#4 D4 F#4 G4 G#4 A4',fresh:'G#4 C#4',n:14},
  {t:'Green\u00adsleeves',k:'song',song:'greensleeves'},
  {t:'Black and white',k:'quiz',notes:BLACK,n:18},
  {t:'Windmill chase',k:'chase',notes:BLACK,n:20,v:2.3}]},
 {key:13,id:'jazz',name:'Jazz Street',about:'Blues, swing and ragtime',levels:[
  {t:"Muning's Blues",k:'song',song:'muningblues'},
  {t:'Wet Slippers',k:'run',song:'slippers',v:2.5},
  {t:'Jericho',k:'song',song:'jericho'},
  {t:'The Charleston',k:'song',song:'charleston'},
  {t:'Blue notes',k:'quiz',notes:BLACK,n:22},
  {t:'Barangay Boogie',k:'run',song:'boogie',v:2.6},
  {t:'Twelfth Street Rag',k:'song',song:'twelfth'},
  {t:'Midnight chase',k:'chase',notes:BLACK,n:24,v:2.5}]},
 {key:8,id:'hall',name:'Concert Hall',about:'The great pieces, both clefs',levels:[
  {t:'Minuet in G',k:'song',song:'minuet'},
  {t:'Swan Lake',k:'song',song:'swan'},
  {t:'Night Music',k:'run',song:'nacht',v:2.5},
  {t:'Fur Elise',k:'song',song:'elise'},
  {t:'Spring',k:'run',song:'spring',v:2.7},
  {t:'Turkish March',k:'song',song:'turkish'},
  {t:'Mountain King',k:'run',song:'mountain',v:2.7},
  {t:'Grand chase',k:'chase',notes:BASS.replace(' C4','')+' '+ALL.replace('G3 A3 B3 ',''),n:30,v:2.4,clef:'grand'}]},
 {key:14,id:'arcade',name:'Space Arcade',about:'The fastest songs of all',levels:[
  {t:'Arcade Muning',k:'song',song:'arcade'},
  {t:'Drop the Mango',k:'run',song:'mangodrop',v:2.8},
  {t:'Neon Night',k:'run',song:'neon',v:2.9},
  {t:'Sparkle Step',k:'song',song:'sparkle'},
  {t:'Pixel eyes',k:'quiz',notes:ALL+' F#4 Bb4 C#5',n:26},
  {t:'Jeepney Disco',k:'run',song:'disco',v:2.9},
  {t:'Sky Runner',k:'run',song:'skyrunner',v:3},
  {t:'The last chase',k:'chase',notes:ALL,n:36,v:2.9}]}
];
const list=[];
WORLDS.forEach((w,a)=>w.levels.forEach((l,b)=>{l.id=w.key+'-'+(b+1);l.world=a;l.pos=list.length;list.push(l)}));
const byId={};for(const l of list)byId[l.id]=l;
// stars won in the first version of the app: old level number -> new level
const OLD=['1-1','1-4','1-3','1-5','2-1','2-3','2-7','1-6','3-4','3-3','6-1','6-5','2-5','3-7','7-7','8-1','8-4','8-8'];
// songs for the nonstop challenge, easiest first
const NONSTOP={
  easy:['hotcross','mary','ode','lightly','rooftop','garage','halo','auralee','rain','ducklings','twinkle','london','largo','morning','michael'],
  medium:['twinkle','punk','oldman','row','siesta','agila','leron','bahaykubo','carabao','frere','umbrella','baabaa','amazing','saints','bonfire','birthday','auld','street','sailor','macdonald','bonnie','cancan','canon','puddle','budots','clementine','mountaincome','kulog'],
  hard:['spring','minuet','boogie','cancan','surf','donna','skate','nacht','sparkle','sakura','disco','surprise','toreador','skyrunner','elise','mountain','swan','neon','turkish','mango','scotland','arcade','tricycle','bulkan','trapcat','jericho','soldiers','radetzky']
};
const pool=s=>s.split(' ').map(Songs.pitch);
return {WORLDS,list,byId,OLD,NONSTOP,pool};
});
