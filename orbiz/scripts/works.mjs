import * as T from 'three'
import {kit,group} from './props.mjs'
// cost, capacity per cycle, seconds, multiplier, input power, paint
export const recipes=[
 ['Дистиллятор',180,5,6,1.4,260,0x65bfe9],
 ['Сатуратор газировки',440,16,9,1.8,480,0x34baba],
 ['Пресс лимонада',980,40,12,2.1,730,0xffc33e],
 ['Миксер энергетиков',2100,75,14,2.6,1550,0xe75047],
 ['Паровая турбина',5100,300,18,1.55,1200,0xb4bfcd],
 ['Электролизёр',12000,500,24,3.8,4200,0x7387fd]
]
export function register(items,icons){
 recipes.forEach(([title,cost,cap,seconds,mult,watts,c],i)=>{
  const id='works_'+i
  items[id]={title,cost,cap,seconds,mult,watts,icon:id,kind:'tank',tab:'works',sub:'processing',process:true}
  const color='#'+c.toString(16).padStart(6,'0')
  icons[id]='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="72" height="72"><rect x="4" y="52" width="64" height="9" rx="3" fill="#758694"/><rect x="10" y="16" width="52" height="36" rx="9" fill="'+color+'"/><text x="36" y="42" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="21">0'+(i+1)+'</text></svg>')
 })
}
export function machine(id){
 const i=+id.slice(6),c=recipes[i][6],root=new T.Group(),body=kit(root),{box,tube,ball}=body
 const ink=0x203445,steel=0xaac2ca
 box(ink,0,.1,0,1.89,.2,1.31)
 for(const x of [-.78,.78]){box(steel,x,.46,0,.16,.53,1.1);tube(0x348ab7,x,.37,0,.145,.43,0,0,Math.PI/2)}
 box(ink,.55,.72,.44,.53,.42,.3);box(c,.55,.74,.598,.34,.19,.02)
 const axle=group(root,0,.89,0),motion=kit(axle)
 if(i===0){
  tube(steel,-.4,.74,0,.32,1.02);ball(c,-.4,1.22,0,.33,.32,.33)
  for(let n=0;n<6;n++)tube(0xbf7144,.33,.43+n*.15,0,.24,.086)
  tube(steel,.33,.92,0,.12,1.11);box(steel,0,1.43,0,.8,.1,.11)
 }else if(i===1){
  for(const x of [-.48,0,.48]){tube(c,x,.76,0,.21,1);ball(steel,x,1.23,0,.21,.23,.21);tube(ink,x,1.5,0,.07,.17)}
 }else if(i===2){
  for(const x of [-.58,.58])box(steel,x,1,0,.11,1.6,.16)
  box(c,0,1.74,0,1.42,.25,.64);tube(c,0,.44,0,.47,.47)
  motion.tube(steel,0,.39,0,.1,.7);motion.tube(ink,0,0,0,.42,.11)
 }else if(i===3){
  tube(c,0,.61,0,.56,.81)
  for(const y of [.35,.96])tube(ink,0,y,0,.58,.09)
  for(let n=0;n<4;n++)motion.box(steel,0,.28,0,.96,.095,.086,0,n*.79)
 }else if(i===4){
  tube(steel,0,.9,0,.67,.95,Math.PI/2);tube(ink,0,.9,.493,.58,.04,Math.PI/2)
  for(let n=0;n<5;n++)motion.box(c,0,0,.54,1.02,.089,.056,0,0,n*.628)
 }else{
  for(let n=0;n<10;n++)box(n%2?steel:c,(n-4.5)*.136,.85,0,.088,1.22,.72)
  for(const y of [.36,1.27])box(ink,0,y,.38,1.52,.077,.066)
 }
 if(i<2||i===5)motion.box(c,0,.67,0,1.46,.06,.12)
 motion.finish();axle.name='processRotor';body.finish();return root
}
export function operate(f,items){
 const g=f.net,old=g.tick.bind(g),status=g.status.bind(g)
 g.status=u=>{
  const r=items[u.sku]
  if(!r?.process)return status(u)
  return r.title+' · '+(u.litres<r.cap-1e-6?'Вход '+Math.floor(u.litres)+' / '+r.cap+' л':!f.sim.fraction(u)?'Нужно '+r.watts+' Вт':'Автосбыт · '+Math.floor((u.freeze||0)*100)+'%')
 }
 g.tick=dt=>{
  old(dt)
  if(dt<=0||g.s.won||f.guest)return
  for(const u of g.units){
   const r=items[u.sku]
   if(!r?.process||u.litres<r.cap-1e-6)continue
   const power=f.sim.fraction(u)
   if(!power)continue
   u.freeze=(u.freeze||0)+dt*power/r.seconds
   const a=f.units.get(u)?.group.getObjectByName('processRotor')
   if(a){
    if(u.sku==='works_2')a.position.y=.99+.24*Math.cos(u.freeze*6.283)
    else if(u.sku==='works_4')a.rotation.z+=dt*6
    else a.rotation.y+=dt*3
   }
   if(u.freeze<1)continue
   g.s.money+=u.value*r.mult;g.s.sold+=u.litres
   u.value=u.litres=u.freeze=0
  }
 }
}
