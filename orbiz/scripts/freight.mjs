import * as T from 'three'
import {adjacent,atInlet,dock} from './grid.mjs'
const belt=u=>u?.sku==='conveyor'||u?.sku==='conveyor_conduit'
const terminal={x:dock.x,z:47.55}
export function plan(units){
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
 const parcel=()=>['ice_block','bottle_crate'].includes(inv.slot()?.id)
 f.beltHint=u=>atInlet(u)?'Стыковка с приёмкой':[...path.keys()].some(b=>adjacent(b,u))?'К приёмке':'Веди к роликам «Приём груза»'
 const canShip=u=>path.has(u)&&!u.cargo
 function outlet(machine){
  let fallback
  for(const b of path.keys())if(adjacent(b,machine)){
   if(!b.cargo)return b
   fallback=b
  }
  return fallback
 }
 f.refresh=()=>{refresh();path=plan(g.units)}
 function pay(cargo){
  g.s.sold+=cargo.litres;g.s.money+=cargo.value
 }
 g.status=u=>{
  if(belt(u)){
   if(u.cargo)return (path.has(u)?'В пути':'Лента разорвана')+' · E забрать'
   return !path.has(u)?'Соедини с приёмкой':parcel()?'E · отправить груз':'К приёмке'
  }
  if(u.frozen||u.sku==='bottling_line'&&u.tray?.count===12){
   const b=outlet(u)
   return (b?'Очередь на ленту':'Нет пути к приёмке')+' · E забрать'
  }
  return status(u)
 }
 g.tick=dt=>{
  tick(dt)
  if(!dt||g.s.won||f.guest)return
  const waiting=new Map()
  for(const [u,next] of path){
   if(!u.cargo)continue
   if(!next){
    u.cargo.time=(u.cargo.time||0)+dt*1.35
    if(u.cargo.time>=1){pay(u.cargo);delete u.cargo}
    continue
   }
   if(next.cargo)continue
   if(!waiting.has(next))waiting.set(next,[])
   waiting.get(next).push(u)
  }
  for(const [next,choices] of waiting){
   // Reserve one destination at a merge. No second crate moves into an occupied cell.
   const u=choices.find(v=>v.cargo.time>0)||choices[(choices.indexOf(lastSource.get(next))+1)%choices.length]
   u.cargo.time=Math.min(1,(u.cargo.time||0)+dt*1.35)
   if(u.cargo.time<1)continue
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
    const b=outlet(u)
    if(b&&!b.cargo){b.cargo=u.frozen;delete u.frozen}
   }
  }
  for(const u of g.units)if(u.sku==='bottling_line'&&u.tray?.count===12){
   const b=outlet(u)
   if(b&&!b.cargo){
    b.cargo={litres:120,value:u.tray.value,time:0};u.tray.count=u.tray.value=0
   }
  }
 }
 const use=f.use
 f.use=r=>{
  if(f.ghost||g.s.won||inv.hammer()||f.transferJob||f.line.selected())return use(r)
  const u=f.closest(r)
  if(belt(u)&&parcel()){
   if(!canShip(u))return f.msg(u.cargo?'Лента занята':'Соедини ленту с приёмкой')
   const item=inv.slot()
   u.cargo={ice:item.id==='ice_block',litres:item.litres,value:item.value,time:0}
   inv.consume();f.save();return f.msg('Груз отправлен')
  }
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
   const dest=path.get(u)||terminal
   let arrow=group.getObjectByName('routeArrow')
   if(!arrow){
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute([-.119,0,-.106,0,0,.129,.119,0,-.106,0,0,-.033],3))
    geo.setIndex([0,1,3,3,1,2])
    arrow=new T.Mesh(geo,new T.MeshBasicMaterial({side:T.DoubleSide}))
    arrow.name='routeArrow';group.add(arrow)
   }
   const valid=path.has(u)
   arrow.material.color.setHex(valid?0x56ffcf:0xff6939)
   arrow.rotation.y=valid?Math.atan2(dest.x-u.x,dest.z-u.z)-(u.r||0):0
   const phase=valid?((g.s.elapsed||0)*1.35%1-.5)*.24:0
   arrow.position.set(Math.sin(arrow.rotation.y)*phase,.496,Math.cos(arrow.rotation.y)*phase)
   arrow.visible=!u.cargo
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

   const t=valid?u.cargo.time||0:0
   const x=(dest.x-u.x)*t,z=(dest.z-u.z)*t,a=u.r||0
   crate.position.set(x*Math.cos(a)-z*Math.sin(a),.633+(valid&&!path.get(u) ? .153*t : 0),x*Math.sin(a)+z*Math.cos(a))
  }
 }
}
