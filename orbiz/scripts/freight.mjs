import * as T from 'three'
import {adjacent,box} from './grid.mjs'
const belt=u=>u?.sku==='conveyor'||u?.sku==='conveyor_conduit'
const terminal={x:-5.43,z:46.99}
function atInlet(u){
 const r=box(u)
 return Math.abs(u.x-terminal.x)<r.x+.34&&Math.abs(u.z+r.z-terminal.z)<.32&&Math.abs(u.y)<.2
}
function plan(units){
 const list=units.filter(belt),path=new Map()
 const queue=list.filter(atInlet)
 for(const u of queue)path.set(u,null)
 for(const u of queue)for(const v of list)if(!path.has(v)&&adjacent(u,v)){
  path.set(v,u);queue.push(v)
 }
 return path
}
export function freight(f,items,inv,price){
 const g=f.net,refresh=f.refresh,draw=f.draw,tick=g.tick,status=g.status
 let path=plan(g.units)
 const lastSource=new WeakMap()
 f.refresh=()=>{refresh();path=plan(g.units)}
 function pay(cargo){
  g.s.sold+=cargo.litres;g.s.money+=cargo.value
 }
 g.status=u=>belt(u)?u.cargo?'Груз · E забрать':path.has(u)?'К приёмке':'Веди к приёмке':status(u)
 g.tick=dt=>{
  tick(dt)
  if(!dt||g.s.won)return
  const waiting=new Map()
  for(const [u,next] of path){
   if(!u.cargo)continue
   u.cargo.time=Math.min(1,(u.cargo.time||0)+dt*1.35)
   if(u.cargo.time<1||next?.cargo)continue
   if(!next){pay(u.cargo);delete u.cargo;continue}
   if(!waiting.has(next))waiting.set(next,[])
   waiting.get(next).push(u)
  }
  for(const [next,choices] of waiting){
   const u=choices[(choices.indexOf(lastSource.get(next))+1)%choices.length]
   lastSource.set(next,u);next.cargo={...u.cargo,time:0};delete u.cargo
  }
  for(const u of g.units)if(u.sku==='ice_station'){
   if(u.clean&&!u.frozen&&u.litres>=320-1e-7&&f.plantPower.has(u)){
    u.freeze=(u.freeze||0)+dt*f.sim.fraction(u);u.active=true
    if(u.freeze>=8){
     u.frozen={litres:320,value:u.value*2.5,time:0,ice:true}
     u.litres=u.value=u.freeze=0
    }
   }
   if(u.frozen){
    const b=[...path.keys()].find(v=>adjacent(v,u)&&!v.cargo)
    if(b){b.cargo=u.frozen;delete u.frozen}
   }
  }
  for(const u of g.units)if(u.sku==='bottling_line'&&u.tray?.count===12){
   const b=[...path.keys()].find(v=>adjacent(v,u)&&!v.cargo)
   if(b){
    b.cargo={litres:120,value:u.tray.value,time:0};u.tray.count=u.tray.value=0
   }
  }
 }
 const use=f.use
 f.use=r=>{
  if(f.ghost||g.s.won||inv.hammer()||f.transferJob||f.line.selected())return use(r)
  const u=f.closest(r)
  if(!inv.slot()&&u?.sku==='ice_station'){
   if(u.frozen){
    if(!inv.put('ice_block',{...u.frozen}))return f.msg('Освободи слот')
    delete u.frozen;f.save();return f.msg('Лёд · отнеси на приёмку')
   }
   if(u.litres>=320-1e-7&&f.plantPower.has(u))return f.msg(g.status(u))
   u.freeze=0
  }
  if(!inv.slot()&&belt(u)&&u.cargo){
   if(!inv.put(u.cargo.ice?'ice_block':'bottle_crate',{...u.cargo}))return f.msg('Освободи слот')
   delete u.cargo;f.save();return f.msg('Упаковка · отнеси на приёмку')
  }
  return use(r)
 }
 f.draw=(dt,paused)=>{
  draw(dt,paused)
  for(const [u,{group}] of f.units)if(u.sku==='ice_station'){
   const ice=group.getObjectByName('ice');if(ice)ice.scale.y=u.frozen?1:Math.max(.001,(u.freeze||0)/8)
  }else if(belt(u)){
   let crate=group.getObjectByName('parcel')
   if(!crate&&u.cargo){
    crate=new T.Group();crate.name='parcel';group.add(crate)
    const b=new T.Mesh(new T.BoxGeometry(.37,.23,.31),new T.MeshStandardMaterial({color:0xc3914f}));crate.add(b)
    for(let i=0;i<6;i++){
     const top=new T.Mesh(new T.CylinderGeometry(.032,.032,.093,8),new T.MeshStandardMaterial({color:0x35aacd}))
     top.position.set((i%3-1)*.105,.13,i>2?.07:-.07);crate.add(top)
    }
   }
   if(!crate)continue
   crate.visible=!!u.cargo
   if(u.cargo){
    crate.children[0].material.color.setHex(u.cargo.ice?0x8cddff:0xc3914f)
    crate.children[0].scale.y=u.cargo.ice?1.4:1
    for(const cap of crate.children.slice(1))cap.visible=!u.cargo.ice
   }
   if(!u.cargo)continue

   const dest=path.has(u)?path.get(u)||terminal:u
   const offset=new T.Vector3((dest.x-u.x)*u.cargo.time,.643,(dest.z-u.z)*u.cargo.time)
   crate.position.copy(offset.applyAxisAngle(new T.Vector3(0,1,0),-u.r))
  }
 }
}
