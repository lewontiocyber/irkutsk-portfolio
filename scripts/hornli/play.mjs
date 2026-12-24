import {navigatorPanel} from './expedition.mjs'
import {guide} from './guide.mjs'
import {panorama} from './panorama.mjs'
import {ridge} from './ridge.mjs';
import {climber} from './climber.mjs';
let dem;
let grade=0,clip,avatar,sky,sun,stars,pace=0;
import * as T from 'three';
import {route,clamp} from './route.mjs';
const $=id=>document.getElementById(id),canvas=$('scene'),panel=document.querySelector('main');
const watch=navigatorPanel(),help=guide('alpine');help()
let renderer;
try{renderer=new T.WebGLRenderer({canvas,antialias:true})}
catch(err){$('desc').textContent='Не удалось запустить 3D. Включите аппаратное ускорение и обновите страницу.';throw err}
const camera=new T.PerspectiveCamera(73,1,.045,4400);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.24;
function resize(){camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setPixelRatio(Math.min(1.8,devicePixelRatio));renderer.setSize(innerWidth,innerHeight)}
resize();window.onresize=resize;
let world,s,project,playing=false,shake=false,yaw=0,pitch=-.21,keys={},arms,storm,beam,eye=0,phase=0,audio,gain;
let seed=53;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const v=(...p)=>new T.Vector3(...p);
function mesh(parent,geo,color,x,y,z,lit=true){
 let obj=new T.Mesh(geo,lit?new T.MeshStandardMaterial({color,flatShading:true,roughness:.92}):new T.MeshBasicMaterial({color}));
 obj.position.set(x,y,z);parent.add(obj);return obj
}
const box=(p,c,x,y,z,w,h,d,lit)=>mesh(p,new T.BoxGeometry(w,h,d),c,x,y,z,lit);
function points(n,size,col,fill){
 let geo=new T.BufferGeometry(),data=new Float32Array(n*3);
 for(let i=0;i<n;i++)data.set(fill(),i*3);
 geo.setAttribute('position',new T.BufferAttribute(data,3));let o=new T.Points(geo,new T.PointsMaterial({color:col,size,transparent:true,depthWrite:false}));world.add(o);return o
}
function make(g){
 let next=route(g);if(world){world.traverse(m=>{m.material?.map?.dispose();m.material?.normalMap?.dispose()})}
 sun?.shadow.dispose();if(world)world.traverse(m=>{m.geometry?.dispose();m.material?.dispose()});
 camera.clear();seed=53;project=g;s=next;watch.reset(s,g);eye=s.y;help(s.scene.controls);panel.classList.remove('paused');panel.style.backgroundImage='';if(g.cover?.startsWith('data:image/'))panel.style.backgroundImage='linear-gradient(0deg,#020812ae,transparent 74%),url('+JSON.stringify(g.cover)+')';world=new T.Scene();world.add(camera);world.background=new T.Color('#091830');world.fog=new T.FogExp2(0x314667,.00175);
 world.add(new T.HemisphereLight(0xd3e7ff,0x394467,1.25));
 const moonlight=new T.DirectionalLight(0xcbe4ff,2.1);moonlight.position.set(45,34,-23);world.add(moonlight);
 beam=new T.SpotLight(0xffedc8,39,20,.62,.74,1.65);beam.position.set(0,.14,0);beam.target.position.set(0,-.17,-1);camera.add(beam,beam.target);

 sun=moonlight;sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);
 Object.assign(sun.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:.25,far:107});sun.shadow.camera.updateProjectionMatrix();
 sun.shadow.bias=-.00015;sun.shadow.normalBias=.026;sun.shadow.radius=2;world.add(sun.target);
 stars=points(3000,1.14,0xffffff,()=>[rand()*1360-680,rand()*430+65,rand()*1390-695]);stars.material.transparent=true;
 sky=mesh(world,new T.SphereGeometry(3650,48,44),0xffffff,0,0,0,false);
 sky.material=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{day:{value:0},mist:{value:0}},vertexShader:'varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`
 varying vec3 dir;uniform float day,mist;
 void main(){
 vec3 n=normalize(dir);float h=max(n.y,0.);
 vec3 horizon=mix(vec3(.26,.31,.48),vec3(.84,.9,.99),day);
 float dawn=sin(day*3.14159265);
 horizon=mix(horizon,vec3(1.,.62,.45),dawn*.83);
 vec3 c=mix(horizon,mix(vec3(.014,.035,.10),vec3(.075,.29,.62),day),smoothstep(0.,.54,h));
 float r=distance(n,normalize(vec3(.74,day*.28-.16,.64)));
 c+=vec3(1.,.61,.3)*day*(exp(-r*9.)*.72+.84*(1.-smoothstep(.017,.021,r)));
 float cloud=sin(n.x*19.+n.z*8.)*.36+sin(n.z*42.+n.y*82.)*.24+sin(n.x*65.+n.z*35.+n.y*130.)*.15;
 c=mix(c,mix(vec3(.58,.65,.82),vec3(1.,.79,.65),dawn),smoothstep(.03,.62,cloud)*exp(-abs(h-.09)*14.)*.48);
 c+=vec3(1.,.43,.17)*dawn*exp(-r*4.8);
 gl_FragColor=vec4(mix(c,vec3(.43,.51,.63),mist),1.);
 }`});
 panorama(world,sky.material.uniforms)
 clip=ridge(world,s,rand,mesh,box,dem);

 storm=points(1000,.034,0xe4f6ff,()=>[rand()*16-8,rand()*11-5,rand()*16-8]);storm.frustumCulled=false;
 arms=[];
 for(let sign of [-1,1]){
  const arm=new T.Group();camera.add(arm);arms.push(arm);
  for(let j=0;j<5;j++){
   let sleeve=mesh(arm,new T.CapsuleGeometry(.071+j*.003,.043,6,16),j===0?0x18202d:j===1?0xea9d32:0xc74a0b,0,-.045-j*.032,.022+j*.045);
   sleeve.material.flatShading=false;sleeve.rotation.x=-.96
  }
  const cuff=mesh(arm,new T.TorusGeometry(.074,.006,8,36),0x11161f,0,-.059,.063);cuff.rotation.x=.56;
  const glove=mesh(arm,new T.SphereGeometry(1,28,21),0x212835,0,.015,-.05);glove.scale.set(.071,.077,.081);glove.material.flatShading=false;
  for(let j=0;j<4;j++){
   let strip=mesh(arm,new T.CapsuleGeometry(.013,.041,6,10),0x313947,(j-1.5)*.026,.041,-.005);
   strip.rotation.x=-.58;strip.material.flatShading=false
  }
  let thumb=mesh(arm,new T.CapsuleGeometry(.022,.048,6,12),0x181e29,-sign*.058,.023,-.067);thumb.rotation.z=sign*.51;thumb.material.flatShading=false;
 }
 grade=0;yaw=0;pitch=.025;s.sound=effect;avatar=climber(world,arms,mesh,box,s.scene.style)
 const title=s.scene.title
 if(title){
  const suffix=document.createElement('span');suffix.textContent=title.subtitle
  document.querySelector('h1').replaceChildren(title.title,suffix)
 }
 $('chapter').textContent=s.scene.goal.top+' м'
 document.title=g.title;world.updateMatrixWorld(true)
}
function sound(){
 if(audio)return;
 audio=new AudioContext();let b=audio.createBuffer(1,audio.sampleRate*3,audio.sampleRate),d=b.getChannelData(0);
 for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const src=audio.createBufferSource(),filter=audio.createBiquadFilter();filter.frequency.value=590;
 gain=audio.createGain();gain.gain.value=0;src.buffer=b;src.loop=true;src.connect(filter).connect(gain).connect(audio.destination);src.start()
}

function effect(type){
 if(!audio||audio.state!=='running')return;
 const src=audio.createBufferSource(),g=audio.createGain(),f=audio.createBiquadFilter(),t=audio.currentTime;
 let len=type==='hit'?.21:type==='snow'?.29:.14;
 src.buffer=audio.createBuffer(1,Math.floor(audio.sampleRate*len),audio.sampleRate);
 const a=src.buffer.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;
 f.type='bandpass';f.frequency.value=({hit:3150,snow:820,ice:1910,rock:410})[type];f.Q.value=type==='hit'?7:1;
 g.gain.setValueAtTime(type==='hit'?.83:.35,t);g.gain.exponentialRampToValueAtTime(.001,t+len);
 src.connect(f).connect(g).connect(audio.destination);src.start()
}
function pause(){
 playing=false;keys={};document.exitPointerLock?.();panel.hidden=false;panel.classList.add('paused');$('hud').hidden=true;
 $('chapter').textContent=s.done?s.scene.goal.top+' м · Финиш':'ПАУЗА';
 $('desc').textContent=s.done?'Маршрут пройден. Время '+Math.floor(s.time/60)+' мин '+Math.floor(s.time%60)+' с. Срывов: '+s.falls+'.':$('height').textContent+' · '+$('where').textContent.split(' · ').pop()+' · '+Math.floor(s.time/60)+':'+String(Math.floor(s.time%60)).padStart(2,'0');
 $('go').textContent=s.done?'Пройти заново':'Продолжить'
}
$('go').onclick=()=>{
 if(!s)return;if(s.done){make(project);keys={};phase=pace=0};sound();audio.resume();playing=true;panel.hidden=true;$('hud').hidden=false;
 canvas.requestPointerLock?.()?.catch(()=>{})
};
canvas.oncontextmenu=e=>e.preventDefault();
canvas.onmousedown=e=>{if(playing&&[0,2].includes(e.button))s.hit(e.button/2)};

if($('file')) $('file').onchange=async e=>{try{let data=JSON.parse(await e.target.files[0].text());make(data);$('desc').textContent='Маршрут загружен. Начинай подъём.'}catch{$('desc').textContent='Выбери проект Маттерхорна в формате .orbiz'}};
function mapped(c){
 if(c===s?.scene.controls.anchor)return 'KeyE'
 return ['KeyE'].includes(c)?'':c
}
onkeydown=ev=>{
 const e={code:mapped(ev.code),repeat:ev.repeat,preventDefault:()=>ev.preventDefault()}
 if(!playing)return;
 if(e.code===(s.scene.controls.anchor==='KeyN'?'KeyG':'KeyN')){if(!e.repeat&&!ev.ctrlKey&&!ev.metaKey)watch.toggle();return}
 if(e.code==='Escape'||e.code==='KeyP'){pause();return}
 if(e.code==='Space')e.preventDefault();
 if(e.repeat&&['KeyE','KeyF','KeyR'].includes(e.code))return

 if(e.code==='KeyF')s.release()
 if(e.code==='KeyR'){make(project);keys={};phase=pace=0;return}

 if(!e.repeat&&e.code==='KeyK')shake=!shake;

 keys[e.code]=true
};
onkeyup=e=>{keys[mapped(e.code)]=false;if(mapped(e.code)==='KeyE'&&s){s.drill=0;s.latched=false}};
document.addEventListener('pointerlockchange',()=>{if(!document.pointerLockElement&&playing)pause()});onblur=()=>{if(playing)pause()};
canvas.onclick=()=>{if(playing)canvas.requestPointerLock?.()?.catch(()=>{})};
onmousemove=e=>{if(playing&&(document.pointerLockElement||e.buttons===1)){yaw-=e.movementX*.0022;pitch=clamp(pitch-e.movementY*.0022,-1.51,1.42)}};
let raf=0,frames=0;
function frame(now){
 raf=requestAnimationFrame(frame);
 frames++;window.__orbizAlpineFrames=frames;
 let dt=Math.min(.06,(now-last)/1000);last=now;
 if(!s){renderer.setClearColor(0x091830,1);renderer.clear();return}
 if(playing){
  yaw+=((keys.ArrowLeft?1:0)-(keys.ArrowRight?1:0))*dt*1.75;
  pitch=clamp(pitch+((keys.ArrowUp?1:0)-(keys.ArrowDown?1:0))*dt*1.6,-1.51,1.42);

  for(let i=0;i<4;i++)s.step(dt/4,keys,yaw);
  if(s.turn){yaw=Math.PI;pitch=-.23;s.turn=false}
  watch.tick()
  if(s.done)pause()
 }
 const t=s.time,moving=Math.min(1,Math.hypot(s.vx,s.vd)),climb=s.surface.face||s.atFoot,ice=climb||s.surface.ice;
 if(playing){
  phase=phase+dt*(s.surface.snow?4.7:s.surface.ice?6.7:5.7)*moving;
  pace+=dt*moving*(s.surface.snow?1.69:2);if(pace>1){pace=0;effect(s.surface.ice?'ice':s.surface.snow?'snow':'rock')}
 }
 eye+=(s.y-eye)*(1-Math.exp(-dt*13));if(Math.abs(s.y-eye)>.36)eye=s.y;
 const opening=!playing&&s.time===0;
 // Separate feet contact from the torso centre, including the approach to a wall.
 const slope=Math.max(s.surface.slope,s.floor(s.d+.29,s.x).slope)
 s.back=s.edge?0:clamp(slope*.49,0,.53)
 const head=v(s.x,eye+1.55+(shake?.034*Math.sin(phase*2)*moving:0)-.36*Math.sin(s.drop*4.8),-s.d+s.back);
 const look=yaw;
 grade+=((climb?(Math.cos(yaw)<0?-.26:.08):Math.cos(yaw)*clamp(s.surface.slope*.46,0,.58))-grade)*(1-Math.exp(-dt*5));
 camera.rotation.set(clamp(pitch+(grade),-1.48,1.48),look,shake?s.gust*.014*Math.sin(t*4):0,'YXZ');
 camera.position.copy(head);
 const show=false;
 const day=clamp((t+9)/s.scene.light.sunrise,0,1),mist=clamp((s.wind-.29)*1.45,0,1);
 sky.position.copy(camera.position);sky.material.uniforms.day.value=day;sky.material.uniforms.mist.value=mist;
 stars.position.copy(camera.position);stars.material.opacity=(1-day)*(1-mist);
 sun.color.set(0xa6c8ff).lerp(new T.Color(0xffeed9),day).lerp(new T.Color(0xffad73),.52*Math.sin(day*Math.PI));sun.target.position.set(Math.round(s.x),Math.round(s.y),-Math.round(s.d));
 sun.position.copy(sun.target.position).add(v(36,26-day*7,23));sun.intensity=(1.34+day*2.35)*(1-mist*.65);
 beam.intensity=s.scene.light.power*(climb?(.23):1-day*.88);
 avatar(s,show,yaw,phase,moving,ice);
 for(let i=0;i<2;i++){
  const sign=i?1:-1,step=(climb?Math.cos(phase):Math.sin(phase))*sign,swing=s.hand===i?Math.sin(s.strike*6.54):0;
  arms[i].visible=!show&&!s.drill&&!s.picks[i];arms[i].position.set(sign*(climb?.29:.25),climb?-.242+step*.04+swing*.081:-.316+step*.027*moving,climb?-.49-swing*.085:-.445);
  arms[i].rotation.set(climb?.14-swing*.46:-.32,sign*.28,sign*.16);
 }

 const power=clamp((s.wind-.12)*1.22,0,1)*(s.shelter?.24:1);
 if(gain)gain.gain.setTargetAtTime(playing?.024+s.gust*.56:0,audio.currentTime,.12);
 world.fog.color.set(0x394765).lerp(new T.Color(0xc0daff),day).lerp(new T.Color(0x6d829f),mist);world.fog.density=.00124+Math.max(0,s.wind-.46)*.163;
 world.background.set(0x091830).lerp(new T.Color(0x314667),s.wind);
 storm.position.copy(camera.position);storm.material.opacity=.13+.87*power;
 const a=storm.geometry.attributes.position;
 for(let i=0;i<a.count;i++){a.setX(i,(a.getX(i)+8+dt*(.24+power*11.4))%16-8);a.setY(i,(a.getY(i)+16-dt*(1.2+power*1.9))%11-5)}
 a.needsUpdate=true;storm.geometry.setDrawRange(0,Math.floor(1000*Math.sqrt(power)));
 if(playing){

  const {goal,huts}=s.scene,rest=huts.find(h=>h.role==='rest')
  let alt=goal.base+(goal.top-goal.base)*clamp(s.y/Math.max(.01,s.summit),0,1)
  if(rest&&goal.top===4478&&goal.base===3260&&rest.y>rest.h/2&&s.summit>rest.y){
   const mid=rest.y-rest.h/2
   alt=s.y<=mid?goal.base+(4003-goal.base)*s.y/mid:4003+(goal.top-4003)*(s.y-mid)/(s.summit-mid)
  }
  $('height').textContent=Math.round(alt)+' м'
  const stop=s.down?(rest&&s.d>rest.d+1?rest:s.scene.home):rest&&s.d<rest.d-1?rest:null
  const stopName=stop?(stop===rest?'Сольве':'Хёрнли'):'Вершина'
  const remaining=Math.ceil(Math.abs((stop?.d??s.scene.end)-s.d))
  $('nextPoint').textContent=stopName+'  ·  '+remaining+' м по маршруту'
  $('routeFill').style.width=100*clamp(s.down?1-s.d/s.scene.end:s.d/s.scene.end,0,1)+'%'
  const region=s.scene.zone(s.scene.regions,s.d)?.text||'Гребень'
  $('where').textContent=(s.down?'↓  Хёрнли':'↑  '+goal.top)+' · '+region
  $('air').textContent=s.shelter?'В укрытии':s.idleWind>.65?'Сносит ветром · двигайся или зажми '+s.scene.controls.anchor.slice(3):s.wind>.55?'Метель · Shift — медленно':s.wind>.12?'Порывы ветра':'Ясно';
  const traverse=Math.abs(s.surface.cliff)>.2
  const edge=s.edge
  const grip=s.hand?'ЛКМ':'ПКМ'
  const target=s.down?-1:1
  const forward=Math.cos(yaw)*target>0?'W':'S'
  const progress=s.drill?(s.collect?'Снимаю карабин':s.drill<.68?'Вкручиваю ледобур':'Встёгиваю карабин')+' '+Math.floor(100*s.drill)+'%':''
  const helpKey=Math.abs(Math.cos(yaw))<.7?'Повернись вдоль гребня':'Shift + '+forward+' · вдоль гребня'
  const action=edge?(edge.miss?'Срыв':edge.grip?'Тянись к скале · '+(Math.abs(Math.cos(yaw))>.7?(edge.sign*Math.cos(yaw)>0?'A':'D'):(edge.sign*Math.sin(yaw)>0?'W':'S')):'За край! '+(edge.sign>0?'ЛКМ':'ПКМ')):
   progress||(s.sliding?'Скольжение · '+grip+' сейчас':s.caught?(s.notice>0?s.message:'На верёвке · отдохни, затем '+grip):
   s.notice>0?s.message:s.down&&s.near?'Удерживай E · забрать карабин':s.down&&s.d<6?'К освещённой двери хижины':s.down&&Math.abs(Math.cos(yaw))<.46?'Повернись вдоль гребня':s.down?'Спуск · '+forward+' идти · отпусти для остановки':climb?(s.plant&&s.reach>.06?forward+' · перенеси вес  '+s.plant.toFixed(1)+' с':grip+' · '+(s.surface.ice?'лёд':s.surface.snow?'снег':'скала')+' · '+helpKey):
   s.near?'Удерживай E · забрать карабин':traverse?helpKey:
   s.scene.zone(s.scene.hints,s.d)?.text||(s.wind>.13?'За скалой ветер слабее':''))
  document.querySelector('.dot').textContent=s.drill?'⚙':s.strike?'✓':s.sliding?'↓':'·'
  $('tip').textContent=!edge&&!s.drill&&!s.sliding&&!s.caught&&s.notice<=0&&$('hud').classList.contains('guideOff')?'':action
  $('tip').textContent=$('tip').textContent.replace(/\bE\b/g,s.scene.controls.anchor.slice(3))
  const meter=document.querySelector('#meter i')
  meter.style.width=s.hp/s.max*100+'%'
  meter.style.background=s.hp<s.max*.23?'#ff785f':s.safe?'#80ebcd':'#ffc566'

  $('hud').classList.toggle('lookDown',!show&&pitch<-.98)
  $('stats').textContent='СИЛЫ '+Math.ceil(s.hp)+' · КАРАБИНЫ '+s.free+'/10 · '+(s.safe?'СТРАХОВКА '+s.remaining.toFixed(1)+' м':'БЕЗ СТРАХОВКИ')+(s.near&&(!s.caught||!s.surface.face)?' · '+s.scene.controls.anchor.slice(3)+' снять':'')
 }
 renderer.render(world,camera)
}
let last=performance.now();
function startLoop(){
 if(raf)return;
 last=performance.now();
 raf=requestAnimationFrame(frame);
}
function restartLoop(){
 if(raf)cancelAnimationFrame(raf);
 raf=0;startLoop();
}
startLoop();
document.addEventListener('visibilitychange',()=>{if(!document.hidden)restartLoop()});
window.addEventListener('pageshow',restartLoop);
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();cancelAnimationFrame(raf);raf=0});
canvas.addEventListener('webglcontextrestored',restartLoop);
(async()=>{try{dem=new Int16Array(await (await fetch(window.alpineFiles?.["relief.bin"]||"relief.bin")).arrayBuffer());let data
 if(location.search.includes('preview')&&parent!==window){
  data=await new Promise(resolve=>{
   function receive(e){if(e.source!==parent||e.origin!==location.origin||!e.data?.orbiz)return;removeEventListener('message',receive);resolve(e.data.orbiz)}
   addEventListener('message',receive);parent.postMessage('orbiz-ready',location.origin)
  })
  document.querySelector('nav').hidden=true
 }else data=window.bundledProject||await(await fetch('matterhorn.orbiz')).json()
 make(data);startLoop()}catch(e){$('desc').textContent=e.message}})()

