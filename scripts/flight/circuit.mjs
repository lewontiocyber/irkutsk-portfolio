import * as T from 'three'
const V=(...xyz)=>new T.Vector3(...xyz)
export const start=V(0,12,8)
export const course=[
 [0,12,-6],[0,12,-27],[0,16,-51],[13,19,-68],[34,21,-68],[46,18,-51],[46,16,-25],
 [29,19,-7],[15,23,10],[10,26,32],[0,26,46],[-16,25,40],[-29,22,18],[-11,20,-7]
].map(a=>V(...a))
export const gates=course.map((point,i)=>{
 const previous=i?course[i-1]:start,next=course[i+1]||point
 const normal=next.clone().sub(previous).normalize()
 return {point,normal,r:i===5?3.9:4.2}
})
export const stamp=t=>Math.floor(t/60)+':'+(t%60).toFixed(2).padStart(5,'0')
const tmp=V()
// Sweep each physics segment. A centre that passes through two frames at speed still scores.
// Merely approaching or hovering in the hoop never counts.
export function crosses({point,normal,r},a,b){
 const from=tmp.subVectors(a,point).dot(normal),to=tmp.subVectors(b,point).dot(normal)
 if(!((from<0&&to>=0)||(from>0&&to<=0)))return false
 return tmp.lerpVectors(a,b,from/(from-to)).distanceToSquared(point)<=r*r
}
export function heat(storage,key,onGate){
 let best,ghostIndex=0,previous=V(),trace=[],next=0,times=[]
 const state={progress:0,time:0,started:false,finished:false,record:false,split:0}
 try{
  const v=JSON.parse(storage.getItem(key))
  if(v?.time>0&&Number.isFinite(v.time)&&v.times?.length===gates.length&&v.times.every(Number.isFinite)&&Array.isArray(v.trace)&&v.trace.length<=9600&&v.trace.length%4===0&&v.trace.every(Number.isFinite))best=v
 }catch{}
 const sample=(t,p)=>trace.push(+t.toFixed(3),+p.x.toFixed(2),+p.y.toFixed(2),+p.z.toFixed(2))
 function reset(){
  Object.assign(state,{progress:0,time:0,started:false,finished:false,record:false,split:0})
  ghostIndex=next=0;previous.copy(start);trace=[];times=[]
  sample(0,start)
 }
 function update(dt,drone){
  if(state.finished||!(dt>0))return
  if(!state.started&&previous.distanceToSquared(drone)<1e-8)return
  state.started=true;state.time+=dt
  if(state.time>=next&&trace.length<9596){sample(state.time,drone);next=state.time+.095}
  if(crosses(gates[state.progress],previous,drone)){
   const old=best?.times[state.progress]
   state.split=old?state.time-old:null;times.push(state.time);state.progress++
   if(state.progress===gates.length){
    state.finished=true
    if(!best||state.time<best.time){
     state.record=true
     if(trace.length>=9596)trace=[]
     else sample(state.time,drone)
     best={time:state.time,times,trace}
     try{storage.setItem(key,JSON.stringify(best))}catch{}
    }
   }
   onGate?.(state)
  }
  previous.copy(drone)
 }
 function ghost(at){
  const a=best?.trace
  if(!a?.length||state.time>=best.time||state.finished)return false
  while(ghostIndex+7<a.length&&a[ghostIndex+4]<state.time)ghostIndex+=4
  const i=ghostIndex
  if(i+7>=a.length)return false
  const mix=Math.max(0,Math.min(1,(state.time-a[i])/Math.max(.0001,a[i+4]-a[i])))
  at.set(a[i+1],a[i+2],a[i+3]).lerp(tmp.set(a[i+5],a[i+6],a[i+7]),mix)
  return true
 }
 reset()
 return {state,update,reset,ghost,get best(){return best}}
}

