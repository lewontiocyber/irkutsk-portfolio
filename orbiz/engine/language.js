'use strict';

const valueField=(key,value='0')=>({...field(key,value),valueInput:true});
const waveforms={sine:'синус',triangle:'треугольник',square:'квадрат',sawtooth:'пила'};
const lifecycleKeys=Object.fromEntries('ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(letter=>['Key'+letter,letter]));
Object.assign(keys,lifecycleKeys,Object.fromEntries('0123456789'.split('').map(n=>['Digit'+n,n])));
Object.assign(categories,{operators:'Операторы',lists:'Списки',pen:'Перо',custom:'Мои блоки'});
Object.assign(definitions,{
  stageClick:['events','при щелчке по сцене'],
  cloneStart:['events','когда я стал клоном'],
  define:['custom','определить',field('label','мой блок'),choice('shape','command',{command:'команда',reporter:'вычислитель',predicate:'условие'}),field('p1',''),field('p2',''),field('p3','')],
  call:['custom','вызвать',field('proc','мой блок'),valueField('a'),valueField('b'),valueField('c')],
  invoke:['custom','выполнить блок',valueField('procedure','мой блок'),'с аргументами',valueField('arguments','[]')],
  launch:['custom','запустить параллельно',valueField('procedure','мой блок'),'с аргументами',valueField('arguments','[]')],
  tell:['custom','попросить',valueField('target','Мира'),'выполнить',valueField('procedure','мой блок'),'с',valueField('arguments','[]')],
  returnValue:['custom','вернуть',valueField('value')],
  ifValue:['logic','если',valueField('condition','ложь')],
  ifElse:['logic','если иначе',valueField('condition','ложь')],
  until:['control','повторять до',valueField('condition','ложь')],
  whileValue:['control','повторять пока',valueField('condition','истина')],
  waitUntil:['control','ждать до',valueField('condition','ложь')],
  forRange:['control','для',field('index','i'),'от',valueField('from','1'),'до',valueField('to','10')],
  forEach:['lists','для каждого',field('index','элемент'),'из',valueField('sequence','[1,2,3]')],
  sendWait:['control','отправить',valueField('message','готово'),'с данными',valueField('payload'),'и ждать'],
  sendData:['control','сообщение',valueField('message','готово'),'с данными',valueField('payload')],
  stopAll:['control','остановить всё'],
  clone:['control','создать клон',valueField('target','себя')],
  deleteClone:['control','удалить этот клон'],
  setValue:['data','записать в',field('name','счёт'),valueField('value')],
  localValue:['data','локальная',field('index','i'),'=',valueField('value')],
  watchValue:['data','показать переменную на сцене',field('name','счёт')],
  unwatchValue:['data','скрыть переменную',field('name','счёт')],
  sayValue:['looks','показать',valueField('value','Привет!'),'на',field('sec',1,0,60),'с'],
  goMouse:['motion','перейти к указателю'],
  pointTo:['motion','повернуться к',valueField('target','указатель')],
  goTarget:['motion','перейти к спрайту',valueField('target','Мира')],
  costume:['looks','сменить костюм на',field('costume','')],
  layer:['looks','слой',choice('direction','front',{front:'на передний план',back:'на задний план'})],
  appendValue:['lists','добавить',valueField('value','элемент'),'в список',field('name','список')],
  insertValue:['lists','вставить',valueField('value','элемент'),'в',field('name','список'),'под №',field('n',1,1,10000)],
  removeValue:['lists','удалить из',field('name','список'),'элемент №',field('n',1,1,10000)],
  replaceValue:['lists','заменить в',field('name','список'),'элемент №',field('n',1,1,10000),'на',valueField('value','элемент')],
  clearList:['lists','очистить список',field('name','список')],
  resetTimer:['sensing','сбросить таймер'],
  ask:['sensing','спросить',valueField('question','Как тебя зовут?'),'и ждать'],
  penDown:['pen','опустить перо'],
  penUp:['pen','поднять перо'],
  penColor:['pen','цвет пера',valueField('color','#21c997')],
  penSize:['pen','толщина пера',field('n',3,.25,80)],
  clearPen:['pen','стереть рисунок'],
  stamp:['pen','оставить отпечаток'],
  frequency:['sound','сыграть',field('frequency',440,20,16000),'Гц',choice('wave','sine',waveforms),'на',field('sec',.25,.03,10),'с'],
  changeVolume:['sound','изменить громкость на',field('n',10,-100,100),'%'],
  stopSound:['sound','остановить звуки']
});
Object.assign(definitions,{
  playClip:['sound','проиграть звук',field('clip','')],
  playClipWait:['sound','проиграть звук и ждать',field('clip','')],
  playSoundValue:['sound','воспроизвести',valueField('sound','')],
  wearValue:['looks','надеть костюм',valueField('outfit','')],
  printValue:['data','вывести в журнал',valueField('value')],
  pauseAll:['control','поставить всё на паузу']
});
Object.assign(definitions,{
  sceneEnter:['events','при переходе на сцену'],
  sceneChange:['control','перейти на сцену',valueField('sceneName','следующая'),'с данными',valueField('payload')],
  whenValue:['events','когда условие стало истинным',valueField('condition','ложь')],
  sendTo:['control','сообщение',valueField('message','готово'),'спрайту',valueField('target','Мира'),'с данными',valueField('payload')],
  nextCostume:['looks','следующий костюм'],
  rotateStyle:['motion','стиль поворота',choice('rotation','all',{all:'вращаться',flip:'отражаться',fixed:'не вращаться'})],
  setPan:['sound','панорама звука',field('n',0,-100,100),'%']
});
for(const type of ['ifValue','ifElse','until','whileValue','forRange','forEach'])containers.add(type);
function isHat(type){return definitions[type]?.[0]==='events'||type==='define'}
function childLists(block){return block.otherwise?[block.body,block.otherwise]:block.body?[block.body]:[]}
function expressionField(block,field){
  return typeof field==='object'&&(field.valueInput||typeof field.value==='number'||(!isHat(block.type)&&['text','message'].includes(field.key)));
}

const exprArg=(label,seed=0)=>({label,seed});
const reporterTable={
  variable:['data','переменная',exprArg('Имя','счёт')],
  input:['custom','аргумент или локальная',exprArg('Имя','i')],
  result:['custom','результат блока',exprArg('Имя','мой блок'),exprArg('Аргумент 1'),exprArg('Аргумент 2'),exprArg('Аргумент 3')],
  procedure:['custom','блок как значение',exprArg('Имя','мой блок')],
  lambda:['custom','функция с аргументом',exprArg('Имя аргумента','x'),exprArg('Что вычислить',0)],
  pipeline:['custom','цепочка функций',exprArg('Значение',0),exprArg('Список функций',[])],
  evaluate:['custom','вычислить блок',exprArg('Блок','мой блок'),exprArg('Список аргументов',[])],
  askActor:['custom','спросить значение у спрайта',exprArg('Спрайт','Мира'),exprArg('Блок','мой блок'),exprArg('Аргументы',[])],
  sum:['operators','сложить',exprArg('Первое число',1),exprArg('Второе число',1)],
  sub:['operators','вычесть',exprArg('Уменьшаемое',10),exprArg('Вычитаемое',1)],
  mul:['operators','умножить',exprArg('Первое число',2),exprArg('Второе число',2)],
  div:['operators','разделить',exprArg('Делимое',10),exprArg('Делитель',2)],
  mod:['operators','остаток',exprArg('Делимое',10),exprArg('Делитель',3)],
  pow:['operators','степень',exprArg('Основание',2),exprArg('Показатель',3)],
  random:['operators','случайное число',exprArg('Минимум',1),exprArg('Максимум',10)],
  round:['operators','округлить',exprArg('Число',1.5)],
  floor:['operators','целая часть вниз',exprArg('Число',1.5)],
  ceil:['operators','целая часть вверх',exprArg('Число',1.5)],
  abs:['operators','модуль',exprArg('Число',-2)],
  sqrt:['operators','корень',exprArg('Число',9)],
  sin:['operators','синус °',exprArg('Угол',90)],
  cos:['operators','косинус °',exprArg('Угол',90)],
  tan:['operators','тангенс °',exprArg('Угол',45)],
  log:['operators','натуральный логарифм',exprArg('Число',2)],
  min:['operators','минимум',exprArg('Список',[1,2,3])],
  max:['operators','максимум',exprArg('Список',[1,2,3])],
  equal:['operators','равно',exprArg('Первое значение',1),exprArg('Второе значение',1)],
  less:['operators','меньше',exprArg('Первое значение',0),exprArg('Второе значение',1)],
  greater:['operators','больше',exprArg('Первое значение',1),exprArg('Второе значение',0)],
  and:['operators','и',exprArg('Первое условие',true),exprArg('Второе условие',true)],
  or:['operators','или',exprArg('Первое условие',true),exprArg('Второе условие',false)],
  not:['operators','не',exprArg('Условие',false)],
  select:['operators','выбрать по условию',exprArg('Условие',true),exprArg('Если да',1),exprArg('Если нет',0)],
  join:['operators','соединить текст',exprArg('Первая часть','Привет, '),exprArg('Вторая часть','мир!')],
  lengthText:['operators','длина текста',exprArg('Текст','Orbiz')],
  letter:['operators','буква с номером',exprArg('Номер',1),exprArg('Текст','Orbiz')],
  containsText:['operators','текст содержит',exprArg('Текст','Orbiz'),exprArg('Что ищем','bit')],
  split:['lists','разделить текст',exprArg('Текст','a,b,c'),exprArg('Разделитель',',')],
  list:['lists','создать список',exprArg('Элемент 1',1),exprArg('Элемент 2',2),exprArg('Элемент 3',3)],
  range:['lists','диапазон',exprArg('От',1),exprArg('До',10)],
  at:['lists','элемент списка',exprArg('Номер',1),exprArg('Список',[1,2,3])],
  length:['lists','длина списка',exprArg('Список',[1,2,3])],
  indexOf:['lists','номер элемента',exprArg('Что ищем',2),exprArg('Список',[1,2,3])],
  contains:['lists','список содержит',exprArg('Что ищем',2),exprArg('Список',[1,2,3])],
  concat:['lists','объединить списки',exprArg('Первый список',[1,2]),exprArg('Второй список',[3,4])],
  reverse:['lists','обратить список',exprArg('Список',[1,2,3])],
  sorted:['lists','отсортировать список',exprArg('Список',[3,1,2])],
  joinedList:['lists','соединить элементы списка',exprArg('Список',['a','b','c']),exprArg('Разделитель',', ')],
  flatten:['lists','объединить вложенные списки',exprArg('Список',[[1,2],[3,4]])],
  unique:['lists','убрать повторы',exprArg('Список',[1,1,2])],
  shuffle:['lists','перемешать список',exprArg('Список',[1,2,3])],
  transpose:['lists','поменять строки и столбцы',exprArg('Таблица',[[1,2],[3,4]])],
  zip:['lists','соединить списки парами',exprArg('Первый список',[1,2]),exprArg('Второй список',[3,4])],
  slice:['lists','часть списка',exprArg('Список',[1,2,3]),exprArg('С элемента',1),exprArg('По элемент',2)],
  map:['lists','применить блок к списку',exprArg('Имя блока','мой блок'),exprArg('Список',[1,2,3])],
  filter:['lists','отобрать свойством',exprArg('Имя блока','мой блок'),exprArg('Список',[1,2,3])],
  fold:['lists','свернуть список',exprArg('Имя блока','мой блок'),exprArg('Список',[1,2,3]),exprArg('Начальное значение',0)],
  x:['sensing','позиция X'],y:['sensing','позиция Y'],direction:['sensing','направление спрайта'],size:['sensing','размер спрайта'],
  mouseX:['sensing','указатель X'],mouseY:['sensing','указатель Y'],mouseDown:['sensing','мышь нажата'],
  keyDown:['sensing','клавиша нажата',exprArg('Код клавиши','Space')],
  timer:['sensing','таймер в секундах'],answer:['sensing','ответ'],payload:['sensing','данные сообщения'],
  atEdge:['sensing','у края сцены'],
  touching:['sensing','касаюсь спрайта',exprArg('Имя спрайта','Мира')],
  distance:['sensing','расстояние до',exprArg('Спрайт или указатель','указатель')],
  cloneCount:['sensing','число клонов'],
  spriteName:['sensing','моё имя'],
  spriteValue:['sensing','спрайт как значение',exprArg('Имя спрайта','себя')],
  sprites:['sensing','спрайты на сцене'],
  cloneValue:['sensing','новый клон',exprArg('Кого клонировать','себя')],
  costumeValue:['looks','текущий костюм'],
  soundValue:['sound','звук как значение',exprArg('Имя файла','')],
  typeOf:['operators','тип значения',exprArg('Значение',0)]
};
reporterTable.sceneName=['sensing','имя сцены'];
Object.assign(reporterTable,{
  request:['sensing','запросить ответы',exprArg('Сообщение','готово'),exprArg('Данные',0),exprArg('Спрайт или все','все')],
  touchingColor:['sensing','касаюсь цвета',exprArg('Цвет','#ffffff')],
  pixelColor:['sensing','цвет в точке',exprArg('X',0),exprArg('Y',0)],
  rgb:['operators','цвет из RGB',exprArg('Красный',255),exprArg('Зелёный',165),exprArg('Синий',0)],
  colorPart:['operators','канал цвета',exprArg('Цвет','#ff8833'),exprArg('Номер RGB',1)],
  costumeNamed:['looks','костюм по имени',exprArg('Имя','Мира')],
  currentDate:['sensing','часть текущей даты',exprArg('год, месяц, день, час, минута, секунда','год')]
});
// Reporters share the expression editor and the project validator.
{
 const seq=()=>exprArg('Список',[1,2,3]),pred=()=>exprArg('Проверка','мой блок');
 Object.assign(reporterTable,{
  findFirst:['lists','первый подходящий элемент',pred(),seq()],
  findIndexBy:['lists','номер первого подходящего',pred(),seq()],
  anyTrue:['lists','хотя бы один подходит?',pred(),seq()],
  allTrue:['lists','все подходят?',pred(),seq()],
  tallyBy:['lists','сколько подходят',pred(),seq()],
  sumList:['lists','сумма чисел списка',seq()],
  meanList:['lists','среднее списка',seq()],
  medianList:['lists','медиана списка',seq()],
  pickItem:['lists','случайный элемент',seq()],
  occurrences:['lists','сколько раз встречается',exprArg('Элемент',1),seq()],
  boundNumber:['operators','ограничить число',exprArg('Число',120),exprArg('От',0),exprArg('До',100)],
  mixNumber:['operators','между двумя числами',exprArg('От',0),exprArg('До',100),exprArg('Доля от 0 до 1',.5)],
  moveToward:['operators','шаг к цели',exprArg('Сейчас',0),exprArg('Цель',10),exprArg('Шаг',2)],
  vectorLength:['operators','длина вектора XYZ',exprArg('X',3),exprArg('Y',4),exprArg('Z',0)],
  bearingXY:['operators','угол вектора от X в градусах',exprArg('X',0),exprArg('Y',1)],
  wrapAngle:['operators','угол от 0 до 360°',exprArg('Градусы',-90)]
 });
}
const MAX_LIST_LENGTH=10000;
const MAX_REPEAT=10000;
const finite=(value,fallback=0)=>{
  const n=Number(value);
  return Number.isFinite(n)?n:fallback;
};
const truth=value=>{
  if(Array.isArray(value))return value.length>0;
  return typeof value==='string'?!['','0','false','ложь','нет'].includes(value.trim().toLowerCase()):Boolean(value);
};
function literal(value){
  if(typeof value!=='string')return value;
  const trimmed=value.trim();
  if(['истина','да'].includes(trimmed.toLowerCase()))return true;
  if(['ложь','нет'].includes(trimmed.toLowerCase()))return false;
  try{
    const parsed=JSON.parse(trimmed);
    if(parsed!==null&&typeof parsed==='object'&&!Array.isArray(parsed)&&!isReference(parsed))return value;
    return cleanValue(parsed);
  }catch{return value}
}
function cleanValue(value,depth=0,budget={left:MAX_LIST_LENGTH}){
  if(--budget.left<0||depth>20)throw Error('Слишком большое значение');
  if(Array.isArray(value))return value.slice(0,MAX_LIST_LENGTH).map(item=>cleanValue(item,depth+1,budget));
  if(typeof value==='number')return finite(value);
  if(typeof value==='string')return value.slice(0,10000);
  if(typeof value==='boolean'||value===null)return value;
  if(isReference(value)){
    const ref={kind:value.kind,key:value.key.slice(0,100)};
    if(['procedure','lambda'].includes(ref.kind)&&Array.isArray(value.bindings)){
      ref.bindings=value.bindings.slice(0,40).filter(entry=>Array.isArray(entry)&&typeof entry[0]==='string')
        .map(([name,value])=>[name.slice(0,100),cleanValue(value,depth+1,budget)]);
    }
    if(ref.kind==='lambda')ref.expression=cleanExpression(value.expression,depth+1,budget);
    return ref;
  }
  return 0;
}
function defaultExpression(name){
  return {op:name,args:reporterTable[name].slice(2).map(arg=>({value:structuredClone(arg.seed)}))};
}
function cleanExpression(expression,depth=0,budget={left:MAX_LIST_LENGTH+400}){
  if(!expression||depth>18||--budget.left<0)throw Error('Слишком сложное выражение');
  if(Object.hasOwn(expression,'value'))return {value:cleanValue(expression.value,depth+1,budget)};
  const spec=Object.hasOwn(reporterTable,expression.op)&&reporterTable[expression.op];
  if(!spec||!Array.isArray(expression.args)||!validArity(expression.op,expression.args.length,spec.length-2))throw Error('Неизвестный вычислитель');
  return {op:expression.op,args:expression.args.map(child=>cleanExpression(child,depth+1,budget))};
}
function valueText(value){
  if(value===null||value===undefined)return '';
  if(typeof value==='boolean')return value?'истина':'ложь';
  if(isReference(value))return value.key;
  return Array.isArray(value)?JSON.stringify(value):String(value);
}
const referenceKinds={procedure:'блок',lambda:'функция',sprite:'спрайт',costume:'костюм',sound:'звук'};
function isReference(value){return Boolean(value&&typeof value==='object'&&Object.hasOwn(referenceKinds,value.kind)&&typeof value.key==='string')}
function sameValue(a,b){
  if(Array.isArray(a)||Array.isArray(b))return Array.isArray(a)&&Array.isArray(b)&&a.length===b.length&&a.every((item,i)=>sameValue(item,b[i]));
  if(isReference(a)||isReference(b))return a===b||isReference(a)&&isReference(b)&&a.kind!=='lambda'&&a.kind===b.kind&&a.key===b.key;
  return a===b||String(a).toLowerCase()===String(b).toLowerCase();
}
const sequenceValue=value=>Array.isArray(value)?value:[];
function rangeValues(a,b){
  const from=Math.trunc(finite(a)),to=Math.trunc(finite(b)),step=from<=to?1:-1;
  return Array.from({length:Math.min(Math.abs(to-from)+1,MAX_REPEAT)},(_,i)=>from+i*step);
}
function randomBetween(a,b){
  const low=Math.min(finite(a),finite(b)),high=Math.max(finite(a),finite(b));
  return Number.isInteger(low)&&Number.isInteger(high)?low+Math.floor(Math.random()*(high-low+1)):low+Math.random()*(high-low);
}
function targetActor(runtime,sprite,name){
  if(isReference(name))return name.kind==='sprite'?runtime.actors.find(actor=>actor.id===name.key):null;
  if(['себя','я','self'].includes(String(name).toLowerCase()))return sprite;
  if(['указатель','мышь','mouse'].includes(String(name).toLowerCase()))return runtime.mouse;
  return runtime.actors.find(actor=>actor.id===name||actor.name.toLowerCase()===String(name).toLowerCase());
}
function touchingActor(a,b){
  if(!b||b===a||!a.visible||!b.visible)return false;
  const sizeA=stageSize(a),sizeB=stageSize(b),span=sizeA+sizeB,pointA=stagePoint(a),pointB=stagePoint(b);
  return Math.abs(pointA.x-pointB.x)<span*.16&&Math.abs((pointA.y+sizeA*.35)-(pointB.y+sizeB*.35))<span*.35;
}

async function evaluateExpression(expr,runtime,actor,frame,signal){
  if(signal.aborted)throw new DOMException('','AbortError');
  if(Object.hasOwn(expr,'value'))return Array.isArray(expr.value)?structuredClone(expr.value):expr.value;
  const get=index=>evaluateExpression(expr.args[index],runtime,actor,frame,signal);
  if(expr.op==='and'||expr.op==='or'){
    const stop=expr.op==='or';
    for(let i=0;i<expr.args.length;i++)if(truth(await get(i))===stop)return stop;
    return !stop;
  }
  if(expr.op==='select')return get(truth(await get(0))?1:2);
  if(expr.op==='lambda')return cleanValue({kind:'lambda',key:valueText(await get(0)).trim()||'x',expression:expr.args[1],bindings:[...frame.values]});
  const args=[];
  for(let i=0;i<expr.args.length;i++)args.push(await get(i));
  if(args.length>2&&variadicOps.has(expr.op)&&expr.op!=='list'){
    if(expr.op==='join')return args.map(valueText).join('').slice(0,10000);
    if(expr.op==='concat')return args.flatMap(sequenceValue).slice(0,MAX_LIST_LENGTH);
    const calc=(a,b)=>evaluateExpression({op:expr.op,args:[{value:a},{value:b}]},runtime,actor,frame,signal);
    if(expr.op==='sum'||expr.op==='mul'){
      let result=args[0];for(const v of args.slice(1))result=await calc(result,v);return result
    }
    for(let i=1;i<args.length;i++){
      if(expr.op==='notEqual'){if(args.slice(0,i).some(x=>sameValue(x,args[i])))return false}
      else if(!truth(await calc(args[i-1],args[i])))return false
    }
    return true
  }
  if(runtime.hyper&&arrayOperators.has(expr.op)&&args.some(Array.isArray))return arrayOperation(expr.op,args,runtime,actor,frame,signal);
  const [a,b,c,d]=args;
  const n=()=>finite(a),m=()=>finite(b),t=()=>valueText(a),u=()=>valueText(b);
  switch(expr.op){
    case 'inkCostume':case 'pixelsCostume':case 'skewCostume':case 'stretchCostume':return generatedCostume(runtime,actor,expr.op,a,b,c);
    case 'makeWave':{
      const data=sequenceValue(a);if(!data.length)return '';
      if(runtime.buffers.size>=64)throw Error('Слишком много временных звуков');
      const rate=limit(Math.round(m()),3000,96000),key='wave-'+uid();
      const clip={id:key,name:'Сигнал '+(runtime.buffers.size+1),duration:data.length/rate,rate,data:data.map(v=>limit(finite(v),-1,1))};
      runtime.buffers.set(key,clip);return {kind:'sound',key}
    }
    case 'colorsTouch':return runtime.hooks.touchColor?.(actor,u(),t())??false;
    case 'flagState':return t().toLowerCase()==='след пера'?runtime.inkVisible:t().toLowerCase()==='операции со списками'&&runtime.hyper;
    case 'objectData':return new Map([['имя',actor.name],['костюмы',actor.wardrobe||[]],['звуки',runtime.sounds.map(s=>s.name)],['клон',!!actor.temporary],['скрипты',actor.scripts.map(s=>s[0]?.type)],['переменные',[...actor.locals.keys()]]]).get(t().toLowerCase())??'';
    case 'relation':{const target=targetActor(runtime,actor,a);return target?Math.atan2(actor.y-target.y,target.x-actor.x)*180/Math.PI:0}
    case 'envValue':return new Map([['скрипт',encodeURIComponent(frame.task||'')],['объект',{kind:'sprite',key:actor.id}],['вызовы',frame.depth],['сцена',runtime.sceneTitle]]).get(t().toLowerCase())??'';
    case 'coordinates':return [actor.x,actor.y];
    case 'pointerXY':return [runtime.mouse.x,runtime.mouse.y];
    case 'isShown':return actor.visible;
    case 'outfitNumber':return (actor.wardrobe||[actor.asset]).indexOf(actor.asset)+1;
    case 'outfitInfo':return t()==='номер'?(actor.wardrobe||[actor.asset]).indexOf(actor.asset)+1:runtime.costumes.get(actor.asset)||'';
    case 'effectRead':return actor.effects?.[Object.keys(visualChannels).find(k=>visualChannels[k]===t().toLowerCase()||k===a)]??0;
    case 'bpmValue':return runtime.bpm;
    case 'panValue':return Math.round(actor.pan*100);
    case 'volumeValue':return Math.round(actor.volume*100);
    case 'soundInfo':{const clip=runtime.findSound(a);return u()==='имя'?clip?.name??'':clip?.duration??0}
    case 'brushDown':return !!actor.pen;
    case 'brushValue':{
      const k=Object.values(brushChannels).indexOf(t().toLowerCase());
      return k>=0?parseInt(actor.penColor.slice(1+2*k,3+2*k),16):t()==='толщина'?actor.penWidth:actor.penColor
    }
    case 'paperValue':return runtime.paper||'';
    case 'colorValue':return /^#[0-9a-f]{6}$/i.test(t())?t().toLowerCase():'#000000';
    case 'attributeOf':{
      const target=targetActor(runtime,actor,b);
      if(!target)return '';
      const attrs=new Map([['имя',target.name],['x',target.x],['y',target.y],['размер',target.size],['угол',target.angle],['костюм',target.asset],['видимость',target.visible]]);
      return attrs.get(t().toLowerCase())??target.locals?.get(t())??''
    }
    case 'sceneObjects':return runtime.actors.map(x=>x.name);
    case 'stageInfoValue':return new Map([['ширина',480],['высота',270],['фон',runtime.background],['название',runtime.sceneTitle]]).get(t().toLowerCase())??'';
    case 'notEqual':return !sameValue(a,b);
    case 'lessEq':return typeof a==='string'&&typeof b==='string'?a.localeCompare(b)<=0:n()<=m();
    case 'moreEq':return typeof a==='string'&&typeof b==='string'?a.localeCompare(b)>=0:n()>=m();
    case 'yesValue':return true;
    case 'noValue':return false;
    case 'unicodePoint':return t().codePointAt(0)??0;
    case 'unicodeLetter':return String.fromCodePoint(limit(Math.trunc(n()),0,1114111));
    case 'textStyle':return u()==='нижний'?t().toLowerCase():u()==='верхний'?t().toUpperCase():t().trim();
    case 'hasType':return u().toLowerCase()===(isReference(a)?referenceKinds[a.kind]:Array.isArray(a)?'список':({number:'число',boolean:'истина/ложь',string:'текст'}[typeof a]??'пусто'));
    case 'identical':return Object.is(a,b)||isReference(a)&&isReference(b)&&sameValue(a,b);
    case 'prependItem':return [a,...sequenceValue(b).slice(0,MAX_LIST_LENGTH-1)];
    case 'listTail':return sequenceValue(a).slice(1);
    case 'listEmpty':return sequenceValue(a).length===0;
    case 'listInfo':{
      const dims=listShape(a);
      return u()==='длина'?sequenceValue(a).length:u()==='ранг'?dims.length:u()==='элементы'?sequenceValue(a).flat(Infinity).length:dims
    }
    case 'cartesian':{
      if(sequenceValue(a).length*sequenceValue(b).length>3300)throw Error('Слишком много пар');
      return cleanValue(sequenceValue(a).flatMap(x=>sequenceValue(b).map(y=>[x,y])))
    }
    case 'reshapeList':return matrixForm(a,b);
    case 'runningJobs':return [...runtime.jobs.keys()].map(k=>encodeURIComponent(k));
    case 'taskKey':return encodeURIComponent(frame.task||'');
    case 'taskInfo':case 'taskOwner':{
      const job=[...runtime.jobs].find(([k])=>encodeURIComponent(k)===t())?.[1];
      if(expr.op==='taskOwner')return job?.sprite.name??'';
      return !job?'остановлен':runtime.paused?'пауза':'выполняется'
    }
    case 'scopeNames':return [...frame.values.keys()];
    case 'blockInfo':{
      const proc=runtime.procedures.get(t().trim().toLowerCase());if(!proc)return '';
      const data=proc[0].params;
      return u()==='параметры'?[data.p1,data.p2,data.p3].filter(Boolean):u()==='число команд'?proc.length-1:data.shape
    }
    case 'variable':case 'input':return runtime.read(actor,frame,t())??0;
    case 'result':return runtime.callProcedure(a,[b,c,d],actor,frame,signal);
    case 'procedure':return cleanValue({kind:'procedure',key:t(),bindings:[...frame.values]});
    case 'evaluate':return runtime.callProcedure(a,sequenceValue(b),actor,frame,signal);
    case 'pipeline':{
      let output=a;
      for(const procedure of sequenceValue(b))output=await runtime.callProcedure(procedure,[output],actor,frame,signal);
      return output;
    }
    case 'askActor':{
      const target=targetActor(runtime,actor,a);
      return target?.scripts?runtime.callProcedure(b,sequenceValue(c),target,frame,signal):0;
    }
    case 'sum':return finite(n()+m());
    case 'sub':return finite(n()-m());
    case 'mul':return finite(n()*m());
    case 'div':return finite(n()/m());
    case 'mod':return m()?((n()%m())+m())%m():0;
    case 'pow':return finite(n()**m());
    case 'random':return finite(randomBetween(a,b));
    case 'round':return Math.round(n());
    case 'floor':return Math.floor(n());
    case 'ceil':return Math.ceil(n());
    case 'abs':return Math.abs(n());
    case 'sqrt':return finite(Math.sqrt(n()));
    case 'sin':return Math.sin(n()*Math.PI/180);
    case 'cos':return Math.cos(n()*Math.PI/180);
    case 'tan':return finite(Math.tan(n()*Math.PI/180));
    case 'log':return finite(Math.log(n()));
    case 'min':return finite(Math.min(...sequenceValue(a).map(v=>finite(v))));
    case 'max':return finite(Math.max(...sequenceValue(a).map(v=>finite(v))));
    case 'equal':return sameValue(a,b);
    case 'less':return typeof a==='string'&&typeof b==='string'?a.localeCompare(b)<0:n()<m();
    case 'greater':return typeof a==='string'&&typeof b==='string'?a.localeCompare(b)>0:n()>m();
    case 'not':return !truth(a);
    case 'join':return (t()+u()).slice(0,10000);
    case 'lengthText':return Array.from(t()).length;
    case 'letter':return Array.from(u())[Math.trunc(n())-1]??'';
    case 'containsText':return t().includes(u());
    case 'split':return t().split(u(),MAX_LIST_LENGTH);
    case 'list':return args;
    case 'range':return rangeValues(a,b);
    case 'at':return sequenceValue(b)[Math.trunc(n())-1]??'';
    case 'length':return sequenceValue(a).length;
    case 'indexOf':return sequenceValue(b).findIndex(item=>sameValue(a,item))+1;
    case 'contains':return sequenceValue(b).some(item=>sameValue(a,item));
    case 'concat':return [...sequenceValue(a),...sequenceValue(b)].slice(0,MAX_LIST_LENGTH);
    case 'reverse':return [...sequenceValue(a)].reverse();
    case 'sorted':return [...sequenceValue(a)].sort((x,y)=>typeof x==='number'&&typeof y==='number'?x-y:valueText(x).localeCompare(valueText(y)));
    case 'joinedList':return sequenceValue(a).map(valueText).join(u()).slice(0,10000);
    case 'flatten':return sequenceValue(a).flat().slice(0,MAX_LIST_LENGTH);
    case 'unique':{
      const seen=new Set(),out=[];
      for(const value of sequenceValue(a)){
        const key=JSON.stringify(value);
        if(!seen.has(key)){seen.add(key);out.push(value)}
      }
      return out;
    }
    case 'shuffle':{
      const list=[...sequenceValue(a)];
      for(let i=list.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]]}
      return list;
    }
    case 'zip':return sequenceValue(a).slice(0,sequenceValue(b).length).map((value,index)=>[value,b[index]]);
    case 'transpose':{
      const rows=sequenceValue(a).map(sequenceValue),width=Math.max(0,...rows.map(row=>row.length));
      const length=Math.min(width,Math.floor(MAX_LIST_LENGTH/Math.max(1,rows.length)));
      return Array.from({length},(_,index)=>rows.map(row=>row[index]??''));
    }
    case 'slice':return sequenceValue(a).slice(Math.max(0,Math.trunc(m())-1),Math.max(0,Math.trunc(finite(c))));
    case 'boundNumber':return Math.max(Math.min(m(),finite(c)),Math.min(n(),Math.max(m(),finite(c))));
    case 'mixNumber':{
      const k=Math.max(0,Math.min(1,finite(c)));return n()*(1-k)+m()*k;
    }
    case 'moveToward':return n()+Math.sign(m()-n())*Math.min(Math.abs(m()-n()),Math.abs(finite(c)));
    case 'vectorLength':return Math.hypot(n(),m(),finite(c));
    case 'bearingXY':return Math.atan2(m(),n())*180/Math.PI;
    case 'wrapAngle':return ((n()%360)+360)%360;
    case 'pickItem':{const items=sequenceValue(a);return items[Math.floor(Math.random()*items.length)]??''}
    case 'occurrences':return sequenceValue(b).filter(x=>sameValue(x,a)).length;
    case 'sumList':case 'meanList':case 'medianList':{
      const nums=sequenceValue(a).map(x=>finite(x));
      if(!nums.length)return 0;
      if(expr.op==='medianList'){
       nums.sort((x,y)=>x-y);const mid=Math.floor(nums.length/2);
       return nums.length%2?nums[mid]:(nums[mid-1]+nums[mid])/2
      }
      return nums.reduce((s,x)=>s+x,0)/(expr.op==='meanList'?nums.length:1)
    }
    case 'findFirst':case 'findIndexBy':case 'anyTrue':case 'allTrue':case 'tallyBy':{
      let count=0;
      for(const [index,item] of [...sequenceValue(b)].entries()){
       if(index%32===0)await runtime.pause(0,signal);
       const match=truth(await runtime.callProcedure(a,[item,index+1],actor,frame,signal));
       if(!match&&expr.op==='allTrue')return false;
       if(!match)continue;
       if(expr.op==='findFirst')return item;
       if(expr.op==='findIndexBy')return index+1;
       if(expr.op==='anyTrue')return true;
       count++;
      }
      return expr.op==='allTrue'?true:expr.op==='anyTrue'?false:expr.op==='findFirst'?'':count
    }
    case 'map':case 'filter':case 'fold':{
      const source=[...sequenceValue(b)],out=[];
      let total=c;
      for(const [index,item] of source.entries()){
        if(index%32===0)await runtime.pause(0,signal);
        const argv=expr.op==='fold'?[total,item,index+1]:[item,index+1];
        const result=await runtime.callProcedure(a,argv,actor,frame,signal);
        if(expr.op==='fold')total=result;
        else if(expr.op==='map')out.push(result);
        else if(truth(result))out.push(item);
      }
      return expr.op==='fold'?total:out;
    }
    case 'x':case 'y':case 'size':return actor[expr.op];
    case 'direction':return actor.angle;
    case 'mouseX':return runtime.mouse.x;
    case 'mouseY':return runtime.mouse.y;
    case 'mouseDown':return runtime.mouse.down;
    case 'keyDown':return runtime.keys.has(t()==='Space'?' ':t());
    case 'timer':return runtime.timerSeconds();
    case 'answer':return runtime.answer;
    case 'payload':return frame.payload??'';
    case 'atEdge':return Math.abs(actor.x)>=220||actor.y<=-125||actor.y>=115;
    case 'touching':return Boolean(touchingActor(actor,targetActor(runtime,actor,a)));
    case 'distance':{const target=targetActor(runtime,actor,a);return target?Math.hypot(target.x-actor.x,target.y-actor.y):0}
    case 'cloneCount':return runtime.actors.filter(sprite=>sprite.temporary).length;
    case 'spriteName':return actor.name;
    case 'sceneName':return runtime.sceneTitle;
    case 'spriteValue':{const sprite=targetActor(runtime,actor,a);return sprite?.id?{kind:'sprite',key:sprite.id}:null}
    case 'sprites':return runtime.actors.map(sprite=>({kind:'sprite',key:sprite.id}));
    case 'cloneValue':{const sprite=runtime.clone(targetActor(runtime,actor,a));return sprite?{kind:'sprite',key:sprite.id}:null}
    case 'costumeValue':return {kind:'costume',key:actor.asset};
    case 'costumeNamed':{const pair=[...runtime.costumes].find(([id,label])=>label===a||id===a);return pair?{kind:'costume',key:pair[0]}:null}
    case 'soundValue':{const sound=runtime.findSound(a);return sound?{kind:'sound',key:sound.id}:null}
    case 'request':{
      const target=c==='все'?null:targetActor(runtime,actor,c)?.id;
      if(target===undefined)return [];
      return (await Promise.all(runtime.trigger('receive',t(),b,target))).map(value=>value??0);
    }
    case 'touchingColor':return runtime.hooks.touchColor?.(actor,t())??false;
    case 'pixelColor':return runtime.hooks.colorAt?.(n(),m())??'#000000';
    case 'rgb':return '#'+[a,b,c].map(value=>limit(Math.round(finite(value)),0,255).toString(16).padStart(2,'0')).join('');
    case 'colorPart':{const offset=2*limit(Math.trunc(m()),1,3)-1;return /^#[0-9a-f]{6}$/i.test(t())?parseInt(t().slice(offset,offset+2),16):0}
    case 'currentDate':{
      const now=new Date();
      return ({год:now.getFullYear(),месяц:now.getMonth()+1,день:now.getDate(),час:now.getHours(),минута:now.getMinutes(),секунда:now.getSeconds()})[t()]??0;
    }
    case 'typeOf':return isReference(a)?referenceKinds[a.kind]:Array.isArray(a)?'список':({number:'число',boolean:'истина/ложь',string:'текст'}[typeof a]??'пусто');
  }
}

