import {overlaps,cell} from './grid.mjs'
const copy=x=>JSON.parse(JSON.stringify(x))
const equal=(x,y)=>JSON.stringify(x)===JSON.stringify(y)
const key=c=>[c.x,c.z,c.id.startsWith('wire')].join(':')
const by=(list,id)=>new Map(list.map(x=>[id(x),x]))
const id=u=>u.id
const fields=['closed','spin','strokeLeft','handle','mineral','life','slots','frozen','cargo','tray']
const finite=(x,max=1e12)=>Number.isFinite(x)&&Math.abs(x)<=max
const personal=['pack','carry','skills','big','bottle','cup']
const wallet=s=>copy(Object.fromEntries(personal.map(k=>[k,s[k]??null])))
const shape=u=>[u.id,u.sku,u.x,u.y,u.z,u.r]
const strip=u=>{const {branches,out,through,...v}=u;return v}
function snapshot(s){
 return {money:s.money,sold:s.sold,level:s.level[1],elapsed:s.elapsed,phase:!!s.flood,won:!!s.won,part:!!s.part,installed:!!s.installed,seq:s.seq,units:s.units.map(strip),pipes:s.conduits||[]}
}
function patch(old,s){
 const prior=by(old.units,id),lines=by(old.pipes,key),add=[],edit=[],put=[]
 for(const u of s.units){
  const a=prior.get(u.id)
  if(!a){add.push(strip(u));continue}
  prior.delete(u.id)
  const changes={}
  for(const k of fields)if(!equal(a[k],u[k]))changes[k]=[a[k]??null,u[k]??null]
  const dl=u.litres-a.litres
  if(dl||Object.keys(changes).length)edit.push([u.id,changes,dl,u.value-a.value,!!u.clean])
 }
 for(const c of s.conduits||[]){
  const k=key(c),a=lines.get(k)
  if(!equal(a,c))put.push([a||null,c])
  lines.delete(k)
 }
 for(const c of lines.values())put.push([c,null])
 const money=s.money-old.money,sold=s.sold-old.sold,water=old.level-s.level[1]
 if(!money&&!sold&&!water&&!edit.length&&!put.length&&!add.length&&!prior.size)return
 return copy({money,sold,water,edit,put,add,remove:[...prior.keys()],phase:!!s.flood})
}
export function shared(f,guest,flood,capacity){
 const g=f.net,items=f.catalog
 let prior,undo,serial=0,waiting=[],received=false,applying=false
 const acks=new Map()
 const pocketKey=f.key+':inventory'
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
  const tick=g.tick
  g.tick=dt=>{
   if(!received)return
   capture()
   tick(dt)
   checkpoint()
  }
  f.save=()=>{capture();persist()}
 }
 function validSlot(slot){
  return slot&&Object.hasOwn(items,slot.id)&&Number.isInteger(slot.count)&&slot.count>0&&slot.count<=25&&finite(slot.litres??0)&&finite(slot.value??0)
 }
 function commit(p){
  const s=g.s
  if(s.won||p.phase!==!!s.flood||!finite(p.money)||!finite(p.sold)||p.sold<0||!finite(p.water)||p.water<0||s.level[1]+1e-7<p.water||s.money+p.money< -1e-7)return false
  if(p.money>p.sold*1e5+1e7||p.sold>1e5||p.water>3000.01)return false
  if(![p.edit,p.put,p.add,p.remove].every(Array.isArray)||p.put.length>1200||p.add.length>48||p.edit.length>48)return false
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
   if(!equal(lines.get(k)||null,a))return false
   if(!b){lines.delete(k);continue}
   if(!['pipe','wire'].includes(items[b.id]?.sub)||!finite(b.x,91)||!finite(b.y,14)||!finite(b.z,61)||![0,1,2,3].includes(b.r)||units.some(u=>overlaps(b,u,cell)))return false
   lines.set(k,b)
  }
  if(units.length>48||lines.size>1200)return false
  for(const [i,d,l,v,clean] of p.edit){
   const u=units.find(x=>x.id===i)
   if(!u||!finite(l)||!finite(v)||u.litres+l< -1e-6||u.litres+l>f.sim.cap(u)+1e-6)return false
   if(l){
    u.value=Math.max(0,u.value+v);u.litres=Math.max(0,u.litres+l);u.clean=!!clean&&u.litres>1e-8
   }
   for(const [k,[before,next]] of Object.entries(d)){
    if(!fields.includes(k))return false
    if(k==='slots'&&(!Array.isArray(next)||next.length>16||!next.every(validSlot)))return false
    if(k==='mineral'&&next&&!Object.hasOwn(items,next))return false
    if(['slots','closed','mineral'].includes(k)&&!equal(u[k]??null,before))return false
    if(['cargo','frozen','tray'].includes(k)&&!u[k]&&before)return false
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
 function submit(who,job){
  if(!job||!Number.isSafeInteger(job.n))return
  const last=acks.get(who)
  if(last&&job.n<=last.n)return
  let ok=false
  try{ok=commit(job.p)}catch{}
  acks.set(who,{n:job.n,ok})
 }
 function accept(data,ack){
  const s=g.s
  if(!Array.isArray(data.units)||data.units.length>48||!Array.isArray(data.pipes)||data.pipes.length>1200||!finite(data.money)||!finite(data.level)||!finite(data.elapsed)||!finite(data.sold))return
  if(data.units.some(u=>!Object.hasOwn(items,u.sku)||!finite(u.x,91)||!finite(u.y,14)||!finite(u.z,61)||u.slots&&!u.slots.every(validSlot)))return
  capture()
  if(waiting.length){
   if(ack?.n!==waiting[0].n)return
   if(!ack.ok){
    Object.assign(s,waiting[0].undo);waiting=[];f.cancel();f.msg('Состояние изменилось. Повтори действие.')
   }else waiting.shift()
   if(waiting.length)return
  }
  applying=true
  try{
   if(data.phase&&!s.flood)flood()
   s.flood=data.phase;capacity()
   for(const k of ['money','sold','elapsed','part','installed','won'])s[k]=data[k]
   s.level[1]=data.level
   const rebuild=!equal(s.units.map(shape),data.units.map(shape))||!equal(s.conduits,data.pipes)
   if(rebuild){
    s.units=data.units;s.conduits=data.pipes;f.refresh()
   }else{
    for(const [i,u] of s.units.entries()){
     const v=data.units[i]
     for(const k of fields)if(!(k in v))delete u[k]
     Object.assign(u,v)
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
