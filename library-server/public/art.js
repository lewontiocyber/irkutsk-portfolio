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
    ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(landscapes.get(id),0,0,w,h);ctx.restore();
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
    ctx.save();ctx.translate(x,y);ctx.scale(facing<0?-1:1,1);ctx.imageSmoothingEnabled=false;
    ctx.drawImage(frames.get(key),-height*14/36,-height,height*28/36,height);ctx.restore();
  }
  window.PixelArt={backgrounds,characters,props,drawBackground,drawSprite};
})();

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
    ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(painting,0,0,w,h);ctx.restore();
  };
})();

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
    ctx.save();ctx.translate(x,y);ctx.scale(facing<0?-1:1,1);ctx.imageSmoothingEnabled=false;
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
    ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(cache.get(id),0,0,w,h);ctx.restore();
  };
})();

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
  c.save();c.translate(x,y);c.scale(facing<0?-1:1,1);c.imageSmoothingEnabled=false;c.drawImage(cache.get(key),-height/2,-height,height,height);c.restore();
 };
})();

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
