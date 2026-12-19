// The bottler takes a tank input. Only its output tray can be collected or sold.
export function bottling(f,items,inv,price){
 const g=f.net,collect=g.collect.bind(g),status=g.status.bind(g),tick=g.tick.bind(g)
 const isLine=u=>u?.sku==='bottling_line'
 const tray=u=>u.tray??={count:0,value:0,progress:0}
 const powered=u=>f.plantPower?.has(u)
 function sell(u){
  const t=tray(u)
  if(!t.count)return
  const value=t.value
  g.s.money+=value;g.s.sold+=t.count*10
  t.count=t.value=0
  return value
 }
 g.collect=u=>{
  if(!isLine(u))return collect(u)
  if(tray(u).count===12&&g.next(u))sell(u)
 }
 g.status=u=>{
  if(!isLine(u))return status(u)
  const t=tray(u)
  if(t.count===12)return 'E · продать 12 бутылок'
  if(u.litres<10-1e-7)return t.count?'E · продать '+t.count+' шт.':'Вода '+Math.floor(u.litres)+'/10 л'
  if(!powered(u))return 'Нужно '+items[u.sku].watts+' Вт'
  return 'Розлив '+t.count+'/12'+(u.mineral?' · ×'+items[u.mineral].mult:'')
 }
 g.tick=dt=>{
  tick(dt)
  if(!dt||g.s.won)return
  for(const u of g.units)if(isLine(u)){
   const t=tray(u)
   if(t.count>=12||!powered(u)||u.litres<10-1e-7)continue
   u.active=true;t.progress+=dt
   while(t.progress>=1&&t.count<12&&u.litres>=10-1e-7){
    const value=u.value*Math.min(1,10/u.litres)
    u.litres=Math.max(0,u.litres-10);u.value=Math.max(0,u.value-value)
    t.progress--;t.count++;t.value+=value*1.75*(items[u.mineral]?.mult||1)
    if(u.mineral&&items[u.mineral].life&&--u.life<=0)delete u.mineral
   }
  }
 }
 const use=f.use
 f.use=r=>{
  if(f.ghost||g.s.won||inv.hammer()||f.transferJob)return use(r)
  const u=f.closest(r),slot=inv.slot()
  if(slot?.id.startsWith('mineral_')){
   if(!isLine(u))return f.msg('Подойди к линии розлива')
   if(u.mineral)return f.msg('Добавка уже установлена')
   u.mineral=slot.id;u.life=slot.life??items[slot.id].life??0;inv.consume();f.save()
   return f.msg('Минералы · ×'+items[u.mineral].mult)
  }
  if(!isLine(u)||slot)return use(r)
  const v=sell(u)
  if(v){f.save();return f.msg('Бутылки проданы · +'+price(v/10))}
  if(u.litres>0&&(!powered(u)||u.litres<10-1e-7)&&!g.units.some(a=>a.out===u.id||a.branches?.includes(u.id))){
   g.s.money+=u.value;g.s.sold+=u.litres;u.litres=u.value=tray(u).progress=0;f.save()
   return f.msg('Остаток продан как вода')
  }
  f.msg(g.status(u))
 }
 const draw=f.draw
 f.draw=(dt,paused)=>{
  draw(dt,paused)
  for(const [u,{group}] of f.units)if(isLine(u)){
   const t=tray(u)
   for(let j=0;j<12;j++){const b=group.getObjectByName('product'+j);if(b)b.visible=j<t.count}
   const b=group.getObjectByName('nozzle');if(b)b.position.y=1.19-.11*Math.sin(t.progress*Math.PI)
  }
 }
}
