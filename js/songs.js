// Melodies: traditional tunes and works whose composers died long ago (public domain).
// Each token is note:beats (1 beat when omitted), R is a rest, | is a bar line.
(function(root,make){const m=make();if(typeof module==='object'&&module.exports)module.exports=m;else root.Songs=m})
(typeof self!=='undefined'?self:this,function(){
'use strict';
const S=[
// ---- first songs: five fingers, C to G ----
{id:'hotcross',t:'Hot Cross Buns',by:'English street song',g:'first',lv:1,bar:4,bpm:80,
 n:'E4 D4 C4:2 | E4 D4 C4:2 | C4:.5 C4:.5 C4:.5 C4:.5 D4:.5 D4:.5 D4:.5 D4:.5 | E4 D4 C4:2'},
{id:'mary',t:'Mary Had a Little Lamb',by:'American nursery rhyme',g:'first',lv:1,bar:4,bpm:90,
 n:'E4 D4 C4 D4 | E4 E4 E4:2 | D4 D4 D4:2 | E4 G4 G4:2 | E4 D4 C4 D4 | E4 E4 E4 E4 | D4 D4 E4 D4 | C4:4'},
{id:'ode',t:'Ode to Joy',by:'Beethoven',g:'classic',lv:1,bar:4,bpm:96,
 n:'E4 E4 F4 G4 | G4 F4 E4 D4 | C4 C4 D4 E4 | E4:1.5 D4:.5 D4:2 | E4 E4 F4 G4 | G4 F4 E4 D4 | C4 C4 D4 E4 | D4:1.5 C4:.5 C4:2'},
{id:'auralee',t:'Aura Lee',by:'George R. Poulton',g:'folk',lv:1,bar:4,bpm:84,
 n:'C4 F4 E4 F4 | G4 D4 G4:2 | F4 E4 D4 E4 | F4:4 | C4 F4 E4 F4 | G4 D4 G4:2 | F4 E4 D4 E4 | F4:4'},
{id:'lightly',t:'Lightly Row',by:'German folk song',g:'first',lv:1,bar:4,bpm:96,
 n:'G4 E4 E4:2 | F4 D4 D4:2 | C4 D4 E4 F4 | G4 G4 G4:2 | G4 E4 E4:2 | F4 D4 D4:2 | C4 E4 G4 G4 | E4:4 | D4 D4 D4 D4 | D4 E4 F4:2 | E4 E4 E4 E4 | E4 F4 G4:2 | G4 E4 E4:2 | F4 D4 D4:2 | C4 E4 G4 G4 | C4:4'},
{id:'largo',t:'New World Largo',by:'Dvorak',g:'classic',lv:1,bar:4,bpm:60,
 n:'E4:1.5 G4:.5 G4:2 | E4:1.5 D4:.5 C4:2 | D4 E4 G4:1.5 E4:.5 | D4:4 | E4:1.5 G4:.5 G4:2 | E4:1.5 D4:.5 C4:2 | D4 E4 D4:1.5 C4:.5 | C4:4'},
{id:'saints',t:'When the Saints Go Marching In',by:'American spiritual',g:'folk',lv:2,bar:4,bpm:116,
 n:'R C4 E4 F4 | G4:4 | R C4 E4 F4 | G4:4 | R C4 E4 F4 | G4:2 E4:2 | C4:2 E4:2 | D4:4 | R E4 E4 D4 | C4:3 C4 | E4:2 G4:2 | G4 F4:3 | R:2 E4 F4 | G4:2 E4:2 | C4:2 D4:2 | C4:4'},
// ---- up to high C ----
{id:'rain',t:'Rain, Rain, Go Away',by:'Nursery rhyme',g:'first',lv:1,bar:4,bpm:84,
 n:'G4 E4 G4:.5 G4:.5 E4 | G4:.5 G4:.5 E4:.5 A4:.5 G4:.5 G4:.5 E4 | G4 E4 G4:.5 G4:.5 E4 | G4:.5 G4:.5 E4:.5 A4:.5 G4:.5 G4:.5 E4'},
{id:'ducklings',t:'All My Little Ducklings',by:'German folk song',g:'first',lv:1,bar:4,bpm:100,
 n:'C4 D4 E4 F4 | G4:2 G4:2 | A4 A4 A4 A4 | G4:4 | A4 A4 A4 A4 | G4:4 | F4 F4 F4 F4 | E4:2 E4:2 | D4 D4 D4 D4 | C4:4'},
{id:'twinkle',t:'Twinkle, Twinkle, Little Star',by:'French folk tune',g:'first',lv:1,bar:4,bpm:90,
 n:'C4 C4 G4 G4 | A4 A4 G4:2 | F4 F4 E4 E4 | D4 D4 C4:2 | G4 G4 F4 F4 | E4 E4 D4:2 | G4 G4 F4 F4 | E4 E4 D4:2 | C4 C4 G4 G4 | A4 A4 G4:2 | F4 F4 E4 E4 | D4 D4 C4:2'},
{id:'baabaa',t:'Baa, Baa, Black Sheep',by:'English nursery rhyme',g:'first',lv:2,bar:4,bpm:90,
 n:'C4 C4 G4 G4 | A4:.5 B4:.5 C5:.5 A4:.5 G4:2 | F4 F4 E4 E4 | D4 D4 C4:2 | G4 G4:.5 G4:.5 F4 F4 | E4 E4:.5 E4:.5 D4:2 | G4 G4:.5 G4:.5 F4:.5 G4:.5 A4:.5 F4:.5 | E4 D4:.5 D4:.5 C4:2'},
{id:'row',t:'Row, Row, Row Your Boat',by:'American round',g:'first',lv:2,bar:3,bpm:96,
 n:'C4:1.5 C4:1.5 | C4 D4:.5 E4:1.5 | E4 D4:.5 E4 F4:.5 | G4:3 | C5:.5 C5:.5 C5:.5 G4:.5 G4:.5 G4:.5 | E4:.5 E4:.5 E4:.5 C4:.5 C4:.5 C4:.5 | G4 F4:.5 E4 D4:.5 | C4:3'},
{id:'london',t:'London Bridge',by:'English nursery rhyme',g:'first',lv:1,bar:4,bpm:100,
 n:'G4:1.5 A4:.5 G4 F4 | E4 F4 G4:2 | D4 E4 F4:2 | E4 F4 G4:2 | G4:1.5 A4:.5 G4 F4 | E4 F4 G4:2 | D4:2 G4:2 | E4 C4:3'},
{id:'oldman',t:'This Old Man',by:'English nursery rhyme',g:'first',lv:2,bar:4,bpm:100,
 n:'G4 E4 G4:2 | G4 E4 G4:2 | A4 G4 F4 E4 | D4 E4 F4 E4:.5 F4:.5 | G4 C4 C4:.5 C4:.5 C4 | C4:.5 D4:.5 E4:.5 F4:.5 G4:2 | G4 D4 D4 F4 | E4 D4 C4:2'},
{id:'morning',t:'Morning Mood',by:'Grieg',g:'classic',lv:1,bar:6,bpm:120,
 n:'G4 E4 D4 C4 D4 E4 | G4 E4 D4 C4 D4:.5 E4:.5 D4:.5 E4:.5 | G4 E4 G4 A4 E4 A4 | G4 E4 D4 C4:3'},
{id:'brahms',t:'Lullaby',by:'Brahms',g:'classic',lv:3,bar:3,bpm:76,
 n:'E4:.5 E4:.5 | G4:1.5 E4:.5 E4 | G4:2 E4:.5 G4:.5 | C5 B4:1.5 A4:.5 | A4 G4 D4:.5 E4:.5 | F4 D4 D4:.5 E4:.5 | F4:2 D4:.5 F4:.5 | B4:.5 A4:.5 G4 B4 | C5:2 C4:.5 C4:.5 | C5:2 A4:.5 F4:.5 | G4:2 E4:.5 C4:.5 | F4 G4 A4 | G4:2 C4:.5 C4:.5 | C5:2 A4:.5 F4:.5 | G4:2 E4:.5 C4:.5 | F4 E4 D4 | C4:2'},
{id:'amazing',t:'Amazing Grace',by:'American hymn tune',g:'folk',lv:2,bar:3,bpm:84,
 n:'C4 | F4:2 A4:.5 F4:.5 | A4:2 G4 | F4:2 D4 | C4:2 C4 | F4:2 A4:.5 F4:.5 | A4:2 G4 | C5:3 | R:2 A4 | C5:2 A4:.5 F4:.5 | A4:2 G4 | F4:2 D4 | C4:2 C4 | F4:2 A4:.5 F4:.5 | A4:2 G4 | F4:3'},
{id:'auld',t:'Auld Lang Syne',by:'Scottish folk song',g:'folk',lv:2,bar:4,bpm:92,
 n:'C4 | F4:1.5 F4:.5 F4 A4 | G4:1.5 F4:.5 G4 A4 | F4:1.5 F4:.5 A4 C5 | D5:3 D5 | C5:1.5 A4:.5 A4 F4 | G4:1.5 F4:.5 G4 A4 | F4:1.5 D4:.5 D4 C4 | F4:3 D5 | C5:1.5 A4:.5 A4 F4 | G4:1.5 F4:.5 G4 D5 | C5:1.5 A4:.5 A4 C5 | D5:3 D5 | C5:1.5 A4:.5 A4 F4 | G4:1.5 F4:.5 G4 A4 | F4:1.5 D4:.5 D4 C4 | F4:3'},
// ---- low notes and high notes ----
{id:'macdonald',t:'Old MacDonald',by:'American children\'s song',g:'first',lv:2,bar:4,bpm:108,
 n:'C4 C4 C4 G3 | A3 A3 G3:2 | E4 E4 D4 D4 | C4:3 G3 | C4 C4 C4 G3 | A3 A3 G3:2 | E4 E4 D4 D4 | C4:4'},
{id:'frere',t:'Frere Jacques',by:'French round',g:'first',lv:2,bar:4,bpm:100,
 n:'C4 D4 E4 C4 | C4 D4 E4 C4 | E4 F4 G4:2 | E4 F4 G4:2 | G4:.5 A4:.5 G4:.5 F4:.5 E4 C4 | G4:.5 A4:.5 G4:.5 F4:.5 E4 C4 | C4 G3 C4:2 | C4 G3 C4:2'},
{id:'clair',t:'Au Clair de la Lune',by:'French folk song',g:'first',lv:2,bar:4,bpm:96,
 n:'C4 C4 C4 D4 | E4:2 D4:2 | C4 E4 D4 D4 | C4:4 | D4 D4 D4 D4 | A3:2 A3:2 | D4 C4 B3 A3 | G3:4 | C4 C4 C4 D4 | E4:2 D4:2 | C4 E4 D4 D4 | C4:4'},
{id:'spider',t:'Itsy Bitsy Spider',by:'Nursery rhyme',g:'first',lv:2,bar:3,bpm:92,
 n:'G3:.5 | C4 C4:.5 C4 D4:.5 | E4:1.5 E4 E4:.5 | D4 C4:.5 D4 E4:.5 | C4:3 | E4:1.5 E4 F4:.5 | G4:1.5 G4:1.5 | F4 E4:.5 F4 G4:.5 | E4:3 | C4:1.5 C4 D4:.5 | E4:1.5 E4:1.5 | D4 C4:.5 D4 E4:.5 | C4:1.5 G3 G3:.5 | C4 C4:.5 C4 D4:.5 | E4:1.5 E4 E4:.5 | D4 C4:.5 D4 E4:.5 | C4:2.5'},
{id:'yankee',t:'Yankee Doodle',by:'American folk song',g:'folk',lv:2,bar:4,bpm:112,
 n:'C4 C4 D4 E4 | C4 E4 D4 G3 | C4 C4 D4 E4 | C4:2 B3:2 | C4 C4 D4 E4 | F4 E4 D4 C4 | B3 G3 A3 B3 | C4:2 C4:2'},
{id:'gifts',t:'Simple Gifts',by:'Joseph Brackett',g:'folk',lv:3,bar:4,bpm:88,
 n:'C4 C4:.5 D4:.5 E4:.5 C4:.5 E4:.5 F4:.5 | G4 G4:.5 G4:.5 E4 D4:.5 C4:.5 | D4 D4 D4 D4 | D4:.5 E4:.5 D4:.5 B3:.5 G3 G3 | C4:.5 B3:.5 C4:.5 D4:.5 E4 D4:.5 D4:.5 | E4 F4 G4:1.5 G4:.5 | D4 D4:.5 E4:.5 D4 C4:.5 C4:.5 | D4 C4:.5 B3:.5 C4:2'},
{id:'birthday',t:'Happy Birthday',by:'Mildred and Patty Hill',g:'first',lv:2,bar:3,bpm:92,
 n:'G4:.75 G4:.25 | A4 G4 C5 | B4:2 G4:.75 G4:.25 | A4 G4 D5 | C5:2 G4:.75 G4:.25 | G5 E5 C5 | B4 A4 F5:.75 F5:.25 | E5 C5 D5 | C5:2'},
{id:'canon',t:'Canon in D',by:'Pachelbel',g:'classic',lv:2,bar:4,bpm:100,note:'played here in C',
 n:'E5:2 D5:2 | C5:2 B4:2 | A4:2 G4:2 | A4:2 B4:2 | C5:2 B4:2 | A4:2 G4:2 | F4:2 E4:2 | F4:2 G4:2 | C5:4'},
{id:'donna',t:'La donna e mobile',by:'Verdi',g:'classic',lv:3,bar:3,bpm:120,
 n:'E5 E5 E5 | G5:.75 F5:.25 D5:2 | D5 D5 D5 | F5:.75 E5:.25 C5:2 | E5 D5 C5 | C5:.75 B4:.25 B4:2 | D5 C5 A4 | A4:.75 G4:.25 G4:2 | E5 E5 E5 | G5:.75 F5:.25 D5:2 | D5 D5 D5 | F5:.75 E5:.25 C5:2 | E5 D5 C5 | C5:.75 B4:.25 B4:2 | D5 C5 A4 | A4:.75 G4:.25 G4:2'},
{id:'spring',t:'Spring',by:'Vivaldi',g:'classic',lv:4,bar:4,bpm:132,
 n:'C5 | E5 E5 E5 D5:.5 C5:.5 | G5:3 G5:.5 F5:.5 | E5 E5 E5 D5:.5 C5:.5 | G5:3 G5:.5 F5:.5 | E5 F5:.5 G5:.5 F5 E5 | D5 B4 G4 C5 | G5 F5:.5 E5:.5 F5 G5 | A5 G5:2 C5 | G5 F5:.5 E5:.5 F5 G5 | A5 G5:2 C5 | A5 G5:2 F5 | E5 D5:.5 C5:.5 D5:2 | C5:3'},
// ---- Filipino songs ----
{id:'leron',t:'Leron Leron Sinta',by:'Filipino folk song',g:'pinoy',lv:2,bar:2,bpm:84,
 n:'G4:.5 G4:.5 F4:.5 E4:.5 | F4 G4 | G4:.5 A4:.5 G4:.5 E4:.5 | G4 F4 | F4:.5 F4:.5 E4:.5 D4:.5 | E4 F4 | G4:.5 G4:.5 A4:.5 G4:.5 | F4 E4 | G4:.5 G4:.5 F4:.5 E4:.5 | F4 G4 | E4:.5 E4:.5 E4:.5 F4:.5 | G4 A4 | A4:.5 A4:.5 C5:.5 B4:.5 | A4 G4 | G4:.5 F4:.5 A4:.5 G4:.5 | F4 E4'},
{id:'bahaykubo',t:'Bahay Kubo',by:'Filipino folk song',g:'pinoy',lv:2,bar:3,bpm:116,
 n:'G4 | C5:2 D5 | B4:2 G4 | A4:2 B4 | G4:2 E4:.5 F4:.5 | G4 A4 G4 | F4:2 D5 | D5 E5 D5 | C5:2 G4:.5 G4:.5 | C5 D5 C5 | B4:2 G4:.5 G4:.5 | A4 A4:.5 B4:.5 A4 | G4:2 G4 | A4:2 A4 | B4 A4 B4 | C5:3'},
// ---- around the world ----
{id:'sakura',t:'Sakura',by:'Japanese folk song',g:'folk',lv:3,bar:4,bpm:80,
 n:'A4 A4 B4:2 | A4 A4 B4:2 | A4 B4 C5 B4 | A4 B4:.5 A4:.5 F4:2 | E4 C4 E4 F4 | E4 E4:.5 C4:.5 B3:2 | A4 B4 C5 B4 | A4 B4:.5 A4:.5 F4:2 | E4 C4 E4 F4 | E4 E4:.5 C4:.5 B3:2 | A4 A4 B4:2 | A4 A4 B4:2 | R E4 F4:2 | B4:.5 A4:.5 F4 E4:2'},
{id:'scarborough',t:'Scarborough Fair',by:'English folk song',g:'folk',lv:3,bar:3,bpm:112,
 n:'D4:2 D4 | A4:2 A4 | E4:1.5 F4:.5 E4 | D4:3 | R A4 C5 | D5:2 C5 | A4 B4 G4 | A4:3 | R:2 D5 | D5:2 D5 | C5:2 A4 | A4 G4 F4 | E4 C4:2 | D4:2 A4 | G4:2 F4 | E4 D4 C4 | D4:3'},
// ---- Christmas ----
{id:'jingle',t:'Jingle Bells',by:'James Lord Pierpont',g:'xmas',lv:1,bar:4,bpm:116,
 n:'E4 E4 E4:2 | E4 E4 E4:2 | E4 G4 C4:1.5 D4:.5 | E4:4 | F4 F4 F4:1.5 F4:.5 | F4 E4 E4 E4:.5 E4:.5 | E4 D4 D4 E4 | D4:2 G4:2 | E4 E4 E4:2 | E4 E4 E4:2 | E4 G4 C4:1.5 D4:.5 | E4:4 | F4 F4 F4:1.5 F4:.5 | F4 E4 E4 E4:.5 E4:.5 | G4 G4 F4 D4 | C4:4'},
{id:'joy',t:'Joy to the World',by:'Lowell Mason, after Handel',g:'xmas',lv:2,bar:4,bpm:104,
 n:'C5:2 B4:1.5 A4:.5 | G4:3 F4 | E4:2 D4:2 | C4:3 G4 | A4:3 A4 | B4:3 B4 | C5:3 C5 | C5 B4 A4 G4 | G4:1.5 F4:.5 E4 C5 | C5 B4 A4 G4 | G4:1.5 F4:.5 E4 E4 | E4 E4 E4 E4:.5 F4:.5 | G4:3 F4:.5 E4:.5 | D4 D4 D4 D4:.5 E4:.5 | F4:3 E4:.5 D4:.5 | C4 C5:2 A4 | G4:1.5 F4:.5 E4 F4 | E4:2 D4:2 | C4:4'},
{id:'silent',t:'Silent Night',by:'Franz Xaver Gruber',g:'xmas',lv:3,bar:3,bpm:92,
 n:'G4:1.5 A4:.5 G4 | E4:3 | G4:1.5 A4:.5 G4 | E4:3 | D5:2 D5 | B4:3 | C5:2 C5 | G4:3 | A4:2 A4 | C5:1.5 B4:.5 A4 | G4:1.5 A4:.5 G4 | E4:3 | A4:2 A4 | C5:1.5 B4:.5 A4 | G4:1.5 A4:.5 G4 | E4:3 | D5:2 D5 | F5:1.5 D5:.5 B4 | C5:3 | E5:3 | C5 G4 E4 | G4:1.5 F4:.5 D4 | C4:3'},
{id:'noel',t:'The First Noel',by:'English carol',g:'xmas',lv:3,bar:3,bpm:100,
 n:'E4:.5 D4:.5 | C4:1.5 D4:.5 E4:.5 F4:.5 | G4:2 A4:.5 B4:.5 | C5 B4 A4 | G4:2 A4:.5 B4:.5 | C5 B4 A4 | G4 A4 B4 | C5 G4 F4 | E4:2 E4:.5 D4:.5 | C4:1.5 D4:.5 E4:.5 F4:.5 | G4:2 C5:.5 B4:.5 | A4:2 A4 | G4:3 | C5 B4 A4 | G4 A4 B4 | C5 G4 F4 | E4:2'},
{id:'wish',t:'We Wish You a Merry Christmas',by:'English carol',g:'xmas',lv:3,bar:3,bpm:120,
 n:'G4 | C5 C5:.5 D5:.5 C5:.5 B4:.5 | A4 A4 A4 | D5 D5:.5 E5:.5 D5:.5 C5:.5 | B4 G4 G4 | E5 E5:.5 F5:.5 E5:.5 D5:.5 | C5 A4 G4:.5 G4:.5 | A4 D5 B4 | C5:2 G4 | C5 C5 C5 | B4:2 B4 | C5 B4 A4 | G4:2 D5 | E5 D5 C5 | G5 G4 G4:.5 G4:.5 | A4 D5 B4 | C5:2'},
{id:'deck',t:'Deck the Halls',by:'Welsh carol',g:'xmas',lv:3,bar:4,bpm:112,
 n:'G4:1.5 F4:.5 E4 D4 | C4 D4 E4 C4 | D4:.5 E4:.5 F4:.5 D4:.5 E4:1.5 D4:.5 | C4 B3 C4:2 | G4:1.5 F4:.5 E4 D4 | C4 D4 E4 C4 | D4:.5 E4:.5 F4:.5 D4:.5 E4:1.5 D4:.5 | C4 B3 C4:2 | D4:1.5 E4:.5 F4 D4 | E4:1.5 F4:.5 G4 D4 | E4:.5 F4:.5 G4 A4:.5 B4:.5 C5 | B4 A4 G4:2 | G4:1.5 F4:.5 E4 D4 | C4 D4 E4 C4 | A4:.5 A4:.5 A4:.5 A4:.5 G4:1.5 F4:.5 | E4 D4 C4:2'},
{id:'tree',t:'O Christmas Tree',by:'German folk song',g:'xmas',lv:3,bar:3,bpm:92,
 n:'G3:.5 | C4:.75 C4:.25 C4:1.5 D4:.5 | E4:.75 E4:.25 E4:1.5 E4:.5 | D4:.5 E4:.5 F4 B3 | D4 C4:1.5 G4:.5 | G4:.5 E4:.5 A4:1.5 G4:.5 | G4:.5 F4:.5 F4:1.5 F4:.5 | F4:.5 D4:.5 G4:1.5 F4:.5 | F4:.5 E4:.5 E4:1.5 G3:.5 | C4:.75 C4:.25 C4:1.5 D4:.5 | E4:.75 E4:.25 E4:1.5 E4:.5 | D4:.5 E4:.5 F4 B3 | D4 C4:1.5'},
{id:'wenceslas',t:'Good King Wenceslas',by:'Medieval spring song',g:'xmas',lv:3,bar:4,bpm:112,
 n:'C5 C5 C5 D5 | C5 C5 G4:2 | A4 G4 A4 B4 | C5:2 C5:2 | C5 C5 C5 D5 | C5 C5 G4:2 | A4 G4 A4 B4 | C5:2 C5:2 | G5 F5 E5 D5 | E5 D5 C5:2 | A4 G4 A4 B4 | C5:2 C5:2 | G4 G4 A4 B4 | C5 C5 D5:2 | G5 F5 E5 D5 | C5:2 F5:2 | C5:4'},
{id:'godrest',t:'God Rest Ye Merry, Gentlemen',by:'English carol',g:'xmas',lv:4,bar:4,bpm:116,
 n:'A4 | A4 E5 E5 D5 | C5 B4 A4 G4 | A4 B4 C5 D5 | E5:3 A4 | A4 E5 E5 D5 | C5 B4 A4 G4 | A4 B4 C5 D5 | E5:3 E5 | F5 D5 E5 F5 | G5 A5 E5 D5 | C5 A4 B4 C5 | D5:2 C5 D5 | E5:2 F5 E5 | E5 D5 C5 B4 | A4:2 C5:.5 B4:.5 A4 | D5:2 C5 D5 | E5 F5 G5 A5 | E5 D5 C5 B4 | A4:3'},
// ---- sharps, flats and concert pieces ----
{id:'surprise',t:'Surprise Symphony',by:'Haydn',g:'classic',lv:2,bar:4,bpm:92,
 n:'C4 C4 E4 E4 | G4 G4 E4:2 | F4 F4 D4 D4 | B3 B3 G3:2 | C4 C4 E4 E4 | G4 G4 E4:2 | C5 C5 F#4 F#4 | G4:4'},
{id:'toreador',t:'Toreador Song',by:'Bizet',g:'classic',lv:3,bar:2,bpm:96,
 n:'C5 D5:.75 C5:.25 | A4 A4 | A4:.75 G4:.25 A4:.75 Bb4:.25 | A4:2 | Bb4 G4:.75 C5:.25 | A4:2 | F4 D4:.75 G4:.25 | C4:2 | G4:2 | G4:.5 D5:.5 C5:.5 Bb4:.5 | A4:.5 G4:.5 A4:.5 Bb4:.5 | A4:2 | E4 A4 | A4 G#4:.75 B4:.25 | E5:2'},
{id:'greensleeves',t:'Greensleeves',by:'English folk song',g:'folk',lv:4,bar:3,bpm:76,
 n:'A4:.5 | C5 D5:.5 E5:.75 F5:.25 E5:.5 | D5 B4:.5 G4:.75 A4:.25 B4:.5 | C5 A4:.5 A4:.75 G#4:.25 A4:.5 | B4 G#4:.5 E4 A4:.5 | C5 D5:.5 E5:.75 F5:.25 E5:.5 | D5 B4:.5 G4:.75 A4:.25 B4:.5 | C5:.75 B4:.25 A4:.5 G#4:.75 F#4:.25 G#4:.5 | A4:3 | G5:1.5 G5:.75 F#5:.25 E5:.5 | D5 B4:.5 G4:.75 A4:.25 B4:.5 | C5 A4:.5 A4:.75 G#4:.25 A4:.5 | B4 G#4:.5 E4:1.5 | G5:1.5 G5:.75 F#5:.25 E5:.5 | D5 B4:.5 G4:.75 A4:.25 B4:.5 | C5:.75 B4:.25 A4:.5 G#4:.75 F#4:.25 G#4:.5 | A4:2.5'},
{id:'minuet',t:'Minuet in G',by:'Christian Petzold',g:'classic',lv:4,bar:3,bpm:112,
 n:'D5 G4:.5 A4:.5 B4:.5 C5:.5 | D5 G4 G4 | E5 C5:.5 D5:.5 E5:.5 F#5:.5 | G5 G4 G4 | C5 D5:.5 C5:.5 B4:.5 A4:.5 | B4 C5:.5 B4:.5 A4:.5 G4:.5 | F#4 G4:.5 A4:.5 B4:.5 G4:.5 | A4:3 | D5 G4:.5 A4:.5 B4:.5 C5:.5 | D5 G4 G4 | E5 C5:.5 D5:.5 E5:.5 F#5:.5 | G5 G4 G4 | C5 D5:.5 C5:.5 B4:.5 A4:.5 | B4 C5:.5 B4:.5 A4:.5 G4:.5 | A4 B4:.5 A4:.5 G4:.5 F#4:.5 | G4:3'},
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
{id:'entertainer',t:'The Entertainer',by:'Scott Joplin',g:'classic',lv:5,bar:4,bpm:112,free:true,
 n:'D4:.5 D#4:.5 E4:.5 C5 E4:.5 C5 E4:.5 C5:3 C5:.5 D5:.5 D#5:.5 E5:.5 C5:.5 D5:.5 E5 B4:.5 D5 C5:3 D4:.5 D#4:.5 E4:.5 C5 E4:.5 C5 E4:.5 C5:3 R:.5 A4:.5 G4:.5 F#4:.5 A4:.5 C5:.5 E5 D5:.5 C5:.5 A4:.5 D5:3'},
{id:'fifth',t:'Symphony No. 5',by:'Beethoven',g:'classic',lv:3,bar:4,bpm:112,
 n:'R:.5 G4:.5 G4:.5 G4:.5 Eb4:2 | R:.5 F4:.5 F4:.5 F4:.5 D4:2 | R:.5 G4:.5 G4:.5 G4:.5 Eb4:.5 Ab4:.5 Ab4:.5 Ab4:.5 | G4:.5 Eb5:.5 Eb5:.5 Eb5:.5 C5:2'},
{id:'prelude',t:'Prelude in C',by:'Bach',g:'classic',lv:5,bar:4,bpm:72,
 n:'C4:.5 E4:.5 G4:.5 C5:.5 E5:.5 G4:.5 C5:.5 E5:.5 | C4:.5 E4:.5 G4:.5 C5:.5 E5:.5 G4:.5 C5:.5 E5:.5 | C4:.5 D4:.5 A4:.5 D5:.5 F5:.5 A4:.5 D5:.5 F5:.5 | C4:.5 D4:.5 A4:.5 D5:.5 F5:.5 A4:.5 D5:.5 F5:.5 | B3:.5 D4:.5 G4:.5 D5:.5 F5:.5 G4:.5 D5:.5 F5:.5 | B3:.5 D4:.5 G4:.5 D5:.5 F5:.5 G4:.5 D5:.5 F5:.5 | C4:.5 E4:.5 G4:.5 C5:.5 E5:.5 G4:.5 C5:.5 E5:.5 | C4:.5 E4:.5 G4:.5 C5:.5 E5:4'}
];
const STEP={C:0,D:1,E:2,F:3,G:4,A:5,B:6}, SEMI={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
// 'Bb4' -> {m: MIDI key, step: letter position, acc: -1|0|1}
function pitch(s){
  const L=s[0],acc=s[1]==='#'?1:s[1]==='b'?-1:0,o=+s[s.length-1];
  return {m:SEMI[L]+acc+(o+1)*12,step:STEP[L]+o*7,acc};
}
// notes with their start beat; shift moves whole octaves (for the bass clef)
function parse(id,octaves){
  const s=byId[id],k=octaves||0;let beat=0;const out=[],seen={};
  for(const w of s.n.split(/\s+/)){
    if(w==='|')continue;
    const [a,d]=w.split(':'),dur=d?+d:1;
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
const byId={};for(const s of S)byId[s.id]=s;
return {list:S,byId,parse,pitch};
});
