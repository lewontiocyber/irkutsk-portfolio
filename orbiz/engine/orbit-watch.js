'use strict';
// The same deck graph drives movement, corridors, the map and service shafts.
class OrbitWatch extends DeepShift {
  constructor(settings={}){
    super(settings);
    this.orbit=true;this.limit=15;
    this.rooms=['Архив','Радар','Мостик','Ангар','Связь','Каюта','Сад','Турбины','Кузня','Плазма'].map((name,i)=>{
      const [x,y]=[[1,0],[2,0],[3,0],[0,1],[1,1],[2,1],[3,1],[0,2],[1,2],[2,2]][i];
      return {i,name,x:x*200,y:y*145,done:false};
    });
    this.stations=this.rooms;
    this.links=[[0,1],[1,2],[0,4],[2,6],[3,4],[4,5],[5,6],[3,7],[7,8],[8,9],[5,9],[1,5]];
    this.ports=[0,6,9,3];
    this.names=['Вега','Юта','Фокс','Кай','Эхо','Астра','Иней','Рой','Алиса','Нокс','Зенит','Дэн','Ирис','Тим','Скай'];
    this.colors=['#ffd05e','#59eebe','#ed797e','#8fc6ff','#c495fb','#ff9156','#e4fbff','#adf373','#ff93d6','#8193f4','#1bd6e3','#e6ac88','#c6bdff','#83bca4','#f675ab'];
  }
  open(x,y){
    return this.rooms.some(r=>Math.abs(x-r.x)<65&&Math.abs(y-r.y)<44)||
      this.links.some(([i,j])=>{
        const a=this.rooms[i],b=this.rooms[j];
        return x>=a.x-14&&x<=b.x+14&&y>=a.y-14&&y<=b.y+14;
      });
  }
  click(x,y){
    if(this.online||y<174||y>210)return;
    if(x>=60&&x<236)this.connect();
    if(x>=244&&x<=420)this.practice();
  }
  practice(){this.online=new DeepCrew(this,null,true)}
  step(dt,keys){
    this.map=keys.has('KeyM');
    if(this.online)return this.online.step(dt,keys);
    if(keys.has('KeyV'))this.connect();
    else if(keys.has('KeyE')||keys.has('Enter'))this.practice();
  }
  // Three interactions: long press, three distinct pulses, timing a moving contact.
  repair(b,r,dt,alarm,t){
    if(b.node!==r||b.emergency!==alarm){b.progress=0;b.node=r;b.emergency=alarm}
    if(!r)return;
    const type=alarm?0:r.i%3;
    if(type===0)b.progress=b.hold?b.progress+dt:0;
    else if(b.press){
      if(type===1)b.progress+=.68;
      if(type===2)b.progress=Math.abs(Math.sin(t*2.35))<.56?2:0;
    }
    if(b.progress>=2){b.progress=0;return true}
  }
  draw(c){
    if(this.online)return this.online.draw(c);
    this.paint(c,null);
  }
  // Find a reachable task using the same corridors as the ship.
  routeFrom(me,alarm,done){
    let start=this.rooms[0],distance=Infinity;
    for(const r of this.rooms){
      const d=(r.x-me.x)**2+(r.y-me.y)**2;
      if(d<distance){start=r;distance=d}
    }
    const queue=[[start]],seen=new Set([start.i]);
    for(const path of queue){
      const r=path.at(-1);
      if(alarm!=null?r.i===alarm:!done.has(r.i))return path;
      for(const [a,b] of this.links){
        const id=r.i===a?b:r.i===b?a:null;
        if(id===null||seen.has(id))continue;
        seen.add(id);queue.push([...path,this.rooms[id]])
      }
    }
    return []
  }
  paint(c,v){
    c.save();
    const ink='#080e22',white='#effaff',gold='#ffd670',mint='#55f0c2',muted='#a3bfde',red='#ff778d';
    function rect(x,y,w,h,fill,r=3,stroke){
      c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();
      if(stroke){c.lineWidth=1;c.strokeStyle=stroke;c.stroke()}
    }
    function label(str,x,y,size=10,color=white,width=455){
      c.textAlign='center';c.font='bold '+size+'px "Segoe UI", sans-serif';c.fillStyle=color;c.fillText(str,x,y,width);
    }
    function line(x,y,u,w,color,size=1){
      c.beginPath();c.moveTo(x,y);c.lineTo(u,w);c.strokeStyle=color;c.lineWidth=size;c.stroke();
    }
    const t=v?.time??performance.now()/1000;
    const sky=c.createLinearGradient(0,0,410,270);
    sky.addColorStop(0,'#1c2250');sky.addColorStop(.55,'#090f26');sky.addColorStop(1,'#291d49');
    rect(0,0,480,270,sky,0);
    for(let j=0;j<2;j++){
      c.fillStyle=j?white:'#8aa6dd99';
      for(let i=1+j;i<185;i+=2)c.fillRect((i*179+(j+1)*3*t)%480,i*i*73%269,i%5?1:2,1)
    }
    const planet=c.createLinearGradient(0,30,0,210);
    planet.addColorStop(0,'#ffb885');planet.addColorStop(.45,'#bb5a88');planet.addColorStop(1,'#3b2e68');
    rect(328,29,174,174,planet,90);
    c.beginPath();c.ellipse(415,116,132,17,-.31,0,Math.PI);c.strokeStyle='#ffdbabbb';c.lineWidth=5;c.stroke();
    const pilot=(x,y,i,s=1,moving=false)=>{
      if(this.mod)return this.pilot(c,x,y,i,s,moving,t);
      c.save();c.translate(x,y);c.scale(s,s);
      const color=this.colors[i],foot=moving?2*Math.sin(t*17):0;
      rect(-13,10,26,6,'#01061899',5);
      for(const side of [-1,1]){
        rect(side*5-3,6+foot*side,6,8,ink,2);
        rect(side*5-3,9+foot*side,6,3,color);
        rect(side*10-3,-3-foot*side,6,10,color);
      }
      rect(-8,-5,16,15,ink,4);rect(-7,-5,14,12,color);
      rect(-4,1,8,5,'#213151',1);rect(-3,2,3,2,mint,1);
      line(-7,-11,-10,-20,color,1.5);rect(-12,-22,4,4,mint);
      rect(-12,-16,24,17,ink,6);rect(-11,-15,22,15,color,5);rect(-9,-12,18,10,'#14283c',4);
      for(const side of [-1,1])rect(side*4-1.5,-10,3,5,'#a5fff0',2);
      rect(-6,-15,8,1,white);c.restore();
    };
    if(!v){
      const aura=c.createRadialGradient(360,90,12,360,90,123);
      aura.addColorStop(0,'#ffb68365');aura.addColorStop(1,'#ffb68300');rect(235,0,245,230,aura,0);
      pilot(356,109+4*Math.sin(t*1.6),this.mod?0:1,3.8);pilot(423,132+5*Math.cos(t*1.8),4,2.1);
      label('O R B I Z   /   Э К И П А Ж',154,67,10,mint);
      label(this.mod?'AMONG US':'ОРБИТА-17',154,116,40);
      label(this.mod?'Почини корабль. Вычисли диверсанта.':'Один из вас сорвёт запуск. Кто?',154,141,12,muted);
      rect(60,174,176,36,mint,9);rect(244,174,176,36,'#243452',9,'#516486');
      label('С друзьями  ·  V',148,197,13,ink);label('Тренировка  ·  E',332,197,13);
      label('2–15 игроков    /    WASD  ход    ·    M  карта    ·    V  совет',240,237,10,muted);
      c.restore();return;
    }
    this.loadView?.(v);
    const me=v.people.find(b=>b.i===v.you);
    const done=new Set(v.done.filter(a=>a[1]).map(a=>a[0]));
    const route=me.alive&&!v.spy?this.routeFrom(me,v.alarm,done):[];
    const tone=r=>v.alarm===r.i?red:done.has(r.i)?mint:gold;
    const now=performance.now(),f=1-Math.exp(-Math.min(.2,(now-(this.last||0))/60));this.last=now;
    const crew=v.people.map(b=>{
      const a=this.points?.get(b.i)||b;
      return {...b,x:a.x+(b.x-a.x)*f,y:a.y+(b.y-a.y)*f,moving:this.near(a,b,1)===false};
    });
    this.points=new Map(crew.map(b=>[b.i,b]));
    const focus=this.points.get(me.i);
    c.save();c.translate(240-focus.x,133-focus.y);
    for(const [i,j] of this.links){
      const a=this.rooms[i],b=this.rooms[j];
      for(const [size,color] of [[48,'#081225'],[44,'#425877'],[38,'#1d314b'],[2,'#90accc55']])line(a.x,a.y,b.x,b.y,color,size);
    }
    for(const r of this.rooms){
      if(Math.abs(r.x-focus.x)>318||Math.abs(r.y-focus.y)>164)continue;
      c.save();c.translate(r.x,r.y);
      const accent=this.colors[(r.i+2)%15];
      rect(-76,-57,152,114,ink,20,'#577398');rect(-71,-52,142,104,'#263a58',16,'#3d5779');
      for(let x=-54;x<=54;x+=18)line(x,-41,x,42,'#304968');
      for(let y=-36;y<=36;y+=18)line(-64,y,64,y,'#304968');
      for(const pair of this.links)if(pair.includes(r.i)){
        const dest=this.rooms[pair[0]===r.i?pair[1]:pair[0]];
        const dx=Math.sign(dest.x-r.x),dy=Math.sign(dest.y-r.y);
        rect(dx*70-(dx?8:19),dy*51-(dy?8:19),dx?16:38,dy?16:38,'#1d314b',0);
      }
      rect(-39,-49,78,15,ink,4);label(r.name.toUpperCase(),0,-38,9,accent);
      for(const side of [-1,1]){
        const x=side*49;
        rect(x-12,16,24,25,'#101e35',5,'#516388');
        if(r.i%3===0){
          for(let k=-1;k<=1;k++){rect(x+k*6-2,20,4,17,'#294161');rect(x+k*6-2,24+k*2,4,11-k*2,accent)}
        }else if(r.i%3===1){
          rect(x-9,19,18,18,'#17324e',10,accent);line(x,28,x+8*Math.cos(t),28+8*Math.sin(t),accent,2);
        }else for(let k=0;k<3;k++)rect(x-8,20+k*6,16,4,k===1?accent:'#506989');
        rect(x-12,-39,24,12,ink,4);rect(x-9,-36,18,5,accent,2);
      }
      if(this.ports.includes(r.i)){
        rect(-15,30,30,13,ink,3,v.spy?'#b389ff':'#556581');
        for(let i=-10;i<=10;i+=5)line(i,33,i,40,'#8e91bf',2);
      }
      const col=tone(r);
      rect(-19,-19,38,38,ink,20,col);rect(-13,-13,26,26,'#1b2b47',15,col);
      if(this.mod&&v.alarm!==r.i)this.equipment(c,r,done.has(r.i));
      else label(v.alarm===r.i?'!':done.has(r.i)?'✓':['Ⅱ','×3','◎'][r.i%3],0,5,14,col);
      c.restore();
    }
    for(const b of crew){
      if(b.reported||me.alive&&!this.near(me,b,165))continue;
      if(!b.alive&&this.mod){this.drawPart(c,this.images.Report[0],b.x-12,b.y-10,24,21);continue}
      if(!b.alive){rect(b.x-11,b.y-5,22,10,this.colors[b.i]);label('×',b.x,b.y+4,15,ink);continue}
      pilot(b.x,b.y,b.i,1,b.moving);
      const w=this.mod?74:36;rect(b.x-w/2,b.y-36,w,13,ink,5);label(b.name,b.x,b.y-26,9,this.mod?white:this.colors[b.i],w-2);
    }
    c.restore();
    if(!this.map&&route.length&&(v.training||v.alarm!=null)){
      const target=route[0],next=route[1];
      const waypoint=next&&((target.x===next.x&&Math.abs(me.x-target.x)<13)||(target.y===next.y&&Math.abs(me.y-target.y)<13))?next:target;
      if(!this.near(waypoint,me,28)){
        c.save();c.translate(240,133);c.rotate(Math.atan2(waypoint.y-me.y,waypoint.x-me.x));c.translate(32+Math.sin(t*5)*2,0);
        c.beginPath();c.moveTo(0,-6);c.lineTo(9,0);c.lineTo(0,6);c.lineTo(3,0);c.closePath();
        c.fillStyle=v.alarm!=null?red:gold;c.fill();c.restore()
      }
    }
    if(this.map||!me.alive){
      rect(45,33,390,193,'#081326f5',12,'#657aa0');
      const xy=r=>[90+r.x*.5,58+r.y*.49];
      for(const [a,b] of this.links)line(...xy(this.rooms[a]),...xy(this.rooms[b]),'#536886',5);
      for(const r of this.rooms){
        const [x,y]=xy(r);rect(x-32,y-12,64,24,'#1c304f',6,tone(r));label(r.name,x,y+4,10,tone(r));
      }
      for(let i=1;i<route.length;i++)line(...xy(route[i-1]),...xy(route[i]),v.alarm!=null?red:gold,2);
      for(const b of me.alive?[me]:crew.filter(b=>b.alive)){
        const [x,y]=xy(b);rect(x-4,y+9,8,8,this.colors[b.i],5,white);
      }
    }
    rect(0,0,480,28,ink,0);rect(0,231,480,39,ink,0);
    for(let i=0;i<10;i++)rect(157+i*15,23,13,2,i<done.size?mint:'#33415e',1);
    label(v.spy?'ДИВЕРСАНТ':'ЭКИПАЖ',54,18,11,v.spy?red:mint);
    label(v.alarm!=null?'Авария • '+this.rooms[v.alarm].name+'  '+Math.ceil(v.deadline-t)+' с':(this.mod?'AMONG US':'ОРБИТА-17')+'    /    '+done.size+' из 10',232,18,11,v.alarm!=null?red:white);
    label(Math.ceil(v.air)+' с    M • карта',424,18,10,muted);
    const node=this.rooms.find(r=>this.near(me,r,27));
    let hint='WASD • движение     M • план корабля',info=v.result||('Ты — '+me.name+'    /    '+(v.training?'Тренировка':v.duo?'Дуэль':v.call<0?'V • сообщить о находке':'V • совет'+(v.call?' через '+v.call+' с':'')));
    if(!me.alive)hint='Наблюдение за экипажем';
    else if(v.spy){
      hint=v.cool>0?'Перезарядка • '+v.cool+' с':'E • авария у узла'+(v.duo?'':'     Пробел • отключить рядом');
      if(!node||!this.ports.includes(node.i))info='Q • шахты в Архиве, Саду, Плазме и Ангаре';
      if(node&&this.ports.includes(node.i))info=v.tunnel>0?'Шахта через '+v.tunnel+' с':'Q • шахта → '+this.rooms[this.destination(node)].name;
    }else if(node&&(node.i===v.alarm||!done.has(node.i))){
      const kind=node.i===v.alarm?0:node.i%3;
      hint=kind===0?'Удерживай E • заряд '+Math.floor(v.progress*50)+' %':kind===1?'Нажми E три раза • '+Math.round(v.progress/.68)+' / 3':'Нажми E в зелёной зоне';
      if(kind===2){
        info='';rect(145,239,190,6,'#344863');rect(193,239,94,6,mint);rect(238+Math.sin(t*2.35)*95,236,4,12,white);
      }
    }
    if(this.mod&&!v.training&&!v.duo&&me.alive){
      if(crew.some(b=>!b.alive&&!b.reported&&this.near(me,b,32)))info='V • сообщить о находке';
      else if(node?.i===5&&v.call===0)info='V • экстренный совет';
      else if(v.call===0&&!v.spy)info='Экстренный совет • V в столовой';
    }
    if(v.training&&route.length&&!this.near(route.at(-1),me,27))info='По стрелке • '+route.at(-1).name;
    label(info,240,246,10,muted);label(hint,240,262,11);
    c.restore();
  }
  destination(r){return this.ports[(this.ports.indexOf(r.i)+1)%this.ports.length]}
}
