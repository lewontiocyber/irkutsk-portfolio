'use strict';
// A 480 × 270 Orbiz stage. Coordinate units are independent of screen resolution.
class OrbitalBakery {
  static defaults=[
    ['mixer','Миксер',15,1],['oven','Термопечь',95,6],['bot','Робопекарь',550,32],
    ['mill','Мельница',3400,185],['ship','Цех',20000,1100]
  ];
  constructor(config={},key='',preview=false){
    this.rows=OrbitalBakery.defaults.map(([id,title,cost,rate])=>{
      const row=config[id]||{};
      return {id,title,cost:row.cost||cost,rate:row.rate||rate};
    });
    this.base=config.tap||1;this.goal=config.goal||120;this.bonus=config.bonus||25;
    this.preview=preview;this.key='orbiz:bakery:1:'+key;
    this.t=0;this.pop=0;this.tab=0;this.fx=[];this.notice='';this.until=0;
    this.s={balance:0,total:0,levels:[0,0,0,0,0],up:[0,0,0,0,0],zone:0,clicks:0};
    this.chain=0;this.lastTap=-1;this.s.lab=[0,0,0,0,0];this.s.work=0;this.s.caught=0;this.s.hands=0;this.s.craft=[0,0,0,0,0];this.boost=0;this.next=20;this.nextSave=1;this.meteor=null;
    if(!preview){
      try{
        const data=JSON.parse(localStorage.getItem(this.key));
        const count=n=>Number.isSafeInteger(n)&&n>=0;
        if(data&&[data.balance,data.total,data.stamp].every(n=>Number.isFinite(n)&&n>=0)&&
          [data.levels,data.up].every(a=>Array.isArray(a)&&a.length===5&&a.every(n=>count(n)&&n<=300))&&count(data.zone)&&count(data.clicks)){
          Object.assign(this.s,data);
          if(!Array.isArray(data.craft)||data.craft.length!==5||!data.craft.every(v=>Number.isInteger(v)&&v>=0&&v<=12))this.s.craft=[0,0,0,0,0];
          if(!Array.isArray(data.lab)||data.lab.length!==5||!data.lab.every(v=>count(v)&&v<=15))this.s.lab=[0,0,0,0,0];
          for(const k of ['hands','caught','work'])if(!Number.isFinite(this.s[k])||this.s[k]<0)this.s[k]=0;
          delete this.s.sound;
          const elapsed=Math.max(0,Math.min(14400+this.s.lab[3]*1800,(Date.now()-data.stamp)/1000));
          const gain=Math.floor(elapsed*this.rate);
          if(gain>0){this.credit(gain);this.note('За время отсутствия  +'+this.num(gain),4)}
        }
        this.save();
      }catch{this.note('Нет доступа к сохранению')}
    }
  }
  save(){
    if(!this.preview)try{localStorage.setItem(this.key,JSON.stringify({...this.s,stamp:Date.now()}));return true}catch{this.note('Нет доступа к сохранению');return false}
  }
  close(){this.save()}
  num(n){
    if(n<100000)return Math.floor(n).toLocaleString('ru');
    const order=Math.min(5,Math.floor(Math.log10(n)/3));
    if(n>=1e18)return n.toExponential(1);
    return +(n/1000**order).toFixed(2)+['',' тыс.',' млн',' млрд',' трлн',' квдр'][order];
  }
  get factor(){return (1+this.s.zone*(this.bonus+this.s.craft[4]*4)/100)*2.65**Math.min(16,Math.max(0,this.s.zone-4))}
  get contract(){
    const s=this.s,n=s.zone;
    if(n<2)return null;
    const target=[Math.min(16,1+Math.floor(n/3)),50+10*n,3+n,Math.min(300,30+n*10)],i=n%4;
    return {goal:target[i],label:['Поймай бонусы','Клики','Полных линий','Работа, сек.'][i],value:Math.floor([s.caught,s.hands,Math.min(...s.levels),s.work][i])}
  }
  get tap(){return Math.ceil((this.base+this.s.craft[0]*12+this.s.up[0]*2+this.s.up[1]*this.s.levels.reduce((a,b)=>a+b,0))*this.factor)}
  get rate(){return this.rows.reduce((a,row,i)=>a+this.s.levels[i]*row.rate*(1+this.s.craft[1]*.16),0)*(1+this.s.up[2]*.35)*(1+Math.min(...this.s.levels)*this.s.lab[2]*.004)*this.factor}
  get target(){return Math.ceil(this.goal*5**Math.min(this.s.zone,18)*Math.max(1,this.s.zone-17))}
  get multi(){return this.boost>0?3+this.s.craft[2]*.5:1}
  price(i){return this.tab===3?Math.ceil([1800,4000,16000,60000,100000][i]*3.3**this.s.lab[i]):this.tab===2?Math.ceil([300,1200,2400,6000,9500][i]*2.4**this.s.craft[i]):this.tab?Math.ceil([30,150,450,700,1400][i]*2.1**this.s.up[i]):Math.ceil(this.rows[i].cost*1.155**this.s.levels[i])}
  note(s,life=1.65){this.notice=s;this.until=this.t+life}
  credit(v){this.s.total+=v;this.s.balance+=v}
  bake(x,y){
    const s=this.s;
    this.chain=this.t-this.lastTap<.76?Math.min(30,this.chain+1):1;
    this.lastTap=this.t;s.hands++;
    const crit=Math.random()<s.lab[0]*.02;
    const v=Math.ceil((this.tap+this.rate*s.lab[4]*.002)*this.multi*(1+this.chain*s.lab[1]*.004)*(crit?4:1));
    this.credit(v);this.s.clicks++;this.pop=1;
    this.fx.push({x,y:y-6,vy:-36,vx:Math.random()*20-10,life:.84,text:(crit?'×4   +':'+')+this.num(v)});
    for(let i=0;i<5;i++){
      const a=Math.random()*6.283;
      this.fx.push({x,y,vx:Math.cos(a)*86,vy:-58+Math.sin(a)*58,life:.66,color:['#ffc04c','#ffebb1','#713421'][i%3]});
    }

    this.save();
  }
  click(x,y){
    if(this.preview)return;
    if(this.help){this.help=false;return}
    if(this.meteor&&Math.hypot(x-this.meteor.x,y-this.meteor.y)<17){
      this.s.caught++;this.meteor=null;this.boost=8+this.s.up[3]*2;this.next=this.t+32-this.s.craft[3]*1.3;
      this.note('Выпечка ×'+this.multi);return;
    }
    if(x>193&&x<230&&y<33){this.help=!this.help;return}
    if(x>=235&&x<=472){
      if(y>=9&&y<38){this.tab=Math.min(3,Math.max(0,Math.floor((x-236)/59)));return}
      const i=Math.floor((y-42)/44);
      if(i<0||i>4||y-42-i*44>41)return;
      const price=this.price(i),arr=this.tab===3?this.s.lab:this.tab===2?this.s.craft:this.tab?this.s.up:this.s.levels;
      if(this.maxed(i))return this.note('Уже на максимуме');
      if(this.s.balance<price)return this.note('Не хватает '+this.num(Math.ceil(price-this.s.balance)));
      this.s.balance-=price;arr[i]++;this.save();return;
    }
    if(y>=226&&y<=261&&x>=12&&x<223){
      if(this.s.balance<this.target)return this.note('Нужно ещё '+this.num(Math.ceil(this.target-this.s.balance)));
      const c=this.contract;
      if(c&&c.value<c.goal)return this.note(c.label+'   '+c.value+' / '+c.goal);
      this.s.work=this.s.hands=this.s.caught=0;
      this.s.balance-=this.target;this.s.zone++;this.note('Заказ выполнен!   +'+(this.bonus+this.s.craft[4]*4)+'%',2.3);
      this.save();return;
    }
    if(Math.hypot(x-116,y-142)<69)this.bake(x,y);
  }
  maxed(i){return this.tab===3?this.s.lab[i]>=15:this.tab===2?this.s.craft[i]>=12:this.tab?this.s.up[i]>=[30,10,20,6,6][i]:this.s.levels[i]>=200}
  step(dt,keys){
    if(this.preview)return;
    const space=keys.has(' ');
    if(space&&!this.space&&!this.help)this.bake(116,122);
    this.space=space;
    this.t+=dt;this.s.work+=dt;this.pop=Math.max(0,this.pop-dt*6.8);
    this.credit(this.rate*(dt+(this.multi-1)*Math.min(dt,this.boost)));
    this.boost=Math.max(0,this.boost-dt);
    if(this.t>=this.next&&!this.meteor)this.meteor={start:this.t,x:-8,y:98};
    if(this.meteor){
      const o=this.meteor,p=(this.t-o.start)/(6+this.s.up[4]);
      o.x=12+208*p;o.y=96+25*Math.sin(p*5.2);
      if(p>1){this.meteor=null;this.next=this.t+19}
    }
    for(const a of this.fx){a.life-=dt;a.x+=a.vx*dt;a.y+=a.vy*dt;if(!a.text)a.vy+=175*dt}
    this.fx=this.fx.filter(a=>a.life>0).slice(-180);
    if(this.t>=this.nextSave){this.save();this.nextSave=this.t+2}
  }
  static paint(c){
    function rect(x,y,w,h,r,color,outline){
      c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=color;c.fill();
      if(outline){c.strokeStyle=outline;c.lineWidth=.8;c.stroke()}
    }
    function circle(x,y,r,fill){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=fill;c.fill()}
    function line(x1,y1,x2,y2,w,color){
      c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.lineWidth=w;c.lineCap='round';c.strokeStyle=color;c.stroke()
    }
    function text(value,x,y,size,color='#fff',align='left',weight=700,width=450){
      c.font=weight+' '+size+'px "Segoe UI", Arial, sans-serif';c.fillStyle=color;c.textAlign=align;c.textBaseline='middle';c.fillText(String(value),x,y,width)
    }
    return {rect,circle,line,text}
  }
  static cookie(c,x,y,r){
    c.save();c.translate(x,y);c.scale(r/70,r/70);
    const {circle,rect}=this.paint(c);
    let seed=812;
    const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
    function rim(dy,scale,color){
      c.beginPath();
      for(let i=0;i<160;i++){
        const a=i/80*Math.PI,d=scale*(68+Math.sin(7*a)*1.13+Math.sin(13*a)*.69+Math.sin(25*a)*.43+Math.cos(41*a)*.31);
        c.lineTo(Math.cos(a)*d,dy+Math.sin(a)*d);
      }
      c.closePath();c.fillStyle=color;c.fill()
    }
    rim(4,1.027,'#3b1a26');rim(3.2,1.01,'#8e3c18');rim(1.6,1,'#da711f');rim(-1,1,'#ffde82');
    const grad=c.createRadialGradient(-17,-18,6,-5,-9,74);
    grad.addColorStop(0,'#ffe9a7');grad.addColorStop(.63,'#ffc460');grad.addColorStop(.87,'#f79d39');grad.addColorStop(1,'#c45b1a');
    rim(0,.986,grad);
    for(let i=0;i<1300;i++){
      const a=rnd()*6.283,d=64*Math.sqrt(rnd()),x=d*Math.cos(a),y=d*Math.sin(a);
      circle(x,y,.18+rnd()**3*1.74,rnd()>.48?'#a1461028':'#fff4bf51');
    }
    for(let j=0;j<20;j++){
      const a=j*2.4,r=29+rnd()*27;
      c.save();c.translate(Math.cos(a)*r,Math.sin(a)*r);c.rotate(a);
      c.beginPath();c.moveTo(-3,-6);c.lineTo(-1,-1);c.lineTo(-3,2);c.lineTo(1,7);c.strokeStyle='#a04f1a55';c.lineWidth=1.1;c.stroke();c.restore()
    }
    for(const [x,y,k] of [[-16,-48,6],[12,-53,4],[32,-37,8],[-41,-28,8],[-10,-18,9],[13,-28,4],[50,-11,5],[26,-4,7],[-52,2,5],[-31,12,8],[0,6,6],[44,23,7],[13,26,8],[-10,40,6],[-37,37,4],[17,52,5],[-6,57,3]]){
      c.save();c.translate(x,y);c.rotate(rnd()*3);
      circle(0,.6,k*1.27,'#ac491c65');rect(-k,-k,k*2,k*1.95,k*.53,'#441e1c');
      rect(-k*.89,-k*.96,1.71*k,1.52*k,k*.41,'#703720');rect(-k*.7,-k*.79,k*1.18,k*.29,k*.13,'#ad6840');
      c.restore()
    }
    c.restore()
  }
  draw(c){
    c.save();c.imageSmoothingEnabled=true;
    const {rect,circle,line,text}=OrbitalBakery.paint(c),t=this.t,s=this.s;
    const mint='#edd39c',gold='#ffdb91',muted='#cdc8bf',ink='#171614',white='#fffffa';
    rect(0,0,480,270,0,'#1b1b1b');
    const theme=['#a9582d','#ba3b57','#387e84','#8450a3'][Math.floor(s.zone/3)%4];
    const glow=c.createRadialGradient(116,142,24,116,142,117);
    glow.addColorStop(0,theme);glow.addColorStop(1,'#191718');rect(0,0,227,270,0,glow);
    for(let i=0;i<32;i++){
      const a=i*2.4+t*.13,r=79+(i*17)%30;
      circle(116+r*Math.cos(a),144+r*.72*Math.sin(a),.75+i%3*.4,i%2?theme:'#ffe4ad88')
    }
    const jump=this.pop*4,cy=143+Math.cos(t*1.6)*1.15;
    if(!this.cookie){
      const image=document.createElement('canvas');image.width=image.height=720;
      OrbitalBakery.cookie(image.getContext('2d'),360,350,336);this.cookie=image;
    }
    c.save();c.translate(116,cy);c.rotate(Math.sin(.51*t)*.059);
    const r=70-jump;c.drawImage(this.cookie,-r,-r,r*2,r*2);c.restore();
    for(const a of this.fx){
      c.globalAlpha=Math.min(1,a.life*3);
      if(a.text){text(a.text,a.x+.9,a.y+1,15,'#2c1738','center',900);text(a.text,a.x,a.y,15,white,'center',900)}
      else circle(a.x,a.y,1.9,a.color)
    }
    c.globalAlpha=1;
    rect(201,9,22,22,2,'#272421','#6a6051');text('?',212,20,14,mint,'center',800);
    text('Кукер Кликер',116,17,13,gold,'center',800);
    text(this.num(s.balance),116,39,26,white,'center',900,160);
    text('+'+this.num(this.tap*this.multi)+' за клик    •    '+(this.rate*this.multi<100000?+(this.rate*this.multi).toFixed(1):this.num(this.rate*this.multi))+' / с',116,60,10.5,mint,'center',700,211);
    if(this.boost>0){rect(74,70,84,15,7,'#f16938');text('×'+this.multi+'    '+Math.ceil(this.boost)+' сек.',116,77,9,white,'center')}
    if(this.meteor){
      const {x,y}=this.meteor;
      circle(x,y,13,gold);text('×3',x,y,11.5,ink,'center',800)
    }
    const task=this.contract,ratio=Math.min(1,s.balance/this.target),ready=ratio>=1&&(!task||task.value>=task.goal);
    if(task){rect(22,195,188,21,3,'#15141af4');text(task.label+'    '+Math.min(task.value,task.goal)+' / '+task.goal,116,205,10.5,task.value>=task.goal?'#8fe6c4':white,'center',700,173)}
    if(s.lab[1]&&this.t-this.lastTap<.76)text('×'+this.chain,23,21,11,gold,'left',750);
    rect(12,226,210,35,2,ready?mint:'#252421',ready?'#fff3d8':'#6d665c');
    text((ready?'Выполнить заказ ':'Заказ ')+(s.zone+1),22,237,10.6,ready?ink:white,'left',800,139);
    text(this.num(this.target),211,237,10.6,ready?ink:gold,'right',800,53);
    rect(22,248,189,4.7,2.3,ready?'#ccad78':'#46423d');
    if(ratio>0)rect(22,248,189*ratio,4.7,2.3,ready?'#7a521b':mint);
    if(this.t<this.until||!s.clicks&&s.total===0){
      const msg=this.t<this.until?this.notice:'Нажми на печенье';
      rect(22,195,188,21,2,'#171614ee','#ffce7e88');text(msg,116,205,10.5,gold,'center',800,174)
    }
    rect(227,-1,255,273,0,'#121212');line(227,0,227,270,1,'#776c5c');
    for(let i=0;i<4;i++){
      const on=i===this.tab,x=236+59*i;
      rect(x,9,56,27,2,on?mint:'#303030');
      text(['Пекарня','Бонусы','Мастер','Наука'][i],x+28,22,9.7,on?ink:muted,'center',800)
    }
    const upgrades=['Двойная порция','Вместе вкуснее','Новый рецепт','Длительность ×3','Время бонуса'];
    const traits=['+2 за нажатие','+1 за каждый станок к клику','+35% к базовой выпечке','+2 сек. к ускорению','+1 сек. на поимку'];
    for(let i=0;i<5;i++){
      const y=42+44*i,row=this.rows[i],cost=this.price(i),max=this.maxed(i),ok=!max&&s.balance>=cost;
      const count=this.tab===3?s.lab[i]:this.tab===2?s.craft[i]:this.tab?s.up[i]:s.levels[i];
      rect(236,y,234,40,2,ok?'#3b3326':'#242424',ok?'#a38652':'#42403d');
      const hue=['#f5ad53','#fa8763','#c590fa','#7ed7c6','#ffe391'][i];
      c.save();c.translate(254,y+20);
      circle(0,0,13,'#16171c');circle(0,0,11,hue);
      if(!i){circle(-3,-3,2,ink);circle(4,2,2,ink);circle(-4,5,1.8,ink)}
      if(i===1){rect(-8,-6,16,13,2,ink);rect(-6,-2,12,7,1,hue);circle(-5,-4,1,white)}
      if(i===2){rect(-8,-5,16,12,3,ink);circle(-3,0,2,hue);circle(3,0,2,hue);rect(-1,-9,2,5,0,ink)}
      if(i===3){c.rotate(t*.42);for(let z=0;z<4;z++){rect(-1,-10,4,9,1,ink);c.rotate(Math.PI/2)}}
      if(i===4){rect(-7,-3,14,10,1,ink);rect(-6,-8,4,7,0,ink);rect(0,-7,4,7,0,ink);rect(-4,1,8,2,1,hue)}
      c.restore();
      const mastery=['Шоколад','Конвекция','Сверхновая','Орбита','Премиум'];
      text(this.tab===3?['Карамель','Ритм','Синергия','Ночная смена','Дегустация'][i]:this.tab===2?mastery[i]:this.tab?upgrades[i]:row.title,272,y+12.6,10.5,white,'left',750,98);
      text(this.tab===3?['+2% шанс клика ×4','+0,4% за клик в серии','+0,4% за ряд станков','+30 мин. вне игры','Клик +0,2% от дохода/с'][i]:this.tab===2?['+12 за клик','+16% к производству','+0,5 к множителю','Бонус на 1,3 с раньше','+4% за каждый заказ'][i]:this.tab?traits[i]:'+'+this.num(row.rate*(1+s.craft[1]*.16))+' / с',272,y+27,9,muted,'left',600,122);
      if(count)text('×'+count,396,y+12.9,9.3,mint,'right',800,24);
      rect(401,y+7,63,26,2,ok?gold:'#383735');
      text(max?'Макс.':this.num(cost),432,y+20,10.2,ok?ink:'#e4dfd6','center',800,54);
    }
    if(this.help){
      rect(0,0,480,270,0,'#040c21ca');rect(45,28,390,214,2,'#232323','#766855');
      text('Кукер Кликер',70,55,18,white,'left',850);
      text('×',409,54,22,mint,'center');
      const info=['Нажимай на печенье или пробел.','Покупай станки. Они работают даже без кликов.','Нажми на готовый заказ под печеньем.','Каждый заказ навсегда даёт +'+this.bonus+'% к доходу.','Полная линия — по одному станку каждого вида.'];
      info.forEach((v,i)=>{text(v,70,84+20*i,11.4,white,'left',600,320)});
      text('Заказов   '+s.zone+'     •     Кликов   '+s.clicks+'     •     Испечено   '+this.num(s.total),70,194,10.8,mint,'left',700,338);
      text('Автосохранение в браузере   ·   До 4 часов выпечки вне игры',70,218,10,muted,'left',600,340)
    }
    c.restore()
  }
}
