import {adjacent,box} from './grid.mjs'
// Water, sale value and filter grade travel together, including partial transfers.
export function hydraulics(f,items,network,flow){
 const g=f.net,line=f.line,spec=u=>items[u?.sku]||{}
 const cap=u=>(spec(u).cap||g.max)*(tank(u)?(f.industrial?.()||1):1)
 const chest=u=>spec(u).sub==='storage'
 const pump=u=>u.kind==='motor'||u.kind==='hand'
 const tank=u=>!spec(u).process&&u.kind==='tank'&&!chest(u)&&u.sku!=='bottling_line'&&u.sku!=='ice_station'
 const needs=u=>spec(u).process||u.kind==='motor'||u.kind==='filter'||u.sku==='bottling_line'||u.sku==='ice_station'
 const watts=u=>spec(u).watts??(u.kind==='motor'?150:u.kind==='gen'?400:0)
 const powered=f.plantPower=new Set(),sprays=new Map(),routes=new Map()
 const generator=u=>u.sku?.startsWith('power_bank')
 const price=g.price
 const fixed=v=>Math.round(v*1e7)/1e7
 const yieldRate=()=>price*(g.s.sold<80?1:g.s.sold<500?2.2:g.s.sold<2400?3.5:5)
 const gear=()=>g.s.pack?.gear||{}
 const oldSell=g.sell.bind(g)
 g.sell=k=>{
  if(k!=='carry')return oldSell(k)
  const s=g.s
  s.money=fixed(s.money+s.carry*yieldRate()+(s.pack.bonus||0))
  s.sold+=s.carry;s.carry=0;s.pack.bonus=0;s.pack.clean=false
 }
 // Connected tanks share one hydraulic balance. Save only each physical tank's share.
 const pools=new Map(),storage=u=>pools.get(u)||u
 const capacity=u=>pools.get(u)?.capacity??cap(u)
 function sync(p){
  if(!p.members)return
  const level=p.litres/p.capacity,quality=p.value/p.capacity
  for(const u of p.members){
   u.litres=cap(u)*level
   u.value=cap(u)*quality;u.clean=p.clean&&u.litres>1e-8
  }
 }
 function groupTanks(members,footprints){
  pools.clear()
  const pending=new Set(members.filter(tank))
  for(const first of pending){
   const group=[first]
   pending.delete(first)
   for(const a of group)for(const b of pending){
    if(!adjacent(a,b,footprints.get(a),footprints.get(b)))continue
    group.push(b);pending.delete(b)
   }
   if(group.length===1)continue
   const p={members:group,litres:0,value:0,capacity:0}
   for(const u of group){
    pools.set(u,p);p.capacity+=cap(u);p.litres+=u.litres;p.value+=u.value
   }
   p.clean=group.every(u=>!u.litres||u.clean)
   if(!p.clean)p.value=Math.min(p.value,p.litres*yieldRate())
   sync(p)
  }
 }
 function balance(u){
  if(revision!==line.layer.userData.revision)connect()
  return storage(u)
 }
 function take(p,q){
  const value=p.value*(q/p.litres)
  p.litres-=q;p.value-=value
  if(p.litres<1e-8)p.litres=p.value=0
  return value
 }
 function exchange(u,pour){
  const p=balance(u),s=g.s
  if(pour){
   const q=Math.min(s.carry,capacity(u)-p.litres)
   if(q<1e-8)return 0
   const bonus=(s.pack.bonus||0)*(q/s.carry)
   mix(p,q,q*yieldRate()+bonus,s.pack.clean)
   s.pack.bonus=(s.pack.bonus||0)-bonus;s.carry-=q
   if(s.carry<1e-8)s.carry=s.pack.bonus=0
   sync(p);return q
  }
  const q=Math.min(p.litres,g.capacity-s.carry)
  if(q<1e-8)return 0
  collect(q,take(p,q),p.clean);sync(p);return q
 }
 function mix(p,q,value,clean){
  p.clean=!!clean&&(p.litres<1e-8||!!p.clean)
  p.litres+=q
  p.value=p.clean?p.value+value:Math.min(p.value+value,p.litres*yieldRate())
 }
 function collect(q,value,clean){
  const s=g.s,p=s.pack
  p.clean=!!clean&&(s.carry<1e-8||!!p.clean)
  p.bonus=p.clean?(p.bonus||0)+Math.max(0,value-q*yieldRate()):0
  s.carry+=q
 }
 const available=u=>pump(u)?!u.closed&&g.waterDistance(u)<=g.range.reach&&g.s.level[1]>.0000001:storage(u).litres>1e-7
 const connected=a=>line.edges.get(a)||[]
 function paths(a,source=a,path=[],seen=new Set()){
  if(seen.has(a))return []
  const visited=new Set(seen);visited.add(a)
  const out=[]
  for(const {b,run} of connected(a)){
   if(run===path.at(-1)?.run||storage(b)===storage(source)||seen.has(b)||chest(b))continue
   const next=[...path,{a,b,run}]
   if(b.kind==='filter')out.push(...paths(b,source,next,visited))
   else if(b.kind==='tank'||b.kind==='sale')out.push({to:b,path:next})
  }
  if(line.leaks.has(a))out.push({leak:line.leaks.get(a),path})
  else if(a===source&&pump(a)&&!connected(a).length&&!line.capped.has(a))out.push({leak:{pump:a},path})
  return out
 }
 // Recompute connectivity on placement, removal or valve changes, not on every frame.
 let revision=-1
 const circuits=[]
 function connect(){
  network.clear();routes.clear();circuits.length=0
  const members=g.units,footprints=new Map(members.map(u=>[u,box(u)]))
  groupTanks(members,footprints)
  for(const u of members)if(pump(u)||tank(u))routes.set(u,paths(u))
  const cables=new Map()
  for(const [x,y] of g.s.cables||[])for(const [a,b] of [[x,y],[y,x]]){
   if(!cables.has(a))cables.set(a,new Set())
   cables.get(a).add(b)
  }
  for(const u of members){
   if(network.has(u))continue
   const group=[u],grid={supply:0,load:0,capacity:0,banks:[],sources:[]}
   network.set(u,grid);circuits.push(grid)
   for(const a of group){
    if(a.kind==='gen'){
     if(generator(a)){a.energy??=72000;grid.banks.push(a)}
     else grid.sources.push(a)
    }
    for(const b of members)if(!network.has(b)&&(adjacent(a,b,footprints.get(a),footprints.get(b))||cables.get(a.id)?.has(b.id))){
     group.push(b);network.set(b,grid)
    }
   }
  }
  revision=line.layer.userData.revision
 }
 function grids(dt){
  if(revision!==line.layer.userData.revision)connect()
  powered.clear()
  const rain=f.rain||0
  for(const grid of circuits){
   grid.load=grid.supply=grid.demand=0
   for(const a of grid.sources){
    const k=a.sku==='hand_crank'?+(a.spin>0):a.sku==='solar_panel'?1-.72*rain:a.sku?.includes('wind')?1+.7*rain:1
    a.output=Math.round(watts(a)*k);grid.supply+=a.output
   }
   grid.capacity=grid.supply+grid.banks.reduce((v,b)=>v+Math.min(1200,b.energy/dt),0)
  }
 }
 // Request power once per device even when several branches use the same filter.
 const requested=new Set()
 function request(u){
  if(!needs(u)||!watts(u)||requested.has(u))return
  requested.add(u);network.get(u).demand+=watts(u)
 }
 function allocate(){
  requested.clear()
  for(const u of g.units)if((spec(u).process&&u.litres>=spec(u).cap-1e-6)||(u.sku==='bottling_line'&&u.litres>=10-1e-7&&(u.tray?.count||0)<12)||(u.sku==='ice_station'&&!u.frozen&&u.litres>=320-1e-7))request(u)
  for(const [u,list] of routes){
   if(!available(u)||u.kind==='hand'&&!u.strokeLeft)continue
   for(const r of list){
    if(!canRun(r))continue
    if([u,...r.path.map(e=>e.b)].some(a=>(a===u||a.kind==='filter')&&needs(a)&&watts(a)>0&&!network.get(a)?.capacity))continue
    request(u)
    for(const {b} of r.path)if(b.kind==='filter')request(b)
   }
  }
  for(const grid of circuits){
   grid.share=grid.demand?Math.min(1,grid.capacity/grid.demand):0
   grid.load=grid.share*grid.demand
  }
  for(const u of requested)if(network.get(u).share>0)powered.add(u)
 }
 function fraction(u){
  if(!needs(u)||!watts(u))return 1
  return powered.has(u)?network.get(u).share:0
 }
 function meter(u){
  const grid=network.get(u)
  if(!grid)return
  if(u.kind==='gen')return {value:grid.load,ratio:grid.demand?grid.share:grid.capacity>0?1:0}
  if(!needs(u)||!watts(u))return
  const idle=!requested.has(u)
  const ratio=idle?Math.min(1,Math.max(0,grid.capacity-grid.load)/watts(u)):grid.share
  return {value:watts(u)*ratio,ratio,idle}
 }
 function settle(dt){
  for(const grid of circuits){
   let need=grid.load-grid.supply
   for(const b of grid.banks){
    const value=need>0?Math.min(need,1200,b.energy/dt):b.sku==='power_bank_charge'?Math.max(need,-1200,(b.energy-72000)/dt):0
    b.energy=Math.max(0,Math.min(72000,b.energy-value*dt));need-=value
   }
  }
 }
 const room=route=>route.to?.kind==='tank'?Math.max(0,capacity(route.to)-storage(route.to).litres):Infinity
 function push(u,r,amount,dt){
  const s=g.s,src=pump(u),t=r.to,filters=r.path.map(e=>e.b).filter(a=>a.kind==='filter')
  let v=Math.min(amount,room(r),src?s.level[1]:storage(u).litres,...filters.map(a=>Math.max(0,((spec(a).lps||2)*(f.industrial?.()||1))*dt*fraction(a)-(a.through||0))))
  if(v<1e-8)return 0
  const clean=filters.length>0||(!src&&storage(u).clean)
  let value=v*yieldRate()
  if(src){
   s.level[1]=Math.max(0,s.level[1]-v);s.volume[u.kind==='motor'?'electric':'manual']+=v;g.speed+=v/dt
  }else{
   value=take(storage(u),v)
  }
  for(const a of filters){
   a.through=(a.through||0)+v;a.loadPct=Math.min(100,Math.round(a.through/(((spec(a).lps||2)*(f.industrial?.()||1))*dt)*100));a.active=true
   const media=items[a.mineral]
   const factor=g.factor+(a.sku==='filter_auto'?1:a.sku==='filter_primitive'?0:2)+(media?.sub==='cartridge'?(media.bonus??1):0)
   if(media?.life&&!f.guest){
    a.life=Math.max(0,(a.life??media.life)-v/((spec(a).lps||2)*(f.industrial?.()||1)))
    if(!a.life)delete a.mineral
   }
   value=Math.max(value,v*yieldRate()*factor)
  }
  if(filters.length&& (src||!storage(u).clean))s.volume.clean+=v
  if(t?.kind==='sale'){
   const q=({water_relay_25:.25,water_relay:.5,water_relay_75:.75,water_relay_100:1})[t.sku]??1
   s.money+=value*(.7+.3*q);s.sold+=v;t.active=true
  }else if(t){
   const dest=storage(t)
   mix(dest,v,value,clean);if(capacity(t)-dest.litres<1e-8)dest.litres=capacity(t)
   t.active=true
  }else{
   const leak=r.leak
   leak.clean=!!clean
   const caught=f.holding&&f.catchOutlet===leak&&f.canCatch?.(leak)?Math.min(v,Math.max(0,g.capacity-s.carry)):0
   if(caught)collect(caught,value*caught/v,clean)
   s.spilled=(s.spilled||0)+v-caught;sprays.set(u,leak);flow.add(leak)
   line.mark(leak.run,r.path.at(-1)?.b||u,leak,clean,v/dt)
  }
  let filtered=!src&&!!storage(u).clean
  for(const {a,b,run} of r.path){
   if(a.kind==='filter')filtered=true
   flow.add(a.id+':'+b.id);line.mark(run,a,b,filtered,v/dt)
  }
  u.active=true
  return v
 }
 const canRun=r=>{
  if(room(r)<=1e-7)return false
  if(['works_1','works_2','works_3','works_5','ice_station','bottling_line'].includes(r.to?.sku)){
   const src=r.path[0]?.a
   if(!r.path.some(e=>e.a.kind==='filter')&&!(tank(src)&&storage(src).clean))return false
  }
  return true
 }
 function run(u,dt){
  if(!available(u))return
  const r=routes.get(u).filter(canRun)
  if(!r.length){if(u.kind==='hand')u.strokeLeft=0;return}
  const specU=spec(u),boost=gear().motor_overdrive?3:gear().motor_boost?2:1
  let amount=(u.kind==='motor'?(specU.lps||g.rate)*boost*fraction(u):f.tankRate)*dt*(f.industrial?.()||1)
  if(u.kind==='hand'){
   if(!u.strokeLeft)return
   amount=Math.min(u.strokeLeft,dt*force(u)*(u.handle>.04?2.05:.95))
  }
  let used=0
  // Divide equally, then reallocate any share that hit a full tank or a flow limit.
  amount=Math.min(amount,pump(u)?g.s.level[1]:storage(u).litres)
  let open=r
  while(open.length&&amount-used>1e-7){
   const share=(amount-used)/open.length,next=[]
   for(const dest of open){
    const moved=push(u,dest,share,dt)
    used+=moved
    if(moved>=share-1e-9)next.push(dest)
   }
   if(next.length===open.length)break
   open=next
  }
  if(u.kind==='hand')u.strokeLeft=Math.max(0,(u.strokeLeft||0)-used)
 }
 const force=u=>(spec(u).crank||5)*(1+.25*(g.s.skills?.strength||0))
 function crank(u){
  if(u.closed||!available(u)||u.handle>0)return false
  if(!(routes.get(u)||paths(u)).some(canRun))return false
  const q=force(u)
  u.strokeLeft=Math.min(q*1.35,(u.strokeLeft||0)+q);u.handle=.44;f.sound('water');return true
 }
 g.pump=(u)=>u.kind==='hand'&&crank(u)?force(u):0
 g.collect=()=>{} // Only the market and a connected relay pay for water.
 g.tick=dt=>{
  if(!dt||g.s.won)return
  const s=g.s;s.elapsed+=dt;g.speed=0;flow.clear();sprays.clear()
  grids(dt);line.resetFlow()
  for(const u of g.units){
   u.active=false;u.through=0
   if(u.spin>0)u.spin=Math.max(0,u.spin-dt)
   if(u.handle>0)u.handle=Math.max(0,u.handle-dt)
  }
  if(!f.guest&&f.remoteHands?.size){
   const now=performance.now()
   for(const [who,input] of f.remoteHands){
    if(input.until<now){f.remoteHands.delete(who);continue}
    const u=g.units.find(u=>u.id===input.id&&u.kind==='hand')
    if(u)crank(u)
   }
  }
  if(f.holding&&f.cranking&&g.units.includes(f.cranking)&&f.closest(3.2,true)===f.cranking)crank(f.cranking)
  if(!f.holding){f.cranking=null;f.catchOutlet=null}
  allocate()
  for(const [u] of routes)if(tank(u))run(u,dt)
  for(const [u] of routes)if(pump(u))run(u,dt)
  for(const [u,p] of pools)if(p.members[0]===u)sync(p)
  settle(dt)
 }
 const show=n=>Math.floor(n+1e-8)
 g.status=u=>{
  const grid=network.get(u)
  if(chest(u))return 'E · ящик '+(u.slots?.length||0)+' / '+(u.sku==='storage_box_m'?16:6)
  if(['ice_station','bottling_line'].includes(u.sku)&&u.litres&&!u.clean)return 'Нужна чистая вода · E слить остаток'
  if(u.sku==='ice_station')return u.frozen?'E · забрать лёд':u.litres<320-1e-7?show(u.litres)+' / 320 л':!powered.has(u)?'Нужно 3500 Вт':'Заморозка '+Math.floor((u.freeze||0)*12.5)+'%'
  if(tank(u)){
   const p=balance(u),s=g.s
   const action=s.carry>=g.capacity-1e-8?'E перелить в бак':s.carry>0?'E набрать · Shift+E перелить':'E набрать'
   return (p.litres>0?(p.clean?'Чистая · ':'Мутная · '):'')+(p.members?'Баков '+p.members.length+' · ':'')+show(p.litres)+' / '+capacity(u)+' л · '+action
  }
  if(u.kind==='gen')return (generator(u)?Math.ceil((u.energy??72000)/720)+'% · ':u.sku==='hand_crank'?'E · ':'')+Math.round(grid?.load||0)+' / '+Math.round(grid?.capacity||0)+' Вт'
  if(u.kind==='filter')return u.active?'Очистка · '+(u.loadPct||0)+'%':!u.out?'Подключи выход':watts(u)&&!grid?.capacity?'Нужно '+watts(u)+' Вт':'Ожидание воды'
  if(u.kind==='sale')return u.active?'Продажа':'Ожидание'
  if(u.closed)return 'Закрыт · открыть'
  if(g.waterDistance(u)>g.range.reach)return 'Далеко от воды'
  if(!g.s.level[1])return 'Сухо'
  const list=routes.get(u)||[]
  if(!list.length)return line.capped.has(u)?'Кран трубы закрыт':'Подключи бак'
  if(!list.some(canRun))return list.some(r=>room(r)>1e-7)?'Для производства нужен фильтр':'Бак полон'
  if(u.kind==='motor'&&!powered.has(u))return 'Недостаточно питания'
  return (u.kind==='hand'?'E · качать':'Работает')+(list.some(r=>r.leak)?' · утечка':'')
 }
 function syncStorage(){
  for(const [u,p] of pools)if(p.members[0]===u){
   p.litres=p.value=0;p.clean=true
   for(const a of p.members){p.litres+=a.litres;p.value+=a.value;if(a.litres&&!a.clean)p.clean=false}
  }
 }
 return {syncStorage,exchange,tank,sprays,crank,watts,fraction,meter,price:yieldRate,cap,chest}
}
