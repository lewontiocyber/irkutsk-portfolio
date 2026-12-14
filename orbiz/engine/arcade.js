(()=>{
// All artwork is drawn on a low-resolution grid, including the animation frames.
(() => {
  "use strict";
  const backgrounds = [
    { id: "meadow", name: "Цветочная долина" }, { id: "forest", name: "Лунный лес" },
    { id: "coast", name: "Морской берег" }, { id: "city", name: "Город на закате" },
    { id: "space", name: "Далёкая планета" }
  ];
  const characters = [
    { id: "mira", name: "Мира" }, { id: "leo", name: "Лео" }, { id: "aya", name: "Ая" },
    { id: "max", name: "Макс" }, { id: "zoe", name: "Зоя" }
  ];
  const props = [
    { id: "crystal", name: "Кристалл" }, { id: "tree", name: "Сосна" }, { id: "chest", name: "Сундук" },
    { id: "flower", name: "Ромашка" }, { id: "star", name: "Звезда" }
  ];
  function canvas(w, h) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    return c;
  }
  function renderer(c) {
    function box(x, y, w, h, color) {
      c.fillStyle = color;
      c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    }
    // Scan-line fill keeps diagonal silhouettes crisp at any display scale.
    function poly(points, color) {
      const ys = points.map(p => p[1]);
      for (let y = Math.floor(Math.min(...ys)); y < Math.max(...ys); y++) {
        const cuts = [];
        for (let i = 0; i < points.length; i++) {
          const [x1, y1] = points[i];
          const [x2, y2] = points[(i + 1) % points.length];
          const row = y + 0.5;
          if ((y1 <= row && row < y2) || (y2 <= row && row < y1)) {
            cuts.push(x1 + (row - y1) / (y2 - y1) * (x2 - x1));
          }
        }
        cuts.sort((a, b) => a - b);
        for (let k = 0; k + 1 < cuts.length; k += 2) {
          const left = Math.round(cuts[k]);
          box(left, y, Math.round(cuts[k + 1]) - left, 1, color);
        }
      }
    }
    function oval(x, y, rx, ry, color) {
      for (let row = -ry; row <= ry; row++) {
        const half = Math.round(rx * Math.sqrt(Math.max(0, 1 - row * row / (ry * ry))));
        box(x - half, y + row, half * 2 + 1, 1, color);
      }
    }
    return {box, poly, oval};
  }
  function random(seed) {
    return () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }
  const W = 256, H = 160;
  function bands(g, values) {
    values.forEach(([y, color], i) => g.box(0, y, W, (values[i + 1]?.[0] ?? H) - y, color));
  }
  function cloud(g, x, y, scale, light, shade) {
    const runs = [[6, 8, 39], [0, 7, 48], [5, 6, 37], [8, 5, 31], [10, 4, 27], [13, 3, 12], [15, 2, 8], [17, 1, 4], [28, 3, 6], [30, 2, 3]];
    for (const [dx, dy, len] of runs) g.box(x + dx * scale, y + dy * scale, len * scale, scale, dy === 8 ? shade : light);
  }
  function pine(g, x, y, h, dark, lit, trunk = dark) {
    const width = Math.max(2, Math.floor(h * .27));
    g.box(x - 1, y - h * .22, 3, h * .22, trunk);
    for (const [top, bottom, spread] of [[1, .61, .45], [.83, .4, .71], [.66, .18, 1]]) {
      g.poly([[x, y - h * top], [x + width * spread, y - h * bottom], [x + 2, y - h * bottom + 1], [x, y - h * bottom], [x - width * spread, y - h * bottom]], dark);
      g.poly([[x, y - h * top + 1], [x - width * spread, y - h * bottom], [x - 1, y - h * bottom - 2]], lit);
    }
  }
  function meadow(g, rnd) {
    bands(g, [[0,"#a99be4"],[12,"#b7a5ea"],[26,"#c9b2ef"],[41,"#d8bfed"],[55,"#e9d2ec"],[69,"#f8e3de"]]);
    cloud(g, 9, 18, .8, "#f7eafd", "#e7d2ef");
    cloud(g, 63, 8, .68, "#f8ebff", "#dfc9ef");
    cloud(g, 143, 30, .68, "#fff0f8", "#ebd3ea");
    cloud(g, 196, 11, 1, "#faedff", "#e4d0f0");
    cloud(g, -12, 49, .6, "#f7e3ef", "#ebd2e7");
    // Faceted mountains rise from a cooler, mistier range at the horizon.
    g.poly([[0,79],[25,65],[34,68],[61,49],[72,56],[84,42],[99,52],[118,32],[130,44],[135,41],[160,66],[176,53],[184,58],[212,36],[229,49],[239,44],[256,57],[256,110],[0,110]], "#b3a5d9");
    g.poly([[0,83],[13,75],[24,77],[47,56],[49,59],[63,48],[67,51],[75,46],[89,60],[98,63],[116,81],[132,74],[149,58],[155,60],[172,42],[180,48],[190,59],[199,62],[207,55],[221,65],[239,43],[255,53],[256,111],[0,111]], "#998bc9");
    g.poly([[47,56],[49,59],[64,48],[60,56],[64,55],[52,68],[55,59],[41,70]], "#c7b5e5");
    g.poly([[75,46],[89,60],[98,63],[115,81],[99,76],[94,69],[90,69],[77,56],[80,61],[72,53]], "#877fbd");
    g.poly([[172,42],[180,48],[190,59],[184,56],[182,58],[176,51],[174,52],[171,48],[163,58],[163,54]], "#d3bfe9");
    g.poly([[239,43],[229,56],[232,55],[224,64],[239,56],[236,61],[244,54],[249,57]],"#c1aee0");
    g.poly([[0,83],[17,79],[29,82],[40,80],[58,85],[74,79],[88,75],[98,77],[114,85],[131,81],[145,75],[163,79],[183,72],[197,76],[210,68],[226,72],[240,67],[256,72],[256,110],[0,110]],"#9ab4c2");
    for(let x=-3; x<W; x+=2+Math.floor(rnd()*3)) {
      const y=95 - Math.round(4*Math.sin(x/22));
      pine(g,x,y,5+Math.floor(rnd()*12),"#719ca8","#7fa7ad");
    }
    g.poly([[0,90],[20,85],[37,88],[56,96],[75,98],[100,91],[119,94],[141,96],[157,93],[180,85],[199,84],[212,89],[231,88],[256,81],[256,112],[0,112]],"#729f94");
    for(let x=-2; x<W; x+=4+Math.floor(rnd()*5)){
      const side=Math.abs(x-121)/121;
      pine(g,x,103 - Math.round(side*6),7+Math.round(rnd()*8 + side*8),"#588777","#699985");
    }
    g.poly([[0,98],[30,99],[58,104],[91,105],[125,101],[146,99],[177,98],[203,94],[229,95],[256,90],[256,160],[0,160]], "#9bc789");
    g.poly([[0,105],[26,101],[44,102],[72,107],[88,111],[108,112],[117,115],[90,118],[67,118],[38,114],[15,114],[0,118]],"#b3d590");
    g.poly([[0,121],[32,118],[63,120],[99,116],[129,108],[147,106],[167,108],[201,105],[226,101],[256,104],[256,160],[0,160]],"#8dbb75");
    g.poly([[0,130],[22,126],[47,129],[63,127],[83,129],[120,120],[141,120],[159,118],[188,120],[206,116],[226,118],[256,113],[256,160],[0,160]],"#78ab6d");
    g.poly([[0,145],[22,142],[42,144],[72,138],[92,138],[118,134],[145,137],[170,131],[197,132],[216,127],[235,130],[256,124],[256,160],[0,160]],"#649965");
    const path = [[151,101],[163,100],[146,106],[139,110],[141,112],[160,115],[179,117],[188,121],[189,125],[175,133],[155,139],[140,145],[135,150],[135,154],[140,160],[72,160],[84,153],[103,145],[134,135],[159,128],[171,123],[170,121],[158,119],[137,116],[128,113],[129,110],[139,105]];
    g.poly(path, "#d7b583");
    g.poly([[151,101],[160,100],[143,106],[134,110],[136,113],[147,115],[171,118],[183,121],[185,124],[174,130],[151,137],[131,145],[121,153],[123,160],[82,160],[96,152],[115,144],[141,135],[163,128],[175,124],[176,121],[166,119],[143,116],[131,113],[131,110],[138,106]], "#efd39f");
    for(let i=0;i<450;i++){
      const x=Math.floor(rnd()*W), y=99+Math.floor(rnd()*61);
      if (gPath(path,x,y)) {if(rnd()>.72)g.box(x,y,1+rnd()*4,1,"#e0c290");continue;}
      const front=(y-99)/61;
      g.box(x,y,1+Math.floor(rnd()*(1+front*3)),1,rnd()>.55?"#a8c881":"#78a96c");
      if(front>.35 && rnd()>.72)g.box(x+1,y-1,1,1,"#9fbd76");
    }
    const blossoms=["#ffe9b3","#f3abaf","#ffe5da","#dfb8ef","#e7ce77"];
    for(let i=0;i<95;i++){
      const x=3+Math.floor(rnd()*250), y=106+Math.floor(rnd()*53);
      if(gPath(path,x,y))continue;
      const col=blossoms[i%blossoms.length];
      g.box(x,y-1,1,2,"#588b5b");
      g.box(x,y-2,1,1,col);
      if(y>126) {g.box(x-1,y-3,3,1,col);g.box(x,y-3,1,1,"#ffdc87");}
      if(y>140)g.box(x+1,y-1,2,1,"#95b775");
    }
    for(const [x,y,h] of [[-1,112,30],[7,111,21],[246,105,24],[254,107,33]])pine(g,x,y,h,"#42766b","#5c8e79","#5b7163");
  }
  function gPath(p,x,y) {
    let hit=false;
    for(let i=0,j=p.length-1;i<p.length;j=i++){
      const [a,b]=p[i], [c,d]=p[j];
      if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)hit=!hit;
    }
    return hit;
  }
  function forest(g,rnd){
    bands(g,[[0,"#393b70"],[32,"#4a4b80"],[57,"#667197"],[86,"#91aaa7"],[106,"#63948b"]]);
    g.oval(170,38,12,12,"#ffeab6");g.oval(175,34,11,11,"#4a4b80");
    for(let i=0;i<70;i++)g.box(rnd()*W,rnd()*72,1,1,"#c0c6d5");
    for(const [base,count,h,d,l] of [[101,70,37,"#677f91","#738d9a"],[112,50,53,"#496d78","#567c81"],[125,30,62,"#345962","#426c6f"]]){
      for(let i=0;i<count;i++)pine(g,rnd()*W,base+Math.floor(rnd()*8),h*(.5+rnd()*.55),d,l);
    }
    g.poly([[0,120],[42,114],[85,122],[122,117],[169,110],[202,116],[235,109],[256,112],[256,160],[0,160]],"#466e67");
    g.poly([[0,136],[38,130],[70,135],[123,127],[165,129],[203,122],[256,126],[256,160],[0,160]],"#345a57");
    g.poly([[139,116],[149,116],[130,122],[129,125],[153,131],[169,137],[167,144],[146,159],[106,160],[132,149],[148,140],[148,137],[132,133],[116,128],[117,123]],"#789197");
    for(let i=0;i<95;i++){const x=rnd()*W,y=118+rnd()*42;g.box(x,y,2,1,"#6b9180");}
    for(const [x,y,h] of [[0,151,119],[21,139,92],[240,130,70],[257,148,121]])pine(g,x,y,h,"#263e48","#355558","#33484a");
    for(let i=0;i<40;i++){const x=rnd()*W,y=89+rnd()*69;g.box(x,y,1,1,"#ffe19b");if(i%6===0){g.box(x-1,y,3,1,"#e3cf90");g.box(x,y-1,1,3,"#e3cf90");}}
  }
  function coast(g,rnd){
    bands(g,[[0,"#80b7dc"],[22,"#98c9e2"],[42,"#b1dae6"],[66,"#cee7e6"],[83,"#62a6bd"],[90,"#70bac8"],[104,"#82cbd0"],[119,"#a5dbd2"],[134,"#efd6a4"]]);
    cloud(g,16,19,1,"#f6f7ee","#d5e5e3");cloud(g,118,32,.65,"#f8f6e8","#dbebdf");cloud(g,191,13,.8,"#f6f5ea","#d7e7e3");
    g.poly([[0,79],[18,72],[26,72],[45,79],[62,84],[0,84]],"#8caab1");
    for(let i=0;i<190;i++)g.box(rnd()*256,86+rnd()*47,2+rnd()*8,1,i%3?"#b4e1dc":"#e7efd9");
    const shore=[[0,116],[14,116],[30,120],[57,122],[76,125],[114,128],[143,127],[171,131],[202,128],[234,130],[256,127],[256,160],[0,160]];
    g.poly(shore,"#f7f1cf");g.poly(shore.map(([x,y])=>[x,y+3]),"#dfc392");g.poly(shore.map(([x,y])=>[x,y+6]),"#f1d59f");
    for(let i=0;i<120;i++)g.box(rnd()*W,137+rnd()*24,1+rnd()*2,1,i%2?"#dcb885":"#ffe6b1");
    const x=206;
    g.box(x,60,2,34,"#766d80");g.poly([[x-1,62],[x-1,84],[x-15,84]],"#ffecbf");g.poly([[x+3,68],[x+13,85],[x+3,85]],"#e39b86");g.poly([[x-18,87],[x+16,87],[x+11,92],[x-12,92]],"#806b70");
    for(const [a,b] of [[68,48],[79,45],[116,60]]){g.box(a,b,3,1,"#748a9e");g.box(a+3,b+1,2,1,"#748a9e");g.box(a+5,b,3,1,"#748a9e");}
    for(const [x,y,s] of [[24,139,1],[9,138,.72],[240,146,.65]]){
      g.poly([[x-3,y],[x,y-30*s],[x+5,y-37*s],[x+4,y-29*s],[x+2,y]],"#a07d5f");
      for(const dir of [-1,1])for(const k of [0,1,2]){
        const cx=x+4,cy=y-35*s;
        g.poly([[cx,cy],[cx+dir*(6+k*2)*s,cy-(7-k*3)*s],[cx+dir*(14+k*2)*s,cy-(6-k*5)*s],[cx+dir*(19+k)*s,cy+(k*6-1)*s],[cx+dir*11*s,cy+(k*3-2)*s]],k%2?"#579477":"#467f6e");
      }
    }
  }
  function city(g,rnd){
    bands(g,[[0,"#9890c4"],[23,"#b89bc9"],[43,"#d5a5bf"],[62,"#edb5aa"],[86,"#f6cea9"]]);
    g.oval(173,66,21,21,"#ffe2ad");cloud(g,17,31,.7,"#efd4d7","#dec3d0");cloud(g,203,26,.67,"#efd4d7","#dec3d0");
    for(const [y,low,high,col,windows] of [[112,14,45,"#a695b3","#cdb4bd"],[125,17,60,"#787891","#c3aab0"],[138,20,73,"#59677c","#f0bf91"]]){
      let x=-6;
      while(x<W){
        const w=9+Math.floor(rnd()*16), h=low+Math.floor(rnd()*(high-low));
        g.box(x,y-h,w,h,col);g.box(x+3,y-h-2,w-6,2,col);
        if(rnd()>.65)g.box(x+w-4,y-h-9,1,9,col);
        for(let wy=y-h+5;wy<y-3;wy+=6)for(let wx=x+3;wx<x+w-2;wx+=5)if(rnd()>.4)g.box(wx,wy,2,3,windows);
        x+=w+1+Math.floor(rnd()*3);
      }
    }
    g.box(0,134,256,26,"#9c8996");g.box(0,136,256,4,"#d4b8af");g.box(0,140,256,2,"#766e84");
    for(let x=0;x<256;x+=24){g.box(x,126,2,10,"#474e65");g.box(x,143,1,1,"#bca5a6");}g.box(0,127,256,2,"#50566d");
    for(let i=0;i<90;i++)g.box(rnd()*256,144+rnd()*16,2+rnd()*5,1,"#b29aa2");
    for(const x of [18,232]){g.box(x,103,2,32,"#455066");g.box(x-2,101,6,3,"#596078");g.box(x-2,96,6,5,"#fce4a6");g.box(x-3,95,8,2,"#505771");g.box(x,93,2,3,"#505771");}
  }
  function space(g,rnd){
    bands(g,[[0,"#282853"],[33,"#36345e"],[61,"#4b416e"],[85,"#66557f"],[110,"#8d7395"]]);
    for(let i=0;i<150;i++){const x=rnd()*W,y=rnd()*109;g.box(x,y,1,1,i%2?"#a29bbb":"#f5debb");if(i%23===0){g.box(x-1,y,3,1,"#eedcc8");g.box(x,y-1,1,3,"#eedcc8");}}
    g.oval(178,39,23,23,"#cba5c4");g.oval(173,35,18,18,"#e0b5c8");
    g.box(159,29,25,2,"#cfa8be");g.box(167,45,24,3,"#cfa8be");
    g.poly([[138,52],[153,46],[155,47],[143,52],[151,52],[180,45],[215,31],[213,30],[201,33],[203,30],[220,26],[224,27],[219,32],[194,43],[162,53],[142,56],[134,56]],"#eac8a9");
    g.poly([[0,102],[26,85],[42,93],[62,77],[78,88],[91,84],[117,105],[138,92],[158,95],[185,79],[214,98],[239,87],[256,93],[256,130],[0,130]],"#83729e");
    g.poly([[0,111],[26,101],[47,112],[83,106],[107,114],[146,107],[177,111],[210,99],[256,105],[256,160],[0,160]],"#ac91b0");
    g.poly([[0,134],[42,127],[74,130],[98,125],[136,129],[170,123],[205,127],[256,116],[256,160],[0,160]],"#967d9f");
    for(let i=0;i<13;i++){
      const x=rnd()*W,y=110+rnd()*51,r=3+Math.floor(rnd()*9);
      g.oval(x,y,r,Math.max(1,Math.floor(r/3)),"#baa0b5");g.oval(x,y-1,r-1,Math.max(1,Math.floor(r/3)),"#796a8a");
    }
    for(let i=0;i<95;i++)g.box(rnd()*W,114+rnd()*46,1+rnd()*2,1,"#c2a8bf");
  }
  const scenes={meadow,forest,coast,city,space};
  const landscapes=new Map();
  function drawBackground(ctx,id,w,h){
    if(!Object.hasOwn(scenes,id))id="meadow";
    if(!landscapes.has(id)){
      const surface=canvas(W,H);
      scenes[id](renderer(surface.getContext("2d")),random(528));
      landscapes.set(id,surface);
    }
    ctx.save();ctx.imageSmoothingEnabled=!ctx.orbizFilter||ctx.orbizFilter==='smooth';ctx.drawImage(landscapes.get(id),0,0,w,h);ctx.restore();
  }
  const palettes={
    mira:["#36283f","#614394","#9567c4","#bb94df","#ffc69e","#d9957c","#ec8752","#ffc16e","#963f40","#4d536e","#66506b"],
    leo:["#322d3b","#914e30","#c78048","#e6a860","#dc9b70","#b77555","#4e947c","#8cc897","#326963","#514958","#624747"],
    aya:["#2a2b3a","#24344a","#3f5269","#617586","#efba96","#c78c79","#dd697d","#fba594","#a44e6d","#4c586c","#483e51"],
    max:["#352b3c","#49313b","#72444a","#98605b","#bf8262","#965b4e","#6387bb","#98b4d7","#45618a","#4a566a","#534251"],
    zoe:["#342d42","#b4653e","#d89050","#f0b976","#ffd0a4","#daa585","#8c77ae","#c6aad6","#685888","#495e68","#614756"]
  };
  function person(g,id,pose,t){
    const [ink,hair,hairMid,hairLight,skin,skinShade,shirt,bright,shade,pants,boots]=palettes[id];
    const step=[0,1,0,-1][t], walk=pose==="walk", dance=pose==="dance", jump=pose==="jump";
    const dy=(walk&&t%2?1:0)+(pose==="idle"&&t===2?1:0)-(dance&&t%2?1:0)-(jump?2:0);
    const lean=dance?step:0;
    function b(x,y,w,h,col){g.box(x+lean,y+dy,w,h,col);}
    function foot(x,y){
      g.box(x,y,5,6,ink);g.box(x+1,y,3,4,pants);
      g.box(x,y+4,6,3,ink);g.box(x+1,y+4,4,1,boots);g.box(x+1,y+6,5,1,"#d8b7a1");
    }
    foot(8-(walk?step*2:0),26-(jump?3:walk&&step===1?1:0));
    foot(15+(walk?step*2:0),26-(jump?1:dance&&step?2:0));
    if(id==="mira"||id==="aya"){b(4,9,14,11,ink);b(5,11,12,8,hair);b(4,16,3,5,hairMid);}
    // Arms swing independently of the torso.
    const lift=dance?(step>0?5:1):jump?3:0;
    const swing=walk?step:0;
    b(4-swing,18-lift,4,7,ink);b(5-swing,18-lift,3,5,shirt);
    b(4-swing,23-lift,4,3,ink);b(5-swing,23-lift,2,2,skin);
    b(19+swing,18-(dance?5-lift:jump?3:0),4,7,ink);b(19+swing,19-(dance?5-lift:jump?3:0),3,4,shade);
    b(20+swing,23-(dance?5-lift:jump?3:0),4,3,ink);b(20+swing,23-(dance?5-lift:jump?3:0),3,2,skin);
    b(8,16,11,2,ink);b(7,18,14,8,ink);b(8,26,12,2,ink);
    b(8,18,11,8,shirt);b(8,19,2,5,bright);b(17,19,2,7,shade);
    b(12,17,5,2,skinShade);b(12,19,5,7,"#f8e5c4");b(15,21,2,5,"#d1baaa");
    b(9,25,3,1,shade);b(8,26,11,1,pants);
    if(id==="leo"){b(10,17,8,2,"#d59b52");b(10,18,2,4,"#efbf6f");}
    if(id==="max"){b(9,18,2,8,"#c6a779");b(10,22,6,2,"#b99b77");}
    if(id==="aya"){b(10,23,8,3,shirt);b(11,25,6,1,bright);}
    if(id==="zoe"){b(10,19,8,1,bright);b(14,21,1,1,bright);}
    // Face, cheek and nose share a lit side across all five characters.
    b(7,3,12,2,ink);b(5,5,16,3,ink);b(5,8,17,7,ink);b(7,14,14,3,ink);b(10,16,9,1,ink);
    b(7,7,13,7,skin);b(9,13,11,2,skin);b(11,15,7,1,skinShade);
    b(6,10,3,3,skinShade);b(8,13,2,2,skinShade);b(19,12,2,1,skin);
    b(10,10,3,1,skinShade);b(16,10,3,1,skinShade);
    b(11,11,2,2,ink);b(17,11,2,2,ink);b(11,11,1,1,"#fff4e3");b(17,11,1,1,"#fff4e3");
    b(9,13,2,1,"#e59e89");b(15,14,2,1,"#b77870");
    b(8,4,11,2,hairMid);b(6,6,14,3,hairMid);b(5,8,4,5,hair);b(8,8,3,3,hair);
    b(10,8,4,2,hairMid);b(14,8,2,1,hairMid);b(8,5,6,1,hairLight);b(7,6,3,1,hairLight);
    if(id==="mira"){
      b(3,8,4,7,ink);b(4,8,3,6,hairMid);b(3,14,5,3,hair);b(4,16,2,2,hairMid);
      b(17,5,4,2,hair);b(18,6,3,1,"#ffcb71");b(19,5,1,3,"#ffe4a0");
    }else if(id==="leo"){
      b(7,3,3,2,ink);b(11,2,5,3,ink);b(13,3,3,2,hairMid);b(17,3,3,3,hair);b(8,5,10,2,hairMid);
      b(9,5,4,1,hairLight);b(16,7,4,2,hair);
    }else if(id==="aya"){
      b(2,7,4,6,ink);b(3,7,3,5,hairMid);b(2,12,4,7,hair);b(3,13,2,5,hairMid);b(4,10,3,2,"#f6b35f");
      b(11,6,8,3,hairMid);b(17,8,3,2,hair);b(9,5,5,1,hairLight);
    }else if(id==="max"){
      b(7,2,11,2,ink);b(5,4,15,3,ink);b(7,3,10,2,"#d49154");b(6,5,13,2,"#e4a866");
      b(5,7,16,2,"#a86646");b(14,7,9,2,ink);b(14,7,8,1,"#d79259");
    }else{
      b(3,5,5,8,ink);b(4,6,4,6,hairMid);b(5,4,4,3,hairMid);b(6,5,2,3,hairLight);
      b(7,2,12,5,ink);b(8,2,9,2,"#699d92");b(7,4,12,2,"#85b9a1");b(6,6,14,2,"#568b81");
    }
  }
  function prop(g,id){
    if(id==="tree"){pine(g,13,33,32,"#386859","#5c936f","#81654e");return;}
    if(id==="crystal"){
      g.poly([[13,3],[22,13],[22,21],[13,32],[5,21],[5,13]],"#3a4b70");
      g.poly([[13,5],[20,14],[13,29],[7,20],[7,14]],"#69c8d1");
      g.poly([[13,5],[13,29],[7,14]],"#a1edf0");g.poly([[20,14],[20,20],[13,29],[16,14]],"#5794ba");
      g.box(8,12,4,1,"#defbfa");return;
    }
    if(id==="chest"){
      g.box(2,14,23,17,"#4b3747");g.box(4,11,19,4,"#4b3747");g.box(4,15,19,13,"#965a44");g.box(5,13,17,6,"#b8784e");
      g.box(4,19,19,2,"#593e40");g.box(6,13,3,15,"#efbd6c");g.box(18,13,3,15,"#d9a45b");g.box(11,18,6,5,"#664749");g.box(12,18,4,4,"#ffcf77");g.box(13,19,1,2,"#705052");return;
    }
    if(id==="flower"){
      g.box(13,14,2,18,"#4c865b");g.poly([[13,26],[6,24],[4,20],[9,20],[13,23]],"#6fa966");g.poly([[14,23],[16,18],[22,16],[21,21]],"#519765");
      for(const [x,y] of [[9,11],[10,7],[15,6],[19,10],[18,15],[12,16]])g.oval(x,y,3,4,"#fff2cd");
      g.oval(14,11,4,4,"#ecad4c");g.box(12,9,3,1,"#ffdc72");return;
    }
    const star=[[14,4],[17,12],[26,12],[20,18],[23,28],[14,23],[6,28],[8,18],[2,12],[11,12]];
    g.poly(star,"#a26a43");g.poly(star.map(([x,y])=>[14+(x-14)*.82,16+(y-16)*.82]),"#ffcb60");g.box(12,12,3,3,"#ffec93");
  }
  const frames=new Map();
  const propIds=new Set(props.map(p=>p.id));
  function drawSprite(ctx,id,x,y,height,pose="idle",frame=0,facing=1){
    const isProp=propIds.has(id);
    if(!isProp&&!Object.hasOwn(palettes,id))id="mira";
    if(!["idle","walk","jump","dance"].includes(pose))pose="idle";
    const phase=isProp?0:Math.abs(Math.floor(frame/8))%4;
    const key=[id,isProp?"still":pose,phase].join("-");
    if(!frames.has(key)){
      const surface=canvas(28,36),g=renderer(surface.getContext("2d"));
      if(isProp)prop(g,id);else person(g,id,pose,phase);
      frames.set(key,surface);
    }
    ctx.save();ctx.translate(x,y);ctx.scale(facing<0?-1:1,1);ctx.imageSmoothingEnabled=!ctx.orbizFilter||ctx.orbizFilter==='smooth';
    ctx.drawImage(frames.get(key),-height*14/36,-height,height*28/36,height);ctx.restore();
  }
  window.PixelArt={backgrounds,characters,props,drawBackground,drawSprite};
})();


;
// The outpost is painted once at a fixed pixel resolution and reused at every scale.
(() => {
  "use strict";
  const art = window.PixelArt;
  const originalBackground = art.drawBackground;
  const width = 320;
  const height = 180;
  let painting;

  function paint() {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    const rect = (x, y, w, h, color) => {
      ctx.fillStyle = color;
      ctx.fillRect(Math.floor(x), Math.floor(y), Math.ceil(w), Math.ceil(h));
    };
    function polygon(points, color) {
      const ys = points.map(point => point[1]);
      for (let y = Math.min(...ys); y < Math.max(...ys); y++) {
        const cuts = [];
        for (let i = 0; i < points.length; i++) {
          const [x1, y1] = points[i];
          const [x2, y2] = points[(i + 1) % points.length];
          if ((y1 <= y && y < y2) || (y2 <= y && y < y1)) {
            cuts.push(x1 + (y + .5 - y1) * (x2 - x1) / (y2 - y1));
          }
        }
        cuts.sort((a, b) => a - b);
        for (let i = 0; i + 1 < cuts.length; i += 2) {
          const start = Math.ceil(cuts[i]);
          rect(start, y, Math.ceil(cuts[i + 1]) - start, 1, color);
        }
      }
    }
    function line(x1, y1, x2, y2, color, size = 1) {
      const count = Math.max(1, Math.abs(x2 - x1), Math.abs(y2 - y1));
      for (let i = 0; i <= count; i++) {
        rect(Math.round(x1 + (x2 - x1) * i / count), Math.round(y1 + (y2 - y1) * i / count), size, size, color);
      }
    }
    let seed = 7241;
    function random() {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    }
    const sky = ["#10162e","#151b39","#1b2143","#23264b","#2e2e55","#3e365e","#504060","#654963","#795266","#8f606d","#ac7277"];
    sky.forEach((value, i) => rect(0, i * 12, width, i === sky.length - 1 ? 60 : 12, value));
    for (let i = 0; i < 145; i++) {
      const x = Math.floor(random()*width), y = Math.floor(random()*108);
      rect(x, y, 1, 1, ["#7f83aa","#9b9aba","#666b91","#cac3cb"][i%4]);
    }
    for (const [x,y] of [[29,21],[114,14],[161,38],[291,19],[70,48],[183,64]]) {
      rect(x-1,y,3,1,"#a8a0bb");rect(x,y-1,1,3,"#a8a0bb");rect(x,y,1,1,"#f8e6d3");
    }

    // Two halves allow the disk to occlude the far edge of the rings.
    const px=222, py=46, radius=27, tilt=-.34;
    function ring(front) {
      const bands = [[49,51,"#716582"],[52,53,"#ac8892"],[55,56,"#d4a39c"],[57,60,front?"#f7cdad":"#d4a7a5"],[61,61,"#997b91"]];
      for (const [inner,outer,color] of bands) {
        for (let y=py-35;y<=py+35;y++) for (let x=px-65;x<=px+65;x++) {
          const dx=x-px,dy=y-py;
          const along = dx*Math.cos(tilt)+dy*Math.sin(tilt);
          const across = -dx*Math.sin(tilt)+dy*Math.cos(tilt);
          const radial = Math.hypot(along,across/.16);
          if ((across>=0)===front && radial>=inner && radial<outer+1) rect(x,y,1,1,color);
        }
      }
    }
    ring(false);
    const stripes=["#f1bd96","#f9d1a2","#efb387","#dc957a","#eaa380","#f6c295","#fad1a4","#eeb28e","#e8a283","#de947c","#efb18a","#f2bb94","#dd997f","#d68a74"];
    for (let y=-radius;y<=radius;y++) for (let x=-radius;x<=radius;x++) {
      if (x*x+y*y>radius*radius) continue;
      const wave=y+x*.23+Math.sin((x+y*.22)/10)*1.3+Math.cos(x/16)*.8;
      const band=Math.floor((wave+40)/3.3);
      let color=stripes[band%stripes.length];
      if(x-y*.32>radius*.7) color=["#bd7e76","#c98979","#d99b82"][band%3];
      if(x-y*.27< -radius*.78) color=["#ffdbab","#ffddb7","#f7c398"][band%3];
      rect(px+x,py+y,1,1,color);
    }
    ring(true);

    // Overlapping alpine silhouettes with hand-placed facets.
    polygon([[0,94],[16,85],[26,90],[52,72],[69,82],[93,60],[104,71],[115,76],[129,65],[144,81],[163,68],[175,78],[193,72],[213,86],[235,70],[250,77],[263,69],[288,80],[310,61],[320,67],[320,140],[0,140]],"#706381");
    polygon([[46,82],[93,60],[85,70],[79,73],[75,81],[65,87]],"#8b748d");
    polygon([[93,60],[104,71],[110,74],[100,72],[95,68],[87,73]],"#a28b9b");
    polygon([[209,88],[235,70],[229,79],[221,81]],"#958296");
    polygon([[282,83],[310,61],[303,71],[294,73]],"#917a91");
    polygon([[0,77],[15,66],[25,71],[33,80],[47,83],[65,95],[84,84],[100,94],[119,87],[132,92],[146,80],[162,85],[175,91],[196,82],[216,94],[229,87],[246,95],[265,81],[277,85],[292,77],[311,84],[320,79],[320,140],[0,140]],"#48435f");
    polygon([[0,78],[15,66],[10,77],[4,77],[0,84]],"#706782");
    polygon([[15,66],[33,80],[39,82],[27,79],[23,77],[16,75]],"#58516d");
    polygon([[118,97],[146,80],[137,89],[131,90]],"#70627a");
    polygon([[255,89],[265,81],[277,85],[268,85],[265,84]],"#70617c");
    polygon([[0,94],[12,92],[26,96],[43,90],[57,93],[72,103],[90,99],[107,107],[122,100],[142,106],[159,99],[172,101],[185,95],[198,99],[214,104],[226,98],[246,99],[263,94],[280,98],[300,89],[320,93],[320,145],[0,145]],"#353749");
    polygon([[0,106],[24,108],[47,102],[63,104],[74,110],[104,113],[131,107],[147,112],[166,107],[181,108],[197,103],[227,111],[258,104],[275,109],[300,102],[320,105],[320,148],[0,148]],"#2c3143");

    // Distant telecom relay, enclosed habitat and lit connecting passage.
    function mast(x, bottom, h) {
      const top=bottom-h;
      rect(x,top,1,h,"#242836");rect(x-1,top+8,3,1,"#696274");
      rect(x-3,top+13,7,1,"#534e63");rect(x,top-1,1,1,"#fcad87");
      line(x,top+8,x-4,bottom,"#444150");line(x,top+8,x+4,bottom,"#444150");
    }
    mast(48,103,34);mast(63,103,19);mast(284,106,26);
    polygon([[19,105],[29,98],[31,93],[43,90],[50,94],[52,99],[56,102],[71,102],[71,108],[19,108]],"#222738");
    polygon([[29,98],[32,94],[43,91],[48,94],[50,97]],"#646078");
    rect(28,98,25,2,"#403e53");rect(33,100,14,1,"#c49d8a");rect(39,100,2,1,"#504758");
    rect(53,102,25,3,"#333648");rect(56,102,15,1,"#898196");
    polygon([[252,105],[256,99],[267,99],[269,96],[279,96],[283,101],[298,101],[301,106]],"#1f2735");
    rect(259,100,8,1,"#aca0a0");rect(277,99,3,1,"#e8aa89");
    for(let i=0;i<42;i++){const x=Math.floor(random()*width),y=109+Math.floor(random()*12);rect(x,y,1+Math.floor(random()*3),1,i%4?"#484659":"#98796e");}

    // Raised landing deck. Receding seams meet the horizon above the station.
    rect(0,123,320,2,"#141d2a");rect(0,125,320,1,"#938382");rect(0,126,320,1,"#4f5362");
    rect(0,127,320,18,"#535768");rect(0,128,320,5,"#5d6070");
    for(const x of [-120,-50,20,90,160,230,300,370,440]) {
      const back=160+(x-160)*.72;
      line(Math.round(back),127,x,145,"#343c4a");line(Math.round(back+1),127,x+1,145,"#747381");
    }
    rect(0,134,320,1,"#424958");rect(0,135,320,1,"#646775");
    for(const x of [6,14,67,75,126,134,188,196,248,256,299,307]) {
      polygon([[x,138],[x+5,138],[x+2,141],[x-3,141]],"#aba08a");
    }
    rect(0,145,320,2,"#92909a");rect(0,147,320,2,"#343949");rect(0,149,320,16,"#242c39");
    for(let x=-15;x<320;x+=41) {
      polygon([[x,150],[x+38,150],[x+34,159],[x+5,159]],"#303949");
      line(x+6,150,x+10,156,"#536071");rect(x+15,152,12,1,"#586371");
      rect(x+18,153,6,1,"#a8c6c5");rect(x+19,153,4,1,"#f4ccb0");
    }
    rect(0,162,320,2,"#131c28");rect(0,164,320,2,"#434b58");rect(0,166,320,14,"#19232f");
    for(let x=-12;x<width;x+=46) {
      polygon([[x,166],[x+5,166],[x+17,179],[x+12,179]],"#36404c");
      polygon([[x+27,166],[x+31,166],[x+18,179],[x+14,179]],"#2d3844");
    }
    return canvas;
  }
  art.backgrounds.unshift({id:"outpost",name:"Орбитальная станция"});
  art.drawBackground = function(ctx,id,w,h) {
    if (id !== "outpost") return originalBackground(ctx,id,w,h);
    painting ||= paint();
    ctx.save();ctx.imageSmoothingEnabled=!ctx.orbizFilter||ctx.orbizFilter==='smooth';ctx.drawImage(painting,0,0,w,h);ctx.restore();
  };
})();


;
(() => {
  const art=window.PixelArt;
  const robots=[
    ['nova','Нова','#9475e8','#e6ceff'],['tinker','Механик','#da8b4e','#ffeaaa'],
    ['scout','Разведчик','#4aab9a','#b9eff0'],['orbitbot','Орбитальный бот','#568dca','#d5ecff'],
    ['mossbot','Бот-садовник','#80a94c','#e2f6ae'],['rescue','Спасатель','#d6627d','#ffe3e6'],
    ['courier','Курьер','#6471ae','#f5cda2'],['diver','Водолаз','#487eaa','#f1ae69']
  ];
  const scenes=[
    ['glacier','Ледяное ущелье',['#496c9b','#abd9e0','#648bab','#30547c','#8ac9d3','#e9fcfa']],
    ['desert','Песчаный каньон',['#604f89','#ffc5a2','#b96c67','#734059','#c98063','#ffe3a3']],
    ['ruins','Заросшие руины',['#436276','#c6d9a8','#759b87','#435e54','#739453','#f8eab9']],
    ['storm','Грозовые равнины',['#292741','#8f779c','#62567c','#38334d','#59536f','#e3c9f3']],
    ['sunset','Коралловый берег',['#aa6494','#ffd29c','#b8748d','#6d5982','#426e86','#fff1bb']]
  ];
  const objects=[
    ['beacon','Маяк','#ed8a4c','beam'],['energy','Энергокапсула','#5ccdcc','cell'],
    ['portal-key','Ключ от портала','#e9bd57','key'],['mushroom','Лунный гриб','#b780eb','cap'],
    ['robot-part','Запчасть робота','#76a2cb','gear'],['lantern-prop','Сигнальный фонарь','#e39749','beam'],
    ['ice-shard','Ледяной осколок','#86d3ec','cell'],['seed','Семя рассвета','#87be74','cap']
  ];
  for (const [group,entries] of [[art.characters,robots],[art.backgrounds,scenes],[art.props,objects]]) {
    for(const [id,name] of entries)group.push({id,name});
  }
  const oldSprite=art.drawSprite,oldBackground=art.drawBackground,cache=new Map();
  function rect(ctx,color,x,y,w,h){ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
  function polygon(ctx,color,points){ctx.fillStyle=color;ctx.beginPath();for(const [x,y] of points)ctx.lineTo(x,y);ctx.closePath();ctx.fill()}
  function robot(ctx,entry,frame,pose){
    const [,id,c,light]=entry, index=robots.indexOf(entry);
    const step=pose==='walk'?(Math.floor(frame/8)%2?2:-2):0;
    const bob=pose==='jump'?Math.floor(4*Math.abs(Math.sin(frame/8))):pose==='dance'?Math.floor(2*Math.sin(frame/8)):0;
    ctx.translate(0,-bob);
    rect(ctx,'#262842',8,25+step,5,8);rect(ctx,'#262842',16,25-step,5,8);
    rect(ctx,c,7,30+step,6,3);rect(ctx,c,16,30-step,6,3);
    rect(ctx,'#302b46',7,17,15,12);rect(ctx,c,8,18,13,9);
    rect(ctx,'#3b3557',3,19+step,4,8);rect(ctx,'#3b3557',22,19-step,4,8);
    rect(ctx,light,4,24+step,3,3);rect(ctx,light,22,24-step,3,3);
    rect(ctx,'#252537',5,5,20,13);rect(ctx,c,6,6,18,11);
    rect(ctx,'#38334b',8,8,14,7);rect(ctx,light,10,10,3+(index%2),3);rect(ctx,light,17,10,3,3);
    rect(ctx,light,11+(index%3),21,5,3);
    if(index%2){rect(ctx,c,18,1,2,5);rect(ctx,light,18,1,5,2)}
    else{rect(ctx,light,3,9,3,5);rect(ctx,light,24,9,3,5)}
  }
  function prop(ctx,entry){
    const [,,c,type]=entry;
    if(type==='beam'){rect(ctx,'#362d47',7,11,15,22);rect(ctx,c,9,13,11,11);rect(ctx,'#fff0c1',12,15,5,7);rect(ctx,'#27324e',10,7,9,5)}
    if(type==='cell'){polygon(ctx,'#303a59',[[13,3],[22,10],[23,24],[13,33],[5,26],[4,12]]);polygon(ctx,c,[[13,6],[19,12],[20,23],[13,29],[8,24],[7,13]]);rect(ctx,'#d7fafd',10,12,4,11)}
    if(type==='key'){rect(ctx,'#604866',6,7,14,13);rect(ctx,c,7,8,12,11);rect(ctx,'#201f38',11,11,4,5);rect(ctx,c,13,19,4,13);rect(ctx,c,16,24,7,4);rect(ctx,'#604866',13,32,8,2)}
    if(type==='cap'){rect(ctx,'#504665',12,17,6,15);rect(ctx,'#ebdbb2',13,18,4,11);polygon(ctx,c,[[3,18],[6,12],[12,7],[20,7],[25,13],[27,18]]);rect(ctx,'#fcebbf',12,10,3,2);rect(ctx,'#fcebbf',20,13,3,2)}
    if(type==='gear'){ctx.translate(14,20);for(let i=0;i<8;i++){ctx.rotate(Math.PI/4);rect(ctx,'#334360',-4,-13,8,10)}rect(ctx,c,-8,-8,16,16);rect(ctx,'#293048',-4,-4,8,8)}
  }
  art.drawSprite=(ctx,id,x,y,height,pose,frame,facing)=>{
    const character=robots.find(r=>r[0]===id), object=objects.find(r=>r[0]===id);
    if(!character&&!object)return oldSprite(ctx,id,x,y,height,pose,frame,facing);
    const t=Number(frame)||0, mode=pose||'idle';
    const phase=character&&['jump','walk','dance'].includes(mode)?Math.floor(t/2)%64:0;
    const key=[id,mode,phase].join('/');
    if(!cache.has(key)){
      const plane=document.createElement('canvas');plane.width=30;plane.height=36;
      const paint=plane.getContext('2d');if(character)robot(paint,character,phase*2,mode);else prop(paint,object);cache.set(key,plane);
    }
    ctx.save();ctx.translate(x,y);ctx.scale(facing<0?-1:1,1);ctx.imageSmoothingEnabled=!ctx.orbizFilter||ctx.orbizFilter==='smooth';
    const w=30*height/36;ctx.drawImage(cache.get(key),-w/2,-height,w,height);ctx.restore();
  };
  art.drawBackground=(ctx,id,w,h)=>{
    const scene=scenes.find(v=>v[0]===id);
    if(!scene)return oldBackground(ctx,id,w,h);
    if(!cache.has(id)){
      const [, ,p]=scene, ix=scenes.indexOf(scene);
      const canvas=document.createElement('canvas');canvas.width=240;canvas.height=135;
      const c=canvas.getContext('2d');
      [p[0],p[0],p[1],p[1],p[1]].forEach((col,i)=>rect(c,col,0,i*17,240,17));
      c.fillStyle=p[5];c.beginPath();c.arc(164-ix*23,36,17,0,Math.PI*2);c.fill();
      for(let j=0;j<20;j++){const x=(j*49+ix*39)%240,y=(j*23+4)%63;rect(c,p[5],x,y,(j%4)+1,1)}
      polygon(c,p[2],[[0,78],[24,56],[39,67],[66,44],[83,59],[111,51],[145,69],[176,53],[210,64],[239,48],[240,135],[0,135]]);
      polygon(c,p[3],[[0,88],[24,77],[41,84],[66,68],[93,81],[121,67],[149,78],[168,69],[195,80],[219,70],[240,80],[240,135],[0,135]]);
      polygon(c,p[4],[[0,104],[50,98],[77,105],[127,93],[167,103],[194,94],[240,98],[240,135],[0,135]]);
      for(let j=0;j<39;j++)rect(c,j%3?p[3]:p[5],(j*31+ix*43)%240,101+(j*17)%34,2+j%7,1);
      if(ix===2){for(const x of [18,29,44,177,193]){rect(c,p[3],x,75-x%8,5,31);rect(c,p[2],x-2,72-x%8,9,4)}}
      if(ix===4){for(const [x,y,l] of [[28,107,32],[86,111,12],[174,118,46],[70,128,26]])rect(c,p[5],x,y,l,1)}
      cache.set(id,canvas);
    }
    ctx.save();ctx.imageSmoothingEnabled=!ctx.orbizFilter||ctx.orbizFilter==='smooth';ctx.drawImage(cache.get(id),0,0,w,h);ctx.restore();
  };
})();


;
(() => {
 const art=window.PixelArt;
 const animals=[
  ['fox','Лисёнок','forest','#ca713e','#f4e3ba','#3e2d3e','tail'],
  ['arctic-fox','Песец','forest','#dce9f2','#fff7e2','#5a6787','tail'],
  ['wolf','Волчонок','forest','#748097','#d0d3ca','#37364f','tail'],
  ['cat','Кот Рыжик','forest','#e3a35b','#fff1d2','#583d48','cat'],
  ['rabbit','Белый кролик','hare','#e0dde8','#faf7e9','#ba84a1','tail'],
  ['hare','Заяц-русак','hare','#a47a55','#edca9d','#543c47','tail'],
  ['bear','Медвежонок','bear','#8f5d46','#d5a77e','#48313c','round'],
  ['panda','Панда','bear','#efedda','#fffae8','#343749','round'],
  ['otter','Выдра','otter','#a87557','#e8c694','#674552','tail'],
  ['raccoon','Енот','forest','#8a899e','#e7dfd2','#3b3b58','raccoon'],
  ['deer','Оленёнок','deer','#be875a','#f7deb6','#624348','antler'],
  ['squirrel','Белка','otter','#b85b42','#f3c59a','#754248','fluff'],
  ['owl','Полярная сова','bird','#ded3c6','#f6e8cd','#594a55','owl'],
  ['duck','Утка','bird','#e6c588','#fff1cc','#c4764e','duck'],
  ['penguin','Пингвин','bird','#4c516e','#f8f2de','#ea9b50','penguin'],
  ['frog','Лягушка','frog','#6eab72','#d2dd79','#4f805d','frog'],
  ['turtle','Черепаха','turtle','#729463','#c9bc73','#52694d','shell'],
  ['fish','Коралловая рыбка','fish','#e58177','#ffd19e','#a55672','fin'],
  ['jelly','Лунная медуза','jelly','#997acb','#e7b5ee','#6d598e','fin'],
  ['bee','Шмель','bee','#e7ac49','#fff1ab','#66506a','wings']
 ];
 const previous=art.drawSprite,cache=new Map(),index=new Map(animals.map(a=>[a[0],a]));
 animals.forEach(([id,name])=>art.characters.push({id,name}));
 const rect=(c,col,x,y,w,h)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
 function polygon(c,col,points){c.fillStyle=col;c.beginPath();for(const [x,y] of points)c.lineTo(x,y);c.closePath();c.fill()}
 function round(c,col,x,y,w,h,r=2){c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
 function eye(c,x,y){rect(c,'#222337',x,y,2,3);rect(c,'#fff5dc',x,y,1,1)}
 function paint(c,entry,mode,phase){
  const [id,,shape,col,light,dark,detail]=entry;
  const step=mode==='walk'?(phase%2?2:0):0;
  let bob=mode==='jump'?phase%3*3:mode==='dance'?phase%2*2:0;
  if(['jelly','bee','fish'].includes(shape))bob+=phase%2;
  c.translate(0,-bob);
  if(['forest','hare','bear','otter','deer'].includes(shape)){
   if(detail==='tail'||detail==='raccoon'||detail==='fluff'){
    polygon(c,dark,[[14,23],[6,22],[2,18],[1,11],[5,11],[13,16],[18,21]]);
    if(detail==='fluff')round(c,col,0,9,12,16,5);
    else polygon(c,col,[[14,21],[7,20],[3,15],[3,11],[6,12],[13,17]]);
    if(detail==='raccoon')rect(c,light,4,14,3,4);
   }
   round(c,dark,10,19,21,11,3);round(c,col,11,18,19,10,3);round(c,light,17,23,11,5,2);
   const leg=shape==='deer'?9:5;
   rect(c,dark,12,28-step,4,leg);rect(c,dark,24,27+step,4,leg-step);
   rect(c,col,13,28-step,2,Math.max(1,leg-2));rect(c,col,25,27+step,2,Math.max(1,leg-step-2));
   round(c,dark,20,11,17,15,4);round(c,col,21,11,15,13,3);
   round(c,light,28,17,10,6,2);rect(c,dark,35,17,3,2);
   if(shape==='hare'){round(c,dark,20,1,5,13,2);round(c,col,21,2,3,10,1);round(c,dark,27,0,5,13,2);round(c,'#e89aa8',28,2,2,8,1)}
   else if(shape==='bear'){round(c,dark,18,7,7,7,3);round(c,dark,30,7,7,7,3);round(c,col,20,8,4,4,2);round(c,col,31,8,4,4,2)}
   else if(detail==='antler'){polygon(c,dark,[[22,14],[19,4],[17,4],[20,12],[15,9],[14,11],[22,17]]);polygon(c,dark,[[31,15],[34,10],[34,3],[32,3],[32,8],[28,6],[28,8],[31,10]])}
   else{polygon(c,dark,[[20,15],[20,5],[27,11]]);polygon(c,col,[[21,12],[21,7],[25,11]]);polygon(c,dark,[[28,12],[34,5],[34,14]]);polygon(c,light,[[29,12],[33,8],[33,13]])}
   if(detail==='raccoon'||id==='panda')round(c,dark,26,13,7,5,2);
   eye(c,29,13);
   if(id==='cat')rect(c,light,34,21,4,1);
   return;
  }
  if(shape==='bird'){
   round(c,dark,10,12,23,22,6);round(c,col,11,11,22,20,6);round(c,light,15,18,15,13,5);
   if(detail==='owl'){polygon(c,dark,[[11,15],[12,7],[20,13],[25,13],[31,7],[32,16]]);round(c,light,13,12,16,10,4);eye(c,16,15);eye(c,24,15);polygon(c,'#d89452',[[20,17],[24,17],[22,21]])}
   else {round(c,col,21,8,12,10,3);eye(c,27,11);polygon(c,dark,[[32,13],[38,16],[31,18]]);round(c,dark,13,21+step,12,7,2)}
   rect(c,'#ad794c',12,32-step,8,3);rect(c,'#ad794c',24,32+step,8,3);
  }else if(shape==='frog'){
   round(c,dark,8,20,28,14,5);round(c,col,9,19,26,12,4);round(c,light,14,23,16,7,3);
   round(c,col,12,12,7,9,3);round(c,col,24,12,7,9,3);eye(c,15,15);eye(c,27,15);rect(c,dark,19,24,7,1);
  }else if(shape==='turtle'){
   round(c,dark,6,16,26,15,6);round(c,col,7,15,24,13,6);round(c,light,12,17,14,7,3);round(c,col,29,20,9,8,3);eye(c,34,21);
   for(const x of [9,15,24,30])rect(c,dark,x,28+(x%2)*step,4,4);
  }else if(shape==='jelly'){
   for(let i=0;i<5;i++)polygon(c,dark,[[10+i*5,21],[13+i*5,21],[12+i*5+(phase%2),31],[10+i*5,34]]);
   round(c,dark,6,9,30,15,7);round(c,col,7,7,28,15,7);round(c,light,11,9,16,5,2);eye(c,16,16);eye(c,25,16);
  }else{
   if(shape==='bee'){round(c,'#bddef3',13,10+step,11,12,5);round(c,'#b5d4ec',21,9,10,11,5)}
   else polygon(c,dark,[[13,19],[3,13],[3,29],[13,23]]);
   round(c,dark,10,17,26,14,6);round(c,col,11,16,25,13,6);
   if(shape==='bee'){rect(c,dark,15,18,3,9);rect(c,dark,22,17,3,11)}else polygon(c,light,[[20,18],[25,24],[19,27]]);
   eye(c,30,19);
  }
 }
 art.drawSprite=(c,id,x,y,height,pose,frame,facing)=>{
  const animal=index.get(id);if(!animal)return previous(c,id,x,y,height,pose,frame,facing);
  const mode=pose||'idle',phase=Math.floor((Number(frame)||0)/7)%6,key=[id,mode,phase].join(':');
  if(!cache.has(key)){const canvas=document.createElement('canvas');canvas.width=40;canvas.height=40;paint(canvas.getContext('2d'),animal,mode,phase);cache.set(key,canvas)}
  c.save();c.translate(x,y);c.scale(facing<0?-1:1,1);c.imageSmoothingEnabled=!c.orbizFilter||c.orbizFilter==='smooth';c.drawImage(cache.get(key),-height/2,-height,height,height);c.restore();
 };
})();


;
(() => {
  const art = window.PixelArt;
  const sprites = {
    'winter-santa': ['Санта с подарками', '#c83842', '#ffcfad', '#fff1db'],
    'winter-elf': ['Эльф-фонарщик', '#237568', '#ffc49e', '#e9b64d'],
    'winter-cookie': ['Пряничный человечек', '#b86b43', '#dd955d', '#fff1d7'],
    'winter-snowman': ['Снеговик в шарфе', '#d2e7ed', '#fafdff', '#dc574a'],
    'winter-deer': ['Олень с бубенцами', '#8e4e32', '#c98651', '#e6b958']
  };
  const scenes = {
    'winter-village': ['Пряничный городок', '#18213e', '#5a6788', '#e1e9fa'],
    'winter-aurora': ['Северное сияние', '#071b2c', '#205461', '#cae9e9'],
    'winter-market': ['Рождественская ярмарка', '#2d1935', '#865766', '#f7e3df'],
    'winter-summit': ['Горная обсерватория', '#121a30', '#59758c', '#d9e8f4']
  };
  const previousSprite = art.drawSprite;
  const previousBackground = art.drawBackground;
  const circle = (ctx, color, x, y, radius) => {
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.arc(x, y, radius, 0, Math.PI * 2); ctx.fill();
  };
  const box = (ctx, color, x, y, width, height) => {
    ctx.fillStyle = color; ctx.fillRect(x, y, width, height);
  };
  const shape = (ctx, color, points) => {
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.moveTo(...points[0]);
    points.slice(1).forEach(point => ctx.lineTo(...point));
    ctx.closePath(); ctx.fill();
  };
  for (const [ids, list] of [[sprites,art.characters],[scenes,art.backgrounds]]) {
    for (const [id,[name]] of Object.entries(ids)) list.push({id,name});
  }
  art.drawSprite = (ctx,id,x,y,height,pose,frame,facing) => {
    if (!Object.hasOwn(sprites,id)) return previousSprite(ctx,id,x,y,height,pose,frame,facing);
    const [,coat,face,trim] = sprites[id];
    const stride = pose === 'walk' ? Math.round(Math.sin(frame)*4) : 0;
    const bob = pose === 'jump' ? -4 : Math.abs(stride)/3;
    ctx.save(); ctx.translate(Math.round(x),Math.round(y+bob)); ctx.scale(height/46*(facing<0?-1:1),height/46);
    const dark = '#251d2b';
    box(ctx,dark,-8+stride,-8,6,8); box(ctx,dark,2-stride,-8,6,8);
    circle(ctx,coat,0,-13,12); circle(ctx,face,0,-28,9);
    if (id === 'winter-deer') {
      for (const dx of [-1,1]) {
        box(ctx,dark,dx*7-1,-44,2,12); box(ctx,dark,dx*7-4,-41,8,2);
        circle(ctx,face,dx*10,-33,3);
      }
      circle(ctx,'#e4454c',0,-24,3);
    } else if (id === 'winter-snowman') {
      box(ctx,dark,-9,-38,18,3); box(ctx,dark,-6,-45,12,8);
      shape(ctx,'#ff9348',[[0,-27],[10,-25],[0,-23]]);
    } else if (id !== 'winter-cookie') {
      shape(ctx,coat,[[-11,-32],[-3,-46],[6,-43],[12,-32]]);
      box(ctx,trim,-11,-34,22,4); circle(ctx,trim,-3,-45,3);
      if (id === 'winter-santa') circle(ctx,trim,0,-22,7);
    } else {
      for (const dx of [-1,1]) circle(ctx,trim,dx*7,-26,2);
    }
    box(ctx,dark,-4,-30,2,2); box(ctx,dark,3,-30,2,2);
    box(ctx,trim,-9,-17,18,3); circle(ctx,trim,0,-10,2);
    if (id === 'winter-santa' || id === 'winter-elf') {
      box(ctx,id==='winter-santa'?'#267968':'#bd7341',8,-21,10,10);
      box(ctx,'#ffcf68',12,-21,2,10); box(ctx,'#ffcf68',8,-18,10,2);
    }
    ctx.restore();
  };
  function tree(ctx, x, y, h, color) {
    box(ctx,'#695056',x-2,y-9,4,9);
    for(let i=0;i<3;i++) {
      const top=y-h+i*h*.23, width=h*(.18+i*.06);
      shape(ctx,color,[[x,top],[x-width,top+h*.39],[x+width,top+h*.39]]);
      shape(ctx,'#d7e8f1',[[x,top],[x-width*.44,top+h*.17],[x+width*.29,top+h*.14]]);
    }
  }
  function home(ctx,x,y,color,roof) {
    box(ctx,color,x-13,y-25,26,25); box(ctx,color,x+6,y-38,5,16);
    shape(ctx,roof,[[x-17,y-24],[x,y-41],[x+18,y-24]]);
    shape(ctx,'#fff1e0',[[x-19,y-24],[x,y-44],[x+19,y-24],[x+12,y-27],[x,y-39],[x-12,y-27]]);
    box(ctx,'#573743',x-3,y-10,6,10);
    for(const dx of [-9,6]) {
      box(ctx,'#ffe9a7',x+dx,y-20,5,6); box(ctx,'#9b6154',x+dx+2,y-20,1,6);
    }
    for(let j=0;j<5;j++) circle(ctx,j%2?'#ee8578':'#ffe0a2',x-10+j*5,y-24+(j%3===2?2:0),1);
  }
  art.drawBackground = (ctx,id,w,h) => {
    if (!Object.hasOwn(scenes,id)) return previousBackground(ctx,id,w,h);
    const [,night,dusk,snow] = scenes[id];
    ctx.save(); ctx.scale(w/240,h/135);
    const sky=ctx.createLinearGradient(0,0,0,106);sky.addColorStop(0,night);sky.addColorStop(1,dusk);
    box(ctx,sky,0,0,240,135);
    for(let i=0;i<78;i++) box(ctx,i%5?'#adc5d8':'#fff2c7',i*61%239,2+i*29%76,1+(i%11===0),1);
    if(id==='winter-aurora'){
      ctx.globalAlpha=.6;
      shape(ctx,'#70dbc3',[[0,48],[42,22],[85,36],[126,11],[164,25],[217,5],[240,9],[195,29],[149,32],[114,25],[83,45],[44,34]]);
      shape(ctx,'#a6d9fc',[[0,58],[42,30],[87,44],[126,20],[164,33],[240,13],[192,38],[153,39],[114,31],[83,51]]);
      ctx.globalAlpha=1;
    }else circle(ctx,'#fff0bd',id==='winter-market'?56:186,27,12);
    shape(ctx,dusk,[[0,93],[37,47],[66,73],[110,38],[150,80],[197,51],[240,82],[240,135],[0,135]]);
    shape(ctx,'#9db8ce',[[17,73],[37,47],[58,70],[36,61],[98,52],[110,38],[128,57],[108,51],[182,65],[197,51],[217,65],[196,61]]);
    shape(ctx,snow,[[0,97],[46,91],[99,101],[149,90],[197,98],[240,89],[240,135],[0,135]]);
    for(const [x,y,size] of [[14,112,37],[38,97,26],[69,102,34],[154,104,30],[190,103,43],[225,115,40]])tree(ctx,x,y,size,'#245858');
    if(id==='winter-village'||id==='winter-market'){
      home(ctx,54,112,'#c38b65','#79444f');home(ctx,112,118,'#ac674e','#824454');home(ctx,168,113,'#bf805e','#79404a');
      if(id==='winter-market') {home(ctx,204,120,'#ae6c5a','#594a60');tree(ctx,82,125,49,'#165449');
        for(let i=0;i<10;i++)circle(ctx,i%2?'#ffbd68':'#ff8681',74+i%3*8,90+i*3,1.3);
      }
    }else if(id==='winter-summit'){
      box(ctx,'#617c95',92,89,51,24);circle(ctx,'#c2d3e2',117,88,22);box(ctx,'#617c95',96,88,43,22);
      box(ctx,'#263348',114,67,6,24);box(ctx,'#ffdd8f',104,98,25,5);
    }
    for(let i=0;i<36;i++) box(ctx,i%3?'#bbcfdf':'#f9fcff',i*43%238,116+i*13%19,2+i%4,1);
    ctx.restore();
  };
})();


;
'use strict';
const ORBIZ='ORBIZ';
const categories = { presets:'Заготовки',motion:'Движение',looks:'Внешность',events:'События',control:'Управление',sound:'Звук',sensing:'Сенсоры',data:'Данные',logic:'Условия' };
const poses={idle:'ожидание',walk:'ходьба',jump:'прыжок',dance:'танец'};
const keys={KeyW:'W',KeyA:'A',KeyS:'S',KeyD:'D',KeyE:'E',KeyV:'V',' ':'пробел',ArrowLeft:'влево',ArrowRight:'вправо',ArrowUp:'вверх',ArrowDown:'вниз',Enter:'Enter'};
const field=(key,value,min,max)=>({key,value,min,max});
const choice=(key,value,options)=>({key,value,options});
const modelAxes={x:'modelPitch',y:'modelYaw',z:'modelRoll'};
const axisOptions={x:'X',y:'Y',z:'Z'};
const MODEL_DEPTH_LIMIT=180;
const definitions={
 drive:['presets','ходьба',choice('scheme','both',{both:'WASD + стрелки',wasd:'WASD',arrows:'стрелки'}),field('speed',90,1,480),'ш/с'],
 face:['motion','направление',field('n',0,-360,360),'°'],
 opacity:['looks','непрозрачность',field('n',100,0,100),'%'],
 tempo:['looks','темп анимации',field('n',100,10,300),'%'],
 multiply:['data','умножить',field('name','счёт'),'на',field('n',2,-999999,999999)],
 move:['motion','идти',field('n',10,-480,480),'шагов'],
 turn:['motion','повернуться на',field('n',15,-360,360),'°'],
 modelTurn:['motion','повернуть 3D по оси',choice('axis','y',axisOptions),'на',field('n',15,-360,360),'°'],
 modelOrient:['motion','задать поворот 3D по оси',choice('axis','y',axisOptions),'на',field('n',0,-360,360),'°'],
 modelMove:['motion','сдвинуть 3D по оси',choice('axis','z',axisOptions),'на',field('n',20,-480,480)],
 modelPosition:['motion','задать координату 3D по оси',choice('axis','z',axisOptions),'равной',field('n',0,-480,480)],
 modelGlide:['motion','плавно сдвинуть 3D по оси',choice('axis','z',axisOptions),'на',field('n',120,-480,480),'за',field('sec',2,0,60),'с'],
 modelSpin:['motion','плавно повернуть 3D по оси',choice('axis','y',axisOptions),'на',field('n',90,-360,360),'° за',field('sec',2,0,60),'с'],
 modelTransform:['motion','плавно изменить 3D: сдвиг X',field('x',0,-480,480),'Y',field('y',0,-270,270),'Z',field('z',120,-360,360),'поворот X',field('rx',0,-360,360),'° Y',field('ry',90,-360,360),'° Z',field('rz',0,-360,360),'° за',field('sec',2,0,60),'с'],
 modelTimeline:['motion','анимация 3D по ключевым кадрам'],
 modelKeyframe:['motion','ключевой кадр 3D: X',field('x',0,-240,240),'Y',field('y',0,-135,135),'Z',field('z',0,-MODEL_DEPTH_LIMIT,MODEL_DEPTH_LIMIT),'поворот X',field('rx',0,-360,360),'° Y',field('ry',0,-360,360),'° Z',field('rz',0,-360,360),'° за',field('sec',1,0,60),'с'],
 goto:['motion','перейти в x',field('x',0,-240,240),'y',field('y',0,-135,135)],
 dx:['motion','изменить x на',field('n',10,-480,480)],
 dy:['motion','изменить y на',field('n',10,-270,270)],
 bounce:['motion','оттолкнуться от края'],
 start:['events','@flag','при запуске'],key:['events','когда нажата',choice('key',' ',keys)],click:['events','при щелчке по спрайту'],
 say:['looks','сказать',field('text','Привет!'),'на',field('sec',2,0,60),'с'],
 pose:['looks','анимация',choice('pose','walk',poses)],
 size:['looks','размер',field('n',100,10,250),'%'],show:['looks','показаться'],hide:['looks','спрятаться'],
 backdrop:['looks','сменить фон на',choice('bg','meadow',Object.fromEntries([['none','Без фона'],...PixelArt.backgrounds.map(v=>[v.id,v.name])]))],
 repeat:['control','повторить',field('n',10,0,999),'раз'],forever:['control','повторять всегда'],
 wait:['control','ждать',field('sec',0.2,0,60),'с'],end:['control','закончить сценарий'],
 tone:['sound','сыграть',choice('hz','523',{'262':'до','294':'ре','330':'ми','349':'фа','392':'соль','440':'ля','494':'си','523':'до ↑'}),'на',field('sec',0.3,.03,10),'с'],
 volume:['sound','громкость',field('n',50,0,100),'%'],
 edge:['sensing','если у края'],touch:['sensing','если касается спрайта'],held:['sensing','если нажата',choice('key',' ',keys)],
 assign:['data','задать',field('name','счёт'),'=',field('n',0,-999999,999999)],
 add:['data','изменить',field('name','счёт'),'на',field('n',1,-999999,999999)],
 report:['data','сказать',field('name','счёт'),'на',field('sec',1,0,60),'с'],
 variableChip:['data','переменная',field('name','счёт')],
 compare:['logic','если',field('name','счёт'),choice('op','eq',{eq:'=',gt:'>',lt:'<',ne:'≠',ge:'≥',le:'≤'}),field('n',3,-999999,999999)],
 setX:['motion','установить x в',field('x',0,-240,240)],
 setY:['motion','установить y в',field('y',0,-135,135)],
 glide:['motion','плыть',field('sec',1,0,60),'с к x',field('x',0,-240,240),'y',field('y',0,-135,135)],
 randomPosition:['motion','перейти в случайную точку'],
 changeSize:['looks','изменить размер на',field('n',10,-240,240),'%'],
 nextBackdrop:['looks','следующий фон'],
 divide:['data','разделить',field('name','счёт'),'на',field('n',2,-999999,999999)],
 randomValue:['data','записать в',field('name','счёт'),'случайное от',field('min',1,-9999,9999),'до',field('max',10,-9999,9999)],
 send:['control','отправить сообщение',field('message','старт')],
 receive:['events','когда получено',field('message','старт')],
 waitKey:['sensing','ждать клавишу',choice('key',' ',keys)]
};
const containers=new Set(['repeat','forever','edge','touch','held','compare','modelTimeline']);
const assetKinds={characters:PixelArt.characters,backgrounds:PixelArt.backgrounds,props:PixelArt.props};
function assets(kind,custom=[]){return [...assetKinds[kind],...custom.filter(a=>a.kind===kind)]}
function backdropOptions(custom=[],removed=[]){return Object.fromEntries([['none','Без фона'],...assets('backgrounds',custom).filter(a=>!removed.includes(a.id)).map(a=>[a.id,a.name])])}
const uid=()=>globalThis.crypto?.randomUUID?.()||Math.random().toString(36).slice(2)+Date.now().toString(36);
const limit=(v,min,max)=>Math.max(min,Math.min(max,v));
function block(type,params={},body=[]){const b={id:uid(),type,params:{}};for(const f of definitions[type].slice(1))if(typeof f==='object')b.params[f.key]=params[f.key]??f.value;if(containers.has(type))b.body=body;if(type==='ifElse')b.otherwise=[];return b}
function sprite(asset,x=-35,y=-65,custom=[]){return {id:uid(),asset,name:[...assets('characters',custom),...assets('props',custom)].find(a=>a.id===asset).name,x,y,size:100,angle:0,opacity:100,tempo:100,pose:'idle',visible:true,rotation:'all',wardrobe:[asset],scripts:[],positions:{},variables:[]}}
function project(demo=true){
 const s=sprite('mira',-56,-70);
 if(demo)s.scripts=[[block('start'),block('drive')],[block('click'),block('say',{text:'Связь установлена',sec:2})]];
 const sceneKey=uid();
 return {version:1,id:uid(),mode:'2d',assetScope:'all',title:demo?ORBIZ:'Новый проект',sceneKey,sceneTitle:'Сцена 1',sceneOrder:[sceneKey],scenes:[],
  background:'outpost',sprites:[s],variables:[],removedAssets:[],customAssets:[],sounds:[]};
}
const MODEL_LIMIT=15e6;
const mediaBytes=item=>(item.src?.length||0)+(item.glb?.length||0);
function validated(data){
 if(!data||data.version!==1||!Array.isArray(data.sprites)||data.sprites.length>100)throw Error('Неверный формат проекта');
 let count=0;const text=(v,max)=>String(v??'').slice(0,max);
 const number=(v,fallback,min,max)=>Number.isFinite(Number(v))?limit(Number(v),min,max):fallback;
 const ids=new Set(),customAssets=[];
 function validId(id){return typeof id==='string'&&/^[a-zA-Z0-9_-]{1,90}$/.test(id)}
 function uniqueId(id){const next=validId(id)&&!ids.has(id)?id:uid();ids.add(next);return next}
 for(const a of Array.isArray(data.customAssets)?data.customAssets.slice(0,100):[]){
  if(!a||!Object.hasOwn(assetKinds,a.kind)||!validId(a.id)||!a.id.startsWith('user-')||ids.has(a.id)||typeof a.src!=='string'||a.src.length>1e6||!/^data:image\/(?:png|webp|jpeg);base64,[A-Za-z0-9+/=]+$/.test(a.src))throw Error('Не удалось прочитать изображение «'+text(a?.name||a?.id,60)+'»');
  const asset={id:a.id,kind:a.kind,name:text(a.name,60).trim()||'Изображение',src:a.src};
  if(typeof a.libraryId==='string'&&/^[a-z0-9-]{1,60}$/.test(a.libraryId))asset.libraryId=a.libraryId;
  if(a.glb!==undefined){
   if(a.kind!=='characters'||typeof a.glb!=='string'||a.glb.length>4*Math.ceil(MODEL_LIMIT/3)||!/^Z2xURg[A-Za-z0-9+/]*={0,2}$/.test(a.glb))throw Error('Не удалось прочитать GLB «'+asset.name+'»');
   asset.glb=a.glb;
  }
  ids.add(a.id);customAssets.push(asset);
 }
 const backgrounds=backdropOptions(customAssets);
 const costumes=new Set([...assets('characters',customAssets),...assets('props',customAssets)].map(item=>item.id));
 if(!Object.hasOwn(backgrounds,data.background))throw Error('Неизвестный фон');
 const sounds=[];
 for(const sound of Array.isArray(data.sounds)?data.sounds.slice(0,50):[]){
  if(!sound||!validId(sound.id)||!sound.id.startsWith('sound-')||ids.has(sound.id)||!validSoundSource(sound.src))throw Error('Неверный звук');
  ids.add(sound.id);sounds.push({id:sound.id,name:text(sound.name,60).trim()||'Звук',src:sound.src,duration:number(sound.duration,0,0,90)});
 }
 function cleanVariables(entries){
  const vars=new Map();
  for(const item of Array.isArray(entries)?entries.slice(0,200):[]){
   if(typeof item?.name!=='string')continue;
   const name=text(item.name,100).trim();
   if(name&&!vars.has(name))vars.set(name,{name,value:cleanValue(item.value),watch:!!item.watch});
  }
  return vars;
 }
 let globals;
 const declare=name=>{if(name&&!globals.has(name))globals.set(name,{name,value:0,watch:false})};
 let locals;
 function clean(raw,depth){
  if(!raw||!Object.hasOwn(definitions,raw.type)||++count>4000||depth>20)throw Error('Недопустимый блок «'+text(raw?.type,60)+'»');
  const b=block(raw.type);b.id=uniqueId(raw.id);for(const f of definitions[raw.type].slice(1)){
   if(typeof f!=='object')continue;
   const val=raw.params?.[f.key]??f.value;
   b.params[f.key]=f.options?(Object.hasOwn(f.key==='bg'?backgrounds:f.options,val)?String(val):f.value):typeof f.value==='number'?number(val,f.value,f.min,f.max):text(val,f.valueInput?10000:100);
   if(expressionField(b,f)&&raw.expr?.[f.key]){
    b.expr??={};b.expr[f.key]=cleanExpression(raw.expr[f.key]);
   }
  }
  if('name' in b.params){b.params.name=String(b.params.name).trim()||'счёт';if(!locals.has(b.params.name))declare(b.params.name)}
  if(raw.refs&&typeof raw.refs==='object'){for(const f of definitions[raw.type].slice(1))if(typeof f.value==='number'&&typeof raw.refs[f.key]==='string'&&raw.refs[f.key].trim()){b.refs??={};b.refs[f.key]=text(raw.refs[f.key],100).trim();if(!locals.has(b.refs[f.key]))declare(b.refs[f.key])}}
  for(const key of ['body','otherwise']){
   if(!b[key])continue;
   const children=raw[key]??[];
   if(!Array.isArray(children)||children.some(v=>isHat(v?.type)))throw Error('Ошибка вложенного сценария');
   b[key]=children.map(v=>clean(v,depth+1));
  }
  return b;
 }
 function cleanScene(stage){
 if(!Object.hasOwn(backgrounds,stage.background)||!Array.isArray(stage.sprites)||stage.sprites.length>100)throw Error('Неверная сцена');
 globals=cleanVariables(stage.variables);
 const sprites=stage.sprites.map(raw=>{
  if(!raw||!costumes.has(raw.asset)||!Array.isArray(raw.scripts))throw Error('Не удалось прочитать объект «'+text(raw?.name||raw?.asset,60)+'»');
  const spatial=data.mode==='3d'&&data.space;const s=sprite(raw.asset,number(raw.x,0,spatial?-120000:-240,spatial?120000:240),number(raw.y,0,spatial?-120000:-135,spatial?120000:135),customAssets);if(spatial&&raw.world)s.world=worldObject(raw.world);s.id=uniqueId(raw.id);s.size=number(raw.size,100,10,250);s.name=text(raw.name,30)||s.name;
  s.angle=number(raw.angle,0,-360,360);s.opacity=number(raw.opacity,100,0,100);s.tempo=number(raw.tempo,100,10,300);s.visible=raw.visible!==false;s.pose=Object.hasOwn(poses,raw.pose)?raw.pose:'idle';
  s.rotation=['all','flip','fixed'].includes(raw.rotation)?raw.rotation:'all';
  for(const key of Object.values(modelAxes))if(raw[key]!==undefined)s[key]=number(raw[key],0,-180,180);
  if(raw.modelDepth!==undefined)s.modelDepth=number(raw.modelDepth,0,spatial?-120000:-MODEL_DEPTH_LIMIT,spatial?120000:MODEL_DEPTH_LIMIT);
  s.wardrobe=Array.isArray(raw.wardrobe)?[...new Set([...raw.wardrobe.filter(id=>costumes.has(id)),raw.asset])]:[raw.asset];
  locals=cleanVariables(raw.variables);s.variables=[...locals.values()];
  s.scripts=raw.scripts.map(stack=>{
   if(!Array.isArray(stack)||!stack.length||stack.slice(1).some(v=>isHat(v?.type)))throw Error('Событие внутри сценария');
   const list=stack.map(v=>clean(v,0)),position=validId(stack[0].id)&&raw.positions?.[stack[0].id];
   if(position)s.positions[list[0].id]={x:number(position.x,36,0,50000),y:number(position.y,36,0,50000)};
   return list;
  });return s;
 });
 return {sceneKey:uniqueId(stage.sceneKey),sceneTitle:text(stage.sceneTitle,50).trim()||'Сцена 1',background:stage.background,sprites,variables:[...globals.values()]};
 }
 const current=cleanScene(data);
 const scenes=(Array.isArray(data.scenes)?data.scenes.slice(0,19):[]).map(cleanScene);
 const order=new Set([current,...scenes].map(scene=>scene.sceneKey)),sceneOrder=[];
 if(Array.isArray(data.sceneOrder))for(const key of data.sceneOrder.slice(0,20))if(order.delete(key))sceneOrder.push(key);
 sceneOrder.push(...order);
 return {version:1,id:uid(),...(typeof data.cover==='string'&&data.cover.length<700000&&/^data:image\/(jpeg|webp|png);base64,[A-Za-z0-9+/]+=*$/.test(data.cover)?{cover:data.cover}:{}),hud:['large','off'].includes(data.hud)?data.hud:'normal',hudNames:text(data.hudNames,512),mode:data.mode==='3d'?'3d':'2d',assetScope:data.assetScope==='project'?'project':'all',title:/^orbiz$/i.test(data.title)?ORBIZ:text(data.title,64)||'Мой проект',...current,scenes,sceneOrder,customAssets,sounds,...(data.mode==='3d'&&data.space?{space:worldSettings(data.space)}:{}),
  removedAssets:Array.isArray(data.removedAssets)?[...new Set(data.removedAssets.filter(id=>Object.keys(assetKinds).some(kind=>assets(kind,customAssets).some(v=>v.id===id))))]:[]};
}


;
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

;
'use strict';

const soundFormats={mp3:'mpeg',wav:'wav',ogg:'ogg',oga:'ogg',opus:'ogg',m4a:'mp4',aac:'aac',webm:'webm',flac:'flac'};
const MAX_MEDIA_BYTES=24e6;
const MAX_SOUND_BYTES=4e6;
function validSoundSource(src){
  return typeof src==='string'&&src.length<MAX_SOUND_BYTES*1.35&&/^data:audio\/(?:mpeg|wav|ogg|mp4|aac|webm|flac);base64,[A-Za-z0-9+/=]+$/.test(src);
}
async function decodeSound(context,source){
  const bytes=typeof source==='string'?await (await fetch(source)).arrayBuffer():source;
  return context.decodeAudioData(bytes);
}
const clips=new Set();
function stopPreviews(){
  for(const audio of clips)audio.pause();
  clips.clear();
}
function previewSound(sound){
  stopPreviews();
  const audio=new Audio(sound.src);
  clips.add(audio);
  audio.onended=()=>clips.delete(audio);
  audio.play().catch(()=>{clips.delete(audio);toast('Не удалось воспроизвести «'+sound.name+'»')});
}
function renderSoundLibrary(){
  const grid=$('libraryCards');grid.replaceChildren();
  for(const sound of p.sounds){
    const tile=document.createElement('div');tile.className='asset-box sound-asset';
    const preview=actionButton(sound.name,()=>previewSound(sound),'asset-card sound-card','play');
    preview.title='Прослушать · '+sound.name;
    const meta=document.createElement('small');meta.textContent=sound.duration.toFixed(1)+' с';
    const remove=iconButton('Удалить '+sound.name,'trash',()=>removeSound(sound));
    remove.className='asset-remove';
    tile.append(preview,meta,remove);grid.append(tile);
  }
  if(p.sounds.length)return;
  const empty=document.createElement('p');empty.className='empty-script';
  empty.textContent='Загрузите звук, чтобы использовать его в блоках.';
  grid.append(empty);
}
function removeSound(sound){
  confirmAction('Удалить «'+sound.name+'»?','Блоки, которые используют этот звук, замолчат. Действие можно отменить.',()=>{
    before();stopPreviews();p.sounds=p.sounds.filter(item=>item!==sound);
    allBlocks(b=>{if(b.params.clip===sound.id)b.params.clip=''});
    changed();
  });
}
let loadingSounds=false;
function wireSounds(){
  $('soundInput').onchange=async e=>{
    const files=[...e.target.files],project=p.id;
    const imported=[];
    let skipped=0,context;
    e.target.value='';
    if(!files.length||loadingSounds)return;
    loadingSounds=true;
    try{
      context=new AudioContext();
      for(const file of files.slice(0,20)){
        try{
          const extension=file.name.split('.').at(-1).toLowerCase(),format=soundFormats[extension];
          if(!format||file.size>MAX_SOUND_BYTES)throw Error('Формат или размер');
          const buffer=await decodeSound(context,await file.arrayBuffer());
          if(!Number.isFinite(buffer.duration)||buffer.duration>90)throw Error('Слишком длинный звук');
          const src=await new Promise((resolve,reject)=>{
            const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(reader.error);
            reader.readAsDataURL(new Blob([file],{type:'audio/'+format}));
          });
          imported.push({id:'sound-'+uid(),name:file.name.replace(/\.[^.]+$/,'').slice(0,60)||'Звук',duration:buffer.duration,src});
        }catch{skipped++}
      }
    }catch{skipped+=files.length}
    finally{
      if(context)await context.close().catch(()=>{});
      loadingSounds=false;
    }
    if(p.id!==project)return;
    let used=[...p.sounds,...p.customAssets].reduce((sum,item)=>sum+mediaBytes(item),0);
    const accepted=imported.filter(sound=>{
      if(used+sound.src.length>MAX_MEDIA_BYTES)return false;
      used+=sound.src.length;return true;
    }).slice(0,50-p.sounds.length);
    skipped+=imported.length-accepted.length+Math.max(0,files.length-20);
    if(!accepted.length){toast('Звук не загружен. Проверьте формат, размер и длительность файла.');return}
    before();p.sounds=[...p.sounds,...accepted];changed();
    toast('Загружено: '+accepted.length+(skipped?' · пропущено: '+skipped:''));
  };
}


;
'use strict';
const worldCategories={player3:'Игрок',camera3:'Камера',light3:'Освещение',physics3:'Физика',motion3:'3D-движение',material3:'Материалы',particles3:'Частицы',npc3:'NPC'};
Object.assign(categories,worldCategories);
const worldShapes={group:'Группа',box:'Куб',sphere:'Сфера',cylinder:'Цилиндр',capsule:'Капсула',plane:'Плоскость',terrain:'Ландшафт',model:'Модель'};
const cameraModes={third:'От третьего лица',first:'От первого лица',top:'Сверху',iso:'Изометрия',free:'Свободная',follow:'Следование'};
const bodyTypes={fixed:'Статическое',dynamic:'Динамическое',sensor:'Триггер',off:'Без коллизий'};
const onOff=choice('enabled','yes',{yes:'вкл',no:'выкл'});
const colorField=color=>field('color',color);
const n3=(v,min=0,max=1000)=>field('n',v,min,max);
Object.assign(definitions,{
 playerCreate:['player3','Сделать этот объект игроком'],
 playerWalk:['player3','Управление WASD',onOff],playerSpeed:['player3','Скорость ходьбы, м/с',n3(4)],
 playerSprint:['player3','Бег на Shift, м/с',n3(8)],playerJump:['player3','Прыжок на Space, м/с',n3(6)],
 playerCrouch:['player3','Приседание на C',onOff],playerHealth:['player3','Задать здоровье',n3(100,1)],
 playerDamage:['player3','Получить урон',n3(10)],playerSpawn:['player3','Вернуться на точку появления'],
 playerClips:['player3','Анимации: ожидание',field('idle','Idle'),'ходьба',field('walk','Walk'),'бег',field('run','Run'),'прыжок',field('jump','Jump')],
 viewMode:['camera3','Камера объекта',choice('mode','third',cameraModes)],viewRange:['camera3','Дистанция камеры',n3(7,.5,80)],
 viewSpeed:['camera3','Чувствительность мыши',n3(1,.1,5)],
 lightSource:['light3','Прикрепить свет',choice('kind','point',{point:'Точка',spot:'Прожектор',sun:'Солнце'}),colorField('#fff1cd'),'яркость',n3(5),'радиус',field('radius',18,1,200)],
 daylight:['light3','Время суток',choice('time','day',{day:'День',night:'Ночь'})],
 skyColor:['light3','Цвет неба',colorField('#accddb')],mist:['light3','Туман',colorField('#bad2dd'),'плотность',n3(.015,0,.2)],
 ambient3:['light3','Общий свет',colorField('#ffffff'),'яркость',n3(1.5)],
 body3:['physics3','Тело',choice('kind','fixed',bodyTypes)],gravity3:['physics3','Гравитация объекта',onOff],
 mass3:['physics3','Масса, кг',n3(1,.01)],friction3:['physics3','Трение',n3(.6,0,2)],bounce3:['physics3','Упругость',n3(.2,0,1)],
 force3:['physics3','Приложить',choice('kind','impulse',{impulse:'Импульс',force:'Постоянную силу'}),'X',field('x',0,-1000,1000),'Y',field('y',5,-1000,1000),'Z',field('z',0,-1000,1000)],
 contact3:['physics3','Если касаюсь объекта',field('target','Земля')],near3:['physics3','Если расстояние до',field('target','Игрок'),'меньше, м',n3(3)],
 surface3:['material3','Материал',colorField('#719aab'),'металл',field('metal',.1,0,1),'шероховатость',field('rough',.6,0,1)],
 glow3:['material3','Свечение',colorField('#ffaf60'),'яркость',n3(1,0,10)],
 burst3:['particles3','Испустить частицы',colorField('#ffbc77'),'количество',n3(24,1,200)],
 chase3:['npc3','Следовать за',field('target','Игрок'),'скорость, м/с',n3(2,0,30)],
 flyChase:['npc3','Летающий NPC. Цель',field('target','@player'),'скорость, м/с',n3(3,.1,30),'дистанция, м',field('distance',2,.25,40)]
});
containers.add('contact3');containers.add('near3');
function worldObject(raw={}){
 const shape=Object.hasOwn(worldShapes,raw.shape)?raw.shape:'box';
 const bounded=(v,d,min,max)=>Number.isFinite(+v)?limit(+v,min,max):d;
 return {shape,...(['drone','gate','resident','pilot','window','ridge'].includes(raw.role)?{role:raw.role}:{}),color:/^#[0-9a-f]{6}$/i.test(raw.color)?raw.color:'#729eae',
  scale:['x','y','z'].map((_,i)=>bounded(raw.scale?.[i],1,.025,150)),
  body:Object.hasOwn(bodyTypes,raw.body)?raw.body:'fixed',parent:String(raw.parent||'').slice(0,90),
  ...(raw.utility===true?{utility:true}:{}),
  ...(raw.skin===true?{skin:true}:{}),
  ...(raw.cameraHands===true?{cameraHands:true}:{}),
  ...(raw.pursuit===true?{pursuit:true}:{}),
  metal:bounded(raw.metal,.04,0,1),rough:bounded(raw.rough,.72,0,1)};
}
function worldSettings(raw={}){
 const vector=v=>Array.isArray(v)&&v.length===3&&v.every(Number.isFinite)?v.map(n=>limit(n,-10000,10000)):null;return {...(['signal','escape'].includes(raw.mission)?{mission:raw.mission}:{}),eye:vector(raw.eye),look:vector(raw.look),projection:raw.projection==='ortho'?'ortho':'perspective',
 camera:Object.hasOwn(cameraModes,raw.camera)?raw.camera:'third',
 distance:limit(Number(raw.distance)||7,.5,80),sky:/^#[0-9a-f]{6}$/i.test(raw.sky)?raw.sky:'#b8d9e7'};
}
function primitive(shape,name,x,y,z,scale,color){
 const s=sprite('mira',x*12,y*12);s.name=name;s.modelDepth=z*12;
 s.world=worldObject({shape,scale,color});return s;
}

for(const type of ['modelMove','modelPosition','modelTurn','modelOrient','modelGlide','modelSpin','modelTransform','modelTimeline','modelKeyframe']){const alias='space_'+type;const parts=definitions[type].slice(1).map(f=>{if(typeof f!=='object')return f;const distance=['x','y','z'].includes(f.key)||(f.key==='n'&&['modelPosition','modelMove','modelGlide'].includes(type));return distance?field(f.key,f.value/12,-10000,10000):f});definitions[alias]=['motion3',...parts,...(/Move|Position|Glide|Transform|Keyframe/.test(type)?['(метры)']:[])];if(containers.has(type))containers.add(alias)}

;
'use strict';
Object.assign(worldCategories,{vehicle3:'Транспорт',market3:'Магазин',score3:'Награды'})
Object.assign(categories,worldCategories)
{
 const num=(key,n,max=10000,min=0)=>field(key,n,min,max)
 Object.assign(definitions,{
  sceneReady3:['events','при сборке 3D-сцены'],
  impact3:['events','при столкновении транспорта'],
  vehicle3:['vehicle3','Этот объект — транспорт','скорость',num('speed',14,60,1),'торможение',num('brake',5,20,1)],
  seat3:['vehicle3','Этот объект — пилот'],
  prefab3:['vehicle3','Внешность объекта',choice('kind','box',{box:'Базовая',skip:'Только в редакторе',house:'Дом',small:'Малый дом',car:'Авто',toy:'Игрушка',tower:'Башня',hall:'Ангар'})],
  scenery3:['vehicle3','Добавить',choice('pack','streets',{streets:'Улицы и парк',room:'Квартиру',people:'Прохожих'})],
  bind3:['vehicle3','Удерживать',choice('code','KeyW',{...keys,Space:'Пробел',ShiftLeft:'Левый Shift',ShiftRight:'Правый Shift'}),'→',choice('action','KeyW',{KeyW:'Вперёд',KeyS:'Назад',KeyA:'Влево',KeyD:'Вправо',Space:'Вверх',KeyC:'Вниз',KeyQ:'Крен влево',KeyR:'Крен вправо',ShiftLeft:'Ускорение'})],
  purchase3:['events','после покупки в магазине'],
  credit3:['market3','Изменить баланс на',num('delta',1,1e6,-1e6)],
  update3:['market3','Применить купленную модель и улучшения'],
  prompt3:['vehicle3','Подсказка',field('text','Готово')],
  steer3:['vehicle3','Полёт по взгляду · отклик',num('response',6.5,20,1),'крен',num('roll',4.6,12),'ускорение ×',num('boost',1.38,3,1)],
  arena3:['vehicle3','Граница X',num('x',79,500,2),'Z',num('z',87,500,2),'потолок',num('height',56,400,2),'удар',num('hard',4,80)],
  switch3:['vehicle3','Передать управление пилот ↔ транспорт'],
  lens3:['vehicle3','Переключить камеру'],
  wobble3:['vehicle3','Переключить качание'],
  restore3:['vehicle3','Восстановить сцену и позиции'],
  inspect3:['vehicle3','Показывать цену под прицелом',onOff],
  shop3:['market3','Открыть магазин'],
  bank3:['market3','На старте монет',num('coins',15,1e6),'запас',num('stock',1,99),'ремонт, с',num('wait',15,600)],
  product3:['market3','Модель',field('label','Мини'),'класс',num('rank',1,99,1),'цена',num('cost',10,1e6,1),'скорость +',num('extra',0,50)],
  style3:['market3','Вид модели',num('slot',1,32,1),'корпус',num('skin',1,8,1),field('color','#2ddac9'),'масштаб',num('scale',.6,2,.25)],
  room3:['market3','Интерьер',field('label','Студия'),'цена',num('cost',140,1e6,1),'описание',field('info','Неон')],
  upgrade3:['market3','Апгрейд',choice('stat','speed',{speed:'Скорость',stop:'Торможение',income:'Доход, %'}),'шаг',num('step',2.5,100),'цена',num('price',105,1e6,1),'уровней',num('cap',5,5,1)],
  prize3:['score3','Объект содержит',field('match','Дерево'),'класс',num('rank',1,99,1),'монеты',num('coins',14,1e6)],
  scored3:['score3','Если режим с наградами'],
  enough3:['score3','Если хватает класса для объекта'],
  spend3:['score3','Списать одну модель'],
  pay3:['score3','Начислить награду за объект'],
  break3:['score3','Разобрать объект на части'],
  flash3:['score3','Вспышка при неудаче'],
  home3:['score3','Вернуть на старт через',num('sec',.92,10,.05),'с']
 })
 containers.add('scored3');containers.add('enough3')
}
function usesVehicle3(project){
 return project?.mode==='3d'&&project.space&&project.sprites.some(s=>s.scripts.some(stack=>stack[0]?.type==='sceneReady3'))
}

;
'use strict';

const smoothStep=t=>t*t*(3-2*t);
const wrapDegrees=angle=>((angle+180)%360+360)%360-180;

class Runtime {
  constructor(update,onBlock,hooks={}){
    this.update=update;
    this.onBlock=onBlock;
    this.hooks=hooks;
    this.jobs=new Map();this.sustained=new Map();
    this.stepWaiters=new Set();
    this.keys=new Set();
    this.actors=[];
    this.voices=new Set();
    this.decoded=new Map();
    this.active=false;
    this.paused=false;
    this.watch=new Map();
    this.mouse={x:0,y:0,down:false};
  }
  reset(project){
    this.hooks.worldReset?.();this.stop();
    this.variables=new Map(project.variables.map(v=>[v.name,structuredClone(v.value)]));
    this.watch=new Map(project.variables.filter(v=>v.watch).map(v=>[v.name,{name:v.name}]));
    this.bpm=120;this.paper=null;this.hyper=false;this.inkVisible=true;this.images=new Map();this.buffers=new Map();this.spatial=!!project.space&&project.mode==='3d';this.background=project.background;
    this.sceneKey=project.sceneKey;
    this.sceneTitle=project.sceneTitle;
    this.backdrops=Object.keys(backdropOptions(project.customAssets,project.removedAssets));
    this.costumes=new Map([...assets('characters',project.customAssets),...assets('props',project.customAssets)].map(v=>[v.id,v.name]));
    this.models=new Set(project.customAssets.filter(asset=>asset.glb).map(asset=>asset.id));
    this.sounds=project.sounds||[];
    this.actors=project.sprites.map(s=>({...s,locals:new Map((s.variables||[]).map(v=>[v.name,structuredClone(v.value)])),
      facing:1,speech:'',volume:.45,pan:0,pen:false,penColor:'#21c997',penWidth:3}));
    this.procedures=new Map();
    for(const sprite of this.actors){
      for(const v of sprite.variables||[])if(v.watch)this.watch.set(sprite.id+'\0'+v.name,{name:v.name,actorId:sprite.id});
      for(const list of sprite.scripts){
        const head=list[0];
        if(head.type!=='define')continue;
        const name=head.params.label.trim().toLowerCase();
        if(name&&!this.procedures.has(name))this.procedures.set(name,list);
      }
    }
    this.resetTimer();
    this.answer='';
    this.hooks.reset?.();
    this.update();
  }
  stopSounds(){
    for(const voice of this.voices)try{voice.stop()}catch{}
    this.voices.clear();this.sustained.clear();
  }
  stop(){
    this.active=false;this.paused=false;
    for(const {controller} of this.jobs.values())controller.abort();
    this.jobs.clear();this.keys.clear();this.mouse.down=false;this.stopSounds();
    for(const sprite of this.actors)sprite.speech='';
    this.onBlock(null);
    this.update();
  }
  start(project,paused=false,arrival){
    this.reset(project);
    this.activate(paused);
    const tasks=this.trigger('start',undefined,arrival?.payload);
    if(arrival)this.trigger('sceneEnter',undefined,arrival.payload);
    this.update();
    return tasks;
  }
  activate(paused=false,watch=true){
    this.active=true;this.paused=paused;
    if(paused)this.timerPausedAt=performance.now();
    if(watch)for(const sprite of this.actors)this.watchConditions(sprite);
    try{
      this.audio??=new AudioContext();
      if(this.audio.state==='suspended')this.audio.resume().catch(()=>{});
    }catch{}
  }
  trigger(type,detail,payload,target){
    if(!this.active)return [];
    const tasks=[];
    for(const sprite of [...this.actors])for(const script of sprite.scripts){
      const {type:head,params}=script[0];
      if((target&&sprite.id!==target)||head!==type||(type==='receive'&&params.message!==detail)||(type==='key'&&params.key!==detail)||
          (['click','cloneStart'].includes(type)&&sprite.id!==detail))continue;
      const task=this.startTask(sprite,script,payload);
      if(task)tasks.push(task);
    }
    return tasks;
  }
  watchConditions(sprite){
    for(const script of sprite.scripts){
      const head=script[0];
      if(!['whenValue','whenFalse'].includes(head.type))continue;
      this.runJob(sprite,sprite.id+'\0when:'+head.id,async(signal,frame)=>{
        let previous=head.type==='whenFalse'?null:false;
        while(!signal.aborted){
          if(!this.paused){
            const expr=head.expr?.condition;
            const now=truth(expr?await evaluateExpression(expr,this,sprite,frame,signal):literal(head.params.condition));
            if((head.type==='whenFalse'?previous&&!now:now&&!previous)&&!signal.aborted)this.startTask(sprite,script);
            previous=now;
          }
          await this.pause(45,signal);
        }
      });
    }
  }
  startTask(sprite,script,payload,offset=1){
    const key=sprite.id+'\0'+script[0].id;
    return this.runJob(sprite,key,(signal,frame)=>this.sequence(script.slice(offset),sprite,signal,frame),payload);
  }
  runJob(sprite,key,action,payload){
    if(this.jobs.has(key)||this.jobs.size>=300)return;
    const controller=new AbortController();
    const frame={values:new Map(),depth:0,payload,task:key};
    this.jobs.set(key,{controller,sprite});
    return action(controller.signal,frame).catch(error=>{
      if(error instanceof ProcedureResult)return error.value;
      if(!['AbortError','EndScript'].includes(error.name))this.hooks.error?.(error.message);
    }).finally(()=>{
      if(this.jobs.get(key)?.controller!==controller)return;
      this.jobs.delete(key);
      this.onBlock(null,key);
      this.update();
    });
  }
  store(sprite,frame,name){
    return frame.values.has(name)?frame.values:sprite.locals.has(name)?sprite.locals:this.variables;
  }
  read(sprite,frame,name){return this.store(sprite,frame,name).get(name)}
  write(sprite,frame,name,value){this.store(sprite,frame,name).set(name,value)}
  async callProcedure(name,argv,sprite,outer,signal){
    const ref=isReference(name)&&['procedure','lambda'].includes(name.kind)?name:null;
    const label=valueText(ref??name).trim();
    if(outer.depth>=60)throw Error('Слишком много вложенных вызовов');
    const values=new Map((ref?.bindings??[]).map(([name,value])=>[name,structuredClone(value)]));
    const frame={...outer,values,depth:outer.depth+1};
    if(ref?.kind==='lambda'){
      values.set(ref.key,argv[0]??0);
      return evaluateExpression(ref.expression,this,sprite,frame,signal);
    }
    const proc=this.procedures.get(label.toLowerCase());
    if(!proc)throw Error('Не найден блок «'+label+'»');
    for(let i=0;i<3;i++){
      const key=proc[0].params['p'+(i+1)].trim();
      if(key)values.set(key,argv[i]??0);
    }
    try{await this.sequence(proc.slice(1),sprite,signal,frame)}
    catch(error){if(error instanceof ProcedureResult)return error.value;throw error}
    return 0;
  }
  setPaused(next){
    if(next===this.paused)return;
    const now=performance.now();
    if(next)this.timerPausedAt=now;
    else if(this.timerPausedAt!==null){
      this.timerStarted+=now-this.timerPausedAt;
      this.timerPausedAt=null;
    }
    this.paused=next;
    if(!next)for(const release of this.stepWaiters)release();
    this.update();
  }
  resetTimer(){
    this.timerStarted=performance.now();
    this.timerPausedAt=this.paused?this.timerStarted:null;
  }
  timerSeconds(){return ((this.timerPausedAt??performance.now())-this.timerStarted)/1000}
  step(){this.stepWaiters.values().next().value?.()}
  gate(signal){
    if(signal.aborted)return Promise.reject(new DOMException('','AbortError'));
    if(!this.paused)return Promise.resolve(false);
    return new Promise((resolve,reject)=>{
      const release=()=>{this.stepWaiters.delete(release);signal.removeEventListener('abort',cancel);resolve(this.paused)};
      const cancel=()=>{this.stepWaiters.delete(release);reject(new DOMException('','AbortError'))};
      this.stepWaiters.add(release);
      signal.addEventListener('abort',cancel,{once:true});
    });
  }
  pause(ms,signal){
    return new Promise((resolve,reject)=>{
      if(signal.aborted){reject(new DOMException('','AbortError'));return}
      const cancel=()=>{clearTimeout(timer);reject(new DOMException('','AbortError'))};
      const timer=setTimeout(()=>{signal.removeEventListener('abort',cancel);resolve()},Math.max(4,ms));
      signal.addEventListener('abort',cancel,{once:true});
    });
  }
  async animate(seconds,signal,stepping,apply){
    const duration=seconds*1000;
    let elapsed=0,previous=performance.now();
    while(!signal.aborted){
      const now=performance.now();
      if(!this.paused||stepping)elapsed+=now-previous;
      previous=now;
      const progress=duration?Math.min(1,elapsed/duration):1;
      apply(progress);
      this.update();
      if(progress===1)return;
      await this.pause(16,signal);
    }
  }
  tick(dt){
    if(!this.active||this.paused)return;
    for(const sprite of this.actors){
      if(!sprite.drive)continue;
      const down=(key,arrow)=>(sprite.drive.scheme!=='arrows'&&this.keys.has(key))||
        (sprite.drive.scheme!=='wasd'&&this.keys.has(arrow));
      const x=Number(down('KeyD','ArrowRight'))-Number(down('KeyA','ArrowLeft'));
      const y=Number(down('KeyW','ArrowUp'))-Number(down('KeyS','ArrowDown'));
      if(!x&&!y){if(sprite.walking)sprite.pose=sprite.restPose;sprite.walking=false;continue}
      if(!sprite.walking)sprite.restPose=sprite.pose;
      sprite.walking=true;sprite.pose='walk';if(x)sprite.facing=x;
      const step=sprite.drive.speed*limit(dt,0,.06)/Math.hypot(x,y);
      this.move(sprite,limit(sprite.x+x*step,-230,230),limit(sprite.y+y*step,-133,132));
      if(sprite.speech)this.update();
    }
  }
  move(sprite,x,y){
    const oldX=sprite.x,oldY=sprite.y;
    sprite.x=this.spatial?limit(x,-120000,120000):limit(x,-240,240);sprite.y=this.spatial?limit(y,-120000,120000):limit(y,-135,135);
    if(sprite.pen&&(sprite.x!==oldX||sprite.y!==oldY))this.hooks.line?.(sprite,oldX,oldY);
  }
  clone(base){
    if(this.actors.length>=150||!base?.scripts)return;
    const sprite={...base,id:uid(),temporary:true,speech:'',speechToken:null,locals:structuredClone(base.locals)};
    this.actors.push(sprite);
    this.watchConditions(sprite);
    this.trigger('cloneStart',sprite.id);
    return sprite;
  }
  removeClone(sprite){
    if(!sprite.temporary)return;
    this.sustained.get(sprite.id)?.stop();this.actors=this.actors.filter(other=>other!==sprite);
    for(const job of this.jobs.values())if(job.sprite===sprite)job.controller.abort();
    for(const [key,watch] of this.watch)if(watch.actorId===sprite.id)this.watch.delete(key);
  }
  async tone(sprite,hz,duration,wave,signal){
    if(this.audio&&sprite.volume>0){
      const ctx=this.audio,osc=ctx.createOscillator(),gain=ctx.createGain(),now=ctx.currentTime;
      osc.type=wave;osc.frequency.value=hz;
      gain.gain.setValueAtTime(.12*sprite.volume,now);
      gain.gain.linearRampToValueAtTime(0,now+duration);
      osc.connect(gain);const pan=this.connectOutput(gain,sprite.pan);
      this.voices.add(osc);
      const cancel=()=>{try{osc.stop()}catch{}};
      signal.addEventListener('abort',cancel,{once:true});
      osc.onended=()=>{signal.removeEventListener('abort',cancel);this.voices.delete(osc);gain.disconnect();pan?.disconnect();osc.disconnect()};
      osc.start();osc.stop(now+duration);
    }
    await this.pause(duration*1000,signal);
  }
  connectOutput(gain,panValue){
    if(!this.audio.createStereoPanner){gain.connect(this.audio.destination);return null}
    const pan=this.audio.createStereoPanner();
    pan.pan.value=panValue;gain.connect(pan);pan.connect(this.audio.destination);return pan;
  }
  findSound(value){
    const key=valueText(value);
    return this.buffers.get(key)||this.sounds?.find(sound=>sound.id===key||sound.name===key);
  }
  async playClip(sprite,value,wait,signal,rate=1,sampleRate=0){
    const clip=this.findSound(value);
    if(!clip||!this.audio||sprite.volume===0)return;
    const ctx=this.audio;
    let buffer;
    if(this.buffers.has(clip.id)){
     buffer=ctx.createBuffer(1,clip.data.length,clip.rate);buffer.copyToChannel(Float32Array.from(clip.data),0);
    }else{
    let task=this.decoded.get(clip.src);
    if(!task){
      task=decodeSound(ctx,clip.src);
      this.decoded.set(clip.src,task);
      if(this.decoded.size>8)this.decoded.delete(this.decoded.keys().next().value);
    }
    try{buffer=await task}catch{this.decoded.delete(clip.src);throw Error('Не удалось открыть «'+clip.name+'»')}
    }
    if(signal.aborted)throw new DOMException('','AbortError');
    if(sampleRate)rate=sampleRate/buffer.sampleRate;
    const source=ctx.createBufferSource(),gain=ctx.createGain();
    source.buffer=buffer;source.playbackRate.value=rate;gain.gain.value=sprite.volume;
    source.connect(gain);const pan=this.connectOutput(gain,sprite.pan);this.voices.add(source);
    const ended=new Promise(resolve=>{
      const cancel=()=>{try{source.stop()}catch{}};
      signal.addEventListener('abort',cancel,{once:true});
      source.onended=()=>{signal.removeEventListener('abort',cancel);this.voices.delete(source);source.disconnect();gain.disconnect();pan?.disconnect();resolve()};
    });
    source.start();
    if(wait)await ended;
  }
  async sequence(list,sprite,signal,frame){
    for(const block of list){
      const stepping=await this.gate(signal);
      this.onBlock(block.id,frame.task);
      const p={...block.params};
      const evaluate=async field=>{
        const expression=block.expr?.[field.key],ref=block.refs?.[field.key],numeric=typeof field.value==='number';
        if(expression){
          const value=await evaluateExpression(expression,this,sprite,frame,signal);
          return numeric?limit(finite(value),field.min,field.max):field.valueInput?value:valueText(value);
        }
        if(numeric&&ref)return limit(finite(this.read(sprite,frame,ref)),field.min,field.max);
        return field.valueInput?literal(p[field.key]):p[field.key];
      };
      const fields=definitions[block.type].filter(f=>typeof f==='object');
      for(const field of fields)if(field.key!=='condition'&&(field.valueInput||block.expr?.[field.key]||block.refs?.[field.key]))p[field.key]=await evaluate(field);
      if(signal.aborted)throw new DOMException('','AbortError');
      const condition=()=>evaluate(fields.find(f=>f.key==='condition'));
      await this.command(block,p,sprite,signal,frame,condition,stepping);
      if(frame.fast&&!this.paused){
        if(performance.now()-frame.fast.last<8)continue;
        frame.fast.last=performance.now();
      }
      this.update();
      await this.pause(this.paused||frame.fast?0:12,signal);
    }
  }
  async command(block,p,a,signal,frame,condition,stepping){
    const run=body=>this.sequence(body,a,signal,frame);
    const read=name=>this.read(a,frame,name);
    const set=(name,value)=>this.write(a,frame,name,value);
    const move=(x,y)=>this.move(a,x,y);
    const atEdge=()=>Math.abs(a.x)>=220||a.y<=-125||a.y>=115;
    const pause=ms=>this.pause(ms,signal);
    const yieldLoop=()=>!frame.fast?pause(16):performance.now()-frame.fast.last>=8?pause(0).then(()=>{frame.fast.last=performance.now()}):undefined;
    if(this.spatial&&Object.hasOwn(worldCategories,definitions[block.type][0])&&definitions[block.type][0]!=='motion3'){
      await this.hooks.worldCommand?.(block.type,p,a,()=>run(block.body),signal);return;
    }
    if(block.type.startsWith('space_')){block={...block,type:block.type.slice(6)};p={...p};for(const key of ['x','y','z'])if(key in p)p[key]*=12;if(['modelMove','modelPosition','modelGlide'].includes(block.type))p.n*=12}
    switch(block.type){
      case 'sampleRate':await this.playClip(a,p.sound,true,signal,1,p.n);break;
      case 'mixCanvas':printOnSprite(this,a,targetActor(this,a,p.target),p.blend);break;
      case 'flagChange':this[p.feature==='hyper'?'hyper':'inkVisible']=p.setting==='on';break;
      case 'turnLeft':a.angle=(a.angle-p.n)%360;break;
      case 'setBubble':case 'think':case 'thinkFor':{
        const token=uid();a.speechToken=token;
        const phrase=valueText(p.text).slice(0,500);
        a.speech=block.type==='setBubble'||!phrase?phrase:'💭 '+phrase;
        if(block.type==='thinkFor'){this.update();await pause(p.sec*1000);if(a.speechToken===token)a.speech=''}
        break;
      }
      case 'effectSet':case 'effectChange':{
        const k=p.effect,f={hue:0,brightness:0,contrast:0,saturation:0,invert:0,ghost:0,...a.effects};
        const v=finite(p.n)+(block.type==='effectChange'?f[k]:0);
        f[k]=k==='hue'?v%360:['invert','ghost'].includes(k)?limit(v,0,100):limit(v,-100,400);
        a.effects=f;break;
      }
      case 'effectsOff':a.effects=null;break;
      case 'layerBack':{
        const i=this.actors.indexOf(a);
        if(i>0){this.actors.splice(i,1);this.actors.splice(Math.max(0,i-Math.trunc(p.n)),0,a)}
        break;
      }
      case 'tempoSet':case 'tempoAdd':this.bpm=limit(p.n+(block.type==='tempoAdd'?this.bpm:0),20,400);break;
      case 'instrument':a.instrument=p.wave;break;
      case 'musicRest':await pause(60000*p.beats/this.bpm);break;
      case 'musicNote':await this.tone(a,440*2**((limit(p.n,0,127)-69)/12),60*p.beats/this.bpm,a.instrument||'sine',signal);break;
      case 'panAdd':a.pan=limit(a.pan+p.n/100,-1,1);break;
      case 'playRate':await this.playClip(a,p.sound,true,signal,limit(p.n,.1,4));break;
      case 'holdTone':case 'releaseTone':{
        const old=this.sustained.get(a.id);
        if(old){try{old.stop()}catch{}this.sustained.delete(a.id)}
        if(block.type==='releaseTone'||!this.audio)break;
        const osc=this.audio.createOscillator(),gain=this.audio.createGain();
        osc.type=a.instrument||'sine';osc.frequency.value=limit(p.n,20,18000);
        gain.gain.value=.08*a.volume;osc.connect(gain);const pan=this.connectOutput(gain,a.pan);
        this.voices.add(osc);this.sustained.set(a.id,osc);
        osc.onended=()=>{if(this.sustained.get(a.id)===osc)this.sustained.delete(a.id);this.voices.delete(osc);gain.disconnect();pan?.disconnect();osc.disconnect()};
        osc.start();break
      }
      case 'brushAdd':a.penWidth=limit(a.penWidth+p.n,1,100);break;
      case 'brushSet':case 'brushChange':a.penColor=channelValue(a.penColor,p.channel,p.n,block.type==='brushChange');break;
      case 'paperSet':case 'paperChange':this.paper=channelValue(this.paper||'#000000',p.channel,p.n,block.type==='paperChange');break;
      case 'paperColor':if(/^#[0-9a-f]{6}$/i.test(valueText(p.color)))this.paper=valueText(p.color);break;
      case 'inkText':case 'inkFill':drawInk(strokes.canvas,a,block.type,p);break;
      case 'eraseVariable':{
        const name=p.name.trim();
        if(frame.values.has(name))frame.values.delete(name);
        else if(a.locals.has(name)){a.locals.delete(name);this.watch.delete(a.id+'\0'+name)}
        else{this.variables.delete(name);this.watch.delete(name)}
        break
      }
      case 'stopOthers':for(const [id,job] of this.jobs)if(id!==frame.task&&job.sprite===a)job.controller.abort();break;
      case 'spawnTask':{
        const id=a.id+'\0'+uid();
        const job=this.runJob(a,id,(s,f)=>this.callProcedure(p.procedure,sequenceValue(p.arguments),a,f,s),frame.payload);
        set(p.name,job?encodeURIComponent(id):'');break
      }
      case 'haltTask':for(const [id,job] of this.jobs)if(encodeURIComponent(id)===valueText(p.task))job.controller.abort();break;
      case 'atomic':{
        const previous=frame.fast;
        frame.fast=previous||{last:performance.now()};
        try{await run(block.body)}finally{frame.fast=previous}
        break
      }

      case 'drive':a.drive={scheme:p.scheme,speed:p.speed};break;
      case 'face':a.angle=p.n;break;
      case 'rotateStyle':a.rotation=p.rotation;break;
      case 'opacity':a.opacity=p.n;break;
      case 'tempo':a.tempo=p.n;break;
      case 'move':{const r=a.angle*Math.PI/180;move(a.x+Math.cos(r)*p.n,a.y-Math.sin(r)*p.n);break}
      case 'turn':a.angle=(a.angle+p.n)%360;break;
      case 'modelTurn':case 'modelOrient':case 'modelSpin':{
        if(!(this.spatial||this.models.has(a.asset))||!Object.hasOwn(modelAxes,p.axis))break;
        const key=modelAxes[p.axis];
        const start=a[key]??0;
        const degrees=Number(p.n)+(block.type==='modelOrient'?0:start);
        if(block.type==='modelSpin')await this.animate(p.sec,signal,stepping,t=>{
          a[key]=start+(degrees-start)*smoothStep(t);
        });
        a[key]=wrapDegrees(degrees);
        break;
      }
      case 'modelMove':case 'modelPosition':case 'modelGlide':{
        if(!(this.spatial||this.models.has(a.asset))||!Object.hasOwn(axisOptions,p.axis))break;
        const key=p.axis==='z'?'modelDepth':p.axis;
        const start=a[key]??0;
        const bound=this.spatial?120000:key==='x'?240:key==='y'?135:MODEL_DEPTH_LIMIT;
        const target=limit(Number(p.n)+(block.type==='modelPosition'?0:start),-bound,bound);
        const place=value=>{
          if(key==='modelDepth')a.modelDepth=value;
          else move(key==='x'?value:a.x,key==='y'?value:a.y);
        };
        if(block.type==='modelGlide')await this.animate(p.sec,signal,stepping,t=>place(start+(target-start)*smoothStep(t)));
        else place(target);
        break;
      }
      case 'modelTimeline':
        if((this.spatial||this.models.has(a.asset)))await run(block.body);
        break;
      case 'modelTransform':case 'modelKeyframe':{
        if(!(this.spatial||this.models.has(a.asset)))break;
        const absolute=block.type==='modelKeyframe';
        const {x,y}=a,z=a.modelDepth??0;
        const offset=(start,target,bound)=>limit((absolute?0:start)+target,this.spatial?-120000:-bound,this.spatial?120000:bound)-start;
        const dx=offset(x,p.x,240),dy=offset(y,p.y,135),dz=offset(z,p.z,MODEL_DEPTH_LIMIT);
        const rotations=Object.entries(modelAxes).map(([axis,key])=>{
          const start=a[key]??0,angle=p['r'+axis];
          return {key,start,delta:absolute?wrapDegrees(angle-start):angle};
        }).filter(axis=>axis.delta!==0);
        await this.animate(p.sec,signal,stepping,t=>{
          const progress=smoothStep(t);
          if(dx||dy)move(dx?x+dx*progress:a.x,dy?y+dy*progress:a.y);
          if(dz)a.modelDepth=z+dz*progress;
          for(const {key,start,delta} of rotations)a[key]=t===1?wrapDegrees(start+delta):start+delta*progress;
        });
        break;
      }
      case 'dx':move(a.x+p.n,a.y);break;
      case 'dy':move(a.x,a.y+p.n);break;
      case 'setX':move(p.x,a.y);break;
      case 'setY':move(a.x,p.y);break;
      case 'goto':move(p.x,p.y);break;
      case 'randomPosition':move(Math.round(Math.random()*460-230),Math.round(Math.random()*245-123));break;
      case 'goMouse':move(this.mouse.x,this.mouse.y);break;
      case 'pointTo':case 'goTarget':{
        const target=targetActor(this,a,p.target);
        if(!target)break;
        if(block.type==='goTarget')move(target.x,target.y);
        else a.angle=Math.atan2(a.y-target.y,target.x-a.x)*180/Math.PI;
        break;
      }
      case 'bounce':{
        if(Math.abs(a.x)>=220){a.angle=180-a.angle;move(limit(a.x,-219,219),a.y)}
        if(a.y<=-125||a.y>=115){a.angle=-a.angle;move(a.x,limit(a.y,-124,114))}
        break;
      }
      case 'glide':{
        const {x,y}=a;
        await this.animate(p.sec,signal,stepping,t=>move(x+(p.x-x)*t,y+(p.y-y)*t));
        break;
      }
      case 'assign':set(p.name,p.n);break;
      case 'setValue':set(p.name,p.value);break;
      case 'localValue':frame.values.set(p.index.trim()||'i',p.value);break;
      case 'add':set(p.name,finite(finite(read(p.name))+p.n));break;
      case 'multiply':set(p.name,finite(finite(read(p.name))*p.n));break;
      case 'divide':if(p.n)set(p.name,finite(finite(read(p.name))/p.n));break;
      case 'randomValue':set(p.name,randomBetween(p.min,p.max));break;
      case 'compare':{
        const v=finite(read(p.name)),n=p.n;
        if({eq:v===n,gt:v>n,lt:v<n,ne:v!==n,ge:v>=n,le:v<=n}[p.op])await run(block.body);
        break;
      }
      case 'ifValue':case 'ifElse':
        if(truth(await condition()))await run(block.body);
        else if(block.otherwise)await run(block.otherwise);
        break;
      case 'until':case 'whileValue':
        while(truth(await condition())===(block.type==='whileValue')){await run(block.body);await yieldLoop()}
        break;
      case 'waitUntil':while(!truth(await condition()))await pause(16);break;
      case 'repeat':case 'forever':
        for(let i=0;block.type==='forever'||i<Math.floor(p.n);i++){await run(block.body);await yieldLoop()}break;
      case 'forRange':case 'forEach':{
        const values=block.type==='forRange'?rangeValues(p.from,p.to):[...sequenceValue(p.sequence)];
        const key=p.index.trim()||'i',had=frame.values.has(key),prior=frame.values.get(key);
        try{for(const value of values){frame.values.set(key,value);await run(block.body);if(frame.fast)await yieldLoop();else await pause(4)}}
        finally{if(had)frame.values.set(key,prior);else frame.values.delete(key)}
        break;
      }
      case 'edge':if(atEdge())await run(block.body);break;
      case 'held':if(this.keys.has(p.key))await run(block.body);break;
      case 'touch':if(this.actors.some(o=>touchingActor(a,o)))await run(block.body);break;
      case 'waitKey':while(!this.keys.has(p.key))await pause(16);break;
      case 'resetTimer':this.resetTimer();break;
      case 'ask':this.answer=await this.hooks.ask?.(valueText(p.question),signal)??'';break;
      case 'watchValue':case 'unwatchValue':{
        const local=a.locals.has(p.name),key=local?a.id+'\0'+p.name:p.name;
        if(block.type==='watchValue')this.watch.set(key,{name:p.name,actorId:local?a.id:undefined});
        else this.watch.delete(key);
        break;
      }
      case 'clearList':set(p.name,[]);break;
      case 'appendValue':case 'insertValue':case 'replaceValue':case 'removeValue':{
        const current=read(p.name),list=Array.isArray(current)?current:[];
        const index=Math.max(0,Math.trunc(p.n??1)-1);
        if(block.type==='removeValue')list.splice(index,1);
        else if(block.type==='replaceValue'&&index<list.length)list[index]=cleanValue(p.value);
        else if(block.type==='appendValue'&&list.length<MAX_LIST_LENGTH)list.push(cleanValue(p.value));
        else if(block.type==='insertValue'&&list.length<MAX_LIST_LENGTH)list.splice(index,0,cleanValue(p.value));
        set(p.name,list);break;
      }
      case 'call':await this.callProcedure(p.proc,[p.a,p.b,p.c],a,frame,signal);break;
      case 'invoke':await this.callProcedure(p.procedure,sequenceValue(p.arguments),a,frame,signal);break;
      case 'tell':{
        const target=targetActor(this,a,p.target);
        if(target?.scripts)await this.callProcedure(p.procedure,sequenceValue(p.arguments),target,frame,signal);
        break;
      }
      case 'launch':
        this.runJob(a,a.id+'\0'+uid(),(signal,child)=>this.callProcedure(p.procedure,sequenceValue(p.arguments),a,child,signal),frame.payload);break;
      case 'returnValue':throw new ProcedureResult(p.value);
      case 'send':this.trigger('receive',p.message);break;
      case 'sendData':this.trigger('receive',valueText(p.message),p.payload);break;
      case 'sendTo':{const target=targetActor(this,a,p.target);if(target?.id)this.trigger('receive',valueText(p.message),p.payload,target.id);break}
      case 'sendWait':await Promise.all(this.trigger('receive',valueText(p.message),p.payload));break;
      case 'clone':this.clone(targetActor(this,a,p.target));break;
      case 'deleteClone':if(a.temporary){this.removeClone(a);throw new DOMException('','EndScript')}break;
      case 'end':throw new DOMException('','EndScript');
      case 'stopAll':this.stop();break;
      case 'pauseAll':this.setPaused(true);break;
      case 'sceneChange':this.hooks.scene?.(valueText(p.sceneName),p.payload);break;
      case 'say':case 'report':case 'sayValue':{
        const token=uid();a.speechToken=token;
        a.speech=valueText(block.type==='report'?read(p.name)??0:block.type==='sayValue'?p.value:p.text).slice(0,500);
        this.update();await pause(p.sec*1000);if(a.speechToken===token)a.speech='';break;
      }
      case 'pose':a.pose=p.pose;a.restPose=p.pose;break;
      case 'size':a.size=p.n;break;
      case 'changeSize':a.size=limit(a.size+p.n,10,250);break;
      case 'show':a.visible=true;break;
      case 'hide':a.visible=false;break;
      case 'costume':if(this.costumes.has(p.costume))a.asset=p.costume;break;
      case 'wearValue':{const name=valueText(p.outfit);if(this.costumes.has(name))a.asset=name;break}
      case 'nextCostume':{const costumes=a.wardrobe||[a.asset];a.asset=costumes[(costumes.indexOf(a.asset)+1)%costumes.length];break}
      case 'layer':{
        const at=this.actors.indexOf(a);if(at<0)break;
        this.actors.splice(at,1);
        if(p.direction==='front')this.actors.push(a);else this.actors.unshift(a);
        break;
      }
      case 'backdrop':this.paper=null;this.background=p.bg;break;
      case 'nextBackdrop':{this.paper=null;
        const options=this.backdrops.length>1?this.backdrops.slice(1):this.backdrops;
        this.background=options[(options.indexOf(this.background)+1)%options.length];break;
      }
      case 'wait':await pause(p.sec*1000);break;
      case 'volume':a.volume=p.n/100;break;
      case 'changeVolume':a.volume=limit(a.volume+p.n/100,0,1);break;
      case 'setPan':a.pan=p.n/100;break;
      case 'stopSound':this.stopSounds();break;
      case 'tone':case 'frequency':await this.tone(a,Number(p.hz??p.frequency),p.sec,p.wave??'triangle',signal);break;
      case 'playClip':case 'playClipWait':case 'playSoundValue':
        await this.playClip(a,p.clip??p.sound,block.type==='playClipWait',signal);break;
      case 'printValue':this.hooks.log?.(valueText(p.value));break;
      case 'penDown':a.pen=true;break;
      case 'penUp':a.pen=false;break;
      case 'penColor':if(/^#[0-9a-f]{6}$/i.test(valueText(p.color)))a.penColor=valueText(p.color);break;
      case 'penSize':a.penWidth=p.n;break;
      case 'clearPen':this.hooks.reset?.();break;
      case 'stamp':this.hooks.stamp?.(a);break;
    }
  }
}


;(()=>{function Kl(i){let e=i==="alpine",t="orbiz.guide."+i,n=p=>document.getElementById(p),s=n("guideOpen"),r=n("hud"),o=document.createElement("dialog"),a=document.createElement("div");o.id="controlsSheet",a.id="keyGuide",o.innerHTML='<div class="guideHead"><h2>\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435</h2><button aria-label="\u0417\u0430\u043A\u0440\u044B\u0442\u044C" type="button">\xD7</button></div><div class="entries"></div><label><input type="checkbox"> \u041F\u0430\u043C\u044F\u0442\u043A\u0430 \u0432\u043E \u0432\u0440\u0435\u043C\u044F \u0438\u0433\u0440\u044B</label>',o.setAttribute("aria-label","\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435"),a.innerHTML='<button type="button" aria-label="\u0421\u043A\u0440\u044B\u0442\u044C \u043F\u0430\u043C\u044F\u0442\u043A\u0443"><span>\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435</span><kbd>H</kbd></button><div class="entries"></div>',document.body.append(o),r.append(a);let c=o.querySelector("input"),l=!matchMedia("(pointer:coarse)").matches;try{let p=localStorage.getItem(t);p!==null&&(l=p==="1")}catch{}function h(){c.checked=l,a.hidden=!l,r.classList.toggle("guideOff",!l)}function u(){l=!l,h();try{localStorage.setItem(t,l?"1":"0")}catch{}}c.onchange=u,a.querySelector("button").onclick=u,o.querySelector("button").onclick=()=>o.close(),o.addEventListener("click",p=>{if(p.target===o){let g=o.getBoundingClientRect();(p.clientX<g.left||p.clientX>g.right||p.clientY<g.top||p.clientY>g.bottom)&&o.close()}}),s.onclick=()=>o.showModal(),document.addEventListener("keydown",p=>{p.code==="KeyH"&&!p.repeat&&!p.altKey&&!p.ctrlKey&&!p.metaKey&&(!r.hidden||o.open)&&!n("shop")?.open&&(p.preventDefault(),p.stopImmediatePropagation(),u())},!0);function f(p,g){let _=p.querySelector(".entries");_.replaceChildren();for(let[m,d]of g){let b=document.createElement("div"),T=document.createElement("kbd"),v=document.createElement("span");T.textContent=m,v.textContent=d,b.append(T,v),_.append(b)}}return h(),(p={})=>{let g=p.camera?.slice(3)||"V",_=p.anchor?.slice(3)||"E",m=e?[["W A S D","\u0428\u0430\u0433"],["\u041C\u044B\u0448\u044C","\u041E\u0441\u043C\u043E\u0442\u0440"],["\u041B\u041A\u041C / \u041F\u041A\u041C","\u041B\u0435\u0434\u043E\u0440\u0443\u0431\u044B \u043F\u043E \u043E\u0447\u0435\u0440\u0435\u0434\u0438"],[_,"\u0414\u0435\u0440\u0436\u0430\u0442\u044C \u0434\u043B\u044F \u0441\u0442\u0440\u0430\u0445\u043E\u0432\u043A\u0438"],["Shift","\u041E\u0441\u0442\u043E\u0440\u043E\u0436\u043D\u044B\u0439 \u0448\u0430\u0433"],["F","\u041E\u0442\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0445\u0432\u0430\u0442"],[g,"\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u0432\u0438\u0434"],["P","\u041F\u0430\u0443\u0437\u0430"]]:[["E","\u041F\u0443\u043B\u044C\u0442 / \u043F\u0438\u043B\u043E\u0442"],["W A S D","\u0414\u0432\u0438\u0436\u0435\u043D\u0438\u0435"],["\u041C\u044B\u0448\u044C","\u041D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u043F\u043E\u043B\u0451\u0442\u0430"],["\u041F\u0440\u043E\u0431\u0435\u043B / C","\u0412\u0432\u0435\u0440\u0445 / \u0432\u043D\u0438\u0437"],["Q / R","\u041A\u0440\u0435\u043D"],["Shift","\u0423\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u0435"],["V","\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u0432\u0438\u0434"],["U","\u041C\u0430\u0433\u0430\u0437\u0438\u043D"],["P","\u041F\u0430\u0443\u0437\u0430"]];f(a,m),f(o,[...m,["K","\u041A\u0430\u0447\u0430\u043D\u0438\u0435 \u043A\u0430\u043C\u0435\u0440\u044B"],["H","\u0421\u043A\u0440\u044B\u0442\u044C / \u0432\u0435\u0440\u043D\u0443\u0442\u044C \u043F\u0430\u043C\u044F\u0442\u043A\u0443"],e?["R","\u041D\u0430\u0447\u0430\u0442\u044C \u0437\u0430\u043D\u043E\u0432\u043E"]:["O","\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0433\u043E\u0440\u043E\u0434"]])}}var Sc=0,qa=1,bc=2;var er=1,Tc=2,bn=3,Un=0,zt=1,Tn=2,zn=0,Mi=1,Ya=2,Za=3,Ja=4,Ec=5,ti=100,wc=101,Ac=102,Cc=103,Rc=104,Ic=200,Pc=201,Lc=202,Dc=203,Lr=204,Dr=205,Uc=206,Nc=207,Fc=208,Oc=209,Bc=210,zc=211,kc=212,Vc=213,Hc=214,io=0,so=1,ro=2,Si=3,oo=4,ao=5,lo=6,co=7,$a=0,Gc=1,Wc=2,kn=0,Xc=1,qc=2,Yc=3,Zc=4,Jc=5,$c=6,Kc=7;var Ka=300,Pi=301,Li=302,ho=303,uo=304,tr=306,Ur=1e3,ei=1001,Nr=1002,Wt=1003,Qc=1004;var nr=1005;var pn=1006,fo=1007;var ai=1008;var gn=1009,Qa=1010,ja=1011,ds=1012,po=1013,li=1014,_n=1015,fs=1016,mo=1017,go=1018,ps=1020,el=35902,tl=35899,nl=1021,il=1022,rn=1023,is=1026,ms=1027,_o=1028,xo=1029,sl=1030,yo=1031;var vo=1033,ir=33776,sr=33777,rr=33778,or=33779,Mo=35840,So=35841,bo=35842,To=35843,Eo=36196,wo=37492,Ao=37496,Co=37808,Ro=37809,Io=37810,Po=37811,Lo=37812,Do=37813,Uo=37814,No=37815,Fo=37816,Oo=37817,Bo=37818,zo=37819,ko=37820,Vo=37821,Ho=36492,Go=36494,Wo=36495,Xo=36283,qo=36284,Yo=36285,Zo=36286;var Us=2300,Fr=2301,Pr=2302,Oa=2400,Ba=2401,za=2402;var jc=3200,eh=3201;var rl=0,th=1,Vn="",Ot="srgb",bi="srgb-linear",Ns="linear",Qe="srgb";var vi=7680;var ka=519,nh=512,ih=513,sh=514,ol=515,rh=516,oh=517,ah=518,lh=519,Va=35044;var al="300 es",fn=2e3,Fs=2001;var Nn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var da=Math.PI/180,Or=180/Math.PI;function ar(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Lt[i&255]+Lt[i>>8&255]+Lt[i>>16&255]+Lt[i>>24&255]+"-"+Lt[e&255]+Lt[e>>8&255]+"-"+Lt[e>>16&15|64]+Lt[e>>24&255]+"-"+Lt[t&63|128]+Lt[t>>8&255]+"-"+Lt[t>>16&255]+Lt[t>>24&255]+Lt[n&255]+Lt[n>>8&255]+Lt[n>>16&255]+Lt[n>>24&255]).toLowerCase()}function Ge(i,e,t){return Math.max(e,Math.min(t,i))}function bu(i,e){return(i%e+e)%e}function fa(i,e,t){return(1-t)*i+t*e}function ws(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Gt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ke=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ge(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(u!==_||c!==f||l!==p||h!==g){let m=1-a,d=c*f+l*p+h*g+u*_,b=d>=0?1:-1,T=1-d*d;if(T>Number.EPSILON){let A=Math.sqrt(T),w=Math.atan2(A,d*b);m=Math.sin(m*w)/A,a=Math.sin(a*w)/A}let v=a*b;if(c=c*m+f*v,l=l*m+p*v,h=h*m+g*v,u=u*m+_*v,m===1-a){let A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*p-l*f,e[t+1]=c*g+h*f+l*u-a*p,e[t+2]=l*g+h*p+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"YZX":this._x=f*h*u+l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u-f*p*g;break;case"XZY":this._x=f*h*u-l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ge(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ql.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ql.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pa.copy(this).projectOnVector(e),this.sub(pa)}reflect(e){return this.sub(pa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ge(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pa=new D,Ql=new Xt,Ne=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],_=s[0],m=s[3],d=s[6],b=s[1],T=s[4],v=s[7],A=s[2],w=s[5],R=s[8];return r[0]=o*_+a*b+c*A,r[3]=o*m+a*T+c*w,r[6]=o*d+a*v+c*R,r[1]=l*_+h*b+u*A,r[4]=l*m+h*T+u*w,r[7]=l*d+h*v+u*R,r[2]=f*_+p*b+g*A,r[5]=f*m+p*T+g*w,r[8]=f*d+p*v+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,p=l*r-o*c,g=t*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*l-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=f*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=p*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ma.makeScale(e,t)),this}rotate(e){return this.premultiply(ma.makeRotation(-e)),this}translate(e,t){return this.premultiply(ma.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ma=new Ne;function ll(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Os(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ch(){let i=Os("canvas");return i.style.display="block",i}var jl={};function ss(i){i in jl||(jl[i]=!0,console.warn(i))}function hh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ec=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tc=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tu(){let i={enabled:!0,workingColorSpace:bi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Qe&&(s.r=Dn(s.r),s.g=Dn(s.g),s.b=Dn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Qe&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vn?Ns:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ss("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ss("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[bi]:{primaries:e,whitePoint:n,transfer:Ns,toXYZ:ec,fromXYZ:tc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:n,transfer:Qe,toXYZ:ec,fromXYZ:tc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),i}var Xe=Tu();function Dn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gi,Br=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gi===void 0&&(Gi=Os("canvas")),Gi.width=e.width,Gi.height=e.height;let s=Gi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Gi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Os("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Dn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Dn(t[n]/255)*255):t[n]=Dn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Eu=0,rs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=ar(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ga(s[o].image)):r.push(ga(s[o]))}else r=ga(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ga(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Br.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var wu=0,_a=new D,Bt=class i extends Nn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ei,s=ei,r=pn,o=ai,a=rn,c=gn,l=i.DEFAULT_ANISOTROPY,h=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=ar(),this.name="",this.source=new rs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(_a).x}get height(){return this.source.getSize(_a).y}get depth(){return this.source.getSize(_a).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ka)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ur:e.x=e.x-Math.floor(e.x);break;case ei:e.x=e.x<0?0:1;break;case Nr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ur:e.y=e.y-Math.floor(e.y);break;case ei:e.y=e.y<0?0:1;break;case Nr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=Ka;Bt.DEFAULT_ANISOTROPY=1;var Ke=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],g=c[9],_=c[2],m=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(l+1)/2,v=(p+1)/2,A=(d+1)/2,w=(h+f)/4,R=(u+_)/4,P=(g+m)/4;return T>v&&T>A?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=w/n,r=R/n):v>A?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=P/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=R/r,s=P/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-_)/b,this.z=(f-h)/b,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this.w=Ge(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this.w=Ge(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zr=class extends Nn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ke(0,0,e,t),this.scissorTest=!1,this.viewport=new Ke(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Bt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new rs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends zr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Bs=class extends Bt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var kr=class extends Bt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,hn):hn.fromBufferAttribute(r,o),hn.applyMatrix4(e.matrixWorld),this.expandByPoint(hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),dr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dr.copy(n.boundingBox)),dr.applyMatrix4(e.matrixWorld),this.union(dr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hn),hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(As),fr.subVectors(this.max,As),Wi.subVectors(e.a,As),Xi.subVectors(e.b,As),qi.subVectors(e.c,As),Yn.subVectors(Xi,Wi),Zn.subVectors(qi,Xi),gi.subVectors(Wi,qi);let t=[0,-Yn.z,Yn.y,0,-Zn.z,Zn.y,0,-gi.z,gi.y,Yn.z,0,-Yn.x,Zn.z,0,-Zn.x,gi.z,0,-gi.x,-Yn.y,Yn.x,0,-Zn.y,Zn.x,0,-gi.y,gi.x,0];return!xa(t,Wi,Xi,qi,fr)||(t=[1,0,0,0,1,0,0,0,1],!xa(t,Wi,Xi,qi,fr))?!1:(pr.crossVectors(Yn,Zn),t=[pr.x,pr.y,pr.z],xa(t,Wi,Xi,qi,fr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(An),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},An=[new D,new D,new D,new D,new D,new D,new D,new D],hn=new D,dr=new sn,Wi=new D,Xi=new D,qi=new D,Yn=new D,Zn=new D,gi=new D,As=new D,fr=new D,pr=new D,_i=new D;function xa(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){_i.fromArray(i,r);let a=s.x*Math.abs(_i.x)+s.y*Math.abs(_i.y)+s.z*Math.abs(_i.z),c=e.dot(_i),l=t.dot(_i),h=n.dot(_i);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Au=new sn,Cs=new D,ya=new D,ni=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Au.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cs.subVectors(e,this.center);let t=Cs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Cs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ya.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cs.copy(e.center).add(ya)),this.expandByPoint(Cs.copy(e.center).sub(ya))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Cn=new D,va=new D,mr=new D,Jn=new D,Ma=new D,gr=new D,Sa=new D,Ti=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Cn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Cn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Cn.copy(this.origin).addScaledVector(this.direction,t),Cn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){va.copy(e).add(t).multiplyScalar(.5),mr.copy(t).sub(e).normalize(),Jn.copy(this.origin).sub(va);let r=e.distanceTo(t)*.5,o=-this.direction.dot(mr),a=Jn.dot(this.direction),c=-Jn.dot(mr),l=Jn.lengthSq(),h=Math.abs(1-o*o),u,f,p,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,p=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(va).addScaledVector(mr,f),p}intersectSphere(e,t){Cn.subVectors(e.center,this.origin);let n=Cn.dot(this.direction),s=Cn.dot(Cn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Cn)!==null}intersectTriangle(e,t,n,s,r){Ma.subVectors(t,e),gr.subVectors(n,e),Sa.crossVectors(Ma,gr);let o=this.direction.dot(Sa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Jn.subVectors(this.origin,e);let c=a*this.direction.dot(gr.crossVectors(Jn,gr));if(c<0)return null;let l=a*this.direction.dot(Ma.cross(Jn));if(l<0||c+l>o)return null;let h=-a*Jn.dot(Sa);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},it=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,f,p,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,p,g,_,m)}set(e,t,n,s,r,o,a,c,l,h,u,f,p,g,_,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Yi.setFromMatrixColumn(e,0).length(),r=1/Yi.setFromMatrixColumn(e,1).length(),o=1/Yi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,p=o*u,g=a*h,_=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+g*l,t[5]=f-_*l,t[9]=-a*c,t[2]=_-f*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,p=c*u,g=l*h,_=l*u;t[0]=f+_*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=_+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,p=c*u,g=l*h,_=l*u;t[0]=f-_*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=_-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,p=o*u,g=a*h,_=a*u;t[0]=c*h,t[4]=g*l-p,t[8]=f*l+_,t[1]=c*u,t[5]=_*l+f,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,p=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=_-f*u,t[8]=g*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=p*u+g,t[10]=f-_*u}else if(e.order==="XZY"){let f=o*c,p=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+_,t[5]=o*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cu,e,Ru)}lookAt(e,t,n){let s=this.elements;return Jt.subVectors(e,t),Jt.lengthSq()===0&&(Jt.z=1),Jt.normalize(),$n.crossVectors(n,Jt),$n.lengthSq()===0&&(Math.abs(n.z)===1?Jt.x+=1e-4:Jt.z+=1e-4,Jt.normalize(),$n.crossVectors(n,Jt)),$n.normalize(),_r.crossVectors(Jt,$n),s[0]=$n.x,s[4]=_r.x,s[8]=Jt.x,s[1]=$n.y,s[5]=_r.y,s[9]=Jt.y,s[2]=$n.z,s[6]=_r.z,s[10]=Jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],_=n[6],m=n[10],d=n[14],b=n[3],T=n[7],v=n[11],A=n[15],w=s[0],R=s[4],P=s[8],S=s[12],M=s[1],I=s[5],N=s[9],k=s[13],G=s[2],Y=s[6],H=s[10],Q=s[14],V=s[3],oe=s[7],ue=s[11],Te=s[15];return r[0]=o*w+a*M+c*G+l*V,r[4]=o*R+a*I+c*Y+l*oe,r[8]=o*P+a*N+c*H+l*ue,r[12]=o*S+a*k+c*Q+l*Te,r[1]=h*w+u*M+f*G+p*V,r[5]=h*R+u*I+f*Y+p*oe,r[9]=h*P+u*N+f*H+p*ue,r[13]=h*S+u*k+f*Q+p*Te,r[2]=g*w+_*M+m*G+d*V,r[6]=g*R+_*I+m*Y+d*oe,r[10]=g*P+_*N+m*H+d*ue,r[14]=g*S+_*k+m*Q+d*Te,r[3]=b*w+T*M+v*G+A*V,r[7]=b*R+T*I+v*Y+A*oe,r[11]=b*P+T*N+v*H+A*ue,r[15]=b*S+T*k+v*Q+A*Te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],p=e[14],g=e[3],_=e[7],m=e[11],d=e[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*p-n*c*p)+_*(+t*c*p-t*l*f+r*o*f-s*o*p+s*l*h-r*c*h)+m*(+t*l*u-t*a*p-r*o*u+n*o*p+r*a*h-n*l*h)+d*(-s*a*h-t*c*u+t*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],p=e[11],g=e[12],_=e[13],m=e[14],d=e[15],b=u*m*l-_*f*l+_*c*p-a*m*p-u*c*d+a*f*d,T=g*f*l-h*m*l-g*c*p+o*m*p+h*c*d-o*f*d,v=h*_*l-g*u*l+g*a*p-o*_*p-h*a*d+o*u*d,A=g*u*c-h*_*c-g*a*f+o*_*f+h*a*m-o*u*m,w=t*b+n*T+s*v+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/w;return e[0]=b*R,e[1]=(_*f*r-u*m*r-_*s*p+n*m*p+u*s*d-n*f*d)*R,e[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*d+n*c*d)*R,e[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*p-n*c*p)*R,e[4]=T*R,e[5]=(h*m*r-g*f*r+g*s*p-t*m*p-h*s*d+t*f*d)*R,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*d-t*c*d)*R,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*p+t*c*p)*R,e[8]=v*R,e[9]=(g*u*r-h*_*r-g*n*p+t*_*p+h*n*d-t*u*d)*R,e[10]=(o*_*r-g*a*r+g*n*l-t*_*l-o*n*d+t*a*d)*R,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*p-t*a*p)*R,e[12]=A*R,e[13]=(h*_*s-g*u*s+g*n*f-t*_*f-h*n*m+t*u*m)*R,e[14]=(g*a*s-o*_*s-g*n*c+t*_*c+o*n*m-t*a*m)*R,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*f+t*a*f)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,p=r*h,g=r*u,_=o*h,m=o*u,d=a*u,b=c*l,T=c*h,v=c*u,A=n.x,w=n.y,R=n.z;return s[0]=(1-(_+d))*A,s[1]=(p+v)*A,s[2]=(g-T)*A,s[3]=0,s[4]=(p-v)*w,s[5]=(1-(f+d))*w,s[6]=(m+b)*w,s[7]=0,s[8]=(g+T)*R,s[9]=(m-b)*R,s[10]=(1-(f+_))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Yi.set(s[0],s[1],s[2]).length(),o=Yi.set(s[4],s[5],s[6]).length(),a=Yi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],un.copy(this);let l=1/r,h=1/o,u=1/a;return un.elements[0]*=l,un.elements[1]*=l,un.elements[2]*=l,un.elements[4]*=h,un.elements[5]*=h,un.elements[6]*=h,un.elements[8]*=u,un.elements[9]*=u,un.elements[10]*=u,t.setFromRotationMatrix(un),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=fn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s),g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===fn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Fs)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=fn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s),g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===fn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Fs)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Yi=new D,un=new it,Cu=new D(0,0,0),Ru=new D(1,1,1),$n=new D,_r=new D,Jt=new D,nc=new it,ic=new Xt,Kt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ge(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return nc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ic.setFromEuler(this),this.setFromQuaternion(ic,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kt.DEFAULT_ORDER="XYZ";var os=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Iu=0,sc=new D,Zi=new Xt,Rn=new it,xr=new D,Rs=new D,Pu=new D,Lu=new Xt,rc=new D(1,0,0),oc=new D(0,1,0),ac=new D(0,0,1),lc={type:"added"},Du={type:"removed"},Ji={type:"childadded",child:null},ba={type:"childremoved",child:null},wt=class i extends Nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new Kt,n=new Xt,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new it},normalMatrix:{value:new Ne}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.premultiply(Zi),this}rotateX(e){return this.rotateOnAxis(rc,e)}rotateY(e){return this.rotateOnAxis(oc,e)}rotateZ(e){return this.rotateOnAxis(ac,e)}translateOnAxis(e,t){return sc.copy(e).applyQuaternion(this.quaternion),this.position.add(sc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rc,e)}translateY(e){return this.translateOnAxis(oc,e)}translateZ(e){return this.translateOnAxis(ac,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xr.copy(e):xr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(Rs,xr,this.up):Rn.lookAt(xr,Rs,this.up),this.quaternion.setFromRotationMatrix(Rn),s&&(Rn.extractRotation(s.matrixWorld),Zi.setFromRotationMatrix(Rn),this.quaternion.premultiply(Zi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lc),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Du),ba.child=e,this.dispatchEvent(ba),ba.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Rn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Rn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lc),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,e,Pu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,Lu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};wt.DEFAULT_UP=new D(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var dn=new D,In=new D,Ta=new D,Pn=new D,$i=new D,Ki=new D,cc=new D,Ea=new D,wa=new D,Aa=new D,Ca=new Ke,Ra=new Ke,Ia=new Ke,jn=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),dn.subVectors(e,t),s.cross(dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){dn.subVectors(s,t),In.subVectors(n,t),Ta.subVectors(e,t);let o=dn.dot(dn),a=dn.dot(In),c=dn.dot(Ta),l=In.dot(In),h=In.dot(Ta),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Pn)===null?!1:Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Pn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Pn.x),c.addScaledVector(o,Pn.y),c.addScaledVector(a,Pn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Ca.setScalar(0),Ra.setScalar(0),Ia.setScalar(0),Ca.fromBufferAttribute(e,t),Ra.fromBufferAttribute(e,n),Ia.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ca,r.x),o.addScaledVector(Ra,r.y),o.addScaledVector(Ia,r.z),o}static isFrontFacing(e,t,n,s){return dn.subVectors(n,t),In.subVectors(e,t),dn.cross(In).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return dn.subVectors(this.c,this.b),In.subVectors(this.a,this.b),dn.cross(In).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;$i.subVectors(s,n),Ki.subVectors(r,n),Ea.subVectors(e,n);let c=$i.dot(Ea),l=Ki.dot(Ea);if(c<=0&&l<=0)return t.copy(n);wa.subVectors(e,s);let h=$i.dot(wa),u=Ki.dot(wa);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector($i,o);Aa.subVectors(e,r);let p=$i.dot(Aa),g=Ki.dot(Aa);if(g>=0&&p<=g)return t.copy(r);let _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Ki,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return cc.subVectors(r,s),a=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(cc,a);let d=1/(m+_+f);return o=_*d,a=f*d,t.copy(n).addScaledVector($i,o).addScaledVector(Ki,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},uh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},yr={h:0,s:0,l:0};function Pa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Xe.workingColorSpace){if(e=bu(e,1),t=Ge(t,0,1),n=Ge(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Pa(o,r,e+1/3),this.g=Pa(o,r,e),this.b=Pa(o,r,e-1/3)}return Xe.colorSpaceToWorking(this,s),this}setStyle(e,t=Ot){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){let n=uh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Dn(e.r),this.g=Dn(e.g),this.b=Dn(e.b),this}copyLinearToSRGB(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return Xe.workingToColorSpace(Dt.copy(this),e),Math.round(Ge(Dt.r*255,0,255))*65536+Math.round(Ge(Dt.g*255,0,255))*256+Math.round(Ge(Dt.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.workingToColorSpace(Dt.copy(this),t);let n=Dt.r,s=Dt.g,r=Dt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Xe.workingColorSpace){return Xe.workingToColorSpace(Dt.copy(this),t),e.r=Dt.r,e.g=Dt.g,e.b=Dt.b,e}getStyle(e=Ot){Xe.workingToColorSpace(Dt.copy(this),e);let t=Dt.r,n=Dt.g,s=Dt.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Kn),this.setHSL(Kn.h+e,Kn.s+t,Kn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Kn),e.getHSL(yr);let n=fa(Kn.h,yr.h,t),s=fa(Kn.s,yr.s,t),r=fa(Kn.l,yr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dt=new Oe;Oe.NAMES=uh;var Uu=0,ii=class extends Nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=ar(),this.name="",this.type="Material",this.blending=Mi,this.side=Un,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lr,this.blendDst=Dr,this.blendEquation=ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=Si,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ka,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vi,this.stencilZFail=vi,this.stencilZPass=vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Mi&&(n.blending=this.blending),this.side!==Un&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Lr&&(n.blendSrc=this.blendSrc),this.blendDst!==Dr&&(n.blendDst=this.blendDst),this.blendEquation!==ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Si&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ka&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Sn=class extends ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kt,this.combine=$a,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var xt=new D,vr=new ke,Nu=0,Et=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Va,this.updateRanges=[],this.gpuType=_n,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vr.fromBufferAttribute(this,t),vr.applyMatrix3(e),this.setXY(t,vr.x,vr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ws(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ws(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ws(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ws(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ws(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),s=Gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),s=Gt(s,this.array),r=Gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Va&&(e.usage=this.usage),e}};var zs=class extends Et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ks=class extends Et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ft=class extends Et{constructor(e,t,n){super(new Float32Array(e),t,n)}},Fu=0,nn=new it,La=new wt,Qi=new D,$t=new sn,Is=new sn,Tt=new D,qt=class i extends Nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ll(e)?ks:zs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ne().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return nn.makeRotationFromQuaternion(e),this.applyMatrix4(nn),this}rotateX(e){return nn.makeRotationX(e),this.applyMatrix4(nn),this}rotateY(e){return nn.makeRotationY(e),this.applyMatrix4(nn),this}rotateZ(e){return nn.makeRotationZ(e),this.applyMatrix4(nn),this}translate(e,t,n){return nn.makeTranslation(e,t,n),this.applyMatrix4(nn),this}scale(e,t,n){return nn.makeScale(e,t,n),this.applyMatrix4(nn),this}lookAt(e){return La.lookAt(e),La.updateMatrix(),this.applyMatrix4(La.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ft(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];$t.setFromBufferAttribute(r),this.morphTargetsRelative?(Tt.addVectors(this.boundingBox.min,$t.min),this.boundingBox.expandByPoint(Tt),Tt.addVectors(this.boundingBox.max,$t.max),this.boundingBox.expandByPoint(Tt)):(this.boundingBox.expandByPoint($t.min),this.boundingBox.expandByPoint($t.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if($t.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Is.setFromBufferAttribute(a),this.morphTargetsRelative?(Tt.addVectors($t.min,Is.min),$t.expandByPoint(Tt),Tt.addVectors($t.max,Is.max),$t.expandByPoint(Tt)):($t.expandByPoint(Is.min),$t.expandByPoint(Is.max))}$t.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Tt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Tt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Tt.fromBufferAttribute(a,l),c&&(Qi.fromBufferAttribute(e,l),Tt.add(Qi)),s=Math.max(s,n.distanceToSquared(Tt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Et(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new D,c[P]=new D;let l=new D,h=new D,u=new D,f=new ke,p=new ke,g=new ke,_=new D,m=new D;function d(P,S,M){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),p.sub(f),g.sub(f);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(I),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(I),a[P].add(_),a[S].add(_),a[M].add(_),c[P].add(m),c[S].add(m),c[M].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let P=0,S=b.length;P<S;++P){let M=b[P],I=M.start,N=M.count;for(let k=I,G=I+N;k<G;k+=3)d(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let T=new D,v=new D,A=new D,w=new D;function R(P){A.fromBufferAttribute(s,P),w.copy(A);let S=a[P];T.copy(S),T.sub(A.multiplyScalar(A.dot(S))).normalize(),v.crossVectors(w,S);let I=v.dot(c[P])<0?-1:1;o.setXYZW(P,T.x,T.y,T.z,I)}for(let P=0,S=b.length;P<S;++P){let M=b[P],I=M.start,N=M.count;for(let k=I,G=I+N;k<G;k+=3)R(e.getX(k+0)),R(e.getX(k+1)),R(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,u=new D;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Tt.fromBufferAttribute(e,t),Tt.normalize(),e.setXYZ(t,Tt.x,Tt.y,Tt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),p=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*h;for(let d=0;d<h;d++)f[g++]=l[p++]}return new Et(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],p=e(f,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},hc=new it,xi=new Ti,Mr=new ni,uc=new D,Sr=new D,br=new D,Tr=new D,Da=new D,Er=new D,dc=new D,wr=new D,pt=class extends wt{constructor(e=new qt,t=new Sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Er.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Da.fromBufferAttribute(u,e),o?Er.addScaledVector(Da,h):Er.addScaledVector(Da.sub(t),h))}t.add(Er)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mr.copy(n.boundingSphere),Mr.applyMatrix4(r),xi.copy(e.ray).recast(e.near),!(Mr.containsPoint(xi.origin)===!1&&(xi.intersectSphere(Mr,uc)===null||xi.origin.distanceToSquared(uc)>(e.far-e.near)**2))&&(hc.copy(r).invert(),xi.copy(e.ray).applyMatrix4(hc),!(n.boundingBox!==null&&xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,xi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],d=o[m.materialIndex],b=Math.max(m.start,p.start),T=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=b,A=T;v<A;v+=3){let w=a.getX(v),R=a.getX(v+1),P=a.getX(v+2);s=Ar(this,d,e,n,l,h,u,w,R,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){let b=a.getX(m),T=a.getX(m+1),v=a.getX(m+2);s=Ar(this,o,e,n,l,h,u,b,T,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],d=o[m.materialIndex],b=Math.max(m.start,p.start),T=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=b,A=T;v<A;v+=3){let w=v,R=v+1,P=v+2;s=Ar(this,d,e,n,l,h,u,w,R,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){let b=m,T=m+1,v=m+2;s=Ar(this,o,e,n,l,h,u,b,T,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Ou(i,e,t,n,s,r,o,a){let c;if(e.side===zt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Un,a),c===null)return null;wr.copy(a),wr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(wr);return l<t.near||l>t.far?null:{distance:l,point:wr.clone(),object:i}}function Ar(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Sr),i.getVertexPosition(c,br),i.getVertexPosition(l,Tr);let h=Ou(i,e,t,n,Sr,br,Tr,dc);if(h){let u=new D;jn.getBarycoord(dc,Sr,br,Tr,u),s&&(h.uv=jn.getInterpolatedAttribute(s,a,c,l,u,new ke)),r&&(h.uv1=jn.getInterpolatedAttribute(r,a,c,l,u,new ke)),o&&(h.normal=jn.getInterpolatedAttribute(o,a,c,l,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new D,materialIndex:0};jn.getNormal(Sr,br,Tr,f.normal),h.face=f,h.barycoord=u}return h}var si=class i extends qt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(u,2));function g(_,m,d,b,T,v,A,w,R,P,S){let M=v/R,I=A/P,N=v/2,k=A/2,G=w/2,Y=R+1,H=P+1,Q=0,V=0,oe=new D;for(let ue=0;ue<H;ue++){let Te=ue*I-k;for(let Ve=0;Ve<Y;Ve++){let tt=Ve*M-N;oe[_]=tt*b,oe[m]=Te*T,oe[d]=G,l.push(oe.x,oe.y,oe.z),oe[_]=0,oe[m]=0,oe[d]=w>0?1:-1,h.push(oe.x,oe.y,oe.z),u.push(Ve/R),u.push(1-ue/P),Q+=1}}for(let ue=0;ue<P;ue++)for(let Te=0;Te<R;Te++){let Ve=f+Te+Y*ue,tt=f+Te+Y*(ue+1),at=f+(Te+1)+Y*(ue+1),Ze=f+(Te+1)+Y*ue;c.push(Ve,tt,Ze),c.push(tt,at,Ze),V+=6}a.addGroup(p,V,S),p+=V,f+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Di(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Ut(i){let e={};for(let t=0;t<i.length;t++){let n=Di(i[t]);for(let s in n)e[s]=n[s]}return e}function Bu(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function cl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}var dh={clone:Di,merge:Ut},zu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ku=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends ii{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zu,this.fragmentShader=ku,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Di(e.uniforms),this.uniformsGroups=Bu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Vs=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qn=new D,fc=new ke,pc=new ke,Rt=class extends Vs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Or*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(da*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Or*2*Math.atan(Math.tan(da*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qn.x,Qn.y).multiplyScalar(-e/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qn.x,Qn.y).multiplyScalar(-e/Qn.z)}getViewSize(e,t){return this.getViewBounds(e,fc,pc),t.subVectors(pc,fc)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(da*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ji=-90,es=1,Vr=class extends wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rt(ji,es,e,t);s.layers=this.layers,this.add(s);let r=new Rt(ji,es,e,t);r.layers=this.layers,this.add(r);let o=new Rt(ji,es,e,t);o.layers=this.layers,this.add(o);let a=new Rt(ji,es,e,t);a.layers=this.layers,this.add(a);let c=new Rt(ji,es,e,t);c.layers=this.layers,this.add(c);let l=new Rt(ji,es,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Fs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Hs=class extends Bt{constructor(e=[],t=Pi,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Hr=class extends Mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Hs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new si(5,5,5),r=new mn({name:"CubemapFromEquirect",uniforms:Di(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zt,blending:zn});r.uniforms.tEquirect.value=t;let o=new pt(s,r),a=t.minFilter;return t.minFilter===ai&&(t.minFilter=pn),new Vr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Ln=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vu={type:"move"},as=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),d=this._getHandJoint(l,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vu)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ln;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ls=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Oe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ei=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kt,this.environmentIntensity=1,this.environmentRotation=new Kt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Gr=class extends Bt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Wt,h=Wt,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cs=class extends Et{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ts=new it,mc=new it,Cr=[],gc=new sn,Hu=new it,Ps=new pt,Ls=new ni,Gs=class extends pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Hu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ts),gc.copy(e.boundingBox).applyMatrix4(ts),this.boundingBox.union(gc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ts),Ls.copy(e.boundingSphere).applyMatrix4(ts),this.boundingSphere.union(Ls)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ps.geometry=this.geometry,Ps.material=this.material,Ps.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ls.copy(this.boundingSphere),Ls.applyMatrix4(n),e.ray.intersectsSphere(Ls)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ts),mc.multiplyMatrices(n,ts),Ps.matrixWorld=mc,Ps.raycast(e,Cr);for(let o=0,a=Cr.length;o<a;o++){let c=Cr[o];c.instanceId=r,c.object=this,t.push(c)}Cr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gr(new Float32Array(s*this.count),s,this.count,_o,_n));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ua=new D,Gu=new D,Wu=new Ne,vn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ua.subVectors(n,t).cross(Gu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ua),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Wu.getNormalMatrix(e),s=this.coplanarPoint(Ua).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},yi=new ni,Xu=new ke(.5,.5),Rr=new D,hs=class{constructor(e=new vn,t=new vn,n=new vn,s=new vn,r=new vn,o=new vn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],p=r[7],g=r[8],_=r[9],m=r[10],d=r[11],b=r[12],T=r[13],v=r[14],A=r[15];if(s[0].setComponents(l-o,p-h,d-g,A-b).normalize(),s[1].setComponents(l+o,p+h,d+g,A+b).normalize(),s[2].setComponents(l+a,p+u,d+_,A+T).normalize(),s[3].setComponents(l-a,p-u,d-_,A-T).normalize(),n)s[4].setComponents(c,f,m,v).normalize(),s[5].setComponents(l-c,p-f,d-m,A-v).normalize();else if(s[4].setComponents(l-c,p-f,d-m,A-v).normalize(),t===fn)s[5].setComponents(l+c,p+f,d+m,A+v).normalize();else if(t===Fs)s[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(e){yi.center.set(0,0,0);let t=Xu.distanceTo(e.center);return yi.radius=.7071067811865476+t,yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Rr.x=s.normal.x>0?e.max.x:e.min.x,Rr.y=s.normal.y>0?e.max.y:e.min.y,Rr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Rr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ws=class extends Bt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xs=class extends Bt{constructor(e,t,n=li,s,r,o,a=Wt,c=Wt,l,h=is,u=1){if(h!==is&&h!==ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},qs=class extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ys=class i extends qt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],g=0,_=[],m=n/2,d=0;b(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(p,2));function b(){let v=new D,A=new D,w=0,R=(t-e)/n;for(let P=0;P<=r;P++){let S=[],M=P/r,I=M*(t-e)+e;for(let N=0;N<=s;N++){let k=N/s,G=k*c+a,Y=Math.sin(G),H=Math.cos(G);A.x=I*Y,A.y=-M*n+m,A.z=I*H,u.push(A.x,A.y,A.z),v.set(Y,R,H).normalize(),f.push(v.x,v.y,v.z),p.push(k,1-M),S.push(g++)}_.push(S)}for(let P=0;P<s;P++)for(let S=0;S<r;S++){let M=_[S][P],I=_[S+1][P],N=_[S+1][P+1],k=_[S][P+1];(e>0||S!==0)&&(h.push(M,I,k),w+=3),(t>0||S!==r-1)&&(h.push(I,N,k),w+=3)}l.addGroup(d,w,0),d+=w}function T(v){let A=g,w=new ke,R=new D,P=0,S=v===!0?e:t,M=v===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*M,0),f.push(0,M,0),p.push(.5,.5),g++;let I=g;for(let N=0;N<=s;N++){let G=N/s*c+a,Y=Math.cos(G),H=Math.sin(G);R.x=S*H,R.y=m*M,R.z=S*Y,u.push(R.x,R.y,R.z),f.push(0,M,0),w.x=Y*.5+.5,w.y=H*.5*M+.5,p.push(w.x,w.y),g++}for(let N=0;N<s;N++){let k=A+N,G=I+N;v===!0?h.push(G,G+1,k):h.push(G+1,G,k),P+=3}l.addGroup(d,P,v===!0?1:2),d+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Zs=class i extends qt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new ft(r,3)),this.setAttribute("normal",new ft(r.slice(),3)),this.setAttribute("uv",new ft(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let T=new D,v=new D,A=new D;for(let w=0;w<t.length;w+=3)p(t[w+0],T),p(t[w+1],v),p(t[w+2],A),c(T,v,A,b)}function c(b,T,v,A){let w=A+1,R=[];for(let P=0;P<=w;P++){R[P]=[];let S=b.clone().lerp(v,P/w),M=T.clone().lerp(v,P/w),I=w-P;for(let N=0;N<=I;N++)N===0&&P===w?R[P][N]=S:R[P][N]=S.clone().lerp(M,N/I)}for(let P=0;P<w;P++)for(let S=0;S<2*(w-P)-1;S++){let M=Math.floor(S/2);S%2===0?(f(R[P][M+1]),f(R[P+1][M]),f(R[P][M])):(f(R[P][M+1]),f(R[P+1][M+1]),f(R[P+1][M]))}}function l(b){let T=new D;for(let v=0;v<r.length;v+=3)T.x=r[v+0],T.y=r[v+1],T.z=r[v+2],T.normalize().multiplyScalar(b),r[v+0]=T.x,r[v+1]=T.y,r[v+2]=T.z}function h(){let b=new D;for(let T=0;T<r.length;T+=3){b.x=r[T+0],b.y=r[T+1],b.z=r[T+2];let v=m(b)/2/Math.PI+.5,A=d(b)/Math.PI+.5;o.push(v,1-A)}g(),u()}function u(){for(let b=0;b<o.length;b+=6){let T=o[b+0],v=o[b+2],A=o[b+4],w=Math.max(T,v,A),R=Math.min(T,v,A);w>.9&&R<.1&&(T<.2&&(o[b+0]+=1),v<.2&&(o[b+2]+=1),A<.2&&(o[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function p(b,T){let v=b*3;T.x=e[v+0],T.y=e[v+1],T.z=e[v+2]}function g(){let b=new D,T=new D,v=new D,A=new D,w=new ke,R=new ke,P=new ke;for(let S=0,M=0;S<r.length;S+=9,M+=6){b.set(r[S+0],r[S+1],r[S+2]),T.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),w.set(o[M+0],o[M+1]),R.set(o[M+2],o[M+3]),P.set(o[M+4],o[M+5]),A.copy(b).add(T).add(v).divideScalar(3);let I=m(A);_(w,M+0,b,I),_(R,M+2,T,I),_(P,M+4,v,I)}}function _(b,T,v,A){A<0&&b.x===1&&(o[T]=b.x-1),v.x===0&&v.z===0&&(o[T]=A/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function d(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Js=class i extends Zs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var $s=class i extends Zs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Fn=class i extends qt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,p=[],g=[],_=[],m=[];for(let d=0;d<h;d++){let b=d*f-o;for(let T=0;T<l;T++){let v=T*u-r;g.push(v,-b,0),_.push(0,0,1),m.push(T/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let b=0;b<a;b++){let T=b+l*d,v=b+l*(d+1),A=b+1+l*(d+1),w=b+1+l*d;p.push(T,v,w),p.push(v,A,w)}this.setIndex(p),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(_,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var wi=class i extends qt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new D,f=new D,p=[],g=[],_=[],m=[];for(let d=0;d<=n;d++){let b=[],T=d/n,v=0;d===0&&o===0?v=.5/t:d===n&&c===Math.PI&&(v=-.5/t);for(let A=0;A<=t;A++){let w=A/t;u.x=-e*Math.cos(s+w*r)*Math.sin(o+T*a),u.y=e*Math.cos(o+T*a),u.z=e*Math.sin(s+w*r)*Math.sin(o+T*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(w+v,1-T),b.push(l++)}h.push(b)}for(let d=0;d<n;d++)for(let b=0;b<t;b++){let T=h[d][b+1],v=h[d][b],A=h[d+1][b],w=h[d+1][b+1];(d!==0||o>0)&&p.push(T,v,w),(d!==n-1||c<Math.PI)&&p.push(v,A,w)}this.setIndex(p),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(_,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ks=class i extends qt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new D,u=new D,f=new D;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let _=g/s*r,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let _=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,b=(s+1)*p+g;o.push(_,m,b),o.push(m,d,b)}this.setIndex(o),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(c,3)),this.setAttribute("uv",new ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var On=class extends ii{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rl,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Wr=class extends ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xr=class extends ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ir(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function qu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ai=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},qr=class extends Ai{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oa,endingEnd:Oa}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ba:r=e,a=2*t-n;break;case za:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ba:o=e,c=2*n-t;break;case za:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,d=-f*m+2*f*_-f*g,b=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,T=(-1-p)*m+(1.5+p)*_+.5*g,v=p*m-p*_;for(let A=0;A!==a;++A)r[A]=d*o[h+A]+b*o[l+A]+T*o[c+A]+v*o[u+A];return r}},Yr=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Zr=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Qt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ir(t,this.TimeBufferType),this.values=Ir(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ir(e.times,Array),values:Ir(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Zr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qr(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Us:t=this.InterpolantFactoryMethodDiscrete;break;case Fr:t=this.InterpolantFactoryMethodLinear;break;case Pr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Us;case this.InterpolantFactoryMethodLinear:return Fr;case this.InterpolantFactoryMethodSmooth:return Pr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&qu(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Pr,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[f+g]||_!==t[p+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Qt.prototype.ValueTypeName="";Qt.prototype.TimeBufferType=Float32Array;Qt.prototype.ValueBufferType=Float32Array;Qt.prototype.DefaultInterpolation=Fr;var ri=class extends Qt{constructor(e,t,n){super(e,t,n)}};ri.prototype.ValueTypeName="bool";ri.prototype.ValueBufferType=Array;ri.prototype.DefaultInterpolation=Us;ri.prototype.InterpolantFactoryMethodLinear=void 0;ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Jr=class extends Qt{constructor(e,t,n,s){super(e,t,n,s)}};Jr.prototype.ValueTypeName="color";var $r=class extends Qt{constructor(e,t,n,s){super(e,t,n,s)}};$r.prototype.ValueTypeName="number";var Kr=class extends Ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Xt.slerpFlat(r,0,o,l-a,o,l,c);return r}},Qs=class extends Qt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Kr(this.times,this.values,this.getValueSize(),e)}};Qs.prototype.ValueTypeName="quaternion";Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var oi=class extends Qt{constructor(e,t,n){super(e,t,n)}};oi.prototype.ValueTypeName="string";oi.prototype.ValueBufferType=Array;oi.prototype.DefaultInterpolation=Us;oi.prototype.InterpolantFactoryMethodLinear=void 0;oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Qr=class extends Qt{constructor(e,t,n,s){super(e,t,n,s)}};Qr.prototype.ValueTypeName="vector";var jr=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},fh=new jr,eo=class{constructor(e){this.manager=e!==void 0?e:fh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};eo.DEFAULT_MATERIAL_NAME="__DEFAULT";var us=class extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ci=class extends us{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Na=new it,_c=new D,xc=new D,to=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hs,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;_c.setFromMatrixPosition(e.matrixWorld),t.position.copy(_c),xc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xc),t.updateMatrixWorld(),Na.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Na,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Na)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var yc=new it,Ds=new D,Fa=new D,Ha=class extends to{constructor(){super(new Rt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ke(4,2),this._viewportCount=6,this._viewports=[new Ke(2,1,1,1),new Ke(0,1,1,1),new Ke(3,1,1,1),new Ke(1,1,1,1),new Ke(3,0,1,1),new Ke(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ds.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ds),Fa.copy(n.position),Fa.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Fa),n.updateMatrixWorld(),s.makeTranslation(-Ds.x,-Ds.y,-Ds.z),yc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yc,n.coordinateSystem,n.reversedDepth)}},Bn=class extends us{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ha}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ri=class extends Vs{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ga=class extends to{constructor(){super(new Ri(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ii=class extends us{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new Ga}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var no=class extends Rt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var hl="\\[\\]\\.:\\/",Yu=new RegExp("["+hl+"]","g"),ul="[^"+hl+"]",Zu="[^"+hl.replace("\\.","")+"]",Ju=/((?:WC+[\/:])*)/.source.replace("WC",ul),$u=/(WCOD+)?/.source.replace("WCOD",Zu),Ku=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ul),Qu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ul),ju=new RegExp("^"+Ju+$u+Ku+Qu+"$"),ed=["material","materials","bones","map"],Wa=class{constructor(e,t,n){let s=n||ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Yu,"")}static parseTrackName(e){let t=ju.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ed.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ot.Composite=Wa;ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray];ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $g=new Float32Array(1);var vc=new it,js=class{constructor(e,t,n=0,s=1/0){this.ray=new Ti(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new os,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return vc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vc),this}intersectObject(e,t=!0,n=[]){return Xa(e,this,n,t),n.sort(Mc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Xa(e[s],this,n,t);return n.sort(Mc),n}};function Mc(i,e){return i.distance-e.distance}function Xa(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Xa(r[o],e,t,!0)}}function dl(i,e,t,n){let s=td(n);switch(t){case nl:return i*e;case _o:return i*e/s.components*s.byteLength;case xo:return i*e/s.components*s.byteLength;case sl:return i*e*2/s.components*s.byteLength;case yo:return i*e*2/s.components*s.byteLength;case il:return i*e*3/s.components*s.byteLength;case rn:return i*e*4/s.components*s.byteLength;case vo:return i*e*4/s.components*s.byteLength;case ir:case sr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case rr:case or:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case So:case To:return Math.max(i,16)*Math.max(e,8)/4;case Mo:case bo:return Math.max(i,8)*Math.max(e,8)/2;case Eo:case wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ro:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Io:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Po:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Lo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Do:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case No:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case zo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ko:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Vo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ho:case Go:case Wo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Xo:case qo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Yo:case Zo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function td(i){switch(i){case gn:case Qa:return{byteLength:1,components:1};case ds:case ja:case fs:return{byteLength:2,components:1};case mo:case go:return{byteLength:2,components:4};case li:case po:case _n:return{byteLength:4,components:1};case el:case tl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Oh(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ld(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let _=u[p];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var cd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ud=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,md=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,gd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_d=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,xd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Md=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Sd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Id=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Pd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ld=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Dd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ud=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Nd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Od=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zd="gl_FragColor = linearToOutputTexel( gl_FragColor );",kd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Hd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Gd=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Wd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,qd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$d=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Kd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jd=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ef=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,tf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,nf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,of=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,af=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,cf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,hf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,uf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,df=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ff=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_f=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,yf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ef=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,wf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Af=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Cf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Rf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,If=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lf=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Df=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Uf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ff=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Of=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,zf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,qf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Yf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Zf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Jf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$f=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Kf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qf=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,jf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ep=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,np=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ip=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,sp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,lp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,gp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,_p=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,xp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Sp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,bp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Tp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ep=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ap=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Cp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Ip=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Pp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Up=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Np=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Op=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Bp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Vp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Hp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ze={alphahash_fragment:cd,alphahash_pars_fragment:hd,alphamap_fragment:ud,alphamap_pars_fragment:dd,alphatest_fragment:fd,alphatest_pars_fragment:pd,aomap_fragment:md,aomap_pars_fragment:gd,batching_pars_vertex:_d,batching_vertex:xd,begin_vertex:yd,beginnormal_vertex:vd,bsdfs:Md,iridescence_fragment:Sd,bumpmap_pars_fragment:bd,clipping_planes_fragment:Td,clipping_planes_pars_fragment:Ed,clipping_planes_pars_vertex:wd,clipping_planes_vertex:Ad,color_fragment:Cd,color_pars_fragment:Rd,color_pars_vertex:Id,color_vertex:Pd,common:Ld,cube_uv_reflection_fragment:Dd,defaultnormal_vertex:Ud,displacementmap_pars_vertex:Nd,displacementmap_vertex:Fd,emissivemap_fragment:Od,emissivemap_pars_fragment:Bd,colorspace_fragment:zd,colorspace_pars_fragment:kd,envmap_fragment:Vd,envmap_common_pars_fragment:Hd,envmap_pars_fragment:Gd,envmap_pars_vertex:Wd,envmap_physical_pars_fragment:tf,envmap_vertex:Xd,fog_vertex:qd,fog_pars_vertex:Yd,fog_fragment:Zd,fog_pars_fragment:Jd,gradientmap_pars_fragment:$d,lightmap_pars_fragment:Kd,lights_lambert_fragment:Qd,lights_lambert_pars_fragment:jd,lights_pars_begin:ef,lights_toon_fragment:nf,lights_toon_pars_fragment:sf,lights_phong_fragment:rf,lights_phong_pars_fragment:of,lights_physical_fragment:af,lights_physical_pars_fragment:lf,lights_fragment_begin:cf,lights_fragment_maps:hf,lights_fragment_end:uf,logdepthbuf_fragment:df,logdepthbuf_pars_fragment:ff,logdepthbuf_pars_vertex:pf,logdepthbuf_vertex:mf,map_fragment:gf,map_pars_fragment:_f,map_particle_fragment:xf,map_particle_pars_fragment:yf,metalnessmap_fragment:vf,metalnessmap_pars_fragment:Mf,morphinstance_vertex:Sf,morphcolor_vertex:bf,morphnormal_vertex:Tf,morphtarget_pars_vertex:Ef,morphtarget_vertex:wf,normal_fragment_begin:Af,normal_fragment_maps:Cf,normal_pars_fragment:Rf,normal_pars_vertex:If,normal_vertex:Pf,normalmap_pars_fragment:Lf,clearcoat_normal_fragment_begin:Df,clearcoat_normal_fragment_maps:Uf,clearcoat_pars_fragment:Nf,iridescence_pars_fragment:Ff,opaque_fragment:Of,packing:Bf,premultiplied_alpha_fragment:zf,project_vertex:kf,dithering_fragment:Vf,dithering_pars_fragment:Hf,roughnessmap_fragment:Gf,roughnessmap_pars_fragment:Wf,shadowmap_pars_fragment:Xf,shadowmap_pars_vertex:qf,shadowmap_vertex:Yf,shadowmask_pars_fragment:Zf,skinbase_vertex:Jf,skinning_pars_vertex:$f,skinning_vertex:Kf,skinnormal_vertex:Qf,specularmap_fragment:jf,specularmap_pars_fragment:ep,tonemapping_fragment:tp,tonemapping_pars_fragment:np,transmission_fragment:ip,transmission_pars_fragment:sp,uv_pars_fragment:rp,uv_pars_vertex:op,uv_vertex:ap,worldpos_vertex:lp,background_vert:cp,background_frag:hp,backgroundCube_vert:up,backgroundCube_frag:dp,cube_vert:fp,cube_frag:pp,depth_vert:mp,depth_frag:gp,distanceRGBA_vert:_p,distanceRGBA_frag:xp,equirect_vert:yp,equirect_frag:vp,linedashed_vert:Mp,linedashed_frag:Sp,meshbasic_vert:bp,meshbasic_frag:Tp,meshlambert_vert:Ep,meshlambert_frag:wp,meshmatcap_vert:Ap,meshmatcap_frag:Cp,meshnormal_vert:Rp,meshnormal_frag:Ip,meshphong_vert:Pp,meshphong_frag:Lp,meshphysical_vert:Dp,meshphysical_frag:Up,meshtoon_vert:Np,meshtoon_frag:Fp,points_vert:Op,points_frag:Bp,shadow_vert:zp,shadow_frag:kp,sprite_vert:Vp,sprite_frag:Hp},re={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},En={basic:{uniforms:Ut([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Ut([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Oe(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Ut([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Ut([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Ut([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new Oe(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Ut([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Ut([re.points,re.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Ut([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Ut([re.common,re.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Ut([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Ut([re.sprite,re.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:Ut([re.common,re.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:Ut([re.lights,re.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};En.physical={uniforms:Ut([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};var Jo={r:0,b:0,g:0},Ui=new Kt,Gp=new it;function Wp(i,e,t,n,s,r,o){let a=new Oe(0),c=r===!0?0:1,l,h,u=null,f=0,p=null;function g(T){let v=T.isScene===!0?T.background:null;return v&&v.isTexture&&(v=(T.backgroundBlurriness>0?t:e).get(v)),v}function _(T){let v=!1,A=g(T);A===null?d(a,c):A&&A.isColor&&(d(A,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,v){let A=g(v);A&&(A.isCubeTexture||A.mapping===tr)?(h===void 0&&(h=new pt(new si(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:Di(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ui.copy(v.backgroundRotation),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Gp.makeRotationFromEuler(Ui)),h.material.toneMapped=Xe.getTransfer(A.colorSpace)!==Qe,(u!==A||f!==A.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,p=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new pt(new Fn(2,2),new mn({name:"BackgroundMaterial",uniforms:Di(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Xe.getTransfer(A.colorSpace)!==Qe,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=A,f=A.version,p=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function d(T,v){T.getRGB(Jo,cl(i)),n.buffers.color.setClear(Jo.r,Jo.g,Jo.b,v,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,v=1){a.set(T),c=v,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,d(a,c)},render:_,addToRenderList:m,dispose:b}}function Xp(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,I,N,k,G){let Y=!1,H=u(k,N,I);r!==H&&(r=H,l(r.object)),Y=p(M,k,N,G),Y&&g(M,k,N,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,v(M,I,N,k),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,I,N){let k=N.wireframe===!0,G=n[M.id];G===void 0&&(G={},n[M.id]=G);let Y=G[I.id];Y===void 0&&(Y={},G[I.id]=Y);let H=Y[k];return H===void 0&&(H=f(c()),Y[k]=H),H}function f(M){let I=[],N=[],k=[];for(let G=0;G<t;G++)I[G]=0,N[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:k,object:M,attributes:{},index:null}}function p(M,I,N,k){let G=r.attributes,Y=I.attributes,H=0,Q=N.getAttributes();for(let V in Q)if(Q[V].location>=0){let ue=G[V],Te=Y[V];if(Te===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(Te=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(Te=M.instanceColor)),ue===void 0||ue.attribute!==Te||Te&&ue.data!==Te.data)return!0;H++}return r.attributesNum!==H||r.index!==k}function g(M,I,N,k){let G={},Y=I.attributes,H=0,Q=N.getAttributes();for(let V in Q)if(Q[V].location>=0){let ue=Y[V];ue===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(ue=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(ue=M.instanceColor));let Te={};Te.attribute=ue,ue&&ue.data&&(Te.data=ue.data),G[V]=Te,H++}r.attributes=G,r.attributesNum=H,r.index=k}function _(){let M=r.newAttributes;for(let I=0,N=M.length;I<N;I++)M[I]=0}function m(M){d(M,0)}function d(M,I){let N=r.newAttributes,k=r.enabledAttributes,G=r.attributeDivisors;N[M]=1,k[M]===0&&(i.enableVertexAttribArray(M),k[M]=1),G[M]!==I&&(i.vertexAttribDivisor(M,I),G[M]=I)}function b(){let M=r.newAttributes,I=r.enabledAttributes;for(let N=0,k=I.length;N<k;N++)I[N]!==M[N]&&(i.disableVertexAttribArray(N),I[N]=0)}function T(M,I,N,k,G,Y,H){H===!0?i.vertexAttribIPointer(M,I,N,G,Y):i.vertexAttribPointer(M,I,N,k,G,Y)}function v(M,I,N,k){_();let G=k.attributes,Y=N.getAttributes(),H=I.defaultAttributeValues;for(let Q in Y){let V=Y[Q];if(V.location>=0){let oe=G[Q];if(oe===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(oe=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(oe=M.instanceColor)),oe!==void 0){let ue=oe.normalized,Te=oe.itemSize,Ve=e.get(oe);if(Ve===void 0)continue;let tt=Ve.buffer,at=Ve.type,Ze=Ve.bytesPerElement,Z=at===i.INT||at===i.UNSIGNED_INT||oe.gpuType===po;if(oe.isInterleavedBufferAttribute){let K=oe.data,pe=K.stride,Le=oe.offset;if(K.isInstancedInterleavedBuffer){for(let be=0;be<V.locationSize;be++)d(V.location+be,K.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let be=0;be<V.locationSize;be++)m(V.location+be);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let be=0;be<V.locationSize;be++)T(V.location+be,Te/V.locationSize,at,ue,pe*Ze,(Le+Te/V.locationSize*be)*Ze,Z)}else{if(oe.isInstancedBufferAttribute){for(let K=0;K<V.locationSize;K++)d(V.location+K,oe.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let K=0;K<V.locationSize;K++)m(V.location+K);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let K=0;K<V.locationSize;K++)T(V.location+K,Te/V.locationSize,at,ue,Te*Ze,Te/V.locationSize*K*Ze,Z)}}else if(H!==void 0){let ue=H[Q];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv(V.location,ue);break;case 3:i.vertexAttrib3fv(V.location,ue);break;case 4:i.vertexAttrib4fv(V.location,ue);break;default:i.vertexAttrib1fv(V.location,ue)}}}}b()}function A(){P();for(let M in n){let I=n[M];for(let N in I){let k=I[N];for(let G in k)h(k[G].object),delete k[G];delete I[N]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let N in I){let k=I[N];for(let G in k)h(k[G].object),delete k[G];delete I[N]}delete n[M.id]}function R(M){for(let I in n){let N=n[I];if(N[M.id]===void 0)continue;let k=N[M.id];for(let G in k)h(k[G].object),delete k[G];delete N[M.id]}}function P(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function qp(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function c(l,h,u,f){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Yp(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==rn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let P=R===fs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==gn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==_n&&!P)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:v,vertexTextures:A,maxSamples:w}}function Zp(i){let e=this,t=null,n=0,s=!1,r=!1,o=new vn,a=new Ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let b=r?0:n,T=b*4,v=d.clippingState||null;c.value=v,v=h(g,f,T,p);for(let A=0;A!==T;++A)v[A]=t[A];d.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let d=p+_*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<d)&&(m=new Float32Array(d));for(let T=0,v=p;T!==_;++T,v+=4)o.copy(u[T]).applyMatrix4(b,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Jp(i){let e=new WeakMap;function t(o,a){return a===ho?o.mapping=Pi:a===uo&&(o.mapping=Li),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ho||a===uo)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Hr(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var _s=4,ph=[.125,.215,.35,.446,.526,.582],Oi=20,fl=new Ri,mh=new Oe,pl=null,ml=0,gl=0,_l=!1,Fi=(1+Math.sqrt(5))/2,gs=1/Fi,gh=[new D(-Fi,gs,0),new D(Fi,gs,0),new D(-gs,0,Fi),new D(gs,0,Fi),new D(0,Fi,-gs),new D(0,Fi,gs),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],$p=new D,Qo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=$p}=r;pl=this._renderer.getRenderTarget(),ml=this._renderer.getActiveCubeFace(),gl=this._renderer.getActiveMipmapLevel(),_l=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(pl,ml,gl),this._renderer.xr.enabled=_l,e.scissorTest=!1,$o(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Pi||e.mapping===Li?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pl=this._renderer.getRenderTarget(),ml=this._renderer.getActiveCubeFace(),gl=this._renderer.getActiveMipmapLevel(),_l=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:fs,format:rn,colorSpace:bi,depthBuffer:!1},s=_h(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_h(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kp(r)),this._blurMaterial=Qp(r,e,t)}return s}_compileMaterial(e){let t=new pt(this._lodPlanes[0],e);this._renderer.compile(t,fl)}_sceneToCubeUV(e,t,n,s,r){let c=new Rt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(mh),u.toneMapping=kn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new Sn({name:"PMREM.Background",side:zt,depthWrite:!1,depthTest:!1}),m=new pt(new si,_),d=!1,b=e.background;b?b.isColor&&(_.color.copy(b),e.background=null,d=!0):(_.color.copy(mh),d=!0);for(let T=0;T<6;T++){let v=T%3;v===0?(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[T],r.y,r.z)):v===1?(c.up.set(0,0,l[T]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[T],r.z)):(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[T]));let A=this._cubeSize;$o(s,v*A,T>2?A:0,A,A),u.setRenderTarget(s),d&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=f,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Pi||e.mapping===Li;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=yh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new pt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;$o(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,fl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=gh[(s-r-1)%gh.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new pt(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Oi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Oi;m>Oi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Oi}`);let d=[],b=0;for(let R=0;R<Oi;++R){let P=R/_,S=Math.exp(-P*P/2);d.push(S),R===0?b+=S:R<m&&(b+=2*S)}for(let R=0;R<d.length;R++)d[R]=d[R]/b;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:T}=this;f.dTheta.value=g,f.mipInt.value=T-n;let v=this._sizeLods[s],A=3*v*(s>T-_s?s-T+_s:0),w=4*(this._cubeSize-v);$o(t,A,w,3*v,2*v),c.setRenderTarget(t),c.render(u,fl)}};function Kp(i){let e=[],t=[],n=[],s=i,r=i-_s+1+ph.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-_s?c=ph[o-i+_s-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,d=1,b=new Float32Array(_*g*p),T=new Float32Array(m*g*p),v=new Float32Array(d*g*p);for(let w=0;w<p;w++){let R=w%3*2/3-1,P=w>2?0:-1,S=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];b.set(S,_*g*w),T.set(f,m*g*w);let M=[w,w,w,w,w,w];v.set(M,d*g*w)}let A=new qt;A.setAttribute("position",new Et(b,_)),A.setAttribute("uv",new Et(T,m)),A.setAttribute("faceIndex",new Et(v,d)),e.push(A),s>_s&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function _h(i,e,t){let n=new Mn(i,e,t);return n.texture.mapping=tr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $o(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Qp(i,e,t){let n=new Float32Array(Oi),s=new D(0,1,0);return new mn({name:"SphericalGaussianBlur",defines:{n:Oi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Al(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function xh(){return new mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Al(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function yh(){return new mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Al(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Al(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function jp(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ho||c===uo,h=c===Pi||c===Li;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Qo(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Qo(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function em(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ss("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function tm(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let p in f)e.update(f[p],i.ARRAY_BUFFER)}function l(u){let f=[],p=u.index,g=u.attributes.position,_=0;if(p!==null){let b=p.array;_=p.version;for(let T=0,v=b.length;T<v;T+=3){let A=b[T+0],w=b[T+1],R=b[T+2];f.push(A,w,w,R,R,A)}}else if(g!==void 0){let b=g.array;_=g.version;for(let T=0,v=b.length/3-1;T<v;T+=3){let A=T+0,w=T+1,R=T+2;f.push(A,w,w,R,R,A)}}else return;let m=new(ll(f)?ks:zs)(f,1);m.version=_;let d=r.get(u);d&&e.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function nm(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*o),t.update(p,n,1)}function l(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*o,g),t.update(p,n,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function u(f,p,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)l(f[d]/o,p[d],_[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,_,0,g);let d=0;for(let b=0;b<g;b++)d+=p[b]*_[b];t.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function im(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function sm(i,e,t){let n=new WeakMap,s=new Ke;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let S=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],T=0;p===!0&&(T=1),g===!0&&(T=2),_===!0&&(T=3);let v=a.attributes.position.count*T,A=1;v>e.maxTextureSize&&(A=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*A*4*u),R=new Bs(w,v,A,u);R.type=_n,R.needsUpdate=!0;let P=T*4;for(let M=0;M<u;M++){let I=m[M],N=d[M],k=b[M],G=v*A*4*M;for(let Y=0;Y<I.count;Y++){let H=Y*P;p===!0&&(s.fromBufferAttribute(I,Y),w[G+H+0]=s.x,w[G+H+1]=s.y,w[G+H+2]=s.z,w[G+H+3]=0),g===!0&&(s.fromBufferAttribute(N,Y),w[G+H+4]=s.x,w[G+H+5]=s.y,w[G+H+6]=s.z,w[G+H+7]=0),_===!0&&(s.fromBufferAttribute(k,Y),w[G+H+8]=s.x,w[G+H+9]=s.y,w[G+H+10]=s.z,w[G+H+11]=k.itemSize===4?s.w:1)}}f={count:u,texture:R,size:new ke(v,A)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function rm(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Bh=new Bt,vh=new Xs(1,1),zh=new Bs,kh=new kr,Vh=new Hs,Mh=[],Sh=[],bh=new Float32Array(16),Th=new Float32Array(9),Eh=new Float32Array(4);function ys(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Mh[s];if(r===void 0&&(r=new Float32Array(s),Mh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function vt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ea(i,e){let t=Sh[e];t===void 0&&(t=new Int32Array(e),Sh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function om(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function am(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2fv(this.addr,e),vt(t,e)}}function lm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yt(t,e))return;i.uniform3fv(this.addr,e),vt(t,e)}}function cm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4fv(this.addr,e),vt(t,e)}}function hm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),vt(t,e)}else{if(yt(t,n))return;Eh.set(n),i.uniformMatrix2fv(this.addr,!1,Eh),vt(t,n)}}function um(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),vt(t,e)}else{if(yt(t,n))return;Th.set(n),i.uniformMatrix3fv(this.addr,!1,Th),vt(t,n)}}function dm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),vt(t,e)}else{if(yt(t,n))return;bh.set(n),i.uniformMatrix4fv(this.addr,!1,bh),vt(t,n)}}function fm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function pm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2iv(this.addr,e),vt(t,e)}}function mm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;i.uniform3iv(this.addr,e),vt(t,e)}}function gm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4iv(this.addr,e),vt(t,e)}}function _m(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function xm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2uiv(this.addr,e),vt(t,e)}}function ym(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;i.uniform3uiv(this.addr,e),vt(t,e)}}function vm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4uiv(this.addr,e),vt(t,e)}}function Mm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(vh.compareFunction=ol,r=vh):r=Bh,t.setTexture2D(e||r,s)}function Sm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||kh,s)}function bm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Vh,s)}function Tm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||zh,s)}function Em(i){switch(i){case 5126:return om;case 35664:return am;case 35665:return lm;case 35666:return cm;case 35674:return hm;case 35675:return um;case 35676:return dm;case 5124:case 35670:return fm;case 35667:case 35671:return pm;case 35668:case 35672:return mm;case 35669:case 35673:return gm;case 5125:return _m;case 36294:return xm;case 36295:return ym;case 36296:return vm;case 35678:case 36198:case 36298:case 36306:case 35682:return Mm;case 35679:case 36299:case 36307:return Sm;case 35680:case 36300:case 36308:case 36293:return bm;case 36289:case 36303:case 36311:case 36292:return Tm}}function wm(i,e){i.uniform1fv(this.addr,e)}function Am(i,e){let t=ys(e,this.size,2);i.uniform2fv(this.addr,t)}function Cm(i,e){let t=ys(e,this.size,3);i.uniform3fv(this.addr,t)}function Rm(i,e){let t=ys(e,this.size,4);i.uniform4fv(this.addr,t)}function Im(i,e){let t=ys(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Pm(i,e){let t=ys(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Lm(i,e){let t=ys(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Dm(i,e){i.uniform1iv(this.addr,e)}function Um(i,e){i.uniform2iv(this.addr,e)}function Nm(i,e){i.uniform3iv(this.addr,e)}function Fm(i,e){i.uniform4iv(this.addr,e)}function Om(i,e){i.uniform1uiv(this.addr,e)}function Bm(i,e){i.uniform2uiv(this.addr,e)}function zm(i,e){i.uniform3uiv(this.addr,e)}function km(i,e){i.uniform4uiv(this.addr,e)}function Vm(i,e,t){let n=this.cache,s=e.length,r=ea(t,s);yt(n,r)||(i.uniform1iv(this.addr,r),vt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Bh,r[o])}function Hm(i,e,t){let n=this.cache,s=e.length,r=ea(t,s);yt(n,r)||(i.uniform1iv(this.addr,r),vt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||kh,r[o])}function Gm(i,e,t){let n=this.cache,s=e.length,r=ea(t,s);yt(n,r)||(i.uniform1iv(this.addr,r),vt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Vh,r[o])}function Wm(i,e,t){let n=this.cache,s=e.length,r=ea(t,s);yt(n,r)||(i.uniform1iv(this.addr,r),vt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||zh,r[o])}function Xm(i){switch(i){case 5126:return wm;case 35664:return Am;case 35665:return Cm;case 35666:return Rm;case 35674:return Im;case 35675:return Pm;case 35676:return Lm;case 5124:case 35670:return Dm;case 35667:case 35671:return Um;case 35668:case 35672:return Nm;case 35669:case 35673:return Fm;case 5125:return Om;case 36294:return Bm;case 36295:return zm;case 36296:return km;case 35678:case 36198:case 36298:case 36306:case 35682:return Vm;case 35679:case 36299:case 36307:return Hm;case 35680:case 36300:case 36308:case 36293:return Gm;case 36289:case 36303:case 36311:case 36292:return Wm}}var yl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Em(t.type)}},vl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xm(t.type)}},Ml=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},xl=/(\w+)(\])?(\[|\.)?/g;function wh(i,e){i.seq.push(e),i.map[e.id]=e}function qm(i,e,t){let n=i.name,s=n.length;for(xl.lastIndex=0;;){let r=xl.exec(n),o=xl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){wh(t,l===void 0?new yl(a,i,e):new vl(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Ml(a),wh(t,u)),t=u}}}var xs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);qm(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Ah(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ym=37297,Zm=0;function Jm(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Ch=new Ne;function $m(i){Xe._getMatrix(Ch,Xe.workingColorSpace,i);let e=`mat3( ${Ch.elements.map(t=>t.toFixed(4))} )`;switch(Xe.getTransfer(i)){case Ns:return[e,"LinearTransferOETF"];case Qe:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Rh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Jm(i.getShaderSource(e),a)}else return r}function Km(i,e){let t=$m(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Qm(i,e){let t;switch(e){case Xc:t="Linear";break;case qc:t="Reinhard";break;case Yc:t="Cineon";break;case Zc:t="ACESFilmic";break;case $c:t="AgX";break;case Kc:t="Neutral";break;case Jc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ko=new D;function jm(){Xe.getLuminanceCoefficients(Ko);let i=Ko.x.toFixed(4),e=Ko.y.toFixed(4),t=Ko.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lr).join(`
`)}function tg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ng(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function lr(i){return i!==""}function Ih(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ph(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ig=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sl(i){return i.replace(ig,rg)}var sg=new Map;function rg(i,e){let t=ze[e];if(t===void 0){let n=sg.get(e);if(n!==void 0)t=ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Sl(t)}var og=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lh(i){return i.replace(og,ag)}function ag(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Dh(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function lg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===er?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Tc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bn&&(e="SHADOWMAP_TYPE_VSM"),e}function cg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Pi:case Li:e="ENVMAP_TYPE_CUBE";break;case tr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function hg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Li:e="ENVMAP_MODE_REFRACTION";break}return e}function ug(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case $a:e="ENVMAP_BLENDING_MULTIPLY";break;case Gc:e="ENVMAP_BLENDING_MIX";break;case Wc:e="ENVMAP_BLENDING_ADD";break}return e}function dg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function fg(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=lg(t),l=cg(t),h=hg(t),u=ug(t),f=dg(t),p=eg(t),g=tg(r),_=s.createProgram(),m,d,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(lr).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(lr).join(`
`),d.length>0&&(d+=`
`)):(m=[Dh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lr).join(`
`),d=[Dh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==kn?"#define TONE_MAPPING":"",t.toneMapping!==kn?ze.tonemapping_pars_fragment:"",t.toneMapping!==kn?Qm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,Km("linearToOutputTexel",t.outputColorSpace),jm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(lr).join(`
`)),o=Sl(o),o=Ih(o,t),o=Ph(o,t),a=Sl(a),a=Ih(a,t),a=Ph(a,t),o=Lh(o),a=Lh(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===al?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===al?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let T=b+m+o,v=b+d+a,A=Ah(s,s.VERTEX_SHADER,T),w=Ah(s,s.FRAGMENT_SHADER,v);s.attachShader(_,A),s.attachShader(_,w),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(I){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(_)||"",k=s.getShaderInfoLog(A)||"",G=s.getShaderInfoLog(w)||"",Y=N.trim(),H=k.trim(),Q=G.trim(),V=!0,oe=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,w);else{let ue=Rh(s,A,"vertex"),Te=Rh(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+Y+`
`+ue+`
`+Te)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(H===""||Q==="")&&(oe=!1);oe&&(I.diagnostics={runnable:V,programLog:Y,vertexShader:{log:H,prefix:m},fragmentShader:{log:Q,prefix:d}})}s.deleteShader(A),s.deleteShader(w),P=new xs(s,_),S=ng(s,_)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,Ym)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zm++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=w,this}var pg=0,bl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Tl(e),t.set(e,n)),n}},Tl=class{constructor(e){this.id=pg++,this.code=e,this.usedTimes=0}};function mg(i,e,t,n,s,r,o){let a=new os,c=new bl,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,M,I,N,k){let G=N.fog,Y=k.geometry,H=S.isMeshStandardMaterial?N.environment:null,Q=(S.isMeshStandardMaterial?t:e).get(S.envMap||H),V=Q&&Q.mapping===tr?Q.image.height:null,oe=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let ue=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Te=ue!==void 0?ue.length:0,Ve=0;Y.morphAttributes.position!==void 0&&(Ve=1),Y.morphAttributes.normal!==void 0&&(Ve=2),Y.morphAttributes.color!==void 0&&(Ve=3);let tt,at,Ze,Z;if(oe){let Je=En[oe];tt=Je.vertexShader,at=Je.fragmentShader}else tt=S.vertexShader,at=S.fragmentShader,c.update(S),Ze=c.getVertexShaderID(S),Z=c.getFragmentShaderID(S);let K=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),Le=k.isInstancedMesh===!0,be=k.isBatchedMesh===!0,We=!!S.map,Pt=!!S.matcap,C=!!Q,lt=!!S.aoMap,Ue=!!S.lightMap,Ie=!!S.bumpMap,_e=!!S.normalMap,ct=!!S.displacementMap,xe=!!S.emissiveMap,Be=!!S.metalnessMap,bt=!!S.roughnessMap,_t=S.anisotropy>0,E=S.clearcoat>0,x=S.dispersion>0,O=S.iridescence>0,X=S.sheen>0,$=S.transmission>0,W=_t&&!!S.anisotropyMap,Se=E&&!!S.clearcoatMap,ie=E&&!!S.clearcoatNormalMap,ye=E&&!!S.clearcoatRoughnessMap,ve=O&&!!S.iridescenceMap,te=O&&!!S.iridescenceThicknessMap,ce=X&&!!S.sheenColorMap,Ce=X&&!!S.sheenRoughnessMap,Me=!!S.specularMap,ae=!!S.specularColorMap,Fe=!!S.specularIntensityMap,L=$&&!!S.transmissionMap,ne=$&&!!S.thicknessMap,se=!!S.gradientMap,fe=!!S.alphaMap,j=S.alphaTest>0,J=!!S.alphaHash,ge=!!S.extensions,De=kn;S.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(De=i.toneMapping);let nt={shaderID:oe,shaderType:S.type,shaderName:S.name,vertexShader:tt,fragmentShader:at,defines:S.defines,customVertexShaderID:Ze,customFragmentShaderID:Z,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:be,batchingColor:be&&k._colorsTexture!==null,instancing:Le,instancingColor:Le&&k.instanceColor!==null,instancingMorph:Le&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:bi,alphaToCoverage:!!S.alphaToCoverage,map:We,matcap:Pt,envMap:C,envMapMode:C&&Q.mapping,envMapCubeUVHeight:V,aoMap:lt,lightMap:Ue,bumpMap:Ie,normalMap:_e,displacementMap:f&&ct,emissiveMap:xe,normalMapObjectSpace:_e&&S.normalMapType===th,normalMapTangentSpace:_e&&S.normalMapType===rl,metalnessMap:Be,roughnessMap:bt,anisotropy:_t,anisotropyMap:W,clearcoat:E,clearcoatMap:Se,clearcoatNormalMap:ie,clearcoatRoughnessMap:ye,dispersion:x,iridescence:O,iridescenceMap:ve,iridescenceThicknessMap:te,sheen:X,sheenColorMap:ce,sheenRoughnessMap:Ce,specularMap:Me,specularColorMap:ae,specularIntensityMap:Fe,transmission:$,transmissionMap:L,thicknessMap:ne,gradientMap:se,opaque:S.transparent===!1&&S.blending===Mi&&S.alphaToCoverage===!1,alphaMap:fe,alphaTest:j,alphaHash:J,combine:S.combine,mapUv:We&&_(S.map.channel),aoMapUv:lt&&_(S.aoMap.channel),lightMapUv:Ue&&_(S.lightMap.channel),bumpMapUv:Ie&&_(S.bumpMap.channel),normalMapUv:_e&&_(S.normalMap.channel),displacementMapUv:ct&&_(S.displacementMap.channel),emissiveMapUv:xe&&_(S.emissiveMap.channel),metalnessMapUv:Be&&_(S.metalnessMap.channel),roughnessMapUv:bt&&_(S.roughnessMap.channel),anisotropyMapUv:W&&_(S.anisotropyMap.channel),clearcoatMapUv:Se&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:ie&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:te&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&_(S.sheenRoughnessMap.channel),specularMapUv:Me&&_(S.specularMap.channel),specularColorMapUv:ae&&_(S.specularColorMap.channel),specularIntensityMapUv:Fe&&_(S.specularIntensityMap.channel),transmissionMapUv:L&&_(S.transmissionMap.channel),thicknessMapUv:ne&&_(S.thicknessMap.channel),alphaMapUv:fe&&_(S.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(_e||_t),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!Y.attributes.uv&&(We||fe),fog:!!G,useFog:S.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pe,skinning:k.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:Ve,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:De,decodeVideoTexture:We&&S.map.isVideoTexture===!0&&Xe.getTransfer(S.map.colorSpace)===Qe,decodeVideoTextureEmissive:xe&&S.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(S.emissiveMap.colorSpace)===Qe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Tn,flipSided:S.side===zt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ge&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&S.extensions.multiDraw===!0||be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return nt.vertexUv1s=l.has(1),nt.vertexUv2s=l.has(2),nt.vertexUv3s=l.has(3),l.clear(),nt}function d(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)M.push(I),M.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(b(M,S),T(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function b(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function T(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){let M=g[S.type],I;if(M){let N=En[M];I=dh.clone(N.uniforms)}else I=S.uniforms;return I}function A(S,M){let I;for(let N=0,k=h.length;N<k;N++){let G=h[N];if(G.cacheKey===M){I=G,++I.usedTimes;break}}return I===void 0&&(I=new fg(i,M,S,r),h.push(I)),I}function w(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function R(S){c.remove(S)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:A,releaseProgram:w,releaseShaderCache:R,programs:h,dispose:P}}function gg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function _g(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Uh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Nh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,p,g,_,m){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=_,d.group=m),e++,d}function a(u,f,p,g,_,m){let d=o(u,f,p,g,_,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):t.push(d)}function c(u,f,p,g,_,m){let d=o(u,f,p,g,_,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function l(u,f){t.length>1&&t.sort(u||_g),n.length>1&&n.sort(f||Uh),s.length>1&&s.sort(f||Uh)}function h(){for(let u=e,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function xg(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Nh,i.set(n,[o])):s>=r.length?(o=new Nh,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function yg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Oe};break;case"SpotLight":t={position:new D,direction:new D,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function vg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Mg=0;function Sg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function bg(i){let e=new yg,t=vg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let s=new D,r=new it,o=new it;function a(l){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,_=0,m=0,d=0,b=0,T=0,v=0,A=0,w=0,R=0;l.sort(Sg);for(let S=0,M=l.length;S<M;S++){let I=l[S],N=I.color,k=I.intensity,G=I.distance,Y=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=N.r*k,u+=N.g*k,f+=N.b*k;else if(I.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(I.sh.coefficients[H],k);R++}else if(I.isDirectionalLight){let H=e.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,V=t.get(I);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=Y,n.directionalShadowMatrix[p]=I.shadow.matrix,b++}n.directional[p]=H,p++}else if(I.isSpotLight){let H=e.get(I);H.position.setFromMatrixPosition(I.matrixWorld),H.color.copy(N).multiplyScalar(k),H.distance=G,H.coneCos=Math.cos(I.angle),H.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),H.decay=I.decay,n.spot[_]=H;let Q=I.shadow;if(I.map&&(n.spotLightMap[A]=I.map,A++,Q.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[_]=Q.matrix,I.castShadow){let V=t.get(I);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,n.spotShadow[_]=V,n.spotShadowMap[_]=Y,v++}_++}else if(I.isRectAreaLight){let H=e.get(I);H.color.copy(N).multiplyScalar(k),H.halfWidth.set(I.width*.5,0,0),H.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=H,m++}else if(I.isPointLight){let H=e.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),H.distance=I.distance,H.decay=I.decay,I.castShadow){let Q=I.shadow,V=t.get(I);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,V.shadowCameraNear=Q.camera.near,V.shadowCameraFar=Q.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=I.shadow.matrix,T++}n.point[g]=H,g++}else if(I.isHemisphereLight){let H=e.get(I);H.skyColor.copy(I.color).multiplyScalar(k),H.groundColor.copy(I.groundColor).multiplyScalar(k),n.hemi[d]=H,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=re.LTC_FLOAT_1,n.rectAreaLTC2=re.LTC_FLOAT_2):(n.rectAreaLTC1=re.LTC_HALF_1,n.rectAreaLTC2=re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==d||P.numDirectionalShadows!==b||P.numPointShadows!==T||P.numSpotShadows!==v||P.numSpotMaps!==A||P.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=v+A-w,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=R,P.directionalLength=p,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=d,P.numDirectionalShadows=b,P.numPointShadows=T,P.numSpotShadows=v,P.numSpotMaps=A,P.numLightProbes=R,n.version=Mg++)}function c(l,h){let u=0,f=0,p=0,g=0,_=0,m=h.matrixWorldInverse;for(let d=0,b=l.length;d<b;d++){let T=l[d];if(T.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(T.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(T.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(T.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(T.width*.5,0,0),v.halfHeight.set(0,T.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(T.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(m),f++}else if(T.isHemisphereLight){let v=n.hemi[_];v.direction.setFromMatrixPosition(T.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function Fh(i){let e=new bg(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Tg(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Fh(i),e.set(s,[a])):r>=o.length?(a=new Fh(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Eg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Ag(i,e,t){let n=new hs,s=new ke,r=new ke,o=new Ke,a=new Wr({depthPacking:eh}),c=new Xr,l={},h=t.maxTextureSize,u={[Un]:zt,[zt]:Un,[Tn]:Tn},f=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:Eg,fragmentShader:wg}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new qt;g.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new pt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=er;let d=this.type;this.render=function(w,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(zn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let k=d!==bn&&this.type===bn,G=d===bn&&this.type!==bn;for(let Y=0,H=w.length;Y<H;Y++){let Q=w[Y],V=Q.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let oe=V.getFrameExtents();if(s.multiply(oe),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/oe.x),s.x=r.x*oe.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/oe.y),s.y=r.y*oe.y,V.mapSize.y=r.y)),V.map===null||k===!0||G===!0){let Te=this.type!==bn?{minFilter:Wt,magFilter:Wt}:{};V.map!==null&&V.map.dispose(),V.map=new Mn(s.x,s.y,Te),V.map.texture.name=Q.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let ue=V.getViewportCount();for(let Te=0;Te<ue;Te++){let Ve=V.getViewport(Te);o.set(r.x*Ve.x,r.y*Ve.y,r.x*Ve.z,r.y*Ve.w),N.viewport(o),V.updateMatrices(Q,Te),n=V.getFrustum(),v(R,P,V.camera,Q,this.type)}V.isPointLightShadow!==!0&&this.type===bn&&b(V,P),V.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(S,M,I)};function b(w,R){let P=e.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Mn(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(R,null,P,f,_,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(R,null,P,p,_,null)}function T(w,R,P,S){let M=null,I=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)M=I;else if(M=P.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let N=M.uuid,k=R.uuid,G=l[N];G===void 0&&(G={},l[N]=G);let Y=G[k];Y===void 0&&(Y=M.clone(),G[k]=Y,R.addEventListener("dispose",A)),M=Y}if(M.visible=R.visible,M.wireframe=R.wireframe,S===bn?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:u[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let N=i.properties.get(M);N.light=P}return M}function v(w,R,P,S,M){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===bn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);let k=e.update(w),G=w.material;if(Array.isArray(G)){let Y=k.groups;for(let H=0,Q=Y.length;H<Q;H++){let V=Y[H],oe=G[V.materialIndex];if(oe&&oe.visible){let ue=T(w,oe,S,M);w.onBeforeShadow(i,w,R,P,k,ue,V),i.renderBufferDirect(P,null,k,ue,w,V),w.onAfterShadow(i,w,R,P,k,ue,V)}}}else if(G.visible){let Y=T(w,G,S,M);w.onBeforeShadow(i,w,R,P,k,Y,null),i.renderBufferDirect(P,null,k,Y,w,null),w.onAfterShadow(i,w,R,P,k,Y,null)}}let N=w.children;for(let k=0,G=N.length;k<G;k++)v(N[k],R,P,S,M)}function A(w){w.target.removeEventListener("dispose",A);for(let P in l){let S=l[P],M=w.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var Cg={[io]:so,[ro]:lo,[oo]:co,[Si]:ao,[so]:io,[lo]:ro,[co]:oo,[ao]:Si};function Rg(i,e){function t(){let L=!1,ne=new Ke,se=null,fe=new Ke(0,0,0,0);return{setMask:function(j){se!==j&&!L&&(i.colorMask(j,j,j,j),se=j)},setLocked:function(j){L=j},setClear:function(j,J,ge,De,nt){nt===!0&&(j*=De,J*=De,ge*=De),ne.set(j,J,ge,De),fe.equals(ne)===!1&&(i.clearColor(j,J,ge,De),fe.copy(ne))},reset:function(){L=!1,se=null,fe.set(-1,0,0,0)}}}function n(){let L=!1,ne=!1,se=null,fe=null,j=null;return{setReversed:function(J){if(ne!==J){let ge=e.get("EXT_clip_control");J?ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.ZERO_TO_ONE_EXT):ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.NEGATIVE_ONE_TO_ONE_EXT),ne=J;let De=j;j=null,this.setClear(De)}},getReversed:function(){return ne},setTest:function(J){J?K(i.DEPTH_TEST):pe(i.DEPTH_TEST)},setMask:function(J){se!==J&&!L&&(i.depthMask(J),se=J)},setFunc:function(J){if(ne&&(J=Cg[J]),fe!==J){switch(J){case io:i.depthFunc(i.NEVER);break;case so:i.depthFunc(i.ALWAYS);break;case ro:i.depthFunc(i.LESS);break;case Si:i.depthFunc(i.LEQUAL);break;case oo:i.depthFunc(i.EQUAL);break;case ao:i.depthFunc(i.GEQUAL);break;case lo:i.depthFunc(i.GREATER);break;case co:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=J}},setLocked:function(J){L=J},setClear:function(J){j!==J&&(ne&&(J=1-J),i.clearDepth(J),j=J)},reset:function(){L=!1,se=null,fe=null,j=null,ne=!1}}}function s(){let L=!1,ne=null,se=null,fe=null,j=null,J=null,ge=null,De=null,nt=null;return{setTest:function(Je){L||(Je?K(i.STENCIL_TEST):pe(i.STENCIL_TEST))},setMask:function(Je){ne!==Je&&!L&&(i.stencilMask(Je),ne=Je)},setFunc:function(Je,wn,yn){(se!==Je||fe!==wn||j!==yn)&&(i.stencilFunc(Je,wn,yn),se=Je,fe=wn,j=yn)},setOp:function(Je,wn,yn){(J!==Je||ge!==wn||De!==yn)&&(i.stencilOp(Je,wn,yn),J=Je,ge=wn,De=yn)},setLocked:function(Je){L=Je},setClear:function(Je){nt!==Je&&(i.clearStencil(Je),nt=Je)},reset:function(){L=!1,ne=null,se=null,fe=null,j=null,J=null,ge=null,De=null,nt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,b=null,T=null,v=null,A=null,w=null,R=new Oe(0,0,0),P=0,S=!1,M=null,I=null,N=null,k=null,G=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Q=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=Q>=1):V.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=Q>=2);let oe=null,ue={},Te=i.getParameter(i.SCISSOR_BOX),Ve=i.getParameter(i.VIEWPORT),tt=new Ke().fromArray(Te),at=new Ke().fromArray(Ve);function Ze(L,ne,se,fe){let j=new Uint8Array(4),J=i.createTexture();i.bindTexture(L,J),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ge=0;ge<se;ge++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,j):i.texImage2D(ne+ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,j);return J}let Z={};Z[i.TEXTURE_2D]=Ze(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=Ze(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=Ze(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=Ze(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(Si),Ie(!1),_e(qa),K(i.CULL_FACE),lt(zn);function K(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function pe(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Le(L,ne){return u[L]!==ne?(i.bindFramebuffer(L,ne),u[L]=ne,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ne),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ne),!0):!1}function be(L,ne){let se=p,fe=!1;if(L){se=f.get(ne),se===void 0&&(se=[],f.set(ne,se));let j=L.textures;if(se.length!==j.length||se[0]!==i.COLOR_ATTACHMENT0){for(let J=0,ge=j.length;J<ge;J++)se[J]=i.COLOR_ATTACHMENT0+J;se.length=j.length,fe=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,fe=!0);fe&&i.drawBuffers(se)}function We(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let Pt={[ti]:i.FUNC_ADD,[wc]:i.FUNC_SUBTRACT,[Ac]:i.FUNC_REVERSE_SUBTRACT};Pt[Cc]=i.MIN,Pt[Rc]=i.MAX;let C={[Ic]:i.ZERO,[Pc]:i.ONE,[Lc]:i.SRC_COLOR,[Lr]:i.SRC_ALPHA,[Bc]:i.SRC_ALPHA_SATURATE,[Fc]:i.DST_COLOR,[Uc]:i.DST_ALPHA,[Dc]:i.ONE_MINUS_SRC_COLOR,[Dr]:i.ONE_MINUS_SRC_ALPHA,[Oc]:i.ONE_MINUS_DST_COLOR,[Nc]:i.ONE_MINUS_DST_ALPHA,[zc]:i.CONSTANT_COLOR,[kc]:i.ONE_MINUS_CONSTANT_COLOR,[Vc]:i.CONSTANT_ALPHA,[Hc]:i.ONE_MINUS_CONSTANT_ALPHA};function lt(L,ne,se,fe,j,J,ge,De,nt,Je){if(L===zn){_===!0&&(pe(i.BLEND),_=!1);return}if(_===!1&&(K(i.BLEND),_=!0),L!==Ec){if(L!==m||Je!==S){if((d!==ti||v!==ti)&&(i.blendEquation(i.FUNC_ADD),d=ti,v=ti),Je)switch(L){case Mi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ya:i.blendFunc(i.ONE,i.ONE);break;case Za:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ja:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Mi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ya:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Za:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ja:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}b=null,T=null,A=null,w=null,R.set(0,0,0),P=0,m=L,S=Je}return}j=j||ne,J=J||se,ge=ge||fe,(ne!==d||j!==v)&&(i.blendEquationSeparate(Pt[ne],Pt[j]),d=ne,v=j),(se!==b||fe!==T||J!==A||ge!==w)&&(i.blendFuncSeparate(C[se],C[fe],C[J],C[ge]),b=se,T=fe,A=J,w=ge),(De.equals(R)===!1||nt!==P)&&(i.blendColor(De.r,De.g,De.b,nt),R.copy(De),P=nt),m=L,S=!1}function Ue(L,ne){L.side===Tn?pe(i.CULL_FACE):K(i.CULL_FACE);let se=L.side===zt;ne&&(se=!se),Ie(se),L.blending===Mi&&L.transparent===!1?lt(zn):lt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let fe=L.stencilWrite;a.setTest(fe),fe&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),xe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(L){M!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),M=L)}function _e(L){L!==Sc?(K(i.CULL_FACE),L!==I&&(L===qa?i.cullFace(i.BACK):L===bc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pe(i.CULL_FACE),I=L}function ct(L){L!==N&&(H&&i.lineWidth(L),N=L)}function xe(L,ne,se){L?(K(i.POLYGON_OFFSET_FILL),(k!==ne||G!==se)&&(i.polygonOffset(ne,se),k=ne,G=se)):pe(i.POLYGON_OFFSET_FILL)}function Be(L){L?K(i.SCISSOR_TEST):pe(i.SCISSOR_TEST)}function bt(L){L===void 0&&(L=i.TEXTURE0+Y-1),oe!==L&&(i.activeTexture(L),oe=L)}function _t(L,ne,se){se===void 0&&(oe===null?se=i.TEXTURE0+Y-1:se=oe);let fe=ue[se];fe===void 0&&(fe={type:void 0,texture:void 0},ue[se]=fe),(fe.type!==L||fe.texture!==ne)&&(oe!==se&&(i.activeTexture(se),oe=se),i.bindTexture(L,ne||Z[L]),fe.type=L,fe.texture=ne)}function E(){let L=ue[oe];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function O(){try{i.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function X(){try{i.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function $(){try{i.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function W(){try{i.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Se(){try{i.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ie(){try{i.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ye(){try{i.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ve(){try{i.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function te(){try{i.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ce(L){tt.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),tt.copy(L))}function Ce(L){at.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),at.copy(L))}function Me(L,ne){let se=l.get(ne);se===void 0&&(se=new WeakMap,l.set(ne,se));let fe=se.get(L);fe===void 0&&(fe=i.getUniformBlockIndex(ne,L.name),se.set(L,fe))}function ae(L,ne){let fe=l.get(ne).get(L);c.get(ne)!==fe&&(i.uniformBlockBinding(ne,fe,L.__bindingPointIndex),c.set(ne,fe))}function Fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},oe=null,ue={},u={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,b=null,T=null,v=null,A=null,w=null,R=new Oe(0,0,0),P=0,S=!1,M=null,I=null,N=null,k=null,G=null,tt.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:pe,bindFramebuffer:Le,drawBuffers:be,useProgram:We,setBlending:lt,setMaterial:Ue,setFlipSided:Ie,setCullFace:_e,setLineWidth:ct,setPolygonOffset:xe,setScissorTest:Be,activeTexture:bt,bindTexture:_t,unbindTexture:E,compressedTexImage2D:x,compressedTexImage3D:O,texImage2D:ve,texImage3D:te,updateUBOMapping:Me,uniformBlockBinding:ae,texStorage2D:ie,texStorage3D:ye,texSubImage2D:X,texSubImage3D:$,compressedTexSubImage2D:W,compressedTexSubImage3D:Se,scissor:ce,viewport:Ce,reset:Fe}}function Ig(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ke,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,x){return p?new OffscreenCanvas(E,x):Os("canvas")}function _(E,x,O){let X=1,$=_t(E);if(($.width>O||$.height>O)&&(X=O/Math.max($.width,$.height)),X<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let W=Math.floor(X*$.width),Se=Math.floor(X*$.height);u===void 0&&(u=g(W,Se));let ie=x?g(W,Se):u;return ie.width=W,ie.height=Se,ie.getContext("2d").drawImage(E,0,0,W,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+W+"x"+Se+")."),ie}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),E;return E}function m(E){return E.generateMipmaps}function d(E){i.generateMipmap(E)}function b(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(E,x,O,X,$=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let W=x;if(x===i.RED&&(O===i.FLOAT&&(W=i.R32F),O===i.HALF_FLOAT&&(W=i.R16F),O===i.UNSIGNED_BYTE&&(W=i.R8)),x===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(W=i.R8UI),O===i.UNSIGNED_SHORT&&(W=i.R16UI),O===i.UNSIGNED_INT&&(W=i.R32UI),O===i.BYTE&&(W=i.R8I),O===i.SHORT&&(W=i.R16I),O===i.INT&&(W=i.R32I)),x===i.RG&&(O===i.FLOAT&&(W=i.RG32F),O===i.HALF_FLOAT&&(W=i.RG16F),O===i.UNSIGNED_BYTE&&(W=i.RG8)),x===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(W=i.RG8UI),O===i.UNSIGNED_SHORT&&(W=i.RG16UI),O===i.UNSIGNED_INT&&(W=i.RG32UI),O===i.BYTE&&(W=i.RG8I),O===i.SHORT&&(W=i.RG16I),O===i.INT&&(W=i.RG32I)),x===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(W=i.RGB8UI),O===i.UNSIGNED_SHORT&&(W=i.RGB16UI),O===i.UNSIGNED_INT&&(W=i.RGB32UI),O===i.BYTE&&(W=i.RGB8I),O===i.SHORT&&(W=i.RGB16I),O===i.INT&&(W=i.RGB32I)),x===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),O===i.UNSIGNED_INT&&(W=i.RGBA32UI),O===i.BYTE&&(W=i.RGBA8I),O===i.SHORT&&(W=i.RGBA16I),O===i.INT&&(W=i.RGBA32I)),x===i.RGB&&(O===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),x===i.RGBA){let Se=$?Ns:Xe.getTransfer(X);O===i.FLOAT&&(W=i.RGBA32F),O===i.HALF_FLOAT&&(W=i.RGBA16F),O===i.UNSIGNED_BYTE&&(W=Se===Qe?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function v(E,x){let O;return E?x===null||x===li||x===ps?O=i.DEPTH24_STENCIL8:x===_n?O=i.DEPTH32F_STENCIL8:x===ds&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===li||x===ps?O=i.DEPTH_COMPONENT24:x===_n?O=i.DEPTH_COMPONENT32F:x===ds&&(O=i.DEPTH_COMPONENT16),O}function A(E,x){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Wt&&E.minFilter!==pn?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function w(E){let x=E.target;x.removeEventListener("dispose",w),P(x),x.isVideoTexture&&h.delete(x)}function R(E){let x=E.target;x.removeEventListener("dispose",R),M(x)}function P(E){let x=n.get(E);if(x.__webglInit===void 0)return;let O=E.source,X=f.get(O);if(X){let $=X[x.__cacheKey];$.usedTimes--,$.usedTimes===0&&S(E),Object.keys(X).length===0&&f.delete(O)}n.remove(E)}function S(E){let x=n.get(E);i.deleteTexture(x.__webglTexture);let O=E.source,X=f.get(O);delete X[x.__cacheKey],o.memory.textures--}function M(E){let x=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(x.__webglFramebuffer[X]))for(let $=0;$<x.__webglFramebuffer[X].length;$++)i.deleteFramebuffer(x.__webglFramebuffer[X][$]);else i.deleteFramebuffer(x.__webglFramebuffer[X]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[X])}else{if(Array.isArray(x.__webglFramebuffer))for(let X=0;X<x.__webglFramebuffer.length;X++)i.deleteFramebuffer(x.__webglFramebuffer[X]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let X=0;X<x.__webglColorRenderbuffer.length;X++)x.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[X]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let O=E.textures;for(let X=0,$=O.length;X<$;X++){let W=n.get(O[X]);W.__webglTexture&&(i.deleteTexture(W.__webglTexture),o.memory.textures--),n.remove(O[X])}n.remove(E)}let I=0;function N(){I=0}function k(){let E=I;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),I+=1,E}function G(E){let x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function Y(E,x){let O=n.get(E);if(E.isVideoTexture&&Be(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&O.__version!==E.version){let X=E.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(O,E,x);return}}else E.isExternalTexture&&(O.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+x)}function H(E,x){let O=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){Z(O,E,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+x)}function Q(E,x){let O=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){Z(O,E,x);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+x)}function V(E,x){let O=n.get(E);if(E.version>0&&O.__version!==E.version){K(O,E,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+x)}let oe={[Ur]:i.REPEAT,[ei]:i.CLAMP_TO_EDGE,[Nr]:i.MIRRORED_REPEAT},ue={[Wt]:i.NEAREST,[Qc]:i.NEAREST_MIPMAP_NEAREST,[nr]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[fo]:i.LINEAR_MIPMAP_NEAREST,[ai]:i.LINEAR_MIPMAP_LINEAR},Te={[nh]:i.NEVER,[lh]:i.ALWAYS,[ih]:i.LESS,[ol]:i.LEQUAL,[sh]:i.EQUAL,[ah]:i.GEQUAL,[rh]:i.GREATER,[oh]:i.NOTEQUAL};function Ve(E,x){if(x.type===_n&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===pn||x.magFilter===fo||x.magFilter===nr||x.magFilter===ai||x.minFilter===pn||x.minFilter===fo||x.minFilter===nr||x.minFilter===ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,oe[x.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,oe[x.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,oe[x.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,ue[x.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,ue[x.minFilter]),x.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Te[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Wt||x.minFilter!==nr&&x.minFilter!==ai||x.type===_n&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function tt(E,x){let O=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",w));let X=x.source,$=f.get(X);$===void 0&&($={},f.set(X,$));let W=G(x);if(W!==E.__cacheKey){$[W]===void 0&&($[W]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),$[W].usedTimes++;let Se=$[E.__cacheKey];Se!==void 0&&($[E.__cacheKey].usedTimes--,Se.usedTimes===0&&S(x)),E.__cacheKey=W,E.__webglTexture=$[W].texture}return O}function at(E,x,O){return Math.floor(Math.floor(E/O)/x)}function Ze(E,x,O,X){let W=E.updateRanges;if(W.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,O,X,x.data);else{W.sort((te,ce)=>te.start-ce.start);let Se=0;for(let te=1;te<W.length;te++){let ce=W[Se],Ce=W[te],Me=ce.start+ce.count,ae=at(Ce.start,x.width,4),Fe=at(ce.start,x.width,4);Ce.start<=Me+1&&ae===Fe&&at(Ce.start+Ce.count-1,x.width,4)===ae?ce.count=Math.max(ce.count,Ce.start+Ce.count-ce.start):(++Se,W[Se]=Ce)}W.length=Se+1;let ie=i.getParameter(i.UNPACK_ROW_LENGTH),ye=i.getParameter(i.UNPACK_SKIP_PIXELS),ve=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let te=0,ce=W.length;te<ce;te++){let Ce=W[te],Me=Math.floor(Ce.start/4),ae=Math.ceil(Ce.count/4),Fe=Me%x.width,L=Math.floor(Me/x.width),ne=ae,se=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Fe),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),t.texSubImage2D(i.TEXTURE_2D,0,Fe,L,ne,se,O,X,x.data)}E.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ie),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),i.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}}function Z(E,x,O){let X=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(X=i.TEXTURE_3D);let $=tt(E,x),W=x.source;t.bindTexture(X,E.__webglTexture,i.TEXTURE0+O);let Se=n.get(W);if(W.version!==Se.__version||$===!0){t.activeTexture(i.TEXTURE0+O);let ie=Xe.getPrimaries(Xe.workingColorSpace),ye=x.colorSpace===Vn?null:Xe.getPrimaries(x.colorSpace),ve=x.colorSpace===Vn||ie===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let te=_(x.image,!1,s.maxTextureSize);te=bt(x,te);let ce=r.convert(x.format,x.colorSpace),Ce=r.convert(x.type),Me=T(x.internalFormat,ce,Ce,x.colorSpace,x.isVideoTexture);Ve(X,x);let ae,Fe=x.mipmaps,L=x.isVideoTexture!==!0,ne=Se.__version===void 0||$===!0,se=W.dataReady,fe=A(x,te);if(x.isDepthTexture)Me=v(x.format===ms,x.type),ne&&(L?t.texStorage2D(i.TEXTURE_2D,1,Me,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,Me,te.width,te.height,0,ce,Ce,null));else if(x.isDataTexture)if(Fe.length>0){L&&ne&&t.texStorage2D(i.TEXTURE_2D,fe,Me,Fe[0].width,Fe[0].height);for(let j=0,J=Fe.length;j<J;j++)ae=Fe[j],L?se&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,ae.width,ae.height,ce,Ce,ae.data):t.texImage2D(i.TEXTURE_2D,j,Me,ae.width,ae.height,0,ce,Ce,ae.data);x.generateMipmaps=!1}else L?(ne&&t.texStorage2D(i.TEXTURE_2D,fe,Me,te.width,te.height),se&&Ze(x,te,ce,Ce)):t.texImage2D(i.TEXTURE_2D,0,Me,te.width,te.height,0,ce,Ce,te.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){L&&ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,Me,Fe[0].width,Fe[0].height,te.depth);for(let j=0,J=Fe.length;j<J;j++)if(ae=Fe[j],x.format!==rn)if(ce!==null)if(L){if(se)if(x.layerUpdates.size>0){let ge=dl(ae.width,ae.height,x.format,x.type);for(let De of x.layerUpdates){let nt=ae.data.subarray(De*ge/ae.data.BYTES_PER_ELEMENT,(De+1)*ge/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,De,ae.width,ae.height,1,ce,nt)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,ae.width,ae.height,te.depth,ce,ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,Me,ae.width,ae.height,te.depth,0,ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?se&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,ae.width,ae.height,te.depth,ce,Ce,ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,j,Me,ae.width,ae.height,te.depth,0,ce,Ce,ae.data)}else{L&&ne&&t.texStorage2D(i.TEXTURE_2D,fe,Me,Fe[0].width,Fe[0].height);for(let j=0,J=Fe.length;j<J;j++)ae=Fe[j],x.format!==rn?ce!==null?L?se&&t.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,ae.width,ae.height,ce,ae.data):t.compressedTexImage2D(i.TEXTURE_2D,j,Me,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?se&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,ae.width,ae.height,ce,Ce,ae.data):t.texImage2D(i.TEXTURE_2D,j,Me,ae.width,ae.height,0,ce,Ce,ae.data)}else if(x.isDataArrayTexture)if(L){if(ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,Me,te.width,te.height,te.depth),se)if(x.layerUpdates.size>0){let j=dl(te.width,te.height,x.format,x.type);for(let J of x.layerUpdates){let ge=te.data.subarray(J*j/te.data.BYTES_PER_ELEMENT,(J+1)*j/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,te.width,te.height,1,ce,Ce,ge)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ce,Ce,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Me,te.width,te.height,te.depth,0,ce,Ce,te.data);else if(x.isData3DTexture)L?(ne&&t.texStorage3D(i.TEXTURE_3D,fe,Me,te.width,te.height,te.depth),se&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ce,Ce,te.data)):t.texImage3D(i.TEXTURE_3D,0,Me,te.width,te.height,te.depth,0,ce,Ce,te.data);else if(x.isFramebufferTexture){if(ne)if(L)t.texStorage2D(i.TEXTURE_2D,fe,Me,te.width,te.height);else{let j=te.width,J=te.height;for(let ge=0;ge<fe;ge++)t.texImage2D(i.TEXTURE_2D,ge,Me,j,J,0,ce,Ce,null),j>>=1,J>>=1}}else if(Fe.length>0){if(L&&ne){let j=_t(Fe[0]);t.texStorage2D(i.TEXTURE_2D,fe,Me,j.width,j.height)}for(let j=0,J=Fe.length;j<J;j++)ae=Fe[j],L?se&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,ce,Ce,ae):t.texImage2D(i.TEXTURE_2D,j,Me,ce,Ce,ae);x.generateMipmaps=!1}else if(L){if(ne){let j=_t(te);t.texStorage2D(i.TEXTURE_2D,fe,Me,j.width,j.height)}se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,Ce,te)}else t.texImage2D(i.TEXTURE_2D,0,Me,ce,Ce,te);m(x)&&d(X),Se.__version=W.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function K(E,x,O){if(x.image.length!==6)return;let X=tt(E,x),$=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+O);let W=n.get($);if($.version!==W.__version||X===!0){t.activeTexture(i.TEXTURE0+O);let Se=Xe.getPrimaries(Xe.workingColorSpace),ie=x.colorSpace===Vn?null:Xe.getPrimaries(x.colorSpace),ye=x.colorSpace===Vn||Se===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let ve=x.isCompressedTexture||x.image[0].isCompressedTexture,te=x.image[0]&&x.image[0].isDataTexture,ce=[];for(let J=0;J<6;J++)!ve&&!te?ce[J]=_(x.image[J],!0,s.maxCubemapSize):ce[J]=te?x.image[J].image:x.image[J],ce[J]=bt(x,ce[J]);let Ce=ce[0],Me=r.convert(x.format,x.colorSpace),ae=r.convert(x.type),Fe=T(x.internalFormat,Me,ae,x.colorSpace),L=x.isVideoTexture!==!0,ne=W.__version===void 0||X===!0,se=$.dataReady,fe=A(x,Ce);Ve(i.TEXTURE_CUBE_MAP,x);let j;if(ve){L&&ne&&t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,Fe,Ce.width,Ce.height);for(let J=0;J<6;J++){j=ce[J].mipmaps;for(let ge=0;ge<j.length;ge++){let De=j[ge];x.format!==rn?Me!==null?L?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,0,0,De.width,De.height,Me,De.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,Fe,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,0,0,De.width,De.height,Me,ae,De.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,Fe,De.width,De.height,0,Me,ae,De.data)}}}else{if(j=x.mipmaps,L&&ne){j.length>0&&fe++;let J=_t(ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,Fe,J.width,J.height)}for(let J=0;J<6;J++)if(te){L?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ce[J].width,ce[J].height,Me,ae,ce[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Fe,ce[J].width,ce[J].height,0,Me,ae,ce[J].data);for(let ge=0;ge<j.length;ge++){let nt=j[ge].image[J].image;L?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,0,0,nt.width,nt.height,Me,ae,nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,Fe,nt.width,nt.height,0,Me,ae,nt.data)}}else{L?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Me,ae,ce[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Fe,Me,ae,ce[J]);for(let ge=0;ge<j.length;ge++){let De=j[ge];L?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,0,0,Me,ae,De.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,Fe,Me,ae,De.image[J])}}}m(x)&&d(i.TEXTURE_CUBE_MAP),W.__version=$.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function pe(E,x,O,X,$,W){let Se=r.convert(O.format,O.colorSpace),ie=r.convert(O.type),ye=T(O.internalFormat,Se,ie,O.colorSpace),ve=n.get(x),te=n.get(O);if(te.__renderTarget=x,!ve.__hasExternalTextures){let ce=Math.max(1,x.width>>W),Ce=Math.max(1,x.height>>W);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,W,ye,ce,Ce,x.depth,0,Se,ie,null):t.texImage2D($,W,ye,ce,Ce,0,Se,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),xe(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,$,te.__webglTexture,0,ct(x)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,$,te.__webglTexture,W),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(E,x,O){if(i.bindRenderbuffer(i.RENDERBUFFER,E),x.depthBuffer){let X=x.depthTexture,$=X&&X.isDepthTexture?X.type:null,W=v(x.stencilBuffer,$),Se=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=ct(x);xe(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie,W,x.width,x.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,W,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,W,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,E)}else{let X=x.textures;for(let $=0;$<X.length;$++){let W=X[$],Se=r.convert(W.format,W.colorSpace),ie=r.convert(W.type),ye=T(W.internalFormat,Se,ie,W.colorSpace),ve=ct(x);O&&xe(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,ye,x.width,x.height):xe(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve,ye,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ye,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(E,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=n.get(x.depthTexture);X.__renderTarget=x,(!X.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Y(x.depthTexture,0);let $=X.__webglTexture,W=ct(x);if(x.depthTexture.format===is)xe(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0);else if(x.depthTexture.format===ms)xe(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function We(E){let x=n.get(E),O=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){let X=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),X){let $=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,X.removeEventListener("dispose",$)};X.addEventListener("dispose",$),x.__depthDisposeCallback=$}x.__boundDepthTexture=X}if(E.depthTexture&&!x.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let X=E.texture.mipmaps;X&&X.length>0?be(x.__webglFramebuffer[0],E):be(x.__webglFramebuffer,E)}else if(O){x.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[X]),x.__webglDepthbuffer[X]===void 0)x.__webglDepthbuffer[X]=i.createRenderbuffer(),Le(x.__webglDepthbuffer[X],E,!1);else{let $=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=x.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,W)}}else{let X=E.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Le(x.__webglDepthbuffer,E,!1);else{let $=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,W)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(E,x,O){let X=n.get(E);x!==void 0&&pe(X.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&We(E)}function C(E){let x=E.texture,O=n.get(E),X=n.get(x);E.addEventListener("dispose",R);let $=E.textures,W=E.isWebGLCubeRenderTarget===!0,Se=$.length>1;if(Se||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=x.version,o.memory.textures++),W){O.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer[ie]=[];for(let ye=0;ye<x.mipmaps.length;ye++)O.__webglFramebuffer[ie][ye]=i.createFramebuffer()}else O.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer=[];for(let ie=0;ie<x.mipmaps.length;ie++)O.__webglFramebuffer[ie]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Se)for(let ie=0,ye=$.length;ie<ye;ie++){let ve=n.get($[ie]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&xe(E)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ie=0;ie<$.length;ie++){let ye=$[ie];O.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[ie]);let ve=r.convert(ye.format,ye.colorSpace),te=r.convert(ye.type),ce=T(ye.internalFormat,ve,te,ye.colorSpace,E.isXRRenderTarget===!0),Ce=ct(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,ce,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,O.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Le(O.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(W){t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),Ve(i.TEXTURE_CUBE_MAP,x);for(let ie=0;ie<6;ie++)if(x.mipmaps&&x.mipmaps.length>0)for(let ye=0;ye<x.mipmaps.length;ye++)pe(O.__webglFramebuffer[ie][ye],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ye);else pe(O.__webglFramebuffer[ie],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);m(x)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let ie=0,ye=$.length;ie<ye;ie++){let ve=$[ie],te=n.get(ve),ce=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ce=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,te.__webglTexture),Ve(ce,ve),pe(O.__webglFramebuffer,E,ve,i.COLOR_ATTACHMENT0+ie,ce,0),m(ve)&&d(ce)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ie=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,X.__webglTexture),Ve(ie,x),x.mipmaps&&x.mipmaps.length>0)for(let ye=0;ye<x.mipmaps.length;ye++)pe(O.__webglFramebuffer[ye],E,x,i.COLOR_ATTACHMENT0,ie,ye);else pe(O.__webglFramebuffer,E,x,i.COLOR_ATTACHMENT0,ie,0);m(x)&&d(ie),t.unbindTexture()}E.depthBuffer&&We(E)}function lt(E){let x=E.textures;for(let O=0,X=x.length;O<X;O++){let $=x[O];if(m($)){let W=b(E),Se=n.get($).__webglTexture;t.bindTexture(W,Se),d(W),t.unbindTexture()}}}let Ue=[],Ie=[];function _e(E){if(E.samples>0){if(xe(E)===!1){let x=E.textures,O=E.width,X=E.height,$=i.COLOR_BUFFER_BIT,W=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(E),ie=x.length>1;if(ie)for(let ve=0;ve<x.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer);let ye=E.texture.mipmaps;ye&&ye.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let ve=0;ve<x.length;ve++){if(E.resolveDepthBuffer&&(E.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[ve]);let te=n.get(x[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,O,X,0,0,O,X,$,i.NEAREST),c===!0&&(Ue.length=0,Ie.length=0,Ue.push(i.COLOR_ATTACHMENT0+ve),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Ue.push(W),Ie.push(W),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ie)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ue))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let ve=0;ve<x.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,Se.__webglColorRenderbuffer[ve]);let te=n.get(x[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,te,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let x=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ct(E){return Math.min(s.maxSamples,E.samples)}function xe(E){let x=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Be(E){let x=o.render.frame;h.get(E)!==x&&(h.set(E,x),E.update())}function bt(E,x){let O=E.colorSpace,X=E.format,$=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||O!==bi&&O!==Vn&&(Xe.getTransfer(O)===Qe?(X!==rn||$!==gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),x}function _t(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=N,this.setTexture2D=Y,this.setTexture2DArray=H,this.setTexture3D=Q,this.setTextureCube=V,this.rebindTextures=Pt,this.setupRenderTarget=C,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=xe}function Pg(i,e){function t(n,s=Vn){let r,o=Xe.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===mo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===go)return i.UNSIGNED_SHORT_5_5_5_1;if(n===el)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qa)return i.BYTE;if(n===ja)return i.SHORT;if(n===ds)return i.UNSIGNED_SHORT;if(n===po)return i.INT;if(n===li)return i.UNSIGNED_INT;if(n===_n)return i.FLOAT;if(n===fs)return i.HALF_FLOAT;if(n===nl)return i.ALPHA;if(n===il)return i.RGB;if(n===rn)return i.RGBA;if(n===is)return i.DEPTH_COMPONENT;if(n===ms)return i.DEPTH_STENCIL;if(n===_o)return i.RED;if(n===xo)return i.RED_INTEGER;if(n===sl)return i.RG;if(n===yo)return i.RG_INTEGER;if(n===vo)return i.RGBA_INTEGER;if(n===ir||n===sr||n===rr||n===or)if(o===Qe)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===or)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Mo||n===So||n===bo||n===To)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Mo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===So)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===To)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Eo||n===wo||n===Ao)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Eo||n===wo)return o===Qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ao)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Co||n===Ro||n===Io||n===Po||n===Lo||n===Do||n===Uo||n===No||n===Fo||n===Oo||n===Bo||n===zo||n===ko||n===Vo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Co)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ro)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Io)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Po)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lo)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Do)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uo)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===No)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fo)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oo)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bo)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zo)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ko)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vo)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ho||n===Go||n===Wo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ho)return o===Qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Go)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xo||n===qo||n===Yo||n===Zo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===qo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Lg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,El=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new qs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mn({vertexShader:Lg,fragmentShader:Dg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new Fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wl=class extends Nn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,g=null,_=typeof XRWebGLBinding<"u",m=new El,d={},b=t.getContextAttributes(),T=null,v=null,A=[],w=[],R=new ke,P=null,S=new Rt;S.viewport=new Ke;let M=new Rt;M.viewport=new Ke;let I=[S,M],N=new no,k=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let K=A[Z];return K===void 0&&(K=new as,A[Z]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Z){let K=A[Z];return K===void 0&&(K=new as,A[Z]=K),K.getGripSpace()},this.getHand=function(Z){let K=A[Z];return K===void 0&&(K=new as,A[Z]=K),K.getHandSpace()};function Y(Z){let K=w.indexOf(Z.inputSource);if(K===-1)return;let pe=A[K];pe!==void 0&&(pe.update(Z.inputSource,Z.frame,l||o),pe.dispatchEvent({type:Z.type,data:Z.inputSource}))}function H(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Q);for(let Z=0;Z<A.length;Z++){let K=w[Z];K!==null&&(w[Z]=null,A[Z].disconnect(K))}k=null,G=null,m.reset();for(let Z in d)delete d[Z];e.setRenderTarget(T),p=null,f=null,u=null,s=null,v=null,Ze.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Q),b.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,Le=null,be=null;b.depth&&(be=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=b.stencil?ms:is,Le=b.stencil?ps:li);let We={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(We),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Mn(f.textureWidth,f.textureHeight,{format:rn,type:gn,depthTexture:new Xs(f.textureWidth,f.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let pe={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Mn(p.framebufferWidth,p.framebufferHeight,{format:rn,type:gn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ze.setContext(s),Ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(Z){for(let K=0;K<Z.removed.length;K++){let pe=Z.removed[K],Le=w.indexOf(pe);Le>=0&&(w[Le]=null,A[Le].disconnect(pe))}for(let K=0;K<Z.added.length;K++){let pe=Z.added[K],Le=w.indexOf(pe);if(Le===-1){for(let We=0;We<A.length;We++)if(We>=w.length){w.push(pe),Le=We;break}else if(w[We]===null){w[We]=pe,Le=We;break}if(Le===-1)break}let be=A[Le];be&&be.connect(pe)}}let V=new D,oe=new D;function ue(Z,K,pe){V.setFromMatrixPosition(K.matrixWorld),oe.setFromMatrixPosition(pe.matrixWorld);let Le=V.distanceTo(oe),be=K.projectionMatrix.elements,We=pe.projectionMatrix.elements,Pt=be[14]/(be[10]-1),C=be[14]/(be[10]+1),lt=(be[9]+1)/be[5],Ue=(be[9]-1)/be[5],Ie=(be[8]-1)/be[0],_e=(We[8]+1)/We[0],ct=Pt*Ie,xe=Pt*_e,Be=Le/(-Ie+_e),bt=Be*-Ie;if(K.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(bt),Z.translateZ(Be),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),be[10]===-1)Z.projectionMatrix.copy(K.projectionMatrix),Z.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let _t=Pt+Be,E=C+Be,x=ct-bt,O=xe+(Le-bt),X=lt*C/E*_t,$=Ue*C/E*_t;Z.projectionMatrix.makePerspective(x,O,X,$,_t,E),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Te(Z,K){K===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(K.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let K=Z.near,pe=Z.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(pe=m.depthFar)),N.near=M.near=S.near=K,N.far=M.far=S.far=pe,(k!==N.near||G!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),k=N.near,G=N.far),N.layers.mask=Z.layers.mask|6,S.layers.mask=N.layers.mask&3,M.layers.mask=N.layers.mask&5;let Le=Z.parent,be=N.cameras;Te(N,Le);for(let We=0;We<be.length;We++)Te(be[We],Le);be.length===2?ue(N,S,M):N.projectionMatrix.copy(S.projectionMatrix),Ve(Z,N,Le)};function Ve(Z,K,pe){pe===null?Z.matrix.copy(K.matrixWorld):(Z.matrix.copy(pe.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(K.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(K.projectionMatrix),Z.projectionMatrixInverse.copy(K.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Or*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(Z){return d[Z]};let tt=null;function at(Z,K){if(h=K.getViewerPose(l||o),g=K,h!==null){let pe=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let Le=!1;pe.length!==N.cameras.length&&(N.cameras.length=0,Le=!0);for(let C=0;C<pe.length;C++){let lt=pe[C],Ue=null;if(p!==null)Ue=p.getViewport(lt);else{let _e=u.getViewSubImage(f,lt);Ue=_e.viewport,C===0&&(e.setRenderTargetTextures(v,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(v))}let Ie=I[C];Ie===void 0&&(Ie=new Rt,Ie.layers.enable(C),Ie.viewport=new Ke,I[C]=Ie),Ie.matrix.fromArray(lt.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(lt.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),C===0&&(N.matrix.copy(Ie.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Le===!0&&N.cameras.push(Ie)}let be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let C=u.getDepthInformation(pe[0]);C&&C.isValid&&C.texture&&m.init(C,s.renderState)}if(be&&be.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let C=0;C<pe.length;C++){let lt=pe[C].camera;if(lt){let Ue=d[lt];Ue||(Ue=new qs,d[lt]=Ue);let Ie=u.getCameraImage(lt);Ue.sourceTexture=Ie}}}}for(let pe=0;pe<A.length;pe++){let Le=w[pe],be=A[pe];Le!==null&&be!==void 0&&be.update(Le,K,l||o)}tt&&tt(Z,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}let Ze=new Oh;Ze.setAnimationLoop(at),this.setAnimationLoop=function(Z){tt=Z},this.dispose=function(){}}},Ni=new Kt,Ug=new it;function Ng(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,cl(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,b,T,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,v)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),_(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,b,T):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===zt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===zt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let b=e.get(d),T=b.envMap,v=b.envMapRotation;T&&(m.envMap.value=T,Ni.copy(v),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),m.envMapRotation.value.setFromMatrix4(Ug.makeRotationFromEuler(Ni)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,b,T){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*b,m.scale.value=T*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,b){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===zt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){let b=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Fg(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,T){let v=T.program;n.uniformBlockBinding(b,v)}function l(b,T){let v=s[b.id];v===void 0&&(g(b),v=h(b),s[b.id]=v,b.addEventListener("dispose",m));let A=T.program;n.updateUBOMapping(b,A);let w=e.render.frame;r[b.id]!==w&&(f(b),r[b.id]=w)}function h(b){let T=u();b.__bindingPointIndex=T;let v=i.createBuffer(),A=b.__size,w=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,A,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,v),v}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let T=s[b.id],v=b.uniforms,A=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let w=0,R=v.length;w<R;w++){let P=Array.isArray(v[w])?v[w]:[v[w]];for(let S=0,M=P.length;S<M;S++){let I=P[S];if(p(I,w,S,A)===!0){let N=I.__offset,k=Array.isArray(I.value)?I.value:[I.value],G=0;for(let Y=0;Y<k.length;Y++){let H=k[Y],Q=_(H);typeof H=="number"||typeof H=="boolean"?(I.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,N+G,I.__data)):H.isMatrix3?(I.__data[0]=H.elements[0],I.__data[1]=H.elements[1],I.__data[2]=H.elements[2],I.__data[3]=0,I.__data[4]=H.elements[3],I.__data[5]=H.elements[4],I.__data[6]=H.elements[5],I.__data[7]=0,I.__data[8]=H.elements[6],I.__data[9]=H.elements[7],I.__data[10]=H.elements[8],I.__data[11]=0):(H.toArray(I.__data,G),G+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,T,v,A){let w=b.value,R=T+"_"+v;if(A[R]===void 0)return typeof w=="number"||typeof w=="boolean"?A[R]=w:A[R]=w.clone(),!0;{let P=A[R];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return A[R]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function g(b){let T=b.uniforms,v=0,A=16;for(let R=0,P=T.length;R<P;R++){let S=Array.isArray(T[R])?T[R]:[T[R]];for(let M=0,I=S.length;M<I;M++){let N=S[M],k=Array.isArray(N.value)?N.value:[N.value];for(let G=0,Y=k.length;G<Y;G++){let H=k[G],Q=_(H),V=v%A,oe=V%Q.boundary,ue=V+oe;v+=oe,ue!==0&&A-ue<Q.storage&&(v+=A-ue),N.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=Q.storage}}}let w=v%A;return w>0&&(v+=A-w),b.__size=v,b.__cache={},this}function _(b){let T={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(T.boundary=4,T.storage=4):b.isVector2?(T.boundary=8,T.storage=8):b.isVector3||b.isColor?(T.boundary=16,T.storage=12):b.isVector4?(T.boundary=16,T.storage=16):b.isMatrix3?(T.boundary=48,T.storage=48):b.isMatrix4?(T.boundary=64,T.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),T}function m(b){let T=b.target;T.removeEventListener("dispose",m);let v=o.indexOf(T.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function d(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var jo=class{constructor(e={}){let{canvas:t=ch(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,d=null,b=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,A=!1;this._outputColorSpace=Ot;let w=0,R=0,P=null,S=-1,M=null,I=new Ke,N=new Ke,k=null,G=new Oe(0),Y=0,H=t.width,Q=t.height,V=1,oe=null,ue=null,Te=new Ke(0,0,H,Q),Ve=new Ke(0,0,H,Q),tt=!1,at=new hs,Ze=!1,Z=!1,K=new it,pe=new D,Le=new Ke,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},We=!1;function Pt(){return P===null?V:1}let C=n;function lt(y,U){return t.getContext(y,U)}try{let y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",j,!1),C===null){let U="webgl2";if(C=lt(U,y),C===null)throw lt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Ue,Ie,_e,ct,xe,Be,bt,_t,E,x,O,X,$,W,Se,ie,ye,ve,te,ce,Ce,Me,ae,Fe;function L(){Ue=new em(C),Ue.init(),Me=new Pg(C,Ue),Ie=new Yp(C,Ue,e,Me),_e=new Rg(C,Ue),Ie.reversedDepthBuffer&&f&&_e.buffers.depth.setReversed(!0),ct=new im(C),xe=new gg,Be=new Ig(C,Ue,_e,xe,Ie,Me,ct),bt=new Jp(v),_t=new jp(v),E=new ld(C),ae=new Xp(C,E),x=new tm(C,E,ct,ae),O=new rm(C,x,E,ct),te=new sm(C,Ie,Be),ie=new Zp(xe),X=new mg(v,bt,_t,Ue,Ie,ae,ie),$=new Ng(v,xe),W=new xg,Se=new Tg(Ue),ve=new Wp(v,bt,_t,_e,O,p,c),ye=new Ag(v,O,Ie),Fe=new Fg(C,ct,Ie,_e),ce=new qp(C,Ue,ct),Ce=new nm(C,Ue,ct),ct.programs=X.programs,v.capabilities=Ie,v.extensions=Ue,v.properties=xe,v.renderLists=W,v.shadowMap=ye,v.state=_e,v.info=ct}L();let ne=new wl(v,C);this.xr=ne,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let y=Ue.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Ue.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(y){y!==void 0&&(V=y,this.setSize(H,Q,!1))},this.getSize=function(y){return y.set(H,Q)},this.setSize=function(y,U,B=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=y,Q=U,t.width=Math.floor(y*V),t.height=Math.floor(U*V),B===!0&&(t.style.width=y+"px",t.style.height=U+"px"),this.setViewport(0,0,y,U)},this.getDrawingBufferSize=function(y){return y.set(H*V,Q*V).floor()},this.setDrawingBufferSize=function(y,U,B){H=y,Q=U,V=B,t.width=Math.floor(y*B),t.height=Math.floor(U*B),this.setViewport(0,0,y,U)},this.getCurrentViewport=function(y){return y.copy(I)},this.getViewport=function(y){return y.copy(Te)},this.setViewport=function(y,U,B,z){y.isVector4?Te.set(y.x,y.y,y.z,y.w):Te.set(y,U,B,z),_e.viewport(I.copy(Te).multiplyScalar(V).round())},this.getScissor=function(y){return y.copy(Ve)},this.setScissor=function(y,U,B,z){y.isVector4?Ve.set(y.x,y.y,y.z,y.w):Ve.set(y,U,B,z),_e.scissor(N.copy(Ve).multiplyScalar(V).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(y){_e.setScissorTest(tt=y)},this.setOpaqueSort=function(y){oe=y},this.setTransparentSort=function(y){ue=y},this.getClearColor=function(y){return y.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(y=!0,U=!0,B=!0){let z=0;if(y){let F=!1;if(P!==null){let ee=P.texture.format;F=ee===vo||ee===yo||ee===xo}if(F){let ee=P.texture.type,le=ee===gn||ee===li||ee===ds||ee===ps||ee===mo||ee===go,me=ve.getClearColor(),de=ve.getClearAlpha(),Ae=me.r,Pe=me.g,Ee=me.b;le?(g[0]=Ae,g[1]=Pe,g[2]=Ee,g[3]=de,C.clearBufferuiv(C.COLOR,0,g)):(_[0]=Ae,_[1]=Pe,_[2]=Ee,_[3]=de,C.clearBufferiv(C.COLOR,0,_))}else z|=C.COLOR_BUFFER_BIT}U&&(z|=C.DEPTH_BUFFER_BIT),B&&(z|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",j,!1),ve.dispose(),W.dispose(),Se.dispose(),xe.dispose(),bt.dispose(),_t.dispose(),O.dispose(),ae.dispose(),Fe.dispose(),X.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",yn),ne.removeEventListener("sessionend",Xl),pi.stop()};function se(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let y=ct.autoReset,U=ye.enabled,B=ye.autoUpdate,z=ye.needsUpdate,F=ye.type;L(),ct.autoReset=y,ye.enabled=U,ye.autoUpdate=B,ye.needsUpdate=z,ye.type=F}function j(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function J(y){let U=y.target;U.removeEventListener("dispose",J),ge(U)}function ge(y){De(y),xe.remove(y)}function De(y){let U=xe.get(y).programs;U!==void 0&&(U.forEach(function(B){X.releaseProgram(B)}),y.isShaderMaterial&&X.releaseShaderCache(y))}this.renderBufferDirect=function(y,U,B,z,F,ee){U===null&&(U=be);let le=F.isMesh&&F.matrixWorld.determinant()<0,me=_u(y,U,B,z,F);_e.setMaterial(z,le);let de=B.index,Ae=1;if(z.wireframe===!0){if(de=x.getWireframeAttribute(B),de===void 0)return;Ae=2}let Pe=B.drawRange,Ee=B.attributes.position,He=Pe.start*Ae,je=(Pe.start+Pe.count)*Ae;ee!==null&&(He=Math.max(He,ee.start*Ae),je=Math.min(je,(ee.start+ee.count)*Ae)),de!==null?(He=Math.max(He,0),je=Math.min(je,de.count)):Ee!=null&&(He=Math.max(He,0),je=Math.min(je,Ee.count));let gt=je-He;if(gt<0||gt===1/0)return;ae.setup(F,z,me,B,de);let rt,et=ce;if(de!==null&&(rt=E.get(de),et=Ce,et.setIndex(rt)),F.isMesh)z.wireframe===!0?(_e.setLineWidth(z.wireframeLinewidth*Pt()),et.setMode(C.LINES)):et.setMode(C.TRIANGLES);else if(F.isLine){let we=z.linewidth;we===void 0&&(we=1),_e.setLineWidth(we*Pt()),F.isLineSegments?et.setMode(C.LINES):F.isLineLoop?et.setMode(C.LINE_LOOP):et.setMode(C.LINE_STRIP)}else F.isPoints?et.setMode(C.POINTS):F.isSprite&&et.setMode(C.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)ss("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),et.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Ue.get("WEBGL_multi_draw"))et.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let we=F._multiDrawStarts,ut=F._multiDrawCounts,qe=F._multiDrawCount,Yt=de?E.get(de).bytesPerElement:1,Hi=xe.get(z).currentProgram.getUniforms();for(let Zt=0;Zt<qe;Zt++)Hi.setValue(C,"_gl_DrawID",Zt),et.render(we[Zt]/Yt,ut[Zt])}else if(F.isInstancedMesh)et.renderInstances(He,gt,F.count);else if(B.isInstancedBufferGeometry){let we=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,ut=Math.min(B.instanceCount,we);et.renderInstances(He,gt,ut)}else et.render(He,gt)};function nt(y,U,B){y.transparent===!0&&y.side===Tn&&y.forceSinglePass===!1?(y.side=zt,y.needsUpdate=!0,ur(y,U,B),y.side=Un,y.needsUpdate=!0,ur(y,U,B),y.side=Tn):ur(y,U,B)}this.compile=function(y,U,B=null){B===null&&(B=y),d=Se.get(B),d.init(U),T.push(d),B.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),y!==B&&y.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),d.setupLights();let z=new Set;return y.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let ee=F.material;if(ee)if(Array.isArray(ee))for(let le=0;le<ee.length;le++){let me=ee[le];nt(me,B,F),z.add(me)}else nt(ee,B,F),z.add(ee)}),d=T.pop(),z},this.compileAsync=function(y,U,B=null){let z=this.compile(y,U,B);return new Promise(F=>{function ee(){if(z.forEach(function(le){xe.get(le).currentProgram.isReady()&&z.delete(le)}),z.size===0){F(y);return}setTimeout(ee,10)}Ue.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let Je=null;function wn(y){Je&&Je(y)}function yn(){pi.stop()}function Xl(){pi.start()}let pi=new Oh;pi.setAnimationLoop(wn),typeof self<"u"&&pi.setContext(self),this.setAnimationLoop=function(y){Je=y,ne.setAnimationLoop(y),y===null?pi.stop():pi.start()},ne.addEventListener("sessionstart",yn),ne.addEventListener("sessionend",Xl),this.render=function(y,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(U),U=ne.getCamera()),y.isScene===!0&&y.onBeforeRender(v,y,U,P),d=Se.get(y,T.length),d.init(U),T.push(d),K.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),at.setFromProjectionMatrix(K,fn,U.reversedDepth),Z=this.localClippingEnabled,Ze=ie.init(this.clippingPlanes,Z),m=W.get(y,b.length),m.init(),b.push(m),ne.enabled===!0&&ne.isPresenting===!0){let ee=v.xr.getDepthSensingMesh();ee!==null&&ha(ee,U,-1/0,v.sortObjects)}ha(y,U,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(oe,ue),We=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,We&&ve.addToRenderList(m,y),this.info.render.frame++,Ze===!0&&ie.beginShadows();let B=d.state.shadowsArray;ye.render(B,y,U),Ze===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=m.opaque,F=m.transmissive;if(d.setupLights(),U.isArrayCamera){let ee=U.cameras;if(F.length>0)for(let le=0,me=ee.length;le<me;le++){let de=ee[le];Yl(z,F,y,de)}We&&ve.render(y);for(let le=0,me=ee.length;le<me;le++){let de=ee[le];ql(m,y,de,de.viewport)}}else F.length>0&&Yl(z,F,y,U),We&&ve.render(y),ql(m,y,U);P!==null&&R===0&&(Be.updateMultisampleRenderTarget(P),Be.updateRenderTargetMipmap(P)),y.isScene===!0&&y.onAfterRender(v,y,U),ae.resetDefaultState(),S=-1,M=null,T.pop(),T.length>0?(d=T[T.length-1],Ze===!0&&ie.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function ha(y,U,B,z){if(y.visible===!1)return;if(y.layers.test(U.layers)){if(y.isGroup)B=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(U);else if(y.isLight)d.pushLight(y),y.castShadow&&d.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||at.intersectsSprite(y)){z&&Le.setFromMatrixPosition(y.matrixWorld).applyMatrix4(K);let le=O.update(y),me=y.material;me.visible&&m.push(y,le,me,B,Le.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||at.intersectsObject(y))){let le=O.update(y),me=y.material;if(z&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Le.copy(y.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),Le.copy(le.boundingSphere.center)),Le.applyMatrix4(y.matrixWorld).applyMatrix4(K)),Array.isArray(me)){let de=le.groups;for(let Ae=0,Pe=de.length;Ae<Pe;Ae++){let Ee=de[Ae],He=me[Ee.materialIndex];He&&He.visible&&m.push(y,le,He,B,Le.z,Ee)}}else me.visible&&m.push(y,le,me,B,Le.z,null)}}let ee=y.children;for(let le=0,me=ee.length;le<me;le++)ha(ee[le],U,B,z)}function ql(y,U,B,z){let F=y.opaque,ee=y.transmissive,le=y.transparent;d.setupLightsView(B),Ze===!0&&ie.setGlobalState(v.clippingPlanes,B),z&&_e.viewport(I.copy(z)),F.length>0&&hr(F,U,B),ee.length>0&&hr(ee,U,B),le.length>0&&hr(le,U,B),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Yl(y,U,B,z){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[z.id]===void 0&&(d.state.transmissionRenderTarget[z.id]=new Mn(1,1,{generateMipmaps:!0,type:Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float")?fs:gn,minFilter:ai,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xe.workingColorSpace}));let ee=d.state.transmissionRenderTarget[z.id],le=z.viewport||I;ee.setSize(le.z*v.transmissionResolutionScale,le.w*v.transmissionResolutionScale);let me=v.getRenderTarget(),de=v.getActiveCubeFace(),Ae=v.getActiveMipmapLevel();v.setRenderTarget(ee),v.getClearColor(G),Y=v.getClearAlpha(),Y<1&&v.setClearColor(16777215,.5),v.clear(),We&&ve.render(B);let Pe=v.toneMapping;v.toneMapping=kn;let Ee=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),d.setupLightsView(z),Ze===!0&&ie.setGlobalState(v.clippingPlanes,z),hr(y,B,z),Be.updateMultisampleRenderTarget(ee),Be.updateRenderTargetMipmap(ee),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let je=0,gt=U.length;je<gt;je++){let rt=U[je],et=rt.object,we=rt.geometry,ut=rt.material,qe=rt.group;if(ut.side===Tn&&et.layers.test(z.layers)){let Yt=ut.side;ut.side=zt,ut.needsUpdate=!0,Zl(et,B,z,we,ut,qe),ut.side=Yt,ut.needsUpdate=!0,He=!0}}He===!0&&(Be.updateMultisampleRenderTarget(ee),Be.updateRenderTargetMipmap(ee))}v.setRenderTarget(me,de,Ae),v.setClearColor(G,Y),Ee!==void 0&&(z.viewport=Ee),v.toneMapping=Pe}function hr(y,U,B){let z=U.isScene===!0?U.overrideMaterial:null;for(let F=0,ee=y.length;F<ee;F++){let le=y[F],me=le.object,de=le.geometry,Ae=le.group,Pe=le.material;Pe.allowOverride===!0&&z!==null&&(Pe=z),me.layers.test(B.layers)&&Zl(me,U,B,de,Pe,Ae)}}function Zl(y,U,B,z,F,ee){y.onBeforeRender(v,U,B,z,F,ee),y.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),F.onBeforeRender(v,U,B,z,y,ee),F.transparent===!0&&F.side===Tn&&F.forceSinglePass===!1?(F.side=zt,F.needsUpdate=!0,v.renderBufferDirect(B,U,z,F,y,ee),F.side=Un,F.needsUpdate=!0,v.renderBufferDirect(B,U,z,F,y,ee),F.side=Tn):v.renderBufferDirect(B,U,z,F,y,ee),y.onAfterRender(v,U,B,z,F,ee)}function ur(y,U,B){U.isScene!==!0&&(U=be);let z=xe.get(y),F=d.state.lights,ee=d.state.shadowsArray,le=F.state.version,me=X.getParameters(y,F.state,ee,U,B),de=X.getProgramCacheKey(me),Ae=z.programs;z.environment=y.isMeshStandardMaterial?U.environment:null,z.fog=U.fog,z.envMap=(y.isMeshStandardMaterial?_t:bt).get(y.envMap||z.environment),z.envMapRotation=z.environment!==null&&y.envMap===null?U.environmentRotation:y.envMapRotation,Ae===void 0&&(y.addEventListener("dispose",J),Ae=new Map,z.programs=Ae);let Pe=Ae.get(de);if(Pe!==void 0){if(z.currentProgram===Pe&&z.lightsStateVersion===le)return $l(y,me),Pe}else me.uniforms=X.getUniforms(y),y.onBeforeCompile(me,v),Pe=X.acquireProgram(me,de),Ae.set(de,Pe),z.uniforms=me.uniforms;let Ee=z.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ee.clippingPlanes=ie.uniform),$l(y,me),z.needsLights=yu(y),z.lightsStateVersion=le,z.needsLights&&(Ee.ambientLightColor.value=F.state.ambient,Ee.lightProbe.value=F.state.probe,Ee.directionalLights.value=F.state.directional,Ee.directionalLightShadows.value=F.state.directionalShadow,Ee.spotLights.value=F.state.spot,Ee.spotLightShadows.value=F.state.spotShadow,Ee.rectAreaLights.value=F.state.rectArea,Ee.ltc_1.value=F.state.rectAreaLTC1,Ee.ltc_2.value=F.state.rectAreaLTC2,Ee.pointLights.value=F.state.point,Ee.pointLightShadows.value=F.state.pointShadow,Ee.hemisphereLights.value=F.state.hemi,Ee.directionalShadowMap.value=F.state.directionalShadowMap,Ee.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ee.spotShadowMap.value=F.state.spotShadowMap,Ee.spotLightMatrix.value=F.state.spotLightMatrix,Ee.spotLightMap.value=F.state.spotLightMap,Ee.pointShadowMap.value=F.state.pointShadowMap,Ee.pointShadowMatrix.value=F.state.pointShadowMatrix),z.currentProgram=Pe,z.uniformsList=null,Pe}function Jl(y){if(y.uniformsList===null){let U=y.currentProgram.getUniforms();y.uniformsList=xs.seqWithValue(U.seq,y.uniforms)}return y.uniformsList}function $l(y,U){let B=xe.get(y);B.outputColorSpace=U.outputColorSpace,B.batching=U.batching,B.batchingColor=U.batchingColor,B.instancing=U.instancing,B.instancingColor=U.instancingColor,B.instancingMorph=U.instancingMorph,B.skinning=U.skinning,B.morphTargets=U.morphTargets,B.morphNormals=U.morphNormals,B.morphColors=U.morphColors,B.morphTargetsCount=U.morphTargetsCount,B.numClippingPlanes=U.numClippingPlanes,B.numIntersection=U.numClipIntersection,B.vertexAlphas=U.vertexAlphas,B.vertexTangents=U.vertexTangents,B.toneMapping=U.toneMapping}function _u(y,U,B,z,F){U.isScene!==!0&&(U=be),Be.resetTextureUnits();let ee=U.fog,le=z.isMeshStandardMaterial?U.environment:null,me=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:bi,de=(z.isMeshStandardMaterial?_t:bt).get(z.envMap||le),Ae=z.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Pe=!!B.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ee=!!B.morphAttributes.position,He=!!B.morphAttributes.normal,je=!!B.morphAttributes.color,gt=kn;z.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(gt=v.toneMapping);let rt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,et=rt!==void 0?rt.length:0,we=xe.get(z),ut=d.state.lights;if(Ze===!0&&(Z===!0||y!==M)){let Ft=y===M&&z.id===S;ie.setState(z,y,Ft)}let qe=!1;z.version===we.__version?(we.needsLights&&we.lightsStateVersion!==ut.state.version||we.outputColorSpace!==me||F.isBatchedMesh&&we.batching===!1||!F.isBatchedMesh&&we.batching===!0||F.isBatchedMesh&&we.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&we.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&we.instancing===!1||!F.isInstancedMesh&&we.instancing===!0||F.isSkinnedMesh&&we.skinning===!1||!F.isSkinnedMesh&&we.skinning===!0||F.isInstancedMesh&&we.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&we.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&we.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&we.instancingMorph===!1&&F.morphTexture!==null||we.envMap!==de||z.fog===!0&&we.fog!==ee||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==ie.numPlanes||we.numIntersection!==ie.numIntersection)||we.vertexAlphas!==Ae||we.vertexTangents!==Pe||we.morphTargets!==Ee||we.morphNormals!==He||we.morphColors!==je||we.toneMapping!==gt||we.morphTargetsCount!==et)&&(qe=!0):(qe=!0,we.__version=z.version);let Yt=we.currentProgram;qe===!0&&(Yt=ur(z,U,F));let Hi=!1,Zt=!1,Es=!1,dt=Yt.getUniforms(),en=we.uniforms;if(_e.useProgram(Yt.program)&&(Hi=!0,Zt=!0,Es=!0),z.id!==S&&(S=z.id,Zt=!0),Hi||M!==y){_e.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),dt.setValue(C,"projectionMatrix",y.projectionMatrix),dt.setValue(C,"viewMatrix",y.matrixWorldInverse);let Ht=dt.map.cameraPosition;Ht!==void 0&&Ht.setValue(C,pe.setFromMatrixPosition(y.matrixWorld)),Ie.logarithmicDepthBuffer&&dt.setValue(C,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&dt.setValue(C,"isOrthographic",y.isOrthographicCamera===!0),M!==y&&(M=y,Zt=!0,Es=!0)}if(F.isSkinnedMesh){dt.setOptional(C,F,"bindMatrix"),dt.setOptional(C,F,"bindMatrixInverse");let Ft=F.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),dt.setValue(C,"boneTexture",Ft.boneTexture,Be))}F.isBatchedMesh&&(dt.setOptional(C,F,"batchingTexture"),dt.setValue(C,"batchingTexture",F._matricesTexture,Be),dt.setOptional(C,F,"batchingIdTexture"),dt.setValue(C,"batchingIdTexture",F._indirectTexture,Be),dt.setOptional(C,F,"batchingColorTexture"),F._colorsTexture!==null&&dt.setValue(C,"batchingColorTexture",F._colorsTexture,Be));let tn=B.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&te.update(F,B,Yt),(Zt||we.receiveShadow!==F.receiveShadow)&&(we.receiveShadow=F.receiveShadow,dt.setValue(C,"receiveShadow",F.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(en.envMap.value=de,en.flipEnvMap.value=de.isCubeTexture&&de.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&U.environment!==null&&(en.envMapIntensity.value=U.environmentIntensity),Zt&&(dt.setValue(C,"toneMappingExposure",v.toneMappingExposure),we.needsLights&&xu(en,Es),ee&&z.fog===!0&&$.refreshFogUniforms(en,ee),$.refreshMaterialUniforms(en,z,V,Q,d.state.transmissionRenderTarget[y.id]),xs.upload(C,Jl(we),en,Be)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(xs.upload(C,Jl(we),en,Be),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&dt.setValue(C,"center",F.center),dt.setValue(C,"modelViewMatrix",F.modelViewMatrix),dt.setValue(C,"normalMatrix",F.normalMatrix),dt.setValue(C,"modelMatrix",F.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let Ft=z.uniformsGroups;for(let Ht=0,ua=Ft.length;Ht<ua;Ht++){let mi=Ft[Ht];Fe.update(mi,Yt),Fe.bind(mi,Yt)}}return Yt}function xu(y,U){y.ambientLightColor.needsUpdate=U,y.lightProbe.needsUpdate=U,y.directionalLights.needsUpdate=U,y.directionalLightShadows.needsUpdate=U,y.pointLights.needsUpdate=U,y.pointLightShadows.needsUpdate=U,y.spotLights.needsUpdate=U,y.spotLightShadows.needsUpdate=U,y.rectAreaLights.needsUpdate=U,y.hemisphereLights.needsUpdate=U}function yu(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(y,U,B){let z=xe.get(y);z.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),xe.get(y.texture).__webglTexture=U,xe.get(y.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:B,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,U){let B=xe.get(y);B.__webglFramebuffer=U,B.__useDefaultFramebuffer=U===void 0};let vu=C.createFramebuffer();this.setRenderTarget=function(y,U=0,B=0){P=y,w=U,R=B;let z=!0,F=null,ee=!1,le=!1;if(y){let de=xe.get(y);if(de.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(C.FRAMEBUFFER,null),z=!1;else if(de.__webglFramebuffer===void 0)Be.setupRenderTarget(y);else if(de.__hasExternalTextures)Be.rebindTextures(y,xe.get(y.texture).__webglTexture,xe.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ee=y.depthTexture;if(de.__boundDepthTexture!==Ee){if(Ee!==null&&xe.has(Ee)&&(y.width!==Ee.image.width||y.height!==Ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(y)}}let Ae=y.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(le=!0);let Pe=xe.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Pe[U])?F=Pe[U][B]:F=Pe[U],ee=!0):y.samples>0&&Be.useMultisampledRTT(y)===!1?F=xe.get(y).__webglMultisampledFramebuffer:Array.isArray(Pe)?F=Pe[B]:F=Pe,I.copy(y.viewport),N.copy(y.scissor),k=y.scissorTest}else I.copy(Te).multiplyScalar(V).floor(),N.copy(Ve).multiplyScalar(V).floor(),k=tt;if(B!==0&&(F=vu),_e.bindFramebuffer(C.FRAMEBUFFER,F)&&z&&_e.drawBuffers(y,F),_e.viewport(I),_e.scissor(N),_e.setScissorTest(k),ee){let de=xe.get(y.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+U,de.__webglTexture,B)}else if(le){let de=U;for(let Ae=0;Ae<y.textures.length;Ae++){let Pe=xe.get(y.textures[Ae]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Ae,Pe.__webglTexture,B,de)}}else if(y!==null&&B!==0){let de=xe.get(y.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,de.__webglTexture,B)}S=-1},this.readRenderTargetPixels=function(y,U,B,z,F,ee,le,me=0){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let de=xe.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&le!==void 0&&(de=de[le]),de){_e.bindFramebuffer(C.FRAMEBUFFER,de);try{let Ae=y.textures[me],Pe=Ae.format,Ee=Ae.type;if(!Ie.textureFormatReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable(Ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=y.width-z&&B>=0&&B<=y.height-F&&(y.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+me),C.readPixels(U,B,z,F,Me.convert(Pe),Me.convert(Ee),ee))}finally{let Ae=P!==null?xe.get(P).__webglFramebuffer:null;_e.bindFramebuffer(C.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(y,U,B,z,F,ee,le,me=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let de=xe.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&le!==void 0&&(de=de[le]),de)if(U>=0&&U<=y.width-z&&B>=0&&B<=y.height-F){_e.bindFramebuffer(C.FRAMEBUFFER,de);let Ae=y.textures[me],Pe=Ae.format,Ee=Ae.type;if(!Ie.textureFormatReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable(Ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let He=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,He),C.bufferData(C.PIXEL_PACK_BUFFER,ee.byteLength,C.STREAM_READ),y.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+me),C.readPixels(U,B,z,F,Me.convert(Pe),Me.convert(Ee),0);let je=P!==null?xe.get(P).__webglFramebuffer:null;_e.bindFramebuffer(C.FRAMEBUFFER,je);let gt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await hh(C,gt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,He),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ee),C.deleteBuffer(He),C.deleteSync(gt),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,U=null,B=0){let z=Math.pow(2,-B),F=Math.floor(y.image.width*z),ee=Math.floor(y.image.height*z),le=U!==null?U.x:0,me=U!==null?U.y:0;Be.setTexture2D(y,0),C.copyTexSubImage2D(C.TEXTURE_2D,B,0,0,le,me,F,ee),_e.unbindTexture()};let Mu=C.createFramebuffer(),Su=C.createFramebuffer();this.copyTextureToTexture=function(y,U,B=null,z=null,F=0,ee=null){ee===null&&(F!==0?(ss("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=F,F=0):ee=0);let le,me,de,Ae,Pe,Ee,He,je,gt,rt=y.isCompressedTexture?y.mipmaps[ee]:y.image;if(B!==null)le=B.max.x-B.min.x,me=B.max.y-B.min.y,de=B.isBox3?B.max.z-B.min.z:1,Ae=B.min.x,Pe=B.min.y,Ee=B.isBox3?B.min.z:0;else{let tn=Math.pow(2,-F);le=Math.floor(rt.width*tn),me=Math.floor(rt.height*tn),y.isDataArrayTexture?de=rt.depth:y.isData3DTexture?de=Math.floor(rt.depth*tn):de=1,Ae=0,Pe=0,Ee=0}z!==null?(He=z.x,je=z.y,gt=z.z):(He=0,je=0,gt=0);let et=Me.convert(U.format),we=Me.convert(U.type),ut;U.isData3DTexture?(Be.setTexture3D(U,0),ut=C.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Be.setTexture2DArray(U,0),ut=C.TEXTURE_2D_ARRAY):(Be.setTexture2D(U,0),ut=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,U.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,U.unpackAlignment);let qe=C.getParameter(C.UNPACK_ROW_LENGTH),Yt=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Hi=C.getParameter(C.UNPACK_SKIP_PIXELS),Zt=C.getParameter(C.UNPACK_SKIP_ROWS),Es=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,rt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,rt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ae),C.pixelStorei(C.UNPACK_SKIP_ROWS,Pe),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ee);let dt=y.isDataArrayTexture||y.isData3DTexture,en=U.isDataArrayTexture||U.isData3DTexture;if(y.isDepthTexture){let tn=xe.get(y),Ft=xe.get(U),Ht=xe.get(tn.__renderTarget),ua=xe.get(Ft.__renderTarget);_e.bindFramebuffer(C.READ_FRAMEBUFFER,Ht.__webglFramebuffer),_e.bindFramebuffer(C.DRAW_FRAMEBUFFER,ua.__webglFramebuffer);for(let mi=0;mi<de;mi++)dt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,xe.get(y).__webglTexture,F,Ee+mi),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,xe.get(U).__webglTexture,ee,gt+mi)),C.blitFramebuffer(Ae,Pe,le,me,He,je,le,me,C.DEPTH_BUFFER_BIT,C.NEAREST);_e.bindFramebuffer(C.READ_FRAMEBUFFER,null),_e.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(F!==0||y.isRenderTargetTexture||xe.has(y)){let tn=xe.get(y),Ft=xe.get(U);_e.bindFramebuffer(C.READ_FRAMEBUFFER,Mu),_e.bindFramebuffer(C.DRAW_FRAMEBUFFER,Su);for(let Ht=0;Ht<de;Ht++)dt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,tn.__webglTexture,F,Ee+Ht):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,tn.__webglTexture,F),en?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ft.__webglTexture,ee,gt+Ht):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ft.__webglTexture,ee),F!==0?C.blitFramebuffer(Ae,Pe,le,me,He,je,le,me,C.COLOR_BUFFER_BIT,C.NEAREST):en?C.copyTexSubImage3D(ut,ee,He,je,gt+Ht,Ae,Pe,le,me):C.copyTexSubImage2D(ut,ee,He,je,Ae,Pe,le,me);_e.bindFramebuffer(C.READ_FRAMEBUFFER,null),_e.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else en?y.isDataTexture||y.isData3DTexture?C.texSubImage3D(ut,ee,He,je,gt,le,me,de,et,we,rt.data):U.isCompressedArrayTexture?C.compressedTexSubImage3D(ut,ee,He,je,gt,le,me,de,et,rt.data):C.texSubImage3D(ut,ee,He,je,gt,le,me,de,et,we,rt):y.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ee,He,je,le,me,et,we,rt.data):y.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ee,He,je,rt.width,rt.height,et,rt.data):C.texSubImage2D(C.TEXTURE_2D,ee,He,je,le,me,et,we,rt);C.pixelStorei(C.UNPACK_ROW_LENGTH,qe),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Yt),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Hi),C.pixelStorei(C.UNPACK_SKIP_ROWS,Zt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Es),ee===0&&U.generateMipmaps&&C.generateMipmap(ut),_e.unbindTexture()},this.initRenderTarget=function(y){xe.get(y).__webglFramebuffer===void 0&&Be.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Be.setTextureCube(y,0):y.isData3DTexture?Be.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Be.setTexture2DArray(y,0):Be.setTexture2D(y,0),_e.unbindTexture()},this.resetState=function(){w=0,R=0,P=null,_e.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}};var Hh=(i,e,t)=>Math.min(t,Math.max(e,i));function Gh(i,e,t,n=14,s={}){let r=[{...i},{...e}],o={speed:n,pilot:i,drone:e,fly:!1,linked:!1,first:!1,bank:0,yaw:0,pitch:-.16,v:{x:0,y:0,z:0}},a=o.pose=new Xt,c=new Xt,l=new Kt,h=new D,u=new D,f=0;o.turn=(_,m,d=0)=>{if(!o.fly){o.yaw+=_,o.pitch=Hh(o.pitch+m,-1.43,1.43);return}a.multiply(c.setFromEuler(l.set(m,-_,d,"YXZ"))).normalize(),f+=_};let p=()=>Object.assign(o.v,{x:0,y:0,z:0}),g=()=>Math.hypot(i.x-e.x,i.z-e.z,Math.max(0,e.y-1.6));return o.reset=()=>{a.identity(),o.bank=f=0,Object.assign(i,r[0]),Object.assign(e,r[1]),p(),Object.assign(o,{fly:!1,linked:!1,yaw:0,pitch:-.16})},o.distance=g,o.key=_=>(_==="KeyE"&&(o.linked=!0,o.fly=!o.fly,p()),_==="KeyV"&&(o.first=!o.first),!0),o.tick=(_,m)=>{let{fly:d,v:b}=o,T=d?e:i;if(!d)return;let v=+!!m.KeyW-+!!m.KeyS,A=+!!m.KeyD-+!!m.KeyA,w=+!!m.KeyQ-+!!m.KeyR;w&&o.turn(0,0,w*_*(s.roll??4.6));let R=Hh(-f*2.7-A*.43,-1.52,1.52);o.bank+=(R-o.bank)*(1-Math.exp(-_*12)),f*=Math.exp(-_*6),h.set(0,0,-1).applyQuaternion(a),u.set(1,0,0).applyQuaternion(a);let P=h.multiplyScalar(v).addScaledVector(u,A);P.y+=+!!m.Space-+!!m.KeyC;let S=o.speed*(m.ShiftLeft||m.ShiftRight?s.boost??1.38:1)/Math.max(1,P.length()),M=d?1.04*(o.scale||1):.34,I=d?.27*(o.scale||1):.89;for(let N of["x","z","y"]){if(!d&&N==="y")continue;let G=P.lengthSq()<1e-8?o.stop||2:s.response??6.5;b[N]+=(P[N]*S-b[N])*(1-Math.exp(-_*G)),Math.abs(b[N])<.007&&(b[N]=0);let Y=T[N];T[N]+=b[N]*_;let H=t.find(Q=>!Q.gone&&Math.abs(T.x-Q.x)<Q.w/2+M&&Math.abs(T.y-Q.y)<Q.h/2+I&&Math.abs(T.z-Q.z)<Q.d/2+M);if(H||T.y<I+.045||T.y>(s.height??56)||Math.abs(T.x)>(s.x??79)-M||Math.abs(T.z)>(s.z??87)-M){let Q=Math.abs(b[N])>=(s.hard??4),V=T.y<I+.045;if(T[N]=Y,b[N]=0,H&&(H.owner||H).parts)return H.owner||H;if(Q&&(H||V))return{accident:!0,name:V?"\u0417\u0435\u043C\u043B\u044F":"\u0421\u0442\u0435\u043D\u0430"}}}},o}function Xh(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new qt,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Wh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let _=0;_<o[h].length;++_)p.push(o[h][_][f]);let g=Wh(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Wh(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Et(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,p=h.count;f<p;f++)for(let g=0;g<t;g++){let _=h.getComponent(f,g);a.setComponent(f+u,g,_)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Vt=(...i)=>new D(...i),Og=new si,Bg=new wi(1,14,10),zg=new Ys(.5,.5,1,16),Ms=new Map;function St(i,e=0,t=0,n=0){let s=new Ln;return i.add(s),s.position.set(e,t,n),s}function na(i,e,t,n,s,r,o,a,c){Ms.has(t)||Ms.set(t,new On({color:t,roughness:.72}));let l=new pt(e,Ms.get(t));return l.position.set(n,s,r),l.scale.set(o,a,c),i.add(l),l.castShadow=l.receiveShadow=!0,l}var q=(i,e,...t)=>na(i,Og,e,...t),$e=(i,e,t,n,s,r,o)=>na(i,zg,e,t,n,s,r,o,r),Hn=(i,e,...t)=>na(i,Bg,e,...t),Ye="#1c293c",Bi="#24445d",kt="#fff0cc",Mt="#ffbd30",vs="#ff5832",kg=new On({vertexColors:!0,roughness:.75});function zi(i){let e=[];i.updateMatrixWorld(!0);let t=i.matrixWorld.clone().invert();if(i.traverse(s=>{if(!s.isMesh)return;let r=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();r.applyMatrix4(t.clone().multiply(s.matrixWorld));let o=r.attributes.position.count,a=new Float32Array(o*3);for(let c=0;c<o;c++)s.material.color.toArray(a,3*c);r.setAttribute("color",new Et(a,3)),r.deleteAttribute("uv"),e.push(r)}),!e.length)return;let n=new pt(Xh(e),kg);i.clear(),i.add(n),n.castShadow=n.receiveShadow=!0,e.forEach(s=>s.dispose())}function Rl(i,e,t,n,s,r,o,a="#133849",c="#fff7e4"){let l=document.createElement("canvas");l.width=768,l.height=144;let h=l.getContext("2d");h.fillStyle=a,h.fillRect(0,0,768,144),h.fillStyle=c,h.font="900 88px Arial",h.textAlign="center",h.fillText(e,384,106,710);let u=new Ws(l);u.colorSpace=Ot,u.anisotropy=4;let f=new pt(new Fn(r,o),new Sn({map:u}));return f.position.set(t,n,s),i.add(f),f}function ia(i,e,t=1,n=[0,0,0]){t=[0,4,1,5,2,6,3,7][t];let s=St(i),r=[],[o,a,c]=n;if(t===0&&Hn(s,e,0,.25,0,.312,.18,.32),t===2&&q(s,e,0,.21,0,.75,.22,.85),t===3)for(let l=0;l<5;l++)$e(s,Mt,(l-2)*.092,.37+Math.abs(l-2)*.022,0,.075,l%2?.21:.35);for(let l of[-1,1]){if(t===4&&Hn(s,e,l*.21,.19,.12,.17,.19,.44),t===5&&(q(s,e,l*.34,.21,.08,.14,.12,1.04).rotation.y=-l*.48),t===6)for(let h=0;h<3;h++)q(s,e,l*(.29+h*.055),.21+h*.035,.28,.09,.16,.53-h*.1).rotation.x=.38;t===7&&(q(s,e,l*.32,.23,0,.24,.18,.96),q(s,kt,l*.32,.33,0,.08,.03,.87)),(t===1||t===3)&&(q(s,e,l*.33,.19,.3,.085,.38,.38).rotation.z=-l*.51),t>=2&&q(s,t===3?vs:e,l*.63,.04,0,.19,.16,1.35);for(let h=0;h<o;h++)q(s,"#1af6fc",l*(.28+h*.035),.16+h*.04,.39,.062,.105,.23);for(let h=0;h<c;h++)q(s,Mt,l*(.064+h*.05),.29,-.342,.037,.062,.186);for(let h of[-1,1])if(a||t===7||t===4||t===0||t===2){let u=Vg(.432,.018+a*.004,a?"#48fbce":e);u.position.set(l*.63,.147,h*.63),u.rotation.x=1.57,s.add(u)}}for(let l=0;l<c;l++)q(s,Mt,(l-2)*.084,.144,.425,.048,.095,.044);q(s,Ye,0,0,0,.49,.25,.78),q(s,e,0,.13,.025,.52,.11,.73),q(s,"#263448",0,.23,.07,.29,.135,.52);for(let l of[-.09,.22])q(s,"#546270",0,.24,l,.307,.14,.045);q(s,Bi,0,.04,-.42,.34,.26,.18);for(let[l,h,u]of[[.23,Ye,-.53],[.165,"#41dbed",-.55],[.115,Bi,-.57]])$e(s,h,0,.05,u,l,.04).rotation.x=Math.PI/2;for(let l of[-1,1]){q(s,"#47ffda",l*.13,.008,.406,.19,.072,.022),q(s,Ye,l*.16,.295,.324,.025,.32,.025).rotation.z=-l*.36,$e(s,vs,l*.218,.46,.324,.062,.047);for(let h of[-1,1]){q(s,Ye,l*.34,0,h*.34,.132,.096,.93).rotation.y=l*h*.78,$e(s,e,l*.63,.04,h*.63,.218,.2),$e(s,Ye,l*.63,-.123,h*.63,.14,.15);let u=St(i,l*.63,.171,h*.63);r.push(u);for(let f=0;f<3;f++){let p=St(u);p.rotation.y=f*2*Math.PI/3,q(p,"#233348",.182,0,0,.37,.025,.082).rotation.x=.25,q(p,kt,.365,0,0,.06,.022,.079)}$e(u,"#92a2a4",0,.02,0,.09,.06),zi(u)}}return zi(s),r}function Il(i,e,t){let n=St(i,0,-.9,0),s=t?"#d18b66":"#e2a37d";if(Hn(n,e,0,1,0,.3,.43,.207),$e(n,s,0,1.49,0,.43,.39),Hn(n,Ye,0,1.68,0,.235,.135,.232),t){q(n,Ye,0,1.55,-.17,.49,.183,.16),q(n,"#57d5cb",0,1.55,-.26,.34,.09,.024),q(n,Ye,0,1.07,.203,.39,.57,.194),q(n,Ye,0,1,-.38,.39,.12,.19);for(let o of[-1,1])q(n,Mt,o*.135,1.15,-.167,.055,.35,.049)}else q(n,e,0,1.675,-.168,.41,.054,.31);let r=[];for(let o of[-1,1]){let a=St(n,o*.14,.75),c=St(n,o*.31,1.23);$e(a,Ye,0,-.31,0,.22,.657),q(a,kt,0,-.657,-.047,.236,.153,.32),$e(c,e,0,-.17,0,.181,.421),Hn(c,s,0,-.44,0,.094,.145,.096),c.rotation.x=t?.83:0,c.rotation.z=-o*(t?.36:.07),r.push([a,c,o])}return o=>{for(let[a,c,l]of r){if(t){a.rotation.x=1.19;continue}a.rotation.x=l*Math.sin(o)*.43,t||(c.rotation.x=-a.rotation.x)}}}function qh(i,e,t){let{w:n,h:s,d:r,color:o}=e,a={house:"\u0414\u043E\u043C",small:"\u041C\u0430\u043A\u0435\u0442 \xB7 \u0414\u043E\u043C",car:"\u0410\u0432\u0442\u043E",toy:"\u0422\u0430\u043D\u043A",tower:"\u0411\u0430\u0448\u043D\u044F",hall:"\u0410\u043D\u0433\u0430\u0440"}[e.prefab]||"";if(a.includes("\u0410\u0432\u0442\u043E")){q(i,o,0,-.19,0,n,.74,r),q(i,Bi,0,.375,.16,n*.88,.58,r*.57),q(i,o,0,.73,.16,n*.89,.14,r*.56);for(let c of[-1,1]){q(i,o,c*n*.44,.4,.19,.08,.56,.11),q(i,kt,c*.74,-.08,r*.5,.53,.2,.043),q(i,vs,c*.74,-.08,-r*.5,.5,.21,.043);for(let l of[-1,1])$e(i,Ye,c*n*.45,-.5,l*r*.31,.73,.31).rotation.z=Math.PI/2,$e(i,"#bfd0ce",c*n*.517,-.5,l*r*.31,.39,.067).rotation.z=Math.PI/2}q(i,Ye,0,-.31,r*.505,1.06,.22,.07)}else if(a.includes("\u0422\u0430\u043D\u043A")){q(i,o,0,-.22,0,n*.84,.97,r*.89);for(let c of[-1,1]){q(i,Ye,c*1.35,-.65,0,.76,.93,r);for(let l=-1.65;l<1.8;l+=.82)$e(i,Mt,c*1.743,-.64,l,.64,.094).rotation.z=1.57;q(i,Mt,c*1.39,-.07,0,.79,.19,r),Hn(i,kt,c*.37,.55,.92,.21,.21,.11),Hn(i,Ye,c*.37,.57,1.01,.087,.103,.057)}$e(i,o,0,.54,0,2,.81),$e(i,Mt,0,1,0,1.28,.21),Hn(i,vs,0,1.18,0,.22,.125,.22)}else if(a.startsWith("\u0411\u0430\u0448\u043D\u044F")){$e(i,o,0,0,0,n,s);for(let c of[-7,6,9,11])$e(i,vs,0,c,0,n+.12,1.36)}else if(a.startsWith("\u0410\u043D\u0433\u0430\u0440")){q(i,o,0,0,0,n,s,r);for(let c=-5;c<=5;c++)q(i,Ye,c,s*.06,r/2+.03,.09,s*.82,.1);q(i,Bi,0,-.89,r/2+.12,7,6,.22),q(i,Mt,0,2.4,r/2+.14,8,.35,.41);for(let c=-3;c<2;c+=.69)q(i,"#557288",0,c,r/2+.24,6.9,.068,.04);q(i,Ye,0,s*.48,0,n+.36,.34,r+.39)}else if(a.includes("\u0414\u043E\u043C")){let c=Math.floor(s/3);if(!a.startsWith("\u041C\u0430\u043A\u0435\u0442"))if(t%3===0){for(let l of[-1,1])for(let h of[-1,1])q(i,Ye,l*1.1,s*.5+1,h*1.1,.19,2,.19);$e(i,"#b77242",0,s*.5+2.7,0,3.35,2.86);for(let l of[1.6,3.79])$e(i,Ye,0,s*.5+l,0,3.47,.15);$e(i,kt,0,s*.5+4.19,0,3.68,.22)}else if(t%3===1){for(let l=0;l<4;l++)q(i,Bi,-n*.31,s*.5+.51,l*2.15-3,3.6,.2,1.91).rotation.x=.25;for(let l of[-1,1])q(i,kt,l*n*.44,0,r*.5+.09,.48,s,.42)}else for(let l of[-1,1])q(i,"#bb5d43",l*n*.25,s*.5+1.18,0,n*.57,.32,r+.42).rotation.z=-l*.3;q(i,o,0,0,0,n,s,r),q(i,kt,0,s/2,0,n+.25,.32,r+.25),q(i,"#546778",n*.21,s/2+.42,.36,2,.8,2);for(let l of[-1,1])for(let h=0;h<c;h++){let u=-s/2+1.54+h*3;for(let f=-n/2+1.56;f<n/2-.65;f+=2.63)q(i,Bi,f,u,l*(r/2+.036),1.69,1.71,.12),q(i,"#83adc1",f,u+.46,l*(r/2+.114),1.5,.51,.054),t%2&&q(i,kt,f,u-.92,l*(r/2+.23),2,.15,.57);for(let f=-r/2+1.8;f<r/2-1;f+=3)q(i,Bi,l*(n/2+.04),u,f,.13,1.61,1.88);t%3===0&&q(i,kt,0,u+1.18,l*(r/2+.064),n,.2,.24)}q(i,Ye,0,-s/2+1.24,r/2+.13,1.99,2.51,.19),q(i,t%2?vs:Mt,0,-s/2+2.68,r/2+.32,4,.21,1)}else q(i,o,0,0,0,n,s,r)}function Yh(i,e){let t=St(i);function n(s,r,o,a,c,l,h,u){let f=St(i,r,o,a);for(let p of t.children.slice(s))f.add(p),p.position.sub(f.position);e.push({x:r,y:o,z:a,w:c,h:l,d:h,root:f,name:u,parts:f.children.slice()}),zi(f)}q(t,"#5295ad",0,-2.5,0,490,2,490);for(let s of[-1,1]){q(t,"#bbc7bd",0,-1.15,s*92,178,2.1,4),q(t,"#bbc7bd",s*86,-1.15,0,4,2.1,182);for(let o=0;o<4;o++){let a=s*(12+o*4.2);q(t,"#d7c096",a,.04,35,3.8,.11,14)}for(let o of[29,41])for(let a of[35,45]){let c=t.children.length;q(t,"#9b5b3e",s*a,.52,o,3,.18,.72),q(t,"#9b5b3e",s*a,.94,o+.35,3,.62,.12);for(let l of[-1,1])q(t,Ye,s*a+l,.26,o,.11,.52,.62);n(c,s*a,.52,o,3,1,.75,"\u0421\u043A\u0430\u043C\u044C\u044F")}let r=t.children.length;$e(t,"#b1c6bb",s*40,.21,35,6.6,.46),$e(t,"#4babca",s*40,.48,35,6,.12),$e(t,kt,s*40,.95,35,1.3,1.04),$e(t,"#4babca",s*40,1.51,35,2.6,.23),n(r,s*40,.8,35,6.6,1.6,6.6,"\u0424\u043E\u043D\u0442\u0430\u043D");for(let o=0;o<6;o++){let a=t.children.length,c=s*(36+o*5.7),l=-37;q(t,o%2?"#bd5939":"#32627d",c,1.52,l,5.4,3,7);for(let h=0;h<8;h++)q(t,Ye,c-2.42+h*.685,1.52,l+3.51,.072,2.77,.07);n(a,c,1.52,l,5.4,3,7,"\u041A\u043E\u043D\u0442\u0435\u0439\u043D\u0435\u0440")}}q(t,"#78987d",0,-.23,0,177,.4,188);for(let s of[18,49,-10])q(t,"#566074",0,-.034,s,166,.08,10);for(let s of[-30,30,0]){q(t,"#545d70",s,-.017,29,12,.06,104);for(let r=-4;r<80;r+=6)for(let o of[-5,5])q(t,kt,s+o,.024,r,.146,.018,3)}for(let s of[11,25,42,56])for(let r=-4;r<5;r++)q(t,kt,r,.026,s,.52,.015,2);q(t,"#4e5867",0,-.01,-42,46,.086,60);for(let s of[-22,22])for(let r=-70;r<-12;r+=3)q(t,Mt,s,.044,r,.44,.02,1.81);for(let s of[-12,-71])for(let r=-22;r<23;r+=3)q(t,Mt,r,.046,s,1.78,.02,.45);for(let s of[-7,-2,3,8])for(let r of[-1,1])q(t,"#3debd2",r*.77,.04,s,.36,.025,2.38).rotation.y=r*.83;for(let s of[-4,4])q(t,Mt,s,.16,16,.21,.29,5);for(let s of[-1,1]){for(let r of[-5,3,9,29,39,59]){let o=s*5.82,a=t.children.length;$e(t,Ye,o,1.76,r,.17,3.52),q(t,"#ffec99",o,3.65,r,.59,.56,.59),q(t,Ye,o,4,r,.7,.14,.7),n(a,o,2,r,.68,4,.68,"\u0424\u043E\u043D\u0430\u0440\u044C")}for(let r of[-14,-21,-28,-35,-42]){let o=s*20,a=t.children.length;q(t,"#f7762a",o,.8,r,.28,.53,3.8);for(let c=-1;c<=1;c++)q(t,kt,o,.8,r+c*1.25,.3,.54,.48);for(let c of[-1,1])q(t,Ye,o,.3,r+c*1.5,.28,.6,.28);n(a,o,.55,r,.31,1.1,3.8,"\u041E\u0433\u0440\u0430\u0436\u0434\u0435\u043D\u0438\u0435")}}for(let s=0;s<80;s++){let r=(s%2?1:-1)*(8+Math.floor(s/2)%4*14.35),o=-5+Math.floor(s/8)*8.55;if(Math.abs(o-18)<4||Math.abs(o-49)<4)continue;let a=t.children.length;$e(t,"#735747",r,1.15,o,.34,2.32),na(t,new Js(1),s%3?"#388765":"#8fa843",r,3.13,o,1.47,1.65+s%3*.38,1.42),n(a,r,2.34,o,1.5,4.7,1.5,"\u0414\u0435\u0440\u0435\u0432\u043E")}for(let s=0;s<48;s++){let r=s*2.4,o=8+s*7%27,a=Math.sin(r)*141,c=Math.cos(r)*141;q(t,s%3?"#889baa":"#a7a5a6",a,o/2-2,c,12,o,14),q(t,"#576576",a,-2,c,29,3,29);for(let l=2;l<o-2;l+=3)q(t,"#546478",a,l,c,12.09,1.14,14.09);s%3===0&&q(t,"#71808c",a,o-1,c,7,3,9)}Rl(i,"\u041F\u041E\u041B\u0418\u0413\u041E\u041D",0,.052,-16,11,2.2,"#26374a","#ffcb4e").rotation.x=-Math.PI/2,zi(t)}function Zh(i,e){let t=St(i);function n(h,u,f,p,g,_,m){q(t,h,u,f,p,g,_,m),e.push({x:u,y:f,z:p,w:g,h:_,d:m,root:{position:Vt(u,f,p)}})}let s="#ae6543",r="#ffefd2",o="#16344c",a="#30cbd6";n(o,0,4.42,19.5,10.96,8.84,10.99);for(let h of[16,19,22])for(let u of[2,5.6])for(let f of[-1,1])q(t,a,5.5*f,u,h,.1,1.9,1.7);n("#405679",0,11.38,25,11,4.8,.22),n("#465d80",0,13.85,19.5,11,.22,11);for(let h of[-1,1]){n("#56678b",5.49*h,11.38,19.5,.22,4.8,11),n("#465d80",4.26*h,11.38,14,2.52,4.8,.25),q(t,a,3*h,11.36,14.18,.086,4.5,.08);for(let u=0;u<7;u++)q(t,"#163a58",h*(3.25+u*.31),11.38,14.28,.24,4.57,.22)}n(o,0,9.37,14,6,.74,.3),n(o,0,13.46,14,6,.62,.3),q(t,r,0,9.78,14,6.1,.14,.72);for(let h=0;h<22;h++)q(t,h%2?"#b57b59":"#c28661",0,9.008,14.25+h*.5,10.9,.012,.49);n(s,-2.1,9.85,18.86,3.8,.14,1.4);for(let h of[-3.78,-.44])q(t,o,h,9.4,18.81,.12,.8,1.22);q(t,Ye,-1.92,10.5,18.54,1.85,1.11,.12),q(t,a,-1.92,10.51,18.612,1.77,1,.026),q(t,Ye,-1.92,9.97,19.24,1.06,.062,.36),q(t,Ye,-3.39,10.39,18.9,.56,.96,.85);for(let h=0;h<2;h++)$e(t,a,-3.39,10.2+h*.39,19.34,.329,.046).rotation.x=1.57;q(t,"#0e6371",-1.92,9.47,20,.89,.16,.9),q(t,"#0e6371",-1.92,9.88,20.44,.88,1.05,.17),$e(t,Ye,-1.92,9.24,20,.16,.47),n(s,3.79,9.32,20.46,2.66,.61,4.55),q(t,r,3.79,9.75,20.46,2.64,.34,4.48),q(t,"#387bc5",3.79,9.95,19.85,2.69,.2,3.34);for(let h of[3.19,4.39])q(t,r,h,10,22,1.1,.28,.74);q(t,Mt,3.79,10.07,18.88,2.71,.04,.32),q(t,"#287882",0,9.04,21.6,4.22,.04,3.36);for(let h=0;h<3;h++)q(t,r,0,9.07,20.5+h*.22,4,.02,.061);q(t,o,-4.8,10.44,16,1.29,2.88,2);for(let h=0;h<5;h++)q(t,s,-4.78,9.2+h*.59,16,1.42,.09,2.1);zi(t),Rl(i,"ORBIZ   /   ONLINE",-1.92,10.5,18.632,1.69,.33,o,"#73ffe2"),Rl(i,"STUDIO  07",4.16,11.35,14.44,2.24,.5);let c=new Bn(16764307,43,10);c.position.set(1,12.6,19.7),i.add(c);let l=new Bn(5623039,16,6);l.position.set(-2,11.5,19),i.add(l)}var Cl=new Map;function Vg(i,e,t){return Cl.has(e)||Cl.set(e,new Ks(i,e,6,28)),Ms.has(t)||Ms.set(t,new On({color:t})),new pt(Cl.get(e),Ms.get(t))}function Jh(i){let e=[St(i),St(i),St(i)];for(let t of[-1,1]){let n=new Bn(t>0?16724144:60159,25,7);n.position.set(t*4,11,20),e[0].add(n);for(let r of[9.18,13.58])q(e[0],t>0?"#ff3aa8":"#33ebff",5.31*t,r,19.5,.1,.132,10.6);q(e[0],"#bd68ff",t*2.7,13.55,14.48,5.4,.15,.15);let s=St(e[1],-1.92+t*1.41,10.55,18.79);s.rotation.y=-t*.42,q(s,Ye,0,0,0,.92,1.43,.123),q(s,t>0?"#ff489b":"#22d6ff",0,0,.07,.82,1.29,.033);for(let r=0;r<6;r++)q(s,kt,-.08,.43-r*.12,.094,.36+r%3*.1,.024,.01);q(e[1],Ye,-1.92+t*1.12,10.08,19.32,.27,.39,.24),$e(e[1],Mt,-1.92+t*1.12,10.08,19.46,.17,.041).rotation.x=1.57;for(let r=0;r<4;r++)q(e[2],Mt,t*(3.25+r*.55),11.35,14.56,.082,4.35,.09)}q(e[2],"#6b33bf",0,9.087,21.6,4.32,.02,3.54);for(let t of[-2,2])q(e[2],Mt,t,9.11,21.6,.098,.02,3.4);return q(e[2],"#702cc5",3.79,10.135,19.87,2.7,.126,3.39),q(e[2],Mt,3.79,10.21,19,2.71,.04,.32),$e(e[2],Ye,1.95,9.62,16,1,1.22),$e(e[2],Mt,1.95,10.54,16,.22,.77),Hn(e[2],Mt,1.95,11,16,.54,.42,.54),t=>e.forEach((n,s)=>n.visible=s<t)}var st=[],sa=[],ra=[],$h=[],ci=new Set,Pl=new Map,Ll=new Map,At={coins:0,stock:1,wait:15,speed:14,brake:5,inspect:!1},jt=["speed","stop","income"].map(i=>({stat:i,step:0,price:0,cap:0})),Dl=i=>ra.find(e=>e.match.split("|").some(t=>t.trim()&&i.includes(t.trim()))),Ss=i=>Dl(i)?.rank??0,oa=(i,e,t)=>i+st[e].extra+t*jt[0].step;function Kh(i,e,t){switch(i){case"prefab3":Ll.set(t.id,e.kind);break;case"bind3":Pl.set(e.code,e.action);break;case"vehicle3":Object.assign(At,{vehicle:t.id,speed:e.speed,brake:e.brake});break;case"seat3":At.seat=t.id;break;case"scenery3":ci.add(e.pack);break;case"bank3":Object.assign(At,e);break;case"inspect3":At.inspect=e.enabled==="yes";break;case"steer3":case"arena3":Object.assign(At,e);break;case"product3":st.length<32&&st.push({...e,name:e.label,rank:Math.round(e.rank),cost:Math.round(e.cost)});break;case"style3":$h[Math.round(e.slot)-1]={color:/^#[0-9a-f]{6}$/i.test(e.color)?e.color:"#34aaff",scale:e.scale,skin:Math.round(e.skin)-1};break;case"prize3":ra.length<100&&ra.push(e);break;case"room3":sa.length<3&&sa.push([e.label,e.info,Math.round(e.cost)]);break;case"upgrade3":Object.assign(jt.find(n=>n.stat===e.stat),e);break;default:return!1}return!0}function Qh(){if(!At.vehicle)throw Error("\u0414\u043E\u0431\u0430\u0432\u044C \u0431\u043B\u043E\u043A \xAB\u042D\u0442\u043E\u0442 \u043E\u0431\u044A\u0435\u043A\u0442 \u2014 \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\xBB \u043F\u043E\u0434 \u0441\u043E\u0431\u044B\u0442\u0438\u0435\u043C \u0441\u0431\u043E\u0440\u043A\u0438 \u0441\u0446\u0435\u043D\u044B.");st.length||st.push({name:"\u0411\u0430\u0437\u043E\u0432\u0430\u044F",rank:1,cost:1,extra:0}),st.forEach((i,e)=>Object.assign(i,{skin:e%8,scale:.7,color:"#36decb"},$h[e],{desc:ra.filter(t=>t.rank===i.rank).map(t=>t.match.split("|").join(", ")).join(", ")}))}var hi=i=>document.getElementById(i),Hg=[["\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C","\u26A1"],["\u0422\u043E\u0440\u043C\u043E\u0436\u0435\u043D\u0438\u0435","\u25CE"],["\u0414\u043E\u0445\u043E\u0434","\u2605"]];function jh(i,e,t,n){let s=e.data,r=Hg.map(([f,p],g)=>[f,"+"+jt[g].step+[" \u043C/\u0441 \xB7 \u043A\u0440\u044B\u043B\u044C\u044F"," \xB7 \u043A\u043E\u043B\u044C\u0446\u0430","% \xB7 \u043F\u043E\u043B\u043E\u0441\u044B"][g],p]),o=f=>{let p=document.createElement("span");return p.textContent=f,p.innerHTML},a="fleet",c=new Map;function l(f){let p=f+":"+s.levels.join("");if(c.has(p))return c.get(p);let g=new Ei,_=new Ri(-1.48,1.48,1.48,-1.48,.01,20);g.background=new Oe("#ffffff");let m=St(g);ia(m,st[f].color,st[f].skin,s.levels),_.position.set(1.7,2.4,-3.3),_.lookAt(0,0,0);let d=new Ii("#fff8e6",2.4);d.position.set(3,5,-4),g.add(d,new Ci("#ffffff","#bdceff",2));let b=i.domElement,T=Math.min(520,b.width,b.height),v=i.getPixelRatio();i.setViewport(0,0,T/v,T/v),i.render(g,_);let A=document.createElement("canvas");A.width=A.height=320,A.getContext("2d").drawImage(b,0,b.height-T,T,T,0,0,320,320),i.setViewport(0,0,b.width/v,b.height/v),m.traverse(R=>R.geometry?.dispose());let w=A.toDataURL();return c.set(p,w),w}let h;hi("shop").addEventListener("close",()=>clearTimeout(h));function u(){clearTimeout(h);let f=Math.max(0,Math.ceil((s.ready-Date.now())/1e3));f&&a==="fleet"&&!e.price(0)&&(h=setTimeout(u,1e3)),hi("bank").textContent="\u25CF "+s.coins.toLocaleString("ru"),hi("offers").replaceChildren(),hi("offers").className=a;for(let g of document.querySelectorAll("#tabs button"))g.setAttribute("aria-pressed",String(a===g.dataset.tab));hi("save").textContent=!e.price(0)&&a==="fleet"?"\u0411\u0430\u043D\u043A\u0440\u043E\u0442\u0441\u0442\u0432\u043E! \u041C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0430\u044F \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442 \u043F\u0435\u0440\u0432\u0443\u044E \u043C\u043E\u0434\u0435\u043B\u044C \u0431\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u043E. \u0423\u043B\u0443\u0447\u0448\u0435\u043D\u0438\u044F \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0442\u0441\u044F.":s.volatile?"\u0425\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0435 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E. \u041F\u0440\u043E\u0433\u0440\u0435\u0441\u0441 \u0442\u043E\u043B\u044C\u043A\u043E \u0432 \u044D\u0442\u043E\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0435.":a==="fleet"?"\u0426\u0435\u043D\u0430 \u0437\u0430 1 \u0434\u0440\u043E\u043D. \u0412 \xAB\u0420\u0430\u0437\u0440\u0443\u0448\u0435\u043D\u0438\u044F\u0445\xBB \u0441\u0442\u043E\u043B\u043A\u043D\u043E\u0432\u0435\u043D\u0438\u0435 \u0441 \u0434\u0435\u043A\u043E\u0440\u0430\u0446\u0438\u0435\u0439 \u0440\u0430\u0441\u0445\u043E\u0434\u0443\u0435\u0442 \u0434\u0440\u043E\u043D \u0434\u0430\u0436\u0435 \u043F\u0440\u0438 \u043D\u0435\u0443\u0434\u0430\u0447\u0435. \u0412 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u043C \u043F\u043E\u043B\u0451\u0442\u0435 \u043F\u043E\u0442\u0435\u0440\u044C \u043D\u0435\u0442.":a==="mods"?"\u0423\u043B\u0443\u0447\u0448\u0435\u043D\u0438\u044F \u043E\u0441\u0442\u0430\u044E\u0442\u0441\u044F \u043D\u0430\u0432\u0441\u0435\u0433\u0434\u0430 \u0438 \u043C\u0435\u043D\u044F\u044E\u0442 \u0432\u0438\u0434 \u0432\u0441\u0435\u0445 \u043C\u043E\u0434\u0435\u043B\u0435\u0439.":"\u041F\u043E\u043A\u0443\u043F\u0430\u0439 \u0443\u0440\u043E\u0432\u043D\u0438 \u043F\u043E \u043F\u043E\u0440\u044F\u0434\u043A\u0443. \u041D\u043E\u0432\u0430\u044F \u043E\u0431\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u043F\u043E\u044F\u0432\u0438\u0442\u0441\u044F \u0441\u0440\u0430\u0437\u0443.",(a==="fleet"?st:a==="mods"?r:sa).forEach((g,_)=>{if(a==="mods"&&!jt[_].cap)return;let m=document.createElement("article"),d=a==="fleet",b=a==="home",T=d&&s.selected===_&&s.stock[_]>0,v=b?_<s.home:!d&&s.levels[_]>=jt[_].cap,A=b&&_>s.home,w=d?e.price(_):b?g[2]:e.cost(_),R=d?'<img alt="" src="'+l(_)+'">':b?["\u2726","\u25A3","\u265B"][_]:g[2];m.className="skin"+(d?g.skin:_)+(T?" chosen":""),m.innerHTML='<div class="art">'+R+"<span>"+(d?"\u041A\u041B\u0410\u0421\u0421 "+g.rank:b?"\u042D\u0422\u0410\u041F "+(_+1):"\u0423\u0420. "+s.levels[_]+" / "+jt[_].cap)+"</span></div><h3>"+o(d?g.name:g[0])+'</h3><div class="desc">'+o(d?oa(t,_,s.levels[0])+" \u043C/\u0441 \xB7 "+g.desc:g[1])+"</div>";function P(S,M,I,N){let k=document.createElement("button");k.className=N,k.textContent=S,k.disabled=I,k.onclick=()=>{e.order(M,_)&&(n(M,_),u())},m.append(k)}d&&P((T?"\u2713 \u0412\u044B\u0431\u0440\u0430\u043D":s.stock[_]?"\u0412\u044B\u0431\u0440\u0430\u0442\u044C":"\u0412 \u0430\u043D\u0433\u0430\u0440\u0435")+" \xB7 "+s.stock[_],"pick",T||!s.stock[_],"pick"),P(v?"\u2713 \u0413\u043E\u0442\u043E\u0432\u043E":A?"\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u044D\u0442\u0430\u043F "+_:w?(d?"\u041A\u0443\u043F\u0438\u0442\u044C":"\u0423\u043B\u0443\u0447\u0448\u0438\u0442\u044C")+"  \u25CF "+w:f?"\u0420\u0435\u043C\u043E\u043D\u0442 \xB7 "+f+" \u0441":"\u0417\u0430\u0431\u0440\u0430\u0442\u044C \u0431\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u043E",a,!w&&f>0||v||A||s.coins<w,"buy"),hi("offers").append(m)})}for(let f of document.querySelectorAll("#tabs button"))f.onclick=()=>{a=f.dataset.tab,u()};return()=>{a="fleet",u(),hi("shop").showModal(),hi("shop").scrollTop=0}}function eu(i,e){let t=()=>({coins:Math.round(At.coins),ready:0,levels:[0,0,0],total:0,stock:st.map((m,d)=>d===0?Math.round(At.stock):0),home:0,selected:0}),n=t(),s=e+".previous",r=(m,d=1e9)=>Number.isInteger(m)&&m>=0&&m<=d;try{let m=JSON.parse(i.getItem(e));if(m){if(m.stock?.length===4&&st.length===8&&e==="orbiz.district.coins.1"){let d=[0,2,4,6],b=m.stock;m.stock=st.map((T,v)=>b[d.indexOf(v)]??0),m.selected=d[m.selected]??0}for(let[d,b]of[["ready",1e13],["coins",1e9],["total",1e9],["selected",st.length-1],["home",3]])r(m[d],b)&&(n[d]=m[d]);for(let[d,b,T]of[["stock",st.length,1e6],["levels",3,5]])Array.isArray(m[d])&&m[d].length===b&&m[d].every(v=>r(v,T))&&(n[d]=m[d])}}catch{}function o(){try{i.setItem(e,JSON.stringify(n))}catch{n.volatile=!0}}function a(m){return Math.round(jt[m].price*2**n.levels[m])}function c(m){return m===0&&n.coins<st[0].cost&&!n.stock.some(Boolean)?0:st[m].cost}function l(m,d){let b;if(m==="pick")return!st[d]||!n.stock[d]?!1:(n.selected=d,o(),!0);if(m==="fleet"&&st[d])b=c(d);else if(m==="home"&&d===n.home&&decor[d])b=decor[d][2];else if(m==="mods"&&n.levels[d]<jt[d].cap)b=a(d);else return!1;return b===0&&n.ready>Date.now()||n.coins<b?!1:(n.coins-=b,b===0&&(n.ready=0),m==="fleet"&&(n.stock[d]++,n.selected=d),m==="home"&&n.home++,m==="mods"&&n.levels[d]++,o(),!0)}function h(m){let d=Dl(m);return!d||st[n.selected].rank<d.rank?0:Math.round(d.coins*(1+jt[2].step/100*n.levels[2]))}function u(){n.stock[n.selected]&&(n.stock[n.selected]--,c(0)===0&&(n.ready=Date.now()+At.wait*1e3),o())}function f(m){n.coins=Math.round(Math.max(0,Math.min(1e9,n.coins+m))),o()}function p(m){n.total++,f(m)}function g(m=!1){try{let d=i.getItem(s);if(m&&!d)return!1;i.setItem(s,JSON.stringify(n));try{i.setItem(e,m?d:JSON.stringify(t()))}catch(b){throw d?i.setItem(s,d):i.removeItem(s),b}return!0}catch{return!1}}function _(){try{return!!i.getItem(s)}catch{return!1}}return{restart:g,canUndo:_,data:n,cost:a,price:c,order:l,reward:h,spend:u,pay:p,credit:f}}function tu(i,e,t){let n=new js,s=new ke,r=[],o=[],a=[],c=new Map(e.filter(u=>u.parts).map(u=>[u.root,u]));function l(u,f){if(u!==t){f=c.get(u)||f,u.isMesh&&r.push({obj:u,owner:f});for(let p of u.children)l(p,f)}}l(i);let h=new Map(r.map(({obj:u,owner:f})=>[u,f]));return u=>{u.updateMatrixWorld(),i.updateMatrixWorld(),n.setFromCamera(s,u),o.length=a.length=0;for(let{obj:f}of r){let p=f;for(;p&&p.visible;)p=p.parent;p||o.push(f)}return n.intersectObjects(o,!1,a),a.length?h.get(a[0].object):null}}function nu(i,e,t){let n=p=>Math.max(...p.scale.toArray())>3,s=[],o=new Gs(new $s(1,0),new Sn({color:16771012,transparent:!0,opacity:.27,depthWrite:!1}),38);o.frustumCulled=!1,i.add(o);let a=new Bn(16760391,0,17),c=new pt(new wi(1,24,16),new Sn({color:16771996,transparent:!0,depthWrite:!1}));i.add(a,c),c.visible=!1,o.count=0;let l=new wt,h=9,u={count:0,kick:0,parts:s,limit:88};function f(p){let g=s.splice(p,1)[0];i.remove(g.o)}return u.burst=(p,g,_)=>{if(_&&(p.gone=!0,p.root.visible=!1,u.count++),h=0,u.kick=.26,t(),a.position.copy(g),c.position.copy(g),c.material.color.set(_?16767825:16730230),!!_){for(let m of p.parts.slice(0,54)){s.length>=88&&f(0);let d=m.clone();d.position.add(p.root.position),n(d)&&d.scale.clampScalar(.06,3),i.add(d),s.push({o:d,base:d.scale.clone(),v:Vt(Math.random()*9-4.5,2+Math.random()*5,Math.random()*9-4.5),life:2.4+Math.random()*1.1,spin:Math.random()*6-3})}return!0}},u.update=p=>{h+=p,u.kick=Math.max(0,u.kick-p),a.intensity=160*Math.max(0,1-h*6),c.visible=h<.34,c.scale.setScalar(.3+h*18),c.material.opacity=Math.max(0,.62-h*1.9),o.count=h<1.6?38:0;for(let g=0;g<o.count;g++){let _=g*2.39,m=(1+h*3)*(1+g%4*.25);l.position.set(Math.sin(_)*m,h*(.5+g%5)-.4,Math.cos(_)*m).add(a.position),l.scale.setScalar((.58+h*.9)*(1-h/1.6)),l.updateMatrix(),o.setMatrixAt(g,l.matrix)}o.count&&(o.instanceMatrix.needsUpdate=!0);for(let g=s.length-1;g>=0;g--){let _=s[g];if(_.life-=p,_.life<=0){f(g);continue}_.v.y-=13*p,_.o.position.addScaledVector(_.v,p),_.o.position.y<.24&&(_.o.position.y=.24,_.v.y=Math.abs(_.v.y)*.25,_.v.multiplyScalar(.82),_.spin*=.75),_.o.rotation.x+=p*_.spin,_.o.rotation.z+=p*_.spin*.7,_.o.scale.copy(_.base).multiplyScalar(Math.min(1,_.life*1.6))}},u.reset=()=>{for(;s.length;)f(0);u.count=0,u.kick=0,h=9,u.update(0);for(let p of e)p.parts&&(p.gone=!1,p.root.visible=!0)},u}var Re=i=>document.getElementById(i),qn=Re("view");Kl("district")();var ru;try{ru=localStorage}catch{}var ht,aa,Xn=matchMedia("(pointer:coarse)").matches;Xn&&(Re("intro").textContent="\u041D\u0430\u0436\u043C\u0438 \xAB\u041F\u0443\u043B\u044C\u0442\xBB \u0438 \u043B\u0435\u0442\u0438 \u0432\u043F\u0435\u0440\u0451\u0434 \u0447\u0435\u0440\u0435\u0437 \u043E\u043A\u043D\u043E. \u0412\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u0432\u0432\u0435\u0440\u0445 \u0434\u043B\u044F \u0441\u0430\u043B\u044C\u0442\u043E. \u21B6 \u0438 \u21B7 \u2014 \u043A\u0440\u0435\u043D.",document.querySelector(".fine").textContent="\u0422\u043E\u0440\u043C\u043E\u0437\u0438 \u0437\u0430\u0440\u0430\u043D\u0435\u0435! \u0412 \xAB\u0420\u0430\u0437\u0440\u0443\u0448\u0435\u043D\u0438\u044F\u0445\xBB \u0441\u0438\u043B\u044C\u043D\u044B\u0439 \u0443\u0434\u0430\u0440 \u043E \u0441\u0442\u0435\u043D\u0443 \u0438\u043B\u0438 \u0437\u0435\u043C\u043B\u044E \u0441\u0442\u043E\u0438\u0442 \u0434\u0440\u043E\u043D\u0430.");var ou,zl,au,lu,cu,on=0,la="";function hu(){let i=ht.data.selected,e=st[i];he.speed=oa(zl,i,aa[0]),he.stop=au*.4+aa[1]*jt[1].step,he.scale=e.scale,lu(ht.data.home),an.traverse(t=>t.geometry?.dispose()),an.clear(),an.scale.setScalar(e.scale),uu=ia(an,e.color,e.skin,aa)}Re("resume").onclick=()=>Re("shop").close();Re("shop").onclose=()=>Wl(Ct);var Vi;try{Vi=new jo({canvas:qn,antialias:!0})}catch(i){throw Re("intro").textContent="\u0414\u043B\u044F \u043F\u043E\u043B\u0451\u0442\u0430 \u043D\u0443\u0436\u0435\u043D WebGL 2. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0430\u043F\u043F\u0430\u0440\u0430\u0442\u043D\u043E\u0435 \u0443\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u0435 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430.",document.querySelector(".modes").hidden=!0,i}Vi.setPixelRatio(Math.min(Xn?1:1.5,devicePixelRatio));Vi.shadowMap.enabled=!0;Vi.shadowMap.type=er;var It=new Rt(64,1,.05,410);onresize=()=>{Vi.setSize(innerWidth,innerHeight),It.aspect=innerWidth/innerHeight,It.updateProjectionMatrix()};onresize();var Nt,Gn,cr,an,kl,uu,fi,he,Vl,ln={},cn=!1,ui=!1,Ct=!1,ca=!1,Wn=0,iu=0,du="",di=0,xn;function Gg(){if(!xn)return;let i=xn.sampleRate*.52|0,e=xn.createBuffer(1,i,xn.sampleRate),t=e.getChannelData(0);for(let o=0;o<i;o++)t[o]=(Math.random()*2-1)*(1-o/i)**3;let n=xn.createBufferSource(),s=xn.createBiquadFilter(),r=xn.createGain();s.frequency.value=1850,s.frequency.exponentialRampToValueAtTime(110,xn.currentTime+.43),r.gain.value=.45,n.buffer=e,n.connect(s).connect(r).connect(xn.destination),n.start()}function Wg(i){let e=i.sprites.filter(r=>r.world&&r.visible!==!1).map(r=>({id:r.id,name:r.name,x:r.x/12,y:r.y/12,z:r.modelDepth/12,w:r.world.scale[0],h:r.world.scale[1],d:r.world.scale[2],role:r.world.role,color:r.world.color,solid:r.world.body==="fixed"})),t=e.find(r=>r.id===At.vehicle);if(!t)throw Error("\u0422\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442 \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C \u0432\u0438\u0434\u0438\u043C\u044B\u043C \u043E\u0431\u044A\u0435\u043A\u0442\u043E\u043C 3D.");let n=e.find(r=>r.id===At.seat)||{...t,z:t.z+3};au=At.brake,Nt=new Ei,Nt.background=new Oe("#94d7f3"),Nt.fog=new ls("#c3e3ed",.0087);let s=new Ii("#fff0d6",2.24);if(s.position.set(-49,75,42),s.castShadow=!0,Object.assign(s.shadow.camera,{left:-102,right:102,top:102,bottom:-102,far:240}),s.shadow.camera.updateProjectionMatrix(),s.shadow.mapSize.setScalar(Xn?1024:2048),s.shadow.normalBias=.035,s.shadow.bias=-2e-4,Nt.add(s,new Ci("#f0fbff","#b3adbb",1.68)),Gn=[],ci.has("streets"))Yh(Nt,Gn);else{let r=new pt(new Fn(500,500),new On({color:"#738974"}));r.rotation.x=-Math.PI/2,Nt.add(r)}ci.has("room")&&Zh(Nt,Gn),cr=St(Nt),an=St(Nt),lu=ci.has("room")?Jh(Nt):()=>{},kl=Il(cr,n.color,!0),Vl=[];for(let[r,o]of e.entries()){if(o.prefab=Ll.get(o.id)||"box",o===n||o===t||o.prefab==="skip")continue;let a=St(Nt,o.x,o.y,o.z);if(o.root=a,o.role==="resident"){if(!ci.has("people"))continue;Vl.push({root:a,x:o.x,z:o.z,anim:Il(a,o.color,!1)});continue}if(qh(a,o,r),o.solid){o.parts=a.children.slice();for(let c=o.parts.length-1;c>=0;c--){let l=o.parts[c];if(!(l.scale.y<3||l.scale.x<5)){o.parts.splice(c,1);for(let h=0;h<8;h++){let u=l.clone();u.scale.multiplyScalar(.5),u.position.add(Vt(u.scale.x*(h&1?.5:-.5),u.scale.y*(h&2?.5:-.5),u.scale.z*(h&4?.5:-.5))),o.parts.push(u)}}}}if(zi(a),o.solid&&Gn.push(o),o.prefab==="house"){let c=r%3===0?[0,2.2,0,3.6,4.4,3.6]:r%3===1?[-o.w*.31,.42,0,3.6,.84,8.5]:[0,1.1,0,o.w,2.2,o.d],[l,h,u,f,p,g]=c,_=o.x+l,m=o.y+o.h/2+h,d=o.z+u;Gn.push({owner:o,get gone(){return o.gone},x:_,y:m,z:d,w:f,h:p,d:g,root:{position:Vt(_,m,d)}})}}he=Gh({...n},{...t},Gn,At.speed,At),zl=he.speed,hu(),cu=jh(Vi,ht,zl,(r,o)=>{mt.variables.set("\u041F\u043E\u043A\u0443\u043F\u043A\u0430",o+1),mt.variables.set("\u0420\u0430\u0437\u0434\u0435\u043B",r),mt.trigger("purchase3",void 0,o+1)}),ou=tu(Nt,Gn,an),fi=nu(Nt,Gn,Gg),ui=!1,di=0}function ki(i){du=i,di=Wn+1.6}function Gl(){cn&&(cn=!1,ln={},mt?.keys.clear(),document.exitPointerLock?.(),Re("panel").hidden=!1,Re("hud").hidden=!0,Re("panel").classList.add("paused"),Re("eyebrow").textContent="\u041F\u0410\u0423\u0417\u0410",Re("intro").textContent=(Ct?"\u0420\u0430\u0437\u0440\u0443\u0448\u0435\u043D\u0438\u044F":"\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043F\u043E\u043B\u0451\u0442")+" \xB7 \u0421\u043C\u0435\u043D\u0430 \u0440\u0435\u0436\u0438\u043C\u0430 \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442 \u0433\u043E\u0440\u043E\u0434.",Re("free").textContent=Ct?"\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043F\u043E\u043B\u0451\u0442":"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C",Re("break").textContent=Ct?"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C":"\u0420\u0430\u0437\u0440\u0443\u0448\u0435\u043D\u0438\u044F",Re("free").classList.toggle("primary",!Ct),Re("break").classList.toggle("primary",Ct))}function Wl(i){if(!he)return;ui&&i!==Ct&&(fi.reset(),he.reset(),on=0,he.first=!1,di=0);let e=!ui;if(Ct=i,cn=ui=!0,Re("hud").hidden=!1,Re("panel").hidden=!0,window.AudioContext&&(xn??=new AudioContext,xn.resume()),e){for(let t of mt.actors)mt.watchConditions(t);mt.trigger("start")}Xn||qn.requestPointerLock?.()?.catch(()=>{})}Re("free").onclick=()=>Wl(!1);Re("break").onclick=()=>Wl(!0);qn.onclick=()=>{cn&&!Xn&&!document.pointerLockElement&&qn.requestPointerLock?.()?.catch(()=>{})};onblur=Gl;document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&cn&&Gl()});onmousemove=i=>{cn&&(document.pointerLockElement||i.buttons&1)&&he.turn(i.movementX*.004,-i.movementY*.004)};var bs=null;qn.onpointerdown=i=>{i.pointerType==="touch"&&(qn.setPointerCapture(i.pointerId),bs=i)};qn.onpointermove=i=>{cn&&bs?.pointerId===i.pointerId&&(he.turn((i.clientX-bs.clientX)*.009,-(i.clientY-bs.clientY)*.009),bs=i)};qn.onpointerup=qn.onpointercancel=()=>bs=null;for(let i of document.querySelectorAll("[data-k]"))i.onpointerdown=e=>{e.preventDefault(),i.setPointerCapture(e.pointerId),onkeydown({code:i.dataset.k,preventDefault(){}})},i.onpointerup=i.onpointercancel=i.onlostpointercapture=()=>onkeyup({code:i.dataset.k});onkeyup=i=>{ln[i.code]=!1,mt?.keys.delete(i.code==="Space"?" ":i.code)};onkeydown=i=>{if(!cn||i.repeat||Ts)return;let e=i.code;if(ln[e]=!0,e==="Space"&&i.preventDefault(),e==="Escape"||e==="KeyP"){Gl();return}if(on)return;let t=e==="Space"?" ":e;mt.keys.add(t),mt.trigger("key",t)};var mt,Ts,fu=!0,Ul="",Hl;function Xg(i,e,t,n){if(fu){Kh(i,e,t);return}if(i==="skyColor"){Nt.background=new Oe(e.color);return}if(i==="mist"){Nt.fog=new ls(e.color,e.n);return}if(i==="viewMode"){he.first=e.mode==="first";return}if(i==="playerSpeed"){he.speed=e.n;return}let s=Ts;switch(i){case"update3":he.reset(),he.first=!1,di=0,hu();return;case"credit3":ht.credit(e.delta);return;case"prompt3":ki(e.text);return;case"scored3":return Ct?n():void 0;case"enough3":return s?.eligible?n():void 0;case"spend3":s&&!s.spent&&(ht.spend(),s.spent=!0);return;case"pay3":s&&!s.paid&&(s.paid=ht.reward(s.hit.name),ht.pay(s.paid));return;case"break3":s?.hit.parts&&(s.breakApart=!0);return;case"flash3":s&&(s.flash=!0);return;case"home3":s?s.delay=e.sec:he.reset();return;case"inspect3":At.inspect=e.enabled==="yes";return}if(!(!cn||on||Ts)){if(Ct&&he.fly&&Math.hypot(he.v.x,he.v.y,he.v.z)>2&&["switch3","restore3","shop3"].includes(i))return ki("\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0437\u0430\u0442\u043E\u0440\u043C\u043E\u0437\u0438 \u0434\u043E 2 \u043C/\u0441");if(i==="shop3"||i==="switch3"&&Ct&&!ht.data.stock[ht.data.selected]){cn=!1,ln={},mt?.keys.clear(),document.exitPointerLock?.(),cu();return}i==="restore3"&&(Wn=0,fi.reset(),he.reset(),on=0,he.first=!1,ln={},mt?.keys.clear(),ki("\u0421\u0446\u0435\u043D\u0430 \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0430")),i==="wobble3"&&(ca=!ca,ki("\u041A\u0430\u0447\u0430\u043D\u0438\u0435 "+(ca?"\u0432\u043A\u043B\u044E\u0447\u0435\u043D\u043E":"\u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u043E"))),i==="lens3"&&he.key("KeyV"),i==="switch3"&&(he.key("KeyE"),di=0)}}async function qg(i){let e=Ts={hit:i,paid:0,eligible:!!i.parts&&Ss(i.name)>0&&Ss(i.name)<=st[ht.data.selected].rank};try{mt.variables.set("\u041E\u0431\u044A\u0435\u043A\u0442 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u0430",i.name),mt.variables.set("\u041D\u0430\u0433\u0440\u0430\u0434\u0430",ht.reward(i.name)),await Promise.all(mt.trigger("impact3",void 0,i.name)),(e.flash||e.breakApart)&&fi.burst(i,Vt(he.drone.x,he.drone.y,he.drone.z),!!e.breakApart),e.delay&&(on=e.delay,ln={},mt?.keys.clear(),he.first=!1,la=(e.paid?"+"+e.paid+" \u043C\u043E\u043D\u0435\u0442":i.accident?i.name+" \xB7 \u0430\u0432\u0430\u0440\u0438\u044F \xB7 0 \u043C\u043E\u043D\u0435\u0442":"\u041D\u0443\u0436\u0435\u043D \u043A\u043B\u0430\u0441\u0441 "+Ss(i.name)+" \xB7 0 \u043C\u043E\u043D\u0435\u0442")+(e.spent?" \xB7 \u22121 "+st[ht.data.selected].name:""),ht.price(0)===0&&(la+=" \xB7 \u0411\u0430\u043D\u043A\u0440\u043E\u0442\u0441\u0442\u0432\u043E"),ki(la))}finally{Ts=null}}var pu=new Xt,mu=Vt(0,0,1),Nl=new Ti,su=new sn;function Yg(){let i=ui&&!he.fly&&!he.first&&It.aspect<1.3?87:64;It.fov!==i&&(It.fov=i,It.updateProjectionMatrix());let e=he.fly?he.drone:he.pilot,t=he.fly?Vt(0,0,-1).applyQuaternion(he.pose):Vt(Math.sin(he.yaw)*Math.cos(he.pitch),Math.sin(he.pitch),-Math.cos(he.yaw)*Math.cos(he.pitch)),n=Vt(e.x,e.y+(he.fly?0:.69),e.z);if(he.fly&&It.quaternion.copy(he.pose).multiply(pu.setFromAxisAngle(mu,he.bank*.55)),!ui){It.position.set(he.drone.x+1.86,he.drone.y+1.16,he.drone.z+2.81),It.lookAt(he.drone.x-1.08,he.drone.y+.31,he.drone.z+.47);return}if(!he.fly&&!he.first&&ci.has("room")){It.position.set(.65,11.86,24.61),It.lookAt(.12,10.28,18.55);return}let s=n.clone();if(!he.first){s.addScaledVector(t,he.fly?he.drone.z>10?-2.95:-5.25:-4.3),he.fly?s.addScaledVector(Vt(0,1,0).applyQuaternion(It.quaternion),he.drone.z>10?.93:1.36):s.y+=1.04,s.y<.12&&s.lerp(n,(.12-s.y)/(n.y-s.y));let r=s.clone().sub(n),o=r.length();Nl.set(n,r.normalize());for(let a of Gn)if(!a.gone){su.setFromCenterAndSize(a.root.position,Vt(a.w+.26,a.h+.26,a.d+.26));let c=Nl.intersectBox(su,Vt());c&&(o=Math.min(o,Math.max(.06,n.distanceTo(c)-.14)))}s.copy(Nl.at(o,Vt()))}ca&&fi.kick&&(s.y+=Math.sin(Wn*75)*fi.kick*.36),It.position.copy(s),he.fly||It.lookAt(n.addScaledVector(t,he.first?1:4.7))}function Zg(i){if(cn){Wn+=i,on||he.turn((+!!ln.ArrowRight-+!!ln.ArrowLeft)*i*3.65,(+!!ln.ArrowUp-+!!ln.ArrowDown)*i*3.65);let o={};for(let[c,l]of Pl)ln[c===" "?"Space":c]&&(o[l]=!0);let a=Math.ceil(i*120)||1;if(on)on=Math.max(0,on-i),on||(he.reset(),ln={},mt?.keys.clear(),ki(la),di=Wn+3);else if(!Ts)for(let c=0;c<a;c++){let l=he.tick(i/a,o);if(l&&he.fly){qg(l);break}}fi.update(i)}let{pilot:e,drone:t,fly:n,yaw:s,v:r}=he;cr.position.set(e.x,e.y,e.z),an.position.set(t.x,t.y,t.z),cr.visible=!ui||n||!he.first,an.visible=!on&&(!Ct||ht.data.stock[ht.data.selected]>0)&&(!ui||!n||!he.first),n||(cr.rotation.y=0,kl(Math.hypot(r.x,r.z)>.1?Wn*9:0)),n&&kl(0),n&&!he.first&&It.position.distanceTo(an.position)<1.1*he.scale&&(an.visible=!1),n?an.quaternion.copy(he.pose).multiply(pu.setFromAxisAngle(mu,he.bank)):an.rotation.set(0,0,0),uu.forEach((o,a)=>o.rotation.y+=i*(a%2?1:-1)*(n?40:1.4));for(let[o,a]of Vl.entries()){let c=(Wn*.74+o)*1.1;a.root.position.z=a.z+Math.sin(c)*2.6,a.root.rotation.y=Math.cos(c)>0?Math.PI:0,a.anim(c*7)}if(Yg(),cn){Re("who").textContent=n?"\u0414\u0420\u041E\u041D":"\u041F\u0418\u041B\u041E\u0422",Re("mode").textContent=Ct?"\u0420\u0410\u0417\u0420\u0423\u0428\u0415\u041D\u0418\u042F  /  "+fi.count:"\u0421\u0412\u041E\u0411\u041E\u0414\u041D\u042B\u0419 \u041F\u041E\u041B\u0401\u0422";let o=ht.data.selected,a=st[o],c=ht.data.stock[o],l=n&&!on&&At.inspect?ou(It):null,h=l&&Ss(l.name)?l:null;mt.variables.set("\u041C\u043E\u043D\u0435\u0442\u044B",ht.data.coins),mt.variables.set("\u041A\u043B\u0430\u0441\u0441 \u043C\u043E\u0434\u0435\u043B\u0438",a.rank);let u=h?ht.reward(h.name):0,f=h?h.name.replace("\u041C\u0430\u043A\u0435\u0442 \xB7 ","")+" \xB7 "+(Ct?u?"\u2713 \u041C\u043E\u0436\u043D\u043E \xB7 +"+u+" \u25CF":"\xD7 \u041D\u0443\u0436\u0435\u043D \u043A\u043B\u0430\u0441\u0441 "+Ss(h.name)+" \xB7 0 \u25CF":"\u0422\u0440\u0435\u043D\u0438\u0440\u043E\u0432\u043A\u0430 \xB7 0 \u25CF"):"";Re("dot").style.color=!h||!Ct?"white":u?"#62ffc0":"#ff8484",Re("hint").dataset.state=!h||!Ct?"":u?"yes":"no",Re("purse").textContent="\u25CF "+ht.data.coins+" \xB7 "+a.name+(Ct?" \xD7"+c:"")+(Xn?" \xB7 \u041C\u0430\u0433\u0430\u0437\u0438\u043D":"");let p=ci.has("room")&&t.z>14&&t.z<25&&Math.abs(t.x)<5.5;Re("hint").textContent=di>Wn?du:n?f||(p?Xn?"\u2191 \u0412\u044B\u043B\u0435\u0442\u0438 \u0432 \u043E\u043A\u043D\u043E":"W \xB7 \u0412\u044B\u043B\u0435\u0442\u0438 \u0432 \u043E\u043A\u043D\u043E":""):Ct&&!c?(Xn?"\u041C\u0430\u0433\u0430\u0437\u0438\u043D":"E \xB7 \u0412 \u043C\u0430\u0433\u0430\u0437\u0438\u043D")+" \u2014 \u0432\u044B\u0431\u0435\u0440\u0438 \u0434\u0440\u043E\u043D":Xn?"\u041D\u0430\u0436\u043C\u0438 \xAB\u041F\u0443\u043B\u044C\u0442\xBB":"E \xB7 \u0412\u0437\u044F\u0442\u044C \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0434\u0440\u043E\u043D\u043E\u043C",Re("hud").classList.contains("guideOff")&&!f&&di<=Wn&&(Re("hint").textContent=""),Re("readout").textContent=n?t.y.toFixed(1)+" \u043C  \xB7  "+Math.hypot(r.x,r.y,r.z).toFixed(1)+" \u043C/\u0441":""}Vi.render(Nt,It)}var Fl=0,Ol=0;function gu(i){he&&(Zg(Math.min(.062,(i-iu)/1e3)),iu=i,Fl++,i-Ol>700&&(Re("perf").textContent=Math.round(1e3*Fl/(i-Ol))+" FPS",Ol=i,Fl=0),requestAnimationFrame(gu))}async function Bl(i,e){try{let t=validated(i);if(!usesVehicle3(t))throw Error("\u0414\u043B\u044F \u044D\u0442\u043E\u0439 \u0441\u0446\u0435\u043D\u044B \u043D\u0443\u0436\u0435\u043D \u0431\u043B\u043E\u043A \xAB\u043F\u0440\u0438 \u0441\u0431\u043E\u0440\u043A\u0435 3D-\u0441\u0446\u0435\u043D\u044B\xBB.");if(Hl=e||"orbiz.arcade."+t.id,mt=new Runtime(()=>{},()=>{},{worldCommand:Xg,error:n=>{Ul=n,ki(n)}}),mt.reset(t),mt.active=!0,await Promise.all(mt.trigger("sceneReady3")),Ul)throw Error(Ul);Qh(),fu=!1,ht=eu(ru,Hl),aa=ht.data.levels,document.title=t.title+" \xB7 Orbiz",document.querySelector("h1").textContent=t.title,Re("panel").classList.remove("paused"),Re("eyebrow").textContent="\u0421\u0418\u041C\u0423\u041B\u042F\u0422\u041E\u0420 \u0414\u0420\u041E\u041D\u0410",Re("intro").textContent="\u0412\u044B\u0431\u0435\u0440\u0438 \u0440\u0435\u0436\u0438\u043C \u043F\u043E\u043B\u0451\u0442\u0430.",Re("free").textContent="\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043F\u043E\u043B\u0451\u0442",Re("break").textContent="\u0420\u0430\u0437\u0440\u0443\u0448\u0435\u043D\u0438\u044F",Re("free").classList.add("primary"),Re("break").classList.remove("primary"),parent!==window&&(document.querySelector("nav").style.display="none"),Re("resetDialog").querySelector("h2").textContent=t.title,Re("resetDialog").querySelector("p").textContent="\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u043D\u0430\u0447\u0430\u043B\u044C\u043D\u044B\u0435 \u043C\u043E\u043D\u0435\u0442\u044B, \u043C\u043E\u0434\u0435\u043B\u0438 \u0438 \u0438\u043D\u0442\u0435\u0440\u044C\u0435\u0440 \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435? \u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0435\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435 \u043C\u043E\u0436\u043D\u043E \u0432\u0435\u0440\u043D\u0443\u0442\u044C \u0437\u0434\u0435\u0441\u044C.",Wg(t),document.querySelectorAll(".modes button:not(#guideOpen)").forEach(n=>n.disabled=!1),requestAnimationFrame(gu)}catch(t){Re("intro").textContent=t.message,console.error(t)}}document.querySelectorAll(".modes button:not(#guideOpen)").forEach(i=>i.disabled=!0);location.hash==="#preview"&&sessionStorage.getItem("orbiz.preview")?Bl(JSON.parse(sessionStorage.getItem("orbiz.preview"))):window.orbizSource?Bl(window.orbizSource.project,window.orbizSource.slot):parent!==window&&(document.querySelector("nav").style.display="none",window.addEventListener("message",function i(e){e.source!==parent||e.origin!==location.origin||!e.data?.orbiz||(window.removeEventListener("message",i),Bl(e.data.orbiz))}),parent.postMessage("orbiz-ready",location.origin==="null"?"*":location.origin));Re("file").onchange=async i=>{try{let e=JSON.parse(await i.target.files[0].text());if(!usesVehicle3(validated(e)))throw Error();sessionStorage.setItem("orbiz.preview",JSON.stringify(e)),location.hash="preview",location.reload()}catch{Re("intro").textContent="\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043F\u0440\u043E\u0435\u043A\u0442"}};Re("progress").onclick=()=>{Re("restore").hidden=!ht.canUndo(),Re("resetDialog").showModal()};Re("cancelReset").onclick=()=>Re("resetDialog").close();for(let i of["restart","restore"])Re(i).onclick=()=>{ht.restart(i==="restore")?location.reload():Re("resetDialog").querySelector("p").textContent="\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0434\u043E\u0441\u0442\u0443\u043F \u043A \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0443 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430."};window.addEventListener("storage",i=>{i.key===Hl&&location.reload()});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

})();