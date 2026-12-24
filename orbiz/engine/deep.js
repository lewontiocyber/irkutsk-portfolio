'use strict';
// Six pressure domes joined by horizontal and vertical locks.
class DeepShift {
  constructor(settings={},stations=[]){
    this.settings=settings;
    this.rooms=['Риф','Сонар','Док','Сады','Шлюз','Ядро'].map((name,i)=>({
      x:82+i%3*158,y:i<3?81:186,name,i,done:false
    }));
    this.stations=[...new Set(stations)].map(i=>this.rooms[i]).filter(Boolean);
    if(!this.stations.length)this.stations=[...this.rooms];
    this.mode='menu';this.cursor=0;this.time=0;this.prev=new Set();this.log=[];
  }
  start(role){
    this.prompt='';this.mode='run';this.role=role;this.time=0;this.air=this.settings.seconds||100;
    this.next=12;this.cool=5;this.alarm=null;this.meet=0;this.log=[];this.strikes=0;
    this.stations.forEach(r=>r.done=false);
    this.crew=['Вы','Рэй','Ива','Кит','Ян','Соль'].slice(0,1+(this.settings.bots||5)).map((name,i)=>{
      const r=this.rooms[[4,0,2,3,5,1][i]];
      return {x:r.x,y:r.y,name,i,r,target:r,alive:true,delay:i*.43};
    });
    this.spy=role?0:1+Math.floor(Math.random()*(this.crew.length-1));
    this.notes=[];this.say(role?'Погаси связь у двух дронов • избегай свидетелей':'Настрой все узлы или вычисли диверсанта');
  }
  say(s){this.message=s;this.until=this.time+3}
  finish(win,why){this.mode='end';this.win=win;this.why=why}
  near(a,b,d=25){return Math.hypot(a.x-b.x,a.y-b.y)<d}
  open(x,y){
    return this.rooms.some(r=>Math.abs(x-r.x)<53&&Math.abs(y-r.y)<32||
      Math.abs(y-r.y)<10&&x>80&&x<400||Math.abs(x-r.x)<12&&y>80&&y<187);
  }
  moveBot(b,dt){
    if((b.delay-=dt)>0)return;
    const dest=b.target;
    if(this.near(b,dest,1)){
      b.r=dest;
      const exits=this.rooms.filter(r=>Math.abs(r.x-dest.x)/158+Math.abs(r.y-dest.y)/105===1);
      b.target=exits[Math.floor(Math.random()*exits.length)];
      b.delay=1+Math.random()*2;
      return;
    }
    const s=Math.min(1,dt*42/Math.hypot(dest.x-b.x,dest.y-b.y));
    b.x+=(dest.x-b.x)*s;b.y+=(dest.y-b.y)*s;
  }
  incident(){
    const spy=this.crew[this.spy],room=spy.r;
    const others=this.crew.filter(b=>b.i&&b.alive&&b!==spy);
    const decoy=others[Math.floor(Math.random()*others.length)];
    const pair=[spy,decoy].sort((a,b)=>a.i-b.i);
    const witness=others.find(b=>b!==decoy)||decoy;
    this.log.push(witness.name+' • '+room.name+' — сигнал: '+pair.map(b=>b.name).join(' / '));
    this.notes.push(pair);
    if(this.notes.length===1)this.log.unshift('Диспетчер • один из пары нарушил связь');
    this.alarm=room;this.deadline=this.time+15;
    this.say('Утечка • '+room.name+' • подойди и нажми E');
    this.next=this.time+21;
  }
  vote(){
    const pick=this.options[this.cursor];
    if(!pick&&!this.role){this.mode='run';return}
    const tally=this.crew.map(()=>0);
    if(pick)tally[pick.i]++;
    for(const bot of this.crew.slice(1).filter(b=>b.alive)){
      const choices=this.crew.filter(b=>b.alive&&b!==bot&&(bot.i!==this.spy||b.i!==this.spy));
      const score=b=>this.notes.filter(pair=>pair.includes(b)).length+Math.random()*.9+(b===pick ? .5 : 0);
      const ranked=choices.map(b=>[b,score(b)]).sort((a,b)=>b[1]-a[1]);
      if(ranked.length)tally[ranked[0][0].i]++;
    }
    const top=Math.max(...tally),out=this.crew[tally.indexOf(top)];
    this.result=tally.map((n,i)=>n?this.crew[i].name+' '+n:'').filter(Boolean).join('  ·  ');
    this.mode='report';this.meet=this.time+8;this.verdict='Поровну • все остаются';
    if(tally.lastIndexOf(top)!==out.i)return;
    out.alive=false;this.verdict=out.name+' • отключён';
    if(out.i===this.spy)return this.finish(!this.role,'Диверсант раскрыт • '+out.name);
    if(!out.i)return this.finish(false,'Экипаж отключил тебя');
    this.air-=12;
    if(this.crew.filter(b=>b.alive).length<=2)this.finish(!!this.role,'Диверсант захватил станцию');
  }
  connect(room){
    this.online?.close();
    this.online=new DeepCrew(this,room);
  }
  click(x,y){
    if(this.online)return;
    if(this.mode==='menu'&&y>=188&&y<=218&&x>=86&&x<=394)return this.connect();
    if(this.mode==='menu'&&y>=148&&y<=178){
      if(x>=86&&x<=236)this.start(0);
      if(x>=244&&x<=394)this.start(1);
    }else if(this.mode==='vote'){
      this.options.forEach((b,i)=>{
        const dx=x-(78+i%3*110),dy=y-(139+Math.floor(i/3)*36);
        if(dx>=0&&dx<=104&&dy>=0&&dy<=30){this.cursor=i;this.vote()}
      });
    }else if(x>=147&&x<=333&&y>=193&&y<=223){
      if(this.mode==='end'){this.mode='menu';this.cursor=0}
      else if(this.mode==='report')this.mode='run';
    }
  }
  step(dt,keys){
    if(this.online)return this.online.step(dt,keys);
    const hit=k=>keys.has(k)&&!this.prev.has(k);
    const action=hit('KeyE')||hit('Enter')||hit(' ');
    const nav=Number(hit('ArrowRight')||hit('ArrowDown')||hit('KeyD')||hit('KeyS'))-Number(hit('ArrowLeft')||hit('ArrowUp')||hit('KeyA')||hit('KeyW'));
    const vote=hit('KeyV');
    this.prev=new Set(keys);
    if(this.mode==='menu'){
      if(vote)return this.connect();
      this.cursor=(this.cursor+nav+2)%2;
      if(action)this.start(this.cursor);
      return;
    }
    if(this.mode==='end'){if(action){this.mode='menu';this.cursor=0}return}
    if(this.mode==='report'){if(action)this.mode='run';return}
    if(this.mode==='vote'){
      const n=this.options.length;
      this.cursor=(this.cursor+nav+n)%n;
      if(action)this.vote();
      return;
    }
    this.time+=dt;this.air-=dt;
    if(this.air<=0)return this.finish(false,this.role?'Смена завершена':'Запас воздуха исчерпан');
    const me=this.crew[0];
    const held=(k,a)=>Number(keys.has(k)||keys.has(a));
    const dx=held('KeyD','ArrowRight')-held('KeyA','ArrowLeft'),dy=held('KeyS','ArrowDown')-held('KeyW','ArrowUp');
    const speed=(this.settings.speed||94)*dt/Math.max(1,Math.hypot(dx,dy));
    if(this.open(me.x+dx*speed,me.y))me.x+=dx*speed;
    if(this.open(me.x,me.y+dy*speed))me.y+=dy*speed;
    for(const bot of this.crew.slice(1))if(bot.alive)this.moveBot(bot,dt);
    if(vote&&this.time>=this.meet){
      this.options=[...this.crew.slice(1).filter(b=>b.alive),null];this.cursor=0;this.mode='vote';return;
    }
    if(this.role){
      const target=this.crew.find(b=>b.i&&b.alive&&this.near(me,b,30));
      this.prompt=target?'E • отключить '+target.name:'Подойди к дрону • E';
      if(this.cool>this.time)this.prompt='Импульс через '+Math.ceil(this.cool-this.time)+' с';
      else if(action&&target){
        target.alive=false;this.strikes++;this.cool=this.time+10;
        if(this.strikes>=2)return this.finish(true,'Связь с двумя дронами потеряна');
        const witness=this.crew.find(b=>b.i&&b.alive&&this.near(me,b,78));
        if(witness){this.log.push(witness.name+' заметил твой импульс');this.notes.push([me],[me]);this.meet=0}
        this.say(witness?'Тебя видели! Скоро совет':'Незаметно • остался один дрон');
        this.next=this.time+4;
      }
      if(this.time>=this.next&&this.strikes){
        this.next=Infinity;this.mode='vote';this.cursor=0;this.options=[...this.crew.slice(1).filter(b=>b.alive),null];
      }
      return;
    }
    if(this.time>=this.next)this.incident();
    if(this.alarm&&this.time>=this.deadline){
      this.air-=22;this.alarm=null;this.say('Потеря воздуха • −22 с');
    }
    const station=this.stations.find(r=>!r.done&&this.near(me,r));
    this.prompt='WASD • движение     V • совет';
    if(this.alarm&&this.near(me,this.alarm)){
      this.prompt='E • закрыть пробоину';
      if(action){this.alarm=null;this.say('Герметичность восстановлена')}
    }else if(station){
      this.prompt=this.message.startsWith('Мимо')&&this.time<this.until?'Мимо • нажми E в зелёной зоне':'E • поймай сигнал в зелёной зоне';
      if(action){
        if(Math.abs(this.pulse())<.38){
          station.done=true;this.say(station.name+' • сигнал принят');
          if(this.stations.every(r=>r.done))this.finish(true,'Все узлы на связи');
        }else this.say('Мимо • повтори в зелёной зоне');
      }
    }
  }
  pulse(){return Math.sin(this.time*3.1)}
  draw(c){
    if(this.online)return this.online.draw(c);
    c.save();
    const mint='#63f7ce',ice='#e4faff',dim='#90b7ca',red='#ff817a',ink='#051424';
    const box=(x,y,w,h,color,r=5,stroke)=>{
      c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=color;c.fill();
      if(stroke){c.lineWidth=1;c.strokeStyle=stroke;c.stroke()}
    };
    const text=(s,x,y,size=10,color=ice)=>{
      c.textAlign='center';c.font='bold '+size+'px Arial';c.fillStyle=color;c.fillText(s,x,y,454);
    };
    const drone=(x,y,i,size=1)=>{
      const color=[mint,'#ffa955','#cb96ff','#66bdff','#ff8190','#e4df6a'][i];
      c.save();c.translate(x,y+Math.sin(this.time*5+i)*1.3);c.scale(size,size);
      c.fillStyle=color;c.beginPath();c.moveTo(-14,-6);c.quadraticCurveTo(0,-2,14,-6);
      c.lineTo(9,4);c.lineTo(3,5);c.lineTo(0,11);c.lineTo(-3,5);c.lineTo(-9,4);c.fill();
      box(-6,-8,12,15,color,6);box(-5,-6,10,10,ink,5);box(-2,-4,4,5,ice,2);
      box(-12,-7,3,3,ice);box(9,-7,3,3,ice);c.restore();
    };
    const g=c.createLinearGradient(0,0,100,270);
    g.addColorStop(0,'#12506b');g.addColorStop(1,'#040f21');
    box(0,0,480,270,g,0);
    for(let i=0;i<88;i++)box(i*73%480,270-((i*37+this.time*6)%270),i%3+1,i%3+1,'#9bfbff44');
    for(const r of this.rooms){
      if(r.i<3)box(r.x-19,r.y,38,105,'#153752',0,'#42728b');
      if(r.i%3!==2)box(r.x,r.y-17,158,34,'#153752',0,'#42728b');
    }
    for(const r of this.rooms){
      const color=r===this.alarm?red:r.done?mint:this.stations.includes(r)?'#ffcd72':dim;
      box(r.x-61,r.y-40,122,80,'#12273e',20,color);
      box(r.x-55,r.y-34,110,68,'#21435b',16,'#335975');
      for(let j=-2;j<=2;j++)box(r.x+j*18-1,r.y-19,1,39,'#accaff16');
      // Paired equipment bays leave the centre and lock entrances clear.
      const tone=['#f29a85','#60d8fc','#ebbe61','#7fdeb1','#b3c9df','#c79dff'][r.i];
      for(const side of [-1,1]){
        c.save();c.translate(r.x+side*39,r.y+4);
        box(-10,-19,20,38,'#0c2236',6,'#395374');
        if(r.i===0||r.i===3){
          for(let k=-1;k<=1;k++){
            c.beginPath();c.moveTo(k*4,11);c.quadraticCurveTo(k*9,0,k*5+Math.sin(k+this.time)*2,-13+5*Math.abs(k));
            c.strokeStyle=tone;c.lineWidth=2;c.stroke();
            box(k*5-2,-12+5*Math.abs(k),4,5,tone,2);
          }
          box(-7,9,14,4,'#68809b');
        }else if(r.i===1||r.i===5){
          for(const y of [-8,8]){
            box(-7,y-7,14,14,'#173951',7,tone);
            c.save();c.translate(0,y);c.rotate(side*this.time*2);
            box(-1,-6,2,r.i===5?12:7,tone);if(r.i===5)box(-6,-1,12,2,tone);c.restore();
          }
        }else{
          for(const y of [-10,0,10]){
            box(-7,y-4,14,8,'#30516a',2);
            box(-5,y-2,r.i===2?10:4,4,tone,1);
            if(r.i===4)box(2,y-2,3,4,tone,1);
          }
        }
        c.restore();
      }
      text(r.name.toUpperCase(),r.x,r.y-22,9,color);
      if(this.stations.includes(r)||r===this.alarm){
        box(r.x-13,r.y-13,26,26,ink,13,color);
        text(r===this.alarm?'!':r.done?'✓':'＋',r.x,r.y+5,15,color);
      }
    }
    if(this.mode==='run'){
      for(const b of this.crew)if(!b.alive){text('✕',b.x,b.y,17,red)}else{
        drone(b.x,b.y,b.i);box(b.x-13,b.y+11,26,11,ink);text(b.name,b.x,b.y+20,9,b.i===(this.you??0)?mint:ice)
      }
      box(0,0,480,29,ink,0);
      text(this.role&&this.you===undefined?'СБОИ   '+this.strikes+' / 2':'УЗЛЫ   '+this.stations.filter(r=>r.done).length+' / '+this.stations.length,48,18,11,mint);
      text(this.alarm?'⚠ '+this.alarm.name+' • '+Math.ceil(this.deadline-this.time)+' с':this.role?'ДИВЕРСАНТ':'ИНЖЕНЕР',240,18,12,this.alarm?red:ice);
      text('O₂   '+Math.ceil(this.air)+' с',430,18,11,this.air<25?red:ice);
      box(0,232,480,38,ink,0);
      if(this.prompt?.includes('зелёной зоне')){
        box(147,237,186,7,'#46617a');box(205,237,70,7,mint);
        box(238+this.pulse()*93,234,4,13,'white');
      }else text(this.time<this.until?this.message:'V • совет экипажа'+(this.time<this.meet?' через '+Math.ceil(this.meet-this.time)+' с':''),240,245,10,dim);
      text(this.prompt||'WASD • движение',240,261,12,ice);
    }else{
      box(0,0,480,270,'#031120aa',0);
      box(48,18,384,234,'#071b30f7',18,'#397b91');
      const button=(x,y,w,label,on)=>{
        box(x,y,w,30,on?mint:'#193954',8);text(label,x+w/2,y+19,11,on?ink:ice)
      };
      if(this.mode==='menu'){
        drone(240,55,0,2.4);text('ГЛУБИНА-7',240,111,30);
        text('ПОДВОДНАЯ СТАНЦИЯ     /     '+(this.settings.bots||5)+' БОТОВ',240,130,10,mint);
        button(86,148,150,'Инженер',!this.cursor);button(244,148,150,'Диверсант',this.cursor);
        button(86,188,308,'С друзьями  •  создать комнату  [ V ]',false);
        text('← →   роль       E   начать       WASD   ход       V   совет',240,237,10,dim);
      }else if(this.mode==='vote'){
        text('Совет станции',240,49,21);
        text('Журнал • сравни показания датчиков',240,69,11,mint);
        if(!this.log.length)text('Улик пока нет',240,103,12,dim);
        this.log.slice(-3).forEach((s,i)=>text(s,240,89+i*15,11));
        this.options.forEach((b,i)=>button(78+i%3*110,139+Math.floor(i/3)*36,104,b?.name||'Пропуск',this.cursor===i));
        text('← →   выбор      E   голосовать      При равенстве все остаются',240,230,10,dim);
      }else{
        const end=this.mode==='end';
        drone(240,65,end?this.spy:0,2);
        text(end?this.win?'Победа':'Поражение':'Итоги совета',240,119,24,end&&!this.win?red:mint);
        text(end?this.why:this.verdict,240,145,13);
        text(end?'Диверсант • '+this.crew[this.spy].name:this.result,240,170,11,dim);
        button(147,193,186,end?'E   новая смена':'E   вернуться',true);
      }
    }
    c.restore();
  }
}

