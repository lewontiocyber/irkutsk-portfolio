import {register,operate} from './works.mjs'
import {bottling} from './bottling.mjs'
import {freight} from './freight.mjs'
import {showroom,displayable,showroomCss} from './showroom.mjs'
import {hands} from './hand.mjs'
import {locker} from './locker.mjs'

import {playerUI} from './player.mjs'
import {recycling} from './recycling.mjs'
import {utilities} from './utilities.mjs'
import * as T from 'three'
import data from './store.json'
import {expand} from './expansion.mjs'
const [items,icons]=data
const tabs={works:'Переработка',container:'Тара',station:'Насосы',tank:'Баки',filter:'Фильтры',power:'Энергия',line:'Розлив',bottling:'Лёд',utility:'Снабжение'}
const sections={processing:'Труба + питание · автоматическая продажа. Для напитков и водорода нужна чистая вода.',containers:'Ёмкости',relay:'Гидранты · автопродажа',pump:'Насосы',tank:'Баки',station:'Станции очистки',cartridge:'Картриджи',gen:'Генераторы',overdrive:'Двигатели',line:'Розлив · 10 л на бутылку · до 12 в лотке',ice:'Лёд',pipe:'Трубы',wire:'Проводка',logistics:'Конвейеры',storage:'Хранение'}
const names='Линия розлива|Минеральный пакетик|Минеральная смесь|Дозатор минералов|Ледогенератор|Конвейер|Транспортный канал|Стакан|Бутылка|Кувшин|Ведро|Бочка|Гидрант I|Гидрант II|Гидрант III|Гидрант IV|Простой фильтр|Автофильтр|Продвинутый фильтр|Тканевый фильтр|Песочный фильтр|Угольный фильтр|Мембрана|Вечная мембрана|Лабораторный картридж|Вечный картридж|Электропровод|Разветвитель проводов|Солнечная панель|Ручной генератор|Малая ветротурбина|Большая ветротурбина|Аккумулятор|Заряжаемый аккумулятор|Усилитель|Форсаж|Ручной насос|Улучшенный насос|Тяжёлый ручной насос|Автонасос|Погружной насос|Дренажный насос|Промышленный насос|Сифонная система|Малый ящик|Большой ящик|Труба|Разветвитель труб|Малый бак|Бочка-накопитель|Еврокуб|Бак-башня'.split('|')
Object.entries(items).forEach(([id,r],i)=>{r.title=names[i];r.kind=({pump:r.crank?'hand':'motor',tank:'tank',station:'filter',gen:'gen',relay:'sale',logistics:'sale',storage:'tank'})[r.sub]})
for(const [id,cost] of Object.entries({bottling_line:2000,mineral_lite:42,mineral_filter:94,mineral_perm:10000}))Object.assign(items[id],{tab:'line',cost})
Object.assign(items.bottling_line,{kind:'tank',cap:120,watts:1000})
items.tank_mini={...items.tank_small,cap:30,cost:5,title:'Походный бак'}
Object.assign(items.ice_station,{kind:'tank',cap:320,cost:10000})
items.ice_block={title:'Блок льда',icon:items.ice_station.icon,cost:0}
items.bottle_crate={title:'Упаковка',icon:'icon_bp_bottling',cost:0}
import thumbs from './icons31.json'
expand(items)
register(items,icons)
for(const [id,bonus] of Object.entries({cart_cloth:1,cart_sand:1.15,cart_charcoal:1.35,cart_ro:1.65,cart_ro_perm:1.65,cart_lab:2,cart_lab_perm:2}))items[id].bonus=bonus
Object.assign(items.cart_ro_perm,{life:1800,title:'Мембрана усиленная'})
for(const [id,r] of Object.entries(items))if(r.sub==='tank'&&r.cap>=800&&!id.startsWith('silo'))r.cost=Math.round(r.cost*1.65)

