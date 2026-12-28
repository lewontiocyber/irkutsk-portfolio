import {overlaps,cell} from './grid.mjs'
const copy=x=>JSON.parse(JSON.stringify(x))
function equal(a,b){
 if(a===b||a==null&&b==null)return true
 if(!a||!b||typeof a!=='object'||typeof b!=='object'||Array.isArray(a)!==Array.isArray(b))return false
 const keys=Object.keys(a).filter(k=>a[k]!==undefined)
 return keys.length===Object.keys(b).filter(k=>b[k]!==undefined).length&&keys.every(k=>Object.hasOwn(b,k)&&equal(a[k],b[k]))
}
const key=c=>[c.x,c.z,c.id.startsWith('wire')].join(':')
const by=(list,id)=>new Map(list.map(x=>[id(x),x]))
const id=u=>u.id
const fields=['closed','spin','mineral','life','slots','frozen','cargo','tray']
const finite=(x,max=1e12)=>Number.isFinite(x)&&Math.abs(x)<=max
const personal=['pack','carry','skills','big','bottle','cup']
const wallet=s=>copy(Object.fromEntries(personal.map(k=>[k,s[k]??null])))
const shape=u=>[u.id,u.sku,u.x,u.y,u.z,u.r]
const strip=u=>{const {branches,out,through,...v}=u;return v}
function snapshot(s){
 return {vehicle:s.industry?.truck>=0?[s.industry.truck,s.industry.x,s.industry.load,s.industry.z,s.industry.yaw||0]:null,money:s.money,sold:s.sold,level:s.level[1],elapsed:s.elapsed,city:!!s.city,phase:!!s.flood,won:!!s.won,part:!!s.part,installed:!!s.installed,seq:s.seq,units:s.units.map(strip),pipes:s.conduits||[]}
}
function patch(old,s){
 const prior=by(old.units,id),lines=by(old.pipes,key),add=[],edit=[],put=[]
 for(const u of s.units){
  const a=prior.get(u.id)
  if(!a){add.push(strip(u));continue}
  prior.delete(u.id)
  const changes={}
  for(const k of fields)if(!equal(a[k],u[k]))changes[k]=[a[k]??null,u[k]??null]
  const dl=(u.litres||0)-(a.litres||0)
  if(dl||Object.keys(changes).length)edit.push([u.id,changes,dl,(u.value||0)-(a.value||0),!!u.clean])
 }
 for(const c of s.conduits||[]){
  const k=key(c),a=lines.get(k)
  if(!equal(a,c))put.push([a||null,c])
  lines.delete(k)
 }
 for(const c of lines.values())put.push([c,null])
 const money=s.money-old.money,sold=s.sold-old.sold,water=old.level-s.level[1]
 if(!money&&!sold&&!water&&!edit.length&&!put.length&&!add.length&&!prior.size)return
 return copy({money,sold,water,edit,put,add,remove:[...prior.keys()],city:!!s.city,phase:!!s.flood})
}
export function shared(f,guest,flood,capacity){
 const g=f.net,items=f.catalog
 let prior,undo,serial=0,waiting=[],received=false,applying=false
 const acks=new Map()
 const pocketKey=f.key.split(':room:')[0]+location.hash+':inventory'
 if(guest)try{
  const saved=JSON.parse(sessionStorage.getItem(pocketKey))
  if(saved?.pack?.bag)Object.assign(g.s,saved)
 }catch{}
 let lastPocket=''
 function persist(){
  if(waiting.length)return
  try{
   const json=JSON.stringify(wallet(g.s))
   if(json!==lastPocket){sessionStorage.setItem(pocketKey,json);lastPocket=json}
  }catch{}
 }
 const checkpoint=()=>{prior=copy(snapshot(g.s));undo=wallet(g.s)}
 // Capture only player changes. Guest simulation predicts animation, never submits automatic income.
 function capture(){
  if(!guest||!received||applying)return
  const p=patch(prior,g.s)
  if(p)waiting.push({n:++serial,p,undo})
  checkpoint()
 }
 if(guest){
  f.requestBeacon=beacon=>{
   if(!received)return 'Подключение к комнате…'
   if(!waiting.some(j=>j.p.beacon)){
    capture()
    waiting.push({n:++serial,p:{beacon,city:!!g.s.city,phase:!!g.s.flood}})
   }
   return 'Синхронизация маяка…'
  }
  const tick=g.tick
  let pendingTime=0
  g.tick=dt=>{
   if(!received)return
   pendingTime+=dt
   if(pendingTime<.05)return
   capture()
   // Replicate flows visually, without spending the host's water twice.
   const before=g.s.level[1],balance=g.s.money,sold=g.s.sold,volume={...g.s.volume},spilled=g.s.spilled
   const state=g.units.map(u=>({...u,tray:u.tray&&{...u.tray}}))
   tick(Math.min(.2,pendingTime));pendingTime=0
   g.s.volume=volume;g.s.spilled=spilled;g.s.level[1]=before;g.s.money=balance;g.s.sold=sold
   g.units.forEach((u,i)=>{
    const prior=state[i]
    for(const k of ['active','mineral','life','clean','tray','frozen','freeze','energy','strokeLeft','handle'])if(!(k in prior))delete u[k]
    Object.assign(u,prior)
   })
   f.sim.syncStorage()
   checkpoint()
  }
  f.save=()=>{capture();persist()}
 }
 function validSlot(slot){
  return slot&&Object.hasOwn(items,slot.id)&&Number.isInteger(slot.count)&&slot.count>0&&slot.count<=25&&finite(slot.litres??0)&&finite(slot.value??0)
 }
 function commit(p){
  const s=g.s
  if(f.cinematic||s.won||!!p.city!==!!s.city||p.phase!==!!s.flood||!finite(p.money)||!finite(p.sold)||p.sold<0||!finite(p.water)||p.water<0||s.level[1]+1e-7<p.water||s.money+p.money< -1e-7)return false
  if(p.money>p.sold*1e5+1e7||p.sold>1e5||p.water>3000.01)return false
  if(![p.edit,p.put,p.add,p.remove].every(Array.isArray))return false
  const units=copy(s.units),lines=by(s.conduits||[],key)
  for(const i of p.remove){
   const j=units.findIndex(u=>u.id===i)
   if(j<0||units[j].slots?.length||units[j].cargo||units[j].frozen)return false
   units.splice(j,1)
  }
  for(const u of p.add){
   const r=items[u.sku]
   if(!Object.hasOwn(items,u.sku)||!r.kind||u.kind!==r.kind||!Number.isSafeInteger(u.id)||!finite(u.x,91)||!finite(u.z,61)||!finite(u.y,14)||!finite(u.r)||units.some(b=>b.id===u.id||overlaps(u,b)))return false
   units.push({id:u.id,sku:u.sku,kind:u.kind,x:u.x,y:u.y,z:u.z,r:u.r,cost:r.cost*10,litres:0,value:0,energy:finite(u.energy,72000)?u.energy:undefined})
  }
  for(const [a,b] of p.put){
   const k=key(b||a)
   const present=lines.get(k)
   if(!equal(present,a)&&!(present&&a&&b&&present.id===a.id&&b.id===a.id&&b.closed!==a.closed))return false
   if(!b){lines.delete(k);continue}
   if(!['pipe','wire'].includes(items[b.id]?.sub)||!finite(b.x,91)||!finite(b.y,14)||!finite(b.z,61)||![0,1,2,3].includes(b.r)||units.some(u=>!u.sku?.startsWith('conveyor')&&overlaps(b,u,cell)))return false
   lines.set(k,b)
  }

  for(const [i,d,l,v,clean] of p.edit){
   const u=units.find(x=>x.id===i)
   if(!u||!finite(l)||!finite(v)||u.litres+l< -1e-6||u.litres+l>f.sim.cap(u)+1e-6)return false
   if(l){
    u.value=Math.max(0,u.value+v);u.litres=Math.max(0,u.litres+l);u.clean=!!clean&&u.litres>1e-8
   }
   for(const [k,[before,next]] of Object.entries(d)){
    if(!fields.includes(k))return false
    if(k==='slots'&&(!Array.isArray(next)||next.length>16||!next.every(validSlot)))return false
    if(k==='mineral'&&next&&(u.kind==='filter'?items[next]?.sub!=='cartridge':u.sku!=='bottling_line'||!String(next).startsWith('mineral_')||!Object.hasOwn(items,next)))return false
    if(k==='life'&&next!=null&&(!finite(next,1800)||next<0))return false
    if(k==='slots'&&!equal(u.slots||[],before||[]))return false
    if(k==='mineral'&&!equal(u[k],before))return false
    if(k==='cargo'){
     if(u[k]&&!before||!u[k]&&before)return false
     if(before&&(u[k].litres!==before.litres||u[k].value!==before.value||!!u[k].ice!==!!before.ice))return false
     if(next&&(!finite(next.value)||next.value<0||!finite(next.litres,320)||next.litres<=0))return false
    }
    if(['frozen','tray'].includes(k)&&!u[k]&&before)return false
    if(next==null)delete u[k];else u[k]=next
   }
  }
  s.money=Math.max(0,s.money+p.money);s.sold+=p.sold;s.level[1]=Math.max(0,s.level[1]-p.water)
  const rebuild=p.add.length||p.remove.length||p.put.length
  if(rebuild){s.units=units;s.conduits=[...lines.values()];f.refresh()}
  else if(p.edit.length){
   for(const [i,d] of p.edit){
    const u=s.units.find(a=>a.id===i),v=units.find(a=>a.id===i)
    for(const k of Object.keys(d))if(!(k in v))delete u[k]
    Object.assign(u,v)
   }
   f.line.rebuild()
  }
  f.save();return true
 }
 function beaconAction(p,pos){
  const s=g.s,lens=p.beacon==='lens'
  if(f.cinematic||s.won||!!p.city!==!!s.city||!!s.flood!==p.phase||!Array.isArray(pos))return false
  const point=f.props.find(d=>d.p.kind===(lens?'part':'finish'))?.model.position
  if(!point||!(Math.hypot(pos[0]-point.x,pos[2]-point.z)<3.6&&Math.abs(pos[1]-point.y)<2.8))return false
  if(lens){
   if(!g.gate)return false
   s.part=true
  }else{
   if(!s.part||s.level[1]>1e-6)return false
   if(p.beacon==='install'&&s.installed)return true
   if(p.beacon!==(s.installed?'ignite':'install'))return false
   g.use({kind:'finish'})
  }
  f.save();return true
 }
 function submit(who,job,pos){
  if(!job||!Number.isSafeInteger(job.n))return
  const last=acks.get(who)
  if(last&&job.n<=last.n)return
  let ok=false
  try{ok=job.p.beacon?beaconAction(job.p,pos):commit(job.p)}catch{}
  acks.set(who,{n:job.n,ok})
 }
 function accept(data,ack){
  const s=g.s
  if(!Array.isArray(data.units)||!Array.isArray(data.pipes)||!finite(data.money)||!finite(data.level)||!finite(data.elapsed)||!finite(data.sold))return
  if(data.units.some(u=>!Object.hasOwn(items,u.sku)||!finite(u.x,91)||!finite(u.y,14)||!finite(u.z,61)||u.slots&&!u.slots.every(validSlot)))return
  capture()
  if(waiting.length){
   if(ack?.n!==waiting[0].n)return
   if(waiting[0].p.beacon){
    const {phase,city,beacon:step}=waiting.shift().p
    const complete=data.won||!!city!==!!data.city||phase!==data.phase||(step==='lens'&&data.part)||(step==='install'&&data.installed)
    if(data.won||!!city!==!!data.city||phase!==data.phase)f.msg('Маяк зажжён')
    else if(!ack.ok&&!complete)f.msg('Подойди ближе и проверь состояние маяка')
    else if(step!=='ignite')f.msg(step==='lens'?'Команда получила линзу':'Линза установлена · E зажечь')
   }else if(!ack.ok){
    Object.assign(s,waiting[0].undo);waiting=[];f.cancel();f.msg('Действие отменено · инвентарь восстановлен')
   }else waiting.shift()
   if(waiting.length)return
  }
  applying=true
  try{
   if(data.phase&&(!s.flood||data.city&&!s.city))flood(!!data.city)
   s.city=!!data.city
   s.flood=data.phase;capacity()
   for(const k of ['money','sold','elapsed','part','installed','won'])s[k]=data[k]
   s.level[1]=data.level
   const car=data.vehicle
   if(s.industry){
    if(s.city&&Array.isArray(car)&&[0,1,2].includes(car[0])&&finite(car[1],90)&&finite(car[2],600000)){
     Object.assign(s.industry,{truck:car[0],x:car[1],load:car[2],z:finite(car[3],61)?car[3]:54,yaw:finite(car[4])?car[4]:0})
    }else s.industry.truck=-1
   }
   const rebuild=!equal(s.units.map(shape),data.units.map(shape))||!equal(s.conduits,data.pipes)
   if(rebuild){
    s.units=copy(data.units);s.conduits=copy(data.pipes);f.refresh()
   }else{
    for(const [i,u] of s.units.entries()){
     const v=data.units[i]
     for(const k of fields)if(!(k in v))delete u[k]
     Object.assign(u,v);if(v.slots)u.slots=copy(v.slots)
    }
    f.sim.syncStorage()
   }
   received=true;checkpoint();persist()
  }finally{applying=false}
 }
 return {submit,accept,acks,snapshot:()=>snapshot(g.s),job(){
  capture()
  if(waiting.length)return {n:waiting[0].n,p:waiting[0].p}
 }}
}
