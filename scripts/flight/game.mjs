import {circuit,stamp as lapTime} from './circuit.mjs'
import {guide} from '../hornli/guide.mjs'
import * as T from 'three'
import {flight,clamp} from './motion.mjs'
import {residence,apartment,V,group,streets,bake,quad,person,model} from './city.mjs'
import {showroom} from './shop.mjs'
import {fleet,rankOf,flightSpeed,options,mods,packs,prefabs,bindings,configure,ready} from './program.mjs'
import {wallet} from './progress.mjs'
import {focus} from './focus.mjs'
import {effects} from './effects.mjs'
const $=id=>document.getElementById(id),canvas=$('view')
guide('district')()
let storage;try{storage=localStorage}catch{}
let cash,levels
const touch=matchMedia('(pointer:coarse)').matches
if(touch){
 $('intro').textContent='Нажми «Пульт» и лети вперёд через окно. Веди пальцем вверх для сальто. ↶ и ↷ — крен.'
 document.querySelector('.fine').textContent='Тормози заранее! В «Разрушениях» сильный удар о стену или землю стоит дрона.'
}
let race, racing=false
function bell(i,finish){
 if(!audio)return
 for(const [j,hz] of (finish?[523,659,784,1046]:[560+22*i,840+33*i]).entries()){
  const osc=audio.createOscillator(),gain=audio.createGain(),at=audio.currentTime+j*(finish?.12:.065)
  osc.frequency.value=hz;gain.gain.setValueAtTime(.001,at);gain.gain.exponentialRampToValueAtTime(.053,at+.01);gain.gain.exponentialRampToValueAtTime(.001,at+.31)
  osc.connect(gain);gain.connect(audio.destination);osc.start(at);osc.stop(at+.34)
 }
}
let underCursor,baseSpeed,baseStop,decorate,openShop,returnIn=0,outcome=''
function tune(){
 const i=cash.data.selected,m=fleet[i]
 f.speed=flightSpeed(baseSpeed,i,levels[0]);f.stop=baseStop*.4+levels[1]*mods[1].step;f.scale=m.scale
 decorate(cash.data.home)
 air.traverse(o=>o.geometry?.dispose());air.clear();air.scale.setScalar(m.scale)
 spins=quad(air,m.color,m.skin,levels)
}
$('resume').onclick=()=>$('shop').close()
$('shop').onclose=()=>begin(destruct)
let renderer
try{renderer=new T.WebGLRenderer({canvas,antialias:true})}catch(e){$('intro').textContent='Для полёта нужен WebGL 2. Проверь аппаратное ускорение браузера.';document.querySelector('.modes').hidden=true;throw e}
renderer.setPixelRatio(Math.min(touch?1:1.5,devicePixelRatio));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap
const cam=new T.PerspectiveCamera(64,1,.05,410)
onresize=()=>{renderer.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()};onresize()
let scene,blocks,player,air,walk,spins,fx,f,people,keys={},playing=false,started=false,destruct=false,shake=false,clock=0,prev=0,notice='',expiry=0,audio
function sound(){
 if(!audio)return
 const n=audio.sampleRate*.52|0,b=audio.createBuffer(1,n,audio.sampleRate),d=b.getChannelData(0)
 for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**3
 const src=audio.createBufferSource(),filter=audio.createBiquadFilter(),gain=audio.createGain()
 filter.frequency.value=1850;filter.frequency.exponentialRampToValueAtTime(110,audio.currentTime+.43);gain.gain.value=.45
 src.buffer=b;src.connect(filter).connect(gain).connect(audio.destination);src.start()
}
function setup(p,originId){
 const rows=p.sprites.filter(a=>a.world&&a.visible!==false).map(o=>({id:o.id,name:o.name,x:o.x/12,y:o.y/12,z:o.modelDepth/12,w:o.world.scale[0],h:o.world.scale[1],d:o.world.scale[2],role:o.world.role,color:o.world.color,solid:o.world.body==='fixed'}))
 const drone=rows.find(o=>o.id===options.vehicle)
 if(!drone)throw Error('Транспорт должен быть видимым объектом 3D.')
 const pilot=rows.find(o=>o.id===options.seat)||{...drone,z:drone.z+3}
 baseStop=options.brake
 scene=new T.Scene();scene.background=new T.Color('#94d7f3');scene.fog=new T.FogExp2('#c3e3ed',.0087)
 const sun=new T.DirectionalLight('#fff0d6',2.24);sun.position.set(-49,75,42);sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-102,right:102,top:102,bottom:-102,far:240});sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.mapSize.setScalar(touch?1024:2048);sun.shadow.normalBias=.035;sun.shadow.bias=-.0002
 scene.add(sun,new T.HemisphereLight('#f0fbff','#b3adbb',1.68))
 blocks=[];if(packs.has('streets'))streets(scene,blocks);else{const ground=new T.Mesh(new T.PlaneGeometry(500,500),new T.MeshStandardMaterial({color:'#738974'}));ground.rotation.x=-Math.PI/2;scene.add(ground)}
 if(packs.has('room'))apartment(scene,blocks)
 player=group(scene);air=group(scene);decorate=packs.has('room')?residence(scene):()=>{};walk=person(player,pilot.color,true)
 people=[]
 for(let [i,b] of rows.entries()){
  b.prefab=prefabs.get(b.id)||'box'
  if(b===pilot||b===drone||b.prefab==='skip')continue
  let root=group(scene,b.x,b.y,b.z);b.root=root
  if(b.role==='resident'){if(!packs.has('people'))continue;people.push({root,x:b.x,z:b.z,anim:person(root,b.color,false)});continue}
  model(root,b,i)
  if(b.solid){
   b.parts=root.children.slice()
   for(let j=b.parts.length-1;j>=0;j--){
    let part=b.parts[j]
    if(part.scale.y<3||part.scale.x<5)continue
    b.parts.splice(j,1)
    for(let k=0;k<8;k++){let piece=part.clone();piece.scale.multiplyScalar(.5);piece.position.add(V(piece.scale.x*(k&1?.5:-.5),piece.scale.y*(k&2?.5:-.5),piece.scale.z*(k&4?.5:-.5)));b.parts.push(piece)}
   }
  }
  bake(root)
  if(b.solid)blocks.push(b)
  if(b.prefab==='house'){
    const roof=i%3===0?[0,2.2,0,3.6,4.4,3.6]:i%3===1?[-b.w*.31,.42,0,3.6,.84,8.5]:[0,1.1,0,b.w,2.2,b.d]
    let [dx,dy,dz,w,h,d]=roof,x=b.x+dx,y=b.y+b.h/2+dy,z=b.z+dz
    blocks.push({owner:b,get gone(){return b.gone},x,y,z,w,h,d,root:{position:V(x,y,z)}})
  }
 }
 f=flight({...pilot},{...drone},blocks,options.speed,options)
 if(packs.has('streets')&&originId==='orbiz-district-blocks-v1'){
  race=circuit(scene,storage,saveKey+'.rings.1',bell)
  $('circuit').hidden=false
  $('intro').textContent=race.run.best?'Кольцевая гонка · рекорд '+lapTime(race.run.best.time):'Новый маршрут · 14 колец над крышами квартала.'
 }
 baseSpeed=f.speed;tune();openShop=showroom(renderer,cash,baseSpeed,(kind,i)=>{vm.variables.set('Покупка',i+1);vm.variables.set('Раздел',kind);vm.trigger('purchase3',undefined,i+1)});underCursor=focus(scene,blocks,air);fx=effects(scene,blocks,sound);started=false;expiry=0
}
function say(msg){notice=msg;expiry=clock+1.6}
function pause(){
 if(!playing)return
 playing=false;keys={};vm?.keys.clear();document.exitPointerLock?.();$('panel').hidden=false;$('hud').hidden=true
 $('panel').classList.add('paused')
 $('eyebrow').textContent='ПАУЗА'
 $('intro').textContent=(destruct?'Разрушения':'Свободный полёт')+' · Смена режима восстановит город.'
 $('free').textContent=racing?'Свободный полёт':destruct?'Свободный полёт':'Продолжить'
 $('break').textContent=destruct?'Продолжить':'Разрушения'
 if(race){
  $('circuit').classList.toggle('primary',racing)
  $('circuit').textContent=racing?(race.run.state.finished?'Ещё круг':'Продолжить'):'Гонка по кольцам'
  if(racing)$('intro').textContent='Кольцевая гонка · '+race.run.state.progress+' / 14   ·   '+lapTime(race.run.state.time)
 }
 $('free').classList.toggle('primary',!destruct&&!racing);$('break').classList.toggle('primary',destruct)
}
function begin(mode,competition=false){
 if(!f)return
 const change=competition!==racing
 if(started&&(mode!==destruct||change)){fx.reset();f.reset();returnIn=0;f.first=false;expiry=0}
 const firstRun=!started
 destruct=mode;playing=started=true;$('hud').hidden=false;$('panel').hidden=true
 if(window.AudioContext){audio??=new AudioContext();audio.resume()}
 if(firstRun){for(const a of vm.actors)vm.watchConditions(a);vm.trigger('start')}
 racing=competition
 if(race){
  race.visibility(racing)
  if(racing&&(change||race.run.state.finished))race.reset(f)
 }
 if(!touch)canvas.requestPointerLock?.()?.catch(()=>{})
}
$('circuit').onclick=()=>{if(race)begin(false,true)}
$('free').onclick=()=>begin(false);$('break').onclick=()=>begin(true)
canvas.onclick=()=>{if(playing&&!touch&&!document.pointerLockElement)canvas.requestPointerLock?.()?.catch(()=>{})}
onblur=pause;document.addEventListener('pointerlockchange',()=>{if(!document.pointerLockElement&&playing)pause()})
onmousemove=e=>{if(playing&&(document.pointerLockElement||e.buttons&1)){f.turn(e.movementX*.004,-e.movementY*.004)}}

