'use strict';
// Compact catalog of every placeable 3D model the engine can show.
// Geometry lives in GLB files or procedural builders; this file only names them.
(function(){
 const tags={
  'model-people-runner':'человек персонаж игрок герой курьер runner character player люди',
  'model-people-partner':'человек персонаж игрок герой альпинист partner character player люди',
  'model-people-mechanic':'человек персонаж игрок герой механик mechanic character player люди',
  'model-people-comet':'человек персонаж игрок герой звездочёт comet character player люди',
  'model-people-sprout':'человек персонаж игрок герой садовник sprout character player люди',
  'model-people-runner-hands':'руки кисти fpv first person hands персонаж',
  'model-people-partner-hands':'руки кисти fpv first person hands персонаж',
  'model-people-mechanic-hands':'руки кисти fpv first person hands персонаж',
  'model-people-comet-hands':'руки кисти fpv first person hands персонаж',
  'model-people-sprout-hands':'руки кисти fpv first person hands персонаж',
  'model-rover':'машина тачка авто автомобиль ровер луноход car vehicle rover техника',
  'model-rocket':'ракета космос rocket space корабль',
  'model-satellite':'спутник космос satellite space связь',
  'model-habitat':'дом здание постройка модуль habitat building house космос',
  'model-drone':'дрон квадрокоптер drone техника космос',
  'model-radar':'радар антенна станция radar связь космос',
  'repo-car':'машина тачка авто автомобиль car vehicle auto техника седан',
  'repo-coupe':'машина тачка авто автомобиль купе coupe car vehicle auto техника',
  'model-pine':'дерево ёлка ель лес pine tree forest природа хвоя',
  'model-palm':'дерево пальма лес palm tree forest природа остров',
  'model-mushrooms':'гриб грибы поляна mushroom природа лес',
  'model-crystals':'кристалл кристаллы камень crystal природа',
  'model-cactus':'кактус пустыня cactus природа растение',
  'model-rocks':'камни скалы осыпь rock terrain природа ландшафт',
  'model-gate':'врата портал ворота gate portal постройка здание',
  'model-tower':'башня вышка tower building постройка здание дом',
  'model-bridge':'мост bridge постройка переправа',
  'model-windmill':'мельница windmill постройка здание дом',
  'model-hut':'дом домик хижина здание постройка hut house building лесник',
  'model-well':'колодец well постройка вода',
  'model-chest':'сундук ящик chest loot предмет prop',
  'model-crate':'ящик контейнер crate box предмет prop груз',
  'model-lantern':'фонарь лампа lantern light предмет prop',
  'model-potion':'зелье флакон potion предмет prop оружие алхимия',
  'model-barrel':'бочка barrel предмет prop',
  'model-battery':'батарея аккумулятор battery питание предмет prop',
  'pilot-third':'человек персонаж игрок герой character player пилот',
  'pilot-first':'человек персонаж игрок герой character player fpv глаза',
  'shape-box':'куб форма примитив box cube primitive',
  'shape-sphere':'сфера шар форма примитив sphere primitive',
  'shape-cylinder':'цилиндр форма примитив cylinder primitive',
  'shape-capsule':'капсула форма примитив capsule primitive персонаж',
  'shape-plane':'плоскость пол форма примитив plane primitive terrain ландшафт',
  'shape-terrain':'ландшафт рельеф земля terrain landscape форма примитив холм',
  'kit-Лестница':'лестница ступени stairs kit конструкция постройка',
  'kit-Арка':'арка arch kit конструкция постройка здание',
  'kit-Ограда':'ограда забор fence kit конструкция',
  'kit-Мост':'мост bridge kit конструкция постройка',
  'kit-Скамейка':'скамейка лавка bench kit конструкция мебель',
  'kit-Фонарь':'фонарь lantern kit конструкция свет',
  'kit-Сосна':'дерево ёлка сосна лес pine tree forest kit конструкция природа',
  'kit-Стол':'стол table kit конструкция мебель',
  'kit-Стул':'стул chair kit конструкция мебель',
  'kit-Ворота':'ворота gate kit конструкция постройка',
  'kit-Оконная стена':'стена окно wall window kit конструкция постройка здание дом',
  'kit-Дверная стена':'стена дверь wall door kit конструкция постройка здание дом',
  'kit-Клумба':'клумба цветы garden kit конструкция природа',
  'kit-Указатель':'указатель знак sign kit конструкция',
  'kit-Тумба':'тумба шкаф cabinet kit конструкция мебель',
  'kit-Колонна':'колонна column kit конструкция постройка',
  'kit-Насос':'насос pump техника производство factory shelf',
  'kit-Резервуар':'резервуар бак tank техника производство factory shelf',
  'kit-Фильтр':'фильтр filter техника производство factory shelf',
  'kit-Генератор':'генератор generator техника производство factory shelf',
  'kit-Труба':'труба pipe техника производство factory shelf',
  'kit-Угол трубы':'угол трубы pipe elbow техника производство factory shelf',
  'kit-Конвейер':'конвейер conveyor лента техника производство factory shelf',
  'kit-Терминал':'терминал terminal экран техника shelf',
  'kit-Прилавок':'прилавок stall shop техника shelf магазин',
  'kit-Грузовой ящик':'ящик crate груз техника shelf предмет',
  'kit-Солнечная батарея':'солнечная батарея solar panel техника shelf энергия',
  'kit-Маяк':'маяк beacon башня техника shelf',
  'kit-Кристалл':'кристалл crystal техника shelf',
  'kit-Кнопка':'кнопка button техника shelf',
  'kit-Платформа':'платформа platform остров техника shelf',
  'kit-Выход':'выход exit арка техника shelf'
 };
 const withTags=entry=>({...entry,tags:tags[entry.id]||entry.tags||''});
 const glb=(id,title,category,file,source)=>withTags({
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
 ].map(([shape,title])=>withTags({id:'shape-'+shape,title,category:'Формы',kind:'shape',shape,source:'Движок'}));
 const pilots=[
  withTags({id:'pilot-third',title:'Герой · со спины',category:'Персонажи',kind:'pilot',mode:'third',source:'Движок'}),
  withTags({id:'pilot-first',title:'Герой · от глаз',category:'Персонажи',kind:'pilot',mode:'first',source:'Движок'})
 ];
 const kits=()=>Object.keys(typeof sceneKits==='object'?sceneKits:{}).map(name=>withTags({
  id:'kit-'+name,title:name,category:'Конструкции',kind:'kit',kit:name,source:'Конструктор сцены'
 }));
 window.OrbizModelCatalog={
  builtin,shapes,pilots,kits,tags,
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
       tags:String(a.title||'')+' модель glb library catalog сообщество',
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
