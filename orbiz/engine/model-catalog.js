'use strict';
// Compact catalog of every placeable 3D model the engine can show.
// Geometry lives in GLB files or procedural builders; this file only names them.
(function(){
 const glb=(id,title,category,file,source)=>({
  id,title,category,kind:'glb',source,file,
  url:()=>new URL(file,typeof orbizLibraryRoot!=='undefined'?orbizLibraryRoot:new URL('../',location.href)).href
 });
 const builtin=[
  glb('model-people-runner','Кай · Курьер','Персонажи','models/people-runner.glb','Коллекция Orbiz'),
  glb('model-people-partner','Тая · Альпинист','Персонажи','models/people-partner.glb','Коллекция Orbiz'),
  glb('model-people-mechanic','Бим · Механик','Персонажи','models/people-mechanic.glb','Коллекция Orbiz'),
  glb('model-people-comet','Вега · Звездочёт','Персонажи','models/people-comet.glb','Коллекция Orbiz'),
  glb('model-people-sprout','Лён · Садовник','Персонажи','models/people-sprout.glb','Коллекция Orbiz'),
  glb('model-people-runner-hands','Кай · руки','Персонажи','models/people-runner-hands.glb','Вид от первого лица'),
  glb('model-people-partner-hands','Тая · руки','Персонажи','models/people-partner-hands.glb','Вид от первого лица'),
  glb('model-people-mechanic-hands','Бим · руки','Персонажи','models/people-mechanic-hands.glb','Вид от первого лица'),
  glb('model-people-comet-hands','Вега · руки','Персонажи','models/people-comet-hands.glb','Вид от первого лица'),
  glb('model-people-sprout-hands','Лён · руки','Персонажи','models/people-sprout-hands.glb','Вид от первого лица'),
  glb('model-rover','Лунный ровер','Космос','models/rover.glb','Коллекция Orbiz'),
  glb('model-rocket','Стартовая ракета','Космос','models/rocket.glb','Коллекция Orbiz'),
  glb('model-satellite','Спутник «Луч»','Космос','models/satellite.glb','Коллекция Orbiz'),
  glb('model-habitat','Жилой модуль','Космос','models/habitat.glb','Коллекция Orbiz'),
  glb('model-drone','Разведывательный дрон','Космос','models/drone.glb','Коллекция Orbiz'),
  glb('model-radar','Станция связи','Космос','models/radar.glb','Коллекция Orbiz'),
  glb('repo-car','Автомобиль','Техника','../avtopraktik/car.glb','Репозиторий'),
  glb('repo-coupe','Купе','Техника','../avtopraktik/coupe.glb','Репозиторий'),
  glb('model-pine','Горная ель','Природа','models/pine.glb','Коллекция Orbiz'),
  glb('model-palm','Островная пальма','Природа','models/palm.glb','Коллекция Orbiz'),
  glb('model-mushrooms','Грибная поляна','Природа','models/mushrooms.glb','Коллекция Orbiz'),
  glb('model-crystals','Гроздь кристаллов','Природа','models/crystals.glb','Коллекция Orbiz'),
  glb('model-cactus','Пустынный кактус','Природа','models/cactus.glb','Коллекция Orbiz'),
  glb('model-rocks','Горная осыпь','Природа','models/rocks.glb','Коллекция Orbiz'),
  glb('model-gate','Врата портала','Постройки','models/gate.glb','Коллекция Orbiz'),
  glb('model-tower','Смотровая башня','Постройки','models/tower.glb','Коллекция Orbiz'),
  glb('model-bridge','Деревянный мост','Постройки','models/bridge.glb','Коллекция Orbiz'),
  glb('model-windmill','Мельница','Постройки','models/windmill.glb','Коллекция Orbiz'),
  glb('model-hut','Домик лесника','Постройки','models/hut.glb','Коллекция Orbiz'),
  glb('model-well','Каменный колодец','Постройки','models/well.glb','Коллекция Orbiz'),
  glb('model-chest','Сундук путешественника','Предметы','models/chest.glb','Коллекция Orbiz'),
  glb('model-crate','Грузовой ящик','Предметы','models/crate.glb','Коллекция Orbiz'),
  glb('model-lantern','Походный фонарь','Предметы','models/lantern.glb','Коллекция Orbiz'),
  glb('model-potion','Флакон алхимика','Предметы','models/potion.glb','Коллекция Orbiz'),
  glb('model-barrel','Старая бочка','Предметы','models/barrel.glb','Коллекция Orbiz'),
  glb('model-battery','Блок питания','Предметы','models/battery.glb','Коллекция Orbiz')
 ];
 const shapes=[
  ['box','Куб'],['sphere','Сфера'],['cylinder','Цилиндр'],['capsule','Капсула'],['plane','Плоскость'],['terrain','Ландшафт']
 ].map(([shape,title])=>({id:'shape-'+shape,title,category:'Формы',kind:'shape',shape,source:'Движок'}));
 const pilots=[
  {id:'pilot-third',title:'Герой · со спины',category:'Персонажи',kind:'pilot',mode:'third',source:'Движок'},
  {id:'pilot-first',title:'Герой · от глаз',category:'Персонажи',kind:'pilot',mode:'first',source:'Движок'}
 ];
 const kits=()=>Object.keys(typeof sceneKits==='object'?sceneKits:{}).map(name=>({
  id:'kit-'+name,title:name,category:'Конструкции',kind:'kit',kit:name,source:'Конструктор сцены'
 }));
 window.OrbizModelCatalog={
  builtin,shapes,pilots,kits,
  categories:['Все','Персонажи','Космос','Техника','Природа','Постройки','Предметы','Конструкции','Формы','Проект','Библиотека'],
  local(){return [...builtin,...pilots,...shapes,...kits()]},
  async community(){
   try{
    const cfg=await orbizLoadConfig(),base=String(cfg.supabaseUrl||'').replace(/\/+$/,'');
    if(!base)return [];
    const out=[];
    for(let offset=0;offset<5000;offset+=500){
     const res=await fetch(base+'/rest/v1/rpc/list_assets',{method:'POST',headers:{apikey:cfg.supabaseAnonKey,authorization:'Bearer '+cfg.supabaseAnonKey,'content-type':'application/json'},body:JSON.stringify({p_offset:offset,p_limit:500}),credentials:'omit'});
     if(!res.ok)break;
     const page=(await res.json()).items||[];
     for(const a of page){
      const ext=String(a.ext||'').toLowerCase();
      if(!['glb','gltf'].includes(ext)&&a.kind!=='model')continue;
      const id=String(a.id||'');
      if(!id)continue;
      out.push({
       id:'lib-'+id,libraryId:id,title:String(a.title||'Модель').slice(0,60),
       category:'Библиотека',kind:'library',source:'Каталог Orbiz',
       url:()=>base+'/storage/v1/object/public/'+(cfg.bucket||'orbiz-library')+'/'+a.path
      });
     }
     if(page.length<500)break;
    }
    return out;
   }catch{return []}
  }
 };
})();
