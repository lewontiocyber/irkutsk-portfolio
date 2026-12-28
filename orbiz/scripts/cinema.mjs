import {eventScene} from './impact.mjs'
import * as T from 'three'
const V=(...xyz)=>new T.Vector3(...xyz)
const ease=(t,a,b)=>T.MathUtils.smoothstep(t,a,b)
const mix=T.MathUtils.lerp
const frac=x=>x-Math.floor(x)
const rand=i=>frac(Math.sin(i*125.2+51.32)*43758.54)

// A curved sheet over each real spillway and a breaking front crossing the basin.
function floodWater(root,gates){
 const streams=new T.Group();root.add(streams)
 const alarms=new T.Group();root.add(alarms)
 const amber=new T.MeshBasicMaterial({color:0xff6a13})
 const bulb=new T.SphereGeometry(.33,12,8)
 for(let i=0;i<8;i++){
  const m=new T.Mesh(bulb,amber);m.position.set(-46.5+i*9,24.56,-63.23);alarms.add(m)
 }
 const clock={value:0},advance={value:0},crest={value:-12}
 function sheet(fall){
  const geometry=new T.PlaneGeometry(1,1,fall?12:110,48)
  const material=new T.ShaderMaterial({
   side:T.DoubleSide,uniforms:{clock,advance,crest},
   defines:{FALL:fall?1:0},
   vertexShader:`
    uniform float clock,advance,crest;
    varying vec2 flow;
    varying float foam;
    void main(){
     float x=uv.x-.5,t=uv.y;
     float jitter=sin(x*42.+t*9.-clock*4.)+.4*cos(x*75.-clock*5.);
     vec3 p;
     #if FALL
      float q=t*min(1.,advance*5.);
      p=vec3(x*(6.9+1.6*q),20.9-20.6*q*q,-63.7+6.*q+1.4*q*q);
      p.y+=jitter*.13*q;
      flow=vec2(x*9.,q*20.-clock*15.);
      foam=q*q*.72+.3*abs(jitter);
     #else
      float q=smoothstep(.04,.94,advance);
      float z=mix(-56.5,35.,q);
      float edge=smoothstep(.78,1.,t);
      float rise=sin(q*3.14159);
      float width=mix(61.,95.7,smoothstep(.0,.32,q));
      p=vec3(x*width-15.*(1.-smoothstep(.0,.32,q)),.47,mix(-57.,z,t));
      p.z+=edge*rise*(1.1*jitter+1.2*cos(x*18.));
      p.y=mix(.47,crest+.21,smoothstep(-36.,-31.,p.z))+.22*jitter+edge*rise*(1.4+.68*jitter);
      flow=vec2(p.x,p.z-clock*12.);
      foam=edge*.94+.14*jitter+.2;
     #endif
     gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,
   fragmentShader:`
    varying vec2 flow;
    varying float foam;
    void main(){
     vec2 a=flow;
     float n=sin(a.x*4.+sin(a.y*1.1))+sin(a.y*2.+sin(a.x*1.4))+sin(a.x*11.+cos(a.y*3.));
     vec3 blue=mix(vec3(.018,.28,.37),vec3(.17,.61,.67),.52+n*.12);
     n+=.75*sin(a.x*21.+a.y*6.)*cos(a.y*11.-a.x*5.);

     gl_FragColor=vec4(mix(blue,vec3(.88,.985,1.),smoothstep(.6,1.36,foam+n*.19)),1.);
    }`
  })
  return new T.Mesh(geometry,material)
 }
 const curtain=sheet(true)
 for(let i=-3;i<=3;i++){
  const m=curtain.clone();m.position.x=-15+i*9;m.frustumCulled=false;streams.add(m)
 }
 const front=sheet(false);front.frustumCulled=false;streams.add(front)
 const debris=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({color:0x78878c,roughness:.92}),98)
 debris.frustumCulled=false;root.add(debris)
 const foam=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshBasicMaterial({color:0xc2ecf6}),360)
 foam.frustumCulled=false;streams.add(foam)
 const obj=new T.Object3D()
 return (sec,p,y)=>{
  alarms.visible=sec>2.45&&p<.94
  amber.color.setHex(frac(sec*2.35)>.42?0xff3f0d:0xffed96)
  for(const [i,gate] of gates.entries()){
   const offset=.107*Math.abs(i-3)
   const open=ease(sec,3.28+offset,4.52+offset)*(1-ease(p,.82,.976))
   const burst=Math.max(0,sec-3.28-offset)
   gate.rotation.x=-open*1.16
   gate.position.z=-64.67+open*(2.5+i%3)
   gate.position.y=21.23-17*open
   gate.scale.y=1-.96*open
   for(let j=0;j<14;j++){
    const seed=17*i+j,age=burst-.032*j
    obj.position.set(gate.position.x+3*Math.sin(seed*11)+age*Math.sin(seed)*3,19+(seed%5)-5*age*age,-64+age*(7+seed%9))
    obj.rotation.set(age*seed*.16,seed+age,age*3)
    obj.scale.set(1+seed%4*.45,.45+seed%3*.23,.47)
    if(age<=0||age>2.42)obj.scale.setScalar(0)
    obj.updateMatrix();debris.setMatrixAt(14*i+j,obj.matrix)
   }
  }
  debris.visible=sec>3.28&&sec<6.9;debris.instanceMatrix.needsUpdate=true
  streams.visible=p>0&&p<.965
  if(!streams.visible)return
  clock.value=sec;advance.value=p;crest.value=y
  const q=ease(p,.04,.94),fade=1-ease(p,.84,.965)
  for(let i=0;i<7;i++)streams.children[i].scale.x=ease(p,.019*Math.abs(i-3),.15)*fade
  front.visible=p>.165
  const spread=ease(q,0,.32)
  for(let i=0;i<foam.count;i++){
   const h=frac(rand(i)+sec*(.68+rand(i+100)*.53)),amp=4*h*(1-h),r=rand(i+31)
   const z=mix(-56.5,35,q)+Math.sin(i*33)*1.24
   const x=(rand(i+8)-.5)*mix(61,95,spread)-15*(1-spread)
   const base=mix(.6,y+.37,ease(z,-36,-31))
   obj.position.set(x,base+amp*(1+r*4)*Math.sin(q*Math.PI),z+3*h-1.6)
   obj.scale.set(.24+r*.53,.08+r*.25,.3+r*.38).multiplyScalar((1-h*h)*fade)
   obj.updateMatrix();foam.setMatrixAt(i,obj.matrix)
  }
  foam.instanceMatrix.needsUpdate=true
 }
}
function fireworks(root){
 const count=600,geo=new T.BufferGeometry(),pts=new Float32Array(count*3),colors=new Float32Array(count*3)
 const sparks=new T.Points(geo,new T.PointsMaterial({vertexColors:true,size:.46,transparent:true,depthWrite:false}))
 const trails=new T.BufferGeometry(),lines=new Float32Array(count*6),glow=new Float32Array(count*6)
 trails.setAttribute('position',new T.BufferAttribute(lines,3))
 trails.setAttribute('color',new T.BufferAttribute(glow,3))
 const streaks=new T.LineSegments(trails,new T.LineBasicMaterial({vertexColors:true,transparent:true,opacity:.88,depthWrite:false}))
 streaks.frustumCulled=false;root.add(streaks)
 geo.setAttribute('position',new T.BufferAttribute(pts,3));geo.setAttribute('color',new T.BufferAttribute(colors,3))
 const palette=[0xffcd6d,0x32ffcc,0xff784d,0x77deff,0xffedc4].map(c=>new T.Color(c))
 sparks.frustumCulled=false;root.add(sparks)
 return t=>{
  sparks.visible=streaks.visible=t>0
  if(!sparks.visible)return
  for(let i=0;i<count;i++){
   const burst=i%5,age=frac(t*.32-burst*.2)*3.125
   const a=rand(i+22)*6.283,h=rand(i)*2-1,r=(1-Math.exp(-age*1.86))*(5+rand(i*2)*4)
   const radius=r*Math.sqrt(1-h*h)
   pts[i*3]=-39+burst*12+Math.cos(a)*radius
   pts[i*3+1]=19+6*Math.sin(burst*7)+h*r-age*age*1.46
   pts[i*3+2]=52+Math.sin(a)*radius
   const j=i*6,k=i*3,tail=.21*(1-ease(age,0,2.25))
   lines[j]=pts[k];lines[j+1]=pts[k+1];lines[j+2]=pts[k+2]
   lines[j+3]=pts[k]-tail*Math.cos(a)*radius
   lines[j+4]=pts[k+1]-tail*h*r+age*.47
   lines[j+5]=pts[k+2]-tail*Math.sin(a)*radius
   const brightness=(1-ease(age,1.1,2.77))*(1.15+.45*Math.sin(i+age*18))
   const color=palette[burst]
   for(let c=0;c<3;c++){
    const v=(c===0?color.r:c===1?color.g:color.b)*brightness
    colors[k+c]=glow[j+c]=v
    glow[j+c+3]=v*.27
    if(brightness<.01)pts[k+1]=lines[j+1]=lines[j+4]=-90
   }
  }
  trails.attributes.position.needsUpdate=trails.attributes.color.needsUpdate=true
  geo.attributes.position.needsUpdate=geo.attributes.color.needsUpdate=true
 }
}
function score(){
 let ctx
 function sound(freq,end,length,volume,noise=false){
  try{
   ctx??=new AudioContext()
   const t=ctx.currentTime,gain=ctx.createGain(),src=noise?ctx.createBufferSource():ctx.createOscillator()
   if(noise){
    const buf=ctx.createBuffer(1,Math.floor(ctx.sampleRate*length),ctx.sampleRate),samples=buf.getChannelData(0)
    let v=0
    for(let i=0;i<samples.length;i++)samples[i]=v=.952*v+.048*(Math.random()*2-1)
    src.buffer=buf
   }else{
    src.frequency.setValueAtTime(freq,t);src.frequency.exponentialRampToValueAtTime(end,t+length)
   }
   gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(volume,t+.12)
   gain.gain.exponentialRampToValueAtTime(.0001,t+length)
   src.connect(gain);gain.connect(ctx.destination);src.start();src.stop(t+length)
  }catch{}
 }
 return {sound,stop(){ctx?.close().catch(()=>{});ctx=null}}
}
export function finale(f,hud){
 const g=f.net,w=f.w,cam=w.camera,draw=f.draw,root=new T.Group()
 f.root.add(root)
 const lens=f.props.find(d=>d.p.kind==='finish')?.model.getObjectByName('glass')
 const beacon=V(-15,13,38)
 if(lens)lens.getWorldPosition(beacon)
 const lamp=new T.PointLight(0xffbf57,0,45)
 lamp.position.copy(beacon);root.add(lamp)
 const beam=new T.Mesh(new T.ConeGeometry(4.7,63,32,1,true).translate(0,-31.5,0).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0xffe6a3,transparent:true,opacity:.2,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending}))
 beam.position.copy(beacon);beam.visible=false;root.add(beam)
 const overlay=document.createElement('div')
 overlay.className='pitFilm'
 overlay.innerHTML=`<style>
 .pitCinema > :not(.pitFilm):not(.pit-layer){visibility:hidden!important}
 .pitFilm{position:absolute;inset:0;pointer-events:none;z-index:18;background:linear-gradient(#050c13 0 6%,#06162455 6%,transparent 23% 60%,#041425c9 94%,#050c13 94%);color:white;text-shadow:0 2px 6px #041422;overflow:hidden;font-family:"Segoe UI",sans-serif}
 .pitFilm section{position:absolute;bottom:11%;left:6%;right:5%;border-left:3px solid #78f3df;padding-left:1.55%}
 .pitFilm b{display:block;color:#86f7df;font:800 clamp(10px,1vw,15px) "Segoe UI";letter-spacing:.16em}
 .pitFilm strong{display:block;font:800 clamp(17px,2.55vw,42px)/1.16 "Segoe UI";margin:.12em 0;letter-spacing:-.03em}
 .pitFilm span{font:600 clamp(11px,1.25vw,19px) "Segoe UI"}
 .pitFilm small{position:absolute;right:4%;top:8%;font:600 12px "Segoe UI";background:#05121ea1;border-radius:6px;padding:4px 9px}
 .pitFilm i{position:absolute;left:0;bottom:5.7%;height:2px;background:#81fbe7}
 </style><section><b></b><strong></strong><span></span></section><small>Enter · Пропустить</small><i></i>`
 overlay.hidden=true;hud.append(overlay)
 const caption=overlay.querySelector('section'),progress=overlay.querySelector('i')
 const audio=score()
 let event
 let water,show,mode='',time=0,skip=false,last='',soundIndex=0,wasWon=!!g.s.won
 const text=(tag,title,sub,age)=>{
  if(last!==title){
   last=title;caption.children[0].textContent=tag;caption.children[1].textContent=title;caption.children[2].textContent=sub
  }
  const k=ease(age,0,.39)
  caption.style.opacity=k;caption.style.transform='translateY('+((1-k)*14)+'px)'
 }
 function stop(){
  event?.('');water?.(0,0,0);show?.(0);audio.stop()
  hud.classList.remove('pitCinema');overlay.hidden=true
  if((mode==='strike'||mode==='flood')&&g.s.flood)f.floodComplete()
  if(g.s.city)f.cityReveal?.()
  f.cinematic=null;f.fillProgress=1;mode='';skip=false;time=0;last='';soundIndex=0
  w.keys.clear()
 }
 const key=e=>{
  if(!f.cinematic||w.ui.paused()||e.ctrlKey||e.altKey||e.metaKey||['Escape','KeyP','F11'].includes(e.code))return
  if(e.code==='Enter'||e.code==='NumpadEnter')skip=true
  e.stopImmediatePropagation()
 }
 window.addEventListener('keydown',key,{signal:f.events.signal,capture:true})
 f.events.signal.addEventListener('abort',()=>{audio.stop();overlay.remove();hud.classList.remove('pitCinema')},{once:true})
 const play=(notes,t)=>{
  while(soundIndex<notes.length&&t>=notes[soundIndex][0]){
   const [,a,b,len,level,noise]=notes[soundIndex++]
   audio.sound(a,b,len,level,noise)
  }
 }
 const view=(p,q)=>{cam.position.set(...p);cam.lookAt(...q)}
 const floodScore=[[0,261,392,2,.09],[.56,392,523,2,.08],[2.5,120,31,2,.18],[3.6,0,0,4,.86,true],[4.4,0,0,7,.64,true],[6.3,0,0,5,.55,true]]
 const endingScore=[261.63,329.63,392,523.25,659.26,784,1046.5].map((n,i)=>[.47*i,n,n,2.8,.064])
 f.draw=(dt,paused)=>{
  draw(dt,paused)
  if(g.s.won&&!wasWon&&g.s.flood)f.cinematic='victory'
  wasWon=!!g.s.won
  if(mode&&(!f.cinematic||mode!==f.cinematic||mode==='victory'&&!g.s.won))stop()
  if(!f.cinematic){
   const wet=g.s.level[1]>1e-6
   f.pool.n.mesh.visible=wet
   if(!wet)f.pool.n.root.visible=false
   else f.pool.n.root.visible=true
  }
  const lit=!!g.s.flood&&(!!f.cinematic||!!g.s.won)
  beam.visible=lit;lamp.intensity=lit?385:0
  if(lit&&!paused)beam.rotation.y+=dt*.64
  if(!lit)lens?.material.emissive?.set(0)
  if(!f.cinematic)return
  if(!mode){
   mode=f.cinematic;w.keys.clear();f.holding=false;f.transferJob=null;f.cancel()
   if(mode==='arrival'||mode==='flood')water??=floodWater(root,f.spillways||[])
   if(mode==='strike'||mode==='flood')event??=eventScene(root,cam)
   if(mode==='victory')show??=fireworks(root)
  }
  overlay.hidden=paused;hud.classList.toggle('pitCinema',!paused)
  if(paused)return
  const win=mode==='victory',hit=mode==='strike'?6.03:3.85
  const duration=win?11:mode==='arrival'?9:hit+Math.max(8,f.floodSeconds)
  if(skip||time>=duration){
   stop()
   f.pool.n.root.position.y=g.height
   f.pool.n.mesh.visible=f.pool.n.root.visible=g.s.level[1]>0
   return
  }
  time+=Math.min(.1,Math.max(0,dt||0))
  const t=time
  progress.style.width=Math.min(100,t/duration*100)+'%'
  const glow=ease(t,0,1.4)
  beam.rotation.y=t*1.46;lamp.intensity=glow*580
  lens?.material.emissive?.set(0xffce73).multiplyScalar(glow*4)
  const bx=beacon.x,bz=beacon.z
  if(win){
   play(endingScore,t);show(t)
   w.sun.intensity*=.54;w.ambient.intensity*=.48
   const k=ease(t,0,10.9),angle=(1-k)*1.1
   view([bx+Math.sin(angle)*(19+48*k),11+19*k,bz-Math.cos(angle)*(19+57*k)],[bx,12-5*k,bz])
   text('ГИДРОУЗЕЛ  07   /   ФИНАЛ','Город спасён',g.units.length+' ед. техники   ·   '+Math.floor(g.s.sold).toLocaleString('ru')+' л продано   ·   '+Math.floor(g.s.elapsed/60)+' мин',t)
   return
  }
  if(mode!=='arrival'){
   play([[0,123,50,3,.07],[hit-.34,220,35,.6,.16],[hit,0,0,3,.9,true],[hit,110,24,2.4,.33],[hit+.62,0,0,6,.49,true]],t)
   const p=ease(t,hit+.5,duration-1)
   f.fillProgress=p
   const pool=f.pool.n
   pool.root.position.y=g.height;pool.mesh.visible=pool.root.visible=p>0
   if(mode==='flood')water(t,.93*p,g.height)
   if(mode==='strike'&&t>=hit)f.cityReveal?.()
   event(mode,t,g.height,view,text);return
  }
  play(floodScore,t)
  const p=T.MathUtils.clamp((t-3.5)/5.5,0,1)
  f.fillProgress=ease(p,.22,.93)
  const pool=f.pool.n
  pool.root.position.y=g.height
  if(p<.19)pool.mesh.visible=true
  else pool.mesh.visible=pool.root.visible=true
  water(t,p,g.height)
  overlay.style.background='radial-gradient(ellipse at center,transparent 42%,rgba(4,14,24,.46))'
  cam.rotation.z+=.028*Math.sin(t*1.6)
  if(t<2.6){
   const a=.87-t*.47
   view([bx+Math.sin(a)*16,11+t*2.15,bz-Math.cos(a)*16],[bx,12.6,bz])
   text('ГИДРОУЗЕЛ  07   /   05:40','Ниже отметки','Последняя смена до запуска маяка.',t)
  }else if(p<.32){
   const h=t-2.6,k=ease(h,0,1.65+f.floodSeconds*.32)
   const shake=Math.sin(t*41)*.12*ease(h,.9,1.55)
   view([-35+16*k,8+shake+4*k,-33-6*k],[-15,18-10*k,-65])
   text('ГИДРОУЗЕЛ  07   /   ТРЕВОГА','Прорыв плотины','Секции гидроузла сорвало давлением.',h)
  }else if(p<.78){
   const q=ease(p,.32,.78)
   view([32-20*q,8+19*q,5+35*q],[-12+9*q,-4+4*q,-33+39*q])
   text('АВАРИЙНЫЙ СБРОС','Вода прибывает','Срочно восстановите водоотвод.',(p-.32)*f.floodSeconds)
  }else{
   const q=ease(p,.78,1)
   view([12-17*q,27-19*q,40-7*q],[-3-9*q,4+4*q,6-47*q])
   text('СМЕНА  I   /   ПЛОТИНА','Откачайте '+g.zones[1].capacity.toLocaleString('ru')+' л','Начните со стаканчика. У воды удерживайте E.',(p-.78)*f.floodSeconds)
  }
 }
}
