'use strict';
const appearance=(()=>{
 const defaults={theme:'dark',accent:'gold',density:'standard'};
 const options={
  theme:[['light','Светлая'],['dark','Тёмная'],['system','Как в системе']],
  accent:[['gold','Золото'],['white','Белый'],['red','Бордовый'],['navy','Тёмно-синий']],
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
