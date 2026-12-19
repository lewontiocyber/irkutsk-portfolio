import {routing} from './routing.mjs'
import * as T from 'three'
import {equipment} from './equipment.mjs'
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z)
const vec=u=>new T.Vector3(u.x,u.y,u.z)
export function utilities(f,items,equipped,hint,target,inv){
 const g=f.net,w=f.w,spec=u=>items[u?.sku]||{},gear=()=>g.s.pack?.gear||{}
 const charged=u=>u.sku?.startsWith('power_bank')
 const watts=u=>spec(u).watts??(u.kind==='motor'?150:u.kind==='gen'?400:0)
 const limit=t=>spec(t).cap||g.max
 const wires=()=>g.s.cables??=[]
 const by=id=>g.units.find(u=>u.id===id)
 const outlets=u=>[u.out,...(u.branches||[])].map(by).filter(Boolean)
 const consumers=u=>u.sku==='bottling_line'||u.kind==='motor'||u.kind==='filter'&&watts(u)
 const incoming=u=>g.units.filter(v=>outlets(v).includes(u))
 const paths=u=>outlets(u).flatMap(n=>n.kind==='filter'?outlets(n).map(t=>[n,t]):[[null,n]])
 let network=new Map(),powered=new Set(),flow=new Set(),current=null
 f.plantPower=powered
 const preview=f.preview.bind(f),refresh=f.refresh.bind(f),disconnect=g.disconnect.bind(g)
 const model=u=>u?.sku&&items[u.sku]?.kind?equipment(u.sku):null
 f.preview=(k,u)=>{
  preview(k,u)
  const m=model(u||{sku:equipped()?.id})
  if(m){f.ghost.removeFromParent();f.ghost=m;m.traverse(c=>{if(c.isMesh)c.material=f.previewMaterial});f.root.add(m)}
 }
 f.refresh=()=>{
  
  refresh()
  for(const [u,v] of f.units){
   const m=model(u);if(!m)continue
   const size=new T.Box3().setFromObject(m).getSize(new T.Vector3())
   const h=Math.min(size.y,2.4),r=Math.max(.16,Math.min(.95,Math.max(size.x,size.z)*.46))
   v.body.setTranslation({x:u.x,y:u.y+h/2,z:u.z},true)
   const collider=v.body.collider(0);collider.setHalfHeight(h/2);collider.setRadius(r)
   v.group.removeFromParent();m.position.copy(u);m.rotation.y=u.r||0;v.group=m;f.root.add(m)
   v.tag.position.y=u.y+h+.33
  }
  line.rebuild()
 }
 g.disconnect=u=>{
  disconnect(u);delete u.branches
  for(const v of g.units)if(v!==u){
   v.branches=(v.branches||[]).filter(id=>id!==u.id)
   if(!v.out&&v.branches.length)v.out=v.branches.shift()
  }
  g.s.cables=wires().filter(pair=>!pair.includes(u.id))
 }
 const line=routing(f,items,inv,hint,network,flow)
 f.line=line
 function power(dt){
  network.clear();powered.clear();flow.clear()
  const members=g.units.filter(u=>u.kind==='gen'||consumers(u))
  const seen=new Set()
  for(const u of members){
   if(seen.has(u))continue
   const group=[u];seen.add(u)
   for(const a of group)for(const b of members){
    if(seen.has(b))continue
    if(((a.kind==='gen'||b.kind==='gen')&&dist(a,b)<=3.35)||wires().some(pair=>pair.includes(a.id)&&pair.includes(b.id))){
     seen.add(b);group.push(b)
    }
   }
   const banks=group.filter(charged)
   const supply=group.filter(a=>a.kind==='gen'&&!charged(a)).reduce((n,a)=>n+(a.sku==='hand_crank'&&!(a.spin>0)?0:watts(a)),0)
   for(const a of banks)a.energy??=72000
   const capacity=supply+banks.reduce((v,a)=>v+Math.min(1200,a.energy/Math.max(.001,dt)),0)
   const grid={supply,capacity,load:0,banks}
   for(const a of group)network.set(a,grid)
  }
  for(const u of g.units)if(u.kind==='motor'||u.kind==='hand'&&f.lever===u&&(f.stroke>0||dt===0)){
   if(g.waterDistance(u)>g.range.reach||!g.s.level[1])continue
   for(const [filter,tank] of paths(u)){
    if(tank.litres>=limit(tank)-1e-8)continue
    const needs=[u,filter].filter(a=>a&&consumers(a)&&!powered.has(a)),loads=new Map()
    for(const a of needs){const grid=network.get(a);loads.set(grid,(loads.get(grid)||0)+watts(a))}
    if([...loads].some(([grid,q])=>grid.load+q>grid.capacity+.001))continue
    for(const a of needs){powered.add(a);network.get(a).load+=watts(a)}
   }
  }
  for(const u of members)if(u.sku==='bottling_line'&&u.litres>=10-1e-7&&(u.tray?.count||0)<12){
   const grid=network.get(u)
   if(grid.load+watts(u)<=grid.capacity+.001){grid.load+=watts(u);powered.add(u)}
  }
  for(const grid of new Set(network.values())){
   let need=grid.load-grid.supply
   for(const b of grid.banks){
    const v=need>=0?Math.min(need,1200):b.sku==='power_bank_charge'?Math.max(need,-1200,(b.energy-72000)/Math.max(.001,dt)):0
    b.energy=Math.max(0,Math.min(72000,b.energy-v*dt));need-=v
   }
  }
 }
 const can=u=>!consumers(u)||powered.has(u)
 const status=g.status.bind(g),tick=g.tick.bind(g),pump=g.pump.bind(g),next=g.next.bind(g)
 g.next=u=>current&&u===current.source?current.filter||current.tank:current&&u&&u===current.filter?current.tank:next(u)
 g.status=u=>{
  const grid=network.get(u)
  if(u.kind==='gen')return (charged(u)?Math.ceil((u.energy??72000)/720)+'% · ':u.sku==='hand_crank'?'E · ':'')+Math.round(grid?.load||0)+' / '+Math.round(grid?.capacity||0)+' Вт'
  if(['hand','motor'].includes(u.kind)){
   if(g.waterDistance(u)>g.range.reach)return 'Далеко от воды'
   if(!g.s.level[1])return 'Сухо'
   if(!u.out)return u.kind==='hand'?'E · качать вручную':'Проложи трубу'
   const open=paths(u).filter(([,t])=>t.litres<limit(t)-1e-8)
   if(!open.length)return paths(u).length?'Бак полон':'Нужен бак'
   if(!can(u))return 'Питание '+Math.round((grid?.capacity||0)-(grid?.load||0))+' / '+watts(u)+' Вт'
   if(!open.some(([a])=>!a||can(a)))return 'Нет питания фильтра'
   return u.kind==='hand'?'E · качать в бак':'Работает'
  }
  if(u.kind==='filter'&&watts(u)&&!can(u))return 'Нужно '+watts(u)+' Вт'
  return status(u)
 }
 g.pump=(u,amount)=>{
  if(u.kind==='hand'&&u.out){f.lever=u;power(0)}
  if(!u.out)return pump(u,amount)
  if(!can(u))return 0
  const destinations=paths(u).filter(([a,t])=>(!a||can(a))&&t.litres<limit(t)-1e-8)
  let total=0
  for(const [filter,tank] of destinations){
   current={source:u,filter,tank}
   try{
    const v=pump(u,amount/destinations.length)
    if(v){total+=v;flow.add(u.id+':'+(filter||tank).id);if(filter){flow.add(filter.id+':'+tank.id);filter.active=true}}
   }finally{current=null}
  }
  return total
 }
 g.tick=dt=>{
  if(dt&&!g.s.won){
   power(dt)
   for(const u of g.units)if(u.spin)u.spin=Math.max(0,u.spin-dt)
  }
  tick(dt)
 }
 const remove=g.remove.bind(g)
 g.remove=u=>{
  if(u.sku==='power_bank')u.cost=Math.floor(u.cost*Math.min(1,(u.energy??72000)/72000))
  remove(u)
 }
 const use=f.use
 f.use=r=>{
  const u=f.closest(r)
  if(!inv.slot()&&!f.ghost&&u?.sku==='hand_crank'){u.spin=5;return f.msg('Генератор · 5 с')}
  use(r)
 }
 const draw=f.draw
 f.draw=(dt,paused)=>{
  draw(dt,paused)
  for(const child of f.root.children)if(child!==line.layer&&child.children[0]?.geometry?.type==='TubeGeometry'&&child.children[0].geometry.parameters.radius===.075)child.visible=false
  for(const [u,{group,tag}] of f.units){
   const rotor=group.getObjectByName('rotor'),bar=group.getObjectByName('charge')
   if(rotor)rotor.rotation.z+=dt*(u.sku==='wind_turbine'?2.4:1.55)
   if(bar)bar.scale.x=Math.max(.001,(u.energy??72000)/72000)
   if(!tag.custom&&spec(u).title){const update=tag.update;tag.update=(_,value)=>update(spec(u).title,value);tag.custom=true}
  }
  if(paused||g.s.won)return
  if(f.ghost)hint.textContent=(items[equipped()?.id]?.title||'Установка')+' · '+(f.spot().error||'E поставить')+' · R поворот'
  else if(performance.now()>f.until&&f.closest(3.2,true)&&!hint.textContent.includes('ЛКМ'))hint.textContent='E действие · 0 молоток'
  line.draw()
  inv.prompt()
 }
 f.refresh()
}