for(const [id,cost] of Object.entries({conveyor:25,pipe:3,wire:3,pipe_junction:5,wire_junction:5}))items[id].cost=cost
for(const [id,url] of Object.entries(thumbs)){items[id].icon=id;icons[id]=url}
const price=v=>v<1?Math.round(v*100)+'¢':'$'+v.toLocaleString('en-US',{maximumFractionDigits:2})
const img=key=>'<img alt="" src="'+icons[key]+'">'
export function store(f,inside,hud,sheet){
 f.catalog=items
 operate(f,items)
 const g=f.net,w=f.w,[info,goal,hint,,belt]=hud.children,layer=sheet.parentElement
 const state=()=>{
  const p=g.s.pack??={bag:[null,null,null,null],gear:{},v:g.s.big?3:g.s.bottle?1:0}
  if(!p.retiredLine){
   const retired=x=>items[x?.id]?.sub==='line'
   const credit=x=>{g.s.money+=items[x.id].cost*10*x.count}
   for(const x of [...p.bag,...(p.pending||[])])if(retired(x))credit(x)
   p.bag=p.bag.map(x=>retired(x)?null:x)
   if(p.pending)p.pending=p.pending.filter(x=>!retired(x))
   for(const id of Object.keys(p.gear))if(items[id]?.sub==='line'){credit({id,count:1});delete p.gear[id]}
   p.retiredLine=true
  }
  if(!p.stackVersion){
   p.pending=[]
   for(const slot of p.bag)if(slot&&slot.count>25){p.pending.push({...slot,count:slot.count-25});slot.count=25}
   p.stackVersion=1
  }
  if(!p.separate){
   if(p.count>1)p.pending.push({id:'v'+p.v,count:p.count-1})
   p.count=1
   for(const x of p.bag)if(items[x?.id]?.liters&&x.count>1){p.pending.push({id:x.id,count:x.count-1});x.count=1}
   p.separate=true
  }
  if(p.gear.ice_station){p.pending.push({id:'ice_station',count:1});delete p.gear.ice_station}
  p.order??=[0,1,2,3,4,5]
  if(g.s.sold>=320&&!p.order.includes(7)){
   p.order.splice(p.order.indexOf(5),0,7);p.bag[5]=null
   f.msg('Первые 320 л · открыт шестой слот')
  }
  return p
 }
 const vessel=()=>items['v'+state().v]
 const idx=n=>n===7?5:n===6?4:n-1
 function emptyHand(){
  const p=state()
  p.noVessel=true;p.bag[4]=null;p.order=p.order.map(n=>n===0?6:n)
  p.bonus=0;p.clean=false;g.s.carry=0;selected=0
 }
 function restore(slot){
  const p=state()
  p.v=+slot.id[1];p.count=1;p.noVessel=false;p.order=p.order.map(n=>n===6?0:n)
  if(p.order.includes(7))p.bag[4]=null;else p.bag.length=4;p.bonus=slot.bonus||0;p.clean=!!slot.clean;g.s.carry=slot.litres||0
  g.s.big=p.v>=3;g.s.bottle=p.v>0;selected=0
 }
 const market=f.props.find(d=>d.p.kind==='market'&&d.model.position.x>-48)
 if(market)market.model.rotateY(Math.PI)
 const handModels=f.root.children.filter(x=>x.children.some(y=>y.geometry?.type==='CircleGeometry'&&y.children.some(z=>z.geometry?.type==='RingGeometry')))
 const hammer=new T.Group()
 for(const [x,y,z,a,b,c,color] of [[0,0,0,.043,.4,.046,0xac6233],[0,.18,0,.24,.086,.084,0x596a76],[-.117,.18,0,.04,.096,.097,0xc0c8c9],[0,-.116,0,.05,.15,.052,0x252f35]]){
  const m=new T.Mesh(new T.BoxGeometry(a,b,c),new T.MeshStandardMaterial({color}));m.position.set(x,y,z);hammer.add(m)
 }
 f.root.add(hammer)
 const money=()=>price(g.s.money/10)
 const reward=[...hud.children].find(el=>el.style.top==='43%')
 let recentSale=0
 const style=document.createElement('style')
 style.textContent=`
 .supply17{position:absolute;inset:0;margin:auto;min-height:0;box-sizing:border-box;display:flex;flex-direction:column;width:min(94%,920px);height:min(93%,830px);padding:12px;gap:8px;color:white;background:linear-gradient(#ffffff15 1px,transparent 1px) 0 0/48px 48px,linear-gradient(90deg,#ffffff15 1px,transparent 1px) 0 0/48px 48px,#3376aa;border:3px solid #97c6eb;outline:6px solid #235f89;box-shadow:0 10px 42px #071a37aa;font:800 clamp(12px,2.1cqw,20px)/1.15 system-ui}
 .supply17 button{font:inherit;color:white;border:0;border-radius:2px;cursor:pointer;background:#24547e;padding:6px}
 .supply17 button:hover,.supply17 button:focus-visible{filter:brightness(1.25)}
 .supply17 .stabs{display:flex;overflow-x:auto;flex-shrink:0;border-bottom:2px solid #16416a}
 .supply17 .stabs button{display:flex;align-items:center;gap:4px;white-space:nowrap;flex:auto;justify-content:center;border:1px solid #14385b;font-size:.81em;color:#bedef8}
 .supply17 .stabs .sel{background:#408dc3;color:white}
 .supply17 img,.pack17 img{width:100%;height:100%;object-fit:contain}
 .supply17 .stabs img{width:1.3em;height:1.3em}
 .supply17 .row17{background:#1d4972;border:1px solid #77a6c8;display:flex;align-items:center;padding:5px 10px;margin-bottom:4px;gap:10px}
 .supply17 .row17 i{height:2.25em;width:2.25em;background:#1f6777;flex:none}
 .supply17 .row17 small{color:#abcce4;font-weight:600;margin-left:auto}
 .supply17 .row17 button{width:18%;min-width:76px;background:#23834b;padding:9px 4px;flex:none}
 .supply17 .row17{background:#174a42;border-color:#488f77;border-left:4px solid #5ae49a}
 .supply17 .row17 small{color:#bcead4}
 .supply17 .row17 button{background:#16834c;color:#fff}
 .supply17 .row17.locked{background:#394653;border-color:#687681;border-left:4px solid #8e9ba8;color:#c5cdd4}
 .supply17 .row17.locked i{filter:grayscale(1);opacity:.69}
 .supply17 .row17.locked small{color:#aebac5}
 .supply17 .row17 button:disabled{background:#55626f;color:#d0d7dc;cursor:default;filter:none}
 .supply17 .hd17{font-size:1.28em;padding:12px 0 8px 18px;text-shadow:2px 2px #122840,-1px -1px #122840}
 .pack17{display:flex;position:absolute;bottom:2%;left:50%;transform:translateX(-50%);gap:4px}
 .pack17 span{width:clamp(34px,5vw,62px);aspect-ratio:1;position:relative;background:#112639c9;border:2px solid #e6f4ff77;padding:4px;box-sizing:border-box;border-radius:5px}
 .pack17 b,.pack17 small{position:absolute;left:2px;top:0;color:white;font:900 12px system-ui;text-shadow:1px 1px 2px black}
 .pack17 small{inset:auto 2px 1px auto}
 .pack17 span.hasWater img{height:74%;object-fit:contain}
 .pack17 .volume{position:absolute;inset:auto 0 0;background:#051c2bef;color:#c3f4ff;text-align:center;font:700 clamp(9px,1vw,13px)/1.3 "Segoe UI",sans-serif;font-variant-numeric:tabular-nums;letter-spacing:-.3px;white-space:nowrap;border-radius:0 0 3px 3px}
 .pack17 .volume:before{content:"";position:absolute;top:-2px;left:0;height:2px;background:var(--fluid,#48daff);width:var(--level)}
 .pack17 span:last-child{margin-left:7px;background:#443123d9}
 .pack17 span.on{border-color:#ffe36a;box-shadow:0 0 0 2px #ffe36a;background:#326580}
 .pit-layer:has(.supply17:not([hidden])) .pit-sheet,.supply17[hidden],.pack17[hidden]{display:none!important}
 `
 style.textContent+=showroomCss
 hud.append(style)
 hint.style.bottom='max(13%,calc(clamp(34px,5vw,62px) + 3% + 6px))'
 const bar=document.createElement('div');bar.className='pack17';hud.append(bar)
 const panel=document.createElement('div');panel.className='supply17';panel.hidden=true;layer.append(panel)
 panel.onclick=e=>e.stopPropagation()
 const showcase=showroom(f,panel,items,icons)
 let selected=0,tab='container',swing=0,last='',message=''
 // Slot zero in storage is the current vessel. Keep its display position independent.
 function useVessel(i,keep){
  const p=state(),next=p.bag[idx(i)]
  if(p.noVessel){
   p.bag[idx(i)]=p.bag[4];p.order=p.order.map(n=>n===6?i:n===i?6:n)
   restore(next);return
  }
  p.bag[idx(i)]=keep?{id:'v'+p.v,count:1,litres:g.s.carry,bonus:p.bonus||0,clean:p.clean}:null
  p.order=p.order.map(n=>n===0?i:n===i?0:n)
  p.clean=!!next.clean;p.bonus=next.bonus||0;p.v=+next.id[1];p.count=1;g.s.carry=next.litres||0
  g.s.big=p.v>=3;g.s.bottle=p.v>0;selected=0
 }
 const equipped=()=>selected>0&&selected!==5?state().bag[idx(selected)]:null
 f.heldItem=()=>selected===5?'hammer':selected?equipped()?.id||'':g.s.cup&&!state().noVessel?'v'+state().v:''
 const cap=()=>Math.max(g.s.carry,vessel().liters)
 Object.defineProperties(g,{capacity:{get:cap},vessel:{get:()=>vessel().title},nextSize:{get:()=>{const r=items['v'+Math.min(9,state().v+1)];return {name:r.title,litres:r.liters,cost:r.cost*10}}}})
 const gear=()=>state().gear
 const best=sub=>Object.keys(gear()).filter(k=>items[k].sub===sub).at(-1)
 const lineItem=id=>['wire','pipe'].includes(items[id]?.sub)
 const put=(id,extra={})=>{
  const bag=state().bag
  const slot=id!=='ice_block'&&id!=='bottle_crate'&&!items[id].liters&&bag.find(x=>x?.id===id&&x.count<25&&x.energy===extra.energy&&x.life===extra.life)
  if(slot){slot.count++;return true}
  const free=state().order.find(n=>n>0&&n!==5&&!bag[idx(n)]);if(!free)return false
  const i=idx(free)
  bag[i]={id,count:1,...extra};if(state().noVessel&&items[id].liters){f.cancel();useVessel(free,false)};return true
 }
 const take=()=>{
  const slot=equipped();if(!slot)return false
  if(!--slot.count){state().bag[idx(selected)]=null;selected=0}
  return true
 }
 const inv={state,emptyHand,idx,restore,putStored:(slot,n)=>{state().bag[idx(n)]=slot;if(state().noVessel&&items[slot.id].liters)useVessel(n,false)}, chooseSlot:i=>choose(i),active:()=>selected,slot:equipped,put,take,hammer:()=>selected===5,consume:()=>{take();selected=0},blocked:p=>Math.abs(p.x-9)<1.27&&Math.abs(p.z-45)<.95}
 inv.open=locker(f,items,icons,inv,sheet)
 const near=recycling(f,inv)
 function recycle(){
  const p=state(),slot=equipped(),id=selected===0?'v'+p.v:slot?.id
  if(id==='bottle_crate'||id==='ice_block')return {reason:'Отнеси упаковку на приёмку'}
  if(!id||!g.s.cup||(!selected&&p.noVessel))return {reason:'Выбери предмет для продажи'}
  if((!selected&&g.s.carry>0)||slot?.litres>0)return {reason:'Сначала слей воду'}

  const refund=items[id].cost*5*(id==='power_bank'?(slot.energy??72000)/72000:1)
  return {refund,id}
 }
 function sell(){
  const {reason,refund,id}=recycle()
  if(reason)return f.msg(reason)
  if(selected){f.cancel();take();if(!equipped())selected=0}
  else if((state().count||1)>1)state().count--
  else{
   const swap=state().bag.findIndex(x=>items[x?.id]?.liters);if(swap<0)emptyHand();else useVessel(swap===5?7:swap+1,false)
  }
  g.s.money+=refund;f.save();f.msg(items[id].title+' · +'+price(refund/10))
 }
 inv.prompt=()=>{
  if(near()&&performance.now()>f.until){
   const q=recycle()
   hint.textContent=q.reason||'E · продать 1 × '+items[q.id].title+' за '+price(q.refund/10)
  }
 }
 const costOf=k=>k==='v0'&&state().noVessel&&g.s.money<items.v0.cost*10?items.v0.cost/2:items[k].cost
 function purchase(k){
  if(!inside())return
  const r=items[k],s=g.s,p=state(),cost=costOf(k)*10
  if(!s.cup)return 'Сначала подбери стакан у воды'
  if(s.money+1e-7<cost)return 'Не хватает '+price((cost-s.money)/10)
  if(!put(k))return r.liters?'Для каждой ёмкости нужен свободный слот':'Нет места · до 25 штук в слоте'
  s.money=Math.round(Math.max(0,s.money-cost)*1e6)/1e6
  return r.title+' · в инвентаре'
 }
 let quantity=1
 function batch(k){
  const n=items[k].kind||lineItem(k)?quantity:1
  let result,done=0
  for(;done<n;done++){
   const before=g.s.money
   result=purchase(k)
   if(g.s.money===before)break
  }
  if(done)f.save()
  return done?items[k].title+' ×'+done+(done<n?' · '+result:' · в инвентаре'):result
 }
 function render(){
  showcase.stop()
  const scroll=panel.querySelector('section')?.scrollTop||0
  panel.innerHTML='<div style="display:grid;grid-template-columns:1fr auto 1fr;align-items:center"><span style="color:#aff7b9">'+money()+'</span><strong style="font-size:1.8em;letter-spacing:2px;text-shadow:2px 3px #122944">МАГАЗИН</strong><button style="justify-self:end;background:#cf392f;width:2em" aria-label="Закрыть">✕</button></div><div class="stabs"></div><section style="overflow:auto;min-height:0;flex:1"></section><div style="font-size:.77em;color:#e3f6ff">'+(message||'Покупка попадает в свободный слот · 1–5 выбор · 0 молоток')+'</div>'
  if(g.s.city){
   panel.querySelector('strong').textContent='ДЕПО 03'
   panel.style.background='linear-gradient(130deg,#37241b,#111820 53%)'
   panel.style.borderColor='#f89c48'
  }else{panel.style.background='';panel.style.borderColor=''}
  panel.querySelector('button').onclick=()=>f.ui.resume()
  const qty=document.createElement('div')
  qty.style.cssText='display:flex;align-items:center;gap:6px;font-size:.8em'
  qty.textContent='Количество'
  for(const n of [1,5,20,25]){
   const b=document.createElement('button');b.textContent='×'+n
   if(n===quantity)b.style.background='#23834b'
   b.onclick=()=>{quantity=n;message='';render()};qty.append(b)
  }
  panel.insertBefore(qty,panel.querySelector('section'))
  for(const [key,title] of Object.entries(tabs)){
   const b=document.createElement('button');b.innerHTML=img(Object.values(items).find(i=>i.tab===key).icon)+title;b.className=tab===key?'sel':''
   b.onclick=()=>{tab=key;message='';render();panel.querySelector('section').scrollTop=0};panel.querySelector('.stabs').append(b)
  }
  const list=panel.querySelector('section')
  for(const [sub,title] of Object.entries(sections)){
   const rows=Object.entries(items).filter(([,r])=>r.tab===tab&&r.sub===sub)
   if(!rows.length)continue
   if(sub==='tank')rows.sort((a,b)=>a[1].cap-b[1].cap)
   const h=document.createElement('div');h.className='hd17';h.textContent=title;list.append(h)
   for(const [k,base] of rows){
    const scale=f.industrial?.()||1
    const r=scale>1&&!base.process&&['tank','motor','filter'].includes(base.kind)&&!['storage_box_m','storage_box','bottling_line','ice_station'].includes(k)
     ?{...base,lps:base.lps*scale,cap:base.cap*scale,title:(g.s.city?'R-03 · ':'М-02 · ')+base.title}:base
    const row=document.createElement('div');row.className='row17'
    const stats=r.process?r.cap+' л / '+r.seconds+' с · '+r.watts+' Вт · ×'+r.mult:r.sub==='cartridge'?(r.life?r.life+' с при 100%':'Постоянный'):k.startsWith('mineral_')?'×'+r.mult+' · '+(r.life?r.life+' бут.':'∞'):k==='ice_station'?'3,5 кВт · ×2,5':r.sub==='storage'?(k==='storage_box_m'?'16 слотов':'6 слотов'):k==='bottling_line'?'1 кВт · ×1,75':r.liters||r.cap?(r.liters||r.cap)+' л':r.crank?r.crank+' л':r.lps?r.lps+' л/с · '+(r.watts||0)+' Вт':r.watts?r.watts+' Вт':r.mult?'×'+r.mult:r.sub==='relay'?([77.5,85,92.5,100][rows.findIndex(([id])=>id===k)])+'%':r.sub==='pipe'||r.sub==='wire'?k.endsWith('junction')?'Ветвление':'1 секция':''
    row.innerHTML='<i>'+img(r.icon)+'</i><span style="flex:1">'+r.title+'</span><small>'+stats+'</small><button data-id="'+k+'">'+price(costOf(k)*(r.kind||lineItem(k)?quantity:1))+'</button>'
    if(displayable(k)){
     const view=row.querySelector('i')
     view.className='view3d';view.tabIndex=0;view.setAttribute('role','button')
     view.title='Осмотреть в 3D · '+r.title;view.setAttribute('aria-label',view.title)
     view.onclick=()=>showcase.open(k,view)
     view.onkeydown=e=>{if(e.code==='Enter'||e.code==='Space'){e.preventDefault();view.click()}}
    }
    const b=row.querySelector('button')
    const n=r.kind||lineItem(k)?quantity:1
    const room=state().bag.reduce((sum,x)=>sum+(!x?(r.liters?1:25):!r.liters&&x.id===k&&x.energy===undefined?25-x.count:0),0)
    const missing=costOf(k)*n-g.s.money/10
    const why=!g.s.cup?'Сначала подбери стакан':gear()[k]&&!lineItem(k)?'Уже установлено':missing>1e-8?'Не хватает '+price(missing):room<n?'Нет места для покупки':''
    b.disabled=!!why
    row.classList.toggle('locked',!!why)
    row.title=why||'Купить · '+r.title
    b.setAttribute('aria-label',r.title+' · '+b.textContent+' · '+(why||'Купить'))
    b.onclick=()=>{message=batch(k);render()}
    list.append(row)
   }
  }
  list.scrollTop=scroll
 }
 const resume=f.ui.resume,show=f.ui.show
 f.ui.resume=()=>{showcase.stop();panel.hidden=true;resume()}
 f.ui.show=where=>{
  if(where!=='shop'){panel.hidden=true;return show(where)}
  if(!inside())return f.msg('Магазин у дороги')
  show('pause');f.menu=true;panel.hidden=false;quantity=1;message='';render()
 }
 sheet.addEventListener('click',e=>{if(e.target.closest('[data-act=shop]')){e.stopImmediatePropagation();f.ui.show('shop')}},true)
 const choose=i=>{
  if(f.transferJob||g.s.won)return
  f.cancel();f.line?.stop();selected=i
  const slot=equipped()
  if(slot&&items[slot.id].liters){
   useVessel(i,true);f.save();return
  }
  if(slot?.id==='bottle_crate'||slot?.id==='ice_block')return f.msg(items[slot.id].title+' · E на ленте или приёмке')
  if(slot&&!items[slot.id].kind)return f.msg(items[slot.id].title+' · '+(lineItem(slot.id)?'веди ЛКМ':'E применить'))
  if(slot){f.preview(items[slot.id].kind);f.msg(items[slot.id].title+' · ЛКМ поставить · R повернуть')}
  else if(i===5)f.msg('Молоток · ЛКМ разобрать')
 }
 const key=f.keypress.bind(f),use=f.use.bind(f),draw=f.draw.bind(f),place=g.place,check=f.check.bind(f)
 f.check=pt=>Math.abs(pt.x-3)<4.8&&pt.z>42&&pt.z<51?'Вход в магазин':check(pt)
 f.keypress=code=>{
  if(code==='KeyR'&&f.ghost&&equipped()?.id==='conveyor'){
   const r=(Math.round(f.rotation/(Math.PI/2))+1)%6*Math.PI/2
   f.preview(f.pending);f.rotation=r;f.replaceBelt(r)
   return
  }
  if(['KeyF','KeyB','KeyX','KeyM','KeyG','KeyT'].includes(code))return
  if(code.startsWith('Digit'))return

  if(code==='KeyZ')return
  return key(code)
 }
 window.addEventListener('keydown',e=>{
  if(f.ready&&e.code==='KeyB'&&!e.target.closest?.('input,textarea,dialog')){e.stopImmediatePropagation();return}
  if(f.cinematic||!f.ready||!/^Digit[0-6]$/.test(e.code)||e.target.closest('input,textarea,dialog'))return
  e.stopImmediatePropagation()
  if(w.ui.paused()||e.repeat||(e.code==='Digit6'&&!state().order.includes(7)))return
  const p=state(),to=e.code==='Digit0'?p.order.length-1:Number(e.code.at(-1))-1,from=p.order.indexOf(selected)
  if(e.shiftKey&&from>=0&&from<p.order.length-1&&to<p.order.length-1&&from!==to&&!f.transferJob){
   const a=equipped(),b=p.bag[idx(p.order[to])]
   if(a&&b&&a.id===b.id&&a.life===b.life&&a.energy===b.energy&&!items[a.id].liters&&!a.litres&&!b.litres&&b.count<25){
    const moved=Math.min(a.count,25-b.count);b.count+=moved;a.count-=moved
    if(!a.count){p.bag[idx(selected)]=null;choose(p.order[to])}
   }else [p.order[from],p.order[to]]=[p.order[to],p.order[from]]
   f.save();return
  }
  choose(selected===5&&p.order[to]===5?p.order[0]:p.order[to])
 },{capture:true,signal:f.events.signal})
 let wheel=0,stamp=0
 window.addEventListener('wheel',e=>{
  if(!f.ready||f.cinematic||w.ui.paused()||g.s.won||!e.deltaY||e.ctrlKey||e.metaKey)return
  if(document.pointerLockElement!==w.canvas&&!w.canvas.parentElement.contains(e.target))return
  e.preventDefault();e.stopImmediatePropagation()
  const t=performance.now(),dir=Math.sign(e.deltaY)
  if(t-stamp>180||wheel*dir<0)wheel=0
  stamp=t;wheel+=e.deltaMode?dir*48:e.deltaY
  if(Math.abs(wheel)<36)return
  wheel=0
  const p=state(),at=p.order.indexOf(selected)
  for(let n=1;n<p.order.length;n++){
   const k=p.order[(at+p.order.length+n*dir)%p.order.length]
   if(k===5||(k===0?g.s.cup:p.bag[idx(k)])){choose(k);break}
  }
 },{capture:true,passive:false,signal:f.events.signal})
 g.place=function(kind,pos,old){
  if(old)return place.call(g,kind,pos,old)
  const slot=equipped(),r=items[slot?.id]
  if(!r||r.kind!==kind)return
  const u={kind,...pos,id:f.guest?Math.floor(Math.random()*1e12)+1e9:++g.s.seq,cost:r.cost*10,litres:0,value:0,sku:slot.id,energy:slot.energy}
  g.units.push(u)
  take();if(!equipped())selected=0;return u
 }
 let lastTarget,viewFrame=-1
 function target(){
  const stamp=w.renderer.info.render.frame
  if(viewFrame===stamp)return lastTarget
  viewFrame=stamp;lastTarget=undefined
  f.ray.setFromCamera({x:0,y:0},w.camera)
  let hit,limit=3.65
  for(const [u,{group}] of f.units){
   if(group.position.distanceTo(w.camera.position)>10)continue
   const d=f.ray.intersectObject(group,true)[0]?.distance
   if(d<limit){hit=u;limit=d}
  }
  if(hit&&f.ray.intersectObjects(f.blocks.map(n=>n.mesh).concat(f.surfaces),false)[0]?.distance<limit)return
  return lastTarget=hit
 }
 function strike(){
  if(swing>0||g.s.won||w.ui.paused())return
  swing=.34
  if(f.line.cut())return
  const u=target()
  if(!u)return f.msg('Наведи на свою технику вблизи')
  if(f.lever===u)f.lever=null
  if(u.frozen)return f.msg('Сначала забери лёд')
  if(u.cargo)return f.msg('Сначала дождись отправки груза')
  if(u.slots?.length)return f.msg('Сначала забери вещи из ящика')
  if(u.tray?.count)return f.msg('Сначала продай бутылки')
  if(u.litres>1e-7&&u.sku!=='ice_station'&&!f.sim.tank(u))return f.msg(u.sku==='bottling_line'?'Отсоедини трубу и продай остаток':'Сначала набери воду в тару или подключи гидрант')
  const id=u.sku||({motor:'auto_pump',hand:'hand_pump',gen:'solar_panel',filter:'filter_primitive',tank:'tank_small',sale:'water_relay_25'})[u.kind]
  if(!put(id,u.energy==null?{}:{energy:u.energy}))return f.msg('Освободи слот')
  if(u.litres>0)g.s.spilled=(g.s.spilled||0)+u.litres
  if(u.mineral)state().pending.push({id:u.mineral,count:1,life:u.life})
  g.disconnect(u);g.units.splice(g.units.indexOf(u),1);f.refresh();f.save();f.msg('Возвращено в инвентарь')
 }
 w.canvas.addEventListener('pointerdown',e=>{
  if(e.button!==0||w.ui.paused()||f.cinematic)return
  if(f.ghost){
   e.stopImmediatePropagation()
   const id=equipped()?.id,r=f.rotation
   use(3.2)
   if(!f.ghost&&id?.startsWith('conveyor')&&equipped()?.id===id){
    f.preview(items[id].kind);f.rotation=r
    if(id==='conveyor'&&r>=Math.PI)f.replaceBelt(r)
   }
  }else if(selected===5){e.stopImmediatePropagation();strike()}
 },{capture:true,signal:f.events.signal})
 const litresText=n=>n>0&&n<1-1e-8?Math.floor(n*1000+1e-7)+' мл':Math.floor(n+1e-8)+' л'
 function startFill(continuous){
  const p=state(),s=g.s
  if(p.noVessel)return f.msg('Нужна тара из магазина')
  if(s.level[1]<=0)return f.msg('Вода закончилась')
  const order=p.order.slice(0,-1),start=order.indexOf(0)
  for(let offset=0;offset<order.length;offset++){
   const index=order[(start+offset)%order.length],slot=p.bag[idx(index)]
   const capacity=index===0?vessel().liters:items[slot?.id]?.liters
   const level=index===0?s.carry:slot?.litres||0
   if(!capacity||level>=capacity-1e-8)continue
   if(index!==0)useVessel(index,true)
   f.transfer('fill')
   f.transferJob.continuous=continuous
   return
  }
  f.msg('Все ёмкости полны')
 }
 const process=f.process.bind(f)
 f.process=dt=>{
  const job=f.transferJob
  if(job?.kind!=='fill')return process(dt)
  if(job.continuous&&!f.holding){f.transferJob=null;return}
  if(!dt)return
  const a=w.player.root.position
  if(a.distanceTo(f.shore(a))>3.1||f.ghost||g.s.won){f.transferJob=null;return}
  job.left-=dt
  if(job.left>0)return
  f.transferJob=null
  const before=g.s.carry
  g.use({kind:'tap',zone:1})
  if(g.s.carry>before){state().clean=false;state().bonus=0;f.action('scoop')}
  if(f.holding)startFill(true)
  else f.msg(vessel().title+' · '+litresText(g.s.carry))
  f.save()
 }
 // Only the stream at the water buyer changes colour. Tank transfers keep their original tint.
 const stream=f.root.children.find(m=>m.renderOrder===3&&m.geometry?.type==='CylinderGeometry'&&m.geometry.parameters.height===9)
 const originalTint=stream?.material.color.clone()
 const action=f.action.bind(f)
 f.action=(kind,...args)=>{
  if(stream&&kind==='pour')stream.material.color.copy(originalTint)
  return action(kind,...args)
 }
 function sellAll(){
  const s=g.s
  const containers=state().bag.filter(slot=>items[slot?.id]?.liters)
  const packs=state().bag.filter(x=>x?.id==='bottle_crate'||x?.id==='ice_block')
  const total=containers.reduce((v,slot)=>v+(slot.litres||0),s.carry)
  if(total<=0&&!packs.length)return f.msg('Ёмкости пусты')
  const before=s.money
  for(const slot of containers){state().bonus=(state().bonus||0)+(slot.bonus||0);slot.litres=slot.bonus=0;slot.clean=false}
  s.carry=total
  let packed=0
  const bottles=packs.reduce((n,x)=>n+(x.id==='bottle_crate'?Math.round(x.litres/10):0),0)
  for(const x of packs){packed+=x.litres;s.money+=x.value;s.sold+=x.litres;state().bag[state().bag.indexOf(x)]=null}
  if(packs.length){f.cancel();selected=0}
  g.sell('carry');recentSale=s.money-before;if(total>0)f.action('pour')
  else if(packs.length){
   const ice=packs.some(x=>x.id==='ice_block')
   const cargo=document.createElement('span')
   cargo.textContent=ice?'❄  Лёд':'▦  Упаковка'
   cargo.style.cssText='position:absolute;left:62%;top:70%;padding:10px 16px;border-radius:8px;color:#102537;background:'+(ice?'#95efff':'#eec18a')
   hud.append(cargo);const fx=cargo.animate([{transform:'scale(1)'},{transform:'translate(-12vw,-22vh) rotate(-8deg) scale(.5)',opacity:0}],{duration:540,easing:'ease-in'});fx.onfinish=()=>cargo.remove()
  }
  stream?.material.color.setHex(0x205d45);f.save()
  f.msg('Продано '+[bottles?bottles+' бут.':'',total+packed-bottles*10>1e-7?litresText(total+packed-bottles*10):''].filter(Boolean).join(' + ')+' · +'+price((s.money-before)/10))
 }
 f.use=r=>{
  if(f.transferJob||g.s.won)return
  if(near()&&selected!==5)return sell()
  const nearby=f.closest(r)
  if(!f.ghost&&nearby?.p?.kind==='market')return sellAll()
  if(!selected&&!f.ghost&&g.s.cup&&!nearby&&w.player.root.position.distanceTo(f.shore(w.player.root.position))<r)return startFill(false)
  if(selected===5)return strike()
  if(f.line.selected())return f.line.place(f.line.aim())
  if(equipped()&&!f.ghost){
   const id=equipped().id
   if(id==='bottle_crate'||id==='ice_block')return f.msg('Отнеси упаковку на приёмку')
   if(items[id].kind)return choose(selected)
   if(items[id].sub==='cartridge')return f.msg('Наведи на станцию очистки и нажми E')
   if(gear()[id])return f.msg('Уже установлено')
   gear()[id]=true;
   take();selected=0;f.save();return f.msg('Установлено')
  }
  if(!f.ghost&&inside()&&!f.transferJob)return key('KeyB')
  if(state().noVessel&&!f.ghost&&!nearby)return f.msg('Выбери предмет')
  if(selected&&!f.ghost)return f.msg((state().order.indexOf(0)+1)+' · взять ёмкость')
  return use(r)
 }
 window.addEventListener('keydown',e=>{
  if(!f.ready||e.target.closest?.('input,textarea,dialog'))return
  if(showcase.visible()&&['Escape','KeyE'].includes(e.code)){
   e.stopImmediatePropagation();e.preventDefault()
   if(!e.repeat)showcase.stop()
   return
  }
  if(e.code==='KeyZ'){e.stopImmediatePropagation();return}
  if(e.code!=='KeyE'||g.s.won||f.cinematic)return
  const opened=!panel.hidden||layer.querySelector('.locker:not([hidden])')
  if(!opened&&w.ui.paused())return
  if(!opened&&!inside()&&f.closest(3.2)?.kind==='hand'){
   e.stopImmediatePropagation();e.preventDefault()
   if(!e.repeat){f.holding=true;f.use(3.2)}
   return
  }
  if(!opened&&!inside()&&!f.ghost&&!f.line.selected()&&!f.sim.chest(target()))return
  e.stopImmediatePropagation();e.preventDefault()
  if(e.repeat)return
  if(opened){f.ui.resume();return}
  if(inside()){f.pause(true);f.ui.show('shop');return}
  const u=target()
  if(u&&f.sim.chest(u))return inv.open(u)
  if(near())return sell()
  if(f.closest(3.2)?.p?.kind==='market')return sellAll()
 },{capture:true,signal:f.events.signal})
 const baseLength=g.range.length
 const limit=u=>f.sim.cap(u)
 const transfer=f.transfer.bind(f)
 f.transfer=(kind,station)=>{transfer(kind,station);if(kind==='fill')f.transferJob.left=f.transferJob.seconds=vessel().scoop/(1+.3*(g.s.skills?.quick||0))}
 const oldReset=f.resetShift.bind(f)
 f.resetShift=()=>{if(!oldReset())return false;selected=0;g.s.halfGrid=true;f.cranking=null;f.line.stop();f.save();return true}
 const nav=sheet.querySelector('nav')
 f.draw=(dt,paused)=>{
  const s=g.s,p=state(),a=w.player.root.position
  while(p.pending?.length&&put(p.pending[0].id,p.pending[0].life==null?{}:{life:p.pending[0].life})){if(!--p.pending[0].count)p.pending.shift()}
  for(const k of Object.keys(p.gear))if((lineItem(k)||items[k]?.sub==='cartridge')&&put(k))delete p.gear[k]
  g.range.length=baseLength
  g.range.power=0
  draw(dt,paused)
  if(reward&&!reward.hidden&&recentSale>0)reward.textContent='+ '+price(recentSale/10)
  belt.style.display='none'
  bar.hidden=paused||s.won
  if(!paused)panel.hidden=true
  const hash=JSON.stringify([p.bag,p.v,p.clean,p.order,s.cup,s.carry,selected])
  if(hash!==last){
   last=hash
   const ids=[s.cup&&!p.noVessel?vessel().icon:null,...p.bag.slice(0,4).map(x=>items[x?.id]?.icon),'icon_hammer',items[p.bag[4]?.id]?.icon,items[p.bag[5]?.id]?.icon]
   bar.innerHTML=p.order.map((n,i)=>{
    const slot=n===5?null:p.bag[idx(n)],count=slot?.count
    const capacity=n===0&&s.cup?vessel().liters:items[slot?.id]?.liters
    const level=n===0?s.carry:slot?.litres||0
    const meter=slot?.id==='ice_block'?'<em class="volume">320 л</em>':slot?.id==='bottle_crate'?'<em class="volume">'+slot.litres/10+' шт.</em>':capacity?'<em class="volume" style="--fluid:'+((n?slot?.clean:p.clean)?'#48daff':'#b6ad69')+';--level:'+Math.min(100,100*level/capacity)+'%">'+litresText(level)+'</em>':''
    return '<span class="'+(selected===n?'on ':'')+(capacity?'hasWater':'')+'">'+(ids[n]?img(ids[n]):'')+'<b>'+(n===5?0:i+1)+'</b>'+meter+(count>1?'<small>×'+count+'</small>':'')+'</span>'
   }).join('')
  }
  if(selected)for(const model of handModels)model.visible=false
  hammer.visible=selected===5&&!paused&&!s.won
  if(hammer.visible){
   swing=Math.max(0,swing-dt)
   const arc=Math.sin(swing*Math.PI/.34)
   hammer.scale.setScalar(.29);hammer.position.set(.32-.12*arc,-.21+.035*arc,-.62-.13*arc).multiplyScalar(.29).applyQuaternion(w.camera.quaternion).add(w.camera.position)
   hammer.quaternion.copy(w.camera.quaternion);hammer.rotateZ(.24+.78*arc);hammer.rotateX(-.32-.8*arc)
  }
  if(paused){
   for(const b of nav.children)if(!b.dataset.act||b.dataset.act==='shop')b.style.display=inside()?'':'none'
   return
  }

  if(s.won)return
  if(inside())hint.textContent='E · Открыть магазин'
  else if(hammer.visible&&performance.now()>f.until)hint.textContent='ЛКМ · разобрать свою технику'
  else hint.textContent=hint.textContent.replace(/B\s+сборка/,'1–5 слоты · 0 молоток').replace('X разобрать','0 молоток').replace('E · Купить ·','В магазине ·').replace('Набрано +0 л','Стакан наполнен').replace(/E\s+(Бутылка|Кувшин|Ведро|Бочка).*/,'Приём воды · покупки в магазине')
  for(const [u,{group}] of f.units){const fill=group.getObjectByName('fill');if(fill){fill.scale.y=Math.max(.001,u.litres/limit(u));fill.material.color.setHex(u.clean?0x38dfe9:0xa59c59)}}
 }
 utilities(f,items,equipped,hint,target,inv)
 bottling(f,items,inv,price)
 freight(f,items,inv,price)
 hands(f,handModels,()=>selected,equipped)

 playerUI(f,hud,sheet,money,state,items,icons,()=>{selected=0;f.cancel();f.line.stop()})
}