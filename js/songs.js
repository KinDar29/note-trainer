// Melodies: traditional tunes and works whose composers died long ago (public domain).
// The songs marked own:1 were written for this game; their bird bands are made up.
// n:  each token is note:beats (1 beat when left out, 2/3 is a triplet), R is a rest, | is a bar line
// ch: chords for the band in Listen, one place per bar; G7@2 starts on beat 2 and . keeps the last one
// gr: what the drums play, nw: new in version 2.1
(function(root,make){const m=make();if(typeof module==='object'&&module.exports)module.exports=m;else root.Songs=m})
(typeof self!=='undefined'?self:this,function(){
'use strict';
const S=[
// ---- first songs: five fingers, then up to high C ----
{id:'hotcross',t:'Hot Cross Buns',by:'English street song',g:'first',lv:1,bar:4,bpm:80,
 n:'E4 D4 C4:2 | E4 D4 C4:2 | C4:.5 C4:.5 C4:.5 C4:.5 D4:.5 D4:.5 D4:.5 D4:.5 | E4 D4 C4:2',
 ch:'C | C | C G@2 | C'},
{id:'mary',t:'Mary Had a Little Lamb',by:'American nursery rhyme',g:'first',lv:1,bar:4,bpm:90,
 n:'E4 D4 C4 D4 | E4 E4 E4:2 | D4 D4 D4:2 | E4 G4 G4:2 | E4 D4 C4 D4 | E4 E4 E4 E4 | D4 D4 E4 D4 | C4:4',
 ch:'C | C | G | C | C | C | G | C'},
{id:'lightly',t:'Lightly Row',by:'German folk song',g:'first',lv:1,bar:4,bpm:96,
 n:'G4 E4 E4:2 | F4 D4 D4:2 | C4 D4 E4 F4 | G4 G4 G4:2 | G4 E4 E4:2 | F4 D4 D4:2 | C4 E4 G4 G4 | E4:4 | D4 D4 D4 D4 | D4 E4 F4:2 | E4 E4 E4 E4 | E4 F4 G4:2 | G4 E4 E4:2 | F4 D4 D4:2 | C4 E4 G4 G4 | C4:4',
 ch:'C | G7 | C | C | C | G7 | C | C | G7 | G7 | C | C | C | G7 | C | C'},
{id:'rain',t:'Rain, Rain, Go Away',by:'Nursery rhyme',g:'first',lv:1,bar:4,bpm:84,
 n:'G4 E4 G4:.5 G4:.5 E4 | G4:.5 G4:.5 E4:.5 A4:.5 G4:.5 G4:.5 E4 | G4 E4 G4:.5 G4:.5 E4 | G4:.5 G4:.5 E4:.5 A4:.5 G4:.5 G4:.5 E4',
 ch:'C | . | . | .'},
{id:'ducklings',t:'All My Little Ducklings',by:'German folk song',g:'first',lv:1,bar:4,bpm:100,
 n:'C4 D4 E4 F4 | G4:2 G4:2 | A4 A4 A4 A4 | G4:4 | A4 A4 A4 A4 | G4:4 | F4 F4 F4 F4 | E4:2 E4:2 | D4 D4 D4 D4 | C4:4',
 ch:'C | C | F | C | F | C | G7 | C | G7 | C'},
{id:'twinkle',t:'Twinkle, Twinkle, Little Star',by:'French folk tune',g:'first',lv:1,bar:4,bpm:90,
 n:'C4 C4 G4 G4 | A4 A4 G4:2 | F4 F4 E4 E4 | D4 D4 C4:2 | G4 G4 F4 F4 | E4 E4 D4:2 | G4 G4 F4 F4 | E4 E4 D4:2 | C4 C4 G4 G4 | A4 A4 G4:2 | F4 F4 E4 E4 | D4 D4 C4:2',
 ch:'C | F C@2 | F C@2 | G C@2 | C F@2 | C G@2 | C F@2 | C G@2 | C | F C@2 | F C@2 | G C@2'},
{id:'baabaa',t:'Baa, Baa, Black Sheep',by:'English nursery rhyme',g:'first',lv:2,bar:4,bpm:90,
 n:'C4 C4 G4 G4 | A4:.5 B4:.5 C5:.5 A4:.5 G4:2 | F4 F4 E4 E4 | D4 D4 C4:2 | G4 G4:.5 G4:.5 F4 F4 | E4 E4:.5 E4:.5 D4:2 | G4 G4:.5 G4:.5 F4:.5 G4:.5 A4:.5 F4:.5 | E4 D4:.5 D4:.5 C4:2',
 ch:'C | F C@2 | F C@2 | G C@2 | C F@2 | C G@2 | C F@2 | C G@1 C@2'},
{id:'row',t:'Row, Row, Row Your Boat',by:'American round',g:'first',lv:2,bar:3,bpm:96,gr:'jig',
 n:'C4:1.5 C4:1.5 | C4 D4:.5 E4:1.5 | E4 D4:.5 E4 F4:.5 | G4:3 | C5:.5 C5:.5 C5:.5 G4:.5 G4:.5 G4:.5 | E4:.5 E4:.5 E4:.5 C4:.5 C4:.5 C4:.5 | G4 F4:.5 E4 D4:.5 | C4:3',
 ch:'C | . | . | . | . | . | G7 | C'},
{id:'london',t:'London Bridge',by:'English nursery rhyme',g:'first',lv:1,bar:4,bpm:100,
 n:'G4:1.5 A4:.5 G4 F4 | E4 F4 G4:2 | D4 E4 F4:2 | E4 F4 G4:2 | G4:1.5 A4:.5 G4 F4 | E4 F4 G4:2 | D4:2 G4:2 | E4 C4:3',
 ch:'C | C | G7 | C | C | C | G7 | C'},
{id:'oldman',t:'This Old Man',by:'English nursery rhyme',g:'first',lv:2,bar:4,bpm:100,
 n:'G4 E4 G4:2 | G4 E4 G4:2 | A4 G4 F4 E4 | D4 E4 F4 E4:.5 F4:.5 | G4 C4 C4:.5 C4:.5 C4 | C4:.5 D4:.5 E4:.5 F4:.5 G4:2 | G4 D4 D4 F4 | E4 D4 C4:2',
 ch:'C | C | F C@2 | G7 | C | C | G7 | C G7@1 C@2'},
{id:'macdonald',t:'Old MacDonald',by:'American children\'s song',g:'first',lv:2,bar:4,bpm:108,
 n:'C4 C4 C4 G3 | A3 A3 G3:2 | E4 E4 D4 D4 | C4:3 G3 | C4 C4 C4 G3 | A3 A3 G3:2 | E4 E4 D4 D4 | C4:4',
 ch:'C | F C@2 | C G@2 | C | C | F C@2 | C G@2 | C'},
{id:'frere',t:'Frere Jacques',by:'French round',g:'first',lv:2,bar:4,bpm:100,
 n:'C4 D4 E4 C4 | C4 D4 E4 C4 | E4 F4 G4:2 | E4 F4 G4:2 | G4:.5 A4:.5 G4:.5 F4:.5 E4 C4 | G4:.5 A4:.5 G4:.5 F4:.5 E4 C4 | C4 G3 C4:2 | C4 G3 C4:2',
 ch:'C | . | . | . | . | . | C G@1 C@2 | C G@1 C@2'},
{id:'clair',t:'Au Clair de la Lune',by:'French folk song',g:'first',lv:2,bar:4,bpm:96,
 n:'C4 C4 C4 D4 | E4:2 D4:2 | C4 E4 D4 D4 | C4:4 | D4 D4 D4 D4 | A3:2 A3:2 | D4 C4 B3 A3 | G3:4 | C4 C4 C4 D4 | E4:2 D4:2 | C4 E4 D4 D4 | C4:4',
 ch:'C | C G@2 | C G@2 | C | G | D7 | G D7@2 | G | C | C G@2 | C G@2 | C'},
{id:'spider',t:'Itsy Bitsy Spider',by:'Nursery rhyme',g:'first',lv:2,bar:3,bpm:92,gr:'jig',
 n:'G3:.5 | C4 C4:.5 C4 D4:.5 | E4:1.5 E4 E4:.5 | D4 C4:.5 D4 E4:.5 | C4:3 | E4:1.5 E4 F4:.5 | G4:1.5 G4:1.5 | F4 E4:.5 F4 G4:.5 | E4:3 | C4:1.5 C4 D4:.5 | E4:1.5 E4:1.5 | D4 C4:.5 D4 E4:.5 | C4:1.5 G3 G3:.5 | C4 C4:.5 C4 D4:.5 | E4:1.5 E4 E4:.5 | D4 C4:.5 D4 E4:.5 | C4:2.5',
 ch:'. | C | C | G7 | C | C | C | G7 | C | C | C | G7 | C | C | C | G7 | C'},
{id:'birthday',t:'Happy Birthday',by:'Mildred and Patty Hill',g:'first',lv:2,bar:3,bpm:92,
 n:'G4:.75 G4:.25 | A4 G4 C5 | B4:2 G4:.75 G4:.25 | A4 G4 D5 | C5:2 G4:.75 G4:.25 | G5 E5 C5 | B4 A4 F5:.75 F5:.25 | E5 C5 D5 | C5:2',
 ch:'. | C | G7 | G7 | C | C | F | C G7@2 | C'},
{id:'skiplou',t:'Skip to My Lou',by:'American folk song',g:'first',lv:2,bar:4,bpm:120,nw:1,
 n:'E4:.5 E4:.5 E4:.5 E4:.5 C4 C4 | E4 E4 G4:2 | D4:.5 D4:.5 D4:.5 D4:.5 B3 B3 | D4 D4 F4:2 | E4:.5 E4:.5 E4:.5 E4:.5 C4 C4 | E4 E4 G4:2 | D4 F4:.5 F4:.5 D4 G3 | C4:2 C4:2',
 ch:'C | C | G7 | G7 | C | C | G7 | C'},
{id:'mice',t:'Three Blind Mice',by:'English round, 1609',g:'first',lv:2,bar:3,bpm:100,gr:'jig',nw:1,
 n:'E4:1.5 D4:1.5 | C4:3 | E4:1.5 D4:1.5 | C4:3 | G4:1.5 F4 F4:.5 | E4:3 | G4:1.5 F4 F4:.5 | E4:2.5 G4:.5 | C5 C5:.5 B4:.5 A4:.5 B4:.5 | C5 G4:.5 G4 G4:.5 | C5:.5 C5:.5 C5:.5 B4:.5 A4:.5 B4:.5 | C5 G4:.5 G4 G4:.5 | C5 C5:.5 B4:.5 A4:.5 B4:.5 | C5:.5 G4:.5 G4:.5 G4 F4:.5 | E4:1.5 D4:1.5 | C4:3',
 ch:'C | C | C | C | G7 | C | G7 | C | C | C | C | C | C | C G7@2.5 | G7 | C'},
// ---- rock ----
{id:'rooftop',t:'Rooftop Rock',by:'The Rooftop Mayas',g:'rock',lv:1,bar:4,bpm:116,gr:'rock',own:1,nw:1,
 n:'C4 C4 E4 G4 | F4 F4 D4:2 | C4 C4 E4 G4 | D4:4 | C4 C4 E4 G4 | F4 G4 F4 D4 | E4 E4 D4 D4 | C4:4 | G4 G4 F4 E4 | D4 D4 E4:2 | G4 G4 F4 E4 | D4:4 | C4 C4 E4 G4 | F4 G4 F4 D4 | E4 E4 D4 D4 | C4:4',
 ch:'C | F | C | G | C | F | C G@2 | C | C F@2 | G C@2 | C F@2 | G | C | F | C G@2 | C'},
{id:'punk',t:'Tricycle Punk',by:'Three Loud Pipits',g:'rock',lv:2,bar:4,bpm:160,gr:'punk',own:1,nw:1,
 n:'C4:.5 C4:.5 C4 E4 G4 | A4:.5 A4:.5 A4 G4:2 | C4:.5 C4:.5 C4 E4 G4 | F4:.5 F4:.5 F4 D4:2 | C4:.5 C4:.5 C4 E4 G4 | A4:.5 A4:.5 A4 G4 E4 | F4 E4 D4 D4 | C4 C4 C4:2 | G4:.5 G4:.5 G4 A4 G4 | F4:.5 F4:.5 F4 E4:2 | D4:.5 D4:.5 D4 E4 F4 | G4:4 | C4:.5 C4:.5 C4 E4 G4 | A4:.5 A4:.5 A4 G4 E4 | F4 E4 D4 D4 | C4 C4 C4:2',
 ch:'C | F C@2 | C | F G@2 | C | F C@2 | F G@2 | C | C | F C@2 | G | G | C | F C@2 | F G@2 | C'},
{id:'agila',t:'Fly, Agila, Fly',by:'Big Agila',g:'rock',lv:2,bar:4,bpm:88,gr:'rock',own:1,nw:1,
 n:'G4:1.5 G4:.5 A4 G4 | E4:3 C4 | D4:1.5 D4:.5 E4 F4 | E4:4 | G4:1.5 G4:.5 A4 B4 | C5:3 A4 | G4 F4 E4 D4 | C4:4 | C5:2 B4 A4 | G4:3 E4 | A4:2 G4 F4 | G4:4 | C5:2 B4 A4 | G4:3 E4 | F4 E4 D4 D4 | C4:4',
 ch:'C | Am | Dm | C | G | F | G | C | Am | C | F | G | Am | C | F G@2 | C'},
{id:'slippers',t:'Wet Slippers',by:'The Habagat Birds',g:'rock',lv:3,bar:4,bpm:108,gr:'rock',own:1,nw:1,
 n:'D4 F4 A4:2 | Bb4 A4 F4:2 | A4 G4 F4 A4 | G4:4 | D4 F4 A4:2 | Bb4 A4 D5:2 | C5 A4 F4 A4 | G4:3 A4 | D5:1.5 C5:.5 A4 F4 | D5:1.5 C5:.5 Bb4:2 | C5 A4 F4 A4 | G4:3 G4 | A4:1.5 G4:.5 F4 D4 | F4:1.5 E4:.5 D4:2 | F4 G4 A4 C5 | D5:4',
 ch:'Dm | Bb | F | C | Dm | Bb | F | C | Dm | Bb | F | C | Dm | Bb | F C@3 | Dm'},
{id:'kulog',t:'Kulog',by:'The Thunder Kalaws',g:'rock',lv:3,bar:4,bpm:132,gr:'metal',own:1,nw:1,
 n:'E4:.5 E4:.5 E4 F4 E4 | G4 F4 E4:2 | E4:.5 E4:.5 E4 F4 G4 | A4 G4 F4:2 | B4:2 A4 G4 | A4:2 G4 F4 | G4 F4 E4 D4 | E4:4 | E5:.5 E5:.5 E5 D5 B4 | C5 B4 A4:2 | D5:.5 D5:.5 D5 C5 A4 | B4:4 | B4:2 A4 G4 | A4:2 G4 F4 | G4 F4 E4 D4 | E4:4',
 ch:'E5 | F5 E5@2 | E5 | F5 | G5 | F5 | D5 | E5 | E5 | A5 | D5 | E5 | G5 | F5 | D5 | E5'},
{id:'norte',t:'Biyaheng Norte',by:'The Rooftop Mayas',g:'rock',lv:3,bar:4,bpm:124,gr:'rock',own:1,nw:1,
 n:'B4 B4 A4 G4 | A4:3 F#4 | G4 G4 F#4 E4 | E4:3 G4 | B4 B4 A4 G4 | A4:2 D5:2 | E4 G4 A4 F#4 | G4:4 | D5 D5 B4:2 | A4 B4 A4:2 | G4 G4 B4 G4 | E4:3 G4 | D5 D5 B4:2 | A4 B4 D5:2 | E5 D5 B4 A4 | G4:4',
 ch:'G | D | Em | C | G | D | C D@2 | G | G | D | Em | C | G | D | C D@2 | G'},
{id:'boogie',t:'Barangay Boogie',by:'Martines and the Boogie Birds',g:'rock',lv:3,bar:4,bpm:152,gr:'boogie',own:1,nw:1,
 n:'C4 E4 G4 A4 | Bb4 A4 G4 E4 | C4 E4 G4 A4 | Bb4 A4 G4 E4 | F4 A4 C5 D5 | Eb5 D5 C5 A4 | C4 E4 G4 A4 | Bb4 A4 G4 E4 | G4 B4 D5 B4 | F4 A4 C5 A4 | C4 E4 G4 A4 | C5:2 C4:2',
 ch:'C7 | C7 | C7 | C7 | F7 | F7 | C7 | C7 | G7 | F7 | C7 | C'},
{id:'garage',t:'Garage Day',by:'The Rooftop Mayas',g:'rock',lv:1,bar:4,bpm:126,gr:'rock',own:1,nw:1,
 n:'C4 G4 C4 G4 | E4 E4 D4:2 | C4 G4 C4 G4 | F4 E4 D4:2 | E4 E4 F4 F4 | G4 F4 E4:2 | D4 E4 F4 D4 | C4:4 | G4:.5 G4:.5 G4 F4 E4 | F4:.5 F4:.5 F4 E4 D4 | G4:.5 G4:.5 G4 F4 E4 | D4:4 | E4 E4 F4 F4 | G4 F4 E4:2 | D4 E4 F4 D4 | C4:4',
 ch:'C | C G@2 | C | F G@2 | C F@2 | C | G | C | C | F | C | G | C F@2 | C | G | C'},
{id:'umbrella',t:'Hold the Umbrella',by:'The Habagat Birds',g:'rock',lv:2,bar:4,bpm:74,gr:'power',own:1,nw:1,
 n:'E4 G4 C5:2 | B4:1.5 A4:.5 G4:2 | A4 A4 G4 E4 | F4:3 E4 | D4 F4 A4:2 | G4:1.5 F4:.5 E4:2 | D4 E4 F4 D4 | G4:4 | C5:1.5 B4:.5 A4 G4 | A4:2 F4:2 | G4:1.5 F4:.5 E4 C4 | D4:4 | C5:1.5 B4:.5 A4 G4 | A4:2 F4:2 | E4 G4 F4 D4 | C4:4',
 ch:'C | G | Am | F | Dm | C | Dm | G | Am | F | C | G | Am | F | C G@2 | C'},
{id:'bulkan',t:'Bulkan',by:'The Thunder Kalaws',g:'rock',lv:3,bar:4,bpm:120,gr:'hard',own:1,nw:1,
 n:'E4 E4 G4:.5 E4:.5 D4 | E4:3 G4 | A4 A4 B4:.5 A4:.5 G4 | E4:4 | E4 E4 G4:.5 E4:.5 D4 | E4:2 B4:2 | D5 B4 A4 G4 | E4:4 | B4:1.5 B4:.5 D5 B4 | A4:2 G4:2 | A4:1.5 A4:.5 B4 A4 | G4:2 E4:2 | B4:1.5 B4:.5 D5 E5 | D5:2 B4:2 | A4 A4 G4 D4 | E4:4',
 ch:'E5 | E5 | A5 | E5 | E5 | E5 | G5 A5@2 | E5 | E5 | A5 G5@2 | A5 | G5 E5@2 | E5 | G5 | D5 | E5'},
{id:'skate',t:'Skateboard Summer',by:'Three Loud Pipits',g:'rock',lv:3,bar:4,bpm:168,gr:'punk',own:1,nw:1,
 n:'G4 G4 A4 G4 | E4:.5 F4:.5 G4 C5:2 | B4 B4 C5 B4 | G4:4 | A4 A4 B4 A4 | F4:.5 G4:.5 A4 C5:2 | D5 C5 B4 A4 | G4:4 | E5 E5 D5 C5 | D5 B4 G4:2 | C5 C5 B4 A4 | A4:.5 B4:.5 C5 D5:2 | E5 E5 D5 C5 | D5 B4 G4:2 | A4 C5 D5 B4 | C5:4',
 ch:'C | C | G | G | F | F | G | G | C | G | Am | F G@2 | C | G | F G@2 | C'},
{id:'surf',t:'Surf the Jeepney',by:'The Surfing Martines',g:'rock',lv:4,bar:4,bpm:160,gr:'surf',own:1,nw:1,
 n:'A4:.5 A4:.5 B4:.5 C5:.5 D5 C5 | B4:.5 A4:.5 G#4 A4:2 | A4:.5 A4:.5 B4:.5 C5:.5 D5 F5 | E5:4 | F5:.5 E5:.5 D5 F5:.5 E5:.5 D5 | E5:.5 D5:.5 C5 E5:.5 D5:.5 C5 | B4:.5 C5:.5 D5 C5 B4 | A4:4 | E5 E5 D5 C5 | D5 D5 C5 B4 | C5 C5 B4 A4 | B4 G#4 E4:2 | F5:.5 E5:.5 D5 F5:.5 E5:.5 D5 | E5:.5 D5:.5 C5 E5:.5 D5:.5 C5 | B4:.5 C5:.5 D5 C5 B4 | A4:4',
 ch:'Am | E7 Am@2 | Am Dm@2 | E7 | Dm | Am | E7 | Am | Am | G | F | E7 | Dm | Am | E7 | Am'},
{id:'skyrunner',t:'Sky Runner',by:'Kidlat Kasay',g:'rock',lv:4,bar:4,bpm:160,gr:'jrock',own:1,nw:1,
 n:'C5:1.5 B4:.5 A4 C5 | D5:1.5 C5:.5 B4 D5 | E5:2 C5 A4 | E4:4 | C5:1.5 B4:.5 A4 C5 | D5:1.5 E5:.5 D5 B4 | C5 E5 G5:2 | E5:4 | F5 F5 E5 D5 | E5 D5 B4 G4 | C5:1.5 B4:.5 A4 E4 | A4 B4 C5 E5 | F5 F5 E5 D5 | E5 D5 G5:2 | E5 D5 C5 B4 | A4:4',
 ch:'F | G | Am | Am | F | G | C | E7 | Dm | G | Am | Am | Dm | G | E7 | Am'},
// ---- pop, new and old ----
{id:'halo',t:'Halo-Halo Pop',by:'The Halo-Halo Birds',g:'pop',lv:1,bar:4,bpm:112,gr:'pop',own:1,nw:1,
 n:'E4 E4 G4 E4 | D4 D4 G4:2 | C4 C4 E4 C4 | A4:2 G4:2 | E4 E4 G4 E4 | D4 D4 G4:2 | F4 A4 G4 D4 | C4:4 | G4 G4 A4:2 | G4 E4 D4:2 | C4 D4 E4 G4 | F4:4 | G4 G4 A4:2 | G4 E4 D4:2 | F4 A4 G4 D4 | C4:4',
 ch:'C | G | Am | F C@2 | C | G | F G@2 | C | C F@2 | C G@2 | Am | F | C F@2 | C G@2 | F G@2 | C'},
{id:'nipa',t:'Rain on the Nipa Roof',by:'Kalapati',g:'pop',lv:2,bar:4,bpm:72,gr:'ballad',own:1,nw:1,
 n:'E4:1.5 F4:.5 G4:2 | D4:1.5 E4:.5 G4:2 | C4:1.5 D4:.5 E4 C5 | B4:4 | A4:1.5 G4:.5 F4 A4 | G4:2 E4:2 | F4 E4 D4 F4 | D4:4 | E4:1.5 F4:.5 G4:2 | D4:1.5 E4:.5 G4:2 | C4:1.5 D4:.5 E4 C5 | B4:4 | A4:1.5 G4:.5 F4 A4 | G4:2 E4:2 | F4 E4 D4 E4 | C4:4',
 ch:'C | G | Am | Em | F | C | Dm | G | C | G | Am | Em | F | C | F G@2 | C'},
{id:'sparkle',t:'Sparkle Step',by:'Five Sparkling Loros',g:'pop',lv:3,bar:4,bpm:124,gr:'kpop',own:1,nw:1,
 n:'A4:.5 A4:.5 C5 A4:.5 G4:.5 A4 | B4:.5 B4:.5 D5 B4:.5 A4:.5 G4 | G4:.5 G4:.5 B4 G4:.5 E4:.5 G4 | A4:4 | A4:.5 A4:.5 C5 D5:.5 C5:.5 A4 | B4:.5 B4:.5 D5 E5:.5 D5:.5 B4 | G4:.5 A4:.5 B4 D5 B4 | C5:2 A4:2 | E5:1.5 D5:.5 C5 A4 | D5:1.5 C5:.5 B4 G4 | B4:1.5 A4:.5 G4 E4 | A4:2 E4:2 | E5:1.5 D5:.5 C5 A4 | D5:1.5 C5:.5 B4 G4 | B4 G4 B4 D5 | C5:2 A4:2',
 ch:'F | G | Em | Am | F | G | Em | Am | F | G | Em | Am | F | G | Em | Am'},
{id:'street',t:'Street Beat',by:'MC Pipit',g:'pop',lv:2,bar:4,bpm:88,gr:'hiphop',own:1,nw:1,
 n:'A4 C5 A4 G4 | A4:2 E4:2 | A4 C5 D5 C5 | A4:4 | E4:.5 G4:.5 A4 E4:.5 G4:.5 A4 | C5 A4 G4:2 | E4:.5 G4:.5 A4 C5 A4 | G4 G4 A4:2 | A4 C5 A4 G4 | A4:2 E4:2 | A4 C5 D5 C5 | A4:4 | E4:.5 G4:.5 A4 E4:.5 G4:.5 A4 | C5 A4 G4:2 | E4:.5 G4:.5 A4 C5 A4 | G4 G4 A4:2',
 ch:'Am | Am | F | Am | Am | F C@2 | Am | G Am@2 | Am | Am | F | Am | Am | F C@2 | Am | G Am@2'},
{id:'lofi',t:'Lo-fi Merienda',by:'DJ Kuwago',g:'pop',lv:2,bar:4,bpm:78,gr:'lofi',own:1,nw:1,
 n:'E4:1.5 G4:.5 B4:2 | A4:1.5 G4:.5 E4:2 | D4:1.5 F4:.5 A4:2 | G4:4 | E4:1.5 G4:.5 B4:2 | C5:1.5 B4:.5 A4:2 | F4 A4 G4 D4 | E4:4 | C5:2 B4 G4 | A4:2 E4:2 | F4 G4 A4 C5 | B4:4 | C5:2 B4 G4 | A4:2 E4:2 | F4 E4 D4 G4 | C4:4',
 ch:'Cmaj7 | Am7 | Dm7 | G7 | Cmaj7 | Am7 | Dm7 G7@2 | Cmaj7 | Cmaj7 | Am7 | Dm7 | G7 | Cmaj7 | Am7 | Dm7 G7@2 | Cmaj7'},
{id:'bonfire',t:'Bonfire at Pagudpud',by:'Pipit and the Palm Trees',g:'pop',lv:2,bar:4,bpm:108,gr:'folkpop',own:1,nw:1,
 n:'G4:.5 G4:.5 G4 E4 G4 | A4 G4 E4:2 | F4:.5 F4:.5 F4 E4 F4 | G4:4 | G4:.5 G4:.5 G4 E4 G4 | A4 C5 A4:2 | G4 F4 E4 D4 | C4:4 | C5:.5 C5:.5 C5 A4 C5 | B4 A4 G4:2 | A4:.5 A4:.5 A4 G4 A4 | G4:4 | G4:.5 G4:.5 G4 E4 G4 | A4 C5 A4:2 | G4 F4 E4 D4 | C4:4',
 ch:'C | Am | F | C | C | F | G | C | F | G | F | C | C | F | G | C'},
{id:'daisy',t:'Daisy Bell',by:'Harry Dacre, 1892',g:'pop',lv:2,bar:3,bpm:168,nw:1,
 n:'G5:3 | E5:3 | C5:3 | G4:3 | A4 B4 C5 | A4:2 C5 | G4:3 | R:3 | D5:3 | G5:3 | E5:3 | C5:3 | A4 B4 C5 | D5:2 E5 | D5:3 | R:2 E5 | F5 E5 D5 | G5:2 E5 | D5 C5:2 | R:2 D5 | E5:2 C5 | A4:2 C5 | A4 G4:2 | R:2 G4 | C5:2 E5 | D5:2 R | C5:2 E5 | D5 E5 F5 | G5 E5 C5 | D5:2 E5 | C5:3 | R:3',
 ch:'C | C | C | C | F | F | C | C | G7 | G7 | C | C | Dm | Dm | G | G | G7 | G7 | C | C | Am | F | C | C | C | G7 | C | G7 | C | G7 | C | C'},
{id:'trapeze',t:'The Man on the Flying Trapeze',by:'Alfred Lee, 1867',g:'pop',lv:2,bar:3,bpm:150,nw:1,
 n:'G4 | G4 C5 D5 | E5 E5 E5 | F5 A4 A4 | D5:2 G4 | G4 B4 C5 | D5 E5 D5 | D5 C5 A4 | G4:2 G4 | G4 C5 D5 | E5 E5 E5 | F5 A4 A4 | D5:2 G5 | G5 B4 C5 | D5 E5 D5 | C5:3',
 ch:'C | . | . | F | Dm | G7 | . | C | . | . | . | F | Dm | G7 | . | C'},
{id:'sweetheart',t:'Let Me Call You Sweetheart',by:'Leo Friedman, 1910',g:'pop',lv:3,bar:3,bpm:120,nw:1,
 n:'A3:2 C4 | F4:2 G4 | A4 C4:2 | B3:2 C4 | D4:3 | D4:3 | D4:3 | R:3 | E4:2 Eb4 | E4:2 F4 | G4 E4:2 | D4:2 E4 | C4:3 | C4:3 | C4:3 | R B3 Bb3 | A3:2 C4 | F4:2 G4 | A4 C4:2 | B3:2 C4 | D4:3 | D4:3 | G4:3 | R:3 | G4:2 F4 | E4:2 F4 | A4 C4:2 | Bb4:2 A4 | D4:3 | E4:3 | F4:3 | R:3',
 ch:'F | F | F | Abdim | Bb | D7 | G7 | G7 | C7 | C7 | C7 | C7 | F | D7 | Gm | C7 | F | F | F | Abdim | Bb | D7 | G7 | G7 | Bb | C7 | F | D7 | G7 | C7 | F | F'},
{id:'troubles',t:'Pack Up Your Troubles',by:'Felix Powell, 1915',g:'pop',lv:3,bar:4,bpm:126,gr:'march',nw:1,
 n:'G4 G4:.5 A4:.5 G4:.5 F4:.5 E4:.5 F4:.5 | G4 E5 E5 D5 | C5:2 A4:2 | G4:3 R | G4 G4:.5 A4:.5 G4:.5 F4:.5 E4:.5 F4:.5 | G4 E5 C5:2 | D5 A4 B4 C5 | D5:3 R | C5:1.5 D5:.5 E5 C5 | B4:.5 C5:.5 D5:2 E5 | F5 D5 E5 C5 | D5:2 G5:2 | G4 G4:.5 A4:.5 G4:.5 F4:.5 E4:.5 F4:.5 | G4 G5 G5 F5 | E5:2 D5:2 | C5:3 R',
 ch:'C | . | F | G | C | . | D | G | C | G | F G@1 C@2 | G | C | F@3 | C G7@2 | C'},
{id:'broadway',t:'Give My Regards to Broadway',by:'George M. Cohan, 1904',g:'pop',lv:3,bar:4,bpm:120,nw:1,
 n:'C4:.5 D4 E4:.5 F4 G4 | F4:2 E4:1.5 C4:.5 | D4:.5 D4:.5 D4:.5 D4:.5 E4 E4 | C4:4 | C4:.5 D4 E4:.5 F4 D4 | E4 F4 G4:.5 E4:.5 D4:.5 C4:.5 | F4 D4 E4 F4 | G4:2.5 R:1.5 | C4:.5 D4 E4:.5 F4 G4 | F4:2 E4:1.5 C4:.5 | D4:.5 D4:.5 D4:.5 D4:.5 E4 E4 | C4:3.5 R:.5 | A4:.5 F#4 D4:.5 Bb4 A4 | G4 F#4 G4:.5 F4:.5 G4:.5 F4:.5 | A4:1.5 F4:.5 F4 G4 | F4:4',
 ch:'F | Db C7@2 | C7 | F | F Bb@2 | C7 | G7 | C7 | F | Db C7@2 | C7 | F | D7 Gm@2 | D7 Gm@2 | F C7@2 | F'},
{id:'silvery',t:'By the Light of the Silvery Moon',by:'Gus Edwards, 1909',g:'pop',lv:3,bar:4,bpm:104,nw:1,
 n:'E4:.75 F4:.25 | G4:4 | R C5:.75 D5:.25 E5:.75 D5:.25 C5 | A4:4 | R D5 C5 A4 | B4:4 | R G4:.5 A4:.5 B4:.5 A4:.5 G4 | A4:2 E4:2 | G4:2 R E4:.75 F4:.25 | G4:4 | R C5:.75 D5:.25 E5:.75 D5:.25 C5 | A4:4 | R D5 E5 F5 | E5 C5 D5 F5 | E5 C5:.75 D5:.25 E5:.75 D5:.25 C5 | E5:4 | R C5:.75 D5:.25 E5:.75 C5:.25 D5 | C5:4 | R:4',
 ch:'C | C | C | D7 | D7 | G7 | G7 | Am D7@2 | G7 | C | C | F A7@2 | Dm A7@2 Dm@3 | C C7@1 D7@2 Fm@3 | Am | E7 A7@2 | D7 G7@2 | C F@2 | C'},
{id:'lining',t:'Look for the Silver Lining',by:'Jerome Kern, 1919',g:'pop',lv:3,bar:4,bpm:112,nw:1,
 n:'E4:2 E4:2 | R F4 D4 E4 | C4:2 C4:2 | R D4 E4 F4 | G4:2 G4:2 | C5 B4:2 A4 | G4:4 | R C4 D4 E4 | F4:2 F4:2 | R A3 B3 D4 | G4:2 G4:2 | R E4 G4 A4 | C5:1.5 R:.5 C5:2 | R:2 B4:2 | G4:1.5 A4:.5 G4:1.5 A4:.5 | G4:1.5 A4:.5 F4:1.5 G4:.5 | E4:2 E4:2 | R F4 D4 E4 | C4:2 C4:2 | R D4 E4 F4 | G4:2 G4:2 | G4 F4:2 E4 | A4:4 | R A4 G#4 A4 | D5:2 B4:2 | R C5 A4 B4 | G4:2 G4:2 | R E4 B4 A4 | F4:2 F4:2 | F4:.5 G4:.5 E4:2 D4 | C4:4',
 ch:'C6 | Dm7 G7@2 | C6 | Dm7 G7@2 | C6 | F | C6 | Am7 | Dm7 | G7 | C6 | C6 | Am7 | D7 | Dm7 | G7 | C6 | Dm7 G7@2 | C6 | C6 | Gm7 | C7 | F | F | Am7 | D7 Ebdim@2 | Em7 | A7 | Ddim | G7 | C6'},
{id:'heaven',t:'My Blue Heaven',by:'Walter Donaldson, 1927',g:'pop',lv:3,bar:4,bpm:126,nw:1,
 n:'E4 G4:.5 A4:.5 C5 | A4:4 | R C4 E4:.5 G4:.5 A4 | G4:4 | R G3 A3:.5 C4:.5 E4 | D4:4 | E4:4 | D4 C4:3 | R E4 G4:.5 A4:.5 C5 | A4:4 | R C4 E4:.5 G4:.5 A4 | G4:4 | R G3 A3:.5 C4:.5 E4 | D4:4 | E4:4 | D4 C4:3 | R C5 C5 C5 | C5 B4 B4 A4 | A4 G4 G4 A4 | G4 F4 A4:2 | R:3 B4 | B4 A4 A4 G4 | G4 F4 F4 G4 | F4 E4 G4:2 | R E4 G4:.5 A4:.5 C5 | A4:4 | R C4 E4:.5 G4:.5 A4 | G4:4 | R G3 A3:.5 C4:.5 E4 | D4:4 | G4:4 | A4 C5:3',
 ch:'C6 | C6 | C6 | C6 | C | D7 | G7 | C | C6 | C6 | C6 | C6 | C | D7 | G7 | C | C6 | F | C A7@2 | Dm7 | D7 | D7 G7@2 | G7 | C | C6 | C6 | C6 | C6 | C | D7 | G7 | C'},
// ---- dance and game music ----
{id:'disco',t:'Jeepney Disco',by:'The Jeepney Owls',g:'dance',lv:3,bar:4,bpm:120,gr:'disco',own:1,nw:1,
 n:'A4:.5 C5:.5 A4 E4 A4 | F4:.5 A4:.5 F4 C4 F4 | G4:.5 C5:.5 G4 E4 G4 | D4:.5 G4:.5 B4 G4:2 | A4:.5 C5:.5 A4 E4 A4 | C5:.5 D5:.5 C5 A4 F4 | G4 G4 A4 B4 | A4:4 | E5 E5 D5 C5 | D5:.5 C5:.5 A4 F4:2 | E5 E5 D5 C5 | D5:.5 C5:.5 B4 G4:2 | E5 E5 D5 C5 | D5:.5 C5:.5 A4 F4:2 | G4 A4 B4 G4 | A4:4',
 ch:'Am | F | C | G | Am | F | G | Am | Am | F | C | G | Am | F | G | Am'},
{id:'arcade',t:'Arcade Muning',by:'8-Bit Loro',g:'dance',lv:4,bar:4,bpm:144,gr:'chip',own:1,nw:1,
 n:'C4:.5 E4:.5 G4:.5 C5:.5 B4 G4 | A4:.5 F4:.5 C5:.5 A4:.5 G4:2 | C4:.5 E4:.5 G4:.5 C5:.5 D5 B4 | C5 G4 C5:2 | E5:.5 D5:.5 C5:.5 D5:.5 E5 C5 | D5:.5 C5:.5 B4:.5 C5:.5 D5 B4 | C5:.5 B4:.5 A4:.5 B4:.5 C5 A4 | G4:4 | C4:.5 E4:.5 G4:.5 C5:.5 B4 G4 | A4:.5 F4:.5 C5:.5 A4:.5 G4:2 | F4:.5 A4:.5 G4:.5 B4:.5 C5 E5 | C5:4',
 ch:'C G@2 | F C@2 | C G@2 | C | C | G | Am | G | C G@2 | F C@2 | F G@1 C@2 | C'},
{id:'neon',t:'Neon Night',by:'Neon Agila',g:'dance',lv:3,bar:4,bpm:100,gr:'synth',own:1,nw:1,
 n:'A4:2 E5 D5 | C5:2 A4:2 | G4:2 C5 B4 | D5:4 | A4:2 E5 D5 | C5:2 F5:2 | D5 C5 B4 G4 | A4:4 | E5 E5 E5 D5 | C5 A4 C5:2 | D5 D5 D5 C5 | B4 G4 B4:2 | E5 E5 E5 D5 | C5 A4 F4:2 | G4 A4 B4 D5 | A4:4',
 ch:'Am | F | C | G | Am | F | G | Am | Am | F | G | Em | Am | F | G | Am'},
{id:'mangodrop',t:'Drop the Mango',by:'DJ Kuwago',g:'dance',lv:3,bar:4,bpm:126,gr:'house',own:1,nw:1,
 n:'C4 C4 C4 C4 | D4 D4 D4 D4 | E4:.5 E4:.5 E4:.5 E4:.5 E4:.5 E4:.5 E4:.5 E4:.5 | G4:4 | E5 C5 A4 C5 | D5 B4 G4:2 | E5 C5 A4 C5 | B4 D5 E5:2 | E5 C5 A4 C5 | D5 B4 G4:2 | F4 A4 C5 B4 | A4:4',
 ch:'C | G | Am | G | Am | G | F | Em | Am | G | F G@3 | Am'},
{id:'budots',t:'Budots sa Kanto',by:'DJ Kuwago',g:'dance',lv:2,bar:4,bpm:138,gr:'budots',own:1,nw:1,
 n:'C5:.5 C5:.5 C5 A4 G4 | C5:.5 C5:.5 C5 A4:2 | C5:.5 C5:.5 C5 D5 C5 | A4 G4 A4:2 | E4 G4 A4 G4:.5 A4:.5 | C5 A4 G4:2 | E4 G4 A4 C5 | A4:4 | C5:.5 C5:.5 C5 A4 G4 | C5:.5 C5:.5 C5 A4:2 | C5:.5 C5:.5 C5 D5 C5 | A4 G4 A4:2 | E4 G4 A4 G4:.5 A4:.5 | C5 A4 G4:2 | E4 G4 A4 C5 | A4:4',
 ch:'Am | F | C | Am | Am | C | Am | Am | Am | F | C | Am | Am | C | Am | Am'},
{id:'funk',t:'Palengke Funk',by:'The Jeepney Owls',g:'dance',lv:4,bar:4,bpm:104,gr:'funk',own:1,nw:1,
 n:'D4:.5 F4:.5 G4 A4:.5 G4:.5 F4 | D4:.5 C4:.5 D4:3 | D4:.5 F4:.5 G4 A4:.5 C5:.5 A4 | G4:.5 F4:.5 G4:3 | D5:.5 D5:.5 C5 A4:.5 G4:.5 A4 | C5:.5 A4:.5 G4:.5 F4:.5 D4:2 | F4:.5 G4:.5 A4:.5 G4:.5 F4:.5 D4:.5 C4 | D4:4 | D4:.5 F4:.5 G4 A4:.5 G4:.5 F4 | D4:.5 C4:.5 D4:3 | D4:.5 F4:.5 G4 A4:.5 C5:.5 A4 | G4:.5 F4:.5 G4:3 | D5:.5 D5:.5 C5 A4:.5 G4:.5 A4 | C5:.5 A4:.5 G4:.5 F4:.5 D4:2 | F4:.5 G4:.5 A4:.5 C5:.5 A4:.5 G4:.5 F4 | D4:4',
 ch:'Dm7 | Dm7 | Dm7 | G7 | Dm7 | Dm7 | F C@3 | Dm7 | Dm7 | Dm7 | Dm7 | G7 | Dm7 | Dm7 | F | Dm7'},
{id:'trapcat',t:'Trap Cat',by:'MC Pipit and the Strays',g:'dance',lv:3,bar:4,bpm:140,gr:'trap',own:1,nw:1,
 n:'E4:.5 E4:.5 B4 E4:.5 E4:.5 B4 | C5 B4 G4:2 | E4:.5 E4:.5 B4 E4:.5 E4:.5 B4 | A4 G4 E4:2 | G4:.5 G4:.5 D5 G4:.5 G4:.5 D5 | E5 D5 B4:2 | C5 B4 A4 G4 | E4:4 | B4 B4 A4 B4 | C5 C5 B4 A4 | G4 G4 A4 B4 | E4:4 | B4 B4 D5 E5 | D5 B4 G4 A4 | B4 A4 G4 D4 | E4:4',
 ch:'Em | C | Em | Am Em@2 | G | Em | Am | Em | Em | Am | G | Em | Em | G | G D@3 | Em'},
{id:'tricycle',t:'Fast Tricycle',by:'8-Bit Loro',g:'dance',lv:4,bar:4,bpm:172,gr:'dnb',own:1,nw:1,
 n:'D5:.5 C5:.5 A4:.5 C5:.5 D5 A4 | C5:.5 A4:.5 G4:.5 A4:.5 C5 G4 | Bb4:.5 A4:.5 F4:.5 A4:.5 Bb4 F4 | A4:4 | D5:.5 C5:.5 A4:.5 C5:.5 D5 F5 | E5:.5 C5:.5 G4:.5 C5:.5 E5 C5 | D5 C5 Bb4 C5 | A4:4 | F5 F5 E5 D5 | E5 E5 D5 C5 | D5 D5 C5 Bb4 | C5 A4 F4:2 | F5 F5 E5 D5 | E5 E5 D5 C5 | D5:.5 C5:.5 Bb4:.5 C5:.5 A4 E4 | D4:4',
 ch:'Dm | C | Bb | Am | Dm | C | Bb | Dm | Dm | C | Bb | F | Dm | C | Bb A7@2 | Dm'},
// ---- jazz, blues and ragtime ----
{id:'saints',t:'When the Saints Go Marching In',by:'American spiritual',g:'jazz',lv:2,bar:4,bpm:116,gr:'swing',
 n:'R C4 E4 F4 | G4:4 | R C4 E4 F4 | G4:4 | R C4 E4 F4 | G4:2 E4:2 | C4:2 E4:2 | D4:4 | R E4 E4 D4 | C4:3 C4 | E4:2 G4:2 | G4 F4:3 | R:2 E4 F4 | G4:2 E4:2 | C4:2 D4:2 | C4:4',
 ch:'C | C | C | C | C | C | C | G7 | C | C | C7 | F | F | C | C G7@2 | C'},
{id:'entertainer',t:'The Entertainer',by:'Scott Joplin',g:'jazz',lv:5,bar:4,bpm:112,free:true,
 n:'D4:.5 D#4:.5 E4:.5 C5 E4:.5 C5 E4:.5 C5:3 C5:.5 D5:.5 D#5:.5 E5:.5 C5:.5 D5:.5 E5 B4:.5 D5 C5:3 D4:.5 D#4:.5 E4:.5 C5 E4:.5 C5 E4:.5 C5:3 R:.5 A4:.5 G4:.5 F#4:.5 A4:.5 C5:.5 E5 D5:.5 C5:.5 A4:.5 D5:3'},
{id:'muningblues',t:'Muning\'s Blues',by:'Muning and the Strays',g:'jazz',lv:3,bar:4,bpm:92,gr:'blues',own:1,nw:1,
 n:'C4:.5 D4:.5 Eb4 E4 G4 | A4:.5 G4:.5 E4 C4:2 | C4:.5 D4:.5 Eb4 E4 G4 | C4:4 | C4:.5 D4:.5 Eb4 F4 A4 | G4:.5 F4:.5 Eb4 C4:2 | C4:.5 D4:.5 Eb4 E4 G4 | C4:4 | B4 B4 A4 G4 | A4 A4 G4 F4 | E4:.5 G4:.5 Eb4 D4 C4 | C4:4',
 ch:'C7 | F7 | C7 | C7 | F7 | F7 | C7 | C7 | G7 | F7 | C7 | C7'},
{id:'careless',t:'Careless Love',by:'American blues',g:'jazz',lv:2,bar:4,bpm:92,nw:1,
 n:'E4:3 C4 | B3 G3 B3 D4 | C4:4 | R:4 | E4:3 F4 | G4 G4 A4 G4 | D4:4 | R:2 E4 F4 | E4:3 F4 | G4:2 G4:2 | A4:2 F4:2 | C4:2 D4 D#4 | E4:3 C4 | B3 G3 B3 D4 | C4:4 | R:4',
 ch:'C | G7 | C | C | C | C | G7 | G7 | C7 | C7 | F | F C@2 | C | G7 | C | C'},
{id:'jericho',t:'Joshua Fit the Battle of Jericho',by:'American spiritual',g:'jazz',lv:3,bar:4,bpm:126,gr:'swing',nw:1,
 n:'D4:.5 C#4:.5 D4:.5 E4:.5 F4:.5 E4:.5 F4:.5 G4:.5 | A4:.5 F4 A4:1.5 R | G4:.5 E4 G4:1.5 R | A4:.5 F4 A4 G4:.5 F4:.5 E4:.5 | D4:.5 C#4:.5 D4:.5 E4:.5 F4:.5 E4:.5 F4:.5 G4:.5 | A4:.5 F4 A4:1.5 F4:.5 G4:.5 | A4 G4 F4 E4 | D4:2 R D5:.5 D5:.5 | D5:.5 A4:.5 A4:.5 A4:.5 A4 A4 | A4:.5 A4:.5 A4:2 A4:.5 A4:.5 | D5:.5 A4:.5 A4:.5 A4:.5 A4 A4 | A4:2 R D5:.5 D5:.5 | D5 A4 A4 A4 | A4 A4:.5 A4 R:.5 F4:.5 G4:.5 | A4:.5 A4:.5 G4 F4 E4 | D4:2 R:2 | D4:.5 C#4:.5 D4:.5 E4:.5 F4:.5 E4:.5 F4:.5 G4:.5 | A4:.5 F4 A4:1.5 R | G4:.5 E4 G4:1.5 R | A4:.5 F4 A4 G4:.5 F4:.5 E4:.5 | D4:.5 C#4:.5 D4:.5 E4:.5 F4:.5 E4:.5 F4:.5 G4:.5 | A4:.5 F4 A4:1.5 F4:.5 G4:.5 | A4 G4 F4 E4 | D4:2 R:2',
 ch:'Dm | . | A7 | Dm | . | . | A7 | Dm@3 | . | . | . | A7 | Dm | . | A7 | Dm | Dm | . | A7 | Dm | . | . | A7 | Dm'},
{id:'charleston',t:'The Charleston',by:'James P. Johnson, 1923',g:'jazz',lv:4,bar:4,bpm:168,gr:'oldtime',nw:1,
 n:'C4:1.5 C4:.5 C4:2 | C#4:1.5 C#4:.5 C#4:2 | D4:1.5 D4:.5 D4:.75 C#4:.25 D4 | A4:1.5 D4:.5 D4:2 | D4:1.5 A4:.5 A4:2 | D4:1.5 A4:.5 A4:2 | D4:1.5 F4:.5 F4:2 | E4:.5 G4:.5 E4:.5 D4:.5 D4:.5 E4:.5 D4:.5 C#4:.5 | C4:1.5 C4:.5 C4:2 | C#4:1.5 C#4:.5 C#4:2 | D4:1.5 D4:.5 D4:.75 C#4:.25 D4 | A4:1.5 A4:.5 A4:2 | R:.5 E4:.5 E4:.5 E4:.5 E4:.5 D4:.5 C4 | R:.5 D4:.5 D4:.5 D4:.5 D4:.5 C4:.5 B3 | R:.5 E4:.5 E4:.5 E4:.5 E4:.5 D4:.5 C#4 | R:.5 E4:.5 E4:.5 E4:.5 E4:.5 D4:.5 C4 | C4:1.5 C4:.5 C4:2 | C#4:1.5 C#4:.5 C#4:2 | D4:1.5 D4:.5 D4:.75 C#4:.25 D4 | A4:1.5 D4:.5 D4 D4:.75 D4:.25 | D4:1.5 A4:.5 A4:.75 G#4:.25 A4 | D4:1.5 A4:.5 A4:2 | D4:1.5 F4:.5 F4:2 | E4:.5 G4:.5 E4:.5 D4:.5 D4 C4 | E4:1.5 E4:.5 E4:2 | R G4 G4:.75 F4:.25 G4 | F4:1.5 F4:.5 F4:2 | R E4 G4:.75 F4:.25 G4 | D4:1.5 D4:.5 D4:2 | R:.5 C4:.5 D4:.5 E4:.5 E4:.5 E4:.5 D4:.5 C4:.5 | F4:4',
 ch:'F | A7 | D7 | D7 | G7 | C7 | Dm7 | Ddim C7@2 | F | A7 | D7 | G7 | C | E7 | A7 | C7 | F | A7 | D7 | D7 | G7 | C7 | Dm7 | Ddim C7@2 | Dm | F | Bb | G7 | Dm7 Ddim@2 | C7 | F7 Bbm@2'},
{id:'somebody',t:'Somebody Loves Me',by:'George Gershwin, 1924',g:'jazz',lv:3,bar:4,bpm:116,nw:1,
 n:'G3:2 A3 B3 | C4:2 D4:2 | R E4 E4 C4 | Eb4:4 | R E4 E4 C4 | Eb4:2 C4:.5 D4 C4:.5 | R:4 | R:4 | G3:2 A3 B3 | C4:2 D4:2 | R E4 E4 C4 | E4:4 | R G4 G4 E4 | G4:2 E4:.5 F#4 E4:.5 | R:4 | R F4 G4 A4 | F4 D4 E4 D4 | F4 D4 E4 D4 | F4:4 | A4:4 | E4 C4 D4 C4 | E4 C4 D4 C4 | D4:4 | G4:4 | G3:2 A3 B3 | C4:2 D4:2 | R E4 E4 C4 | Eb4:4 | G4:4 | C4:2 D4:2 | C4:4',
 ch:'C6 | Dm7 G7@2 | C6 | F7 | C6 | F7 Dm7@2 G7@3 | C6 | C6 | C6 | Dm7 G7@2 | C6 | F#dim F#dim@2 | Em | C7 B7@2 | Em | Em7 A7@2 | Dm Gm@2 | Dm Gm@2 | Dm | Dm | Am7 D7@2 | Am7 D7@2 | G7 | G7 | C6 | Dm7 G7@2 | C6 | F7 | C6 Am7@2 | Dm7 G7@2 | C6'},
{id:'patrol',t:'American Patrol',by:'F. W. Meacham, 1885',g:'jazz',lv:3,bar:4,bpm:132,gr:'march',nw:1,
 n:'C4 C4 C4:.5 B3:.5 C4:.5 D4:.5 | E4 E4 E4:.5 D#4:.5 E4:.5 F4:.5 | G4 G4 G4:.5 F#4:.5 G4:.5 C5:.5 | G4:3 E4 | F4 F4:.5 E4:.5 D4 F4 | E4 E4:.5 D4:.5 C4 E4 | D4 A3 B3 C4 | D4:3 G3:1/3 A3:1/3 B3:1/3 | C4 C4 C4:.5 B3:.5 C4:.5 D4:.5 | E4 E4 E4:.5 D#4:.5 E4:.5 F4:.5 | G4 G4 G4:.5 F#4:.5 G4:.5 C5:.5 | G4:3 C4 | A4 G4 F4 E4 | D4 C4 B3 C4 | D4 E4:.5 F4:.5 E4 D4 | C4:4',
 ch:'C | . | . | . | G7 | C | D7 | G7 | C | . | . | . | F | Dm | G7 | C'},
{id:'twelfth',t:'Twelfth Street Rag',by:'Euday Bowman, 1914',g:'jazz',lv:4,bar:4,bpm:168,gr:'rag',nw:1,
 n:'C4:.5 B3:.5 A3:.5 C4:.5 B3:.5 A3:.5 C4:.5 B3:.5 | A3:.5 C4:.5 B3:.5 A3:.5 C4:.5 B3:.5 A3 | C4:.5 B3:.5 A3:.5 C4:.5 B3:.5 A3:.5 C4:.5 B3:.5 | A3 R:3 | C4:.5 B3:.5 A3:.5 C4:.5 B3:.5 A3:.5 C4:.5 B3:.5 | A3:.5 C4:.5 B3:.5 A3:.5 C4:.5 B3:.5 A3 | C4:.5 B3:.5 A3:.5 C4:.5 B3:.5 A3:.5 C4:.5 B3:.5 | A3:.5 R:3.5 | C4:.5 B3:.5 A3:.5 C4:.5 B3:.5 A3:.5 C4:.5 B3:.5 | A3:.5 C4:.5 B3:.5 A3:.5 C4:.5 B3:.5 A3 | C4:.5 B3:.5 A3:.5 C4:.5 B3:.5 A3:.5 C4:.5 B3:.5 | A3 R:3 | E4:2 D4 R | B3:2 A3 R | G3:.5 G3 G3:.5 A3 A#3 | B3 G3 A3 B3 | G4:.5 G4 G4:.5 A4 A#4 | B4 G4 A4 B4 | D#4:.5 D4 D4:.5 G#4:.5 G4 G4:.5 | E4 C4 G3 R | G4:.5 G4 G4:.5 A4 A#4 | B4 G4 A4 B4 | D#4:.5 D4 D4:.5 G#4:.5 G4 G4:.5 | E4 C4 C4:2',
 ch:'C | C | G7 | G7 | G7 | G7 | C | C | C | C | G7 | G7 | D7 | D7 | G7 | G7 | C | C | G7 | C | C | C | G7 | C'},
{id:'mapleleaf',t:'Maple Leaf Rag',by:'Scott Joplin, 1899',g:'jazz',lv:5,bar:4,bpm:160,gr:'rag',nw:1,
 n:'C4 G4:.5 C4:.5 E4:.5 G4 C4:.5 | G4:.5 B3:.5 D4:.5 G4:2.5 | C4 G4:.5 C4:.5 E4:.5 G4 C4:.5 | G4:.5 B3:.5 D4:.5 G4:2.5 | C4 Eb4:.5 Ab4 G4 G4:.5 | C4 Eb4:.5 Ab4 G4:1.5 | R:.5 C4:.5 Eb4:.5 C5 C4:.5 Eb4:.5 C5:.5 | R:.5 C4:.5 Eb4:.5 C5 C5:.5 Eb5:.5 C5:.5 | C5 C5 C5 C5:.5 C5:.5 | R:.5 G4:.5 A4:.5 E4:.5 G4:.5 A4 C5:.5 | R:.5 D5:.5 Eb5:.5 C5:.5 D5:.5 E5 C5:.5 | E5:.5 C5:.5 D5 C5:1.5 C5:.5 | R C5 C5 C5:.5 C5:.5 | R:.5 G4:.5 A4:.5 E4:.5 G4:.5 A4 C4:.5 | R:.5 D4:.5 Eb4:.5 C4:.5 D4:.5 E4 C4:.5 | E4:.5 C4:.5 D4 C4 R',
 ch:'C | G7 | C | G7 | Ab G@2.5 | Ab G@2.5 | Cm | Cm | Cdim | C | Ab C@2 | C G7@1 C@2 | Cdim | C | Ab C@2 | C G7@1 C@2'},
// ---- latin and reggae ----
{id:'siesta',t:'Siesta Reggae',by:'The Lazy Doves',g:'latin',lv:2,bar:4,bpm:80,gr:'reggae',own:1,nw:1,
 n:'G4 G4 E4 G4 | A4:2 F4:2 | E4 G4 E4 C4 | D4:4 | G4 G4 E4 G4 | A4:2 C5:2 | B4 A4 G4 F4 | E4:2 C4:2 | F4 A4 C5 A4 | G4:2 E4:2 | F4 A4 C5 A4 | G4:4 | G4 G4 E4 G4 | A4:2 C5:2 | B4 A4 G4 D4 | C4:4',
 ch:'C | F | C | G | C | F | G | C | F | C | F | G | C | F | G | C'},
{id:'mango',t:'Mango Cha-Cha',by:'The Mango Quintet',g:'latin',lv:3,bar:4,bpm:116,gr:'chacha',own:1,nw:1,
 n:'A4 C5 E5 E5:.5 E5:.5 | D5 C5 D5:2 | B4 D5 F5 F5:.5 F5:.5 | E5 D5 E5:2 | A4 C5 E5 E5:.5 E5:.5 | D5 C5 D5:2 | B4 C5 D5 B4:.5 B4:.5 | A4:4 | C5 C5 B4 A4:.5 A4:.5 | G4:2 E4:2 | F4 A4 C5 A4:.5 A4:.5 | B4:4 | C5 C5 B4 A4:.5 A4:.5 | G4:2 E4:2 | E4 G#4 B4 D5:.5 D5:.5 | C5:2 A4:2',
 ch:'Am | Dm | E7 | Am | Am | Dm | E7 | Am | F | C | F | E7 | F | C | E7 | Am'},
{id:'bossa',t:'Bossa by the Bay',by:'The Kasay-kasay Trio',g:'latin',lv:4,bar:4,bpm:124,gr:'bossa',own:1,nw:1,
 n:'E4:1.5 G4:1.5 B4 | A4:1.5 G4:1.5 E4 | F4:1.5 A4:1.5 C5 | B4:4 | E5:1.5 D5:1.5 B4 | C5:1.5 A4:1.5 G4 | F4 A4 G4 F4 | E4:4 | A4:1.5 C5:1.5 E5 | D5:1.5 C5:1.5 A4 | G4:1.5 B4:1.5 D5 | C5:4 | F4:1.5 A4:1.5 C5 | B4:1.5 A4:1.5 G4 | F4 E4 D4 G4 | C4:4',
 ch:'Cmaj7 | Am7 | Dm7 | G7 | Cmaj7 | Am7 | Dm7 G7@2 | Cmaj7 | Am7 | Dm7 | Em7 | Am7 | Dm7 | G7 | Dm7 G7@2 | C'},
{id:'puddle',t:'Skip the Puddle',by:'The Skipping Doves',g:'latin',lv:2,bar:4,bpm:144,gr:'ska',own:1,nw:1,
 n:'C4 E4 G4 E4 | A4 G4 E4:2 | D4 F4 A4 F4 | G4:4 | C4 E4 G4 E4 | A4 B4 C5:2 | A4 G4 F4 D4 | C4:4 | C5 C5 A4 C5 | G4 G4 E4:2 | F4 F4 A4 F4 | D4:4 | C4 E4 G4 E4 | A4 B4 C5:2 | A4 G4 F4 D4 | C4:4',
 ch:'C | Am | Dm | G | C | F | G7 | C | F | C | F | G | C | F | G7 | C'},
{id:'cucaracha',t:'La Cucaracha',by:'Mexican folk song',g:'latin',lv:2,bar:3,bpm:132,nw:1,
 n:'C4:.5 C4:.5 F4:.5 F4:.5 A4:.5 A4:.5 | C5 A4:2 | C5:.5 C5:.5 D5:.5 C5:.5 Bb4:.5 A4:.5 | Bb4 G4:2 | C4:.5 C4:.5 E4:.5 E4:.5 G4:.5 G4:.5 | Bb4 G4:2 | C5:.5 D5:.5 C5:.5 Bb4:.5 A4:.5 G4:.5 | A4 F4:.5 C4:.5 C4:.5 C4:.5 | F4 A4:.75 C4:.25 C4:.75 C4:.25 | F4 A4:2 | F4:.5 E4:.5 F4:.5 E4:.5 F4:.5 F#4:.5 | G4:1.5 C4:.5 C4:.5 C4:.5 | E4 G4:.75 C4:.25 C4:.75 C4:.25 | E4 G4:2 | C5:.5 D5:.5 C5:.5 Bb4:.5 A4:.5 G4:.5 | F4:3',
 ch:'F | . | . | C7 | . | . | . | F | . | . | . | C7 | . | . | . | F'},
{id:'amapola',t:'Amapola',by:'Joseph Lacalle',g:'latin',lv:4,bar:4,bpm:112,nw:1,
 n:'E4:2 G4:2 | C5:2 D5:2 | R C5:.5 C5:.5 B4:.5 C5:.5 D5 | B4:2 C5:2 | R B4 B4:.5 A4:.5 B4:.5 C5:.5 | B4:2 A4:2 | C5:3 B4 | B4 G4 F4:2 | R:2 F4 G4 | B4:2 C5:2 | R:1.5 B4:.5 B4:.5 A4:.5 B4:.5 C5:.5 | A4:2 B4:2 | R:.5 A4 A4:.5 G4:.5 A4:.5 B4 | A4:2 G4:2 | B4:3 A4 | G4:.5 F4:.5 E4:3 | R:2 E4 G4 | C5:2 D5:2 | R C5 C5:.5 B4:.5 C5:.5 D5:.5 | B4:2 C5:2 | R B4 B4:.5 A4:.5 B4:.5 C5:.5 | B4:2 A4:2 | D5:3 E5 | F5:4 | R:2 F5 E5 | A4:2 D5:2 | R:2 E5 D5 | G4:2 C5:2 | R:2 D5 C5 | C5 B4 A#4 B4 | D5:2 R E5 | E5:.5 D5:.5 C5:3',
 ch:'. | C | . | . | . | . | . | G7 | . | . | . | . | . | . | . | C | . | . | . | . | . | A7 | Em A7@3 | Dm | . | . | Fm | C | D7 | G7 | . | C'},
{id:'paloma',t:'La Paloma',by:'Sebastian Iradier',g:'latin',lv:4,bar:4,bpm:112,gr:'tango',nw:1,
 n:'R:3 G4 | G4:4 | R E4:.5 F4:.5 G4 A4 | B4:.5 C5 A4:.5 B4 G4 | F4:4 | R:3 G4 | D5:4 | R E5:.5 C5:.5 D5 B4 | C5:.5 B4 A4:.5 G4 F4 | E4:4 | R:2 G4:2 | C5:.5 C5 C5:.5 C5 B4 | D5:.5 D5 C5:.5 B4 A4 | A4 G4:3 | R:4 | B4:.5 B4 B4:.5 B4 A4 | A4:.5 G4 G4:.5 G4 A4 | G4:.5 F4:.5 E4:3 | R:4 | E4 G4:.5 G4:.5 G4:.5 A4 F#4:.5 | G4:4 | R G4:.5 G4:.5 G4:.5 G4 A4:.5 | B4:2 D5:2 | R E5:.5 C5:.5 D5:.5 B4 C5:.5 | A4:.5 B4 C5:.5 E5 D5 | D4:.5 E4 F4:.5 A4 G4 | E4:4',
 ch:'C@3 | . | . | . | G7 | . | . | . | . | C | . | . | . | G7 | . | . | . | C | . | . | C | . | G7 | . | . | . | C'},
{id:'choclo',t:'El Choclo',by:'Angel Villoldo, 1903',g:'latin',lv:5,bar:4,bpm:120,gr:'tango',nw:1,
 n:'R:2.5 E4:.5 E4:.5 F4:.5 | F4:.5 E4:.5 E4:.5 A4:.5 A4:.5 C5:.5 C5:.5 F5:.5 | F5 E5 R:.5 E5:.5 E5:.5 A5:.5 | A5:.5 E5:.5 E5:.5 C5:.5 C5:.5 D5:.5 D5:.5 C5:.5 | C5 B4 R:.5 E4:.5 E4:.5 F4:.5 | F4:.5 E4:.5 E4:.5 G#4:.5 G#4:.5 B4:.5 B4:.5 F5:.5 | F5 E5 R:.5 E5:.5 D#5:.5 E5:.5 | B5:.5 G#5:.5 G#5:.5 E5:.5 E5:.5 D5:.5 D5:.5 C5:.5 | B4 A4 R:.5 E4:.5 E4:.5 F4:.5 | F4:.5 E4:.5 E4:.5 A4:.5 A4:.5 C5:.5 C5:.5 F5:.5 | F5 E5 R:.5 E5:.5 E5:.5 A5:.5 | A5:.5 E5:.5 E5:.5 C#5:.5 C#5:.5 E5:.5 E5:.5 G5:.5 | G5 F5 R:.5 F#4:.5 F#4:.5 F5:.5 | F5:.5 E5:.5 E5:.5 D5:.5 D5:.5 C5:.5 C5:.5 B4:.5 | B4 A4 A4:.5 C5:.5 B4:.5 A4:.5 | A4 G#4 B4:.5 D5:.5 C5:.5 B4:.5 | A4:2',
 ch:'. | Am | . | . | E7 | . | . | . | Am | . | . | A7 | Dm | . | Am | E7 | Am'},
{id:'cumparsita',t:'La Cumparsita',by:'Gerardo Matos Rodriguez, 1916',g:'latin',lv:4,bar:4,bpm:120,gr:'tango',nw:1,
 n:'E4 D5 B4 G#4 | R:.5 E4:.5 F4:.5 E4:.5 D#4 E4 | E4 E5 C5 A4 | R:.5 E4:.5 F4:.5 E4:.5 D#4 E4 | E4 D5 B4 G#4 | R:.5 E4:.5 F4:.5 E4:.5 D#4 E4 | E4 E5 C5 A4 | R:.5 E4:.5 F4:.5 E4:.5 D#4 E4 | A4 F5:.5 E5:.5 D5 C5:.5 B4:.5 | A4:1.5 E5:.5 A5 R | A4:.5 B4:.5 C5 C5:.5 A4:.5 B4:.5 C5:.5 | B4:.5 C5:.25 B4:.25 A4:3',
 ch:'E7 | . | Am | . | E7 | . | Am | . | Am E7@1.5 | Am | . | .'},
{id:'hatdance',t:'Mexican Hat Dance',by:'Jesus Gonzalez Rubio',g:'latin',lv:4,bar:3,bpm:168,gr:'jig',nw:1,
 n:'C5:.5 B4:.5 | C5:.5 A4:.5 G#4:.5 A4:.5 F4:.5 E4:.5 | F4:.5 C4 R:.5 A3:.5 Bb3:.5 | C4:.5 D4:.5 E4:.5 F4:.5 G4:.5 A4:.5 | Bb4:.5 G4 R:.5 Bb4:.5 A4:.5 | Bb4:.5 G4:.5 F#4:.5 G4:.5 E4:.5 D#4:.5 | E4:.5 C4 R:.5 C5:.5 B4:.5 | C5:.5 D5:.5 C5:.5 Bb4:.5 A4:.5 G4:.5 | F4 R G4:.5 G4:.5 | G4:.5 D4:.5 D4:.5 D4:.5 E4:.5 F4:.5 | F4:.5 E4 R:.5 G4:.5 G4:.5 | G4:.5 D4:.5 D4:.5 D4:.5 E4:.5 F4:.5 | F4:.5 E4 R:.5 G4:.5 G4:.5 | G4:.5 D4:.5 D4:.5 D4:.5 E4:.5 F4:.5 | F4:.5 E4 R:.5 G4:.5 G4:.5 | G4:.5 A4:.5 G4:.5 F4:.5 E4:.5 D4:.5 | C4 R C5:.5 B4:.5 | C5:.5 A4:.5 G#4:.5 A4:.5 F4:.5 E4:.5 | F4:.5 C4 R:.5 A3:.5 Bb3:.5 | C4:.5 D4:.5 E4:.5 F4:.5 G4:.5 A4:.5 | Bb4:.5 G4 R:.5 Bb4:.5 A4:.5 | Bb4:.5 G4:.5 F#4:.5 G4:.5 E4:.5 D#4:.5 | E4:.5 C4 R:.5 C5:.5 B4:.5 | C5:.5 D5:.5 C5:.5 Bb4:.5 A4:.5 G4:.5 | F4:2',
 ch:'. | F | . | . | C7 | . | . | . | F | G7 | C | G7 | C | G7 | C | G7 | C | F | . | . | C7 | . | . | . | F'},
// ---- country and gospel ----
{id:'amazing',t:'Amazing Grace',by:'American hymn tune',g:'country',lv:2,bar:3,bpm:84,
 n:'C4 | F4:2 A4:.5 F4:.5 | A4:2 G4 | F4:2 D4 | C4:2 C4 | F4:2 A4:.5 F4:.5 | A4:2 G4 | C5:3 | R:2 A4 | C5:2 A4:.5 F4:.5 | A4:2 G4 | F4:2 D4 | C4:2 C4 | F4:2 A4:.5 F4:.5 | A4:2 G4 | F4:3',
 ch:'. | F | F | Bb | F | F | F | C7 | C7 | F | F | Bb | F | F | C7 | F'},
{id:'gifts',t:'Simple Gifts',by:'Joseph Brackett',g:'country',lv:3,bar:4,bpm:88,
 n:'C4 C4:.5 D4:.5 E4:.5 C4:.5 E4:.5 F4:.5 | G4 G4:.5 G4:.5 E4 D4:.5 C4:.5 | D4 D4 D4 D4 | D4:.5 E4:.5 D4:.5 B3:.5 G3 G3 | C4:.5 B3:.5 C4:.5 D4:.5 E4 D4:.5 D4:.5 | E4 F4 G4:1.5 G4:.5 | D4 D4:.5 E4:.5 D4 C4:.5 C4:.5 | D4 C4:.5 B3:.5 C4:2'},
{id:'carabao',t:'Carabao Country',by:'The Carabao Riders',g:'country',lv:2,bar:4,bpm:112,gr:'country',own:1,nw:1,
 n:'C4:.5 D4:.5 E4 E4 G4 | E4:.5 D4:.5 C4 C4:2 | F4:.5 G4:.5 A4 A4 C5 | A4:.5 G4:.5 F4 F4:2 | G4 G4 A4 G4 | E4 C4 E4:2 | D4:.5 E4:.5 F4 E4 D4 | C4:4 | G4:.5 A4:.5 G4 E4 G4 | C5 C5 A4:2 | G4:.5 A4:.5 G4 E4 C4 | D4:4 | C4:.5 D4:.5 E4 E4 G4 | F4:.5 G4:.5 A4 A4 C5 | G4 E4 F4 D4 | C4:4',
 ch:'C | C | F | F | C | Am | G7 | C | C | F | C | G7 | C | F | C G7@2 | C'},
{id:'clementine',t:'Oh My Darling, Clementine',by:'American folk song',g:'country',lv:2,bar:3,bpm:120,nw:1,
 n:'C4:.5 C4:.5 | C4 G3 E4:.5 E4:.5 | E4 C4 C4:.5 E4:.5 | G4:1.5 G4:.5 F4:.5 E4:.5 | D4:2 D4:.5 E4:.5 | F4 F4 E4:.5 D4:.5 | E4 C4 C4:.5 E4:.5 | D4 G3 B3:.5 D4:.5 | C4:2',
 ch:'C | C | C | C | G7 | G7 | C | G7 | C'},
{id:'mountaincome',t:'She\'ll Be Coming \'Round the Mountain',by:'American folk song',g:'country',lv:2,bar:4,bpm:132,nw:1,
 n:'G4 A4 | C5 C5 C5 C5 | A4 G4 E4 G4 | C5:4 | R:2 C5 D5 | E5 E5 E5 E5 | G5 E5 D5 C5 | D5:4 | R:2 G5 F5 | E5 E5 E5 E5 | D5 C5 C5 C5 | A4 A4 A4 A4 | D5 C5 B4 A4 | G4 G4 G4 G4 | E5 D5 C5 B4 | C5:4',
 ch:'C | C | G7 | C | C | C | C | G7 | G7 | C | C | F | C | C | G7 | C'},
{id:'smoky',t:'On Top of Old Smoky',by:'American folk song',g:'country',lv:2,bar:3,bpm:120,nw:1,
 n:'C4:.5 C4:.5 | C4 E4 G4 | C5:3 | A4:3 | A4:2 A4 | F4 G4 A4 | G4:3 | G4:3 | G4 R C4:.5 C4:.5 | C4 E4 G4 | G4:3 | D4:3 | D4:2 E4 | F4 E4 D4 | C4:3 | C4:3 | C4 R',
 ch:'C | C | F | . | . | . | C | . | C | C | G7 | . | . | . | C | . | .'},
{id:'wholeworld',t:'He\'s Got the Whole World',by:'American spiritual',g:'country',lv:3,bar:4,bpm:116,nw:1,
 n:'R:2.5 G4:.5 G4:.5 G4:.5 | G4:2 E4:.5 C4:1.5 | G4:.5 A4 G4 G4:.5 G4:.5 G4:.5 | F4:2 D4:.5 B3:1.5 | G4:.5 A4 G4 G4:.5 G4:.5 G4:.5 | G4:2 E4:.5 C4:1.5 | G4:.5 A4 G4 G4:.5 G4:.5 G4:.5 | G4 G4 F4:.5 D4:1.5 | C4:2 R:.5 G4:.5 G4:.5 G4:.5 | G4 G4:.5 G4:.5 E4:.5 C4:1.5 | G4:.5 A4 G4 G4:.5 G4:.5 G4:.5 | F4 F4:.5 F4:.5 D4:.5 B3:1.5 | G4:.5 A4 G4 G4:.5 G4:.5 G4:.5 | G4 G4:.5 G4:.5 E4:.5 C4:1.5 | G4:.5 A4 G4 G4:.5 G4:.5 G4:.5 | G4 G4 F4:.5 D4:1.5 | C4:2.5',
 ch:'. | C | . | G7 | C | . | . | G7 | C | . | . | G7 | C | . | . | G7 | C'},
{id:'range',t:'Home on the Range',by:'Daniel Kelley, 1873',g:'country',lv:2,bar:3,bpm:116,nw:1,
 n:'G3 | G3 C4 D4 | E4:2 C4:.5 B3:.5 | A3:1.5 F4:.5 F4 | F4:2 F4:.5 F4:.5 | G4:1.5 C4:.5 C4 | C4 B3 C4 | D4:3 | D4:2 G3 | G3 C4 D4 | E4:2 C4:.5 B3:.5 | A3:1.5 F4:.5 F4 | F4:2 F4:.5 F4:.5 | E4:1.5 D4:.5 C4 | B3:1.5 C4:.5 D4 | C4:3 | C4:2 R | G4:3 | F4:1.5 E4:.5 D4 | E4:3 | E4:2 G3:.5 G3:.5 | G3:1.5 C4:.5 C4 | C4 B3 C4 | D4:3 | D4:2 G3 | G3 C4 D4 | E4:2 C4:.5 B3:.5 | A3 F4 F4 | F4:2 G4:.5 F4:.5 | E4:1.5 D4:.5 C4 | B3 C4 D4 | C4:3',
 ch:'. | C | . | F | Fm | C | . | G7 | . | C | . | F | Fm | C | G7 | C | . | C | G7 | C | . | . | . | G7 | . | C | . | F | Fm | C | G7 | C'},
{id:'swinglow',t:'Swing Low, Sweet Chariot',by:'Wallace Willis',g:'country',lv:3,bar:4,bpm:84,nw:1,
 n:'B4 G4:2 B4 | G4:1.5 G4:.5 E4:.5 D4:1.5 | G4:.25 G4:.75 G4:.75 G4:.25 B4:.5 D5:.5 D5 | D5:4 | E5:.25 D5:.75 B4:2 D5 | G4:1.5 G4:.5 E4:.5 D4:1.5 | G4:.25 G4:.75 G4:.75 G4:.25 B4:.25 B4:.75 A4 | G4:4',
 ch:'G | . | . | D7 | G | . | Em A7@2 D7@3 | G'},
{id:'redriver',t:'Red River Valley',by:'American folk song',g:'country',lv:3,bar:4,bpm:108,nw:1,
 n:'G3 C4 | E4 E4:.5 E4:.5 E4 D4:.5 E4:.5 | D4 C4 G3 C4 | E4 C4:.5 E4:.5 G4 F4:.5 E4:.5 | D4 R G4 F4 | E4 E4:.5 D4:.5 C4 D4:.5 E4:.5 | G4:.5 F4 R:.5 A3 A3 | G3 B3:.5 C4:.5 D4:.5 E4:.5 D4:.5 R:.5 | C4:4',
 ch:'. | C G7@2 | C | C | G7 | C C7@2 | F | C G7@2 | .'},
{id:'soldiers',t:'Soldier\'s Joy',by:'Fiddle tune',g:'country',lv:4,bar:4,bpm:112,nw:1,
 n:'E4:.5 F4:.5 | G4:.5 E4:.5 C4:.5 E4:.5 G4:.5 E4:.5 C4:.5 E4:.5 | G4 C5 C5 B4:.5 A4:.5 | G4:.5 E4:.5 C4:.5 E4:.5 G4:.5 E4:.5 C4:.5 E4:.5 | F4 D4 D4 E4:.5 F4:.5 | G4:.5 E4:.5 C4:.5 E4:.5 G4:.5 E4:.5 C4:.5 E4:.5 | G4 C5 C5 C5:.5 D5:.5 | E5:.5 G5:.5 E5:.5 C5:.5 D5:.5 F5:.5 D5:.5 B4:.5 | C5 C5 C5 R | E5 E5 E5:.5 G5:.5 F5:.5 E5:.5 | D5:.5 C5:.5 B4:.5 C5:.5 D5:.5 F5:.5 E5:.5 D5:.5 | E5 E5 E5:.5 G5:.5 F5:.5 E5:.5 | D5:.5 C5:.5 B4:.5 A4:.5 G4 C5:.5 D5:.5 | E5 E5 E5:.5 G5:.5 F5:.5 E5:.5 | D5:.5 C5:.5 B4:.5 C5:.5 D5:.5 F5:.5 E5:.5 D5:.5 | E5:.5 G5:.5 E5:.5 C5:.5 D5:.5 F5:.5 D5:.5 B4:.5 | C5 C5 C5',
 ch:'. | C | . | . | G7 | C | . | C G7@2 | C | C | G7 | C | G7 | C | G7 | C G7@2 | C'},
// ---- the sea, Scotland and Ireland ----
{id:'auld',t:'Auld Lang Syne',by:'Scottish folk song',g:'sea',lv:2,bar:4,bpm:92,
 n:'C4 | F4:1.5 F4:.5 F4 A4 | G4:1.5 F4:.5 G4 A4 | F4:1.5 F4:.5 A4 C5 | D5:3 D5 | C5:1.5 A4:.5 A4 F4 | G4:1.5 F4:.5 G4 A4 | F4:1.5 D4:.5 D4 C4 | F4:3 D5 | C5:1.5 A4:.5 A4 F4 | G4:1.5 F4:.5 G4 D5 | C5:1.5 A4:.5 A4 C5 | D5:3 D5 | C5:1.5 A4:.5 A4 F4 | G4:1.5 F4:.5 G4 A4 | F4:1.5 D4:.5 D4 C4 | F4:3',
 ch:'. | F | C7 | F | Bb | F | C7 | Bb C7@2 | F | F | C7 | F | Bb | F | C7 | Bb C7@2 | F'},
{id:'michael',t:'Michael, Row the Boat Ashore',by:'American spiritual',g:'sea',lv:1,bar:4,bpm:104,nw:1,
 n:'C4 E4 | G4:1.5 E4:.5 G4:.5 A4:1.5 | G4:2 E4 G4 | A4:4 | G4:2 E4 G4 | G4:1.5 E4:.5 F4:.5 E4:1.5 | D4:2 C4 D4 | E4:2 D4:2 | C4:2',
 ch:'C | C | C | F | C | C | Dm | C G7@2 | C'},
{id:'sailor',t:'What Shall We Do with the Sailor?',by:'Sea shanty',g:'sea',lv:2,bar:4,bpm:126,gr:'march',nw:1,
 n:'A4 A4:.5 A4:.5 A4 A4:.5 A4:.5 | A4 D4 F4 A4 | G4 G4:.5 G4:.5 G4 G4:.5 G4:.5 | G4 C4 E4 G4 | A4 A4:.5 A4:.5 A4 A4:.5 A4:.5 | A4 B4 C5 D5 | C5 A4 G4 E4 | D4:2 D4 R | A4:2 A4:1.5 A4:.5 | A4 D4 F4 A4 | G4:2 G4:1.5 G4:.5 | G4 C4 E4 G4 | A4:2 A4:1.5 A4:.5 | A4 B4 C5 D5 | C5 A4 G4 E4 | D4:2 D4 R',
 ch:'Dm | Dm | C | C | Dm | Dm | C | Dm | Dm | Dm | C | C | Dm | Dm | C | Dm'},
{id:'bonnie',t:'My Bonnie',by:'Scottish song',g:'sea',lv:2,bar:3,bpm:132,nw:1,
 n:'C4 | A4 G4 F4 | G4 F4 D4 | C4 A3:2 | R:2 C4 | A4 G4 F4 | F4 E4 F4 | G4:3 | R:2 C4 | A4 G4 F4 | G4 F4 D4 | C4 A3:2 | R:2 C4 | D4 G4 F4 | E4 D4 E4 | F4:3 | R:3 | C4:3 | F4:3 | D4:3 | G4:2 F4 | E4 E4 E4 | E4 D4 E4 | F4:2 G4 | A4:3 | C4:3 | F4:3 | D4:3 | G4:2 F4 | E4 E4 E4 | E4 D4 E4 | F4:3',
 ch:'F | F | Bb | F | F | F | C7 | C | C7 | F | Bb | F | Dm | Gm | C7 | F | F | F | F7 | Bb | G7 | C | C7 | F | F | F | F7 | Bb | G7 | C | C7 | F'},
{id:'blowman',t:'Blow the Man Down',by:'Sea shanty',g:'sea',lv:3,bar:3,bpm:120,gr:'jig',nw:1,
 n:'C4:.5 E4:.5 | G4:.75 A4:.25 G4:.5 E4:.5 C4:.5 E4:.5 | G4:.75 A4:.25 G4:.5 E4:.5 C4:.5 E4:.5 | G4:1.5 A4:1.5 | F4:.75 E4:.25 F4:.5 D4 E4:.5 | F4:.75 E4:.25 F4:.5 D4:.5 B3:.5 D4:.5 | F4:.5 E4:.5 D4:.5 A4 C5:.5 | G4:.5 G4:.5 G4:.5 G4 F4:.5 | E4:.75 D4:.25 E4:.5 C4 R:.5',
 ch:'C | C | C | C Am@1.5 | Dm G7@1.5 | Dm G7@1.5 | Dm | G7 | C'},
{id:'shenandoah',t:'Shenandoah',by:'American river song',g:'sea',lv:3,bar:4,bpm:84,nw:1,
 n:'G3 | C4 C4 C4:2 | D4 E4 F4 A4 | G4:3 C5 | B4 A4:3 | G4 A4 G4 E4 | G4:3 G4 | A4 A4 A4:2 | E4 G4 E4 D4 | C4:3 D4 | R E4:3 | D4 E4:2 A4 | G4:4 | C4:1.5 D4:.5 E4:2 | D4:2 D4:2 | C4:4',
 ch:'C | C | Dm F@3 | C | C F@1 | C | C G7@3 | Am | Em | Am | G7 C@1 | Am | Em | C | G7 | C'},
{id:'lomond',t:'Loch Lomond',by:'Scottish song',g:'sea',lv:3,bar:4,bpm:92,nw:1,
 n:'G3 | C4 C4:.75 D4:.25 E4 D4:.75 C4:.25 | D4 D4:.75 C4:.25 A3 G3 | C4 C4 C4 E4:.75 G4:.25 | A4:2 G4 G4 | A4 A4:.75 G4:.25 E4 E4:.75 G4:.25 | F4:.5 E4:.5 D4:.5 C4:.5 A3 G3:.75 A3:.25 | C4 E4:.75 G4:.25 A4 G4:.75 E4:.25 | D4:2 C4 G3 | C4 C4:.75 D4:.25 E4 D4:.75 C4:.25 | D4:.5 E4:.5 D4:.5 C4:.5 A3 G3:.75 A3:.25 | C4 C4 C4 E4:.75 G4:.25 | A4:2 G4 G4 | A4 C5:.75 A4:.25 G4 E4:.75 G4:.25 | F4:.5 E4:.5 D4:.5 C4:.5 A3 G3:.75 A3:.25 | C4:.5 C4:.5 E4:.5 G4:.5 A4 G4:.75 E4:.25 | D4:2 C4:2',
 ch:'C | C Am@2 | Dm G7@2 | C | F G7@2 | F C@2 | Dm G7@2 | C F@2 | G7 C@2 | C Am@2 | Dm G7@2 | C | F G7@2 | F C@2 | Dm G7@2 | C F@2 | G7 C@2'},
{id:'skye',t:'The Skye Boat Song',by:'Annie MacLeod, 1884',g:'sea',lv:3,bar:3,bpm:100,gr:'harana',nw:1,
 n:'C4:1.5 D4:.5 C4 | F4:2 F4:.5 F4:.5 | G4:1.5 A4:.5 G4 | C5:3 | A4:1.5 G4:.5 A4 | D4:2 D4 | C4:3 | R:3 | C4:1.5 D4:.5 C4 | F4:2 F4:.5 F4:.5 | G4:1.5 A4:.5 G4 | C5:3 | A4:1.5 G4:.5 A4 | D4:2 D4 | C4:3 | F4:3',
 ch:'F | Dm | Gm | C7 | F | Bb | C7 | . | F | Dm | Gm | C7 | F | Dm | F | .'},
{id:'molly',t:'Molly Malone',by:'Irish song',g:'sea',lv:3,bar:3,bpm:116,nw:1,
 n:'R:2 D4 | G4:.5 G4:1.5 G4 | G4:.5 B4:1.5 G4 | A4 A4:1.5 A4:.5 | A4:.5 C5:1.5 A4 | B4 C5 D5 | D5 C5 B4 | B4 A4:1.5 A4:.5 | A4:2 D4:.5 D4:.5 | G4 G4 G4 | G4:.5 B4:1.5 G4 | A4 A4:1.5 A4:.5 | A4:.5 C5:1.5 B4:.5 A4:.5 | D5:.5 B4:1.5 G4 | D5 B4:1.5 G4:.5 | A4:1.5 G4:.5 A4 | G4:2 D4 | G4:1.5 G4:.5 G4 | G4 B4 G4 | A4:1.5 A4:.5 A4 | A4 C5 B4:.5 A4:.5 | D5 B4:1.5 G4:.5 | D5:.5 B4:1.5 G4 | A4:1.5 G4:.5 A4 | G4:2 D4 | G4:2 D4 | G4:3',
 ch:'. | G | Em7 | C6 | D7 | G | Em7 | A7 | D7 | G | G7 | Am | D7 | G | . | Am D7@2 | G | . | . | D7 | . | G | Em7 | A7 D7@2 | G D7@2 | G D7@2 | G'},
{id:'star',t:'Star of the County Down',by:'Irish song',g:'sea',lv:3,bar:4,bpm:120,nw:1,
 n:'B3:.5 D4:.5 | E4 E4 E4 D4:.5 E4:.5 | G4 G4 A4 G4:.5 A4:.5 | B4 A4:.5 G4:.5 E4 D4:.5 B3:.5 | D4:3 B3:.5 D4:.5 | E4 E4 E4 D4:.5 E4:.5 | G4 G4 A4 G4:.5 A4:.5 | B4 A4:.5 G4:.5 E4 E4 | E4:3 B4 | D5 B4 B4 A4:.5 G4:.5 | A4 A4 A4 G4:.5 A4:.5 | B4 A4:.5 G4:.5 E4 D4:.5 B3:.5 | D4:3 B3:.5 D4:.5 | E4 E4 E4 D4:.5 E4:.5 | G4 G4 A4 G4:.5 A4:.5 | B4 A4:.5 G4:.5 E4 E4 | E4:3',
 ch:'Em | Em | G | Em | D | Em | G | Em | Em | G | A | Em | D | Em | G | Em | Em'},
{id:'danny',t:'Danny Boy',by:'Irish tune',g:'sea',lv:4,bar:4,bpm:76,nw:1,
 n:'R B3 C4 D4 | E4:3 D4 | E4 A4 G4 E4 | D4 C4 A3:2 | R C4 E4 F4 | G4:3 A4 | G4 E4 C4 E4 | D4:4 | R B3 C4 D4 | E4:3 D4 | E4 A4 G4 E4 | D4 C4 A3 G3 | A3 B3 C4 D4 | E4:3 F4 | E4 D4 C4 D4 | C4:4 | R G4 A4 B4 | C5:3 B4 | B4 A4 G4 A4 | G4 E4 C4:2 | R G4 A4 B4 | C5:3 B4 | B4 A4 G4 E4 | D4:4 | R G4 G4 G4 | E5:3 D5 | D5 C5 A4 C5 | G4 E4 C4:2 | R B3 C4 D4 | E4 A4 G4 E4 | D4 C4 A3 B3 | C4:4',
 ch:'. | Cmaj7 | C | F | . | Cmaj7 | Am7 | Dm7 | G7 | Cmaj7 | C7 | F | . | . | G7 | C | F C@1 | . | F | C | G7 | C | F | D7 | G7 | C7 | F | C | Fm | C | Dm7 G7@2 | C'},
{id:'scotland',t:'Scotland the Brave',by:'Scottish march',g:'sea',lv:4,bar:4,bpm:112,gr:'march',nw:1,
 n:'C4 C4:.5 D4:.5 E4:.5 C4:.5 E4:.5 G4:.5 | C5 C5:.5 B4:.5 C5:.5 G4:.5 E4:.5 C4:.5 | F4 A4:.5 F4:.5 E4:.5 G4:.5 E4:.5 C4:.5 | D4 G4:.5 G4:.5 G4:2 | C4 C4:.5 D4:.5 E4:.5 C4:.5 E4:.5 G4:.5 | C5 C5:.5 B4:.5 C5:.5 G4:.5 E4:.5 C4:.5 | F4 A4:.5 F4:.5 E4:.5 G4:.5 E4:.5 C4:.5 | D4 C4:.5 B3:.5 C4:2 | D5 D5:.5 D5:.5 D5:.5 B4:.5 G4 | C5 E5:.5 D5:.5 C5:.5 A4:.5 G4 | C5 C5:.5 C5:.5 B4 B4:.5 B4:.5 | A4:.5 C5:.5 B4:.5 A4:.5 G4:2 | C4 C4:.5 D4:.5 E4:.5 C4:.5 E4:.5 G4:.5 | C5 C5:.5 B4:.5 C5:.5 G4:.5 E4:.5 C4:.5 | F4 A4:.5 F4:.5 E4:.5 G4:.5 E4:.5 C4:.5 | D4 C4:.5 C4:.5 C4:2',
 ch:'C | . | F C@2 | G7 | C | . | F C@2 | G7 C@2 | G | C | F G@2 | F G7@2 | C | . | F C@2 | G7'},
{id:'washer',t:'The Irish Washerwoman',by:'Irish jig',g:'sea',lv:5,bar:3,bpm:150,gr:'jig',nw:1,
 n:'E4:.5 C4:.5 C4:.5 G3:.5 C4:.5 C4:.5 | E4:.5 C4:.5 E4:.5 G4:.5 F4:.5 E4:.5 | F4:.5 D4:.5 D4:.5 A3:.5 D4:.5 D4:.5 | F4:.5 D4:.5 F4:.5 A4:.5 G4:.5 F4:.5 | E4:.5 C4:.5 C4:.5 G3:.5 C4:.5 C4:.5 | E4:.5 C4:.5 E4:.5 G4:.5 F4:.5 E4:.5 | F4:.5 E4:.5 F4:.5 D4:.5 G4:.5 F4:.5 | E4:.5 C4:.5 C4:.5 C4:1.5 | C5:.5 G4:.5 G4:.5 E4:.5 G4:.5 G4:.5 | C5:.5 G4:.5 C5:.5 E5:.5 D5:.5 C5:.5 | B4:.5 G4:.5 G4:.5 D4:.5 G4:.5 G4:.5 | B4:.5 G4:.5 B4:.5 D5:.5 C5:.5 B4:.5 | A4:.5 C5:.5 C5:.5 G4:.5 C5:.5 C5:.5 | F4:.5 C5:.5 C5:.5 E4:.5 C5:.5 E4:.5 | F4:.5 E4:.5 F4:.5 D4:.5 G4:.5 F4:.5 | E4:.5 C4:.5 C4:.5 C4:1.5',
 ch:'C | C | Dm | Dm | C | C | F | C | C | C | G | G | C | C | F | C'},
// ---- Filipino songs ----
{id:'leron',t:'Leron Leron Sinta',by:'Filipino folk song',g:'pinoy',lv:2,bar:2,bpm:84,gr:'country',
 n:'G4:.5 G4:.5 F4:.5 E4:.5 | F4 G4 | G4:.5 A4:.5 G4:.5 E4:.5 | G4 F4 | F4:.5 F4:.5 E4:.5 D4:.5 | E4 F4 | G4:.5 G4:.5 A4:.5 G4:.5 | F4 E4 | G4:.5 G4:.5 F4:.5 E4:.5 | F4 G4 | E4:.5 E4:.5 E4:.5 F4:.5 | G4 A4 | A4:.5 A4:.5 C5:.5 B4:.5 | A4 G4 | G4:.5 F4:.5 A4:.5 G4:.5 | F4 E4',
 ch:'C | G7 | C | G7 | G7 | G7 | G7 | C | C | G7 | C | C | F | C | G7 | C'},
{id:'bahaykubo',t:'Bahay Kubo',by:'Filipino folk song',g:'pinoy',lv:2,bar:3,bpm:116,
 n:'G4 | C5:2 D5 | B4:2 G4 | A4:2 B4 | G4:2 E4:.5 F4:.5 | G4 A4 G4 | F4:2 D5 | D5 E5 D5 | C5:2 G4:.5 G4:.5 | C5 D5 C5 | B4:2 G4:.5 G4:.5 | A4 A4:.5 B4:.5 A4 | G4:2 G4 | A4:2 A4 | B4 A4 B4 | C5:3',
 ch:'. | C | G7 | G7 | C | C | G7 | G7 | C | C | G7 | F | C | F | G7 | C'},
{id:'harana',t:'Harana sa Buwan',by:'Kalapati',g:'pinoy',lv:3,bar:3,bpm:88,gr:'harana',own:1,nw:1,
 n:'E4 A4 B4 | C5:2 A4 | D5 C5 A4 | B4:3 | E4 G#4 B4 | D5:2 B4 | C5 B4 G#4 | A4:3 | G4 C5 D5 | E5:2 C5 | D5 E5 F5 | E5:3 | F5 E5 D5 | C5:2 A4 | B4 C5 G#4 | A4:3',
 ch:'Am | Am | Dm | E7 | E7 | E7 | Am E7@1 | Am | C | C | G7 | C | Dm | Am | E7 | Am'},
// ---- around the world ----
{id:'auralee',t:'Aura Lee',by:'George R. Poulton',g:'folk',lv:1,bar:4,bpm:84,
 n:'C4 F4 E4 F4 | G4 D4 G4:2 | F4 E4 D4 E4 | F4:4 | C4 F4 E4 F4 | G4 D4 G4:2 | F4 E4 D4 E4 | F4:4',
 ch:'F | G7 | C7 | F | F | G7 | C7 | F'},
{id:'yankee',t:'Yankee Doodle',by:'American folk song',g:'folk',lv:2,bar:4,bpm:112,
 n:'C4 C4 D4 E4 | C4 E4 D4 G3 | C4 C4 D4 E4 | C4:2 B3:2 | C4 C4 D4 E4 | F4 E4 D4 C4 | B3 G3 A3 B3 | C4:2 C4:2',
 ch:'C | C G7@2 | C | C G7@2 | C | F | G7 | C'},
{id:'sakura',t:'Sakura',by:'Japanese folk song',g:'folk',lv:3,bar:4,bpm:80,
 n:'A4 A4 B4:2 | A4 A4 B4:2 | A4 B4 C5 B4 | A4 B4:.5 A4:.5 F4:2 | E4 C4 E4 F4 | E4 E4:.5 C4:.5 B3:2 | A4 B4 C5 B4 | A4 B4:.5 A4:.5 F4:2 | E4 C4 E4 F4 | E4 E4:.5 C4:.5 B3:2 | A4 A4 B4:2 | A4 A4 B4:2 | R E4 F4:2 | B4:.5 A4:.5 F4 E4:2'},
{id:'scarborough',t:'Scarborough Fair',by:'English folk song',g:'folk',lv:3,bar:3,bpm:112,
 n:'D4:2 D4 | A4:2 A4 | E4:1.5 F4:.5 E4 | D4:3 | R A4 C5 | D5:2 C5 | A4 B4 G4 | A4:3 | R:2 D5 | D5:2 D5 | C5:2 A4 | A4 G4 F4 | E4 C4:2 | D4:2 A4 | G4:2 F4 | E4 D4 C4 | D4:3'},
{id:'greensleeves',t:'Greensleeves',by:'English folk song',g:'folk',lv:4,bar:3,bpm:76,gr:'jig',
 n:'A4:.5 | C5 D5:.5 E5:.75 F5:.25 E5:.5 | D5 B4:.5 G4:.75 A4:.25 B4:.5 | C5 A4:.5 A4:.75 G#4:.25 A4:.5 | B4 G#4:.5 E4 A4:.5 | C5 D5:.5 E5:.75 F5:.25 E5:.5 | D5 B4:.5 G4:.75 A4:.25 B4:.5 | C5:.75 B4:.25 A4:.5 G#4:.75 F#4:.25 G#4:.5 | A4:3 | G5:1.5 G5:.75 F#5:.25 E5:.5 | D5 B4:.5 G4:.75 A4:.25 B4:.5 | C5 A4:.5 A4:.75 G#4:.25 A4:.5 | B4 G#4:.5 E4:1.5 | G5:1.5 G5:.75 F#5:.25 E5:.5 | D5 B4:.5 G4:.75 A4:.25 B4:.5 | C5:.75 B4:.25 A4:.5 G#4:.75 F#4:.25 G#4:.5 | A4:2.5',
 ch:'. | Am | G | F | E7 | Am | G | Am E7@1.5 | Am | C | G | F | E7 | C | G | Am E7@1.5 | Am'},
{id:'alouette',t:'Alouette',by:'French-Canadian song',g:'folk',lv:2,bar:4,bpm:120,nw:1,
 n:'G4:1.5 A4:.5 B4 B4 | A4:.5 G4:.5 A4:.5 B4:.5 G4 D4 | G4:1.5 A4:.5 B4 B4 | A4:.5 G4:.5 A4:.5 B4:.5 G4:2 | G4:.5 A4:.5 B4:.5 C5:.5 D5:.5 D5:.5 D5 | D5:.5 E5:.5 D5:.5 C5:.5 B4:.5 A4:.5 G4:.5 R:.5 | D5:.5 D5:.5 D5 D4:.5 D4:.5 D4 | D5:.5 D5:.5 D5 D4:.5 D4:.5 D4 | D5:4 | G4:1.5 A4:.5 B4 B4 | A4:.5 G4:.5 A4:.5 B4:.5 G4 D4 | G4:1.5 A4:.5 B4 B4 | A4:.5 G4:.5 A4:.5 B4:.5 G4:2',
 ch:'G | D7 G@2 | . | Am7 G@2 | . | D7 G@2 | D7 | . | . | G | D7 G@2 | . | D7 G@2'},
{id:'aloha',t:'Aloha \'Oe',by:'Queen Liliuokalani, 1878',g:'folk',lv:3,bar:4,bpm:96,nw:1,
 n:'R:3 G3 | A3:2 C4:2 | F4:3 A3 | G3:2 C4:2 | E4:3 C4 | B3 A3 B3 C4 | D4 D4 F4 F4 | E4:4 | C4:3 G3 | A3:2 C4:2 | F4:3 A3 | G3:2 C4:2 | E4:3 C4 | B3:3 C4 | E4 D4:2 B3 | C4:4 | R:3 C4 | D4:2 F4:2 | Bb4:3 D4 | C4:2 F4:2 | A4:3 F4 | E4 D4 E4 F4 | G4 G4 Bb4 Bb4 | A4:4 | F4:3 C4 | D4:2 F4:2 | Bb4:3 D4 | C4:2 F4:2 | A4:3 F4 | E4:3 F4 | A4 G4:2 E4 | F4:4',
 ch:'. | F | . | C | . | G7 | . | C | . | F | . | C | . | G7 | . | C | . | Bb | . | F | . | C7 | . | F | . | Bb | . | F | . | C7 | . | F'},
{id:'waltzing',t:'Waltzing Matilda',by:'Christina Macpherson',g:'folk',lv:3,bar:4,bpm:108,nw:1,
 n:'E4:.5 E4:.5 E4:.5 E4:.5 D4 D4 | C4:.5 D4:.5 E4:.5 C4:.5 A3:.5 B3:.5 C4 | G3 C4:.5 E4:.5 G4 G4:.5 G4:.5 | G4:.5 G4:.5 G4 G4 C4:.5 D4:.5 | E4 E4:.5 E4:.5 D4 D4 | C4:.5 D4:.5 E4:.5 C4:.5 A3:.5 B3:.5 C4 | G3 C4:.5 E4:.5 G4 F4:.5 E4:.5 | D4 D4:.5 D4:.5 C4 R | G4 G4:.5 G4:.5 G4 E4 | C5 C5:.5 B4:.5 A4 G4 | G4 G4:.5 G4:.5 A4 G4:.5 G4:.5 | G4 F4:.5 E4:.5 D4 C4:.5 D4:.5 | E4 E4:.5 E4:.5 D4 D4 | C4:.5 D4:.5 E4:.5 C4:.5 A3:.5 B3:.5 C4 | G3 C4:.5 E4:.5 G4 F4:.5 E4:.5 | D4 D4:.5 D4:.5 C4 R',
 ch:'C G@2 | Am F@2 C@3 | G7@2 | C G7@1 C@2 | G@2 | Am F@2 | C | G7 C@2 | C | F C@2 | F@2 C@3.5 | G@2 | C G7@2 | Am F@2 | C | G7 C@2'},
{id:'santalucia',t:'Santa Lucia',by:'Naples, 1849',g:'folk',lv:3,bar:3,bpm:112,nw:1,
 n:'G4 G4:1.5 C5:.5 | C5:.5 B4:.5 B4:2 | F4 F4:1.5 A4:.5 | A4:.5 G4:.5 G4:2 | E4 A4 G4 | G4:.5 F#4:.5 F4:2 | F4 E4 D4 | A4 G4:2 | G4 G4:1.5 C5:.5 | C5:.5 B4:.5 B4:2 | F4 F4:1.5 A4:.5 | A4:.5 G4:.5 G4:2 | E4 A4 G4 | G4:.5 F#4:.5 F4:2 | F4 E4 D4 | A4 G4:2 | E5 D5 C5 | B4:.5 A4:.5 D5:2 | D5 C5 A4 | F#4:.5 G4:.5 C5:2 | E5:.5 C5:.5 C5:.5 G4:.5 G4:.5 E4:.5 | F4:.5 D5:.5 D5:2 | D5 A4:1.5 B4:.5 | D5 C5:2 | E5 D5 C5 | B4:.5 A4:.5 D5:2 | D5 C5 A4 | F#4:.5 G4:.5 C5:2 | E5:.5 C5:.5 C5:.5 G4:.5 G4:.5 E4:.5 | F4:.5 D5:.5 D5:2 | D5 A4:1.5 B4:.5 | D5 C5:2',
 ch:'C | G7 | . | C | . | G7 | . | C | . | G7 | . | C | . | G7 | . | C | . | F | . | C | . | G7 | C | . | . | F | . | C | . | G7 | . | C'},
{id:'funiculi',t:'Funiculi, Funicula',by:'Luigi Denza, 1880',g:'folk',lv:4,bar:3,bpm:132,gr:'jig',nw:1,
 n:'E5:1.5 D5:1.5 | E5:1.5 D5:1.5 | F5 E5:.5 D5 F5:.5 | E5:3 | E5:1.5 D5:.5 R | E5:1.5 D5:.5 R | F5 E5:.5 D5 F5:.5 | C5 A4:.5 A4 A4:.5 | A4 A4:.5 A4 A4:.5 | A4 A4:.5 A4 A4:.5 | A4 A4:.5 A4 A4:.5 | F5:3 | R:3 | G5 F5:.5 D5 F5:.5 | C5 A4:.5 A4 Bb4:.5 | C5 Bb4:.5 A4 G4:.5 | F4:2 F5',
 ch:'C7 | . | . | . | . | . | . | F | A7 | Dm | A7 | Dm | . | Bb | F | C7 | F'},
{id:'hava',t:'Hava Nagila',by:'Jewish dance tune',g:'folk',lv:4,bar:4,bpm:126,nw:1,
 n:'E4 E4:1.5 G#4:.5 F4:.5 E4:.5 | G#4 G#4:1.5 B4:.5 A4:.5 G#4:.5 | A4 A4:1.5 C5:.5 B4:.5 A4:.5 | G#4 F4:.25 G#4:.25 F4:.5 E4:2 | E4 E4:1.5 G#4:.5 F4:.5 E4:.5 | G#4 G#4:1.5 B4:.5 A4:.5 G#4:.5 | A4 A4:1.5 C5:.5 B4:.5 A4:.5 | G#4 F4:.25 G#4:.25 F4:.5 E4:2 | A4:2 A4:2 | A4 A4 A4 A4 | A4:.25 A4:.25 A4:.5 C5:.75 B4:.25 A4:.5 C5:.5 B4:.5 A4:.5 | A4:.25 A4:.25 A4:.5 C5:.75 B4:.25 A4:.5 C5:.5 B4:.5 A4:.5 | B4:.25 B4:.25 B4:.5 D5:.75 C5:.25 B4:.5 D5:.5 C5:.5 B4:.5 | B4:.25 B4:.25 B4:.5 D5:.75 C5:.25 B4:.5 D5:.5 C5:.5 B4:.5 | B4:.25 B4:.25 B4:.5 E5 R:2 | B4:.25 B4:.25 B4:.5 E5 R:2 | E4:.5 E4:.5 C5:.25 B4:.25 A4:.25 G#4:.25 A4:2',
 ch:'E | . | Am | E | E | . | Am | E | Am | . | . | . | E | . | . | . | E7 Am@2'},
{id:'jasmine',t:'Jasmine Flower',by:'Chinese folk song',g:'folk',lv:3,bar:4,bpm:84,nw:1,
 n:'E4 E4:.5 G4:.5 A4:.5 C5:.5 C5:.5 A4:.5 | G4 G4:.5 A4:.5 G4:2 | E4 E4:.5 G4:.5 A4:.5 C5:.5 C5:.5 A4:.5 | G4 G4:.5 A4:.5 G4:2 | G4 G4 G4 E4:.5 G4:.5 | A4 A4 G4:2 | E4 D4:.5 E4:.5 G4 E4:.5 D4:.5 | E4:.5 D4:.5 C4:.5 E4:.5 D4:1.5 E4:.5 | G4 A4:.5 C5:.5 G4:2 | D4 E4:.5 G4:.5 D4:.5 E4:.5 C4:.5 A3:.5 | G3:4 | A3 C4 D4:1.5 E4:.5 | C4:.5 D4:.5 C4:.5 A3:.5 G3:2',
 ch:'C | . | . | . | C | F C@2 | C | Am G@2 | C | G | . | Am G@2 | C G@2'},
{id:'pokarekare',t:'Pokarekare Ana',by:'Maori love song',g:'folk',lv:3,bar:3,bpm:104,gr:'harana',nw:1,
 n:'G3:.5 E4 D4:.5 | C4:1.5 E4:1.5 | R G3:.5 C4 B3:.5 | A3:3 | R A3:.5 D4 C4:.5 | B3:1.5 D4:1.5 | R G3:.5 A3 B3:.5 | C4:3 | R C4:.5 D4 E4:.5 | F4:1.5 F4:1.5 | R A3:.5 C4 F4:.5 | E4:3 | R C4:.5 C4:.5 D4:.5 E4:.5 | D4:1.5 D4:1.5 | R B3:.5 A3 B3:.5 | C4:3',
 ch:'. | C | . | F | Dm | G7 | . | C | C7 | F | . | C | . | G7 | . | C'},
{id:'tarantella',t:'Tarantella',by:'Dance from Naples',g:'folk',lv:4,bar:3,bpm:180,gr:'jig',nw:1,
 n:'A4 A4:.5 | E4 E4:.5 A4 A4:.5 | E4 E4:.5 E4:.5 D#4:.5 E4:.5 | F4 F4:.5 F4:.5 G4:.5 F4:.5 | E4:2.5 E4:.5 | E4 D4:.5 D4:.5 C#4:.5 D4:.5 | D4 C4:.5 C4:.5 D4:.5 C4:.5 | B3:.5 A#3:.5 B3:.5 D4:.5 C4:.5 B3:.5 | A3:1.5 E4:.5 A4:.5 B4:.5 | C5:.5 B4:.5 C5:.5 D5:.5 C5:.5 B4:.5 | C5 A4:.5 A4 C5:.5 | B4 B4:.5 D5:.5 C5:.5 B4:.5 | C5 A4:.5 E4:.5 A4:.5 B4:.5 | C5:.5 B4:.5 C5:.5 D5:.5 C5:.5 B4:.5 | C5 A4:.5 A4:.5 B4:.5 C5:.5 | B4 B4:.5 D5:.5 C5:.5 B4:.5 | A4:3',
 ch:'. | Am | . | Dm | Am | Dm | Am | E7 | Am | Am | . | E7 | Am | . | . | E7 | Am'},
{id:'arirang',t:'Arirang',by:'Korean folk song',g:'folk',lv:3,bar:3,bpm:92,gr:'harana',nw:1,
 n:'D4:1.5 E4:.5 D4:.5 E4:.5 | G4:1.5 A4:.5 G4:.5 A4:.5 | B4 A4:1/3 B4:1/3 A4:1/3 G4:.5 E4:.5 | D4:1.5 E4:.5 D4:.5 E4:.5 | G4:1.5 A4:.5 G4:.5 A4:.5 | B4:.5 A4:.5 G4:.5 E4:.5 D4:.5 E4:.5 | G4:1.5 A4:.5 G4 | G4:2 R | D5 D5 D5 | D5:1/3 E5:1/3 D5:1/3 B4:.5 A4:.5 G4:.5 A4:.5 | B4 A4:1/3 B4:1/3 A4:1/3 G4:.5 E4:.5 | D4:1.5 E4:.5 D4:.5 E4:.5 | G4:1.5 A4:.5 G4:.5 A4:.5 | B4:.5 A4:.5 G4:.5 E4:.5 D4:.5 E4:.5 | G4:1.5 A4:.5 G4 | G4:2 R',
 ch:'G | . | . | D | G | Em | C | G | G | D | G | D | G | Em | C | G'},
// ---- great composers ----
{id:'ode',t:'Ode to Joy',by:'Beethoven',g:'classic',lv:1,bar:4,bpm:96,
 n:'E4 E4 F4 G4 | G4 F4 E4 D4 | C4 C4 D4 E4 | E4:1.5 D4:.5 D4:2 | E4 E4 F4 G4 | G4 F4 E4 D4 | C4 C4 D4 E4 | D4:1.5 C4:.5 C4:2',
 ch:'C | C G@2 | C | C G@2 | C | C G@2 | C | G C@2'},
{id:'largo',t:'New World Largo',by:'Dvorak',g:'classic',lv:1,bar:4,bpm:60,gr:'ballad',
 n:'E4:1.5 G4:.5 G4:2 | E4:1.5 D4:.5 C4:2 | D4 E4 G4:1.5 E4:.5 | D4:4 | E4:1.5 G4:.5 G4:2 | E4:1.5 D4:.5 C4:2 | D4 E4 D4:1.5 C4:.5 | C4:4',
 ch:'C | C | G | G | C | C | G | C'},
{id:'morning',t:'Morning Mood',by:'Grieg',g:'classic',lv:1,bar:6,bpm:120,
 n:'G4 E4 D4 C4 D4 E4 | G4 E4 D4 C4 D4:.5 E4:.5 D4:.5 E4:.5 | G4 E4 G4 A4 E4 A4 | G4 E4 D4 C4:3'},
{id:'brahms',t:'Lullaby',by:'Brahms',g:'classic',lv:3,bar:3,bpm:76,
 n:'E4:.5 E4:.5 | G4:1.5 E4:.5 E4 | G4:2 E4:.5 G4:.5 | C5 B4:1.5 A4:.5 | A4 G4 D4:.5 E4:.5 | F4 D4 D4:.5 E4:.5 | F4:2 D4:.5 F4:.5 | B4:.5 A4:.5 G4 B4 | C5:2 C4:.5 C4:.5 | C5:2 A4:.5 F4:.5 | G4:2 E4:.5 C4:.5 | F4 G4 A4 | G4:2 C4:.5 C4:.5 | C5:2 A4:.5 F4:.5 | G4:2 E4:.5 C4:.5 | F4 E4 D4 | C4:2',
 ch:'. | C | C | C | G7 | G7 | G7 | G7 | C | F | C | G7 | C | F | C | G7 | C'},
{id:'canon',t:'Canon in D',by:'Pachelbel',g:'classic',lv:2,bar:4,bpm:100,note:'played here in C',gr:'ballad',
 n:'E5:2 D5:2 | C5:2 B4:2 | A4:2 G4:2 | A4:2 B4:2 | C5:2 B4:2 | A4:2 G4:2 | F4:2 E4:2 | F4:2 G4:2 | C5:4',
 ch:'C G@2 | Am Em@2 | F C@2 | F G@2 | C G@2 | Am Em@2 | F C@2 | F G@2 | C'},
{id:'donna',t:'La donna e mobile',by:'Verdi',g:'classic',lv:3,bar:3,bpm:120,
 n:'E5 E5 E5 | G5:.75 F5:.25 D5:2 | D5 D5 D5 | F5:.75 E5:.25 C5:2 | E5 D5 C5 | C5:.75 B4:.25 B4:2 | D5 C5 A4 | A4:.75 G4:.25 G4:2 | E5 E5 E5 | G5:.75 F5:.25 D5:2 | D5 D5 D5 | F5:.75 E5:.25 C5:2 | E5 D5 C5 | C5:.75 B4:.25 B4:2 | D5 C5 A4 | A4:.75 G4:.25 G4:2',
 ch:'C | G7 | G7 | C | C | G7 | G7 | C | C | G7 | G7 | C | C | G7 | G7 | C'},
{id:'spring',t:'Spring',by:'Vivaldi',g:'classic',lv:4,bar:4,bpm:132,
 n:'C5 | E5 E5 E5 D5:.5 C5:.5 | G5:3 G5:.5 F5:.5 | E5 E5 E5 D5:.5 C5:.5 | G5:3 G5:.5 F5:.5 | E5 F5:.5 G5:.5 F5 E5 | D5 B4 G4 C5 | G5 F5:.5 E5:.5 F5 G5 | A5 G5:2 C5 | G5 F5:.5 E5:.5 F5 G5 | A5 G5:2 C5 | A5 G5:2 F5 | E5 D5:.5 C5:.5 D5:2 | C5:3'},
{id:'surprise',t:'Surprise Symphony',by:'Haydn',g:'classic',lv:2,bar:4,bpm:92,
 n:'C4 C4 E4 E4 | G4 G4 E4:2 | F4 F4 D4 D4 | B3 B3 G3:2 | C4 C4 E4 E4 | G4 G4 E4:2 | C5 C5 F#4 F#4 | G4:4',
 ch:'C | C | G7 | G7 | C | C | D7 | G'},
{id:'toreador',t:'Toreador Song',by:'Bizet',g:'classic',lv:3,bar:2,bpm:96,
 n:'C5 D5:.75 C5:.25 | A4 A4 | A4:.75 G4:.25 A4:.75 Bb4:.25 | A4:2 | Bb4 G4:.75 C5:.25 | A4:2 | F4 D4:.75 G4:.25 | C4:2 | G4:2 | G4:.5 D5:.5 C5:.5 Bb4:.5 | A4:.5 G4:.5 A4:.5 Bb4:.5 | A4:2 | E4 A4 | A4 G#4:.75 B4:.25 | E5:2'},
{id:'minuet',t:'Minuet in G',by:'Christian Petzold',g:'classic',lv:4,bar:3,bpm:112,
 n:'D5 G4:.5 A4:.5 B4:.5 C5:.5 | D5 G4 G4 | E5 C5:.5 D5:.5 E5:.5 F#5:.5 | G5 G4 G4 | C5 D5:.5 C5:.5 B4:.5 A4:.5 | B4 C5:.5 B4:.5 A4:.5 G4:.5 | F#4 G4:.5 A4:.5 B4:.5 G4:.5 | A4:3 | D5 G4:.5 A4:.5 B4:.5 C5:.5 | D5 G4 G4 | E5 C5:.5 D5:.5 E5:.5 F#5:.5 | G5 G4 G4 | C5 D5:.5 C5:.5 B4:.5 A4:.5 | B4 C5:.5 B4:.5 A4:.5 G4:.5 | A4 B4:.5 A4:.5 G4:.5 F#4:.5 | G4:3',
 ch:'G | G | C | G | Am | G | D7 | D7 | G | G | C | G | Am | G | D7 | G'},
{id:'elise',t:'Fur Elise',by:'Beethoven',g:'classic',lv:4,bar:3,bpm:126,
 n:'E5:.5 D#5:.5 | E5:.5 D#5:.5 E5:.5 B4:.5 D5:.5 C5:.5 | A4:1.5 C4:.5 E4:.5 A4:.5 | B4:1.5 E4:.5 G#4:.5 B4:.5 | C5:1.5 E4:.5 E5:.5 D#5:.5 | E5:.5 D#5:.5 E5:.5 B4:.5 D5:.5 C5:.5 | A4:1.5 C4:.5 E4:.5 A4:.5 | B4:1.5 E4:.5 C5:.5 B4:.5 | A4:2'},
{id:'swan',t:'Swan Lake',by:'Tchaikovsky',g:'classic',lv:3,bar:4,bpm:84,
 n:'E5:2 A4:.5 B4:.5 C5:.5 D5:.5 | E5:1.5 C5:.5 E5:1.5 C5:.5 | E5:1.5 A4:.5 C5:.5 A4:.5 F4:.5 C5:.5 | A4:2.5 D5:.5 C5:.5 B4:.5 | E5:2 A4:.5 B4:.5 C5:.5 D5:.5 | E5:1.5 C5:.5 E5:1.5 C5:.5 | E5:1.5 A4:.5 C5:.5 A4:.5 F4:.5 C5:.5 | A4:4'},
{id:'cancan',t:'Can-can',by:'Offenbach',g:'classic',lv:3,bar:2,bpm:112,
 n:'C4:2 | D4:.5 F4:.5 E4:.5 D4:.5 | G4 G4 | G4:.5 A4:.5 E4:.5 F4:.5 | D4 D4 | D4:.5 F4:.5 E4:.5 D4:.5 | C4:.5 C5:.5 B4:.5 A4:.5 | G4:.5 F4:.5 E4:.5 D4:.5 | C4:2 | D4:.5 F4:.5 E4:.5 D4:.5 | G4 G4 | G4:.5 A4:.5 E4:.5 F4:.5 | D4 D4 | D4:.5 F4:.5 E4:.5 D4:.5 | C4:.5 G4:.5 D4:.5 E4:.5 | C4:2'},
{id:'nacht',t:'Eine kleine Nachtmusik',by:'Mozart',g:'classic',lv:4,bar:4,bpm:112,
 n:'G4 R:.5 D4:.5 G4 R:.5 D4:.5 | G4:.5 D4:.5 G4:.5 B4:.5 D5 R | C5 R:.5 A4:.5 C5 R:.5 A4:.5 | C5:.5 A4:.5 F#4:.5 A4:.5 D4 R | G4 G4:1.5 B4:.5 A4:.5 G4:.5 | G4:.5 F#4:.5 F#4:1.5 A4:.5 C5:.5 F#4:.5 | A4:.5 G4:.5 G4:1.5 B4:.5 A4:.5 G4:.5 | G4:.5 F#4:.5 F#4:1.5 A4:.5 C5:.5 F#4:.5 | G4:4'},
{id:'mountain',t:'In the Hall of the Mountain King',by:'Grieg',g:'classic',lv:5,bar:4,bpm:112,
 n:'A3:.5 B3:.5 C4:.5 D4:.5 E4:.5 C4:.5 E4 | D#4:.5 B3:.5 D#4 D4:.5 Bb3:.5 D4 | A3:.5 B3:.5 C4:.5 D4:.5 E4:.5 C4:.5 E4:.5 A4:.5 | G4:.5 E4:.5 C4:.5 E4:.5 G4:2 | A4:.5 B4:.5 C5:.5 D5:.5 E5:.5 C5:.5 E5 | D#5:.5 B4:.5 D#5 D5:.5 Bb4:.5 D5 | A4:.5 B4:.5 C5:.5 D5:.5 E5:.5 C5:.5 E5:.5 A5:.5 | G5:.5 E5:.5 C5:.5 E5:.5 A5:2'},
{id:'turkish',t:'Turkish March',by:'Mozart',g:'classic',lv:5,bar:4,bpm:126,
 n:'B4:.5 A4:.5 G#4:.5 A4:.5 | C5 R D5:.5 C5:.5 B4:.5 C5:.5 | E5 R F5:.5 E5:.5 D#5:.5 E5:.5 | B5:.5 A5:.5 G#5:.5 A5:.5 B5:.5 A5:.5 G#5:.5 A5:.5 | C6:2 A5 C6 | B5 A5 G5 A5 | B5 A5 G5 A5 | B5 A5 G5 F#5 | E5:2'},
{id:'fifth',t:'Symphony No. 5',by:'Beethoven',g:'classic',lv:3,bar:4,bpm:112,
 n:'R:.5 G4:.5 G4:.5 G4:.5 Eb4:2 | R:.5 F4:.5 F4:.5 F4:.5 D4:2 | R:.5 G4:.5 G4:.5 G4:.5 Eb4:.5 Ab4:.5 Ab4:.5 Ab4:.5 | G4:.5 Eb5:.5 Eb5:.5 Eb5:.5 C5:2'},
{id:'prelude',t:'Prelude in C',by:'Bach',g:'classic',lv:5,bar:4,bpm:72,
 n:'C4:.5 E4:.5 G4:.5 C5:.5 E5:.5 G4:.5 C5:.5 E5:.5 | C4:.5 E4:.5 G4:.5 C5:.5 E5:.5 G4:.5 C5:.5 E5:.5 | C4:.5 D4:.5 A4:.5 D5:.5 F5:.5 A4:.5 D5:.5 F5:.5 | C4:.5 D4:.5 A4:.5 D5:.5 F5:.5 A4:.5 D5:.5 F5:.5 | B3:.5 D4:.5 G4:.5 D5:.5 F5:.5 G4:.5 D5:.5 F5:.5 | B3:.5 D4:.5 G4:.5 D5:.5 F5:.5 G4:.5 D5:.5 F5:.5 | C4:.5 E4:.5 G4:.5 C5:.5 E5:.5 G4:.5 C5:.5 E5:.5 | C4:.5 E4:.5 G4:.5 C5:.5 E5:4'},
{id:'danube',t:'The Blue Danube',by:'Johann Strauss II',g:'classic',lv:2,bar:3,bpm:150,nw:1,
 n:'C4 E4 G4 | G4:2 G4 | G4:2 E4 | E4:2 C4 | C4 E4 G4 | G4:2 G4 | G4:2 F4 | F4:2 B3 | B3 D4 A4 | A4:2 A4 | A4:2 F4 | F4:2 B3 | B3 D4 A4 | A4:2 A4 | A4:2 E4 | E4:2 C4 | C4 E4 G4 | C5:2 C5 | C5:2 G4 | G4:2 C4 | C4 E4 G4 | C5:2 C5 | C5:2 A4 | A4:2 D4 | D4 F4 A4 | A4:3 | R F#4 G4 | E4:3 | R C4 E4 | E4:2 D4 | A4:2 G4 | C4:1.5 C4:.5 C4 | C4:3',
 ch:'C | C | C | C | C | G7 | G7 | G7 | G7 | G7 | G7 | G7 | G7 | C | C | C | C | C | C | C | C | F | F | F | F | G7 | G7 | C | C | F | G7 | C | C'},
{id:'jupiter',t:'Jupiter',by:'Gustav Holst',g:'classic',lv:3,bar:3,bpm:84,gr:'harana',nw:1,
 n:'A3:.5 C4:.5 | D4:1.5 F4:.5 E4:.75 C4:.25 | F4:.5 G4:.5 F4 E4 | D4:.5 E4:.5 D4 C4 | A3:2 A3:.5 C4:.5 | D4:1.5 F4:.5 E4:.75 C4:.25 | F4:.5 G4:.5 A4 A4 | A4:.5 G4:.5 F4 G4 | F4:2 C5:.5 A4:.5 | G4 G4 F4:.5 A4:.5 | G4 C4 C5:.5 A4:.5 | G4 G4 A4:.5 C5:.5 | D5:2 D5:.5 E5:.5 | F5 E5 D5 | C5 F5 A4 | G4:.5 F4:.5 G4 A4 | C5:2 A3:.5 C4:.5 | D4:1.5 F4:.5 E4:.75 C4:.25 | F4:.5 G4:.5 F4 E4 | D4:.5 E4:.5 D4 C4 | A3:2 A3:.5 C4:.5 | D4:1.5 F4:.5 E4:.75 C4:.25 | F4:.5 G4:.5 A4 A4 | A4:.5 G4:.5 F4 G4 | F4:2',
 ch:'F | Dm C@2 | F C@2 | Dm C7@2 | F | Dm C@2 | F | F C7@2 | F | C F@2 | C F@2 | C Am@2 | Bb | Dm | F | C7 F@2 | F | Dm C@2 | F C@2 | Dm C7@2 | F | Dm C@2 | F | F C7@2 | F'},
{id:'seventh',t:'Symphony No. 7',by:'Beethoven',g:'classic',lv:3,bar:2,bpm:76,nw:1,
 n:'E4 E4:.5 E4:.5 | E4 E4 | E4 E4:.5 E4:.5 | E4 E4 | E4 E4:.5 F#4:.5 | G4 G4 | G4 G4:.5 G4:.5 | G4 R | G4 G4:.5 A4:.5 | B4 B4 | F#4 F#4:.5 G#4:.5 | A4 A4 | E4 E4:.5 E4:.5 | E4 E4 | E4 F#4:.5 G#4:.5 | A4 R',
 ch:'Am | E | E | Am | Am | Am7 | G | C | C | B | Bm | A | Am | E Am@1 | E | Am'},
{id:'radetzky',t:'Radetzky March',by:'Johann Strauss I',g:'classic',lv:4,bar:4,bpm:112,gr:'march',nw:1,
 n:'E4:.5 D#4:.5 | E4 E4:.5 D#4:.5 E4 E4:.5 D#4:.5 | E4 D4 C4 E4:.5 D#4:.5 | E4 E4:.5 D#4:.5 E4 E4:.5 D#4:.5 | E4 A4 G4 G4:.5 E4:.5 | F4 A4 G4 G4:.5 D4:.5 | E4 A4 G4 G4:.5 E4:.5 | D4 B4 C4 A4 | B3:2',
 ch:'. | C | C | C | C | F | C | G7 | G7'},
{id:'pomp',t:'Pomp and Circumstance',by:'Edward Elgar, 1901',g:'classic',lv:4,bar:4,bpm:84,nw:1,
 n:'C5 C5 B4:.5 C5:.5 D5 | A4:2 G4:2 | F4 F4 E4:.5 F4:.5 G4 | D5:4 | E4:2 F#4:.5 G4 A4:.5 | D5:2 G4:2 | C5 C5 C5:.5 B4 A4:.5 | G4:4 | C5 C5 B4:.5 C5:.5 D5 | A4:2 G4:2 | F4 F4 E4:.5 F4:.5 G4 | D5:4 | E4:2 F#4:.5 G4 A4:.5 | D5:2 G4:2 | F5 F5 F5:.5 E5 D5:.5 | E5:4 | A4:1.5 A4:.5 B4:.5 C5 D5:.5 | G4:2 C5:2 | C5:2 C5:2 | F5 E5:2 D5 | C5:4',
 ch:'C G7@2 | C | F | Dm | C D7@2 | G | Am7 | G7 | C G7@2 | C | F | Dm | C D7@2 | G | F G7@2.5 | C | F G7@2 | C | C | F G7@1 | C'},
{id:'williamtell',t:'William Tell',by:'Rossini',g:'classic',lv:4,bar:2,bpm:144,gr:'march',nw:1,
 n:'C4:.5 C4:.5 | C4 C4:.5 C4:.5 | C4 C4:.5 C4:.5 | F4 G4 | A4 C4:.5 C4:.5 | C4 C4:.5 C4:.5 | F4 A4:.5 A4:.5 | G4 E4 | C4 C4:.5 C4:.5 | C4 C4:.5 C4:.5 | C4 C4:.5 C4:.5 | F4 G4 | A4 F4:.5 A4:.5 | C5:2 | R:.5 Bb4:.5 A4:.5 G4:.5 | F4 A4 | F4 A4:.5 A4:.5 | A4 A4:.5 A4:.5 | A4 A4:.5 A4:.5 | A4 D5 | A4 D5 | A4 D5 | A4 G4 | F4 E4 | D4 A4:.5 A4:.5 | A4 A4:.5 A4:.5 | A4 A4:.5 A4:.5 | A4 D5 | A4 D5 | A4 D5 | C5 B4 | C5 B4 | C5 C4:.5 C4:.5 | C4 C4:.5 C4:.5 | C4 C4:.5 C4:.5 | F4 G4 | A4 F4:.5 A4:.5 | C5:2 | R:.5 Bb4:.5 A4:.5 G4:.5 | F4 A4 | F4:2',
 ch:'F | F | F | F | F | F | F | C7 | C7 | F | F | F | F | C7 | C7 | F | F | Dm | Dm | Dm | Dm | Dm | A7 | Dm | Dm | Dm | Dm | Dm | Dm | Dm | G7 | C | C | F | F | F | F | C7 | C7 | F | F'},
{id:'habanera',t:'Habanera',by:'Bizet',g:'classic',lv:4,bar:4,bpm:72,gr:'tango',nw:1,
 n:'R:2 D5 C#5 | C5:2/3 C5:2/3 C5:2/3 B4 Bb4 | A4 A4:.5 A4:.5 G#4 G4 | F4:1/3 G4:1/3 F4:1/3 E4:.5 F4:.5 G4 F4 | E4:2 D5 C#5 | C5:2/3 C5:2/3 C5:2/3 B4 Bb4 | A4 A4:.5 A4:.5 G#4 G4 | F4:1/3 G4:1/3 F4:1/3 E4:.5 F4:.5 G4 F4 | E4:2 D5 C#5 | C5:2/3 C5:2/3 C5:2/3 B4 Bb4 | A4 A4:.5 A4:.5 G#4 G4 | F4:1/3 G4:1/3 F4:1/3 E4:.5 F4:.5 G4 F4 | E4:2 F4:.5 E4:.5 C#4 | D4:4',
 ch:'Dm | Dm | A7 | Dm | A7 | Dm | A7 | Dm | A7 | Dm | A7 | Dm | A7 | Dm'},
{id:'mozart40',t:'Symphony No. 40',by:'Mozart',g:'classic',lv:4,bar:4,bpm:112,nw:1,
 n:'F4:.5 E4:.5 | E4 F4:.5 E4:.5 E4 F4:.5 E4:.5 | E4 C5 R C5:.5 B4:.5 | A4 A4:.5 G4:.5 F4 F4:.5 E4:.5 | D4 D4 R E4:.5 D4:.5 | D4 E4:.5 D4:.5 D4 E4:.5 D4:.5 | D4 B4 R B4:.5 A4:.5 | G#4 G#4:.5 F4:.5 E4 E4:.5 D4:.5 | C4 C4 R C5:.5 B4:.5 | B4 D5 G#4 B4 | A4 E4 R C5:.5 B4:.5 | B4 D5 G#4 B4 | A4 C5 B4:.5 A4:.5 G4:.5 F4:.5 | E4:4 | D#4:4 | E4:2 R',
 ch:'Am | Am | Am | Am | Am | Am | E | E | Am | E7 | Am | E7 | Am | F#dim | F7 | E'},
{id:'hungarian',t:'Hungarian Dance No. 5',by:'Brahms',g:'classic',lv:5,bar:2,bpm:104,nw:1,
 n:'D4:1.5 G4:.5 | Bb4:1.5 G4:.5 | F#4:1.5 G4:.25 A4:.25 | G4:2 | Eb4:1.5 F4:.25 G4:.25 | D4:2 | C4:.25 Bb3:.25 Bb3:.25 A3:.25 A3:.75 D4:.25 | G3:2 | D4:1.5 G4:.25 Bb4:.25 | D5:1.5 Bb4:.5 | A4:1.5 Bb4:.25 C5:.25 | Bb4:2 | Eb5:.25 F5:.25 G5:.25 Eb5:.25 D5:.25 Eb5:.25 F5:.25 D5:.25 | C5:.25 D5:.25 Eb5:.25 C5:.25 Bb4:.25 C5:.25 D5:.25 Bb4:.25 | C5:.25 Bb4:.25 Bb4:.25 A4:.25 A4:.75 D5:.25 | G4:1.5 R:.5',
 ch:'Gm | . | Cm | Gm | Cm | Gm | D7 | Gm | . | . | Cm | Gm | Eb Dm@1 | Cm Bb@1 | D7 | Gm'}
];
const STEP={C:0,D:1,E:2,F:3,G:4,A:5,B:6}, SEMI={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
// 'Bb4' -> {m: MIDI key, step: letter position, acc: -1|0|1}
function pitch(s){
  const L=s[0],acc=s[1]==='#'?1:s[1]==='b'?-1:0,o=+s[s.length-1];
  return {m:SEMI[L]+acc+(o+1)*12,step:STEP[L]+o*7,acc};
}
const beats=d=>{if(!d)return 1;const [a,b]=d.split('/');return b?a/b:+a};
// notes with their start beat; shift moves whole octaves (for the bass clef)
const parse=(id,octaves)=>read(byId[id].n,octaves||0);
function read(text,k){
  let beat=0;const out=[],seen={};
  for(const w of text.split(/\s+/)){
    if(w==='|')continue;
    const [a,d]=w.split(':'),dur=beats(d);
    if(a!=='R'){
      const p=pitch(a);
      // show a natural sign when the same line was sharp or flat a moment ago
      const nat=p.acc===0&&seen[p.step]!==undefined&&beat-seen[p.step]<5;
      if(p.acc)seen[p.step]=beat;else delete seen[p.step];
      out.push({m:p.m+12*k,step:p.step+7*k,acc:p.acc,nat,dur,beat});
    }
    beat+=dur;
  }
  out.beats=beat;return out;
}
// chords with their start beat: {beat, root (0 is C), kind}; the first bar may be a short one
function chords(id){
  const s=byId[id],bs=bars(id),out=[];if(!s.ch)return out;
  s.ch.split('|').forEach((b,i)=>{for(const c of b.trim().split(/\s+/)){if(!c||c==='.')continue;const [t,p]=c.split('@'),m=/^([A-G][#b]?)(.*)$/.exec(t);out.push({beat:bs[i].at+(p?+p:0),root:pitch(m[1]+'4').m%12,kind:m[2]})}});
  return out;
}
// where each bar starts and how long it is
function bars(id){let at=0;return byId[id].n.split('|').map(b=>{const len=b.trim().split(/\s+/).reduce((a,w)=>a+beats(w.split(':')[1]),0),r={at,len};at+=len;return r})}
const byId={};for(const s of S)byId[s.id]=s;
// ---- hands
// A left hand made from the chords: the root of each chord, or another note of it where that is easier
// to play. Easy songs get one long note in each bar and stay on five keys, C to G; the others get two.
const TONES={'':[0,7,4],m:[0,7,3],5:[0,7],7:[0,7,4],m7:[0,7,3],maj7:[0,7,4],dim:[0,6,3],6:[0,7,4],aug:[0,4],sus4:[0,7]};
function left(id){
  const s=byId[id];if(s.l)return read(s.l,0);
  const cs=chords(id),bs=bars(id),easy=s.lv<=2,out=[];if(!cs.length)return out;
  const tune=parse(id),end=tune.beats,at=b=>cs.reduce((a,x)=>x.beat<=b+1e-6?x:a,cs[0]);
  // where the left hand plays: at the start of a bar, and in the middle when the chord changes there or the song is harder
  const spots=[];
  for(const b of bs){if(b.len<s.bar-1e-6&&b===bs[0])continue;spots.push(b.at);
    const mid=cs.find(x=>x.beat>b.at+.9&&x.beat<b.at+b.len-.9);
    if(s.bar===4&&(mid?!easy||mid.beat===b.at+2:!easy&&b!==bs[bs.length-1]))spots.push(mid?mid.beat:b.at+2)}
  let last=null;
  spots.forEach((b,i)=>{
    const c=at(b),stop=i+1<spots.length?spots[i+1]:end,over=tune.filter(n=>n.beat<stop-1e-6&&n.beat+n.dur>b+1e-6),same=tune.find(n=>Math.abs(n.beat-b)<1e-6);
    const roof=(over.length?Math.min(...over.map(n=>n.m)):72)-3,final=i===spots.length-1,again=i&&at(spots[i-1]).root===c.root;
    let best=null;
    TONES[c.kind].forEach((t,k)=>{for(const o of [36,48]){
      const m=c.root+t+o;if(m<(easy?48:43)||m>(easy?55:57)||(easy&&[1,3,6,8,10].includes(m%12)))continue;
      // a key that hides inside the sound of the other hand is hard to hear, and so is the same key twice
      const hid=same&&[12,19,24,28,31,36].includes(same.m-m);
      const cost=[0,1,1.6][k]*(final?4:again?.4:1)+(hid&&!final?(easy?1.7:.9):0)+(last===m?1.2:0)+(last===null?0:Math.abs(m-last)*.05)+(m>roof?9:0);
      if(!best||cost<best.cost)best={m,cost};
    }});
    if(!best||best.cost>=9){ // no room under the tune: an octave lower
      const m=c.root+36+(c.root<5?12:0);best={m:m>roof?m-12:m}}
    last=best.m;out.push({...pitch(NAME[best.m%12]+(Math.floor(best.m/12)-1)),nat:false,dur:stop-b,beat:b});
  });
  out.beats=end;return out;
}
const NAME=['C','C#','D','Eb','E','F','F#','G','G#','A','Bb','B'];
// two hands in the order they are played. Notes of one moment share the number mo, and gap says how many
// beats later the next moment comes (0 when another note belongs to the same moment).
function join(r,l){
  const all=r.map(n=>({...n,hand:'r',clef:'treble'})).concat(l.map(n=>({...n,hand:'l',clef:'bass'}))).sort((a,b)=>a.beat-b.beat||a.m-b.m);
  let k=-1,at=-1;for(const n of all){if(n.beat>at+.02){k++;at=n.beat}else n.beat=at;n.mo=k}
  all.sort((a,b)=>a.mo-b.mo||a.m-b.m);
  // two hands can't press the same key: the right one keeps it
  for(let i=all.length-1;i>0;i--)if(all[i].mo===all[i-1].mo&&all[i].m===all[i-1].m)all.splice(all[i].hand==='l'?i:i-1,1);
  let next=null;for(let i=all.length-1;i>=0;i--){const n=all[i],last=i+1===all.length||all[i+1].mo!==n.mo;if(last)next=i+1<all.length?all[i+1].beat-n.beat:n.dur;n.gap=last?next:0}
  all.beats=Math.max(r.beats||0,l.beats||0);return all;
}
const both=id=>join(parse(id),left(id));
// for songs that are not in the list yet: their keys, and how many notes they have
const keys=n=>n.split(/\s+/).filter(w=>w&&w!=='|'&&w[0]!=='R').map(w=>pitch(w.split(':')[0]).m), count=n=>keys(n).length;
// songs the player adds: kept on the device, never part of the list above
function mine(list){for(const k in byId)if(byId[k].me)delete byId[k];for(const s of list)byId[s.id]={...s,g:'me',me:1}}
return {list:S,byId,parse,pitch,chords,bars,mine,keys,count,left,both,join,read:t=>read(t,0)};
});