let swipe=null
canvas.onpointerdown=e=>{if(e.pointerType==='touch'){canvas.setPointerCapture(e.pointerId);swipe=e}}
canvas.onpointermove=e=>{if(playing&&swipe?.pointerId===e.pointerId){f.turn((e.clientX-swipe.clientX)*.009,-(e.clientY-swipe.clientY)*.009);swipe=e}}
canvas.onpointerup=canvas.onpointercancel=()=>swipe=null
for(let button of document.querySelectorAll('[data-k]')){
 button.onpointerdown=e=>{e.preventDefault();button.setPointerCapture(e.pointerId);onkeydown({code:button.dataset.k,preventDefault(){}})}
 button.onpointerup=button.onpointercancel=button.onlostpointercapture=()=>onkeyup({code:button.dataset.k})
}
onkeyup=e=>{keys[e.code]=false;vm?.keys.delete(e.code==='Space'?' ':e.code)}
onkeydown=e=>{
 if(!playing||e.repeat||contact)return
 const k=e.code;keys[k]=true
 if(k==='Space')e.preventDefault()
 if(k==='Escape'||k==='KeyP'){pause();return}
 if(returnIn)return
 if(racing){
  if(k==='KeyO'){race.reset(f);keys={};expiry=0}
  if(k==='KeyV')f.key('KeyV')
  return
 }
 const key=k==='Space'?' ':k;vm.keys.add(key);vm.trigger('key',key)
}
let vm,contact,building=true,sceneError='',saveKey
function command(type,p,a,body){
 if(building){configure(type,p,a);return}
 if(type==='skyColor'){scene.background=new T.Color(p.color);return}
 if(type==='mist'){scene.fog=new T.FogExp2(p.color,p.n);return}
 if(type==='viewMode'){f.first=p.mode==='first';return}
 if(type==='playerSpeed'){f.speed=p.n;return}
 const event=contact
 switch(type){
  case 'update3':f.reset();f.first=false;expiry=0;tune();return
  case 'credit3':cash.credit(p.delta);return
  case 'prompt3':say(p.text);return
  case 'scored3':if(destruct)return body();return
  case 'enough3':if(event?.eligible)return body();return
  case 'spend3':if(event&&!event.spent){cash.spend();event.spent=true}return
  case 'pay3':if(event&&!event.paid){event.paid=cash.reward(event.hit.name);cash.pay(event.paid)}return
  case 'break3':if(event?.hit.parts)event.breakApart=true;return
  case 'flash3':if(event)event.flash=true;return
  case 'home3':if(event)event.delay=p.sec;else f.reset();return
  case 'inspect3':options.inspect=p.enabled==='yes';return
 }
 if(!playing||returnIn||contact)return
 if(destruct&&f.fly&&Math.hypot(f.v.x,f.v.y,f.v.z)>2&&['switch3','restore3','shop3'].includes(type))return say('Сначала затормози до 2 м/с')
 if(type==='shop3'||(type==='switch3'&&destruct&&!cash.data.stock[cash.data.selected])){
  playing=false;keys={};vm?.keys.clear();document.exitPointerLock?.();openShop();return
 }
 if(type==='restore3'){clock=0;fx.reset();f.reset();returnIn=0;f.first=false;keys={};vm?.keys.clear();say('Сцена восстановлена')}
 if(type==='wobble3'){shake=!shake;say('Качание '+(shake?'включено':'выключено'))}
 if(type==='lens3')f.key('KeyV')
 if(type==='switch3'){f.key('KeyE');expiry=0}
}
async function impact(hit){
 const event=contact={hit,paid:0,eligible:!!hit.parts&&rankOf(hit.name)>0&&rankOf(hit.name)<=fleet[cash.data.selected].rank}
 try{
  vm.variables.set('Объект контакта',hit.name)
  vm.variables.set('Награда',cash.reward(hit.name))
  await Promise.all(vm.trigger('impact3',undefined,hit.name))
  if(event.flash||event.breakApart)fx.burst(hit,V(f.drone.x,f.drone.y,f.drone.z),!!event.breakApart)
  if(event.delay){
   returnIn=event.delay;keys={};vm?.keys.clear();f.first=false
   outcome=(event.paid?'+'+event.paid+' монет':hit.accident?hit.name+' · авария · 0 монет':'Нужен класс '+rankOf(hit.name)+' · 0 монет')+(event.spent?' · −1 '+fleet[cash.data.selected].name:'')
   if(cash.price(0)===0)outcome+=' · Банкротство'
   say(outcome)
  }
 }finally{contact=null}
}
const bankQ=new T.Quaternion(),zAxis=V(0,0,1),ray=new T.Ray(),bounds=new T.Box3()
function camera(){
 const angle=started&&!f.fly&&!f.first&&cam.aspect<1.3?87:64;if(cam.fov!==angle){cam.fov=angle;cam.updateProjectionMatrix()}
 let o=f.fly?f.drone:f.pilot
 const dir=f.fly?V(0,0,-1).applyQuaternion(f.pose):V(Math.sin(f.yaw)*Math.cos(f.pitch),Math.sin(f.pitch),-Math.cos(f.yaw)*Math.cos(f.pitch))
 const anchor=V(o.x,o.y+(f.fly?0:.69),o.z)
 if(f.fly)cam.quaternion.copy(f.pose).multiply(bankQ.setFromAxisAngle(zAxis,f.bank*.55))
 if(!started){
  cam.position.set(f.drone.x+1.86,f.drone.y+1.16,f.drone.z+2.81)
  cam.lookAt(f.drone.x-1.08,f.drone.y+.31,f.drone.z+.47);return
 }
 if(!f.fly&&!f.first&&packs.has('room')){
  cam.position.set(.65,11.86,24.61);cam.lookAt(.12,10.28,18.55);return
 }
 let desired=anchor.clone()
 if(!f.first){
  desired.addScaledVector(dir,f.fly?(f.drone.z>10?-2.95:-5.25):-4.3);if(f.fly)desired.addScaledVector(V(0,1,0).applyQuaternion(cam.quaternion),f.drone.z>10?.93:1.36)
  else desired.y+=1.04
  if(desired.y<.12)desired.lerp(anchor,(.12-desired.y)/(anchor.y-desired.y))
  const diff=desired.clone().sub(anchor);let dist=diff.length();ray.set(anchor,diff.normalize())
  for(let b of blocks)if(!b.gone){
   bounds.setFromCenterAndSize(b.root.position,V(b.w+.26,b.h+.26,b.d+.26))
   let hit=ray.intersectBox(bounds,V())
   if(hit)dist=Math.min(dist,Math.max(.06,anchor.distanceTo(hit)-.14))
  }
  desired.copy(ray.at(dist,V()))
 }
 if(shake&&fx.kick)desired.y+=Math.sin(clock*75)*fx.kick*.36
 cam.position.copy(desired);if(!f.fly)cam.lookAt(anchor.addScaledVector(dir,f.first?1:4.7))
}
function frame(dt){
 if(playing){
  clock+=dt
  if(!returnIn)f.turn((+!!keys.ArrowRight- +!!keys.ArrowLeft)*dt*3.65,(+!!keys.ArrowUp- +!!keys.ArrowDown)*dt*3.65)
  const controls={}
  for(const [code,action] of bindings)if(keys[code===' '?'Space':code])controls[action]=true
  let n=Math.ceil(dt*120)||1;
  if(returnIn){
   returnIn=Math.max(0,returnIn-dt)
   if(!returnIn){f.reset();keys={};vm?.keys.clear();say(outcome);expiry=clock+3}
  }else if(!contact)for(let i=0;i<n;i++){
   if(racing&&race.run.state.finished)break
   const hit=f.tick(dt/n,controls)
   if(racing){race.run.update(dt/n,f.drone);continue}
   if(hit&&f.fly){impact(hit);break}
  }
  fx.update(dt)
 }
 const {pilot,drone,fly,yaw,v}=f
 player.position.set(pilot.x,pilot.y,pilot.z);air.position.set(drone.x,drone.y,drone.z)
 player.visible=!started||fly||!f.first;air.visible=!returnIn&&(!destruct||cash.data.stock[cash.data.selected]>0)&&(!started||!fly||!f.first)
 if(!fly){player.rotation.y=0;walk(Math.hypot(v.x,v.z)>.1?clock*9:0)}
 if(fly)walk(0);
 if(fly&&!f.first&&cam.position.distanceTo(air.position)<1.1*f.scale)air.visible=false
 if(fly)air.quaternion.copy(f.pose).multiply(bankQ.setFromAxisAngle(zAxis,f.bank))
 else air.rotation.set(0,0,0)
 spins.forEach((o,i)=>o.rotation.y+=dt*(i%2?1:-1)*(fly?40:1.4))
 for(let [i,b] of people.entries()){
  let t=(clock*.74+i)*1.1;b.root.position.z=b.z+Math.sin(t)*2.6;b.root.rotation.y=Math.cos(t)>0?Math.PI:0;b.anim(t*7)
 }
 camera()
 if(playing){
  $('who').textContent=fly?'ДРОН':'ПИЛОТ'
  if(racing)race.draw(f,cam,clock)
  $('mode').textContent=racing?'КОЛЬЦЕВАЯ ГОНКА':destruct?'РАЗРУШЕНИЯ  /  '+fx.count:'СВОБОДНЫЙ ПОЛЁТ'
  const i=cash.data.selected,m=fleet[i],stock=cash.data.stock[i]
  const hovered=!racing&&fly&&!returnIn&&options.inspect?underCursor(cam):null
  const target=hovered&&rankOf(hovered.name)?hovered:null
  vm.variables.set('Монеты',cash.data.coins);vm.variables.set('Класс модели',m.rank)
  const gain=target?cash.reward(target.name):0
  const info=target?target.name.replace('Макет · ','')+' · '+(destruct?(gain?'✓ Можно · +'+gain+' ●':'× Нужен класс '+rankOf(target.name)+' · 0 ●'):'Тренировка · 0 ●'):''
  $('dot').style.color=!target||!destruct?'white':gain?'#62ffc0':'#ff8484'
  $('hint').dataset.state=!target||!destruct?'':gain?'yes':'no'
  $('purse').textContent='● '+cash.data.coins+' · '+m.name+(destruct?' ×'+stock:'')+(touch?' · Магазин':'')
  const inside=packs.has('room')&&drone.z>14&&drone.z<25&&Math.abs(drone.x)<5.5
  $('hint').textContent=racing?'':expiry>clock?notice:!fly?(destruct&&!stock?(touch?'Магазин':'E · В магазин')+' — выбери дрон':(touch?'Нажми «Пульт»':'E · Взять управление дроном')):info||(inside?(touch?'↑ Вылети в окно':'W · Вылети в окно'):'')
  if($('hud').classList.contains('guideOff')){if(!info&&expiry<=clock)$('hint').textContent=''}
  $('readout').textContent=racing&&race.run.state.finished?'':fly?drone.y.toFixed(1)+' м  ·  '+Math.hypot(v.x,v.y,v.z).toFixed(1)+' м/с':''
 }
 renderer.render(scene,cam)
}
let ticks=0,stamp=0
function loop(now){
 if(!f)return
 frame(Math.min(.062,(now-prev)/1000));prev=now;ticks++
 if(now-stamp>700){$('perf').textContent=Math.round(1000*ticks/(now-stamp))+' FPS';stamp=now;ticks=0}
 requestAnimationFrame(loop)
}
async function boot(raw,slot){
 try{
  const p=validated(raw)
  if(!usesVehicle3(p))throw Error('Для этой сцены нужен блок «при сборке 3D-сцены».')
  saveKey=slot||'orbiz.arcade.'+p.id
  vm=new Runtime(()=>{},()=>{},{worldCommand:command,error:msg=>{sceneError=msg;say(msg)}})
  vm.reset(p);vm.active=true
  await Promise.all(vm.trigger('sceneReady3'))
  if(sceneError)throw Error(sceneError)
  ready();building=false
  cash=wallet(storage,saveKey);levels=cash.data.levels
  document.title=p.title+' · Orbiz';document.querySelector('h1').textContent=p.title
  $('panel').classList.remove('paused')
  $('eyebrow').textContent='СИМУЛЯТОР ДРОНА'
  $('intro').textContent='Выбери режим полёта.'
  $('free').textContent='Свободный полёт';$('break').textContent='Разрушения'
  $('free').classList.add('primary');$('break').classList.remove('primary')
  if(parent!==window)document.querySelector('nav').style.display='none'
  $('resetDialog').querySelector('h2').textContent=p.title
  $('resetDialog').querySelector('p').textContent='Вернуть начальные монеты, модели и интерьер в этом браузере? Предыдущее сохранение можно вернуть здесь.'
  setup(p,raw.id)

  document.querySelectorAll('.modes button:not(#guideOpen)').forEach(el=>el.disabled=false)
  requestAnimationFrame(loop)
 }catch(e){$('intro').textContent=e.message;console.error(e)}
}
document.querySelectorAll('.modes button:not(#guideOpen)').forEach(el=>el.disabled=true)
if(location.hash==='#preview'&&sessionStorage.getItem('orbiz.preview'))boot(JSON.parse(sessionStorage.getItem('orbiz.preview')))
else if(window.orbizSource)boot(window.orbizSource.project,window.orbizSource.slot)
else if(parent!==window){
 document.querySelector('nav').style.display='none'
 window.addEventListener('message',function load(e){
  if(e.source!==parent||e.origin!==location.origin||!e.data?.orbiz)return
  window.removeEventListener('message',load);boot(e.data.orbiz)
 })
 parent.postMessage('orbiz-ready',location.origin==='null'?'*':location.origin)
}
$('file').onchange=async e=>{try{
 const project=JSON.parse(await e.target.files[0].text())
 if(!usesVehicle3(validated(project)))throw Error()
 sessionStorage.setItem('orbiz.preview',JSON.stringify(project));location.hash='preview';location.reload()
}catch{$('intro').textContent='Не удалось открыть проект'}}
$('progress').onclick=()=>{$('restore').hidden=!cash.canUndo();$('resetDialog').showModal()}
$('cancelReset').onclick=()=>$('resetDialog').close()
for(const id of ['restart','restore'])$(id).onclick=()=>{
 if(cash.restart(id==='restore'))location.reload()
 else $('resetDialog').querySelector('p').textContent='Не удалось сохранить изменения. Проверь доступ к хранилищу браузера.'
}
window.addEventListener('storage',e=>{if(e.key===saveKey)location.reload()})
