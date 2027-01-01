'use strict';
const appearance=(()=>{
 const defaults={theme:'dark',accent:'violet',density:'standard'};
 const options={
  theme:[['light','Светлая'],['dark','Тёмная'],['system','Как в системе']],
  accent:[['violet','Фиолетовый'],['blue','Синий'],['green','Зелёный']],
  density:[['standard','Обычные'],['compact','Компактные']]
 };
 const storageKey='orbiz-library-appearance';
 const systemDark=matchMedia('(prefers-color-scheme: dark)');
 let current={...defaults};
 try{
  const saved=JSON.parse(localStorage.getItem(storageKey));
  for(const key of Object.keys(defaults)){
   if(options[key].some(([value])=>value===saved?.[key]))current[key]=saved[key];
  }
 }catch{}
 function apply(){
  const {dataset}=document.documentElement;
  dataset.theme=current.theme==='system'?(systemDark.matches?'dark':'light'):current.theme;
  dataset.accent=current.accent;
  dataset.density=current.density;
 }
 function update(next){
  current={...current,...next};apply();
  try{localStorage.setItem(storageKey,JSON.stringify(current))}catch{}
 }
 systemDark.addEventListener('change',apply);
 apply();
 return {options,values:()=>({...current}),update,reset:()=>update(defaults)};
})();

document.addEventListener('DOMContentLoaded', () => {
(() => {
  const anchor = document.querySelector('#appearanceSettings, #appearanceButton');
  if (!anchor || document.querySelector('#orbiz-winter-toggle')) return;
  const header = anchor.closest('header');
  const scene = document.querySelector('#workspace, .hero-art');
  if (!header || !scene) return;


  function layer(parent, name) {
    const node = document.createElement('span');
    node.className = name;
    node.setAttribute('aria-hidden', 'true');
    parent.prepend(node);
    return node;
  }
  for (const [selector, count] of [['header.top',3],['.hero',5],['.categories h2',2],['.catalog-head',2],['footer',3]]) {
    const section = document.querySelector(selector);
    if (!section) continue;
    const lights = layer(section,'orbiz-garlands');
    for (let i=0; i<count; i++) layer(lights,'orbiz-lights');
  }
  const corners = layer(document.body,'orbiz-corners');
  for (let i=0; i<4; i++) layer(corners,'orbiz-cane');
  const snow = layer(document.body, 'orbiz-flurry orbiz-page-snow');
  for (let i=0; i<44; i++) {
    const flake = document.createElement('i');
    snow.append(flake);
  }
  const village = document.createElement('canvas');
  village.className='orbiz-village';
  village.width=480;
  village.height=270;
  village.setAttribute('aria-hidden','true');
  scene.append(village);
  const ctx=village.getContext('2d');
  if(ctx && window.PixelArt) {
    window.PixelArt.drawBackground(ctx,'winter-market',480,270);
    window.PixelArt.drawSprite(ctx,'winter-santa',345,249,80,'idle',0,1);
    window.PixelArt.drawSprite(ctx,'winter-deer',407,248,62,'idle',0,-1);
  }
  const button = document.createElement('button');
  button.type = 'button';
  button.id = 'orbiz-winter-toggle';
  button.textContent = '❄';
  button.setAttribute('aria-label','Новогодняя тема');
  anchor.before(button);
  const key = 'orbiz-winter-theme';
  function show(enabled) {
    document.documentElement.classList.toggle('orbiz-winter', enabled);
    button.setAttribute('aria-pressed', String(enabled));
    button.title = (enabled ? 'Выключить' : 'Включить') + ' новогоднюю тему';
  }
  let saved = false;
  try { saved = localStorage.getItem(key) === 'on'; } catch {}
  show(saved);
  button.onclick = () => {
    const enabled = button.getAttribute('aria-pressed') !== 'true';
    show(enabled);
    try { localStorage.setItem(key, enabled ? 'on' : 'off'); } catch {}
  };
})();

}, { once: true });
