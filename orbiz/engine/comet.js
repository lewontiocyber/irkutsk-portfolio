'use strict';
// Deck coordinates are shared by the collision mesh, navigation display and main view.
class CometDeck extends CrewShift {
  constructor(settings){
    super(settings);
    this.rooms=[
      ['Обсерватория',0,-180],['Биокупол',240,-180],['Антенна',240,20],
      ['Двигатели',-250,20],['Карты',-250,-180],['Столовая',0,20],
      ['Батареи',-155,205],['Причал',155,205]
    ].map(([name,x,y],i)=>({name,x,y,i,w:i===5?105:i===3?87:76,h:i===5?77:61}));
    this.stations=this.rooms.filter(r=>r.i!==5);
    this.ports=[4,6,2,0];
    this.links=[[4,0],[0,1],[1,2],[4,3],[3,5],[5,2],[5,0],[3,6],[6,7],[7,2],[5,6],[5,7]];
    this.jobs=['Калибровка','Сортировка семян','Расшифровка','Охлаждение','Навигация','Запуск','Питание','Грузовой замок'];
    this.codes=['Поверни стрелки вверх','Выбери числа по возрастанию','Повтори последовательность','Оставь только синие ячейки','Нажми все звёзды','Подтверди запуск','Набери ровно 13 единиц','Подбери три пары'];
  }
  open(x,y){
    return this.rooms.some(r=>Math.abs(x-r.x)<r.w-10&&Math.abs(y-r.y)<r.h-10)||
      this.links.some(([i,j])=>{
        const a=this.rooms[i],b=this.rooms[j],u=b.x-a.x,v=b.y-a.y;
        const s=((x-a.x)*u+(y-a.y)*v)/(u*u+v*v);
        return s>=0&&s<=1&&Math.hypot(x-a.x-s*u,y-a.y-s*v)<19;
      });
  }
  spawn(i,n){
    const a=2*Math.PI*i/n;
    return {x:Math.round(52*Math.cos(a)),y:20+Math.round(39*Math.sin(a))};
  }
  // The host creates and checks every panel. Clients only submit button indices.
  puzzle(r,alarm){
    const rand=n=>Math.floor(Math.random()*n);
    const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=rand(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
    const kind=alarm?8:r.i;
    const values=[
      [1,2,3,1,3,2], [1,2,3,4,5,6], [1,2,3,4,5,6], [1,0,1,1,0,0],
      ['★','○','★','○','★','○'], ['ПУСК'], [1,2,3,4,5,6], ['A','B','C','A','B','C'],[1,2,3,4,5,6]
    ][kind];
    const a=kind===3?[1,0,1,1,0,1]:shuffle(values);
    return {id:crypto.randomUUID(),room:r.i,kind,a,seq:Array.from({length:5},()=>1+rand(6)),used:[],sum:0};
  }
  press(q,k){
    if(!Number.isInteger(k)||k<0||k>=q.a.length||q.used.includes(k))return false;
    const a=q.a,u=q.used;
    switch(q.kind){
      case 0:a[k]=(a[k]+1)%4;return a.every(x=>!x);
      case 1:case 8:
        if(a[k]===(q.kind===8?6-u.length:u.length+1))u.push(k);else u.length=0;
        return u.length===6;
      case 2:
        q.sum=a[k]===q.seq[q.sum]?q.sum+1:0;return q.sum===5;
      case 3:
        for(const i of [k,(k+3)%6])a[i]^=1;
        return a.every(x=>!x);
      case 4:
        if(a[k]==='★')u.push(k);else u.length=0;
        return u.length===3;
      case 5:return true;
      case 6:
        q.sum+=a[k];u.push(k);
        if(q.sum>13||q.sum!==13&&!a.some((x,i)=>!u.includes(i)&&q.sum+x<=13)){u.length=0;q.sum=0}
        return q.sum===13;
      case 7:
        if(q.first==null){q.first=k;q.missed=null}
        else if(k!==q.first){
          if(a[k]===a[q.first])u.push(k,q.first);
          else q.missed=[q.first,k];
          q.first=null;
        }
        return u.length===6;
    }
  }
  action(host,b,m){
    const r=this.rooms.find(r=>this.near(r,b,35));
    if(m.dismiss||!r||m.call||m.dx||m.dy)b.panel=null;
    if(!r||b.i===host.spy)return;
    const alarm=r===host.alarm;
    const ready=this.stations.every(x=>x.done)&&!host.alarm;
    if(m.jam&&!m.dx&&!m.dy&&!b.panel&&(alarm||(!r.done&&(r.i!==5||ready)))){
      b.panel=this.puzzle(r,alarm);b.dx=b.dy=0;host.next=0;
    }
    const q=b.panel;
    if(!q||q.room!==r.i||q.id!==m.panel)return;
    if(alarm!==(q.kind===8)||r.i===5&&!alarm&&!ready){b.panel=null;return}
    if(this.press(q,m.key)){
      if(alarm)host.alarm=null;
      else if(r.i===5)host.end(false,'корабль вышел на орбиту');
      else r.done=true;
      for(const player of host.people)if(player.panel?.room===r.i)player.panel=null;
      host.result=alarm?'Авария устранена':r.name+' • готово';host.notice=host.clock+3;
    }
    host.next=0;
  }
  click(x,y){
    if(!this.online)return super.click(x,y);
    const v=this.online.view,q=v?.panel;
    if(!q||v.phase!=='run')return;
    if(x>=363&&x<=401&&y>=35&&y<=71)return this.online.send({dismiss:true});
    for(let i=0;i<q.a.length;i++){
      const dx=x-(116+i%3*86),dy=y-(112+Math.floor(i/3)*53);
      if(dx>=0&&dx<=76&&dy>=0&&dy<=43)this.online.send({panel:q.id,key:i});
    }
  }
  paint(c,v){
    if(!v)return super.paint(c,v);
    this.loadView(v);
    const me=v.people.find(b=>b.i===v.you),gold='#ffcf66',mint='#62edcc',ice='#f3f8ff',red='#ff6478',ink='#0b1124';
    const done=new Set(v.done.filter(x=>x[1]).map(x=>x[0]));
    const ready=done.size===7&&v.alarm==null;
    const route=me.alive&&!v.spy?this.routeFrom(me,ready?5:v.alarm,new Set([...done,5])):[];
    const tone=r=>v.alarm===r.i?red:r.i===5?(ready?mint:'#c8afef'):done.has(r.i)?mint:gold;
    const rect=(x,y,w,h,col,r=4,edge)=>{
      c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=col;c.fill();
      if(edge){c.lineWidth=1;c.strokeStyle=edge;c.stroke()}
    };
    const line=(x,y,u,w,col,size=1)=>{c.beginPath();c.moveTo(x,y);c.lineTo(u,w);c.strokeStyle=col;c.lineWidth=size;c.stroke()};
    const text=(s,x,y,n=10,col=ice,w=455)=>{
      c.textAlign='center';c.font='bold '+n+'px Segoe UI, sans-serif';c.fillStyle=col;c.fillText(s,x,y,w)
    };
    const now=performance.now(),f=1-Math.exp(-Math.min(.2,(now-(this.last||0))/55));this.last=now;
    const crew=v.people.map(b=>{
      const a=this.points?.get(b.i);
      if(!a||!this.near(a,b,95))return b;
      return {...b,x:a.x+(b.x-a.x)*f,y:a.y+(b.y-a.y)*f,moving:!this.near(a,b,1)}
    });
    this.points=new Map(crew.map(b=>[b.i,b]));
    const p=this.points.get(me.i);
    c.save();rect(0,0,480,270,'#080c20',0);
    c.fillStyle='#93b7fb';
    for(let i=1;i<110;i++)c.fillRect((i*179+v.time*2)%480,i*i*73%269,i%4?1:2,1);
    c.save();c.translate(240-p.x,133-p.y);
    for(const [i,j] of this.links){
      const a=this.rooms[i],b=this.rooms[j];
      for(const [w,col] of [[62,'#080e20'],[57,'#647292'],[51,'#192a42'],[39,'#344861'],[2,'#90a4bf']])line(a.x,a.y,b.x,b.y,col,w);
      for(const k of [.42,.5,.58])rect(a.x+(b.x-a.x)*k-2,a.y+(b.y-a.y)*k-2,4,4,mint);
    }
    for(const r of this.rooms){
      if(Math.abs(p.x-r.x)>r.w+244||Math.abs(p.y-r.y)>r.h+118)continue;
      c.save();c.translate(r.x,r.y);
      const {w,h,i}=r,col=tone(r);
      const floor=['#294969','#2d554e','#413f68','#624044','#374865','#435776','#554c36','#354b5b'][i];
      const radius=i===5?61:i%2?13:30;
      rect(-w,-h,w*2,h*2,ink,radius,'#849abe');
      rect(5-w,5-h,2*w-10,2*h-10,floor,radius-3,'#9cc9e766');
      for(let x=22-w;x<w-12;x+=18)line(x,16-h,x,h-16,'#ffffff0d');
      for(let y=22-h;y<h-12;y+=18)line(15-w,y,w-15,y,'#ffffff0d');
      for(const [a,b] of this.links)if(a===i||b===i){
        const d=this.rooms[a===i?b:a];const angle=Math.atan2(d.y-r.y,d.x-r.x);
        c.save();c.rotate(angle);
        const dist=Math.min(w/Math.abs(Math.cos(angle)),h/Math.abs(Math.sin(angle)));
        rect(dist-24,-21,32,42,'#344861',1);
        for(const sign of [-1,1])rect(dist-13,sign*20-1,15,2,mint,1);
        c.restore();
      }
      rect(-43,-h+6,86,15,ink);text(r.name,0,-h+17,10,col);
      for(const s of [-1,1]){
        const x=s*(w-27);
        rect(x-12,-h+21,24,17,ink,4);
        if(i===1){
          for(let j=-1;j<=1;j++)rect(x+j*6-3,-h+22-j*3,6,12,mint,5);
        }else if(i===3||i===6){
          for(let j=-1;j<=1;j++)rect(x+j*6-2,-h+24,4,10,i===3?red:gold,2);
        }else{
          rect(x-8,-h+24,16,8,'#71b9db',2);line(x-6,-h+30,x+5,-h+26,ice);
        }
      }
      if(this.ports.includes(i)){
        rect(-16,25,32,14,ink,3,v.spy?gold:'#77849f');
        for(let x=-10;x<=10;x+=5)line(x,28,x,36,'#74859a',2);
      }
      c.imageSmoothingEnabled=false;
      if(i===5){
        this.drawPart(c,this.images['Button Table'][0],-47,-10,94,29);
        this.drawPart(c,this.images['Button Alarm'][0],-14,-13,28,14);
        text(ready?'ПУСК':'СОВЕТ',0,24,9,col);
      }else{
        rect(-22,-18,44,36,ink,7,col);
        const img=this.images['Task '+(this.stations.indexOf(r)+1)][0];
        const scale=Math.min(36/(img.width||1),29/(img.height||1));
        this.drawPart(c,img,-img.width*scale/2,-img.height*scale/2,img.width*scale,img.height*scale);
        text(done.has(i)?'✓':'!',29,4,14,col);
      }
      c.restore();
    }
    for(const b of crew){
      if(b.reported||me.alive&&!this.near(me,b,165))continue;
      if(!b.alive){this.drawPart(c,this.images.Report[0],b.x-12,b.y-10,24,21);continue}
      this.pilot(c,b.x,b.y,b.i,1.18,b.moving,v.time);
      rect(b.x-35,b.y-34,70,12,ink);text(b.name,b.x,b.y-25,9,ice,66);
    }
    c.restore();
    if(!this.map&&!v.panel&&route.length&&(v.training||v.alarm!=null||ready)){
      const [a,b]=route;
      const inLane=b&&Math.abs((me.x-a.x)*(b.y-a.y)-(me.y-a.y)*(b.x-a.x))<Math.hypot(b.x-a.x,b.y-a.y)*17;
      const dest=inLane?b:a;
      if(!this.near(me,dest,15)){
        c.save();c.translate(240,133);c.rotate(Math.atan2(dest.y-me.y,dest.x-me.x));c.translate(40+Math.sin(v.time*4)*2,0);
        c.beginPath();c.moveTo(0,-6);c.lineTo(10,0);c.lineTo(0,6);c.lineTo(3,0);c.closePath();
        c.strokeStyle=ink;c.lineWidth=3;c.stroke();c.fillStyle=v.alarm!=null?red:gold;c.fill();c.restore()
      }
    }
    if(this.map||!me.alive){
      rect(36,31,408,196,'#0b1124fa',14,'#5d819c');
      const xy=r=>[240+r.x*.61,121+r.y*.38];
      for(const [a,b] of this.links)line(...xy(this.rooms[a]),...xy(this.rooms[b]),'#637894',6);
      for(let i=1;i<route.length;i++)line(...xy(route[i-1]),...xy(route[i]),v.alarm!=null?red:gold,3);
      for(const r of this.rooms){const [x,y]=xy(r);rect(x-40,y-12,80,24,'#1b304a',6,tone(r));text(r.name,x,y+3,9,tone(r))}
      for(const b of me.alive?[me]:crew.filter(b=>b.alive)){const [x,y]=xy(b);rect(x-4,y+8,8,8,this.colors[b.i],4,ice)}
    }
    rect(0,0,480,27,ink,0);rect(0,232,480,38,ink,0);
    for(let i=0;i<7;i++)rect(171+i*19,22,17,2,i<done.size?mint:'#33415e',1);
    text(v.spy?'ДИВЕРСАНТ':'ЭКИПАЖ',54,18,11,v.spy?red:mint);
    text(v.alarm!=null?'Авария • '+this.rooms[v.alarm].name+' • '+Math.ceil(v.deadline-v.time)+' с':'КОМЕТА   /   '+done.size+' из 7',237,18,11,v.alarm!=null?red:ice);
    text((v.training?'∞':Math.ceil(v.air)+' с')+'    M • карта',424,18);
    const node=this.rooms.find(r=>this.near(me,r,35));
    let hint='WASD • движение     E • открыть панель',info=v.result||(ready?'Вернитесь в столовую для запуска':v.training?'Тренировка • запусти семь систем':me.name+' • V у стола или возле находки');
    if(!me.alive)hint='Наблюдение за экипажем';
    else if(v.spy){
      hint=v.cool>0?'Перезарядка • '+v.cool+' с':'E • авария у панели'+(v.duo?'':'     Пробел • атака');
      if(node&&this.ports.includes(node.i))info=v.tunnel>0?'Шахта через '+v.tunnel+' с':'Q • шахта → '+this.rooms[this.destination(node)].name;
    }else if(node){
      hint=node.i===v.alarm?'E • устранить аварию':node.i===5&&!ready?(v.training||v.duo?'M • найди жёлтые отсеки':v.call<0?'Совет использован':v.call?'Совет через '+v.call+' с':'V • созвать совет'):done.has(node.i)?'Система готова':'E • '+this.jobs[node.i];
    }
    if(v.training&&!v.result&&route.length)info=route.at(-1).name+' • '+this.jobs[route.at(-1).i];
    if(me.alive&&!v.duo&&crew.some(b=>!b.alive&&!b.reported&&this.near(me,b,32)))info='V • сообщить о находке';
    text(info,240,246,10,mint);text(hint,240,262,11);
    const q=v.panel;
    if(q&&me.alive){
      rect(0,0,480,270,'#02091ba8',0);rect(78,31,324,205,'#11223b',15,'#64839e');
      text(q.kind===8?'Аварийный сброс':this.jobs[q.kind],235,58,15,ice);
      text('×',383,56,19,red);
      text(q.kind===8?'Нажми от 6 до 1':this.codes[q.kind],240,79,11,mint);
      text(['Нажатие = поворот на 90°','Начни с 1',q.seq.map((n,j)=>j<q.sum?'✓':n).join('   '),'Кнопка меняет всю пару по вертикали','Круг сбрасывает выбор','Все системы готовы','Заряд   '+q.sum+' / 13','Найди одинаковые буквы','Обратный отсчёт'][q.kind],240,98,10,gold);
      q.a.forEach((value,i)=>{
        const x=116+i%3*86,y=112+Math.floor(i/3)*53;
        const used=q.used.includes(i);
        rect(x,y,76,43,q.kind===3?value?'#db633f':'#327fe1':used?'#11554b':'#243e60',8,q.first===i?gold:'#64839e');
        text(used?'✓':q.kind===0?'↑→↓←'[value]:q.kind===3?value?'−':'+':q.kind===7&&q.first!==i&&!q.missed?.includes(i)?'?':String(value),x+38,y+28,17,ice);
      });
      text('Нажимай мышью • WASD закрывает панель',240,224,9);
    }
    c.restore();
  }
}
