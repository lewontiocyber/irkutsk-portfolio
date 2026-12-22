import fs from 'node:fs'
process.chdir(new URL('.',import.meta.url).pathname.replace(/^\/(.:\/)/,'$1').replaceAll('%20',' '))
const read=n=>fs.readFileSync(n,'utf8')
let seed=1124
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
let art='<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#13213c"/><stop offset=".32" stop-color="#785075"/><stop offset=".60" stop-color="#ff9963"/><stop offset=".74" stop-color="#ffcd84"/><stop offset="1" stop-color="#19485a"/></linearGradient><linearGradient id="shade"><stop stop-color="#091322"/><stop offset=".32" stop-color="#0a1525" stop-opacity=".85"/><stop offset=".7" stop-color="#142642" stop-opacity="0"/></linearGradient><radialGradient id="halo"><stop stop-color="#ffbb55"/><stop offset="1" stop-color="#ff932b" stop-opacity="0"/></radialGradient></defs><rect width="1600" height="900" fill="url(#sky)"/>'
const circle=(x,y,r,c)=>art+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
const path=(d,c)=>art+='<path d="'+d+'" fill="'+c+'"/>'
for(let j=0;j<210;j++)circle(500+rand()*1100,rand()*300,rand()*1.7,'#fffada')
circle(1144,396,395,'url(#halo)');circle(1144,396,149,'#fff0ad')
for(let i=0;i<34;i++){
 let x=rand()*1650,y=247+rand()*220
 path('M'+x+' '+y+'l110 -4 23 -4 88 8 -50 4z','#ffd9a34d')
}
for(let j=0;j<5;j++){
 const y=476+j*70
 let d='M0 900'
 for(let x=0;x<1630;x+=16){
 const a=y+Math.sin(x*.012+j)*44+Math.sin(x*.004-j)*66+rand()*16
 d+='L'+x+' '+a
 }
 path(d+'V900Z',['#b55b59','#85415d','#513757','#243250','#14283e'][j])
}
function pine(x,y,h,c){
 art+='<g transform="translate('+x+' '+y+') scale('+h/100+')">'
 path('M-2 0V-87H2V0ZM0 -100L-12 -70L-7 -72L-19 -48L-10 -52L-25 -26L-14 -30L-30 -8L0 -19L30 -8L14 -30L25 -26L10 -52L19 -48L7 -72L12 -70Z',c)
 art+='</g>'
}
for(let i=0;i<170;i++){
 let x=rand()*1600;pine(x,740+60*Math.sin(x/147),45+rand()*134,'#14283e')
}
for(let i=0;i<18;i++)pine(1420+rand()*250,785,210+rand()*469,'#0b192c')
path('M0 780L500 632L680 720L893 777L960 688L1050 655L1302 647L1280 710L1190 750L1240 795L1540 705L1600 718V900H0Z','#081625')
path('M960 688L1050 655L1302 647L1260 662L1080 674Z','#d87941')
path('M1280 665L1270 701L1170 750L1190 700Z','#482336')
art+='<g transform="translate(1130 650) scale(2.1)">'
path('M-23 0L-17 -11L-11 -46L3 -45L0 -26L-11 0ZM20 0L18 -7L12 -41L-2 -41L3 -17L9 0Z','#0a1525')
path('M-29 -22L-18 -69L-12 -78L16 -76L23 -58L13 -46L23 -19L-5 -25Z','#101927')
path('M-14 -78L-19 -90L-10 -108L8 -108L17 -94L12 -74Z','#14182a')
path('M-20 -83L11 -81L20 -74L-9 -67L-23 -39L-24 -56L-62 -40L-49 -47L-80 -49L-54 -54L-37 -66Z','#ce4031')
path('M-65 -50L-35 -65L-13 -79L13 -80L-10 -73L-35 -58Z','#ff9847')
path('M10 -108L18 -94L14 -78L25 -58L17 -63L9 -82L14 -93Z','#ffbd5b')
path('M17 -70L31 -58L38 -60L38 -55L25 -52L16 -58Z','#142037')
path('M33 -63L35 -7H38L36 -63Z','#21172b')
circle(35,-67,24,'url(#halo)');circle(35,-67,4,'#ffec93')
art+='</g>'
for(let i=0;i<60;i++)circle(850+rand()*570,520+rand()*288,rand()*2.2,'#ffd182')
art+='<rect width="1600" height="900" fill="url(#shade)"/>'
const title='<text x="105" y="431" font-family="Georgia,serif" font-size="142" font-weight="bold" fill="#ffefcd">Изгнанник</text><text x="112" y="286" font-family="Arial,sans-serif" letter-spacing="9" font-size="28" fill="#ffbe67">ORBIZ   /   ВЫЖИВАНИЕ</text><path d="M114 493h258" stroke="#ffa24c" stroke-width="5"/>'
fs.writeFileSync('../../engine/exile.svg',art+title+'</svg>')
const front=read('front.txt').replace('@ART@','data:image/svg+xml;base64,'+Buffer.from(art+'</svg>').toString('base64'))
const code='window.addEventListener("message",function init(e){if(e.source!==parent||!e.ports[0])return;window.removeEventListener("message",init);const port=e.ports[0],{options,data,code:invite}=e.data;\n'+read('party.js')+'\n'+read('game.js')+'\n'+read('world2.js')+'\n'+read('mobs.js')+'\n'+read('story.js')+'\nlobby();document.dispatchEvent(new Event("DOMContentLoaded"));});'
const scene=read('view.txt').replace('</body>',()=>front+'<script>'+code+'</script></body>')
fs.writeFileSync('../../engine/exile-pack.js','window.exileScene='+JSON.stringify(scene).replaceAll('</','<\\/')+';')