export function circuit(scene,storage,key,chime){
 const group=new T.Group()
 scene.add(group);group.visible=false
 const color=(c,opacity=1)=>new T.MeshBasicMaterial({color:c,transparent:opacity<1,opacity,depthWrite:opacity===1,toneMapped:false})
 const trim=color(0x102039),light=color(0x72fff0),gold=color(0xffb345),white=color(0xf5ffff),halo=color(0x3bfbe6,.16)
 const tube=new T.TorusGeometry(1,.052,8,56)
 const ring=(root,geo,mat,z=0)=>{
  const m=new T.Mesh(geo,mat);m.position.z=z;root.add(m);return m
 }
 const pad=new T.BoxGeometry(.115,.19,.115)
 const markers=gates.map(({point,normal,r},i)=>{
  const root=new T.Group(),active=i===gates.length-1?gold:light
  root.position.copy(point);root.quaternion.setFromUnitVectors(V(0,0,1),normal);root.scale.setScalar(r);group.add(root)
  ring(root,tube,trim)
  for(const z of [-.045,.045])ring(root,new T.TorusGeometry(1,.026,6,56),active,z)
  const glow=ring(root,new T.TorusGeometry(1,.091,6,48),halo)
  const bezel=new T.Group();root.add(bezel)
  for(let j=0;j<8;j++){
   const tick=ring(bezel,pad,j%2?white:gold),a=j*Math.PI/4
   tick.position.set(Math.sin(a),Math.cos(a),0);tick.rotation.z=-a
  }
  return {root,glow,bezel}
 })
 const pathGeom=new T.SphereGeometry(.14,6,5),dots=[]
 for(let i=0;i<9;i++)dots.push(ring(group,pathGeom,i%2?white:light))
 const ghost=new T.Group(),trail=color(0xd0a6ff,.7)
 group.add(ghost)
 for(const x of [-.45,.45]){
  const body=ring(ghost,new T.BoxGeometry(.115,.097,1.52),trail)
  body.rotation.y=x*1.67
  for(const z of [-.54,.54]){
   const blade=ring(ghost,new T.TorusGeometry(.298,.055,5,14),trail)
   blade.position.set(x,0,z);blade.rotation.x=Math.PI/2
  }
 }
 ring(ghost,new T.OctahedronGeometry(.243),trail)
 const hud=document.getElementById('hud'),bar=document.createElement('div'),target=document.createElement('div')
 bar.id='racePanel';target.id='raceAim'
 bar.innerHTML='<div><b></b><time></time></div><div class="raceDots">'+gates.map(()=>'<i></i>').join('')+'</div><small></small>'
 hud.append(bar,target)
 const title=bar.querySelector('b'),time=bar.querySelector('time'),note=bar.querySelector('small'),ticks=bar.querySelectorAll('i')
 let lastPass=-1,prior=-1
 const run=heat(storage,key,state=>{lastPass=state.time;chime(state.progress,state.finished)})
 const p=V()
 function visibility(active){
  group.visible=active
  bar.hidden=target.hidden=!active;hud.classList.toggle('racing',active)
 }
 visibility(false)
 function reset(f){
  f.reset();f.key('KeyE');f.first=true;Object.assign(f.drone,{x:start.x,y:start.y,z:start.z})
  run.reset();lastPass=-1;prior=-1;visibility(true)
 }
 function draw(f,cam,now){
  const {time:t,progress:i,finished,started,record,split}=run.state
  if(i!==prior){
   prior=i
   title.textContent=finished?(record?'Личный рекорд':'Финиш'):'Кольцо '+(i+1)+' / '+gates.length
   ticks.forEach((v,j)=>v.className=j===i?'current':j<i?'passed':'')
   for(const [j,g] of markers.entries()){
    g.root.visible=j===i||j===i+1;g.glow.visible=g.bezel.visible=j===i
   }
   const a=course[i],b=course[i+1]
   dots.forEach((m,j)=>{m.visible=!!b;if(b)m.position.lerpVectors(a,b,(2+j)/12)})
  }
  time.textContent=stamp(t)
  ghost.visible=started&&run.ghost(ghost.position)&&ghost.position.distanceToSquared(f.drone)>3
  const message=!started?'W · Старт с первого движения':finished?'O · Ещё круг   /   P · Меню':lastPass>0&&t-lastPass<2?(split==null?'Кольцо пройдено':(split>0?'+':'−')+Math.abs(split).toFixed(2)+' с к рекорду'):run.best?'Рекорд  '+stamp(run.best.time):'O · Начать заново'
  if(note.textContent!==message)note.textContent=message
  if(finished){target.hidden=true;return}
  markers[i].bezel.rotation.z=now*.19
  markers[i].glow.scale.setScalar(1.025+.016*Math.sin(now*4))
  const point=course[i],distance=point.distanceTo(f.drone)
  cam.updateMatrixWorld()
  p.copy(point).applyMatrix4(cam.matrixWorldInverse)
  if(p.z>=0)p.set(Math.sign(p.x||1),0,0)
  else p.copy(point).project(cam)
  const k=Math.max(1,Math.abs(p.x)/.76,Math.abs(p.y)/.57)
  const arrow=k>1?['→','↗','↑','↖','←','↙','↓','↘'][(Math.round(Math.atan2(p.y,p.x)*4/Math.PI)+8)%8]:'◆'
  target.textContent=arrow+' '+Math.ceil(distance)+' м'
  target.style.left=(50+50*p.x/k)+'%';target.style.top=(50-50*p.y/k)+'%'
  target.hidden=k===1&&distance<7
 }
 return {reset,draw,visibility,run}
}
