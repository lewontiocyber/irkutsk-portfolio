'use strict';
(()=>{
 if(playingFile)return;
 for(const [k,v] of Object.entries({res:'Ресурс',part:'Второй ресурс',price:'Цена',out:'Результат',qty:'Количество',pay:'Валюта',yield:'Выход',who:'Имя героя',factor:'Множитель',radius:'Расстояние'}))if(!fieldLabels[k])fieldLabels[k]=v;
 const style=document.createElement('style');
 style.textContent=`
 .cat-supply{--family:#167864;--c:#147562;--d:#0e584a;--key:#9de8d0}
 .cat-industry{--family:#a34b15;--c:#a34b15;--d:#723713;--key:#ffd09d}
 .cat-quests{--family:#6951b6;--c:#6951b6;--d:#44357e;--key:#d8ccff}
 .build-tabs{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0}
 .build-tabs button[aria-pressed=true],#factoryLab{background:#6651bd!important;color:white!important}
 .build-grid.kit-grid{grid-template-columns:repeat(auto-fill,minmax(126px,1fr));max-height:52vh;overflow:auto;align-content:start}
 .build-grid .kit-card{min-width:0;display:flex;flex-direction:column;align-items:center;height:auto;gap:4px}
 .build-grid canvas{width:100%;height:72px;object-fit:contain}
 .labGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(212px,100%),1fr));gap:9px;margin:10px 0 18px}
 #dialogBody .labTile{white-space:normal;text-align:left;height:auto;display:grid;justify-items:start;align-content:start;padding:14px;gap:6px;border-radius:13px}
 .labTile small{font-weight:400;font-size:12px;opacity:.86;line-height:1.45}
 .labTile b{font-size:15px}
 #handCoach{position:fixed;z-index:2147483646;width:min(310px,92vw);padding:15px 17px;background:#171b30;color:white;border-radius:15px;box-shadow:0 10px 36px #07122655;border:1px solid #8078b4;font:14px/1.42 system-ui;text-align:left;box-sizing:border-box}
 #handCoach small{color:#a5f4da;letter-spacing:.06em;font-weight:700}
 #handCoach p{margin:6px 0 10px;color:#f2efff;font:inherit}
 #handCoach button{background:#393958;color:white;border:0;padding:5px 10px;border-radius:8px;font-size:12px;min-height:29px;height:auto;margin-right:5px}
 #handCoach progress{display:block;width:100%;height:5px;accent-color:#6ee6bb;margin:7px 0}
 #handRing{position:fixed;z-index:2147483645;pointer-events:none;box-shadow:0 0 0 3px #50e5bf,0 0 0 7px #3abf9b42;border-radius:9px}
 #handRing::after{content:'👆';position:absolute;font-size:30px;line-height:1;bottom:-29px;left:42%;filter:drop-shadow(0 2px 3px #2228);animation:labPoint .85s ease-in-out infinite alternate}
 @keyframes labPoint{to{transform:translateY(6px)}}
 @media(prefers-reduced-motion:reduce){#handRing::after{animation:none}}
 `;
 document.head.append(style);
 const el=(tag,host,text='')=>{const n=document.createElement(tag);n.textContent=text;host.append(n);return n};
 function tile(grid,label,desc,go,id){
  const b=el('button',grid);b.type='button';b.className='outline labTile';b.dataset.lab=id;
  el('b',b,label);el('small',b,desc);b.onclick=go;return b
 }
 const B=block,begin=(...list)=>[B('start'),...list],coins='Монеты',pure='Чистая вода';
 const stock=(res,qty=0)=>B('stockSet',{res,qty});
 const win=()=>[B('receive',{message:'Готово'}),B('goalFinish')];
 const examples=[
  ['Откачка воды','Озеро → насос → бак. Поступление остановится, когда бак заполнится.',()=>[begin(stock('Озеро',80),stock('Бак'),B('stockLimit',{res:'Бак',qty:30}),B('prodPipe',{res:'Озеро',out:'Бак'}))]],
  ['Фильтр и сбыт','Сырьё поступает из бака. Фильтр очищает воду, магазин платит монеты.',()=>[begin(stock(pure),stock(coins),B('prodRecipe',{res:'Бак',out:pure}),B('prodSell',{res:pure}))]],
  ['Первая фабрика','Озеро → бак → очистка → продажа. Получите 30 монет. Клавиша U ускоряет производство.',()=>[
   begin(stock('Озеро',100),stock('Бак'),stock(pure),stock(coins),B('stockLimit',{res:'Бак',qty:12}),B('goalText',{text:'Заработай 30 монет'}),B('prodPipe',{res:'Озеро',out:'Бак'}),B('prodRecipe',{res:'Бак',out:pure}),B('prodSell',{res:pure}),B('goalReach',{qty:30})),
   [B('key',{key:'KeyU'}),B('prodUpgrade')],win()]],
  ['Кликер','Клик по объекту даёт воду. Клавиша E продаёт 5 единиц за 8 монет.',()=>[begin(stock('Вода'),stock(coins)),[B('click'),B('stockAdd')],[B('key',{key:'KeyE'}),B('prodTrade',{qty:5,price:8})]]],
  ['Автоматический заказ','Соберите 5 единиц воды и получите награду один раз.',()=>[begin(stock(coins),B('goalText',{text:'Собери 5 воды'}),B('goalOrder')),win()]],
  ['Индикатор запаса','Размер объекта отображает запас воды. В 3D меняется высота, в 2D — размер спрайта.',()=>[begin(stock('Вода',5),B('stockLimit',{qty:40}),B('prodSource',{qty:3}),B('prodLevel',{max:40}))]],
  ['Кнопка питания','P останавливает машины объекта, O снова включает их.',()=>[[B('key',{key:'KeyP'}),B('prodPower')],[B('key',{key:'KeyO'}),B('prodPower',{mode:'on'})]]],
  ['Сохранение','При запуске вернуть воду. Нажмите S, чтобы сохранить её на этом устройстве.',()=>[begin(B('stockLoad'),B('stockShow')),[B('key',{key:'KeyS'}),B('stockSave')]]],
  ['Терминал рядом','Подойдите к объекту и нажмите E. Получите монету. Укажите имя своего героя в блоке.',()=>[begin(stock(coins),B('goalUse',{who:nativeWorld()?'Пилот':'Мира',radius:nativeWorld()?3:65})),[B('receive',{message:'Готово'}),B('stockAdd',{res:coins})]]]
 ];
 function addRecipe(make){
  const a=actor();if(!a||runtime.active)return toast('Остановите игру и выберите объект');
  const stacks=make();before();a.scripts.push(...stacks);activeStack=stacks[0][0].id;
  $('dialog').close();if(nativeWorld())selectWorldMode('blocks');changed();revealBlock(activeStack);toast('Цепочки добавлены. Отмена — Ctrl+Z')
 }
 function station(){
  const game=project(false),pilot=walkingPilot(),list=[pilot];
  game.title='Остров насосов';game.mode='3d';game.sprites=list;game.background='none';
  game.space=worldSettings({eye:[12,10,15],look:[0,1,0],lighting:true,reflection:true,sky:'#adcfe6',sun:2.7,fill:1.35,tint:'#ffdfbc',altitude:13,azimuth:.8});
  function part(label,x,y,z,size,tint,shape='box'){
   const a=primitive(shape,label,x,y,z,size,tint);list.push(a);return a
  }
  function kit(name,x,z){
   const g=part(name,x,0,z,[1,1,1],'#455471','group');g.world.body='off';list.push(...kitChildren(name,g));return g
  }
  part('Берег',0,-.28,0,[21,.55,19],'#629880');
  const sea=part('Море',0,-.75,0,[75,.18,75],'#3f99ba');sea.world.surface='water';sea.world.body='off';
  part('Причал',0,.02,4,[5,.12,10],'#d3ac79').world.surface='wood';
  part('Цех',0,.03,-2,[16,.13,5],'#73889a');
  const lake=part('Озеро',-5.7,.64,3.5,[5,1.25,4.6],'#2ba5cb');
  Object.assign(lake.world,{body:'off',surface:'water'});
  lake.scripts=[begin(stock('Озеро',80),B('prodLevel',{res:'Озеро',max:80}))];
  const pump=kit('Насос',-5.7,-1.5),tank=kit('Резервуар',-1.85,-1.5),filter=kit('Фильтр',2,-1.5),shop=kit('Прилавок',6,-1.5);
  for(const x of [-3.8,0,3.9])kit('Труба',x,-1.5);
  const wire=kit('Труба',-5.7,.35);wire.modelYaw=90;
  const control=kit('Терминал',0,4.7),light=kit('Маяк',7.4,-6.5);
  for(const [x,z] of [[-8,-6],[-5.8,-7.5],[8,6],[6,7.5],[-8.5,7.4]])kit('Сосна',x,z);
  const on=message=>B('receive',{message});
  control.scripts=[begin(B('goalText',{text:'E у терминала — пуск'}),B('goalUse',{message:'Пуск',radius:3.5}))];
  pump.scripts=[begin(stock('Включено',0),B('stockHide',{res:'Включено'}),B('prodPower'),B('prodPipe',{res:'Озеро',out:'Бак',qty:2,sec:.8})),[on('Пуск'),B('stockIf',{res:'Включено',qty:1},[B('end')]),B('stockAdd',{res:'Включено'}),B('prodPower',{mode:'on'}),B('goalText',{text:'Накопи 45 монет · U — улучшение за 10'})]];
  tank.scripts=[begin(stock('Бак'),B('stockLimit',{res:'Бак',qty:12}))];
  filter.scripts=[begin(stock(pure),B('prodRecipe',{res:'Бак',out:pure,sec:.8})),[B('key',{key:'KeyU'}),B('prodUpgrade')]];
  shop.scripts=[begin(stock(coins),B('prodSell',{res:pure,sec:.4}),B('goalReach',{qty:45,message:'Маяк'}))];
  light.scripts=[[on('Маяк'),B('goalFinish',{text:'Маяк включён! Станция работает.'}),B('lightSource',{kind:'point',color:'#ffcc55',n:65,radius:16})]];
  for(const item of list)if(item.world.parent===light.id&&item.name==='Плафон')item.scripts=[[on('Маяк'),B('glow3'),B('lightSource',{kind:'point',color:'#ffe68c',n:45,radius:18})]];
  $('dialog').close();pickedWorld.clear();openProject(game);selectWorldMode('scene');
  toast('Пуск → E возле терминала. Чтобы ускорить фильтр, накопите 10 монет и нажмите U.',6500)
 }
 function lab(){
  if(runtime.active)return toast('Сначала остановите игру');
  end();const body=dialog('Мастерская блоков');
  note(body,'Урок откроется отдельным проектом. Текущая работа останется в «Проектах».');
  const lessons=el('div',body);lessons.className='labGrid';
  tile(lessons,'2D · Сбор воды','От события до первого клика с подсказками в редакторе.',()=>teach(false),'2d');
  tile(lessons,'3D · Насосная станция','Поставьте насос, запустите добычу и автоматическую продажу.',()=>teach(true),'3d');
  tile(lessons,'2D · Поймай звезду','Движение героя и касание предметов.',()=>lessonStart('2d'),'star');
  tile(lessons,'3D · Найди маяк','Управление, герой и цель.',()=>lessonStart('3d'),'beacon');
  tile(lessons,'3D · Остров насосов','Готовая игра из блоков. Пуск → E у терминала. Заработайте 45 монет и включите маяк.',station,'station');
  el('b',body,'Готовые цепочки · '+(actor()?.name||'выберите объект'));
  note(body,'Нажмите на карточку, чтобы добавить обычные блоки. Одинаковые имена ресурсов связывают разные объекты. Цепочки запускаются параллельно.');
  const grid=el('div',body);grid.className='labGrid';
  examples.forEach(([title,desc,make],i)=>tile(grid,title,desc,()=>addRecipe(make),'recipe'+i));
  body.append(actionButton('Обзор редактора',()=>{$('dialog').close();showTour(0)},'outline'))
 }
 let cleanup;
 function end(){cleanup?.();cleanup=null}
 function teach(spatial){
  end();const game=project(false);
  game.title=spatial?'Урок · Насосная станция':'Урок · Сбор воды';
  if(spatial){
   game.mode='3d';game.space=worldSettings({eye:[7,6,10],look:[0,.8,0]});
   game.sprites=[primitive('box','Площадка',0,-.2,0,[18,.4,16],'#629887')]
  }else{game.sprites[0].x=0;game.sprites[0].y=0;game.sprites[0].size=100}
  $('dialog').close();$('blockSearch').value='';category='motion';pickedWorld.clear();
  openProject(game);if(spatial)selectWorldMode('scene');
  const cat=(name,tip)=>['[data-cat="'+name+'"]',tip,()=>category===name];
  const piece=(type,tip)=>['#palette [data-block-type="'+type+'"]',tip,()=>actor()?.scripts.flat().some(b=>b.type===type)];
  const steps=[
   ...(spatial?[
    ['#worldAdd','Нажмите «+ Объект». Добавим насос на пустую площадку.',()=>$('dialog').open],
    ['.build-grid [data-part="Насос"]','Выберите насос. Это группа деталей. Мы зададим поведение всей группе.',()=>actor()?.name==='Насос'],
    ['#worldBlocksTab','Нажмите «Блоки», чтобы программировать выделенный насос.',()=>document.body.dataset.worldTab==='blocks']
   ]:[]),
   cat('events','Откройте «События». Событие определяет, когда сработает цепочка.'),
   piece('start','Нажмите «При запуске». Первый блок появится на полотне справа.'),
   cat('supply','Выберите «Ресурсы». Здесь можно вести учёт воды, монет или любых предметов.'),
   piece('stockSet','Нажмите «Запас». При старте появится счётчик воды с нулём.'),
   ...(spatial?[
    cat('industry','Откройте «Производство». Достаточно добавить машину один раз, цикл не нужен.'),
    piece('prodSource','Выберите «Добывать». Насос будет давать одну единицу воды каждую секунду.'),
    piece('prodSell','Добавьте «Автопродажа». Вода превратится в монеты по три за единицу.'),
    ['#worldSceneTab','Вернитесь на сцену. Проверьте, что насос стоит на площадке.',()=>document.body.dataset.worldTab==='scene']
   ]:[
    cat('events','Снова откройте «События». Теперь создадим вторую цепочку.'),
    piece('click','Выберите «При щелчке по спрайту». Это новое событие, оно сработает при клике по герою.'),
    cat('supply','Вернитесь к ресурсам. Теперь укажем, что именно делает клик.'),
    piece('stockAdd','Нажмите «Получить». Под событием появится команда, добавляющая одну воду.')
   ]),
   ['#run','Нажмите «Пуск» и посмотрите на счётчики над сценой.',()=>runtime.active],
   spatial?['#gameFrame','Дождитесь первой продажи. Когда на счётчике появятся монеты, шаг завершится.',()=>runtime.variables.get(coins)>=3]:['#stage','Нажмите на героя в центре сцены. На счётчике должна появиться единица воды.',()=>runtime.variables.get('Вода')>=1],
   ['#stop','Отлично! Нажмите «Стоп», чтобы вернуться к редактированию.',()=>!runtime.active]
  ];
  let index=0,lastTarget,frame=0,clicked=false;
  const tip=el('aside',document.body),ring=el('div',document.body);
  tip.id='handCoach';tip.setAttribute('aria-live','polite');ring.id='handRing';
  const head=el('small',tip),progress=el('progress',tip),desc=el('p',tip);
  progress.max=steps.length;
  const assist=el('button',tip,'Показать шаг'),exit=el('button',tip,'Выйти');
  exit.onclick=end;
  function aim(){
   if(index>=steps.length)return;
   const selector=steps[index][0];
   if(selector==='#worldAdd'&&$('dialog').open)$('dialog').close();
   if(selector.startsWith('[data-cat')||selector.startsWith('#palette')){
    if($('dialog').open)$('dialog').close();
    if(spatial)selectWorldMode('blocks');
   }
   if(selector.startsWith('.build-grid')&&!$('dialog').open){shapeMenu()}
   if(selector.startsWith('#palette')){
    category=definitions[selector.split('"')[1]][0];$('blockSearch').value='';renderPalette()
   }
   if(selector.startsWith('[data-cat')&&spatial)selectWorldMode('blocks');
   const t=document.querySelector(selector);t?.scrollIntoView({block:'center',inline:'nearest'});lastTarget=null
  }
  assist.onclick=aim;
  function place(){
   if(p.id!==game.id)return end();
   const finish=index===steps.length,step=steps[index];
   const target=finish?null:document.querySelector(step[0]);
   const host=$('dialog').open?$('dialog'):document.body;
   if(tip.parentNode!==host)host.append(tip,ring);
   if(!finish&&step[2]()&&(clicked||step[0].includes('data-block-type')||step[0]==='#gameFrame'||step[0]==='#stage'||step[0]==='#stop'||step[0]==='#run')){
    index++;clicked=false;lastTarget=null;show();return
   }
   if(target!==lastTarget&&target){target.scrollIntoView({block:'nearest',inline:'nearest'});lastTarget=target}
   const r=target?.getBoundingClientRect(),visible=r?.width&&r.height&&r.bottom>0&&r.top<innerHeight;
   ring.hidden=!visible;
   const offset=host===document.body?{left:0,top:0}:host.getBoundingClientRect();
   const fixed=host===document.body||getComputedStyle(host).transform==='none';
   const ox=fixed?0:offset.left,oy=fixed?0:offset.top;
   if(visible)Object.assign(ring.style,{left:r.left-ox+'px',top:r.top-oy+'px',width:r.width+'px',height:r.height+'px'});
   const w=tip.offsetWidth,h=tip.offsetHeight;
   let x=innerWidth-w-18,y=innerHeight-h-22;
   if(visible){
    x=r.right+w+23<innerWidth?r.right+19:r.left>w+23?r.left-w-19:innerWidth-w-12;
    y=r.top;
    if(x<r.right&&x+w>r.left)y=r.bottom+h+50<innerHeight?r.bottom+40:r.top-h-14
   }
   tip.style.left=Math.max(7,x)-ox+'px';tip.style.top=limit(y,6,Math.max(6,innerHeight-h-8))-oy+'px';
  }
  function show(){
   if(index===steps.length){
    ring.hidden=true;head.textContent='УРОК ПРОЙДЕН';progress.value=index;
    desc.textContent=spatial?'Станция работает. Теперь попробуйте изменить цену продажи с 3 на 5 в блоках насоса.':'Счётчик работает. В блоке «Получить» замените 1 на 5 и проверьте результат.';
    assist.textContent='Готово';assist.onclick=end;exit.textContent='Ещё уроки';exit.onclick=lab;place();return
   }
   head.textContent=(spatial?'3D':'2D')+'   ·   ШАГ '+(index+1)+' ИЗ '+steps.length;
   progress.value=index;desc.textContent=steps[index][1];place()
  }
  function detect(e){
   if(index>=steps.length||tip.contains(e.target))return;
   if(e.target.closest(steps[index][0])||e.target.closest('#workspace')){clicked=true;requestAnimationFrame(()=>{if(tip.isConnected)place()})}
  }
  document.addEventListener('click',detect,true);
  frame=setInterval(place,170);
  cleanup=()=>{clearInterval(frame);document.removeEventListener('click',detect,true);ring.remove();tip.remove()};
  show()
 }
 // Suggest resources from every sprite so pipes can connect by name without typing.
 const resources=el('datalist',document.body);resources.id='stockNames';
 document.addEventListener('focusin',e=>{
  const input=e.target;if(!input.matches?.('#scripts .block:is(.cat-supply,.cat-industry,.cat-quests) input[type=text]'))return;
  const names=new Set(['Вода','Монеты','Бак','Озеро','Чистая вода']);
  for(const s of p.sprites)for(const stack of s.scripts)visitBlocks(stack,b=>{
   if(['supply','industry','quests'].includes(definitions[b.type]?.[0]))for(const key of ['res','out','pay','part'])if(b.params[key])names.add(b.params[key])
  });
  const field=input.closest('.block').dataset.id;
  const item=locate(field)?.b;
  if(!item||!['res','out','part','pay'].some(k=>item.params[k]===input.value))return;
  resources.replaceChildren();for(const v of names)el('option',resources).value=v;
  input.setAttribute('list',resources.id)
 });
 const launch=actionButton('Уроки',lab,'outline');launch.id='factoryLab';launch.title='Пошаговые уроки и готовые цепочки';
 $('kitCommands').before(launch);
 document.addEventListener('DOMContentLoaded',()=>{const help=document.querySelector('[data-nav=help]');if(help)help.onclick=lab;if(location.hash==='#lessons'&&!$('dialog').open)lab()});
})();
