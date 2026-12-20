// The bottler takes a tank input. Only its output tray can be collected or sold.
export function bottling(f,items,inv,price){
 const g=f.net,status=g.status.bind(g),tick=g.tick.bind(g)
 const isLine=u=>u?.sku==='bottling_line'
 const tray=u=>u.tray??={count:0,value:0,progress:0}
 const powered=u=>f.plantPower?.has(u)
 g.status=u=>{
  if(!isLine(u))return status(u)
  const t=tray(u)
  if(t.count===12)return 'E · забрать 12 бутылок'
  if(u.litres<10-1e-7)return t.count?'E · забрать '+t.count+' шт.':'Вода '+Math.floor(u.litres)+'/10 л'
  if(!powered(u))return 'Нужно '+items[u.sku].watts+' Вт'
  return 'Розлив '+t.count+'/12'+(u.mineral?' · ×'+items[u.mineral].mult:'')
 }
 g.tick=dt=>{
  tick(dt)
  if(!dt||g.s.won)return
  for(const u of g.units)if(isLine(u)){
   const t=tray(u)
   if(!u.clean||t.count>=12||!powered(u)||u.litres<10-1e-7)continue
   u.active=true;t.progress+=dt*f.sim.fraction(u)/f.bottleTime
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
  if(items[slot?.id]?.sub==='cartridge'){
   if(u?.kind!=='filter')return f.msg('Подойди к станции очистки')
   if(u.mineral)return f.msg('Картридж уже установлен')
   u.mineral=slot.id;u.life=slot.life??items[slot.id].life??0;inv.consume();f.save()
   return f.msg(items[u.mineral].title)
  }
  if(slot?.id.startsWith('mineral_')){
   if(!isLine(u))return f.msg('Подойди к линии розлива')
   if(u.mineral)return f.msg('Добавка уже установлена')
   u.mineral=slot.id;u.life=slot.life??items[slot.id].life??0;inv.consume();f.save()
   return f.msg('Минералы · ×'+items[u.mineral].mult)
  }
  if(!isLine(u)||slot)return use(r)
  const t=tray(u)
  if(t.count){
   if(!inv.put('bottle_crate',{litres:t.count*10,value:t.value}))return f.msg('Освободи слот для бутылок')
   t.count=t.value=0;f.save();return f.msg('Упаковка · отнеси на приёмку')
  }
  if(u.litres>0&&(!powered(u)||u.litres<10-1e-7)&&!g.units.some(a=>a.out===u.id||a.branches?.includes(u.id))){
   return use(r)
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
