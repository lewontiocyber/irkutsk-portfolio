import {fleet,options,mods,prize} from './program.mjs'
export function wallet(storage,key){
 const fresh=()=>({coins:Math.round(options.coins),ready:0,levels:[0,0,0],total:0,stock:fleet.map((_,i)=>i===0?Math.round(options.stock):0),home:0,selected:0})
 const data=fresh(),backup=key+".previous"
 const valid=(v,max=1e9)=>Number.isInteger(v)&&v>=0&&v<=max
 try{
  const p=JSON.parse(storage.getItem(key))
  if(p){
   if(p.stock?.length===4&&fleet.length===8&&key==='orbiz.district.coins.1'){
    const map=[0,2,4,6],old=p.stock
    p.stock=fleet.map((_,i)=>old[map.indexOf(i)]??0)
    p.selected=map[p.selected]??0
   }
   for(const [k,max] of [['ready',1e13],['coins',1e9],['total',1e9],['selected',fleet.length-1],['home',3]])if(valid(p[k],max))data[k]=p[k]
   for(const [k,n,max] of [['stock',fleet.length,1e6],['levels',3,5]])if(Array.isArray(p[k])&&p[k].length===n&&p[k].every(v=>valid(v,max)))data[k]=p[k]
  }
 }catch{}
 function save(){try{storage.setItem(key,JSON.stringify(data))}catch{data.volatile=true}}
 function cost(i){return Math.round(mods[i].price*2**data.levels[i])}
 function price(i){return i===0&&data.coins<fleet[0].cost&&!data.stock.some(Boolean)?0:fleet[i].cost}
 function order(kind,i){
  let costNow
  if(kind==='pick'){if(!fleet[i]||!data.stock[i])return false;data.selected=i;save();return true}
  if(kind==='fleet'&&fleet[i])costNow=price(i)
  else if(kind==='home'&&i===data.home&&decor[i])costNow=decor[i][2]
  else if(kind==='mods'&&data.levels[i]<mods[i].cap)costNow=cost(i)
  else return false
  if((costNow===0&&data.ready>Date.now())||data.coins<costNow)return false
  data.coins-=costNow
  if(costNow===0)data.ready=0
  if(kind==='fleet'){data.stock[i]++;data.selected=i}
  if(kind==='home')data.home++
  if(kind==='mods')data.levels[i]++
  save();return true
 }
 function reward(name){
  const r=prize(name)
  if(!r||fleet[data.selected].rank<r.rank)return 0
  return Math.round(r.coins*(1+mods[2].step/100*data.levels[2]))
 }
 function spend(){
  if(!data.stock[data.selected])return
  data.stock[data.selected]--
  if(price(0)===0)data.ready=Date.now()+options.wait*1000
  save()
 }
 function credit(coins){data.coins=Math.round(Math.max(0,Math.min(1e9,data.coins+coins)));save()}
 function pay(coins){data.total++;credit(coins)}
 function restart(undo=false){
  try{
   const previous=storage.getItem(backup)
   if(undo&&!previous)return false
   storage.setItem(backup,JSON.stringify(data))
   try{storage.setItem(key,undo?previous:JSON.stringify(fresh()))}
   catch(e){if(previous)storage.setItem(backup,previous);else storage.removeItem(backup);throw e}
   return true
  }catch{return false}
 }
 function canUndo(){try{return !!storage.getItem(backup)}catch{return false}}
 return {restart,canUndo,data,cost,price,order,reward,spend,pay,credit}
}