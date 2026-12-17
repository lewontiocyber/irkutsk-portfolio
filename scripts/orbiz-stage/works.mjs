import {Network} from './flow.mjs'
export const titles={hand:'Ручной насос',tank:'Бак',motor:'Электронасос',gen:'Генератор',filter:'Фильтр',sale:'Автосбыт'}
export const types=Object.keys(titles)
export const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z)
const inputs={hand:['tank','filter'],motor:['tank','filter'],filter:['tank'],tank:['sale']}
export class Works extends Network{
 constructor(){super();this.range={reach:16,length:36,power:22}}
 configure(t,p){
  super.configure(t,p)
  if(t==='flowMilestones')this.goalsL=p
  if(t==='flowBottle')this.bottle=p
  if(t==='flowBuild')this.range=p
  if(t==='flowProduct')this.costs[p.kind]=p.cost
 }
 reset(){
  super.reset();Object.assign(this.s,{units:[],seq:0,volume:{manual:0,electric:0,clean:0}})
 }
 get capacity(){return !this.s.big&&this.bottle&&this.s.bottle?this.bottle.n:super.capacity}
 get vessel(){return this.s.big?'Ведро':this.s.bottle&&this.bottle?'Бутылка':'Стакан'}
 get nextSize(){return this.bottle&&!this.s.bottle?{name:'Бутылка',litres:this.bottle.n,cost:this.bottle.cost}:{name:'Ведро',litres:this.large,cost:this.upgrade}}
 get locked(){return !!this.bottle&&!this.s.big&&!this.units.length}
 requirement(kind){
  if(this.locked)return 'После ведра'
  if(!this.goalsL)return ''
  // Retain access to equipment already earned in saves from earlier versions.
  const s=this.s
  if(!s.volume){
   const owns=(...k)=>this.units.some(u=>k.includes(u.kind))
   s.volume={
    manual:owns('motor','gen','filter','sale')?this.goalsL.manual:0,
    electric:owns('filter','sale')?this.goalsL.electric:0,
    clean:owns('sale')?this.goalsL.clean:0
   }
  }
  const stage=(key,label)=>{
   const left=Math.ceil(this.goalsL[key]-s.volume[key]-1e-6)
   return left>0?label+' · ещё '+left+' л':''
  }
  if(['motor','gen','filter','sale'].includes(kind)){
   const hand=stage('manual','Ручной насос')
   if(hand||kind==='motor'||kind==='gen')return hand
   const power=stage('electric','Электронасос')
   if(power||kind==='filter')return power
   return stage('clean','Фильтр')
  }
  return ''
 }
 use(p){
  if(p.kind!=='upgrade'||!this.bottle)return super.use(p)
  const s=this.s,n=this.nextSize
  if(!s.cup||s.carry||s.big)return 'Сначала продай воду'
  if(s.money<n.cost)return 'Не хватает '+Math.ceil(n.cost-s.money)+' ₽'
  s.money-=n.cost
  if(s.bottle)s.big=true
  else s.bottle=true
  return this.vessel+' · '+this.capacity+' л'
 }
 get units(){return this.s.units}
 get height(){return this.top-this.zones[1].depth*(1-this.ratio(1))}
 get gate(){return this.ratio(1)*100<=this.limit}
 disconnect(u){for(const a of this.units)if(a.out===u.id)delete a.out;delete u.out}
 place(kind,position,old){
  if(old){this.disconnect(old);Object.assign(old,position);return old}
  const cost=this.costs[kind]
  if(this.requirement(kind)||!this.s.cup||this.s.money<cost||this.units.length>=48)return
  const u={kind,...position,id:++this.s.seq,cost,litres:0,value:0}
  this.s.money-=cost;this.units.push(u);return u
 }
 remove(u){
  if(!this.units.includes(u))return
  this.disconnect(u);this.collect(u);this.s.money+=u.cost;this.units.splice(this.units.indexOf(u),1)
 }
 collect(u){this.s.money+=u.value;this.s.sold+=u.litres;u.litres=u.value=0}
 next(u){return this.units.find(v=>v.id===u?.out)}
 connect(a,b){
  if(a===b){delete a.out;return 'Выход отсоединён'}
  if(!inputs[a.kind]?.includes(b.kind))return 'Несовместимые порты'
  if(dist(a,b)>this.range.length)return 'Шланг слишком короткий'
  if(this.units.some(v=>v!==a&&v.out===b.id))return 'Вход занят'
  a.out=b.id;return 'Шланг подключён'
 }
 status(u){
  const k=u.kind,n=this.next(u);
  if(k==='gen')return 'Питание · '+this.range.power+' м'
  if(k==='tank')return Math.round(u.litres)+' / '+this.max+' л'+(u.litres>=this.max?' · полон':'')
  if(k==='sale')return this.units.some(v=>v.out===u.id)?'Автосбыт':'Нет входа'
  if(k==='filter')return !n?'Нужен бак':this.units.some(v=>v.out===u.id)?'Цена ×'+this.factor:'Нет входа'
  if(this.waterDistance(u)>this.range.reach)return 'Далеко от воды'
  if(!this.s.level[1])return 'Сухо'
  if(k==='motor'&&!this.units.some(v=>v.kind==='gen'&&dist(u,v)<=this.range.power))return 'Нет питания'
  if(!n)return k==='hand'?'E · качать вручную':'Нет шланга'
  const tank=n.kind==='tank'?n:this.next(n);
  if(!tank)return 'Нужен бак'
  if(tank.litres>=this.max)return 'Бак полон'
  return k==='motor'?'Работает':'E · качать в бак'
 }
 pump(u,amount){
  const state=this.status(u)
  if(!state.startsWith('E ·')&&state!=='Работает')return 0
  const n=this.next(u),t=n?.kind==='filter'?this.next(n):n
  const v=Math.min(amount,this.s.level[1],t?this.max-t.litres:this.capacity-this.s.carry)
  if(v<=0)return 0
  this.s.level[1]-=v
  if(this.goalsL&&t){
   this.s.volume[u.kind==='hand'?'manual':'electric']+=v
   if(n!==t)this.s.volume.clean+=v
  }
  if(t){t.litres+=v;t.value+=v*this.price*(t===n?1:this.factor)}
  else this.s.carry+=v
  return v
 }
 tick(dt){
  const s=this.s;this.speed=0
  if(s.won||!dt)return
  s.elapsed+=dt
  for(const u of this.units){
   u.active=false
   if(u.kind==='tank'&&this.next(u)&&u.litres){this.collect(u);u.active=true}
  }
  for(const u of this.units)if(u.kind==='motor'){
   const v=this.pump(u,dt*this.rate)
   if(v){this.speed+=v/dt;u.active=true;const n=this.next(u);if(n.kind==='filter')n.active=true}
  }
 }
}
