import * as T from 'three'
import {types,titles} from './works.mjs'

// Render the same meshes as the build preview, once per opening of the first store.
function productPicture(f,kind){
 const r=f.w.renderer,prev=r.getRenderTarget(),scene=new T.Scene
 const cam=new T.OrthographicCamera(-2,2,1.3,-1.3,.1,30)
 const item=f.make(kind),box=new T.Box3().setFromObject(item)
 item.position.sub(box.getCenter(new T.Vector3))
 const sun=new T.DirectionalLight(0xffefc7,2.7);sun.position.set(3,6,5)
 scene.add(item,new T.HemisphereLight(0xe2f8ff,0xd7cfba,2.2),sun)
 scene.background=new T.Color('#c6e2ec')
 cam.position.set(3,2,5);cam.lookAt(0,0,0)
 const target=new T.WebGLRenderTarget(320,208,{samples:4})
 target.texture.colorSpace=T.SRGBColorSpace
 const pix=new Uint8Array(320*208*4)
 try{
  r.setRenderTarget(target);r.render(scene,cam);r.readRenderTargetPixels(target,0,0,320,208,pix)
 }finally{r.setRenderTarget(prev);target.dispose()}
 const c=document.createElement('canvas');c.width=320;c.height=208
 c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(pix.buffer),320,208),0,0)
 return c
}

