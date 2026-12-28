'use strict';
const worldCategories={player3:'Игрок',camera3:'Камера',light3:'Освещение',physics3:'Физика',motion3:'3D-движение',material3:'Материалы',particles3:'Частицы',npc3:'NPC'};
Object.assign(categories,worldCategories);
const worldShapes={group:'Группа',box:'Куб',sphere:'Сфера',cylinder:'Цилиндр',capsule:'Капсула',plane:'Плоскость',terrain:'Ландшафт',model:'Модель'};
const cameraModes={third:'От третьего лица',first:'От первого лица',top:'Сверху',iso:'Изометрия',free:'Свободная',follow:'Следование'};
const bodyTypes={fixed:'Статическое',dynamic:'Динамическое',sensor:'Триггер',off:'Без коллизий'};
const onOff=choice('enabled','yes',{yes:'вкл',no:'выкл'});
const colorField=color=>field('color',color);
const n3=(v,min=0,max=1000)=>field('n',v,min,max);
Object.assign(definitions,{
 playerCreate:['player3','Сделать этот объект игроком'],
 playerWalk:['player3','Управление WASD',onOff],playerSpeed:['player3','Скорость ходьбы, м/с',n3(4)],
 playerSprint:['player3','Бег на Shift, м/с',n3(8)],playerJump:['player3','Прыжок на Space, м/с',n3(6)],
 playerCrouch:['player3','Приседание на C',onOff],playerHealth:['player3','Задать здоровье',n3(100,1)],
 playerDamage:['player3','Получить урон',n3(10)],playerSpawn:['player3','Вернуться на точку появления'],
 playerClips:['player3','Анимации: ожидание',field('idle','Idle'),'ходьба',field('walk','Walk'),'бег',field('run','Run'),'прыжок',field('jump','Jump')],
 viewMode:['camera3','Камера объекта',choice('mode','third',cameraModes)],viewRange:['camera3','Дистанция камеры',n3(7,.5,80)],
 viewSpeed:['camera3','Чувствительность мыши',n3(1,.1,5)],
 lightSource:['light3','Прикрепить свет',choice('kind','point',{point:'Точка',spot:'Прожектор',sun:'Солнце'}),colorField('#fff1cd'),'яркость',n3(5),'радиус',field('radius',18,1,200)],
 daylight:['light3','Время суток',choice('time','day',{day:'День',night:'Ночь'})],
 skyColor:['light3','Цвет неба',colorField('#accddb')],mist:['light3','Туман',colorField('#bad2dd'),'плотность',n3(.015,0,.2)],
 ambient3:['light3','Общий свет',colorField('#ffffff'),'яркость',n3(1.5)],
 body3:['physics3','Тело',choice('kind','fixed',bodyTypes)],gravity3:['physics3','Гравитация объекта',onOff],
 mass3:['physics3','Масса, кг',n3(1,.01)],friction3:['physics3','Трение',n3(.6,0,2)],bounce3:['physics3','Упругость',n3(.2,0,1)],
 force3:['physics3','Приложить',choice('kind','impulse',{impulse:'Импульс',force:'Постоянную силу'}),'X',field('x',0,-1000,1000),'Y',field('y',5,-1000,1000),'Z',field('z',0,-1000,1000)],
 contact3:['physics3','Если касаюсь объекта',field('target','Земля')],near3:['physics3','Если расстояние до',field('target','Игрок'),'меньше, м',n3(3)],
 surface3:['material3','Материал',colorField('#719aab'),'металл',field('metal',.1,0,1),'шероховатость',field('rough',.6,0,1)],
 glow3:['material3','Свечение',colorField('#ffaf60'),'яркость',n3(1,0,10)],
 burst3:['particles3','Испустить частицы',colorField('#ffbc77'),'количество',n3(24,1,200)],
 chase3:['npc3','Следовать за',field('target','Игрок'),'скорость, м/с',n3(2,0,30)],
 flyChase:['npc3','Летающий NPC. Цель',field('target','@player'),'скорость, м/с',n3(3,.1,30),'дистанция, м',field('distance',2,.25,40)]
});
containers.add('contact3');containers.add('near3');
function worldObject(raw={}){
 const shape=Object.hasOwn(worldShapes,raw.shape)?raw.shape:'box';
 const bounded=(v,d,min,max)=>Number.isFinite(+v)?limit(+v,min,max):d;
 return {shape,...(['auto','plain','water','windows','brick','metal','wood'].includes(raw.surface)?{surface:raw.surface}:{}),...(['drone','gate','resident','pilot','window','ridge'].includes(raw.role)?{role:raw.role}:{}),color:/^#[0-9a-f]{6}$/i.test(raw.color)?raw.color:'#729eae',
  scale:['x','y','z'].map((_,i)=>bounded(raw.scale?.[i],1,.025,150)),
  body:Object.hasOwn(bodyTypes,raw.body)?raw.body:'fixed',parent:String(raw.parent||'').slice(0,90),
  ...(raw.utility===true?{utility:true}:{}),
  ...(raw.skin===true?{skin:true}:{}),
  ...(raw.cameraHands===true?{cameraHands:true}:{}),
  ...(raw.pursuit===true?{pursuit:true}:{}),
  ...(raw.locked===true?{locked:true}:{}),
  ...(raw.relief===true?{relief:true}:{}),
  ...(raw.exile===true?{exile:true}:{}),
  ...(raw.scenery===true?{scenery:true}:{}),
  ...(raw.forest===true?{forest:true}:{}),
  ...(raw.folder===true?{folder:true}:{}),
  ...(raw.mass!=null?{mass:bounded(raw.mass,1,.01,1000),friction:bounded(raw.friction,.6,0,2),bounce:bounded(raw.bounce,.1,0,1)}:{}),
  ...(raw.spring?{spring:String(raw.spring).slice(0,90),rest:bounded(raw.rest,2,.01,200),stiff:bounded(raw.stiff,15,1,200)}:{}),
  ...(raw.distance?{distance:bounded(raw.distance,0,0,5000)}:{}),
  ...(shape==='terrain'&&Array.isArray(raw.heights)&&raw.heights.length===1089?{heights:raw.heights.map(v=>bounded(v,0,-1000,1000))}:{}),
  ...(shape==='terrain'&&raw.vegetation?{vegetation:Math.round(bounded(raw.vegetation,0,0,5))}:{}),
  ...(raw.finish?{finish:true,emission:/^#[0-9a-f]{6}$/i.test(raw.emission)?raw.emission:'#000000'}:{}),
  ...(raw.replaced?{replaced:true}:{}),
  ...(raw.exileKind?{exileKind:String(raw.exileKind).slice(0,20)}:{}),
  metal:bounded(raw.metal,.04,0,1),rough:bounded(raw.rough,.72,0,1)};
}
function worldSettings(raw={}){
 const vector=v=>Array.isArray(v)&&v.length===3&&v.every(Number.isFinite)?v.map(n=>limit(n,-10000,10000)):null;return {...(raw.prepared?{prepared:true}:{}),...(raw.lighting===true?{lighting:true,reflection:raw.reflection===true,tint:/^#[0-9a-f]{6}$/i.test(raw.tint)?raw.tint:'#fff0b9',sun:limit(+raw.sun||0,0,10),fill:limit(+raw.fill||0,0,6),altitude:limit(+raw.altitude||12,1,50),azimuth:limit(+raw.azimuth||0,-7,7)}:{}),...(['signal','escape'].includes(raw.mission)?{mission:raw.mission}:{}),eye:vector(raw.eye),look:vector(raw.look),projection:raw.projection==='ortho'?'ortho':'perspective',
 camera:Object.hasOwn(cameraModes,raw.camera)?raw.camera:'third',
 distance:limit(Number(raw.distance)||7,.5,80),sky:/^#[0-9a-f]{6}$/i.test(raw.sky)?raw.sky:'#b8d9e7'};
}
function primitive(shape,name,x,y,z,scale,color){
 const s=sprite('mira',x*12,y*12);s.name=name;s.modelDepth=z*12;
 s.world=worldObject({shape,scale,color});return s;
}

for(const type of ['modelMove','modelPosition','modelTurn','modelOrient','modelGlide','modelSpin','modelTransform','modelTimeline','modelKeyframe']){const alias='space_'+type;const parts=definitions[type].slice(1).map(f=>{if(typeof f!=='object')return f;const distance=['x','y','z'].includes(f.key)||(f.key==='n'&&['modelPosition','modelMove','modelGlide'].includes(type));return distance?field(f.key,f.value/12,-10000,10000):f});definitions[alias]=['motion3',...parts,...(/Move|Position|Glide|Transform|Keyframe/.test(type)?['(метры)']:[])];if(containers.has(type))containers.add(alias)}

worldCategories.flow3=categories.flow3='Вода и сети';
{
 const zone=field('zone',1,1,20), cost=field('cost',0,0,5000), threshold=field('percent',15,0,100);
 const ports={pump:'Насос',hose:'Шланг',filter:'Фильтр',tank:'Бак',sale:'Автосбыт'};
 Object.assign(definitions,{
  flowPool:['flow3','Вода · отсек',zone,'ёмкость, л',field('capacity',1500,1,50000),'глубина',field('depth',3,.1,15)],
  flowPort:['flow3','Подключить порт',choice('kind','pump',ports),'цена',cost],
  flowRate:['flow3','Перекачать, л/с',n3(7,.1,500)],
  flowTank:['flow3','Объём бака',n3(120,1,5000)],
  flowPrice:['flow3','Цена за литр',n3(1,1,50),'после фильтра ×',field('factor',2,1,10)],
  flowMilestones:['flow3','Для электрики · вручную, л',field('manual',1920,0,50000),'для фильтра · электронасосом, л',field('electric',1440,0,50000),'для автосбыта · очистить, л',field('clean',1800,0,50000)],
  flowBottle:['flow3','Бутылка, л',n3(4,1,500),'за',cost],
  flowBucket:['flow3','Ковш, л',n3(10,1,500),'улучшить до',field('large',25,1,500),'за',cost],
  flowDevice:['flow3','Станция',choice('kind','tap',{tap:'Набор',market:'Приём',upgrade:'Улучшение',intake:'Водозабор',valve:'Шлюз к следующему',part:'Деталь',finish:'Маяк',boost:'Реле ускорения',drain:'Слить бак'}),'отсек',zone,'при уровне ≤ %',threshold],
  flowGate:['flow3','Открыть при уровне ≤ %',threshold,'отсек',zone],
  flowBoost:['flow3','Бонус реле, л/с',n3(.35,0,50)],
  flowGoal:['flow3','Задача отсека',zone,field('text','Осуши отсек')],
  flowUse:['flow3','Использовать рядом, м',n3(2.4,.5,10)]
 });
}

Object.assign(definitions,{
 flowBuild:['flow3','Строительство · дальность забора',field('reach',14,1,100),'шланг',field('length',30,2,200),'питание',field('power',20,2,200)],
 flowProduct:['flow3','В продаже',choice('kind','motor',{hand:'Ручной насос',tank:'Бак',motor:'Электронасос',gen:'Генератор',filter:'Фильтр',sale:'Автосбыт'}),'цена',field('cost',50,0,5000)],
 flowProp:['flow3','Узел',choice('kind','cup',{cup:'Стакан',market:'Терминал',finish:'Маяк',part:'Линза',gauge:'Табло литров',lamp:'Фонарь',truck:'Самосвал',gate:'Шлюз',ladder:'Лестница',rock:'Скала'}),'доступ при %',field('percent',100,0,100)],
 flowLand:['flow3','Площадка',choice('kind','bank',{bank:'Берег',road:'Дорога',step:'Уступ',ramp:'Спуск',dam:'Плотина',mill:'Цех'})]
})
