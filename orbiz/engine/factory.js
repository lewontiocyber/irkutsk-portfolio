'use strict';
// Named resources share the standard Orbiz variable store and HUD.
(()=>{
 const name=(key='res',value='Вода')=>field(key,value);
 const amount=(key='qty',n=1)=>field(key,n,0,100000000);
 const seconds=()=>field('sec',1,.1,3600),money=name('pay','Монеты'),price=amount('price',3);
 const raw=name(),pure=name('out','Чистая вода'),count=amount(),msg=name('message','Готово');
 Object.assign(categories,{supply:'Ресурсы',industry:'Производство',quests:'Задания'});
 Object.assign(definitions,{
  stockSet:['supply','Запас',raw,'в начале',amount('qty',0)],
  stockLimit:['supply','Вместимость',raw,amount('qty',100)],
  stockAdd:['supply','Получить',count,raw],
  stockTake:['supply','Потратить до',count,raw],
  stockMove:['supply','Перелить до',count,raw,'в',name('out','Бак')],
  stockShow:['supply','Показать счётчик',raw],
  stockHide:['supply','Скрыть счётчик',raw],
  stockIf:['supply','Если есть',count,raw],
  stockPay:['supply','Если удалось заплатить',price,money],
  stockWait:['supply','Ждать накопления',count,raw],
  stockSave:['supply','Запомнить запас',raw],
  stockLoad:['supply','Восстановить запас',raw],
  prodSource:['industry','Добывать',count,raw,'каждые',seconds(),'с'],
  prodPipe:['industry','Насос из',raw,'в',name('out','Бак'),'до',amount('qty',2),'за',seconds(),'с'],
  prodRecipe:['industry','Из',count,raw,'делать',amount('yield'),pure,'за',seconds(),'с'],
  prodPair:['industry','Соединять',raw,'и',name('part','Бутылка'),'по 1 в',pure,'за',seconds(),'с'],
  prodSell:['industry','Автопродажа',count,raw,'за',price,money,'каждые',seconds(),'с'],
  prodTrade:['industry','Обменять',count,raw,'на',price,money],
  prodBuy:['industry','Купить',count,raw,'за',price,money],
  prodPower:['industry','Питание машин объекта',choice('mode','off',{on:'вкл',off:'выкл'})],
  prodSpeed:['industry','Скорость машин объекта ×',field('factor',2,.1,20)],
  prodUpgrade:['industry','Ускорить машины вдвое за',amount('price',10),money],
  prodLevel:['industry','Показывать заполнение',raw,'до',amount('max',100),'по',choice('axis','y',{x:'ширине',y:'высоте',z:'глубине'})],
  goalText:['quests','Задание',name('text','Собери 10 монет')],
  goalReach:['quests','При накоплении',amount('qty',10),name('res','Монеты'),'послать',msg],
  goalOrder:['quests','Сдать',amount('qty',5),raw,'за',amount('price',10),money,'и послать',msg],
  goalTimer:['quests','Через',field('sec',30,.1,3600),'с послать',msg],
  goalArea:['quests','При входе',name('who','Пилот'),'в радиус',field('radius',3,.1,1000),'послать',msg],
  goalUse:['quests','Вблизи',name('who','Пилот'),'радиус',field('radius',3,.1,1000),'по E послать',msg],
  goalFinish:['quests','Итог',name('text','Задание выполнено!')],
  goalEach:['quests','Каждые',seconds(),'с посылать',msg]
 });
 for(const type of ['stockIf','stockPay'])containers.add(type);
 const proto=Runtime.prototype,stop=proto.stop,tick=proto.tick,command=proto.command;
 proto.stop=function(){this.factory=null;return stop.call(this)};
 function economy(rt){
  const limits=new Map(),jobs=new Map(),power=new Map(),rates=new Map();
  const read=k=>Math.max(0,Number(rt.variables.get(k))||0);
  const room=k=>Math.max(0,(limits.get(k)??1e12)-read(k));
  const show=k=>rt.watch.set(k,{name:k});
  const put=(k,n)=>rt.variables.set(k,Math.round(limit(n,0,limits.get(k)??1e12)*1e6)/1e6);
  const change=(k,n)=>put(k,read(k)+n);
  const pay=(k,n)=>{if(read(k)<n)return false;change(k,-n);return true};
  function trade(k,n,d,m){
   if(k===d||read(k)<n||room(d)<m)return false;
   change(k,-n);change(d,m);return true
  }
  const pump=(k,n,d)=>{const q=Math.min(read(k),room(d),n);if(q>0)trade(k,q,d,q)};
  const info=(key,text)=>{rt.variables.set(key,String(text).slice(0,100));show(key)};
  const periodic=new Set(['prodSource','prodPipe','prodRecipe','prodPair','prodSell']);
  function step(dt){
   for(const [id,j] of jobs){
    const {type:t,p,a}=j,{res:k,out:d,qty:n,pay:cash,price}=p;
    if(!rt.actors.includes(a)){jobs.delete(id);continue}
    const emit=()=>rt.trigger('receive',p.message);
    if(t==='prodLevel'){
     const f=limit(read(k)/Math.max(.001,p.max),.025,1);
     if(rt.spatial&&a.world){
      if(!j.scale){j.scale=[...a.world.scale];a.world={...a.world,scale:[...j.scale]}}
      const i='xyz'.indexOf(p.axis);a.world.scale[i]=j.scale[i]*f
     }else a.size=Math.max(10,j.size*f);
     continue
    }
    if(t==='goalReach'||t==='goalOrder'){
     if(t==='goalReach'?read(k)>=n:trade(k,n,cash,price)){jobs.delete(id);emit()}
     continue
    }
    if(t==='goalArea'||t==='goalUse'){
     const other=targetActor(rt,a,p.who);
     const pos=s=>rt.spatial?globalThis.OrbizWorld&&typeof worldView!=='undefined'&&worldView?.reparentTransform(s.id)?.position:[s.x,s.y,0];
     const u=other&&pos(other),v=pos(a),near=!!(u&&v&&Math.hypot(...u.map((x,i)=>x-v[i]))<=p.radius);
     const on=near&&(t==='goalArea'||rt.keys.has('KeyE'));
     if(on&&!j.on)emit();j.on=on;continue
    }
    const machine=periodic.has(t);
    if(machine&&power.get(a.id)===false)continue;
    j.time+=dt*(machine?(rates.get(a.id)||1):1);
    const period=Math.max(.1,p.sec);
    for(let i=0;i<4&&j.time+1e-8>=period;i++){
     j.time-=period;
     switch(t){
      case 'prodSource':change(k,n);break;
      case 'prodPipe':pump(k,n,d);break;
      case 'prodRecipe':trade(k,n,d,p.yield);break;
      case 'prodPair':
       if(d!==k&&d!==p.part&&read(k)>=(k===p.part?2:1)&&read(p.part)>=1&&room(d)>=1){change(k,-1);change(p.part,-1);change(d,1)}
       break;
      case 'prodSell':trade(k,n,cash,price);break;
      case 'goalEach':emit();break;
      case 'goalTimer':jobs.delete(id);emit();break
     }
    }
   }
  }
  async function execute(b,p,a,signal,frame){
   p={...p};
   for(const prop of ['res','out','pay','part'])if(typeof p[prop]==='string')p[prop]=p[prop].trim()||'Ресурс';
   const {res:k,out:d,qty:n,pay:cash,price}=p;
   const key='orbiz-stock:'+rt.bakeryKey+':'+k;
   const run=()=>rt.sequence(b.body,a,signal,frame);
   switch(b.type){
    case 'stockSet':put(k,n);show(k);break;
    case 'stockLimit':limits.set(k,n);put(k,read(k));break;
    case 'stockAdd':change(k,n);break;
    case 'stockTake':change(k,-n);break;
    case 'stockMove':pump(k,n,d);break;
    case 'stockShow':put(k,read(k));show(k);break;
    case 'stockHide':rt.watch.delete(k);break;
    case 'stockIf':if(read(k)>=n)await run();break;
    case 'stockPay':if(pay(cash,price))await run();break;
    case 'stockWait':while(read(k)<n)await rt.pause(60,signal);break;
    case 'stockSave':try{localStorage.setItem(key,String(read(k)))}catch{info('Память','Нет места для сохранения')}break;
    case 'stockLoad':try{const value=localStorage.getItem(key);if(value!==null)put(k,+value||0)}catch{info('Память','Хранилище недоступно')}break;
    case 'prodTrade':trade(k,n,cash,price);break;
    case 'prodBuy':trade(cash,price,k,n);break;
    case 'prodPower':power.set(a.id,p.mode==='on');break;
    case 'prodSpeed':rates.set(a.id,p.factor);break;
    case 'prodUpgrade':{
     const rate=rates.get(a.id)||1;
     if(rate<20&&pay(cash,price))rates.set(a.id,Math.min(20,rate*2));break
    }
    case 'goalText':case 'goalFinish':info('Цель',p.text);break;
    default:if(b.type==='prodSell'){put(cash,read(cash));show(cash)}jobs.set(a.id+':'+b.id,{type:b.type,p,a,time:0,size:a.size})
   }
  }
  return {execute,step}
 }
 proto.command=function(b,...args){
  if(['supply','industry','quests'].includes(definitions[b.type]?.[0]))return (this.factory??=economy(this)).execute(b,...args);
  return command.call(this,b,...args)
 };
 proto.tick=function(dt){
  tick.call(this,dt);
  if(this.active&&!this.paused)this.factory?.step(dt)
 };
})();