export function storeUI(f,hud){
 const g=f.net,el=document.createElement('div')
 el.className='pit-layer';el.hidden=true
 hud.append(el)
 el.innerHTML=`<style>
 body:has(.pit-layer) #sceneKeys{display:none!important}
 .pit-layer:not([hidden]){position:absolute;inset:0;pointer-events:auto;background:#081d3055;display:grid;place-items:center;overflow:auto;container-type:inline-size;white-space:normal;text-shadow:none;color:#f0f6f4;line-height:1.26;backdrop-filter:blur(2px)}
 .pit-layer *{box-sizing:border-box}
 .pit-layer .pit-sheet{width:min(94%,820px);margin:8px auto;padding:14px;background:linear-gradient(#fff1 1px,transparent 1px) 0 0/24px 24px,linear-gradient(90deg,#fff1 1px,transparent 1px) 0 0/24px 24px,#20679a;border:3px solid #a1daf7;outline:3px solid #113e66;border-radius:6px;box-shadow:0 10px 40px #00172160;font:500 clamp(12px,1.45cqw,16px)/1.32 system-ui}
 .pit-layer header,.pit-layer footer,.pit-layer nav,.pit-layer .price{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
 .pit-layer header strong{font:800 clamp(18px,2.6cqw,30px)/1 system-ui;letter-spacing:-.03em}
 .pit-layer header span{font-weight:750;color:#ffcb6e;margin-left:auto}
 .pit-layer nav{justify-content:start;padding:8px 0}
 .pit-layer button{font:inherit;cursor:pointer;background:#164770;border:1px solid #72b2da;border-radius:4px;color:#eff8f5;min-height:0;height:auto;padding:7px 12px;box-shadow:none}
 .pit-layer button:hover,.pit-layer button:focus-visible{outline:2px solid #ffbc4c;outline-offset:1px}
 .pit-layer button[aria-pressed=true],.pit-layer .resume{background:#ffbf54;color:#102831;font-weight:750;border-color:transparent}
 .pit-layer .catalog{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
 .pit-layer .product{display:flex;flex-direction:column;align-items:stretch;white-space:normal;text-align:left;background:#143f69;overflow:hidden;padding:0;gap:0;position:relative}
 .pit-layer .product canvas{display:block;width:100%;height:clamp(62px,7.5cqw,100px);background:#c6e2ec;object-fit:contain;transform:scaleY(-1)}
 .pit-layer .product b,.pit-layer .product small,.pit-layer .price{margin:6px 11px 0}
 .pit-layer .product b{font-size:1.08em}
 .pit-layer small{color:#d5ecff;font-size:.86em;flex:1}
 .pit-layer .price{padding:7px 0 9px;color:#ffcf77;font-weight:bold;border-top:1px solid #4574a0}
 .pit-layer .price i{font:600 .85em system-ui;color:#84efd2}
 .pit-layer [aria-disabled=true] .price i{color:#e6b39a}
 .pit-layer kbd{position:absolute;top:7px;left:8px;padding:3px 7px;background:#102831;color:#fff;border-radius:5px;font:bold 12px monospace}
 .pit-layer footer{margin-top:8px;color:#fff;font-size:.9em}
 .pit-layer .pit-row{padding:10px 0;border-bottom:1px solid #365660;display:flex;justify-content:space-between;gap:10px}
 .pit-layer .pit-row b{color:#ffca69}
 .pit-layer header [data-act=back]{background:#be3d32;border-color:#ffc1a8}
 .pit-layer header span{background:#0d3a53;padding:5px 12px;color:#90ffc9;border-radius:4px}
 .pit-layer .product:not([aria-disabled=true]) .price i{background:#12814f;color:white;padding:4px 8px;border-radius:3px}
 .pit-layer .product:hover{background:#104f83}
 .pit-layer header strong{text-shadow:0 2px #123b5e}
 @container(max-width:620px){.pit-layer .catalog{grid-template-columns:repeat(2,minmax(0,1fr))}}
 </style><section class="pit-sheet" role="dialog" aria-label="Меню котлована"><header><strong></strong><span></span><button aria-label="Закрыть" data-act="back">✕</button></header><nav></nav><div class="content"></div><footer><span></span><button class="resume" data-act="back">Продолжить</button></footer></section>`
 const find=s=>el.querySelector(s),images={}
 let active=''
 const tabs={shop:'Магазин',help:'Управление',pause:'Смена'}
 const description=()=>({hand:'Качает по E без электричества.',tank:'Хранит '+g.max+' л. E продаёт запас.',motor:g.rate+' л/с. Нужен генератор рядом.',gen:'Питание в радиусе '+g.range.power+' м.',filter:'Ставь перед баком. Цена ×'+g.factor+'.',sale:'Продаёт воду из бака автоматически.'})
 for(const [id,title] of Object.entries(tabs)){
  const b=document.createElement('button');b.textContent=title;b.dataset.act=id;find('nav').append(b)
 }
 const show=tab=>{
  active=tab;el.hidden=false;f.menu=tab==='shop'
  find('header strong').textContent=tabs[tab]
  find('header span').textContent=Math.floor(g.s.money).toLocaleString('ru')+' ₽'
  for(const b of el.querySelectorAll('nav button'))b.setAttribute('aria-pressed',String(b.dataset.act===tab))
  const content=find('.content');content.replaceChildren();content.className=tab==='shop'?'content catalog':'content'
  find('footer span').textContent=tab==='shop'?(g.s.cup&&g.locked?'Сначала купи у терминала · '+g.nextSize.name+' · '+g.nextSize.cost+' ₽':g.s.cup?'Оплата только после установки по E. Отмена — T.':'Сначала подбери стаканчик на берегу по E.'):'Игра на паузе · прогресс сохраняется на этом устройстве'
  if(tab==='shop'){
   for(const [j,k] of types.entries()){
    const b=document.createElement('button'),cost=g.costs[k],missing=Math.max(0,Math.ceil(cost-g.s.money))
    b.className='product';b.dataset.item=j+1;b.setAttribute('aria-disabled',String(!!g.requirement(k)||!!missing||!g.s.cup))
    b.innerHTML='<kbd>'+(j+1)+'</kbd><b>'+titles[k]+'</b><small>'+description()[k]+'</small><div class="price">'+cost+' ₽<i>'+(!g.s.cup?'Нужен стакан':g.requirement(k)?g.requirement(k):missing?'Нужно ещё '+missing+' ₽':'Поставить →')+'</i></div>'
    b.prepend(images[k]??=productPicture(f,k));content.append(b)
   }
  }else{
   const rows=tab==='help'?[['WASD · Shift','Идти · бежать'],['E','Подобрать, набрать воду, продать или установить'],['B · 1–6','Магазин · выбор техники'],['R · G · T','Поворот · сетка · отмена'],['F → F','Выход насоса → вход фильтра или бака'],['M · X','Перенос · разбор с возвратом цены'],['Z · Esc','На берег · пауза']]:[['Продано',Math.floor(g.s.sold)+' л'],['Осталось',Math.ceil(g.s.level[1])+' л'],['Техника',g.units.length+' / 48'],['Время смены',Math.floor(g.s.elapsed/60)+' мин']]
   for(const [key,value] of rows){const row=document.createElement('div');row.className='pit-row';row.innerHTML='<b>'+key+'</b><span>'+value+'</span>';content.append(row)}
   if(tab==='pause'){const b=document.createElement('button');b.textContent='Сбросить смену…';b.dataset.act='reset';b.style.marginTop='14px';content.append(b)}
  }
  el.scrollTop=0
 }
 const resume=()=>{f.menu=false;el.hidden=true;active='';f.pause(false);f.w.canvas.focus();f.w.capturePointer()}
 function choose(n){
  const k=types[n-1]
  if(g.locked&&g.s.cup){find('footer span').textContent='Купи у терминала · '+g.nextSize.name+' · '+g.nextSize.cost+' ₽';return}
  if(g.s.cup&&g.requirement(k)){find('footer span').textContent=g.requirement(k);return}
  if(!g.s.cup||g.s.money<g.costs[k]){find('footer span').textContent=!g.s.cup?'Нужен стаканчик. Нажми E рядом с ним.':'Не хватает '+Math.ceil(g.costs[k]-g.s.money)+' ₽';return}
  resume();f.keypress('Digit'+n)
 }
 el.onclick=e=>{
  const b=e.target.closest('button');if(!b)return
  if(b.dataset.item)return choose(Number(b.dataset.item))
  const act=b.dataset.act
  if(act==='back')resume()
  else if(act==='reset'){if(f.resetShift())resume()}
  else show(act)
 }
 return {show,choose,resume,update(paused){
  if(paused&&!active)show(f.menu?'shop':'pause')
  if(!paused&&active){active='';el.hidden=true;f.menu=false}
 }}
}

