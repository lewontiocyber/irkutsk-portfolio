export function guide(game){
 const mountain=game==='alpine',key='orbiz.guide.'+game
 const $=id=>document.getElementById(id)
 const trigger=$('guideOpen'),hud=$('hud'),help=document.createElement('dialog'),box=document.createElement('div')
 help.id='controlsSheet';box.id='keyGuide'
 help.innerHTML='<div class="guideHead"><h2>Управление</h2><button aria-label="Закрыть" type="button">×</button></div><div class="entries"></div><label><input type="checkbox"> Памятка во время игры</label>'
 help.setAttribute('aria-label','Управление')
 box.innerHTML='<button type="button" aria-label="Скрыть памятку"><span>Управление</span><kbd>H</kbd></button><div class="entries"></div>'
 document.body.append(help);hud.append(box)
 const checkbox=help.querySelector('input')
 let show=!matchMedia('(pointer:coarse)').matches
 try{const saved=localStorage.getItem(key);if(saved!==null)show=saved==='1'}catch{}
 function apply(){
  checkbox.checked=show;box.hidden=!show;hud.classList.toggle('guideOff',!show)
 }
 function toggle(){show=!show;apply();try{localStorage.setItem(key,show?'1':'0')}catch{}}
 checkbox.onchange=toggle;box.querySelector('button').onclick=toggle
 help.querySelector('button').onclick=()=>help.close()
 help.addEventListener('click',e=>{if(e.target===help){const r=help.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)help.close()}})
 trigger.onclick=()=>help.showModal()
 document.addEventListener('keydown',e=>{
  if(e.code==='KeyH'&&!e.repeat&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&(!hud.hidden||help.open)&&!$('shop')?.open){e.preventDefault();e.stopImmediatePropagation();toggle()}
 },true)
 function fill(el,list){
  const entries=el.querySelector('.entries');entries.replaceChildren()
  for(const [keys,action] of list){
   const row=document.createElement('div'),kbd=document.createElement('kbd'),desc=document.createElement('span')
   kbd.textContent=keys;desc.textContent=action;row.append(kbd,desc);entries.append(row)
  }
 }
 apply()
 return (controls={})=>{
  const cam=controls.camera?.slice(3)||'V',anchor=controls.anchor?.slice(3)||'E'
  const list=mountain?
   [['W A S D','Шаг'],['Мышь','Осмотр'],['ЛКМ / ПКМ','Ледорубы по очереди'],[anchor,'Зажать · ставить / снять'],['Shift','С W · вдоль гребня'],['F','Отпустить хват'],[cam,'Сменить вид'],['P','Пауза']]:
   [['E','Пульт / пилот'],['W A S D','Движение'],['Мышь','Направление полёта'],['Пробел / C','Вверх / вниз'],['Q / R','Крен'],['Shift','Ускорение'],['V','Сменить вид'],['U','Магазин'],['P','Пауза']]
  fill(box,list)
  fill(help,[...list,['K','Качание камеры'],['H','Скрыть / вернуть памятку'],mountain?['R','Начать заново']:['O','Сбросить город']])
 }
}