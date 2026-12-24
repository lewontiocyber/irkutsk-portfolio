'use strict';
// Each guest supplies a fresh reply channel. Only the host simulates the match.
class DeepLink {
  constructor(config,onData,onReady,fail){
    this.onData=onData;this.fail=fail;this.channels=new Map();this.ref=0;
    this.ws=new WebSocket(config.supabaseUrl.replace(/^https:/,'wss:')+'/realtime/v1/websocket?apikey='+encodeURIComponent(config.supabaseAnonKey)+'&vsn=1.0.0');
    this.ws.onopen=onReady;
    this.ws.onmessage=e=>{
      let p;try{p=JSON.parse(e.data)}catch{return}
      const ch=this.channels.get(p.topic);
      if(!ch)return;
      if(p.event==='phx_reply'&&p.ref===ch.ref){
        if(p.payload.status!=='ok')return fail();
        ch.live=true;ch.ready();
      }else if(p.event==='broadcast'&&p.payload?.event==='game'&&ch.live){
        const msg=p.payload.payload;
        if(msg&&typeof msg==='object')this.onData(ch.id,msg);
      }else if(['phx_error','phx_close'].includes(p.event))fail();
    };
    this.ws.onclose=fail;
    this.beat=setInterval(()=>this.write('phoenix','heartbeat',{}),18000);
  }
  write(topic,event,payload){
    if(this.ws.readyState!==1)return;
    const ref=String(++this.ref);
    this.ws.send(JSON.stringify({topic,event,payload,ref}));return ref;
  }
  join(id,ready){
    const topic='realtime:deep7-'+id;
    const ref=this.write(topic,'phx_join',{config:{broadcast:{self:false,ack:false},presence:{key:''},postgres_changes:[]}});
    this.channels.set(topic,{id,ref,ready});
  }
  leave(id){
    const topic='realtime:deep7-'+id;
    this.channels.delete(topic);this.write(topic,'phx_leave',{});
  }
  send(id,payload){
    const topic='realtime:deep7-'+id;
    if(this.channels.get(topic)?.live)this.write(topic,'broadcast',{event:'game',payload});
  }
  close(){
    clearInterval(this.beat);this.ws.onclose=this.ws.onmessage=this.ws.onopen=null;this.ws.close();
  }
}
class DeepCrew {
  constructor(game,room,training=false){
    this.training=training;this.limit=game.limit||6;
    this.game=game;this.host=!room;this.room=room||crypto.randomUUID();
    this.id=crypto.randomUUID();this.people=[];this.phase='lobby';this.last=Date.now();
    this.clock=0;this.next=0;this.log=[];this.round=0;this.seq=0;
    this.panel=document.createElement('div');
    this.panel.className='deep-panel';document.getElementById('gameFrame').append(this.panel);
    if(training){
      this.add(this.id);this.start();return;
    }
    this.show('Подключение…');
    orbizLoadConfig().then(cfg=>{
      if(this.closed)return;
      this.link=new DeepLink(cfg,(id,m)=>this.receive(id,m),()=>{
        this.link.join(this.room,()=>{
          if(this.host){
            this.add(this.id);this.sync();
          }else this.link.join(this.id,()=>this.hello());
        });
      },()=>this.fail());
      if(this.host){
        let t=performance.now();
        this.loop=setInterval(()=>{
          const now=performance.now();
          let delta=Math.min(1,(now-t)/1000);t=now;
          while(delta>0){this.simulate(Math.min(delta,.025));delta-=.025}
        },25);
      }
      this.timer=setInterval(()=>this.poll(),1000);
    }).catch(()=>this.fail());
  }
  hello(){this.link.send(this.room,{join:this.id})}
  poll(){
    if(!this.host){
      if(!this.view)this.hello();
      else this.link.send(this.id,{ping:true});
      if(Date.now()-this.last>16000)this.fail('Нет ответа от ведущего. Проверь ссылку.');
    }else{
      for(const b of this.people.slice(1))if(Date.now()-b.last>15000)this.drop(b);
      if(this.phase!=='run')this.sync();
    }
  }
  close(){
    if(this.closed){this.panel.remove();return}
    this.closed=true;clearInterval(this.timer);clearInterval(this.loop);
    if(this.link){
      if(!this.host)this.link.send(this.id,{bye:true});
      else for(const b of this.people.slice(1))this.link.send(b.id,{closed:true});
      this.link.close();
    }
    this.panel.remove();
  }
  exit(){
    this.close();this.panel.remove();this.game.online=null;this.game.mode='menu';
    if(location.hash.startsWith('#join-'))window.history.replaceState(null,'',location.pathname+location.search);
    document.getElementById('stage').focus();
  }
  fail(s='Соединение прервано'){
    if(this.closed)return;
    this.close();document.getElementById('gameFrame').append(this.panel);this.panel.hidden=false;this.show(s);
  }
  add(id){
    const i=Array.from({length:this.limit},(_,i)=>i).find(i=>!this.people.some(b=>b.i===i));
    const skin=this.game.palette?.findIndex((_,n)=>!this.people.some(b=>b.skin===n));
    this.people.push({id,i,skin,name:this.game.palette?.[skin]||this.game.names?.[i]||['Лис','Рэй','Ива','Кит','Ян','Соль'][i],last:Date.now(),alive:true});
  }
  drop(b){
    this.link.leave(b.id);this.people=this.people.filter(x=>x!==b);
    if(['run','vote'].includes(this.phase))this.finish('Игрок вышел • соберите команду снова');
    this.sync();
  }
  receive(id,m){
    if(!this.host){
      if(id!==this.id)return;
      if(m.closed)return this.fail('Ведущий закрыл комнату');
      if(m.full)return this.fail('Комната заполнена или раунд уже идёт');
      if(!Array.isArray(m.people)||!m.people.some(b=>b.i===m.you))return;
      this.last=Date.now();this.apply(m);return;
    }
    if(id===this.room){
      if(typeof m.join!=='string'||!/^[a-f0-9-]{36}$/.test(m.join)||m.join===id||m.join===this.id)return;
      if(this.people.some(b=>b.id===m.join))return this.sync();
      if(this.link.channels.has('realtime:deep7-'+m.join)||this.link.channels.size>=this.limit+2)return;
      this.link.join(m.join,()=>{
        if(this.people.length>=this.limit||this.phase!=='lobby'){
          this.link.send(m.join,{full:true});this.link.leave(m.join);return;
        }
        this.add(m.join);this.sync();
      });return;
    }
    const b=this.people.find(b=>b.id===id);
    if(!b)return;
    b.last=Date.now();
    if(m.bye)return this.drop(b);
    if(m.round===this.round)this.command(b,m);
  }
  start(){
    if(!this.host||this.phase!=='lobby'||(!this.training&&this.people.length<2))return;
    this.round++;this.phase='run';this.clock=0;this.notice=0;this.next=0;this.meet=12;this.cool=this.people.length===3?24:10;
    this.duo=this.people.length===2;this.spy=this.training?-1:this.people[Math.floor(Math.random()*this.people.length)].i;
    this.air=this.game.settings.seconds||100;this.log=[];this.alarm=null;this.result='';
    for(const r of this.game.rooms)r.done=false;
    this.people.forEach((b,i)=>{
      const r=this.game.mod?this.game.spawn(i,this.people.length):this.game.rooms[this.game.orbit?([4,1,0,5,3,2,6,7,8,9][i%10]):[4,1,0,5,3,2][i]];
      Object.assign(b,{alive:true,hold:false,input:0,attack:0,tunnel:0,panel:null,press:false,x:r.x+(!this.game.mod&&i>=10?33:0),y:r.y,dx:0,dy:0,vote:null,progress:0,calls:1,reported:false});
    });
    this.sync();
  }
  finish(s){this.phase='end';this.result=s}
  end(spy,reason){
    this.finish((spy?'Диверсант победил':'Команда победила')+' • '+reason);
  }
  command(b,m){
    if(this.phase==='lobby'&&this.game.mod&&Number.isInteger(m.skin)&&this.game.palette[m.skin]&&!this.people.some(p=>p.skin===m.skin)){
      b.skin=m.skin;b.name=this.game.palette[m.skin];this.sync();return;
    }
    if(!b.alive)return;
    if(this.phase==='vote'){
      if(typeof m.chat==='string'&&(!b.sent||Date.now()-b.sent>600)){
        b.sent=Date.now();this.log.push(b.name+' — '+m.chat.slice(0,90));this.log=this.log.slice(-12);
      }
      if(b.vote===null&&(m.vote===-1||this.people.some(x=>x.alive&&x.i===m.vote)))b.vote=m.vote;
      if(this.people.every(x=>!x.alive||x.vote!==null))this.resolve();
      this.sync();return;
    }
    if(this.phase!=='run')return;
    if([-1,0,1].includes(m.dx)&&[-1,0,1].includes(m.dy)){
      b.dx=m.dx;b.dy=m.dy;b.input=this.clock;if(m.hold&&!b.hold)b.press=true;b.hold=!!m.hold;
    }
    if(this.game.mod)this.game.action(this,b,m);
    const near=x=>this.game.near(b,x,32);
    if(m.tunnel&&this.game.orbit&&b.i===this.spy&&b.tunnel<=this.clock){
      const entry=this.game.rooms.find(r=>this.game.ports.includes(r.i)&&this.game.near(b,r,this.game.mod?36:27));
      if(entry){
        const exit=this.game.rooms[this.game.destination(entry)];
        b.x=exit.x;b.y=exit.y;b.tunnel=this.clock+8;this.next=0;
      }
    }else if(m.call&&!this.duo&&!this.training){
      const body=this.people.find(x=>!x.alive&&!x.reported&&near(x));
      if(body||b.calls&&this.clock>=this.meet&&(!this.game.mod||!this.alarm&&this.game.near(b,this.game.rooms[5],35))){
        if(!body)b.calls--;
        this.phase='vote';this.until=this.clock+40;this.next=0;
        this.log=[b.name+(body?' сообщил о находке • '+body.name:' созывает совет')];
        for(const x of this.people){x.vote=null;x.panel=null;x.dx=x.dy=0;x.hold=false;x.progress=0;if(!x.alive)x.reported=true}
      }
    }else if(b.i===this.spy&&this.cool<=this.clock){
      const victim=this.people.find(x=>x!==b&&x.alive&&near(x));
      if(m.cut&&!this.duo&&victim){
        victim.alive=false;victim.panel=null;if(this.game.mod)b.attack=this.clock+.85;this.cool=this.clock+(this.game.orbit?Math.max(6,23-this.people.length*1.3):22);
        if(this.people.filter(x=>x.alive).length<=2)this.end(true,this.game.mod?'захват корабля':'захват станции');
        this.sync();
      }else if(m.jam&&!this.alarm){
        const room=this.game.rooms.find(r=>this.game.near(b,r,this.game.mod?35:32));
        if(room){
          this.alarm=room;this.deadline=this.clock+(this.game.mod?30:18);
          if(this.game.mod){for(const x of this.people)x.panel=null}
          this.cool=this.clock+15;
          if((this.game.orbit||this.duo)&&room.done)room.done=false;
        }
      }
    }
  }
  resolve(){
    const votes=new Map();
    for(const b of this.people)if(b.alive)votes.set(b.vote??-1,(votes.get(b.vote??-1)||0)+1);
    const sorted=[...votes].sort((a,b)=>b[1]-a[1]);
    const out=this.people.find(x=>x.i===sorted[0][0]&&sorted[0][1]!==sorted[1]?.[1]);
    this.phase='run';this.meet=this.clock+15;this.cool=Math.max(this.cool,this.clock+10);
    this.result=out?'Отключён • '+out.name:'Совет • никто не отключён';this.notice=this.clock+5;
    if(out){
      out.alive=false;out.reported=true;
      if(out.i===this.spy)this.end(false,'диверсант раскрыт');
      else if(this.people.filter(x=>x.alive).length<=2)this.end(true,this.game.mod?'захват корабля':'захват станции');
    }
  }
  simulate(dt){
    if(!['run','vote'].includes(this.phase))return;
    this.clock+=dt;
    if(this.phase==='vote'){
      if(this.clock>=this.until)this.resolve();
    }else{
      if(!this.game.mod||!this.training)this.air-=dt;
      for(const b of this.people){
        if(!b.alive)continue;
        if(!this.training&&this.clock-b.input>.85){b.dx=b.dy=0;b.hold=false}
        const d=(this.game.settings.speed||94)*dt/Math.max(1,Math.hypot(b.dx,b.dy));
        if(this.game.open(b.x+d*b.dx,b.y))b.x+=d*b.dx;
        if(this.game.open(b.x,b.y+d*b.dy))b.y+=d*b.dy;
        if(this.game.mod)continue;
        const r=this.game.rooms.find(r=>this.game.near(r,b,27));
        if(this.game.orbit){
          if(b.i!==this.spy&&this.game.repair(b,r&&(!r.done||r===this.alarm)?r:null,dt,!!r&&r===this.alarm,this.clock)){
            if(r===this.alarm)this.alarm=null;else r.done=true;
          }
          b.press=false;
        }else if(b.i!==this.spy&&b.hold&&r&&(r===this.alarm||this.game.stations.includes(r)&&!r.done)){
          if(b.node!==r)b.progress=0;
          b.node=r;b.progress+=dt;
          if(b.progress>=2){if(this.alarm===r)this.alarm=null;else r.done=true;b.progress=0}
        }else b.progress=0;
      }
      if(this.alarm&&this.clock>=this.deadline){
        if(this.game.mod){this.end(true,'авария на борту');this.sync();return}
        this.air-=30;this.alarm=null;this.notice=this.clock+4;this.result='Утечка • потеряно 30 с';
      }
      if(this.air<=0&&this.training)this.finish('Время вышло • попробуй ещё');
      else if(this.air<=0)this.end(true,this.game.mod?'запуск сорван':'закончился воздух');
      else if(!this.game.mod&&this.game.stations.every(r=>r.done))this.end(false,'связь восстановлена');
    }
    if(this.clock>=this.next||this.phase==='end'){
      this.next=this.clock+(this.phase==='vote' ? .5 : Math.max(.1,(this.people.length-1)*.042));this.sync();
    }
  }
  sync(){
    if(!this.people.length)return;
    const state={training:this.training,round:this.round,phase:this.phase,duo:this.duo,time:this.clock,air:this.air,
      left:Math.ceil(this.until-this.clock),log:this.log,alarm:this.alarm?.i,deadline:this.deadline,
      done:this.game.stations.map(r=>[r.i,r.done]),result:this.phase==='end'||this.clock<this.notice?this.result:'',
      reveal:this.phase==='end'?this.people.find(b=>b.i===this.spy)?.name:null,
      people:this.people.map(({i,name,x,y,alive,reported,skin,attack})=>({i,name,x,y,alive,reported,skin,attack}))};
    for(const b of this.people){
      const msg={...state,panel:b.panel,tunnel:Math.ceil(b.tunnel-this.clock),you:b.i,spy:b.i===this.spy,cool:b.i===this.spy?Math.ceil(this.cool-this.clock):0,
        voted:b.vote!==null,progress:b.progress,call:b.calls?Math.max(0,Math.ceil(this.meet-this.clock)):-1};
      if(b.id===this.id)this.apply(msg);else this.link.send(b.id,msg);
    }
  }
  send(m){
    m.round=this.view.round;
    if(this.host)this.command(this.people[0],m);
    else this.link.send(this.id,m);
  }
  apply(v){
    const changed=this.view?.phase!==v.phase;
    this.view=v;
    if(changed){
      this.lastInput='';this.panel.hidden=v.phase==='run';
      if(v.phase==='run')document.getElementById('stage').focus();
      else this.show();
    }
    if(v.phase==='run')return;
    if(v.phase==='lobby'){
      this.info.textContent='Ты — '+v.people.find(b=>b.i===v.you).name+'   /   '+v.people.length+' из '+this.limit;
      this.list.textContent=v.people.map(b=>b.name).join('   ·   ');
      this.game.updateLobby?.(v);
      if(this.host)this.go.disabled=v.people.length<2;
    }
    if(v.phase==='vote'){
      this.info.textContent='Совет • '+v.left+' с   /   '+(v.voted?'Голос принят':'Выбери подозреваемого');
      const msg=v.log.join('\n');
      if(this.list.textContent!==msg){this.list.textContent=msg;this.list.scrollTop=this.list.scrollHeight}
      if(v.voted)this.choices.hidden=true;
    }
  }
  show(error){
    const p=this.panel,v=this.view;p.replaceChildren();p.hidden=false;
    const add=(tag,txt,parent=p)=>{
      const el=document.createElement(tag);el.textContent=txt;parent.append(el);return el;
    };
    const btn=(label,fn,parent)=>{const b=add('button',label,parent);b.type='button';b.onclick=fn;return b};
    this.info=add('strong',error||(this.game.orbit?'Орбита-17 • онлайн':'Глубина-7 • онлайн'));
    this.list=add('div','');this.list.className='deep-log';
    if(!error&&v.phase==='lobby'){
      this.game.lobby?.(p,m=>this.send(m));
      add('small',this.game.orbit?'Вдвоём — дуэль. 3–15 — совет, скрытые роли и аварии. M — карта.':'2 игрока — дуэль за узлы. 3–6 — скрытые роли, совет и голосование.');
      if(this.host){
        const url=new URL('./',location.href);url.search=this.game.mod?'?library=example-crew&play=1':this.game.orbit?'?library=example-orbit17&play=1':'?library=example-deep&play=1';url.hash='join-'+this.room;
        const field=add('input','');field.value=url.href;field.readOnly=true;field.setAttribute('aria-label','Приглашение');field.onclick=()=>field.select();
        const copy=btn('Скопировать приглашение',async()=>{
          try{await navigator.clipboard.writeText(field.value);copy.textContent='Ссылка скопирована'}
          catch{field.select();copy.textContent='Нажми Ctrl+C'}
        });
        this.go=btn('Начать раунд',()=>this.start());
      }else add('small','Ждём старта от ведущего');
    }else if(!error&&v.phase==='vote'){
      this.choices=add('div','');
      if(v.people.find(b=>b.i===v.you).alive){
        const form=add('form',''),input=add('input','',form);
        input.placeholder='Сообщение команде';input.maxLength=90;
        add('button','Отправить',form).type='submit';
        form.onsubmit=e=>{e.preventDefault();if(input.value.trim())this.send({chat:input.value.trim()});input.value=''};
        for(const b of v.people.filter(b=>b.alive&&b.i!==v.you))btn(b.name,()=>this.send({vote:b.i}),this.choices);
        btn('Пропуск',()=>this.send({vote:-1}),this.choices);
      }else add('small','Ты наблюдаешь за советом');
    }else if(!error&&v.phase==='end'){
      this.info.textContent=v.result;
      if(v.reveal)this.list.textContent='Диверсант • '+v.reveal;
      if(this.training)btn('Ещё раз',()=>{this.phase='lobby';this.start()});
      else if(this.host)btn('Вернуться в лобби',()=>{this.phase='lobby';this.sync()});
      else add('small','Ждём возвращения ведущего в лобби');
    }
    btn('Выйти из комнаты',()=>this.exit()).className='deep-leave';
  }
  step(dt,keys){
    if(this.closed)return;
    if(this.training)this.simulate(dt);
    const v=this.view;
    if(v?.phase==='run'){
      const down=(k,a)=>Number(keys.has(k)||keys.has(a));
      const m={tunnel:keys.has('KeyQ'),dx:down('KeyD','ArrowRight')-down('KeyA','ArrowLeft'),dy:down('KeyS','ArrowDown')-down('KeyW','ArrowUp'),
        hold:keys.has('KeyE'),call:keys.has('KeyV'),cut:keys.has(' '),jam:keys.has('KeyE')};
      const str=JSON.stringify(m);
      if(this.lastInput!==str||performance.now()-this.sentAt>350){
        const old=this.lastInput?JSON.parse(this.lastInput):{};
        this.lastInput=str;this.sentAt=performance.now();
        for(const k of ['call','jam','cut','tunnel'])if(old[k])m[k]=false;
        this.send(m);
      }
    }

  }
  draw(c){
    const v=this.view;
    if(!v||v.phase!=='run'){c.fillStyle='#06192f';c.fillRect(0,0,480,270);return}
    if(this.game.orbit)return this.game.paint(c,v);
    const g=this.game,me=v.people.find(b=>b.i===v.you);
    const proxy=Object.create(g);
    proxy.you=v.you;proxy.online=null;proxy.mode='run';proxy.role=v.spy;proxy.time=v.time;proxy.air=v.air;
    proxy.rooms=g.rooms.map(r=>({...r,done:!!v.done.find(([i])=>i===r.i)?.[1]}));
    proxy.stations=v.done.map(([i])=>proxy.rooms[i]);
    proxy.alarm=proxy.rooms[v.alarm];proxy.deadline=v.deadline;
    proxy.crew=v.people.filter(b=>(b.alive||!b.reported)&&(!me.alive||this.game.near(me,b,110))).map(b=>{
      const prev=this.positions?.get(b.i)||b;
      const f=1-Math.exp(-Math.min(.2,(performance.now()-(this.drawAt||0))/48));
      return {...b,x:prev.x+(b.x-prev.x)*f,y:prev.y+(b.y-prev.y)*f,name:b.i===v.you?'Вы':b.name};
    });
    this.drawAt=performance.now();this.positions=new Map(proxy.crew.map(b=>[b.i,b]));
    proxy.until=Infinity;
    proxy.message=v.result||(v.time<6?(v.spy?'Сорви ремонт до конца смены':'Восстанови все узлы до конца смены'):'')||('Ты — '+me.name+'    •    '+(v.duo?'Дуэль за станцию':v.call<0?'V у отключённого дрона':'V • совет'+(v.call?' через '+v.call+' с':'')));
    proxy.prompt=!me.alive?'Режим наблюдения':v.spy?v.cool>0?'Перезарядка • '+v.cool+' с':v.duo?'E у узла • устроить утечку':'E • утечка у узла     Пробел • отключить рядом':
      v.progress?'Ремонт • '+Math.floor(v.progress*50)+' %':'WASD • ход     Удерживай E у узла или утечки';
    const node=proxy.rooms.find(r=>g.near(r,me,27));
    const body=proxy.crew.find(b=>!b.alive&&g.near(b,me,32));
    if(me.alive&&body&&!v.duo)proxy.message='V • сообщить об отключении • '+body.name;
    if(me.alive&&!v.spy&&node&&!v.progress){
      if(node===proxy.alarm)proxy.prompt='Удерживай E • закрыть пробоину';
      else if(!node.done&&proxy.stations.includes(node)){
        proxy.prompt='Удерживай E • '+['запустить фильтр','настроить сонар','подключить док','включить аэрацию','открыть клапан','запустить реактор'][node.i];
      }
    }
    if(me.alive&&v.spy&&!v.duo&&v.cool<=0){
      const victim=proxy.crew.find(b=>b.i!==me.i&&b.alive&&g.near(b,me,32));
      if(victim)proxy.prompt='Пробел • отключить дрона '+victim.name;
    }
    proxy.draw(c);
  }
}