export function installGauge(d,g){
 const c=document.createElement('canvas');c.width=1024;c.height=448
 const ctx=c.getContext('2d'),map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
 const face=new T.Mesh(new T.PlaneGeometry(3.05,1.34),new T.MeshBasicMaterial({map}))
 face.position.set(0,1.49,.112);d.model.add(face)
 let last=''
 return ()=>{
  const n=Math.ceil(g.s.level[1]),speed=Math.round(g.speed||0),key=n+'-'+speed
  if(last===key)return;last=key
  ctx.fillStyle='#0a2028';ctx.fillRect(0,0,c.width,c.height)
  ctx.fillStyle='#ffc560';ctx.fillRect(0,0,24,448)
  ctx.font='bold 46px Arial';ctx.textAlign='left';ctx.fillText('ОСТАТОК ВОДЫ',66,82)
  ctx.textAlign='right';ctx.fillStyle='#85ecda';ctx.fillText(speed+' л/с',960,82)
  ctx.fillStyle='#f9fff1';ctx.font='bold 192px Arial';ctx.fillText(n.toLocaleString('ru')+' л',960,300,895)
  ctx.fillStyle='#32525a';ctx.fillRect(66,356,894,38)
  ctx.fillStyle='#58e2ca';ctx.fillRect(66,356,894*g.ratio(1),38)
  map.needsUpdate=true
 }
}
