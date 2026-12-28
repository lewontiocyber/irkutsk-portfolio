import * as T from 'three'
import {dispatch,dispatchCss} from './dispatch.mjs'
import {skills,train} from './expansion.mjs'
export function playerUI(f,hud,sheet,money,state,items,icons,clear){
 const g=f.net,w=f.w,[info,goal,hint]=hud.children,body=w.player.body
 f.shortHint=msg=>{hint.textContent=msg;hint.style.display='block'}
 // Keep the decorative forest and boulder belt beyond the expanded buildable banks.
 const matrix=new T.Matrix4(),wide=f.ground.some(o=>o.n.a.name==='Стройплощадка'&&o.n.root.scale.x>=44)
 if(wide)for(const m of f.root.children){
  if(m.isInstancedMesh){
   for(let i=0;i<m.count;i++){
    m.getMatrixAt(i,matrix)
    const a=matrix.elements,x=a[12],z=a[14]
    if(Math.abs(x)>=70&&Math.abs(z)<61){
     a[12]+=Math.sign(x)*20;m.setMatrixAt(i,matrix)
    }
   }
   m.instanceMatrix.needsUpdate=true;m.boundingSphere=null
  }else if(m.position.y===-15&&m.scale.x===32)m.position.x*=1.65
 }
 let swimming=false,jump=false
 const original=f.afterStep.bind(f),walk=w.player.player
 walk.jump ||= 4.35
 const speed=walk.speed,sprint=walk.sprint
 function swim(on){
  swimming=on;walk.speed=on?3.5:speed;walk.sprint=on?4.7:sprint
 }
 f.afterStep=()=>{
  const p=body.translation(),v=body.linvel(),h=g.height,space=w.keys.has('Space')
  const inLake=g.s.level[1]>0&&Math.abs(p.x)<48.1&&Math.abs(p.z)<36.1
  if(inLake&&h> -11.25&&p.y<=h+.18&&v.y<=.1){
   swim(true)
   const step=Math.min(.05,w.physics.timestep||1/60),depth=h+.18-p.y
   const rise=depth*(1-Math.exp(-14*step))
   body.setTranslation({...p,y:p.y+Math.min(rise,step*4.8)},true)
   const damp=Math.exp(-9*step)
   body.setLinvel({...v,y:space&&!jump?5.65:Math.max(-1,v.y)*damp},true)
  }else{
   if(swimming)swim(false)
   if(p.y<-12.7)original()
  }
  const k=swimming?1+.2*(g.s.skills?.swim||0):1+.12*(g.s.skills?.speed||0)
  walk.speed=(swimming?3.5:speed)*k;walk.sprint=(swimming?4.7:sprint)*k
  jump=space
 }
 const home=()=>{
  f.transferJob=null;f.holding=false;f.lever=null;f.stroke=0;clear();swim(false)
  w.keys.clear();f.home();f.save();f.ui.resume()
 }
 const css=document.createElement('style')
 css.textContent=`
 .q21money{position:absolute;top:14px;left:16px;display:flex;align-items:center;gap:10px;background:#0a201fdf;padding:8px 13px;border:1px solid #89ffc740;border-radius:11px;color:#75f7a9;font:750 clamp(18px,2.1vw,30px)/1.15 "Segoe UI Variable","Segoe UI",sans-serif;font-variant-numeric:tabular-nums;letter-spacing:-.03em;box-shadow:0 3px 14px #061b2226}
 .q21money svg{width:1.28em;height:1.05em}
 .pit-layer .pit-sheet.q21{position:absolute;inset:0;margin:auto;max-height:92%;height:fit-content;overflow:auto;width:min(92%,460px);background:#10232df7;color:#f6fafb;border:1px solid #5b7782;outline:0;border-radius:15px;padding:20px;font:600 15px/1.35 "Segoe UI",sans-serif}
 .pit-layer .q21 header strong{font:700 25px "Segoe UI";text-shadow:none}
 .pit-layer .q21 nav,.pit-layer .q21 footer{display:none}
 .pit-layer .q21 header span{background:none;color:#75f7a9}
 .pit-layer .q21 .content{display:grid;gap:7px;max-height:none;overflow:visible;margin-top:12px;padding:0}
 .pit-layer .q21 button{padding:10px;border:1px solid #57717e;background:#243d4a;border-radius:8px;color:white;font:600 15px "Segoe UI"}
 .pit-layer .q21 button:hover{background:#356077}
 .pit-layer .q21 .go21{background:#69e8ad;color:#0b3026;border:0}
 .pit-layer .q21 .entry21{display:flex;align-items:center;gap:10px;justify-content:space-between;padding:5px 0;border-bottom:1px solid #ffffff20;text-align:right;font-size:14px}
 .q21 .entry21 b{white-space:nowrap;color:#82efbd}
 `
 css.textContent+=dispatchCss
 hud.append(css)
 const cash=document.createElement('div')
 cash.className='q21money'
 cash.innerHTML='<svg viewBox="0 0 36 28" fill="none" aria-hidden="true"><rect x="1" y="6" width="31" height="19" rx="3" fill="#269563" transform="rotate(-8 16 15)"/><rect x="4" y="3" width="31" height="19" rx="3" fill="#75f7a9"/><rect x="7" y="6" width="25" height="13" rx="2" stroke="#1b754e" stroke-width="1.5"/><circle cx="19.5" cy="12.5" r="5" fill="#197048"/><path d="M10 12.5h2m15 0h2" stroke="#197048" stroke-width="2"/></svg><span></span>'
 hud.append(cash);info.style.display=goal.style.display='none'
 let mode='',last='',custom=false
 const rows=[['WASD','Движение и плавание'],['Shift','Ускориться'],['Пробел','Прыгнуть или выбраться из воды'],['E','Действие · на приёмке сдать всю воду'],['Зажать E','У воды наполнить всю тару'],['1–5 · Колесо','Выбрать предмет'],['Shift + 1–5','Перенести слот или объединить стопки'],['0 · ЛКМ','Молоток · разобрать'],['ЛКМ','Поставить · удерживай для линии'],['R','Повернуть технику, трубу или провод'],['Shift + E','Закрыть или открыть ручной насос'],['E у трубы / мотора','Переключить кран'],['E у бака','Взять / вылить · Shift+E слить остаток'],['E у ящика','Хранение вещей'],['E у лестницы','Подъём или спуск'],['J','Диспетчерская · найти технику'],['P / Esc','Пауза'],['H','Управление']]
 const content=sheet.querySelector('.content'),resume=f.ui.resume
 const plant=dispatch(f,items,icons,hud,sheet,content)
 function plain(){content.querySelector('.pitAdmin')?.remove();custom=false;mode='';sheet.classList.remove('q21','plantPanel')}
 f.ui.resume=()=>{plain();resume()}
 f.openOnline=()=>menu('coop')
 function menu(help){
  f.pause(true);f.ui.show('pause');custom=true;mode=help?'help':'pause'
  sheet.classList.remove('plantPanel');sheet.classList.add('q21')
  sheet.querySelector('[data-act=back]').onclick=e=>{e.stopPropagation();f.ui.resume()}
  sheet.querySelector('header strong').textContent=help==='dispatch'?'Диспетчерская':help==='saves'?'Сохранения':help==='awards'?'Достижения':help==='skills'?'Прокачка':help==='coop'?'Вместе':help?'Управление':'Пауза'
  sheet.querySelector('header span').textContent=money()
  content.replaceChildren()
  function btn(label,action,main){
   const b=document.createElement('button');b.textContent=label;b.className=main?'go21':''
   b.onclick=e=>{e.stopPropagation();action()};content.append(b)
  }
  function entry(a,b){
   const el=document.createElement('div');el.className='entry21'
   const l=document.createElement('b');l.textContent=a;el.append(l,document.createTextNode(b));content.append(el)
  }
  sheet.scrollTop=0
  if(help==='dispatch'){plant.open()}else if(help==='saves'&&!f.party?.active){
   entry('Одиночная игра','Автосохранение отдельно от ручных копий')
   for(let i=1;i<=5;i++){
    const key=f.key+':slot:'+i
    let snap
    try{snap=JSON.parse(localStorage.getItem(key))}catch{}
    entry('Слот '+i,snap?new Date(snap.at).toLocaleString('ru')+' · '+snap.data.units.length+' построек':'Пусто')
    btn(snap?'Перезаписать':'Сохранить',()=>{
     if(snap&&!confirm('Заменить сохранение '+i+'?'))return
     try{
      const data=structuredClone(g.s)
      if(data.flood)data.level[1]/=data.city?10000:100
      localStorage.setItem(key,JSON.stringify({data,at:Date.now()}));menu('saves')
     }catch{entry('Ошибка','Не хватает места для сохранения')}
    })
    if(snap){
     btn('Загрузить',()=>{
      if(!confirm('Заменить текущий мир сохранением '+i+'?'))return
      try{localStorage.setItem(f.key,JSON.stringify(snap.data));f.save=()=>{};location.reload()}catch{entry('Ошибка','Не удалось загрузить мир')}
     })
     btn('Удалить',()=>{if(confirm('Удалить сохранение '+i+'?')){localStorage.removeItem(key);menu('saves')}})
    }
   }
  }else if(help==='awards'){
   entry('Оптовик',g.s.sold>=320?'✓ Шестой слот открыт':Math.floor(g.s.sold)+' / 320 л продано · награда — шестой слот')
   entry('Первый свет',g.s.flood?'✓ Маяк зажжён':'Осуши котлован и установи линзу')
   entry('После паводка',g.s.won?'✓ Три смены завершены':'Восстанови маяк после падения метеорита и в городе')
  }else if(help==='skills'){
   entry('За каждый уровень','Улучшения сохраняются после прорыва плотины')
   for(const [id,title] of Object.entries(skills)){
    const n=g.s.skills?.[id]||0,cost=[25,120,600,3000,15000][n]
    btn(title+' · '+n+'/5 · '+(cost?'$'+cost:'Максимум'),()=>{if(train(f,id))menu('skills')})
    content.lastElementChild.disabled=!cost||g.s.money<cost*10
   }
  }else if(help==='coop'){
   f.party.panel(entry,btn,content,()=>{if(custom&&mode==='help'&&sheet.querySelector('header strong').textContent==='Вместе')menu('coop')})
  }else if(help){
   for(const row of rows)entry(...row)
   entry('Сетка','Клетка 0,5 м. Зелёный контур — можно ставить, красный — место занято или не подходит.')
   entry('Фильтр','Подведи одну трубу от насоса, вторую от фильтра к баку или розливу. Наведи на трубу, чтобы увидеть расход.')
   entry('Труба','Между насосом и баком оставь 1 клетку. Между баками веди от источника.')
   entry('Гидрант','Соедини с баком для автопродажи')
   entry('Тариф','После 80 / 500 / 2400 л проданной воды цена вырастет до 22 / 35 / 50¢')
   entry('Конвейер','Начни у роликов «Приём груза». Доведи ленту до цеха. Зелёная стрелка — путь готов. Лёд и 12 бутылок отправляются сами. С грузом в руках нажми E на ленте.')
   entry('Производство','Для льда и розлива нужна чистая вода из фильтра или бака. R меняет поворот конвейера.')
  }
  else{
   entry('Котлован',Math.ceil(g.s.level[1]).toLocaleString('ru')+' л · '+Math.round(g.speed)+' л/с')
   if(f.sim)entry('Цена за литр', '$'+(f.sim.price()/10).toFixed(2))
   entry('Продано',Math.floor(g.s.sold)+' л')
   entry('Утечки',Math.round(g.s.spilled||0)+' л')
   entry('Погода',f.rain>.1?'Дождь':'Ясно')
   if(g.s.cup&&!state().noVessel)entry(g.vessel,g.capacity<1?Math.floor(g.s.carry*1000+1e-7)+' / '+Math.round(g.capacity*1000)+' мл':Math.floor(g.s.carry+1e-8)+' / '+g.capacity+' л')
   const count=state().pending.reduce((v,x)=>v+x.count,0)
   if(count)entry('Резерв',count+' шт. · займут свободные слоты')
   btn('Продолжить',f.ui.resume,true)
   if(!f.party?.active)btn('Сохранения',()=>menu('saves'))
   btn('Гараж · N',()=>{f.ui.resume();f.depot?.()})
   btn('Диспетчерская · J',()=>menu('dispatch'))
   btn('Достижения',()=>menu('awards'))
   btn('Прокачка персонажа',()=>menu('skills'))

   btn('Играть онлайн',()=>menu('coop'))
   btn('Возродиться на берегу',home)
   btn('Управление · H',()=>menu(true))
   for(const b of sheet.querySelectorAll('nav button'))if(!b.dataset.act&&b.style.display!=='none')btn(b.textContent,()=>{plain();b.click()})
   if(!f.party?.active)btn('Начать заново…',()=>{if(f.resetShift()){plant.reset();home()}})
  }
  if(help){btn('Назад',()=>menu(false));btn('Продолжить',f.ui.resume,true)}
 }
 window.addEventListener('keydown',e=>{
  if(!f.ready||e.target.closest?.('input,textarea,dialog'))return
  if(e.code==='Space'){e.preventDefault();return}
  if(custom&&e.code==='KeyR'){e.stopImmediatePropagation();return}
  if(e.code==='KeyJ'&&!g.s.won&&!f.cinematic){
   if(w.ui.paused()&&!custom)return
   e.preventDefault();e.stopImmediatePropagation()
   if(!e.repeat){if(sheet.classList.contains('plantPanel'))f.ui.resume();else menu('dispatch')}
   return
  }
  if(!['KeyP','KeyH','Escape'].includes(e.code))return
  e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return
  if(e.code==='KeyH'){if(mode==='help')f.ui.resume();else menu(true)}
  else if(w.ui.paused())f.ui.resume()
  else menu(false)
 },{capture:true,signal:f.events.signal})
 const draw=f.draw
 f.draw=(dt,paused)=>{
  draw(dt,paused)
  if(!paused&&custom)plain()
  plant.tick(paused)
  if(paused&&!custom&&!f.menu&&sheet.querySelector('header strong').textContent==='Смена')menu(false)
  cash.hidden=paused;cash.style.display=paused?'none':'flex'
  const value=money()
  if(last!==value){last=value;cash.lastElementChild.textContent=value}
  const msg=hint.textContent
  const brief=performance.now()<f.until||f.transferJob||g.s.won||f.ghost||f.line.selected()||/Открыть магазин|продать 1 ×|слей воду|предмет для продажи/.test(msg)
  hint.style.display=!paused&&brief&&!/WASD|F порт|ЛКМ · разобрать|E действие/.test(msg)?'block':'none'
 }
}
