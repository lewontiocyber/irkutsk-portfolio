import * as T from 'three'

// Read-only operator view. All markers are local, keyed by stable unit id so a guest
// can follow a machine through the host's snapshots without saving a waypoint.
export function dispatch(f,items,icons,hud,sheet,content){
 const {w,net:g}=f
 const tag=document.createElement('div')
 tag.className='pitPin';tag.hidden=true;hud.append(tag)
 const nav=new T.Vector3(),v=new T.Vector3()
 const fmt=n=>Math.floor(n+1e-7).toLocaleString('ru')
 let pin,focus='all',next=0,list,summary,stats
 const distance=u=>Math.hypot(w.player.root.position.x-u.x,w.player.root.position.z-u.z)
 const describe=u=>{
  const spec=items[u.sku]||{},media=items[u.mineral],meter=f.sim.meter(u)
  const life=media?.life?Math.max(0,Math.ceil(100*(u.life??media.life)/media.life)):null
  const tank=f.sim.tank(u)
  let problem='',detail='',pct=null
  if(u.kind==='filter'){
   detail=(u.active?fmt(u.loadPct||0)+'% нагрузки':'Ожидание')+' · '+(media?media.title+(life==null?' ∞':' '+life+'%'):'Без картриджа')
   pct=life
   if(!u.out&&!u.active)problem='Нет выхода'
  }else if(u.sku==='bottling_line'){
   detail=(u.tray?.count||0)+'/12 бутылок · '+(media?media.title+(life==null?' ∞':' '+life+'%'):'Без добавки');pct=life
  }else if(u.sku==='ice_station'){
   detail=u.frozen?'Лёд готов':fmt(u.litres||0)+' / 320 л'
  }else if(tank){
   const cap=spec.cap||f.sim.cap(u)||1
   pct=Math.min(100,Math.round((u.litres||0)*100/cap))
   detail=fmt(u.litres||0)+' / '+fmt(cap)+' л'+(u.litres>0?(u.clean?' · чистая':' · мутная'):'')
  }else if(u.kind==='gen'){
   detail=u.sku?.startsWith('power_bank')?fmt((u.energy??72000)/720)+'% заряда':fmt(u.output??spec.watts??0)+' Вт'
  }else detail=g.status(u).split(' · E')[0]
  if(life!=null&&life<=15)problem='Скоро замена'
  if((u.sku==='bottling_line'||u.sku==='ice_station')&&u.litres>0&&!u.clean)problem='Грязная вода'
  if(meter&&u.kind!=='gen'&&!u.closed&&meter.ratio<.999&&(!meter.idle||meter.ratio===0))problem=meter.ratio?'Мало питания':'Нет питания'
  if(f.sim.sprays.has(u))problem='Утечка'
  return {u,problem,detail,pct,spec,dist:Math.round(distance(u))}
 }
 const pick=u=>{pin=pin===u.id?undefined:u.id;f.ui.resume()}
 function refresh(){
  if(!list?.isConnected)return
  const units=g.units.filter(u=>items[u.sku]&&!f.sim.chest(u)&&!u.sku?.startsWith('conveyor'))
  const rows=units.map(describe).sort((a,b)=>Number(!!b.problem)-Number(!!a.problem)||a.dist-b.dist||a.u.id-b.u.id)
  const hot=rows.filter(x=>x.problem).length
  stats.textContent=fmt(g.speed||0)+' л/с  ·  '+fmt(g.s.sold||0)+' л продано'
  summary.textContent=units.length?'Установки · '+units.length+'     Требуют внимания · '+hot:'Здесь появятся твои установки'
  const filtered=rows.filter(({u,problem})=>focus==='all'||(focus==='alerts'?!!problem:focus==='water'?['motor','hand','filter'].includes(u.kind):u.kind===focus))
  const old=list.scrollTop,selected=list.contains(document.activeElement)?document.activeElement.dataset.pin:null
  const batch=document.createDocumentFragment()
  if(!filtered.length){
   const description=document.createElement('p')
   description.textContent=units.length?(focus==='alerts'?'Утечек и перебоев питания нет':'В этой группе пока нет установок'):'Поставь насос у воды, подведи трубу к баку. Здесь можно найти технику и проверить питание, утечки и ресурс картриджей.'
   batch.append(description)
  }
  for(const {u,problem,detail,pct,spec,dist} of filtered){
   const row=document.createElement('button');row.className='plantRow';row.dataset.pin=String(u.id)
   const image=document.createElement('img');image.alt='';image.src=icons[spec.icon]||''
   const mid=document.createElement('span'),name=document.createElement('b'),sub=document.createElement('small')
   name.textContent=spec.title;sub.textContent=detail;mid.append(name,sub)
   if(pct!=null){
    const gauge=document.createElement('i');gauge.style.setProperty('--pct',pct+'%');mid.append(gauge)
   }
   const end=document.createElement('span')
   end.textContent=pin===u.id?'Убрать метку':'↗ '+dist+' м'
   if(problem){
    const alert=document.createElement('em');alert.textContent=problem;end.prepend(alert)
   }
   row.title=pin===u.id?'Убрать метку':'Показать на площадке'
   row.append(image,mid,end);row.onclick=e=>{e.stopPropagation();pick(u)};batch.append(row)
  }
  list.replaceChildren(batch);list.scrollTop=old
  if(selected!=null)Array.from(list.children).find(row=>row.dataset.pin===selected)?.focus({preventScroll:true})
  next=performance.now()+1500
 }
 function open(){
  sheet.classList.add('plantPanel')
  stats=document.createElement('strong');summary=document.createElement('small')
  const tabs=document.createElement('div')
  tabs.className='plantTabs'
  for(const [id,title] of [['all','Всё'],['alerts','Проблемы'],['water','Насосы и фильтры'],['tank','Баки и цеха'],['gen','Энергия']]){
   const b=document.createElement('button');b.textContent=title;b.setAttribute('aria-pressed',String(focus===id))
   b.onclick=e=>{
    e.stopPropagation();focus=id;for(const child of tabs.children)child.setAttribute('aria-pressed',String(child===b))
    list.scrollTop=0;refresh()
   }
   tabs.append(b)
  }
  list=document.createElement('div');list.className='plantList'
  const tip=document.createElement('small');tip.textContent='Выбери установку, чтобы поставить или убрать метку.'
  content.append(stats,summary,tabs,list,tip);refresh()
 }
 function tick(paused){
  if(paused&&list?.isConnected&&sheet.classList.contains('plantPanel')&&f.party?.active&&performance.now()>next)refresh()
  if(pin==null||paused||g.s.won||f.cinematic){tag.hidden=true;return}
  const u=g.units.find(a=>a.id===pin)
  if(!u){tag.hidden=true;pin=undefined;return}
  const camera=w.camera,dist=distance(u),limitX=.67,limitY=.62
  nav.set(u.x,u.y+1.6,u.z)
  v.copy(nav).applyMatrix4(camera.matrixWorldInverse)
  const behind=v.z>=0
  if(behind){nav.set(Math.sign(v.x||1),0,0)}
  else nav.project(camera)
  const factor=Math.max(1,Math.abs(nav.x)/limitX,Math.abs(nav.y)/limitY)
  const arrow=factor>1?['→','↗','↑','↖','←','↙','↓','↘'][(Math.round(Math.atan2(nav.y,nav.x)*4/Math.PI)+8)%8]:'◆'
  tag.style.left=50+50*nav.x/factor+'%';tag.style.top=50-50*nav.y/factor+'%'
  const label=arrow+' '+(items[u.sku]?.title||'Цель')+' · '+Math.round(dist)+' м'
  if(tag.textContent!==label)tag.textContent=label
  tag.hidden=false
  if(dist<1.6)pin=undefined
 }
 return {open,tick,reset:()=>{pin=undefined;focus='all'}}
}
export const dispatchCss=`
.pit-layer .pit-sheet.plantPanel{width:min(94%,610px);padding:16px}
.plantPanel .content{grid-template-columns:repeat(2,minmax(0,1fr))}
.plantPanel .content>:not(button){grid-column:1/-1}
.plantPanel .content>strong{font:700 19px "Segoe UI";color:#92f4d0}
.plantPanel .content>small{font-size:13px;color:#c3d6e1;white-space:pre-wrap}
.plantTabs{display:flex;gap:4px;overflow:auto;flex-shrink:0;padding:3px 1px}
.pit-layer .plantTabs button{font-size:13px;padding:7px;white-space:nowrap}
.pit-layer .plantTabs [aria-pressed=true]{color:#102d34;background:#8ef2cd}
.plantList{display:grid;grid-auto-rows:max-content;gap:5px;max-height:clamp(72px,min(34vh,calc(85cqh - 292px)),310px);overflow:auto;scrollbar-width:thin}
.plantList>p{color:#c3d6e1;font-weight:400;padding:10px 0}
.pit-layer .plantList button.plantRow{display:grid;align-items:center;text-align:left;gap:10px;grid-template-columns:42px minmax(0,1fr) auto;padding:8px;min-height:68px;height:auto;line-height:1.28;white-space:normal}
.plantRow img{width:42px;height:42px;object-fit:contain}
.plantRow small{display:block;color:#b9d1df;font-size:12px}
.plantRow i{display:block;margin:5px 0 3px;height:4px;max-width:180px;border-radius:4px;background:linear-gradient(to right,#71e6c6 var(--pct),#112732 var(--pct))}
.plantRow span:last-child{text-align:right;font-size:13px;color:#89f4d1}
.plantRow em{display:block;color:#ffbe8e;font:600 12px "Segoe UI"}
.pitPin:not([hidden]){position:absolute;transform:translate(-50%,-50%);background:#082837e8;border:1px solid #6de8ce;color:#a6ffe8;padding:5px 10px;border-radius:12px;max-width:30%;font:600 clamp(12px,1.3vw,16px)/1.3 "Segoe UI",sans-serif;text-align:center;pointer-events:none}
`
