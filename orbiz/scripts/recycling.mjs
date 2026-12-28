import {plaque} from './signage.mjs'
import * as T from 'three'
export function recycling(f,inv){
 const w=f.w,root=new T.Group()
 root.position.set(9,0,45);root.scale.y=.695;f.root.add(root)
 const bin=w.nodes.get('bay-bin')
 if(bin&&!bin.config.replaced)bin.mesh.visible=false
 function box(x,y,z,a,b,c,color){
  const m=new T.Mesh(new T.BoxGeometry(a,b,c),new T.MeshStandardMaterial({color}))
  root.add(m);m.position.set(x,y,z);return m
 }
 const dark=0x202923,green=0x39734e
 box(0,.68,0,1.8,1,1,green);box(0,1.21,0,1.91,.1,1.08,dark)
 box(0,1.26,.24,1.87,.08,.51,0x24352a).rotation.x=.095
 box(0,1.53,.47,1.86,.52,.06,dark).rotation.x=.17
 box(0,.79,-.52,.68,.23,.04,0xf4c562)
 for(const x of [-.78,.78]){
  box(x,.66,-.51,.062,.91,.06,0x295a3b)
  box(x,.93,-.56,.28,.05,.1,0xadb9b3)
  for(const z of [-.36,.36]){
   const wheel=new T.Mesh(new T.CylinderGeometry(.13,.13,.09,14),new T.MeshStandardMaterial({color:dark}))
   wheel.rotation.z=Math.PI/2;wheel.position.set(x,.13,z);root.add(wheel)
  }
 }
 plaque(root,'УТИЛИЗАЦИЯ',1.38,.22,0,1.012,-.554,true,'#214831','#f1f8d8')
 plaque(root,'ВОЗВРАТ 50%',.98,.17,0,.48,-.554,true,'#214831','#b7f2ce')
 window.bindQuarryArt(w,'bay-bin',[9,.44,45],[1.9,.88,1.06],root)
 const near=()=>{
  if(!bin?.a.visible)return false
  const a=w.player.root.position,dx=bin.root.position.x-a.x,dz=bin.root.position.z-a.z,l=Math.hypot(dx,dz)
  return l<2.8&&Math.abs(a.y-bin.root.position.y-.56)<1.5&&(-dx*Math.sin(w.yaw)-dz*Math.cos(w.yaw))>.42*l
 }
 const check=f.check.bind(f)
 f.check=p=>inv.blocked(p)?'Мусорка':check(p)
 return near
}