class ProcedureResult extends Error{
  constructor(value){super();this.value=value}
}


// Extended palette. Commands operate on runtime copies only.
const visualChannels={hue:'цвет',brightness:'яркость',saturation:'насыщенность',contrast:'контраст',invert:'негатив',ghost:'прозрачность'};
const brushChannels={r:'красный',g:'зелёный',b:'синий'};
{
 const amount=(n=10,min=-10000,max=10000)=>field('n',n,min,max);
 const effect=choice('effect','hue',visualChannels),channel=choice('channel','r',brushChannels);
 const beats=field('beats',1,.01,64),phrase=valueField('text','Привет!');
 Object.assign(definitions,{
  turnLeft:['motion','повернуться влево на',amount(15),'°'],
  setBubble:['looks','говорить',phrase],think:['looks','думать',phrase],thinkFor:['looks','думать',phrase,'секунд',field('sec',2,0,60)],
  effectSet:['looks','задать эффект',effect,amount(25)],effectChange:['looks','изменить эффект',effect,'на',amount(10)],
  effectsOff:['looks','сбросить эффекты'],layerBack:['looks','назад на слоёв',amount(1,1,1000)],
  tempoSet:['sound','темп музыки',amount(120,20,400),'уд/мин'],tempoAdd:['sound','изменить темп на',amount()],
  musicRest:['sound','пауза в долях',beats],musicNote:['sound','нота MIDI',amount(60,0,127),'долей',beats],
  instrument:['sound','инструмент',choice('wave','sine',waveforms)],
  panAdd:['sound','изменить панораму на',amount(10,-200,200)],
  playRate:['sound','проиграть',valueField('sound',''),'со скоростью ×',amount(1.5,.1,4)],
  holdTone:['sound','включить тон',amount(440,20,18000),'Гц'],releaseTone:['sound','выключить тон'],
  brushAdd:['pen','изменить толщину пера на',amount(1,-100,100)],
  brushSet:['pen','задать канал пера',channel,amount(255,0,255)],brushChange:['pen','изменить канал пера',channel,amount()],
  paperColor:['pen','цвет фона',valueField('color','#143458')],paperSet:['pen','задать канал фона',channel,amount(120,0,255)],
  paperChange:['pen','изменить канал фона',channel,amount()],
  inkText:['pen','написать',phrase,'размер',amount(18,4,150)],inkFill:['pen','залить область цветом пера'],
  atomic:['control','выполнить без задержек'],stopOthers:['control','остановить другие скрипты объекта'],
  eraseVariable:['data','удалить переменную',field('name','счёт')],
  whenFalse:['events','когда условие стало ложным',valueField('condition','истина')]
 });
 containers.add('atomic');
 const seq=exprArg('Список',[1,2,3]),obj=exprArg('Объект','себя'),word=exprArg('Текст','Orbiz'),num=exprArg('Число',1);
 Object.assign(reporterTable,{
  coordinates:['motion','координаты X и Y'],isShown:['looks','видим?'],outfitNumber:['looks','номер костюма'],
  effectRead:['looks','значение эффекта',exprArg('Цвет, яркость, насыщенность, контраст, негатив, прозрачность','цвет')],
  outfitInfo:['looks','свойство костюма',exprArg('Имя или номер','имя')],
  bpmValue:['sound','темп музыки'],volumeValue:['sound','громкость, %'],panValue:['sound','панорама, %'],
  soundInfo:['sound','свойство звука',exprArg('Звук',''),exprArg('Имя или длительность','длительность')],
  brushDown:['pen','перо опущено?'],brushValue:['pen','параметр пера',exprArg('Цвет, толщина, красный, зелёный, синий','цвет')],paperValue:['pen','цвет фона'],
  colorValue:['pen','цвет из кода',exprArg('HEX','#21c997')],
  pointerXY:['sensing','координаты мыши'],attributeOf:['sensing','свойство спрайта',exprArg('Имя, X, Y, размер, угол, костюм, видимость или переменная','размер'),obj],
  sceneObjects:['sensing','имена объектов сцены'],stageInfoValue:['sensing','параметр сцены',exprArg('Ширина, высота, фон, название','ширина')],
  notEqual:['operators','не равно',num,exprArg('Второе число',2)],lessEq:['operators','меньше или равно',num,exprArg('Граница',2)],
  moreEq:['operators','больше или равно',num,exprArg('Граница',2)],yesValue:['operators','истина'],noValue:['operators','ложь'],
  unicodePoint:['operators','код символа Unicode',word],unicodeLetter:['operators','символ из кода',exprArg('Код',9733)],
  textStyle:['operators','преобразовать текст',word,exprArg('Верхний, нижний, без пробелов по краям','верхний')],
  hasType:['operators','значение имеет тип?',num,exprArg('Тип','число')],identical:['operators','строго совпадают?',num,exprArg('Значение',1)],
  prependItem:['lists','поставить в начало',exprArg('Элемент',0),seq],listTail:['lists','всё кроме первого',seq],
  listEmpty:['lists','пустой список?',seq],listInfo:['lists','свойство списка',seq,exprArg('Длина, ранг, размеры, элементы','размеры')],
  cartesian:['lists','все пары',seq,exprArg('Второй список',['а','б'])],
  reshapeList:['lists','изменить форму списка',seq,exprArg('Размеры',[2,3])],
  runningJobs:['control','запущенные процессы'],taskKey:['control','идентификатор процесса'],
  taskInfo:['control','состояние процесса',exprArg('Идентификатор','')],
  taskOwner:['control','объект процесса',exprArg('Идентификатор','')],
  blockInfo:['custom','свойство моего блока',exprArg('Название','мой блок'),exprArg('Тип, параметры, число команд','тип')],
  scopeNames:['custom','имена локальных значений']
 });
 Object.assign(definitions,{
  haltTask:['control','остановить процесс',valueField('task','')],
  spawnTask:['control','запустить процесс',valueField('procedure','мой блок'),'аргументы',valueField('arguments','[]'),'записать ID в',field('name','процесс')]
 });
}
function effectCSS(a){
 const f=a.effects;
 return f?'hue-rotate('+f.hue+'deg) brightness('+(100+f.brightness)+'%) saturate('+(100+f.saturation)+'%) contrast('+(100+f.contrast)+'%) invert('+f.invert+'%)':'none'
}
function channelValue(color,id,n,delta){
 const pos=1+'rgb'.indexOf(id)*2;
 const value=limit(Math.round(finite(n))+(delta?parseInt(color.slice(pos,pos+2),16):0),0,255);
 return color.slice(0,pos)+value.toString(16).padStart(2,'0')+color.slice(pos+2)
}
function matrixForm(source,shape){
 const dims=sequenceValue(shape).map(x=>Math.max(0,Math.trunc(finite(x))));
 if(!dims.length||dims.length>10)throw Error('Укажите от 1 до 10 измерений');
 let total=0,width=1,index=0;
 for(const n of dims){width*=n;total+=width;if(total>MAX_LIST_LENGTH)throw Error('Матрица слишком велика')}
 const values=sequenceValue(source).flat(Infinity);
 const build=depth=>depth===dims.length?(values[index++%values.length]??0):Array.from({length:dims[depth]},()=>build(depth+1));
 return build(0)
}
function listShape(value){
 const dims=[];
 function visit(a,i){if(Array.isArray(a)){dims[i]=Math.max(dims[i]||0,a.length);for(const v of a)visit(v,i+1)}}
 visit(value,0);return dims
}

