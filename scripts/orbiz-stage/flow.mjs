export const chain=['pump','hose','filter','tank','sale'];
export class Network {
 constructor(){this.zones={};this.costs={};this.goals={};this.base=7;this.boost=.35;this.max=120;this.price=1;this.factor=2;this.small=10;this.large=25;this.reset()}
 reset(){this.s={money:0,carry:0,tank:0,bought:0,links:[],active:1,power:true,level:{},open:{},sold:0,elapsed:0};
 for(const [id,z] of Object.entries(this.zones))this.s.level[id]=z.capacity}
 configure(type,p){
  switch(type){
   case 'flowRate':this.base=p.n;break;
   case 'flowBoost':this.boost=p.n;break;
   case 'flowPool':this.zones[p.zone]=p;this.s.level[p.zone]??=p.capacity;break;
   case 'flowPort':this.costs[p.kind]=p.cost;break;
   case 'flowPrice':this.price=p.n;this.factor=p.factor;break;
   case 'flowTank':this.max=p.n;break;
   case 'flowBucket':this.small=p.n;this.large=p.large;this.upgrade=p.cost;break;
   case 'flowGoal':this.goals[p.zone]=p.text;break;
  }
 }
 ratio(i){return this.s.level[i]/this.zones[i]?.capacity}
 get rate(){return this.base+this.boost*Object.keys(this.s.relays||{}).length}
 get capacity(){return this.s.big?this.large:this.small}
 get stop(){
  const s=this.s;
  if(!s.power)return 'Нет питания';
  if(!s.bought)return 'Нужен насос';
  if(!s.links[1])return 'Шланг отсоединён';
  if(!s.links[2])return 'Нет фильтра';
  if(!s.links[3])return 'Подключи бак';
  if(s.tank>=this.max&&!s.links[4])return 'Бак полон';
  if(!s.level[s.active])return 'Нет воды';
  return ''
 }
 sell(k){const s=this.s;s.money+=s[k]*this.price*(k==='tank'?this.factor:1);if(Math.abs(s.money-Math.round(s.money))<1e-7)s.money=Math.round(s.money);s.sold+=s[k];s[k]=0}
 use(p){
  const s=this.s,i=p.zone,k=p.kind,j=chain.indexOf(k);
  if(s.won)return;
  if(['intake','tap','part','boost','valve'].includes(k)&&!this.zones[i])return 'Отсек не найден';
  if(j>=0){
   if(j>s.bought)return 'Сначала предыдущий порт';
   if(j===s.bought){
    if(s.money<p.cost)return 'Не хватает '+Math.ceil(p.cost-s.money)+' ₽';
    s.money-=p.cost;s.bought++;s.links[j]=true;return 'Подключено'
   }
   if(!j)s.power=!s.power;else s.links[j]=!s.links[j];
   return (j?s.links[j]:s.power)?'Подключено':'Отключено'
  }
  switch(k){
   case 'tap':{const v=Math.min(this.capacity-s.carry,s.level[i]);s.carry+=v;s.level[i]-=v;return v?'Набрано +'+Math.round(v)+' л':s.carry?'Ковш полон':'Пусто'}
   case 'market':this.sell('carry');this.sell('tank');return 'Вода принята';
   case 'drain':this.sell('tank');return 'Бак разгружен';
   case 'upgrade':if(s.big)return 'Уже улучшено';if(s.money<this.upgrade)return 'Нужно '+this.upgrade+' ₽';s.money-=this.upgrade;s.big=true;return 'Новая ёмкость';
   case 'intake':s.active=i;s.power=true;return 'Забор из отсека '+i;
   case 'valve':if(!this.zones[i+1])return; s.valve=s.valve===i?0:i;return s.valve?'Шлюз открыт':'Шлюз закрыт';
   case 'boost':
    if(this.ratio(i)>p.percent/100)return 'Контакты под водой · '+p.percent+'%';
    s.relays??={};s.relays[i+'-'+p.percent]=true;return 'Реле работает';
   case 'part':if(this.ratio(i)>p.percent/100)return 'Ещё под водой';s.part=true;return 'Линза получена';
   case 'finish':if(!s.part)return 'Нужна линза';if(!s.installed){s.installed=true;return 'Линза на месте'}s.won=true;return 'Маяк работает'
  }
 }
 tick(dt){
  const s=this.s;if(s.won)return;
  s.elapsed+=dt;
  const i=s.valve;
  if(i&&this.zones[i+1]){
   const a=this.zones[i].capacity,b=this.zones[i+1].capacity;
   const d=(this.ratio(i)-this.ratio(i+1))*a*b/(a+b)*Math.min(1,dt*.35);
   s.level[i]-=d;s.level[i+1]+=d
  }
  if(s.links[4])this.sell('tank');
  if(!this.stop){
   const v=Math.min(s.level[s.active],this.max-s.tank,dt*this.rate);
   s.level[s.active]-=v;s.tank+=v;
   if(s.links[4])this.sell('tank')
  }
 }
}
