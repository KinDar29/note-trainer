// All pictures in the game, drawn as SVG. Everything here is original artwork.
(function(root,make){const m=make();if(typeof module==='object'&&module.exports)module.exports=m;else root.Art=m})
(typeof self!=='undefined'?self:this,function(){
'use strict';
const INK='#1b2a49';
const svg=(w,h,body,extra)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" ${extra||''}>${body}</svg>`;

// ---------------------------------------------------------------- birds
const BIRDS=[
 {id:'maya',name:'Maya',en:'Sparrow',cost:0,body:'#a4572c',head:'#7a3a1c',belly:'#f6e4c6',wing:'#6e3519',beak:'#3d4256'},
 {id:'pipit',name:'Pipit',en:'Sunbird',cost:80,body:'#8fb23a',belly:'#ffe173',wing:'#5f8526',beak:'#3d4256',bill:'thin'},
 {id:'kasay',name:'Kasay-kasay',en:'Kingfisher',cost:150,body:'#1f86c9',belly:'#ffffff',wing:'#15629a',beak:'#2c3147',bill:'long',collar:'#ffffff'},
 {id:'loro',name:'Loro',en:'Parrot',cost:250,body:'#2fae5a',belly:'#8fdf7c',wing:'#1c8344',beak:'#f29f2c',bill:'hook',patch:'#e5383b'},
 {id:'martines',name:'Martines',en:'Crested myna',cost:350,body:'#2f3344',belly:'#474d63',wing:'#1d202d',beak:'#ffc531',crest:'tuft',ring:'#ffc531',bar:'#ffffff'},
 {id:'kilyawan',name:'Kilyawan',en:'Oriole',cost:450,body:'#ffc91f',belly:'#ffe27a',wing:'#2f3344',beak:'#f2705c',mask:'#2f3344'},
 {id:'kalapati',name:'Kalapati',en:'Dove',cost:550,body:'#f3f5fb',belly:'#ffffff',wing:'#c9d3e8',beak:'#ef9a86',edge:'#9aa7c4',collar:'#9fb7dd'},
 {id:'kuwago',name:'Kuwago',en:'Owl',cost:700,body:'#94704c',belly:'#ead2ad',wing:'#6c4e32',beak:'#f2a93b',owl:true},
 {id:'kalaw',name:'Kalaw',en:'Hornbill',cost:900,body:'#31323f',head:'#c8622f',belly:'#4a4c5e',wing:'#1f202a',beak:'#e63b2f',bill:'horn',tail:'#f4efe2'},
 {id:'agila',name:'Agila',en:'Philippine eagle',cost:1200,body:'#7d5736',belly:'#fff4e0',wing:'#5a3c23',beak:'#7f96ab',bill:'hook',crest:'mane',ring:'#bcd3e6'}
];
const birdById={};for(const b of BIRDS)birdById[b.id]=b;
function bird(id,opt){
  const b=birdById[id]||BIRDS[0],o=opt||{};let s='';
  const edge=b.edge?` stroke="${b.edge}" stroke-width="2.5"`:'';
  s+=`<path d="M30 70 L3 58 Q1 68 8 75 Q4 80 11 85 L36 86Z" fill="${b.tail||b.wing}"${edge}/>`;
  s+=`<path d="M52 97v9m-6 0h11M68 97v9m-6 0h11" stroke="#d97a2b" stroke-width="3.5" stroke-linecap="round" fill="none"/>`;
  if(b.crest==='mane')s+=`<path d="M70 30 L54 6 L66 18 L68 0 L77 16 L86 2 L87 19 L99 10 L93 30Z" fill="${b.wing}"/>`;
  if(b.crest==='tuft')s+=`<path d="M88 30 Q92 10 104 12 Q100 18 104 24 Q98 26 98 34Z" fill="${b.wing}"/>`;
  s+=`<path d="M24 68C24 44 46 26 68 26C89 26 103 41 103 60C103 84 83 99 60 99C38 99 24 87 24 68Z" fill="${b.body}"${edge}/>`;
  if(b.head)s+=`<path d="M52 31C57 28 62 26 68 26C89 26 103 41 103 58C92 62 84 56 74 50C64 45 56 42 52 31Z" fill="${b.head}"/>`;
  s+=`<path d="M50 97C44 78 60 62 82 64C95 65 101 70 101 72C97 88 80 99 60 99C56 99 53 98 50 97Z" fill="${b.belly}"/>`;
  if(b.collar)s+=`<path d="M66 60C78 54 92 58 102 66" stroke="${b.collar}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  if(b.mask)s+=`<path d="M64 42C76 34 92 36 102 50C94 56 78 56 64 42Z" fill="${b.mask}"/>`;
  if(b.owl){
    s+=`<path d="M60 34L58 18L72 28ZM98 40L106 24L92 28Z" fill="${b.wing}"/><ellipse cx="74" cy="50" rx="14" ry="15" fill="${b.belly}"/><ellipse cx="96" cy="50" rx="12" ry="14" fill="${b.belly}"/>`;
    s+=`<circle cx="75" cy="50" r="9" fill="#ffd34d"/><circle cx="96" cy="50" r="8" fill="#ffd34d"/><circle cx="77" cy="50" r="5" fill="${INK}"/><circle cx="96" cy="50" r="4.6" fill="${INK}"/><circle cx="79" cy="48" r="1.6" fill="#fff"/><circle cx="98" cy="48" r="1.5" fill="#fff"/>`;
    s+=`<path d="M84 56L91 56L87 65Z" fill="${b.beak}"/>`;
  }else{
    const B=b.beak;
    s+=b.bill==='long'?`<path d="M98 46L134 55L99 62Z" fill="${B}"/>`
      :b.bill==='thin'?`<path d="M99 48Q116 47 124 58Q112 55 100 59Z" fill="${B}"/>`
      :b.bill==='hook'?`<path d="M96 42Q118 40 118 60Q114 70 110 62Q104 62 98 63Z" fill="${B}"/>`
      :b.bill==='horn'?`<path d="M94 42Q90 26 112 24Q122 26 118 34Q138 40 138 66Q124 56 98 62Z" fill="${B}"/><path d="M99 55Q118 50 134 60" stroke="#a82218" stroke-width="2.5" fill="none"/>`
      :`<path d="M99 47L119 55L99 63Z" fill="${B}"/>`;
    if(b.patch)s+=`<path d="M88 34Q98 36 102 48Q96 48 90 44Z" fill="${b.patch}"/>`;
    s+=`<circle cx="84" cy="49" r="8" fill="${b.ring||'#fff'}"/><circle cx="86" cy="49" r="5" fill="${INK}"/><circle cx="88" cy="47" r="1.8" fill="#fff"/>`;
  }
  s+=`<path d="M29 64C40 54 60 56 67 70C62 88 42 92 32 81Z" fill="${b.wing}"/>`;
  if(b.bar)s+=`<path d="M40 74Q52 70 62 74" stroke="${b.bar}" stroke-width="5" stroke-linecap="round" fill="none"/>`;
  else s+=`<path d="M39 70Q50 67 60 73M41 79Q50 77 57 81" stroke="#ffffff" stroke-opacity=".35" stroke-width="3" stroke-linecap="round" fill="none"/>`;
  return svg(140,110,s,`role="img" aria-label="${b.en}"${o.cls?` class="${o.cls}"`:''}`);
}

// ---------------------------------------------------------------- Muning the cat (facing right)
const FUR='#f2994a',FUR2='#d9752b',WHITE='#fff8ee',PINK='#ef8f8f';
function head(x,y,eyes,tilt){
  let s=`<g transform="translate(${x} ${y}) rotate(${tilt||0})">`;
  s+=`<path d="M-27 -12L-29 -40L-7 -25ZM5 -26L26 -41L27 -11Z" fill="${FUR}"/><path d="M-23 -17L-24 -32L-12 -24ZM10 -25L22 -33L22 -17Z" fill="${PINK}"/>`;
  s+=`<ellipse cx="0" cy="0" rx="34" ry="28" fill="${FUR}"/><path d="M-4 -27v11M-14 -25l3 10M7 -26l-3 10" stroke="${FUR2}" stroke-width="4" stroke-linecap="round"/><path d="M-33 -3h10M-32 6h9" stroke="${FUR2}" stroke-width="4" stroke-linecap="round"/>`;
  s+=`<ellipse cx="10" cy="11" rx="18" ry="13" fill="${WHITE}"/><path d="M8 4h9l-4.500 5z" fill="${PINK}"/>`;
  s+=eyes==='closed'?`<path d="M-15 -2q6 6 12 0M14 -2q6 6 12 0" stroke="${INK}" stroke-width="3.200" fill="none" stroke-linecap="round"/><path d="M6 14q6 4 12 0" stroke="${INK}" stroke-width="2.500" fill="none" stroke-linecap="round"/>`
    :eyes==='dizzy'?`<path d="M-15 -8l10 10m0 -10l-10 10M14 -8l10 10m0 -10l-10 10" stroke="${INK}" stroke-width="3.200" stroke-linecap="round"/><ellipse cx="13" cy="16" rx="5" ry="4" fill="${INK}"/>`
    :`<ellipse cx="-8" cy="-3" rx="7" ry="8.500" fill="#fffbe0"/><ellipse cx="19" cy="-3" rx="6.500" ry="8.500" fill="#fffbe0"/><ellipse cx="-5" cy="-3" rx="3.400" ry="6.500" fill="${INK}"/><ellipse cx="21" cy="-3" rx="3.200" ry="6.500" fill="${INK}"/>`+(eyes==='keen'?`<path d="M6 14q7 7 14 0" fill="${INK}"/>`:`<path d="M6 14q6 4 13 0" stroke="${INK}" stroke-width="2.500" fill="none" stroke-linecap="round"/>`);
  s+=`<path d="M24 10l14 -3M24 14l14 3M-6 12l-13 0" stroke="${INK}" stroke-opacity=".5" stroke-width="1.600" stroke-linecap="round"/></g>`;
  return s;
}
const CATS={
  sleep:()=>`<path d="M22 118C10 82 60 66 96 78C124 84 134 104 126 120Z" fill="${FUR}"/><path d="M46 84l5 13M62 78l4 14M78 77l3 13" stroke="${FUR2}" stroke-width="5" stroke-linecap="round"/>${head(118,94,'closed',8)}<path d="M26 116C40 128 84 126 104 118" stroke="${FUR2}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M96 118q8 2 14 -3" stroke="${FUR}" stroke-width="12" fill="none" stroke-linecap="round"/>`,
  sit:()=>`<path d="M44 114C12 114 10 84 26 74q6 -5 2 -12" stroke="${FUR2}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M40 122C34 92 54 62 86 62C116 62 124 94 120 122Z" fill="${FUR}"/><path d="M82 122C78 100 86 82 100 78C114 84 116 106 112 122Z" fill="${WHITE}"/><path d="M50 92l12 2M47 104l13 0" stroke="${FUR2}" stroke-width="5" stroke-linecap="round"/>${head(98,46,'open',0)}<ellipse cx="88" cy="121" rx="13" ry="7" fill="${WHITE}"/><ellipse cx="112" cy="121" rx="12" ry="7" fill="${WHITE}"/>`,
  crouch:()=>`<path d="M26 104C2 94 2 62 20 52q6 -6 0 -14" stroke="${FUR2}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M18 118C14 82 52 70 90 80C118 86 128 100 126 120Z" fill="${FUR}"/><path d="M40 86l4 13M56 80l4 14M72 80l3 13" stroke="${FUR2}" stroke-width="5" stroke-linecap="round"/><ellipse cx="34" cy="119" rx="14" ry="7" fill="${WHITE}"/><ellipse cx="126" cy="119" rx="14" ry="7" fill="${WHITE}"/>${head(116,76,'keen',4)}`,
  pounce:()=>`<path d="M24 96C2 84 6 52 26 46q7 -5 2 -13" stroke="${FUR2}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M14 120C10 84 50 58 92 68C116 74 120 96 104 108C80 118 50 116 36 122Z" fill="${FUR}"/><path d="M42 76l5 13M58 69l4 14M74 68l3 13" stroke="${FUR2}" stroke-width="5" stroke-linecap="round"/><path d="M98 92C116 92 128 84 142 70" stroke="${FUR}" stroke-width="15" fill="none" stroke-linecap="round"/><circle cx="143" cy="69" r="9.500" fill="${WHITE}"/><ellipse cx="28" cy="120" rx="14" ry="7" fill="${WHITE}"/>${head(112,56,'keen',-6)}`,
  dizzy:()=>`<path d="M44 116C14 118 8 100 22 90" stroke="${FUR2}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M40 122C34 92 54 64 86 64C116 64 124 94 120 122Z" fill="${FUR}"/><path d="M82 122C78 100 86 84 100 80C114 86 116 106 112 122Z" fill="${WHITE}"/>${head(96,50,'dizzy',-9)}<ellipse cx="88" cy="121" rx="13" ry="7" fill="${WHITE}"/><ellipse cx="112" cy="121" rx="12" ry="7" fill="${WHITE}"/><path d="M60 10l3 6 6 1 -4 5 1 6 -6 -3 -6 3 1 -6 -4 -5 6 -1zM136 14l2 5 5 1 -4 4 1 5 -4 -2 -5 2 1 -5 -4 -4 6 -1z" fill="#ffc531"/>`
};
const cat=(pose,cls)=>svg(160,130,CATS[pose](),`role="img" aria-label="Muning the cat"${cls?` class="${cls}"`:''}`);

// ---------------------------------------------------------------- small icons (one colour, currentColor)
const I={
  star:'<path d="M20 3l5.200 11 12 1.500 -8.800 8.200 2.300 11.900L20 29.700 9.300 35.600l2.300 -11.900L2.800 15.500l12 -1.500z" fill="currentColor"/>',
  gem:'<path d="M10 6h20l8 10 -18 19L2 16z" fill="#2bb8c9"/><path d="M10 6l4 10h12l4 -10M2 16h36M14 16l6 19 6 -19" stroke="#fff" stroke-opacity=".65" stroke-width="2" fill="none" stroke-linejoin="round"/>',
  heart:'<path d="M20 35C6 25 3 19 3 13.500C3 8 7 5 11.500 5C15.500 5 18.500 7.500 20 10.500C21.500 7.500 24.500 5 28.500 5C33 5 37 8 37 13.500C37 19 34 25 20 35Z" fill="currentColor"/>',
  lock:'<rect x="8" y="17" width="24" height="18" rx="4" fill="currentColor"/><path d="M13 18v-5a7 7 0 0 1 14 0v5" stroke="currentColor" stroke-width="4" fill="none"/>',
  gear:'<path d="M17 3h6l1 5 4 1.700 4.300 -2.800 4.200 4.200 -2.800 4.300L35.400 19H40v3l-5 1.500 -1.700 4 2.800 4.300 -4.200 4.200 -4.300 -2.800 -4 1.700L22 40h-5l-1 -5 -4 -1.700 -4.300 2.800 -4.200 -4.200 2.800 -4.300L4.600 23 0 22v-4l5 -1.500 1.600 -4L3.900 8.200 8 4l4.300 2.800L16 5z" fill="currentColor" transform="translate(2 1) scale(.92)"/><circle cx="20" cy="20" r="6.500" fill="#fff"/>',
  pause:'<rect x="10" y="7" width="7" height="26" rx="2.500" fill="currentColor"/><rect x="23" y="7" width="7" height="26" rx="2.500" fill="currentColor"/>',
  play:'<path d="M12 6l22 14 -22 14z" fill="currentColor"/>',
  ear:'<path d="M12 17a9 9 0 1 1 17 4c-2 4 -6 5 -6 10a5 5 0 0 1 -9 3" stroke="currentColor" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M17 18a4 4 0 1 1 6 3.500c-2 1.500 -3 2.500 -3 4" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round"/>',
  note:'<ellipse cx="13" cy="30" rx="8" ry="6" transform="rotate(-20 13 30)" fill="currentColor"/><path d="M17.500 30V4l15 5v8l-11 -3.500V30z" fill="currentColor"/>',
  house:'<path d="M4 18L20 4l16 14z" fill="currentColor"/><path d="M8 18h24v18H8z" fill="currentColor" fill-opacity=".55"/><circle cx="20" cy="25" r="5.500" fill="currentColor"/>',
  nest:'<path d="M4 22h32c0 9 -7 14 -16 14S4 31 4 22z" fill="currentColor"/><ellipse cx="14" cy="17" rx="5" ry="7" fill="currentColor" fill-opacity=".55"/><ellipse cx="26" cy="17" rx="5" ry="7" fill="currentColor" fill-opacity=".55"/>',
  run:'<path d="M4 12h12M2 20h10M6 28h10" stroke="currentColor" stroke-width="3.500" stroke-linecap="round"/><path d="M18 14l-2 -9 7 5h7l7 -5 -2 9a9.500 9.500 0 1 1 -17 0z" fill="currentColor"/>',
  back:'<path d="M25 6L11 20l14 14" stroke="currentColor" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  check:'<path d="M7 21l9 9L34 10" stroke="currentColor" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
};
const icon=(n,cls)=>svg(40,40,I[n],`class="ic${cls?' '+cls:''}" aria-hidden="true"`);

// ---------------------------------------------------------------- places
// each scene: sky colours, a far layer and a near layer, both 1200 wide and repeating
const hill=(y,a,c,k)=>{let d=`M0 700V${y}`;for(let i=0;i<4;i++)d+=`C${i*300+75} ${y-a*(i%2?.6:1)} ${i*300+(k||190)} ${y-a*(i%2?1:.5)} ${(i+1)*300} ${y}`;return `<path d="${d}V700Z" fill="${c}"/>`};
const palm=(x,y,h,c1,c2)=>`<path d="M${x} ${y}C${x+10} ${y-h*.5} ${x+4} ${y-h*.8} ${x+18} ${y-h}" stroke="${c1}" stroke-width="13" fill="none" stroke-linecap="round"/><g transform="translate(${x+18} ${y-h})" fill="${c2}"><path d="M0 0C-40 -34 -84 -22 -96 10C-60 -8 -30 -4 0 0Z"/><path d="M0 0C40 -34 84 -22 96 10C60 -8 30 -4 0 0Z"/><path d="M0 0C-22 -52 -62 -62 -86 -46C-50 -40 -24 -22 0 0Z"/><path d="M0 0C22 -52 62 -62 86 -46C50 -40 24 -22 0 0Z"/><path d="M0 0C-40 4 -66 30 -66 56C-44 30 -22 14 0 0Z"/><path d="M0 0C40 4 66 30 66 56C44 30 22 14 0 0Z"/></g>`;
const hut=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M14 0v44M46 0v44M86 0v44M118 0v44" stroke="#8a5a2e" stroke-width="8"/><rect x="4" y="-62" width="124" height="66" rx="4" fill="#e8c88a"/><path d="M4 -46h124M4 -28h124M4 -10h124" stroke="#d3ab63" stroke-width="3"/><rect x="50" y="-46" width="32" height="50" fill="#7a4c25"/><rect x="14" y="-46" width="26" height="24" fill="#a9d8ea"/><rect x="92" y="-46" width="26" height="24" fill="#a9d8ea"/><path d="M-22 -58L28 -124H104L154 -58Z" fill="#b5813f"/><path d="M-22 -58L28 -124M10 -58L46 -124M48 -58L62 -124M84 -58L72 -124M122 -58L88 -124" stroke="#99692f" stroke-width="4"/><path d="M50 4L38 44M82 4L94 44M46 16h40M42 30h48" stroke="#8a5a2e" stroke-width="5"/></g>`;
const house=(x,y,w,h,c,r,lit)=>`<g transform="translate(${x} ${y})"><rect x="0" y="${-h}" width="${w}" height="${h}" fill="${c}"/><path d="M${-10} ${-h}L${w*.2} ${-h-42}H${w*.8}L${w+10} ${-h}Z" fill="${r}"/><rect x="${w*.14}" y="${-h+20}" width="${w*.26}" height="30" rx="3" fill="${lit||'#d8f0fa'}"/><rect x="${w*.6}" y="${-h+20}" width="${w*.26}" height="30" rx="3" fill="${lit||'#d8f0fa'}"/><rect x="${w*.4}" y="-46" width="${w*.22}" height="46" rx="3" fill="${lit?'#3b2a55':'#7a4c25'}"/></g>`;
const church=(x,y,c,d)=>`<g transform="translate(${x} ${y})" fill="${c}"><rect x="0" y="-150" width="170" height="150"/><path d="M-8 -150L85 -218L178 -150Z"/><rect x="176" y="-230" width="66" height="230"/><path d="M170 -230L209 -276L248 -230Z"/><g fill="${d}"><path d="M66 0v-58a19 19 0 0 1 38 0V0Z"/><circle cx="85" cy="-110" r="17"/><path d="M196 -170v-26a13 13 0 0 1 26 0v26Z"/></g><path d="M209 -276v-28M198 -294h22" stroke="${c}" stroke-width="6"/></g>`;
const star5=(cx,cy,r,c)=>{let p='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;p+=(i?'L':'M')+(cx+q*Math.cos(a)).toFixed(1)+' '+(cy+q*Math.sin(a)).toFixed(1)}return `<path d="${p}Z" fill="${c}"/>`};
const parol=(x,y,r,a,b)=>`<g><path d="M${x} ${y-r}V${y-r-34}" stroke="#ffe9b8" stroke-width="3"/><circle cx="${x}" cy="${y}" r="${r*1.25}" fill="${a}" fill-opacity=".22"/>${star5(x,y,r,a)}${star5(x,y,r*.6,b)}<circle cx="${x}" cy="${y}" r="${r*.16}" fill="#fff6d6"/><path d="M${x-r*.58} ${y+r*.84}l-6 26M${x-r*.58} ${y+r*.84}l4 28M${x+r*.58} ${y+r*.84}l6 26M${x+r*.58} ${y+r*.84}l-4 28" stroke="${b}" stroke-width="3" stroke-linecap="round"/></g>`;
const flags=(y,sag,off)=>{const C=['#e5383b','#ffc531','#2fae5a','#2f6fe0','#f3722c','#d94fa0'];let s='';for(let k=0;k<3;k++){s+=`<path d="M${k*400} ${y}Q${k*400+200} ${y+sag*2} ${k*400+400} ${y}" stroke="#6b7a99" stroke-width="3" fill="none"/>`;for(let i=0;i<9;i++){const t=(i+.5)/9,x=k*400+400*t,yy=y+4*sag*t*(1-t);s+=`<path d="M${x-17} ${yy}h34l-17 38z" fill="${C[(i+k*2+off)%6]}"/>`}}return s};
const turbine=(x,y,h,rot)=>`<g transform="translate(${x} ${y})"><path d="M-5 0L-2.500 ${-h}h5L5 0Z" fill="#fdfefe"/><g transform="translate(0 ${-h}) rotate(${rot})" fill="#fdfefe"><path d="M-3 0L-6 ${-h*.18} 0 ${-h*.56} 5 0Z"/><path d="M-3 0L-6 ${-h*.18} 0 ${-h*.56} 5 0Z" transform="rotate(120)"/><path d="M-3 0L-6 ${-h*.18} 0 ${-h*.56} 5 0Z" transform="rotate(240)"/><circle r="6"/></g></g>`;
const cloud=(x,y,k,c,o)=>`<path transform="translate(${x} ${y}) scale(${k})" d="M20 60C-10 60 -10 24 22 24C28 -4 74 -8 86 18C116 6 140 34 122 56C120 60 116 60 110 60Z" fill="${c||'#fff'}" fill-opacity="${o||.9}"/>`;
const tree=(x,y,k,c)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-7 0h14l-3 -50h-8z" fill="#7a5230"/><circle cx="0" cy="-78" r="42" fill="${c}"/><circle cx="-30" cy="-58" r="28" fill="${c}"/><circle cx="30" cy="-58" r="28" fill="${c}"/></g>`;
const SCENES={
  rice:{sky:['#7fcdf2','#e4f6dc'],accent:'#3a9d4e',
    far:`<circle cx="960" cy="120" r="58" fill="#fff4b8"/>${cloud(150,70,1.300)}${cloud(620,130,.9)}<path d="M0 470L160 330 300 430 470 280 640 430 790 340 960 450 1080 370 1200 470V700H0Z" fill="#9ed3bd"/>`,
    near:`${hill(500,60,'#a9d65f')}<path d="M0 540C200 510 420 560 640 530S1040 564 1200 540V700H0Z" fill="#8cc74b"/><path d="M0 585C240 560 460 606 700 578S1060 600 1200 585V700H0Z" fill="#6fb33c"/><path d="M0 636C260 612 520 654 760 628S1080 647 1200 636V700H0Z" fill="#569a31"/><path d="M0 560C200 530 420 580 640 550S1040 584 1200 560M0 610C240 586 460 630 700 602S1060 624 1200 610" stroke="#d9f0a0" stroke-width="3" fill="none"/>${hut(790,528)}${palm(720,540,170,'#8a5a2e','#3f8f3a')}${palm(330,570,130,'#8a5a2e','#4a9c40')}`},
  village:{sky:['#8fd6ff','#fff0cf'],accent:'#e8652b',
    far:`${cloud(90,90,1.100)}${cloud(760,60,1.400)}${church(470,560,'#cfe0ec','#b2c9da')}${hill(560,40,'#bfe0b2')}`,
    near:`${tree(74,622,1.150,'#6bb15a')}${house(136,622,146,96,'#ffb199','#d0523a')}${house(300,622,130,120,'#ffe08a','#c77a2c')}${tree(478,622,1.050,'#5aa552')}${house(530,622,170,92,'#a8dcf0','#3b7fb5')}${house(730,622,130,126,'#c9ecae','#5c9a43')}${tree(900,622,1.300,'#6bb15a')}${house(960,622,160,100,'#f7c6dd','#b34f86')}<rect y="620" width="1200" height="80" fill="#d9c7a3"/><path d="M0 660h1200" stroke="#fff" stroke-width="6" stroke-dasharray="46 34" stroke-opacity=".7"/>`},
  beach:{sky:['#79dbf0','#fff3cf'],accent:'#1691b8',
    far:`<circle cx="230" cy="130" r="62" fill="#fff2a8"/>${cloud(560,80,1.200)}${cloud(980,130,.9)}<path d="M700 440L860 340 980 410 1090 360 1200 440Z" fill="#8fd0c4"/><rect y="436" width="1200" height="264" fill="#37b3d6"/><path d="M0 470h1200M0 505h1200M0 545h1200" stroke="#8be0f0" stroke-width="5" stroke-dasharray="70 50"/>`,
    near:`<g transform="translate(330 520)"><path d="M0 0C40 34 170 34 214 0Z" fill="#e5383b"/><path d="M0 0h214" stroke="#fff" stroke-width="6"/><path d="M100 0V-150" stroke="#7a4c25" stroke-width="6"/><path d="M106 -146L190 -22H106Z" fill="#ffc531"/><path d="M96 -130L30 -22H96Z" fill="#fff"/><path d="M-30 34h274M30 8L10 34M184 8L204 34" stroke="#7a4c25" stroke-width="6" stroke-linecap="round"/></g><path d="M0 610C220 574 420 640 640 604S1040 636 1200 610V700H0Z" fill="#f8dfa0"/><path d="M0 610C220 574 420 640 640 604S1040 636 1200 610" stroke="#fff" stroke-width="9" fill="none" stroke-opacity=".9"/>${palm(1010,640,250,'#9a6a38','#2f9a52')}${palm(1078,652,186,'#9a6a38','#3aa85c')}${star5(690,652,16,'#f3722c')}${star5(170,660,13,'#d94fa0')}`},
  xmas:{sky:['#1a2658','#e98d74'],accent:'#c22f3a',dark:true,
    far:`<g fill="#fff6d6"><circle cx="90" cy="70" r="3"/><circle cx="260" cy="130" r="2.500"/><circle cx="430" cy="50" r="3"/><circle cx="610" cy="110" r="2.500"/><circle cx="800" cy="60" r="3"/><circle cx="1010" cy="120" r="3"/><circle cx="1130" cy="50" r="2.500"/></g>${hill(560,70,'#4a3d78')}${church(520,600,'#3a2f63','#ffd98a')}`,
    near:`${house(40,622,150,96,'#7a4a8c','#4a2c63','#ffd98a')}${house(220,622,130,124,'#5d5aa8','#35336f','#ffd98a')}${house(380,622,160,92,'#a8506b','#6b2c45','#ffd98a')}${house(780,622,150,112,'#4f7a9c','#2d4c69','#ffd98a')}${house(960,622,170,94,'#8c5a4a','#5a3428','#ffd98a')}<rect y="620" width="1200" height="80" fill="#2b2350"/>`,
    top:`<path d="M0 26Q200 76 400 26T800 26T1200 26" stroke="#ffe9b8" stroke-width="3" fill="none"/>${parol(120,112,40,'#ffc531','#e5383b')}${parol(330,104,32,'#ff7a6b','#fff1b8')}${parol(560,96,38,'#6fd6e8','#ffc531')}${parol(770,108,33,'#ffc531','#2fae5a')}${parol(985,98,40,'#ff8fc0','#fff1b8')}${parol(1150,100,28,'#8fe08a','#e5383b')}`},
  fiesta:{sky:['#4fc6ee','#e6fbff'],accent:'#d94fa0',
    far:`${cloud(420,190,1.100)}${cloud(930,170,1.300)}${church(150,600,'#ffe3b0','#e0a860')}${hill(590,40,'#9ed6a4')}`,
    near:`${tree(470,632,1.200,'#4fae5c')}${tree(1116,632,1.300,'#58b466')}<g transform="translate(600 640)"><rect x="0" y="-96" width="300" height="72" rx="14" fill="#e5383b"/><rect x="18" y="-120" width="220" height="30" rx="8" fill="#ffc531"/><g fill="#d8f4ff"><rect x="24" y="-86" width="44" height="28" rx="4"/><rect x="76" y="-86" width="44" height="28" rx="4"/><rect x="128" y="-86" width="44" height="28" rx="4"/><rect x="180" y="-86" width="44" height="28" rx="4"/></g><path d="M238 -92h40l22 40v28h-62z" fill="#c22f3a"/><path d="M246 -84h28l16 28h-44z" fill="#d8f4ff"/><path d="M8 -46h222" stroke="#ffc531" stroke-width="7"/><path d="M8 -36h222" stroke="#fff" stroke-width="4"/><circle cx="66" cy="-22" r="24" fill="#1b2a49"/><circle cx="66" cy="-22" r="10" fill="#dfe6f2"/><circle cx="248" cy="-22" r="24" fill="#1b2a49"/><circle cx="248" cy="-22" r="10" fill="#dfe6f2"/></g><rect y="640" width="1200" height="60" fill="#e9c78c"/>`,
    top:`${flags(18,34,0)}${flags(-16,40,3)}`},
  owls:{sky:['#0d1737','#3b5a93'],accent:'#3d5fc4',dark:true,
    far:`<circle cx="940" cy="130" r="64" fill="#fff3c4"/><circle cx="918" cy="116" r="11" fill="#efdf9f"/><circle cx="960" cy="150" r="8" fill="#efdf9f"/><g fill="#fff"><circle cx="70" cy="80" r="3"/><circle cx="210" cy="180" r="2.500"/><circle cx="330" cy="60" r="3"/><circle cx="480" cy="150" r="2.500"/><circle cx="640" cy="70" r="3"/><circle cx="780" cy="190" r="2.500"/><circle cx="1100" cy="70" r="3"/></g>${hill(540,90,'#243b6e')}`,
    near:`${hill(610,46,'#17284f')}<g fill="#101d3d"><path d="M90 700V420c0 -60 -50 -70 -80 -90 50 8 74 20 86 44 6 -50 -8 -84 -30 -112 40 26 56 66 54 118 22 -30 54 -44 92 -46 -46 18 -82 46 -82 104V700Z"/><path d="M1090 700V450c0 -54 44 -64 74 -82 -46 6 -68 18 -80 40 -6 -46 8 -76 26 -100 -36 24 -50 60 -48 106 -20 -26 -48 -38 -82 -42 42 16 74 42 74 94V700Z"/></g><g fill="#ffe88a"><circle cx="420" cy="560" r="5"/><circle cx="560" cy="600" r="4"/><circle cx="700" cy="548" r="5"/><circle cx="850" cy="592" r="4"/></g>`},
  windy:{sky:['#9fd4e6','#eef6ea'],accent:'#2c8c8a',
    far:`${cloud(60,70,1.500)}${cloud(480,120,1.200)}${cloud(860,60,1.600)}<rect y="500" width="1200" height="200" fill="#5cb8cf"/><path d="M0 530h1200M0 556h1200" stroke="#a9e1ee" stroke-width="5" stroke-dasharray="80 60"/>`,
    near:`<path d="M0 600C120 570 300 545 480 550S860 560 980 585S1120 620 1200 600V700H0Z" fill="#f0dfae"/><path d="M0 640C140 612 320 602 520 606S880 620 1000 634S1130 654 1200 640V700H0Z" fill="#a4cf7a"/>${turbine(130,586,230,12)}${turbine(330,566,260,48)}${turbine(540,560,280,80)}${turbine(760,566,300,24)}${turbine(985,594,328,64)}`},
  hall:{sky:['#4a1220','#8c2a37'],accent:'#b3303d',dark:true,
    far:`<path d="M0 0h1200v520H0z" fill="#6b1b29"/>${[...Array(12)].map((_,i)=>`<path d="M${i*100} 0h50v560h-50z" fill="#7d2231"/>`).join('')}<path d="M260 0L60 620h400zM940 0L740 620h400z" fill="#ffe9a8" fill-opacity=".13"/>`,
    near:`<path d="M0 0h170c-10 180 -50 330 -170 420zM1200 0h-170c10 180 50 330 170 420z" fill="#a83240"/><path d="M0 0h1200v64c-60 34 -110 34 -150 0 -40 34 -110 34 -150 0 -40 34 -110 34 -150 0 -40 34 -110 34 -150 0 -40 34 -110 34 -150 0 -40 34 -110 34 -150 0 -40 34 -110 34 -150 0C110 98 60 98 0 64z" fill="#c23c4b"/><path d="M0 64C60 98 110 98 150 64c40 34 110 34 150 0 40 34 110 34 150 0 40 34 110 34 150 0 40 34 110 34 150 0 40 34 110 34 150 0 40 34 110 34 150 0 40 34 90 34 150 0" stroke="#ffc531" stroke-width="7" fill="none"/><path d="M0 590h1200v110H0z" fill="#c98f52"/><path d="M0 620h1200M0 656h1200" stroke="#a8733c" stroke-width="4"/>${[...Array(8)].map((_,i)=>`<path d="M${60+i*150} 596a26 26 0 0 1 52 0z" fill="#ffc531"/>`).join('')}`}
};
function scene(id,part){
  const s=SCENES[id]||SCENES.rice;
  const sky=`<defs><linearGradient id="g${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s.sky[0]}"/><stop offset="1" stop-color="${s.sky[1]}"/></linearGradient></defs><rect width="1200" height="700" fill="url(#g${id})"/>`;
  const p={sky,far:s.far,near:s.near,top:s.top||''};
  return svg(1200,700,part?p[part]:sky+s.far+s.near+(s.top||''),`width="1200" height="700" preserveAspectRatio="xMidYMax slice"`);
}
const uri=s=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);
return {INK,BIRDS,birdById,bird,cat,icon,scene,SCENES,uri,svg,star5};
});
