import {plaque,signage} from './signage.mjs'
import {shore} from './shore.mjs'
import {weather} from './weather.mjs'
import {lake} from './lake.mjs'
import {store} from './store.mjs'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {campaign} from './campaign.mjs'
import meshes from './basin.json'
// Optional settings on the station's start stack. Older saves use the same defaults.
if(typeof definitions!=='undefined'&&typeof field==='function')Object.assign(definitions,{
 flowTankRate:['flow3','Расход на выходе бака, л/с',field('n',20,1,200)],
 flowBottleTime:['flow3','Розлив одной бутылки, с',field('n',1,.1,60)],
 flowFloodTime:['flow3','Финальный сброс воды, с',field('n',9,3,30)]
})
function finale(f,hud){
 const g=f.net,w=f.w,draw=f.draw
 let start=0,seen=g.s.flood
 const style=document.createElement('style')
 style.textContent='.floodScene > :not(.floodTitle):not(.pit-layer){visibility:hidden!important}.floodTitle{z-index:20;letter-spacing:.08em;background:linear-gradient(transparent,#051420ca);padding:36px 0 22px}'
 hud.append(style)
 const title=document.createElement('div');title.className='floodTitle'
 title.style.cssText='position:absolute;inset:auto 0 0;text-align:center;pointer-events:none;color:white;text-shadow:0 2px 6px #001320;font:800 clamp(16px,3vw,34px) system-ui;letter-spacing:.07em'
 title.hidden=true;hud.append(title)
 const tower=f.props.find(d=>d.p.kind==='finish')?.model
 const lens=tower?.getObjectByName('glass')
 const beacon=new T.Vector3(-15,12,38)
 if(lens)lens.getWorldPosition(beacon)
 const lamp=new T.PointLight(0xffcb70,0,45)
 lamp.position.copy(beacon);f.root.add(lamp)
 const beam=new T.Mesh(new T.ConeGeometry(4,40,32,1,true).translate(0,-20,0).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0xffe6a3,transparent:true,opacity:.2,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending}))
 beam.position.copy(beacon);beam.visible=false;f.root.add(beam)
 const rubble=new T.Group();f.root.add(rubble);rubble.visible=false
 const concrete=new T.MeshStandardMaterial({color:0x777e7a,roughness:.92})
 for(let i=0;i<36;i++){
  const block=new T.Mesh(new T.BoxGeometry(3.92,4.35,1.9),concrete);rubble.add(block)
 }
 let audio,cracked=false,finished=false,orbit=0
 function crack(){
  try{
   audio??=new AudioContext();audio.resume()
   const noise=audio.createBuffer(1,audio.sampleRate*5,audio.sampleRate),samples=noise.getChannelData(0)
   let prev=0
   for(let i=0;i<samples.length;i++){
    const t=i/audio.sampleRate
    prev=prev*.95+.05*(Math.random()*2-1)
    samples[i]=prev*Math.min(1,5-t)*(t<1?Math.pow(1-(t*5)%1,8)*2:1.55)
   }
   const src=audio.createBufferSource();src.buffer=noise;src.connect(audio.destination);src.start()
  }catch{}
 }
 let wave,gate
 f.draw=(dt,paused)=>{
  draw(dt,paused)
  if(!g.s.flood)seen=false
  if(g.s.flood&&!seen){
   seen=true;start=performance.now();f.sound('water')
   if(!wave){
    wave=new T.Mesh(new T.BoxGeometry(96,1,1),new T.MeshStandardMaterial({color:0x398ca4,roughness:.24}))
    gate=new T.Mesh(new T.BoxGeometry(42,1,.6),new T.MeshStandardMaterial({color:0x4ca3ba,roughness:.2}))
    for(const [mesh,fall] of [[wave,false],[gate,true]]){
     const time={value:0}
     mesh.userData.clock=time
     mesh.material.onBeforeCompile=shader=>{
      shader.uniforms.seconds=time
      shader.fragmentShader='uniform float seconds; varying vec3 floodPos;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
       float along=${fall?'floodPos.y + seconds * 11.':'floodPos.z - seconds * 8.'};
       float x=floodPos.x+sin(along*.13+floodPos.x*.28);
       float streak=sin(x*2.57+sin(along*.83))+sin(x*6.79+along*.21)+sin(along*4.4+sin(x*2.1)+sin(along*.57+x));
       diffuseColor.rgb=mix(vec3(.015,.16,.22),vec3(.39,.8,.93),clamp(.24+streak*.057,0.,1.));
      `)
      shader.vertexShader='varying vec3 floodPos;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfloodPos=(modelMatrix*vec4(position,1.)).xyz;')
     }
     mesh.material.customProgramCacheKey=()=> 'flood'+fall
    }
    for(let i=0;i<95;i++){
     const foam=new T.Mesh(new T.IcosahedronGeometry(1,0),new T.MeshBasicMaterial({color:i%3?0xc7ebef:0x80ccdb}))
     foam.position.x=(i-30.5)/62;foam.position.z=.5;wave.add(foam)
    }
    f.root.add(wave,gate)
   }
  }
  if(!g.s.won)finished=false
  if(g.s.won&&g.s.flood&&!finished&&!start){
   finished=true;orbit=performance.now();lamp.intensity=450;beam.visible=true
  }
  if(orbit){
   if(!g.s.won){orbit=0;title.hidden=true;hud.classList.remove('floodScene');return}
   const sec=(performance.now()-orbit)/1000,units=g.units
   const index=Math.floor(sec/6),here=units.length?units[index%units.length]:beacon
   const next=units.length?units[(index+1)%units.length]:beacon
   const t=T.MathUtils.smoothstep(sec%6,3,6)
   const target={x:here.x+(next.x-here.x)*t,z:here.z+(next.z-here.z)*t}
   const a=sec*.32
   w.camera.position.set(target.x+Math.sin(a)*13,10+Math.cos(a)*2,target.z+Math.cos(a)*13)
   w.camera.lookAt(target.x,1,target.z);beam.rotation.y=a
   hud.classList.add('floodScene');title.hidden=false
   title.style.whiteSpace='pre-line';title.textContent='Поздравляю, вы прошли игру!\n'+units.length+' ед. техники · '+Math.floor(g.s.sold).toLocaleString('ru')+' л продано · '+Math.floor(g.s.elapsed/60)+' мин'
   return
  }
  if(!start)return
  hud.classList.add('floodScene')
  const sec=(performance.now()-start)/1000
  if(!g.s.flood){start=0;beam.visible=rubble.visible=false;lamp.intensity=0;title.hidden=true;hud.classList.remove('floodScene');return}
  if(sec<5.8){
   f.pool.n.root.position.y=-12
   const glow=T.MathUtils.smoothstep(sec,.4,1.9)
   beam.visible=true;beam.rotation.y=sec*1.6;beam.material.opacity=.24*glow
   lamp.intensity=glow*500;lens?.material.emissive.set(0xffe5a0).multiplyScalar(glow*6)
   const cut=T.MathUtils.smoothstep(sec,2.7,4.8)
   w.camera.position.set(beacon.x+13*Math.cos(sec*.55),beacon.y+3,beacon.z+13).lerp(new T.Vector3(7,9,-7),cut)
   w.camera.lookAt(beacon.clone().lerp(new T.Vector3(0,10,-36),cut))
   rubble.visible=sec>3
   rubble.children.forEach((v,i)=>{v.position.set((i%9-4)*4,2+Math.floor(i/9)*4.4,-35.8+Math.max(0,sec-4.9)*Math.sin(i*7)*.4)})
   if(sec>4.65&&!cracked){cracked=true;crack()}
   title.hidden=false;title.textContent=sec<3?'Маяк зажжён':''
   return
  }
  const p=Math.min(1,(sec-5.8)/(f.floodSeconds))
  const b=Math.min(1,p*2.7)
  rubble.visible=b<1
  rubble.children.forEach((v,i)=>{
   const a=i%9-4,t=Math.max(0,b-.035*Math.abs(a))
   v.rotation.set(i*t*.6,t*3,t*a)
   v.position.set(a*(4+t*2),2+Math.floor(i/9)*4.4+t*12-t*t*42,-35.8+t*(17+9*Math.sin(i)))
  })
  beam.rotation.y=sec*1.6
  const t=T.MathUtils.smoothstep(p,.1,.79),z=-36+72*t,h=-11.9+12*t
  const surface=f.pool.n.root
  surface.visible=true;f.pool.n.mesh.visible=true;surface.position.y=p<.92?-12.1:-.17
  wave.userData.clock.value=gate.userData.clock.value=p*f.floodSeconds
  wave.visible=gate.visible=p<.92
  wave.scale.set(1,1.2+Math.sin(p*Math.PI)*2,Math.max(.05,z+36))
  wave.position.set(0,h-.23,(z-36)/2)
  wave.children.forEach((v,i)=>{
   v.position.x=(i-47)*1.02;v.position.y=.43+.11*Math.sin(i+p*80);v.position.z=.5+(.7*Math.sin(i*1.72)+.32*Math.cos(i+p*27))/wave.scale.z
   v.scale.set(1.6,.24+.11*Math.sin(i+p*95),1.4/wave.scale.z)
  })
  gate.scale.x=.08+.92*T.MathUtils.smoothstep(p,0,.24);gate.scale.y=26-h;gate.position.set(0,(26+h)/2,-35.7)
  w.camera.position.set(7-28*p,9+16*p,-7+62*T.MathUtils.smoothstep(p,0,.8))
  w.camera.lookAt(0,4-7*Math.sin(p*Math.PI),-29+35*t)
  title.hidden=p===1
  title.textContent=p<.34?'ПРОРЫВ ПЛОТИНЫ':p<.76?'АВАРИЙНЫЙ СБРОС':'СМЕНА II  /  ПАВОДОК'
  if(p===1||!g.s.flood){cracked=false;rubble.visible=false;wave.visible=gate.visible=false;title.hidden=true;start=0;hud.classList.remove('floodScene')}
 }
}
window.installBasin=f=>{
 const g=f.net,shop=[...f.w.nodes.values()].find(n=>n.a.name==='Магазин')
 if(!shop)return
 const setting=(type,def,min,max)=>{
  for(const {a} of f.w.nodes.values())for(const stack of a.scripts||[]){
   if(stack[0]?.type!=='start')continue
   const n=Number(stack.find(b=>b.type===type)?.params?.n)
   if(Number.isFinite(n))return T.MathUtils.clamp(n,min,max)
  }
  return def
 }
 f.tankRate=setting('flowTankRate',20,1,200)
 f.bottleTime=setting('flowBottleTime',1,.1,60)
 f.floodSeconds=setting('flowFloodTime',9,3,30)
 const origin=shop.root.position
 const list=[]
 function add(geo,m,c){
  if(geo.index)geo=geo.toNonIndexed()
  geo.applyMatrix4(m);geo.deleteAttribute('uv')
  const colors=[],color=new T.Color('#'+c)
  for(let i=0;i<geo.attributes.position.count;i++)colors.push(...color.toArray())
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));list.push(geo)
 }
 for(const [k,t,size,c] of meshes){
  const [a,b,d,e,h,i,j,l,n,x,y,z]=t
  if(z>-40)continue
  const geo=k==='C'?new T.CylinderGeometry(...size,20):k==='S'?new T.SphereGeometry(size[0],12,8):new T.BoxGeometry(...size)
  if(k==='P'){
   const v=geo.attributes.position
   for(let q=0;q<v.count;q++)if(v.getY(q)>0)v.setX(q,-size[0]/2+.08*Math.sign(v.getX(q)))
   geo.computeVertexNormals()
  }
  add(geo,new T.Matrix4().set(a,b,d,x,e,h,i,y,j,l,n,z,0,0,0,1),c)
 }
 const box=(x,y,z,w,h,d,c)=>add(new T.BoxGeometry(w,h,d),new T.Matrix4().makeTranslation(x+origin.x,y,z+origin.z),c)
 box(0,.041,-1.99,7.64,.08,7.8,'869797')
 box(0,3.54,-5,8.5,.9,.18,'133347')
 box(0,3,-5,8.4,.11,.21,'ffbb43')
 box(0,1.14,0,5.25,.13,1.18,'edac46')
 for(let side of [-1,1]){
  box(side*3.65,1.55,-3.9,.26,3.1,.26,'ffac29')
  for(let i=0;i<6;i++)box(side*3.9,1.8,-3.8+i, .28,3.6,.045,'123646')
  for(let y of [.65,1.65,2.65]){
   box(side*2.35,y,1.55,2.3,.12,.68,'d28b40')
   for(let i=0;i<5;i++)box(side*(1.55+i*.4),y+.34,1.5,.3,.56,.34,['2bbbaf','ffc245','f07343'][Math.floor(y)])
  }
 }
 for(let x of [-1,1]){
  box(x,1.58,0,.98,.69,.16,'10202a');box(x,1.58,-.09,.86,.54,.04,'46dcbc')
  box(x,1.27,-.32,.82,.08,.28,'122535')
 }
 for(let j=0;j<7;j++)box(0,.034,-5.7-j*.88,2.2,.045,.58,'bfab86')
 const m=new T.Mesh(mergeGeometries(list),new T.MeshStandardMaterial({vertexColors:true,roughness:.83}))
 m.receiveShadow=true;m.castShadow=true;f.root.add(m)
 plaque(f.root,'МАГАЗИН',4,.68,origin.x,3.54,origin.z-5.096,true)
 const inside=()=>{const p=f.w.player.root.position;return Math.abs(p.x-origin.x)<3.55&&p.z>=origin.z-3.85&&p.z<=origin.z-.55&&Math.abs(p.y-1)<1.1}
 const sheet=f.w.canvas.parentElement.querySelector('.pit-sheet'),hud=sheet.parentElement.parentElement
 store(f,inside,hud,sheet)
 signage(f)
 lake(f)
 shore(f)
 weather(f,hud)
 campaign(f,hud)
 finale(f,hud)
}
