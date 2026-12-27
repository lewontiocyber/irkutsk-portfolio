'use strict';
(()=>{
 const blue='#318dc0',dark='#374660',light='#d3e6ed',red='#f76e39',yellow='#f5b73f',green='#2bb391';
 const box=(title,x,y,z,w,h,d,tint,shape='box')=>[shape,title,x,y,z,[w,h,d],tint];
 const cyl=(title,x,y,z,r,h,c)=>box(title,x,y,z,r,h,r,c,'cylinder');
 const pair=fn=>[-1,1].flatMap(fn);
 const base=box('Рама',0,.12,0,2,.24,1.4,dark);
 const tank=[cyl('Бак',0,1,0,1.56,2,blue),...pair(i=>[cyl('Обруч',0,1+i*.83,0,1.62,.12,light)]),cyl('Люк',0,2.09,0,.7,.18,dark)];
 const devices={
  'Насос':[base,cyl('Мотор',-.43,.7,0,.82,.92,blue),cyl('Крышка',-.43,1.2,0,.91,.12,light),box('Патрубок',.43,.56,0,1.05,.38,.38,green),cyl('Выход',.8,.91,0,.42,.8,green),cyl('Фланец',.8,1.32,0,.58,.12,dark)],
  'Резервуар':tank,
  'Фильтр':[base,...pair(i=>[cyl('Картридж',i*.45,1,0,.66,1.5,green),cyl('Клапан',i*.45,1.84,0,.55,.18,dark)]),box('Перемычка',0,2,0,1,.14,.14,light)],
  'Генератор':[base,box('Корпус',0,.8,0,1.8,1.14,1.1,yellow),...[-.5,-.25,0,.25,.5].map(x=>box('Решётка',x,.8,.57,.12,.65,.08,dark)),cyl('Выхлоп',.6,1.65,0,.23,.58,dark)],
  'Труба':[box('Труба',0,.34,0,3,.52,.52,blue),...pair(i=>[box('Муфта',i*1.36,.34,0,.25,.68,.68,dark)])],
  'Угол трубы':[box('Труба',-.4,.3,-.4,1.8,.55,.55,blue),box('Поворот',.4,.3,.5,.55,.55,1.8,blue),box('Муфта',.4,.35,-.4,.7,.7,.7,dark)],
  'Конвейер':[box('Лента',0,.7,0,3,.2,1,dark),...pair(i=>[box('Борт',0,.82,.55*i,3,.24,.12,yellow),box('Опора',i*1.2,.32,0,.16,.64,1,dark)]),...[-1,-.5,0,.5,1].map(x=>box('Ролик',x,.83,0,.1,.08,1,light))],
  'Терминал':[box('Подставка',0,.55,0,.76,1.1,.67,dark),box('Панель',0,1.43,0,1.38,.85,.35,blue),box('Экран',0,1.43,.2,1.16,.62,.06,green)],
  'Прилавок':[box('Стойка',0,.54,0,2.6,1.08,1,blue),...pair(i=>[box('Пилон',i*1.2,1.65,0,.11,2,.11,dark)]),...Array.from({length:7},(_,i)=>box('Навес',(i-3)*.4,2.58,0,.4,.2,1.55,i%2?light:red))],
  'Грузовой ящик':[box('Корпус',0,.65,0,1.5,1.3,1.5,'#b87a41'),...pair(i=>[box('Обвязка',i*.55,.65,0,.14,1.36,1.55,dark)])],
  'Солнечная батарея':[cyl('Стойка',0,.6,0,.24,1.2,dark),box('Основа',0,1.23,0,2.6,.12,1.6,light),...[-.94,-.31,.31,.94].map(x=>box('Панель',x,1.32,0,.57,.08,1.48,'#264892'))],
  'Маяк':[cyl('Башня',0,1.6,0,1.2,3.2,light),cyl('Полоса',0,2,0,1.23,.57,red),cyl('Балкон',0,3.2,0,1.72,.19,dark),box('Плафон',0,3.76,0,.84,.95,.84,yellow),cyl('Крыша',0,4.29,0,1.28,.18,red)],
  'Кристалл':[cyl('Основание',0,.17,0,1.35,.34,dark),box('Ядро',0,1,0,.8,1.32,.8,'#9571ee','sphere')],
  'Кнопка':[cyl('Основание',0,.13,0,1,.26,dark),cyl('Кнопка',0,.33,0,.8,.2,red)],
  'Платформа':[box('Остров',0,.2,0,4,.4,4,dark),box('Покрытие',0,.44,0,3.94,.1,3.94,green)],
  'Выход':[...pair(i=>[box('Опора',i*1.25,1.5,0,.22,3,.32,blue),box('Индикатор',i*1.25,1.5,.18,.09,2.5,.06,green)]),box('Арка',0,3.1,0,2.72,.23,.35,green)]
 };
 Object.assign(sceneKits,devices);
 const basic=Object.entries(worldShapes).filter(([id])=>!['group','model'].includes(id));
 const simple=(shape,label)=>[shape,label,0,shape==='plane'?0:.5,0,shape==='terrain'?[14,2,14]:shape==='plane'?[12,1,12]:[1,1,1],blue];
 shapeMenu=function(){
  if(runtime.active)return toast('Остановите игру перед добавлением');
  const body=dialog('Добавить объект'),search=document.createElement('input'),tabs=document.createElement('div'),grid=document.createElement('div');
  search.className='dialog-input';search.type='search';search.placeholder='Найти объект…';search.setAttribute('aria-label','Поиск объектов');
  tabs.className='build-tabs';grid.className='kit-grid build-grid';body.append(search,tabs,grid);
  let filter='Все';
  const catalog=[...basic.map(([shape,label])=>({label,shape,parts:[simple(shape,label)],group:'Формы'})),
   ...Object.entries(sceneKits).map(([label,parts])=>({label,parts,group:Object.hasOwn(devices,label)?'Техника':'Окружение'}))];
  for(const title of ['Все','Формы','Техника','Окружение'])tabs.append(actionButton(title,()=>{filter=title;search.value='';fill()},'outline'));
  tabs.append(actionButton('Модели ↗',()=>{$('dialog').close();$('worldModels').click()},'outline'));
  function fill(){
   grid.replaceChildren();for(const b of tabs.children)b.setAttribute('aria-pressed',String(b.textContent===filter));
   const q=search.value.toLowerCase().trim();
   for(const item of catalog){
    const {label,shape,parts}=item;
    if(q?!label.toLowerCase().includes(q):filter!=='Все'&&filter!==item.group)continue;
    const card=actionButton(label,()=>{
     if(!shape)return placeKit(label);
     if(p.sprites.length>=300)return toast('На сцене уже 300 объектов');
     const obj=primitive(...simple(shape,label));
     before();p.sprites.push(obj);selected=obj.id;activeStack=null;pickedWorld.clear();$('dialog').close();changed();focusKit()
    },'kit-card');
    const preview=kitPreview(parts);card.dataset.part=label;card.prepend(preview);
    const sub=document.createElement('small');sub.textContent=shape?'Форма':parts.length+' дет.';card.append(sub);grid.append(card)
   }
   if(!grid.childElementCount)note(grid,'Совпадений нет. Попробуйте «насос» или «мост».')
  }
  search.oninput=fill;fill();search.focus()
 }
})();
