import * as T from 'three'
import {group,quad} from './city.mjs'
import {fleet,decor,flightSpeed,mods as upgrades} from './program.mjs'
const $=id=>document.getElementById(id)
const labels=[['Скорость','⚡'],['Торможение','◎'],['Доход','★']]
export function showroom(renderer,cash,baseSpeed,changed){
 const d=cash.data
 const mods=labels.map(([label,icon],i)=>[label,'+'+upgrades[i].step+[' м/с · крылья',' · кольца','% · полосы'][i],icon])
 const safe=s=>{const el=document.createElement('span');el.textContent=s;return el.innerHTML}
 let tab='fleet',cache=new Map()
 function picture(i){
  const key=i+':'+d.levels.join('')
  if(cache.has(key))return cache.get(key)
  const scene=new T.Scene(),c=new T.OrthographicCamera(-1.48,1.48,1.48,-1.48,.01,20)
  scene.background=new T.Color('#ffffff')
  const root=group(scene);quad(root,fleet[i].color,fleet[i].skin,d.levels)
  c.position.set(1.7,2.4,-3.3);c.lookAt(0,0,0)
  const sun=new T.DirectionalLight('#fff8e6',2.4);sun.position.set(3,5,-4)
  scene.add(sun,new T.HemisphereLight('#ffffff','#bdceff',2))
  const src=renderer.domElement,side=Math.min(520,src.width,src.height),scale=renderer.getPixelRatio()
  renderer.setViewport(0,0,side/scale,side/scale);renderer.render(scene,c)
  const can=document.createElement('canvas');can.width=can.height=320;can.getContext('2d').drawImage(src,0,src.height-side,side,side,0,0,320,320)
  renderer.setViewport(0,0,src.width/scale,src.height/scale)
  root.traverse(o=>o.geometry?.dispose())
  const url=can.toDataURL();cache.set(key,url);return url
 }
 let timer
 $('shop').addEventListener('close',()=>clearTimeout(timer))
 function render(){
  clearTimeout(timer)
  const wait=Math.max(0,Math.ceil((d.ready-Date.now())/1000))
  if(wait&&tab==='fleet'&&!cash.price(0))timer=setTimeout(render,1000)
  $('bank').textContent='● '+d.coins.toLocaleString('ru')
  $('offers').replaceChildren()
  $('offers').className=tab
  for(const a of document.querySelectorAll('#tabs button'))a.setAttribute('aria-pressed',String(tab===a.dataset.tab))
  $('save').textContent=!cash.price(0)&&tab==='fleet'?'Банкротство! Мастерская восстановит первую модель бесплатно. Улучшения сохранятся.':d.volatile?'Хранилище недоступно. Прогресс только в этой вкладке.':tab==='fleet'?'Цена за 1 дрон. В «Разрушениях» столкновение с декорацией расходует дрон даже при неудаче. В свободном полёте потерь нет.':tab==='mods'?'Улучшения остаются навсегда и меняют вид всех моделей.':'Покупай уровни по порядку. Новая обстановка появится сразу.'
  const rows=tab==='fleet'?fleet:tab==='mods'?mods:decor
  rows.forEach((v,i)=>{
   if(tab==='mods'&&!upgrades[i].cap)return
   const card=document.createElement('article')
   const m=tab==='fleet',home=tab==='home'
   const active=m&&d.selected===i&&d.stock[i]>0,done=home?i<d.home:!m&&d.levels[i]>=upgrades[i].cap,locked=home&&i>d.home
   const price=m?cash.price(i):home?v[2]:cash.cost(i)
   const image=m?'<img alt="" src="'+picture(i)+'">':home?['✦','▣','♛'][i]:v[2]
   card.className='skin'+(m?v.skin:i)+(active?' chosen':'')
   card.innerHTML='<div class="art">'+image+'<span>'+(m?'КЛАСС '+v.rank:home?'ЭТАП '+(i+1):'УР. '+d.levels[i]+' / '+upgrades[i].cap)+'</span></div><h3>'+safe(m?v.name:v[0])+'</h3><div class="desc">'+safe(m?flightSpeed(baseSpeed,i,d.levels[0])+' м/с · '+v.desc:v[1])+'</div>'
   function action(text,kind,disabled,cls){
    const btn=document.createElement('button');btn.className=cls;btn.textContent=text;btn.disabled=disabled
    btn.onclick=()=>{if(cash.order(kind,i)){changed(kind,i);render()}}
    card.append(btn)
   }
   if(m)action((active?'✓ Выбран':d.stock[i]?'Выбрать':'В ангаре')+' · '+d.stock[i], 'pick',active||!d.stock[i],'pick')
   action(done?'✓ Готово':locked?'Сначала этап '+i:price?(m?'Купить':'Улучшить')+'  ● '+price:wait?'Ремонт · '+wait+' с':'Забрать бесплатно',tab,(!price&&wait>0)||done||locked||d.coins<price,'buy')
   $('offers').append(card)
  })
 }
 for(const a of document.querySelectorAll('#tabs button'))a.onclick=()=>{tab=a.dataset.tab;render()}
 return ()=>{tab='fleet';render();$('shop').showModal();$('shop').scrollTop=0}
}