'use strict';
// Sprite parts from the supplied .melmod files. Assembly and motion happen at draw time.
class CrewShift extends OrbitWatch {
  constructor(settings={}){
    super(settings);
    this.mod=true;
    this.palette=['Красный','Синий','Зелёный','Розовый','Оранжевый','Жёлтый','Чёрный','Белый','Фиолетовый','Коричневый','Голубой','Лайм','Бордовый','Роза','Банан','Серый','Песочный','Коралловый'];
    this.tones=['#e82637','#384ada','#159557','#ed57b4','#ff8634','#ffed47','#565567','#f7faff','#9138cc','#a45a39','#46f5f2','#a3f239','#911f38','#ffd6df','#fff4a8','#979797','#cfaa89','#ff937c'];
    this.costumes=Object.keys(crewArt).slice(0,18);
    this.images=CrewShift.images??=Object.fromEntries(Object.entries(crewArt).map(([k,arr])=>[k,arr.map(src=>{
      const img=new Image();img.src=src;return img;
    })]));
    this.facing={};this.skins={};this.attack={};
    this.rooms[5].name='Столовая';
  }
  loadView(v){
    for(const b of v.people){
      const old=this.points?.get(b.i);
      if(old&&Math.abs(old.x-b.x)>.4)this.facing[b.i]=b.x<old.x?-1:1;
      this.skins[b.i]=b.skin;this.colors[b.i]=this.tones[b.skin];
      this.attack[b.i]=b.attack>v.time;
    }
  }
  drawPart(c,img,x,y,w,h){
    if(img?.naturalWidth)c.drawImage(img,x,y,w,h);
  }
  pilot(c,x,y,i,s,moving,t){
    const skin=this.skins[i]??i;
    const a=this.images[this.costumes[skin]];if(!a)return;
    const strike=this.attack[i]||(!this.online&&i===4);
    const step=moving?Math.sin(17*t):0;
    c.save();c.imageSmoothingEnabled=false;c.translate(x,y);c.scale((this.facing[i]||1)*s,s);
    c.fillStyle='#0007';c.beginPath();c.ellipse(0,12,12,3,0,0,Math.PI*2);c.fill();
    c.translate(0,-Math.abs(step)*1.3);
    for(const d of [-1,1]){
      const foot=d*step;
      this.drawPart(c,a[strike?6:3],d*4-4+foot*2,2-Math.max(0,foot)*3,8,11);
    }
    this.drawPart(c,a[1],-12,-15,21,21);
    this.drawPart(c,a[2],-7,-7,15,13);
    if(strike)this.drawPart(c,a[4],-9,-18,28,30);
    this.drawPart(c,a[0],-11,strike?-24:-15,23,17);
    c.restore();
  }
  equipment(c,r,done){
    c.save();c.imageSmoothingEnabled=false;
    const task=this.images['Task '+(r.i%7+1)][0];
    const w=30,h=Math.min(25,w*task.height/(task.width||1));
    this.drawPart(c,task,-w/2,-h/2,w,h);
    if(r.i===5){
      this.drawPart(c,this.images['Button Table'][0],-33,19,66,20);
      this.drawPart(c,this.images['Button Alarm'][0],-8,15,16,8);
    }
    c.font='bold 10px sans-serif';c.textAlign='center';c.fillStyle=done?'#71fbd4':'#ffce67';
    c.fillText(done?'✓':['Ⅱ','×3','◎'][r.i%3],23,-9);
    c.restore();
  }
  lobby(parent,send){
    const row=document.createElement('div');row.className='crew-colors';parent.append(row);
    this.swatches=this.palette.map((name,i)=>{
      const b=document.createElement('button');b.type='button';b.title=name;b.setAttribute('aria-label',name);
      b.style.setProperty('--swatch',this.tones[i]);b.onclick=()=>send({skin:i});row.append(b);
      return b;
    });
  }
  updateLobby(v){
    this.swatches?.forEach((b,i)=>{
      const holder=v.people.find(x=>x.skin===i);
      b.disabled=!!holder;b.textContent=holder?(holder.i===v.you?'✓':'×'):'';
      b.setAttribute('aria-pressed',String(holder?.i===v.you));
    });
  }
}