// Session-only media for generated values. A reset discards the buffers.
Object.assign(reporterTable,{
 inkCostume:['pen','след пера как костюм'],
 pixelsCostume:['looks','костюм из пикселей',exprArg('Цвета HEX',['#40d7b4','#ffc858','#ffc858','#40d7b4']),exprArg('Ширина',2),exprArg('Высота',2)],
 stretchCostume:['looks','растянуть костюм',exprArg('Костюм','свой'),exprArg('X, %',150),exprArg('Y, %',100)],
 skewCostume:['looks','наклонить костюм',exprArg('Костюм','свой'),exprArg('Угол, °',15)],
 makeWave:['sound','звук из отсчётов',exprArg('Список от −1 до 1',[0,.2,0,-.2]),exprArg('Частота, Гц',8000)],
 colorsTouch:['sensing','цвет спрайта касается цвета?',exprArg('Цвет на спрайте','#ffffff'),exprArg('Цвет под ним','#000000')],
 flagState:['sensing','настройка включена?',exprArg('Операции со списками или след пера','операции со списками')],
 objectData:['sensing','мои данные',exprArg('Имя, костюмы, звуки, клон, скрипты, переменные','имя')],
 relation:['sensing','направление к объекту',exprArg('Объект','указатель')],
 envValue:['custom','текущее окружение',exprArg('Скрипт, объект, вызовы, сцена','объект')]
});
Object.assign(definitions,{
 flagChange:['control','настройка',choice('feature','hyper',{hyper:'операции со списками',ink:'след пера'}),choice('setting','on',{on:'вкл',off:'выкл'})],
 mixCanvas:['pen','отпечаток на объекте',valueField('target','Мира'),choice('blend','source-over',{'source-over':'поверх','destination-out':'вырезать','source-atop':'внутри контура'})],
 sampleRate:['sound','звук',valueField('sound',''),'с частотой, Гц',field('n',22050,3000,96000)]
});
const arrayOperators=new Set(['sum','sub','mul','div','mod','pow','round','ceil','floor','abs','sqrt','sin','cos','tan','log','less','greater','lessEq','moreEq','unicodePoint','unicodeLetter','textStyle']);
async function arrayOperation(op,args,rt,actor,frame,signal,budget={left:MAX_LIST_LENGTH}){
 if(--budget.left<0)throw Error('Результат слишком большой');
 const lists=args.filter(Array.isArray);
 if(!lists.length)return evaluateExpression({op,args:args.map(value=>({value}))},rt,actor,frame,signal);
 const count=Math.min(...lists.map(v=>v.length)),out=[];
 for(let i=0;i<count;i++){
  if(budget.left%256===0)await rt.pause(0,signal);
  out.push(await arrayOperation(op,args.map(v=>Array.isArray(v)?v[i]:v),rt,actor,frame,signal,budget))
 }
 return out
}
function mediaCanvas(w,h){
 const canvas=document.createElement('canvas');
 canvas.width=limit(Math.round(finite(w)),1,512);canvas.height=limit(Math.round(finite(h)),1,512);
 return canvas
}
function spriteImage(rt,actor,asset){
 if(rt.images.has(asset))return rt.images.get(asset);
 const canvas=mediaCanvas(128,128);
 drawSprite(canvas.getContext('2d'),asset,64,128,128,actor.pose,0,1);
 return canvas
}
function addImage(rt,canvas){
 if(rt.images.size>=64)throw Error('Слишком много временных костюмов');
 const key='image-'+uid();rt.images.set(key,canvas);rt.costumes.set(key,'Рисунок '+rt.images.size);
 return {kind:'costume',key}
}
function generatedCostume(rt,actor,op,a,b,c){
 if(op==='pixelsCostume'){
  const canvas=mediaCanvas(b,c),ctx=canvas.getContext('2d');
  sequenceValue(a).slice(0,canvas.width*canvas.height).forEach((v,i)=>{
   if(/^#[a-f0-9]{6}$/i.test(v)){ctx.fillStyle=v;ctx.fillRect(i%canvas.width,Math.floor(i/canvas.width),1,1)}
  });
  return addImage(rt,canvas)
 }
 const key=a==='свой'?actor.asset:valueText(a);
 if(op!=='inkCostume'&&!rt.costumes.has(key))throw Error('Выберите костюм объекта');
 const src=op==='inkCostume'?strokes.canvas:spriteImage(rt,actor,key);
 const scale=op==='stretchCostume',skew=op==='skewCostume'?Math.tan(limit(finite(b),-75,75)*Math.PI/180):0;
 const canvas=mediaCanvas(scale?src.width*finite(b)/100:src.width+Math.abs(skew)*src.height,scale?src.height*finite(c)/100:src.height);
 const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=false;
 ctx.setTransform(1,0,skew,1,skew<0?-skew*src.height:0,0);
 ctx.drawImage(src,0,0,skew?src.width:canvas.width,canvas.height);
 return addImage(rt,canvas)
}
function printOnSprite(rt,a,target,blend){
 if(!target?.scripts)return;
 const src=spriteImage(rt,a,a.asset),dest=spriteImage(rt,target,target.asset);
 const base=mediaCanvas(dest.width,dest.height),ctx=base.getContext('2d');ctx.drawImage(dest,0,0);
 ctx.globalCompositeOperation=blend;
 const scale=dest.height/(76*stageSize(target)/100),size=76*stageSize(a)/100*scale;
 ctx.translate(dest.width/2,dest.height/2);ctx.rotate(-spriteRotation(target));
 ctx.translate((a.x-target.x)*scale,(target.y-a.y)*scale+(dest.height-size)/2);ctx.rotate(spriteRotation(a));
 const w=size*src.width/src.height;ctx.drawImage(src,-w/2,-size/2,w,size);
 target.asset=addImage(rt,base).key
}
const variadicOps=new Set(['list','join','concat','sum','mul','and','or','less','greater','lessEq','moreEq','equal','notEqual','identical']);
function validArity(op,len,n){
 return variadicOps.has(op)?len>=(op==='list'?0:2)&&len<=32:len===n
}
const newPaletteKeys=new Set([
 ...Object.keys(definitions).slice(Object.keys(definitions).indexOf('turnLeft')),
 ...Object.keys(reporterTable).slice(Object.keys(reporterTable).indexOf('coordinates'))
]);
const blockSearchAliases={
 start:'флаг green flag',move:'шагов move',turnLeft:'поворот налево turn left',turn:'поворот направо turn right',
 effectChange:'графический эффект change effect',effectSet:'графический эффект set effect',effectsOff:'clear effects',
 musicNote:'сыграть ноту play note',tempoSet:'bpm set tempo',instrument:'set instrument',
 inkFill:'заливка fill',inkText:'текст пером write',inkCostume:'pen trails',brushDown:'pen down',
 map:'map преобразовать',filter:'keep фильтр оставить',fold:'combine объединить',findFirst:'find first найти первый',
 cartesian:'cross product декартово произведение',reshapeList:'reshape матрица',listTail:'cdr хвост',prependItem:'cons',
 atomic:'warp быстро',lambda:'функция lambda',invoke:'run',launch:'fork',send:'broadcast передать',
 flagChange:'гиперблоки hyperblocks',attributeOf:'attribute атрибут',taskKey:'процесс process'
};
function paletteAlias(key,query){
 return query==='новые'?newPaletteKeys.has(key):key.toLowerCase()===query||Boolean(blockSearchAliases[key]?.includes(query))
}
