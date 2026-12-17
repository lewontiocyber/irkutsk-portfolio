import * as T from 'three'
import {V} from './foundry.mjs'

const clamp=x=>Math.max(0,Math.min(1,x))
const smooth=x=>{x=clamp(x);return x*x*(3-2*x)}
export function vessels(f,hud){
 const {root,net:g,w}=f
 const props=['cup','bucket','bottle'].map((k,i)=>{
  const m=f.make(k),r=i?.30:.16
  const water=new T.Mesh(new T.CircleGeometry(1,40).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0x168fae,side:T.DoubleSide}))
  const glint=new T.Mesh(new T.RingGeometry(.78,.89,32,1,.1,1.95).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0xa7fbff,side:T.DoubleSide}))
  glint.position.y=.006;water.add(glint)
  m.add(water);root.add(m)
  return {m,r,water,glint}
 })
 const splash=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshBasicMaterial({color:0xa6ecff}),28)
 const drip=new T.Object3D()
 const stream=new T.Mesh(new T.CylinderGeometry(.010,.017,9,10),new T.MeshBasicMaterial({color:0x61d7eb,transparent:true,opacity:.83,depthWrite:false}))
 stream.renderOrder=3;root.add(splash,stream)
 const reward=document.createElement('span')
 reward.style.cssText='position:absolute;top:43%;left:50%;font:900 clamp(16px,2.4vw,36px) system-ui;color:#89ffac;text-shadow:0 2px 3px #153d2a,-1px -1px 1px #163a30;pointer-events:none'
 hud.append(reward)
 let mode='',age=5,progress=0,previous=w.yaw,roll=0,hit,display=0,previousBalance=g.s.money,earned=3,price=0
 const splashPoint=V(),last=w.player.root.position.clone()
 function start(action){
  mode=action;age=0;hit=false
  if(action==='scoop'){
   const a=w.player.root.position
   const pt=f.shore(a)
   const inward=f.pool.n.root.position.clone().sub(pt);inward.y=0;inward.normalize()
   splashPoint.copy(pt).addScaledVector(inward,.58);splashPoint.y=g.height
  }
  if(action==='pour')f.sound('water')
 }
 f.action=start
 return (dt,time)=>{
  const s=g.s,cam=w.camera,a=w.player.root.position
  age+=dt;earned+=dt
  if(s.money>previousBalance+.01&&mode==='pour'&&age<.13){
   price=s.money-previousBalance;earned=0;reward.textContent='+ '+Math.round(price)+' ₽'
  }
  previousBalance=s.money
  reward.hidden=earned>1.3
  if(!reward.hidden){reward.style.opacity=String(1-smooth((earned-.64)/.66));reward.style.transform='translate(-50%,'+(-earned*66)+'px)'}
  const moving=dt?clamp(a.distanceTo(last)/(dt*5)):0
  last.copy(a);progress+=moving*dt*9
  const swing=moving*Math.sin(progress),bounce=moving*Math.cos(progress*2)
  roll=T.MathUtils.lerp(roll,dt?T.MathUtils.clamp((w.yaw-previous)/dt,-3,3):0,1-Math.exp(-dt*12));previous=w.yaw
  const dip=mode==='scoop'?Math.sin(Math.PI*smooth(age/.94)):0
  const tip=mode==='pour'?smooth(age/.24)*(1-smooth((age-.41)/.37)):0
  const pick=mode==='pick'?1-smooth(age/.43):0
  if(mode==='scoop'&&!hit&&age>=.41){
   hit=true;f.sound('water')
   f.pool.n.mesh.material.uniforms.impact.value.set(splashPoint.x,splashPoint.z,time)
  }
  const elapsed=mode==='scoop'?age-.41:9
  splash.visible=elapsed>=0&&elapsed<.62
  if(splash.visible){
   for(let j=0;j<28;j++){
    const ang=j*2.4,spread=(.5+j%6*.17)*elapsed,up=(2+j%7*.25)*elapsed-5.8*elapsed*elapsed
    drip.position.copy(splashPoint).add(V(Math.cos(ang)*spread,up,Math.sin(ang)*spread))
    const scale=up>0?.018+.012*(j%3):0
    drip.scale.set(scale,scale*1.52,scale);drip.updateMatrix();splash.setMatrixAt(j,drip.matrix)
   }
   splash.instanceMatrix.needsUpdate=true
  }
  const target=mode==='scoop'&&age<.43?0:mode==='pour'&&age<.19?display:s.carry/g.capacity
  display+=(target-display)*(1-Math.exp(-18*dt))
  stream.visible=false
  for(const [j,{m,r,water,glint}] of props.entries()){
   m.visible=!!s.cup&&j===(s.big?1:g.bottle&&s.bottle?2:0)&&!s.won&&!f.ghost&&!f.menu
   if(!m.visible)continue
   const sz=(j===2?.445:j?.355:.505)*.48
   m.scale.setScalar(sz)
   const x=Math.min(.33,cam.aspect*.22)
   const local=V(x+.011*swing-.21*dip-.15*tip,-.339+.008*bounce-.21*dip-.32*pick+.206*tip+.005*Math.sin(time*2.2),-.90-.23*dip-.09*tip).multiplyScalar(.48)
   m.position.copy(cam.localToWorld(local))
   m.quaternion.copy(cam.quaternion)
   m.rotateX(.21+.025*bounce-dip*.67)
   m.rotateZ(.03*swing+.047*roll+.24*dip+1.6*tip)
   water.visible=display>.015
   water.position.y=j===2?.04+display*.32:r*(.14+display*1.69)
   const radius=j===2?.127:r*(.70+.225*display)
   water.scale.set(radius,1,radius);water.rotation.z=.034*Math.sin(5.3*time)+.041*swing-.026*roll
   water.rotation.x=.047*Math.cos(progress*2+time);glint.rotation.y=time*.8
   if(tip>.65&&age<.53){
    const from=m.localToWorld(j===2?V(-.062,.51,0):V(-r,1.99*r,0))
    stream.visible=true;stream.position.copy(from);stream.quaternion.copy(cam.quaternion)
    stream.scale.set(.55,.048,.55);stream.translateY(-.216)
   }
  }
 }
}
