import {Quaternion,Vector3,Euler} from 'three'
export const clamp=(n,min,max)=>Math.min(max,Math.max(min,n))
export function flight(pilot,drone,blocks,speed=14,config={}){
 const start=[{...pilot},{...drone}]
 const state={speed,pilot,drone,fly:false,linked:false,first:false,bank:0,yaw:0,pitch:-.16,v:{x:0,y:0,z:0}}
 const pose=state.pose=new Quaternion(),delta=new Quaternion(),axes=new Euler()
 const front=new Vector3(),right=new Vector3()
 let turn=0
 state.turn=(dx,dy,roll=0)=>{
  if(!state.fly){
   state.yaw+=dx;state.pitch=clamp(state.pitch+dy,-1.43,1.43);return
  }
  pose.multiply(delta.setFromEuler(axes.set(dy,-dx,roll,'YXZ'))).normalize()
  turn+=dx
 }
 const zero=()=>Object.assign(state.v,{x:0,y:0,z:0})
 const distance=()=>Math.hypot(pilot.x-drone.x,pilot.z-drone.z,Math.max(0,drone.y-1.6))
 state.reset=()=>{pose.identity();state.bank=turn=0;Object.assign(pilot,start[0]);Object.assign(drone,start[1]);zero();Object.assign(state,{fly:false,linked:false,yaw:0,pitch:-.16})}
 state.distance=distance
 state.key=k=>{
  if(k==='KeyE'){

   state.linked=true;state.fly=!state.fly;zero()
  }
  if(k==='KeyV')state.first=!state.first
  return true
 }
 state.tick=(dt,keys)=>{
  const {fly,v}=state,o=fly?drone:pilot
  if(!fly)return;const forward=+!!keys.KeyW- +!!keys.KeyS,side=+!!keys.KeyD- +!!keys.KeyA
  const roll=+!!keys.KeyQ- +!!keys.KeyR
  if(roll)state.turn(0,0,roll*dt*(config.roll??4.6))
  const lean=clamp(-turn*2.7-side*.43,-1.52,1.52)
  state.bank+=(lean-state.bank)*(1-Math.exp(-dt*12))
  turn*=Math.exp(-dt*6)
  front.set(0,0,-1).applyQuaternion(pose)
  right.set(1,0,0).applyQuaternion(pose)
  const target=front.multiplyScalar(forward).addScaledVector(right,side)
  target.y+=+!!keys.Space- +!!keys.KeyC
  const factor=state.speed*(keys.ShiftLeft||keys.ShiftRight?(config.boost??1.38):1)/Math.max(1,target.length())
  const r=fly?1.04*(state.scale||1):.34,h=fly?.27*(state.scale||1):.89
  for(const axis of ['x','z','y']){
   if(!fly&&axis==='y')continue
   const braking=target.lengthSq()<1e-8
   const response=braking?(state.stop||2):config.response??6.5
   v[axis]+=(target[axis]*factor-v[axis])*(1-Math.exp(-dt*response))
   if(Math.abs(v[axis])<.007)v[axis]=0
   let before=o[axis]
   o[axis]+=v[axis]*dt
   const hit=blocks.find(b=>!b.gone&&Math.abs(o.x-b.x)<b.w/2+r&&Math.abs(o.y-b.y)<b.h/2+h&&Math.abs(o.z-b.z)<b.d/2+r)
   if(hit||o.y<h+.045||o.y>(config.height??56)||Math.abs(o.x)>(config.x??79)-r||Math.abs(o.z)>(config.z??87)-r){
    const hard=Math.abs(v[axis])>=(config.hard??4)
    const floor=o.y<h+.045
    o[axis]=before;v[axis]=0
    if(hit&&(hit.owner||hit).parts)return hit.owner||hit
    if(hard&&(hit||floor))return {accident:true,name:floor?"Земля":"Стена"}
   }
  }
 }
 return state
}
