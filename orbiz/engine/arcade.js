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
 if(!data||data.version!==1||!Array.isArray(data.sprites)||data.sprites.length>(data.mode==='3d'&&data.space?300:100))throw Error('Неверный формат проекта');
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
 if(!Object.hasOwn(backgrounds,stage.background)||!Array.isArray(stage.sprites)||stage.sprites.length>(data.mode==='3d'&&data.space?300:100))throw Error('Неверная сцена');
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


;(()=>{var Pc=0,il=1,Lc=2;var ar=1,Dc=2,Cn=3,zn=0,Ht=1,Rn=2,Xn=0,wi=1,sl=2,rl=3,ol=4,Uc=5,li=100,Nc=101,Fc=102,Oc=103,Bc=104,zc=200,kc=201,Vc=202,Hc=203,Vr=204,Hr=205,Gc=206,Wc=207,Xc=208,qc=209,Yc=210,Zc=211,Jc=212,$c=213,Kc=214,fo=0,po=1,mo=2,Ei=3,go=4,_o=5,xo=6,yo=7,al=0,Qc=1,jc=2,qn=0,eh=1,th=2,nh=3,ih=4,sh=5,rh=6,oh=7;var ll=300,Ui=301,Ni=302,vo=303,Mo=304,lr=306,Gr=1e3,ai=1001,Wr=1002,Zt=1003,ah=1004;var cr=1005;var yn=1006,So=1007;var fi=1008;var Sn=1009,cl=1010,hl=1011,_s=1012,bo=1013,pi=1014,bn=1015,xs=1016,To=1017,wo=1018,ys=1020,ul=35902,dl=35899,fl=1021,pl=1022,un=1023,as=1026,vs=1027,Eo=1028,Ao=1029,ml=1030,Co=1031;var Ro=1033,hr=33776,ur=33777,dr=33778,fr=33779,Io=35840,Po=35841,Lo=35842,Do=35843,Uo=36196,No=37492,Fo=37496,Oo=37808,Bo=37809,zo=37810,ko=37811,Vo=37812,Ho=37813,Go=37814,Wo=37815,Xo=37816,qo=37817,Yo=37818,Zo=37819,Jo=37820,$o=37821,Ko=36492,Qo=36494,jo=36495,ea=36283,ta=36284,na=36285,ia=36286;var Hs=2300,Xr=2301,kr=2302,Za=2400,Ja=2401,$a=2402;var lh=3200,ch=3201;var gl=0,hh=1,Yn="",kt="srgb",Ai="srgb-linear",Gs="linear",tt="srgb";var Ti=7680;var Ka=519,uh=512,dh=513,fh=514,_l=515,ph=516,mh=517,gh=518,_h=519,Qa=35044;var xl="300 es",xn=2e3,Ws=2001;var kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ba=Math.PI/180,qr=180/Math.PI;function pr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nt[i&255]+Nt[i>>8&255]+Nt[i>>16&255]+Nt[i>>24&255]+"-"+Nt[e&255]+Nt[e>>8&255]+"-"+Nt[e>>16&15|64]+Nt[e>>24&255]+"-"+Nt[t&63|128]+Nt[t>>8&255]+"-"+Nt[t>>16&255]+Nt[t>>24&255]+Nt[n&255]+Nt[n>>8&255]+Nt[n>>16&255]+Nt[n>>24&255]).toLowerCase()}function Xe(i,e,t){return Math.max(e,Math.min(t,i))}function Du(i,e){return(i%e+e)%e}function Ta(i,e,t){return(1-t)*i+t*e}function Us(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function qt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var He=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(u!==_||c!==f||l!==p||h!==g){let m=1-a,d=c*f+l*p+h*g+u*_,b=d>=0?1:-1,T=1-d*d;if(T>Number.EPSILON){let A=Math.sqrt(T),E=Math.atan2(A,d*b);m=Math.sin(m*E)/A,a=Math.sin(a*E)/A}let y=a*b;if(c=c*m+f*y,l=l*m+p*y,h=h*m+g*y,u=u*m+_*y,m===1-a){let A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*p-l*f,e[t+1]=c*g+h*f+l*u-a*p,e[t+2]=l*g+h*p+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"YZX":this._x=f*h*u+l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u-f*p*g;break;case"XZY":this._x=f*h*u-l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ac.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ac.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wa.copy(this).projectOnVector(e),this.sub(wa)}reflect(e){return this.sub(wa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wa=new D,ac=new Jt,Fe=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],_=s[0],m=s[3],d=s[6],b=s[1],T=s[4],y=s[7],A=s[2],E=s[5],R=s[8];return r[0]=o*_+a*b+c*A,r[3]=o*m+a*T+c*E,r[6]=o*d+a*y+c*R,r[1]=l*_+h*b+u*A,r[4]=l*m+h*T+u*E,r[7]=l*d+h*y+u*R,r[2]=f*_+p*b+g*A,r[5]=f*m+p*T+g*E,r[8]=f*d+p*y+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,p=l*r-o*c,g=t*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*l-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=f*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=p*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ea.makeScale(e,t)),this}rotate(e){return this.premultiply(Ea.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ea.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ea=new Fe;function yl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Xs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xh(){let i=Xs("canvas");return i.style.display="block",i}var lc={};function ls(i){i in lc||(lc[i]=!0,console.warn(i))}function yh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var cc=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hc=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Uu(){let i={enabled:!0,workingColorSpace:Ai,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===tt&&(s.r=Bn(s.r),s.g=Bn(s.g),s.b=Bn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===tt&&(s.r=os(s.r),s.g=os(s.g),s.b=os(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yn?Gs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ls("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ls("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ai]:{primaries:e,whitePoint:n,transfer:Gs,toXYZ:cc,fromXYZ:hc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:n,transfer:tt,toXYZ:cc,fromXYZ:hc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),i}var Ye=Uu();function Bn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function os(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Yi,Yr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Yi===void 0&&(Yi=Xs("canvas")),Yi.width=e.width,Yi.height=e.height;let s=Yi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Yi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Xs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bn(t[n]/255)*255):t[n]=Bn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Nu=0,cs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=pr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Aa(s[o].image)):r.push(Aa(s[o]))}else r=Aa(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Aa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fu=0,Ca=new D,Vt=class i extends kn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ai,s=ai,r=yn,o=fi,a=un,c=Sn,l=i.DEFAULT_ANISOTROPY,h=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=pr(),this.name="",this.source=new cs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ca).x}get height(){return this.source.getSize(Ca).y}get depth(){return this.source.getSize(Ca).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ll)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gr:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case Wr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gr:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case Wr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=ll;Vt.DEFAULT_ANISOTROPY=1;var et=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],g=c[9],_=c[2],m=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(l+1)/2,y=(p+1)/2,A=(d+1)/2,E=(h+f)/4,R=(u+_)/4,P=(g+m)/4;return T>y&&T>A?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=E/n,r=R/n):y>A?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=P/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=R/r,s=P/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-_)/b,this.z=(f-h)/b,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zr=class extends kn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new et(0,0,e,t),this.scissorTest=!1,this.viewport=new et(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Vt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new cs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends Zr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},qs=class extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jr=class extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,mn):mn.fromBufferAttribute(r,o),mn.applyMatrix4(e.matrixWorld),this.expandByPoint(mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mr.copy(n.boundingBox)),Mr.applyMatrix4(e.matrixWorld),this.union(Mr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mn),mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ns),Sr.subVectors(this.max,Ns),Zi.subVectors(e.a,Ns),Ji.subVectors(e.b,Ns),$i.subVectors(e.c,Ns),ei.subVectors(Ji,Zi),ti.subVectors($i,Ji),vi.subVectors(Zi,$i);let t=[0,-ei.z,ei.y,0,-ti.z,ti.y,0,-vi.z,vi.y,ei.z,0,-ei.x,ti.z,0,-ti.x,vi.z,0,-vi.x,-ei.y,ei.x,0,-ti.y,ti.x,0,-vi.y,vi.x,0];return!Ra(t,Zi,Ji,$i,Sr)||(t=[1,0,0,0,1,0,0,0,1],!Ra(t,Zi,Ji,$i,Sr))?!1:(br.crossVectors(ei,ti),t=[br.x,br.y,br.z],Ra(t,Zi,Ji,$i,Sr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Dn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Dn=[new D,new D,new D,new D,new D,new D,new D,new D],mn=new D,Mr=new cn,Zi=new D,Ji=new D,$i=new D,ei=new D,ti=new D,vi=new D,Ns=new D,Sr=new D,br=new D,Mi=new D;function Ra(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Mi.fromArray(i,r);let a=s.x*Math.abs(Mi.x)+s.y*Math.abs(Mi.y)+s.z*Math.abs(Mi.z),c=e.dot(Mi),l=t.dot(Mi),h=n.dot(Mi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Ou=new cn,Fs=new D,Ia=new D,ci=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ou.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fs.subVectors(e,this.center);let t=Fs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Fs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ia.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fs.copy(e.center).add(Ia)),this.expandByPoint(Fs.copy(e.center).sub(Ia))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Un=new D,Pa=new D,Tr=new D,ni=new D,La=new D,wr=new D,Da=new D,Ci=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Un)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Un.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Un.copy(this.origin).addScaledVector(this.direction,t),Un.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Pa.copy(e).add(t).multiplyScalar(.5),Tr.copy(t).sub(e).normalize(),ni.copy(this.origin).sub(Pa);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Tr),a=ni.dot(this.direction),c=-ni.dot(Tr),l=ni.lengthSq(),h=Math.abs(1-o*o),u,f,p,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,p=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Pa).addScaledVector(Tr,f),p}intersectSphere(e,t){Un.subVectors(e.center,this.origin);let n=Un.dot(this.direction),s=Un.dot(Un)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Un)!==null}intersectTriangle(e,t,n,s,r){La.subVectors(t,e),wr.subVectors(n,e),Da.crossVectors(La,wr);let o=this.direction.dot(Da),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ni.subVectors(this.origin,e);let c=a*this.direction.dot(wr.crossVectors(ni,wr));if(c<0)return null;let l=a*this.direction.dot(La.cross(ni));if(l<0||c+l>o)return null;let h=-a*ni.dot(Da);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rt=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,f,p,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,p,g,_,m)}set(e,t,n,s,r,o,a,c,l,h,u,f,p,g,_,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ki.setFromMatrixColumn(e,0).length(),r=1/Ki.setFromMatrixColumn(e,1).length(),o=1/Ki.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,p=o*u,g=a*h,_=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+g*l,t[5]=f-_*l,t[9]=-a*c,t[2]=_-f*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,p=c*u,g=l*h,_=l*u;t[0]=f+_*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=_+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,p=c*u,g=l*h,_=l*u;t[0]=f-_*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=_-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,p=o*u,g=a*h,_=a*u;t[0]=c*h,t[4]=g*l-p,t[8]=f*l+_,t[1]=c*u,t[5]=_*l+f,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,p=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=_-f*u,t[8]=g*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=p*u+g,t[10]=f-_*u}else if(e.order==="XZY"){let f=o*c,p=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+_,t[5]=o*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bu,e,zu)}lookAt(e,t,n){let s=this.elements;return jt.subVectors(e,t),jt.lengthSq()===0&&(jt.z=1),jt.normalize(),ii.crossVectors(n,jt),ii.lengthSq()===0&&(Math.abs(n.z)===1?jt.x+=1e-4:jt.z+=1e-4,jt.normalize(),ii.crossVectors(n,jt)),ii.normalize(),Er.crossVectors(jt,ii),s[0]=ii.x,s[4]=Er.x,s[8]=jt.x,s[1]=ii.y,s[5]=Er.y,s[9]=jt.y,s[2]=ii.z,s[6]=Er.z,s[10]=jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],_=n[6],m=n[10],d=n[14],b=n[3],T=n[7],y=n[11],A=n[15],E=s[0],R=s[4],P=s[8],S=s[12],v=s[1],I=s[5],U=s[9],B=s[13],G=s[2],J=s[6],H=s[10],W=s[14],z=s[3],ie=s[7],ae=s[11],se=s[15];return r[0]=o*E+a*v+c*G+l*z,r[4]=o*R+a*I+c*J+l*ie,r[8]=o*P+a*U+c*H+l*ae,r[12]=o*S+a*B+c*W+l*se,r[1]=h*E+u*v+f*G+p*z,r[5]=h*R+u*I+f*J+p*ie,r[9]=h*P+u*U+f*H+p*ae,r[13]=h*S+u*B+f*W+p*se,r[2]=g*E+_*v+m*G+d*z,r[6]=g*R+_*I+m*J+d*ie,r[10]=g*P+_*U+m*H+d*ae,r[14]=g*S+_*B+m*W+d*se,r[3]=b*E+T*v+y*G+A*z,r[7]=b*R+T*I+y*J+A*ie,r[11]=b*P+T*U+y*H+A*ae,r[15]=b*S+T*B+y*W+A*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],p=e[14],g=e[3],_=e[7],m=e[11],d=e[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*p-n*c*p)+_*(+t*c*p-t*l*f+r*o*f-s*o*p+s*l*h-r*c*h)+m*(+t*l*u-t*a*p-r*o*u+n*o*p+r*a*h-n*l*h)+d*(-s*a*h-t*c*u+t*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],p=e[11],g=e[12],_=e[13],m=e[14],d=e[15],b=u*m*l-_*f*l+_*c*p-a*m*p-u*c*d+a*f*d,T=g*f*l-h*m*l-g*c*p+o*m*p+h*c*d-o*f*d,y=h*_*l-g*u*l+g*a*p-o*_*p-h*a*d+o*u*d,A=g*u*c-h*_*c-g*a*f+o*_*f+h*a*m-o*u*m,E=t*b+n*T+s*y+r*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return e[0]=b*R,e[1]=(_*f*r-u*m*r-_*s*p+n*m*p+u*s*d-n*f*d)*R,e[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*d+n*c*d)*R,e[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*p-n*c*p)*R,e[4]=T*R,e[5]=(h*m*r-g*f*r+g*s*p-t*m*p-h*s*d+t*f*d)*R,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*d-t*c*d)*R,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*p+t*c*p)*R,e[8]=y*R,e[9]=(g*u*r-h*_*r-g*n*p+t*_*p+h*n*d-t*u*d)*R,e[10]=(o*_*r-g*a*r+g*n*l-t*_*l-o*n*d+t*a*d)*R,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*p-t*a*p)*R,e[12]=A*R,e[13]=(h*_*s-g*u*s+g*n*f-t*_*f-h*n*m+t*u*m)*R,e[14]=(g*a*s-o*_*s-g*n*c+t*_*c+o*n*m-t*a*m)*R,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*f+t*a*f)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,p=r*h,g=r*u,_=o*h,m=o*u,d=a*u,b=c*l,T=c*h,y=c*u,A=n.x,E=n.y,R=n.z;return s[0]=(1-(_+d))*A,s[1]=(p+y)*A,s[2]=(g-T)*A,s[3]=0,s[4]=(p-y)*E,s[5]=(1-(f+d))*E,s[6]=(m+b)*E,s[7]=0,s[8]=(g+T)*R,s[9]=(m-b)*R,s[10]=(1-(f+_))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ki.set(s[0],s[1],s[2]).length(),o=Ki.set(s[4],s[5],s[6]).length(),a=Ki.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],gn.copy(this);let l=1/r,h=1/o,u=1/a;return gn.elements[0]*=l,gn.elements[1]*=l,gn.elements[2]*=l,gn.elements[4]*=h,gn.elements[5]*=h,gn.elements[6]*=h,gn.elements[8]*=u,gn.elements[9]*=u,gn.elements[10]*=u,t.setFromRotationMatrix(gn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=xn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s),g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===xn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Ws)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=xn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s),g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===xn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Ws)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ki=new D,gn=new rt,Bu=new D(0,0,0),zu=new D(1,1,1),ii=new D,Er=new D,jt=new D,uc=new rt,dc=new Jt,tn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return uc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dc.setFromEuler(this),this.setFromQuaternion(dc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};tn.DEFAULT_ORDER="XYZ";var hs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ku=0,fc=new D,Qi=new Jt,Nn=new rt,Ar=new D,Os=new D,Vu=new D,Hu=new Jt,pc=new D(1,0,0),mc=new D(0,1,0),gc=new D(0,0,1),_c={type:"added"},Gu={type:"removed"},ji={type:"childadded",child:null},Ua={type:"childremoved",child:null},At=class i extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new tn,n=new Jt,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rt},normalMatrix:{value:new Fe}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qi.setFromAxisAngle(e,t),this.quaternion.multiply(Qi),this}rotateOnWorldAxis(e,t){return Qi.setFromAxisAngle(e,t),this.quaternion.premultiply(Qi),this}rotateX(e){return this.rotateOnAxis(pc,e)}rotateY(e){return this.rotateOnAxis(mc,e)}rotateZ(e){return this.rotateOnAxis(gc,e)}translateOnAxis(e,t){return fc.copy(e).applyQuaternion(this.quaternion),this.position.add(fc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pc,e)}translateY(e){return this.translateOnAxis(mc,e)}translateZ(e){return this.translateOnAxis(gc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ar.copy(e):Ar.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(Os,Ar,this.up):Nn.lookAt(Ar,Os,this.up),this.quaternion.setFromRotationMatrix(Nn),s&&(Nn.extractRotation(s.matrixWorld),Qi.setFromRotationMatrix(Nn),this.quaternion.premultiply(Qi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_c),ji.child=e,this.dispatchEvent(ji),ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gu),Ua.child=e,this.dispatchEvent(Ua),Ua.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Nn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Nn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_c),ji.child=e,this.dispatchEvent(ji),ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,e,Vu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,Hu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};At.DEFAULT_UP=new D(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _n=new D,Fn=new D,Na=new D,On=new D,es=new D,ts=new D,xc=new D,Fa=new D,Oa=new D,Ba=new D,za=new et,ka=new et,Va=new et,oi=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),_n.subVectors(e,t),s.cross(_n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){_n.subVectors(s,t),Fn.subVectors(n,t),Na.subVectors(e,t);let o=_n.dot(_n),a=_n.dot(Fn),c=_n.dot(Na),l=Fn.dot(Fn),h=Fn.dot(Na),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,On)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,On.x),c.addScaledVector(o,On.y),c.addScaledVector(a,On.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return za.setScalar(0),ka.setScalar(0),Va.setScalar(0),za.fromBufferAttribute(e,t),ka.fromBufferAttribute(e,n),Va.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(za,r.x),o.addScaledVector(ka,r.y),o.addScaledVector(Va,r.z),o}static isFrontFacing(e,t,n,s){return _n.subVectors(n,t),Fn.subVectors(e,t),_n.cross(Fn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),_n.cross(Fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;es.subVectors(s,n),ts.subVectors(r,n),Fa.subVectors(e,n);let c=es.dot(Fa),l=ts.dot(Fa);if(c<=0&&l<=0)return t.copy(n);Oa.subVectors(e,s);let h=es.dot(Oa),u=ts.dot(Oa);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(es,o);Ba.subVectors(e,r);let p=es.dot(Ba),g=ts.dot(Ba);if(g>=0&&p<=g)return t.copy(r);let _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(ts,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return xc.subVectors(r,s),a=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(xc,a);let d=1/(m+_+f);return o=_*d,a=f*d,t.copy(n).addScaledVector(es,o).addScaledVector(ts,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},Cr={h:0,s:0,l:0};function Ha(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ye.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ye.workingColorSpace){if(e=Du(e,1),t=Xe(t,0,1),n=Xe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ha(o,r,e+1/3),this.g=Ha(o,r,e),this.b=Ha(o,r,e-1/3)}return Ye.colorSpaceToWorking(this,s),this}setStyle(e,t=kt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){let n=vh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bn(e.r),this.g=Bn(e.g),this.b=Bn(e.b),this}copyLinearToSRGB(e){return this.r=os(e.r),this.g=os(e.g),this.b=os(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return Ye.workingToColorSpace(Ft.copy(this),e),Math.round(Xe(Ft.r*255,0,255))*65536+Math.round(Xe(Ft.g*255,0,255))*256+Math.round(Xe(Ft.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.workingToColorSpace(Ft.copy(this),t);let n=Ft.r,s=Ft.g,r=Ft.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ye.workingColorSpace){return Ye.workingToColorSpace(Ft.copy(this),t),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=kt){Ye.workingToColorSpace(Ft.copy(this),e);let t=Ft.r,n=Ft.g,s=Ft.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(si),this.setHSL(si.h+e,si.s+t,si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(si),e.getHSL(Cr);let n=Ta(si.h,Cr.h,t),s=Ta(si.s,Cr.s,t),r=Ta(si.l,Cr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ft=new ze;ze.NAMES=vh;var Wu=0,hi=class extends kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=pr(),this.name="",this.type="Material",this.blending=wi,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vr,this.blendDst=Hr,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=Ei,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ka,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ti,this.stencilZFail=Ti,this.stencilZPass=Ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==wi&&(n.blending=this.blending),this.side!==zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Vr&&(n.blendSrc=this.blendSrc),this.blendDst!==Hr&&(n.blendDst=this.blendDst),this.blendEquation!==li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ei&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ka&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ti&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ti&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ti&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},hn=class extends hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var yt=new D,Rr=new He,Xu=0,Et=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Qa,this.updateRanges=[],this.gpuType=bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Rr.fromBufferAttribute(this,t),Rr.applyMatrix3(e),this.setXY(t,Rr.x,Rr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Us(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=qt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Us(t,this.array)),t}setX(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Us(t,this.array)),t}setY(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Us(t,this.array)),t}setZ(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Us(t,this.array)),t}setW(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array),s=qt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array),s=qt(s,this.array),r=qt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Qa&&(e.usage=this.usage),e}};var Ys=class extends Et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Zs=class extends Et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var pt=class extends Et{constructor(e,t,n){super(new Float32Array(e),t,n)}},qu=0,ln=new rt,Ga=new At,ns=new D,en=new cn,Bs=new cn,wt=new D,$t=class i extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yl(e)?Zs:Ys)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Fe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ln.makeRotationFromQuaternion(e),this.applyMatrix4(ln),this}rotateX(e){return ln.makeRotationX(e),this.applyMatrix4(ln),this}rotateY(e){return ln.makeRotationY(e),this.applyMatrix4(ln),this}rotateZ(e){return ln.makeRotationZ(e),this.applyMatrix4(ln),this}translate(e,t,n){return ln.makeTranslation(e,t,n),this.applyMatrix4(ln),this}scale(e,t,n){return ln.makeScale(e,t,n),this.applyMatrix4(ln),this}lookAt(e){return Ga.lookAt(e),Ga.updateMatrix(),this.applyMatrix4(Ga.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(wt.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(wt),wt.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(wt)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(en.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Bs.setFromBufferAttribute(a),this.morphTargetsRelative?(wt.addVectors(en.min,Bs.min),en.expandByPoint(wt),wt.addVectors(en.max,Bs.max),en.expandByPoint(wt)):(en.expandByPoint(Bs.min),en.expandByPoint(Bs.max))}en.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)wt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(wt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)wt.fromBufferAttribute(a,l),c&&(ns.fromBufferAttribute(e,l),wt.add(ns)),s=Math.max(s,n.distanceToSquared(wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Et(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new D,c[P]=new D;let l=new D,h=new D,u=new D,f=new He,p=new He,g=new He,_=new D,m=new D;function d(P,S,v){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,v),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,v),h.sub(l),u.sub(l),p.sub(f),g.sub(f);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(I),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(I),a[P].add(_),a[S].add(_),a[v].add(_),c[P].add(m),c[S].add(m),c[v].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let P=0,S=b.length;P<S;++P){let v=b[P],I=v.start,U=v.count;for(let B=I,G=I+U;B<G;B+=3)d(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let T=new D,y=new D,A=new D,E=new D;function R(P){A.fromBufferAttribute(s,P),E.copy(A);let S=a[P];T.copy(S),T.sub(A.multiplyScalar(A.dot(S))).normalize(),y.crossVectors(E,S);let I=y.dot(c[P])<0?-1:1;o.setXYZW(P,T.x,T.y,T.z,I)}for(let P=0,S=b.length;P<S;++P){let v=b[P],I=v.start,U=v.count;for(let B=I,G=I+U;B<G;B+=3)R(e.getX(B+0)),R(e.getX(B+1)),R(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,u=new D;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wt.fromBufferAttribute(e,t),wt.normalize(),e.setXYZ(t,wt.x,wt.y,wt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),p=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*h;for(let d=0;d<h;d++)f[g++]=l[p++]}return new Et(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],p=e(f,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yc=new rt,Si=new Ci,Ir=new ci,vc=new D,Pr=new D,Lr=new D,Dr=new D,Wa=new D,Ur=new D,Mc=new D,Nr=new D,ct=class extends At{constructor(e=new $t,t=new hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ur.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Wa.fromBufferAttribute(u,e),o?Ur.addScaledVector(Wa,h):Ur.addScaledVector(Wa.sub(t),h))}t.add(Ur)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere),Ir.applyMatrix4(r),Si.copy(e.ray).recast(e.near),!(Ir.containsPoint(Si.origin)===!1&&(Si.intersectSphere(Ir,vc)===null||Si.origin.distanceToSquared(vc)>(e.far-e.near)**2))&&(yc.copy(r).invert(),Si.copy(e.ray).applyMatrix4(yc),!(n.boundingBox!==null&&Si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Si)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],d=o[m.materialIndex],b=Math.max(m.start,p.start),T=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=b,A=T;y<A;y+=3){let E=a.getX(y),R=a.getX(y+1),P=a.getX(y+2);s=Fr(this,d,e,n,l,h,u,E,R,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){let b=a.getX(m),T=a.getX(m+1),y=a.getX(m+2);s=Fr(this,o,e,n,l,h,u,b,T,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],d=o[m.materialIndex],b=Math.max(m.start,p.start),T=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let y=b,A=T;y<A;y+=3){let E=y,R=y+1,P=y+2;s=Fr(this,d,e,n,l,h,u,E,R,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){let b=m,T=m+1,y=m+2;s=Fr(this,o,e,n,l,h,u,b,T,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Yu(i,e,t,n,s,r,o,a){let c;if(e.side===Ht?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===zn,a),c===null)return null;Nr.copy(a),Nr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Nr);return l<t.near||l>t.far?null:{distance:l,point:Nr.clone(),object:i}}function Fr(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Pr),i.getVertexPosition(c,Lr),i.getVertexPosition(l,Dr);let h=Yu(i,e,t,n,Pr,Lr,Dr,Mc);if(h){let u=new D;oi.getBarycoord(Mc,Pr,Lr,Dr,u),s&&(h.uv=oi.getInterpolatedAttribute(s,a,c,l,u,new He)),r&&(h.uv1=oi.getInterpolatedAttribute(r,a,c,l,u,new He)),o&&(h.normal=oi.getInterpolatedAttribute(o,a,c,l,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new D,materialIndex:0};oi.getNormal(Pr,Lr,Dr,f.normal),h.face=f,h.barycoord=u}return h}var vn=class i extends $t{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(u,2));function g(_,m,d,b,T,y,A,E,R,P,S){let v=y/R,I=A/P,U=y/2,B=A/2,G=E/2,J=R+1,H=P+1,W=0,z=0,ie=new D;for(let ae=0;ae<H;ae++){let se=ae*I-B;for(let De=0;De<J;De++){let Je=De*v-U;ie[_]=Je*b,ie[m]=se*T,ie[d]=G,l.push(ie.x,ie.y,ie.z),ie[_]=0,ie[m]=0,ie[d]=E>0?1:-1,h.push(ie.x,ie.y,ie.z),u.push(De/R),u.push(1-ae/P),W+=1}}for(let ae=0;ae<P;ae++)for(let se=0;se<R;se++){let De=f+se+J*ae,Je=f+se+J*(ae+1),Ke=f+(se+1)+J*(ae+1),Oe=f+(se+1)+J*ae;c.push(De,Je,Oe),c.push(Je,Ke,Oe),z+=6}a.addGroup(p,z,S),p+=z,f+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Fi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Ot(i){let e={};for(let t=0;t<i.length;t++){let n=Fi(i[t]);for(let s in n)e[s]=n[s]}return e}function Zu(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function vl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}var Mh={clone:Fi,merge:Ot},Ju=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$u=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ju,this.fragmentShader=$u,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fi(e.uniforms),this.uniformsGroups=Zu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Js=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ri=new D,Sc=new He,bc=new He,Pt=class extends Js{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ba*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qr*2*Math.atan(Math.tan(ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ri.x,ri.y).multiplyScalar(-e/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-e/ri.z)}getViewSize(e,t){return this.getViewBounds(e,Sc,bc),t.subVectors(bc,Sc)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ba*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},is=-90,ss=1,$r=class extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pt(is,ss,e,t);s.layers=this.layers,this.add(s);let r=new Pt(is,ss,e,t);r.layers=this.layers,this.add(r);let o=new Pt(is,ss,e,t);o.layers=this.layers,this.add(o);let a=new Pt(is,ss,e,t);a.layers=this.layers,this.add(a);let c=new Pt(is,ss,e,t);c.layers=this.layers,this.add(c);let l=new Pt(is,ss,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},$s=class extends Vt{constructor(e=[],t=Ui,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Kr=class extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new $s(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vn(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:Fi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ht,blending:Xn});r.uniforms.tEquirect.value=t;let o=new ct(s,r),a=t.minFilter;return t.minFilter===fi&&(t.minFilter=yn),new $r(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Yt=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ku={type:"move"},us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),d=this._getHandJoint(l,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ku)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ds=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ze(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ri=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tn,this.environmentIntensity=1,this.environmentRotation=new tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Qr=class extends Vt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Zt,h=Zt,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fs=class extends Et{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},rs=new rt,Tc=new rt,Or=[],wc=new cn,Qu=new rt,zs=new ct,ks=new ci,Ks=class extends ct{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Qu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rs),wc.copy(e.boundingBox).applyMatrix4(rs),this.boundingBox.union(wc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ci),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rs),ks.copy(e.boundingSphere).applyMatrix4(rs),this.boundingSphere.union(ks)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(zs.geometry=this.geometry,zs.material=this.material,zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ks.copy(this.boundingSphere),ks.applyMatrix4(n),e.ray.intersectsSphere(ks)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,rs),Tc.multiplyMatrices(n,rs),zs.matrixWorld=Tc,zs.raycast(e,Or);for(let o=0,a=Or.length;o<a;o++){let c=Or[o];c.instanceId=r,c.object=this,t.push(c)}Or.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new fs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qr(new Float32Array(s*this.count),s,this.count,Eo,bn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xa=new D,ju=new D,ed=new Fe,wn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Xa.subVectors(n,t).cross(ju.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Xa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ed.getNormalMatrix(e),s=this.coplanarPoint(Xa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},bi=new ci,td=new He(.5,.5),Br=new D,ps=class{constructor(e=new wn,t=new wn,n=new wn,s=new wn,r=new wn,o=new wn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],p=r[7],g=r[8],_=r[9],m=r[10],d=r[11],b=r[12],T=r[13],y=r[14],A=r[15];if(s[0].setComponents(l-o,p-h,d-g,A-b).normalize(),s[1].setComponents(l+o,p+h,d+g,A+b).normalize(),s[2].setComponents(l+a,p+u,d+_,A+T).normalize(),s[3].setComponents(l-a,p-u,d-_,A-T).normalize(),n)s[4].setComponents(c,f,m,y).normalize(),s[5].setComponents(l-c,p-f,d-m,A-y).normalize();else if(s[4].setComponents(l-c,p-f,d-m,A-y).normalize(),t===xn)s[5].setComponents(l+c,p+f,d+m,A+y).normalize();else if(t===Ws)s[5].setComponents(c,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bi)}intersectsSprite(e){bi.center.set(0,0,0);let t=td.distanceTo(e.center);return bi.radius=.7071067811865476+t,bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(bi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Br.x=s.normal.x>0?e.max.x:e.min.x,Br.y=s.normal.y>0?e.max.y:e.min.y,Br.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Br)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Qs=class extends Vt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},js=class extends Vt{constructor(e,t,n=pi,s,r,o,a=Zt,c=Zt,l,h=as,u=1){if(h!==as&&h!==vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},er=class extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var tr=class i extends $t{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],g=0,_=[],m=n/2,d=0;b(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(f,3)),this.setAttribute("uv",new pt(p,2));function b(){let y=new D,A=new D,E=0,R=(t-e)/n;for(let P=0;P<=r;P++){let S=[],v=P/r,I=v*(t-e)+e;for(let U=0;U<=s;U++){let B=U/s,G=B*c+a,J=Math.sin(G),H=Math.cos(G);A.x=I*J,A.y=-v*n+m,A.z=I*H,u.push(A.x,A.y,A.z),y.set(J,R,H).normalize(),f.push(y.x,y.y,y.z),p.push(B,1-v),S.push(g++)}_.push(S)}for(let P=0;P<s;P++)for(let S=0;S<r;S++){let v=_[S][P],I=_[S+1][P],U=_[S+1][P+1],B=_[S][P+1];(e>0||S!==0)&&(h.push(v,I,B),E+=3),(t>0||S!==r-1)&&(h.push(I,U,B),E+=3)}l.addGroup(d,E,0),d+=E}function T(y){let A=g,E=new He,R=new D,P=0,S=y===!0?e:t,v=y===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*v,0),f.push(0,v,0),p.push(.5,.5),g++;let I=g;for(let U=0;U<=s;U++){let G=U/s*c+a,J=Math.cos(G),H=Math.sin(G);R.x=S*H,R.y=m*v,R.z=S*J,u.push(R.x,R.y,R.z),f.push(0,v,0),E.x=J*.5+.5,E.y=H*.5*v+.5,p.push(E.x,E.y),g++}for(let U=0;U<s;U++){let B=A+U,G=I+U;y===!0?h.push(G,G+1,B):h.push(G+1,G,B),P+=3}l.addGroup(d,P,y===!0?1:2),d+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ms=class i extends $t{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new pt(r,3)),this.setAttribute("normal",new pt(r.slice(),3)),this.setAttribute("uv",new pt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let T=new D,y=new D,A=new D;for(let E=0;E<t.length;E+=3)p(t[E+0],T),p(t[E+1],y),p(t[E+2],A),c(T,y,A,b)}function c(b,T,y,A){let E=A+1,R=[];for(let P=0;P<=E;P++){R[P]=[];let S=b.clone().lerp(y,P/E),v=T.clone().lerp(y,P/E),I=E-P;for(let U=0;U<=I;U++)U===0&&P===E?R[P][U]=S:R[P][U]=S.clone().lerp(v,U/I)}for(let P=0;P<E;P++)for(let S=0;S<2*(E-P)-1;S++){let v=Math.floor(S/2);S%2===0?(f(R[P][v+1]),f(R[P+1][v]),f(R[P][v])):(f(R[P][v+1]),f(R[P+1][v+1]),f(R[P+1][v]))}}function l(b){let T=new D;for(let y=0;y<r.length;y+=3)T.x=r[y+0],T.y=r[y+1],T.z=r[y+2],T.normalize().multiplyScalar(b),r[y+0]=T.x,r[y+1]=T.y,r[y+2]=T.z}function h(){let b=new D;for(let T=0;T<r.length;T+=3){b.x=r[T+0],b.y=r[T+1],b.z=r[T+2];let y=m(b)/2/Math.PI+.5,A=d(b)/Math.PI+.5;o.push(y,1-A)}g(),u()}function u(){for(let b=0;b<o.length;b+=6){let T=o[b+0],y=o[b+2],A=o[b+4],E=Math.max(T,y,A),R=Math.min(T,y,A);E>.9&&R<.1&&(T<.2&&(o[b+0]+=1),y<.2&&(o[b+2]+=1),A<.2&&(o[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function p(b,T){let y=b*3;T.x=e[y+0],T.y=e[y+1],T.z=e[y+2]}function g(){let b=new D,T=new D,y=new D,A=new D,E=new He,R=new He,P=new He;for(let S=0,v=0;S<r.length;S+=9,v+=6){b.set(r[S+0],r[S+1],r[S+2]),T.set(r[S+3],r[S+4],r[S+5]),y.set(r[S+6],r[S+7],r[S+8]),E.set(o[v+0],o[v+1]),R.set(o[v+2],o[v+3]),P.set(o[v+4],o[v+5]),A.copy(b).add(T).add(y).divideScalar(3);let I=m(A);_(E,v+0,b,I),_(R,v+2,T,I),_(P,v+4,y,I)}}function _(b,T,y,A){A<0&&b.x===1&&(o[T]=b.x-1),y.x===0&&y.z===0&&(o[T]=A/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function d(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},nr=class i extends ms{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ir=class i extends ms{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var sr=class i extends ms{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Vn=class i extends $t{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,p=[],g=[],_=[],m=[];for(let d=0;d<h;d++){let b=d*f-o;for(let T=0;T<l;T++){let y=T*u-r;g.push(y,-b,0),_.push(0,0,1),m.push(T/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let b=0;b<a;b++){let T=b+l*d,y=b+l*(d+1),A=b+1+l*(d+1),E=b+1+l*d;p.push(T,y,E),p.push(y,A,E)}this.setIndex(p),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(_,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Hn=class i extends $t{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new D,f=new D,p=[],g=[],_=[],m=[];for(let d=0;d<=n;d++){let b=[],T=d/n,y=0;d===0&&o===0?y=.5/t:d===n&&c===Math.PI&&(y=-.5/t);for(let A=0;A<=t;A++){let E=A/t;u.x=-e*Math.cos(s+E*r)*Math.sin(o+T*a),u.y=e*Math.cos(o+T*a),u.z=e*Math.sin(s+E*r)*Math.sin(o+T*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(E+y,1-T),b.push(l++)}h.push(b)}for(let d=0;d<n;d++)for(let b=0;b<t;b++){let T=h[d][b+1],y=h[d][b],A=h[d+1][b],E=h[d+1][b+1];(d!==0||o>0)&&p.push(T,y,E),(d!==n-1||c<Math.PI)&&p.push(y,A,E)}this.setIndex(p),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(_,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var An=class i extends $t{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new D,u=new D,f=new D;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let _=g/s*r,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let _=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,b=(s+1)*p+g;o.push(_,m,b),o.push(m,d,b)}this.setIndex(o),this.setAttribute("position",new pt(a,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Gn=class extends hi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gl,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var jr=class extends hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},eo=class extends hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function zr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function nd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ii=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},to=class extends Ii{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Za,endingEnd:Za}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ja:r=e,a=2*t-n;break;case $a:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ja:o=e,c=2*n-t;break;case $a:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,d=-f*m+2*f*_-f*g,b=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,T=(-1-p)*m+(1.5+p)*_+.5*g,y=p*m-p*_;for(let A=0;A!==a;++A)r[A]=d*o[h+A]+b*o[l+A]+T*o[c+A]+y*o[u+A];return r}},no=class extends Ii{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},io=class extends Ii{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},nn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zr(t,this.TimeBufferType),this.values=zr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:zr(e.times,Array),values:zr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new no(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new to(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Hs:t=this.InterpolantFactoryMethodDiscrete;break;case Xr:t=this.InterpolantFactoryMethodLinear;break;case kr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hs;case this.InterpolantFactoryMethodLinear:return Xr;case this.InterpolantFactoryMethodSmooth:return kr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&nd(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===kr,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[f+g]||_!==t[p+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};nn.prototype.ValueTypeName="";nn.prototype.TimeBufferType=Float32Array;nn.prototype.ValueBufferType=Float32Array;nn.prototype.DefaultInterpolation=Xr;var ui=class extends nn{constructor(e,t,n){super(e,t,n)}};ui.prototype.ValueTypeName="bool";ui.prototype.ValueBufferType=Array;ui.prototype.DefaultInterpolation=Hs;ui.prototype.InterpolantFactoryMethodLinear=void 0;ui.prototype.InterpolantFactoryMethodSmooth=void 0;var so=class extends nn{constructor(e,t,n,s){super(e,t,n,s)}};so.prototype.ValueTypeName="color";var ro=class extends nn{constructor(e,t,n,s){super(e,t,n,s)}};ro.prototype.ValueTypeName="number";var oo=class extends Ii{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Jt.slerpFlat(r,0,o,l-a,o,l,c);return r}},rr=class extends nn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new oo(this.times,this.values,this.getValueSize(),e)}};rr.prototype.ValueTypeName="quaternion";rr.prototype.InterpolantFactoryMethodSmooth=void 0;var di=class extends nn{constructor(e,t,n){super(e,t,n)}};di.prototype.ValueTypeName="string";di.prototype.ValueBufferType=Array;di.prototype.DefaultInterpolation=Hs;di.prototype.InterpolantFactoryMethodLinear=void 0;di.prototype.InterpolantFactoryMethodSmooth=void 0;var ao=class extends nn{constructor(e,t,n,s){super(e,t,n,s)}};ao.prototype.ValueTypeName="vector";var lo=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Sh=new lo,co=class{constructor(e){this.manager=e!==void 0?e:Sh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};co.DEFAULT_MATERIAL_NAME="__DEFAULT";var gs=class extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Pi=class extends gs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},qa=new rt,Ec=new D,Ac=new D,ho=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ps,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ec.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ec),Ac.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ac),t.updateMatrixWorld(),qa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qa,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(qa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Cc=new rt,Vs=new D,Ya=new D,ja=class extends ho{constructor(){super(new Pt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new He(4,2),this._viewportCount=6,this._viewports=[new et(2,1,1,1),new et(0,1,1,1),new et(3,1,1,1),new et(1,1,1,1),new et(3,0,1,1),new et(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Vs.setFromMatrixPosition(e.matrixWorld),n.position.copy(Vs),Ya.copy(n.position),Ya.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ya),n.updateMatrixWorld(),s.makeTranslation(-Vs.x,-Vs.y,-Vs.z),Cc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cc,n.coordinateSystem,n.reversedDepth)}},Wn=class extends gs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ja}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Li=class extends Js{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},el=class extends ho{constructor(){super(new Li(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Di=class extends gs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new el}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var uo=class extends Pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ml="\\[\\]\\.:\\/",id=new RegExp("["+Ml+"]","g"),Sl="[^"+Ml+"]",sd="[^"+Ml.replace("\\.","")+"]",rd=/((?:WC+[\/:])*)/.source.replace("WC",Sl),od=/(WCOD+)?/.source.replace("WCOD",sd),ad=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sl),ld=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sl),cd=new RegExp("^"+rd+od+ad+ld+"$"),hd=["material","materials","bones","map"],tl=class{constructor(e,t,n){let s=n||lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(id,"")}static parseTrackName(e){let t=cd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);hd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lt.Composite=tl;lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray];lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var l0=new Float32Array(1);var Rc=new rt,or=class{constructor(e,t,n=0,s=1/0){this.ray=new Ci(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new hs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Rc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rc),this}intersectObject(e,t=!0,n=[]){return nl(e,this,n,t),n.sort(Ic),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)nl(e[s],this,n,t);return n.sort(Ic),n}};function Ic(i,e){return i.distance-e.distance}function nl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)nl(r[o],e,t,!0)}}function bl(i,e,t,n){let s=ud(n);switch(t){case fl:return i*e;case Eo:return i*e/s.components*s.byteLength;case Ao:return i*e/s.components*s.byteLength;case ml:return i*e*2/s.components*s.byteLength;case Co:return i*e*2/s.components*s.byteLength;case pl:return i*e*3/s.components*s.byteLength;case un:return i*e*4/s.components*s.byteLength;case Ro:return i*e*4/s.components*s.byteLength;case hr:case ur:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case dr:case fr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Po:case Do:return Math.max(i,16)*Math.max(e,8)/4;case Io:case Lo:return Math.max(i,8)*Math.max(e,8)/2;case Uo:case No:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case zo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ko:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Vo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ho:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Go:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Wo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case qo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Jo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case $o:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ko:case Qo:case jo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ea:case ta:return Math.ceil(i/4)*Math.ceil(e/4)*8;case na:case ia:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ud(i){switch(i){case Sn:case cl:return{byteLength:1,components:1};case _s:case hl:case xs:return{byteLength:2,components:1};case To:case wo:return{byteLength:2,components:4};case pi:case bo:case bn:return{byteLength:4,components:1};case ul:case dl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function qh(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function xd(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let _=u[p];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var yd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vd=`#ifdef USE_ALPHAHASH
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
#endif`,Md=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Td=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wd=`#ifdef USE_AOMAP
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
#endif`,Ed=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ad=`#ifdef USE_BATCHING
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
#endif`,Cd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Id=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ld=`#ifdef USE_IRIDESCENCE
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
#endif`,Dd=`#ifdef USE_BUMPMAP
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
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Od=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hd=`#define PI 3.141592653589793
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
} // validated`,Gd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wd=`vec3 transformedNormal = objectNormal;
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
#endif`,Xd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jd="gl_FragColor = linearToOutputTexel( gl_FragColor );",$d=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kd=`#ifdef USE_ENVMAP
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
#endif`,Qd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jd=`#ifdef USE_ENVMAP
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
#endif`,ef=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tf=`#ifdef USE_ENVMAP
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
#endif`,nf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,of=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,af=`#ifdef USE_GRADIENTMAP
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
}`,lf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,uf=`uniform bool receiveShadow;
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
#endif`,df=`#ifdef USE_ENVMAP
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
#endif`,ff=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_f=`PhysicalMaterial material;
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
#endif`,xf=`struct PhysicalMaterial {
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
}`,yf=`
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
#endif`,vf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ef=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Af=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rf=`#if defined( USE_POINTS_UV )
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
#endif`,If=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Df=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Uf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nf=`#ifdef USE_MORPHTARGETS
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
#endif`,Ff=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Of=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hf=`#ifdef USE_NORMALMAP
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
#endif`,Gf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$f=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ep=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,np=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ip=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sp=`float getShadowMask() {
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
}`,rp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,op=`#ifdef USE_SKINNING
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
#endif`,ap=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lp=`#ifdef USE_SKINNING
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
#endif`,cp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,up=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fp=`#ifdef USE_TRANSMISSION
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
#endif`,pp=`#ifdef USE_TRANSMISSION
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
#endif`,mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vp=`uniform sampler2D t2D;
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
}`,Mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wp=`#include <common>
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
}`,Ep=`#if DEPTH_PACKING == 3200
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
}`,Ap=`#define DISTANCE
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
}`,Cp=`#define DISTANCE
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
}`,Rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ip=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pp=`uniform float scale;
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
}`,Lp=`uniform vec3 diffuse;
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
}`,Dp=`#include <common>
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
}`,Up=`uniform vec3 diffuse;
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
}`,Np=`#define LAMBERT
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
}`,Fp=`#define LAMBERT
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
}`,Op=`#define MATCAP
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
}`,Bp=`#define MATCAP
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
}`,zp=`#define NORMAL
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
}`,kp=`#define NORMAL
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
}`,Vp=`#define PHONG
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
}`,Hp=`#define PHONG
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
}`,Gp=`#define STANDARD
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
}`,Wp=`#define STANDARD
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
}`,Xp=`#define TOON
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
}`,qp=`#define TOON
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
}`,Yp=`uniform float size;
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
}`,Zp=`uniform vec3 diffuse;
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
}`,Jp=`#include <common>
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
}`,$p=`uniform vec3 color;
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
}`,Kp=`uniform float rotation;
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
}`,Qp=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:yd,alphahash_pars_fragment:vd,alphamap_fragment:Md,alphamap_pars_fragment:Sd,alphatest_fragment:bd,alphatest_pars_fragment:Td,aomap_fragment:wd,aomap_pars_fragment:Ed,batching_pars_vertex:Ad,batching_vertex:Cd,begin_vertex:Rd,beginnormal_vertex:Id,bsdfs:Pd,iridescence_fragment:Ld,bumpmap_pars_fragment:Dd,clipping_planes_fragment:Ud,clipping_planes_pars_fragment:Nd,clipping_planes_pars_vertex:Fd,clipping_planes_vertex:Od,color_fragment:Bd,color_pars_fragment:zd,color_pars_vertex:kd,color_vertex:Vd,common:Hd,cube_uv_reflection_fragment:Gd,defaultnormal_vertex:Wd,displacementmap_pars_vertex:Xd,displacementmap_vertex:qd,emissivemap_fragment:Yd,emissivemap_pars_fragment:Zd,colorspace_fragment:Jd,colorspace_pars_fragment:$d,envmap_fragment:Kd,envmap_common_pars_fragment:Qd,envmap_pars_fragment:jd,envmap_pars_vertex:ef,envmap_physical_pars_fragment:df,envmap_vertex:tf,fog_vertex:nf,fog_pars_vertex:sf,fog_fragment:rf,fog_pars_fragment:of,gradientmap_pars_fragment:af,lightmap_pars_fragment:lf,lights_lambert_fragment:cf,lights_lambert_pars_fragment:hf,lights_pars_begin:uf,lights_toon_fragment:ff,lights_toon_pars_fragment:pf,lights_phong_fragment:mf,lights_phong_pars_fragment:gf,lights_physical_fragment:_f,lights_physical_pars_fragment:xf,lights_fragment_begin:yf,lights_fragment_maps:vf,lights_fragment_end:Mf,logdepthbuf_fragment:Sf,logdepthbuf_pars_fragment:bf,logdepthbuf_pars_vertex:Tf,logdepthbuf_vertex:wf,map_fragment:Ef,map_pars_fragment:Af,map_particle_fragment:Cf,map_particle_pars_fragment:Rf,metalnessmap_fragment:If,metalnessmap_pars_fragment:Pf,morphinstance_vertex:Lf,morphcolor_vertex:Df,morphnormal_vertex:Uf,morphtarget_pars_vertex:Nf,morphtarget_vertex:Ff,normal_fragment_begin:Of,normal_fragment_maps:Bf,normal_pars_fragment:zf,normal_pars_vertex:kf,normal_vertex:Vf,normalmap_pars_fragment:Hf,clearcoat_normal_fragment_begin:Gf,clearcoat_normal_fragment_maps:Wf,clearcoat_pars_fragment:Xf,iridescence_pars_fragment:qf,opaque_fragment:Yf,packing:Zf,premultiplied_alpha_fragment:Jf,project_vertex:$f,dithering_fragment:Kf,dithering_pars_fragment:Qf,roughnessmap_fragment:jf,roughnessmap_pars_fragment:ep,shadowmap_pars_fragment:tp,shadowmap_pars_vertex:np,shadowmap_vertex:ip,shadowmask_pars_fragment:sp,skinbase_vertex:rp,skinning_pars_vertex:op,skinning_vertex:ap,skinnormal_vertex:lp,specularmap_fragment:cp,specularmap_pars_fragment:hp,tonemapping_fragment:up,tonemapping_pars_fragment:dp,transmission_fragment:fp,transmission_pars_fragment:pp,uv_pars_fragment:mp,uv_pars_vertex:gp,uv_vertex:_p,worldpos_vertex:xp,background_vert:yp,background_frag:vp,backgroundCube_vert:Mp,backgroundCube_frag:Sp,cube_vert:bp,cube_frag:Tp,depth_vert:wp,depth_frag:Ep,distanceRGBA_vert:Ap,distanceRGBA_frag:Cp,equirect_vert:Rp,equirect_frag:Ip,linedashed_vert:Pp,linedashed_frag:Lp,meshbasic_vert:Dp,meshbasic_frag:Up,meshlambert_vert:Np,meshlambert_frag:Fp,meshmatcap_vert:Op,meshmatcap_frag:Bp,meshnormal_vert:zp,meshnormal_frag:kp,meshphong_vert:Vp,meshphong_frag:Hp,meshphysical_vert:Gp,meshphysical_frag:Wp,meshtoon_vert:Xp,meshtoon_frag:qp,points_vert:Yp,points_frag:Zp,shadow_vert:Jp,shadow_frag:$p,sprite_vert:Kp,sprite_frag:Qp},le={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},In={basic:{uniforms:Ot([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:Ot([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new ze(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:Ot([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:Ot([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:Ot([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new ze(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:Ot([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:Ot([le.points,le.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:Ot([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:Ot([le.common,le.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:Ot([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:Ot([le.sprite,le.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:Ot([le.common,le.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:Ot([le.lights,le.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};In.physical={uniforms:Ot([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var sa={r:0,b:0,g:0},Oi=new tn,jp=new rt;function em(i,e,t,n,s,r,o){let a=new ze(0),c=r===!0?0:1,l,h,u=null,f=0,p=null;function g(T){let y=T.isScene===!0?T.background:null;return y&&y.isTexture&&(y=(T.backgroundBlurriness>0?t:e).get(y)),y}function _(T){let y=!1,A=g(T);A===null?d(a,c):A&&A.isColor&&(d(A,1),y=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,y){let A=g(y);A&&(A.isCubeTexture||A.mapping===lr)?(h===void 0&&(h=new ct(new vn(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:Fi(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Oi.copy(y.backgroundRotation),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(jp.makeRotationFromEuler(Oi)),h.material.toneMapped=Ye.getTransfer(A.colorSpace)!==tt,(u!==A||f!==A.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,p=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new ct(new Vn(2,2),new Mn({name:"BackgroundMaterial",uniforms:Fi(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Ye.getTransfer(A.colorSpace)!==tt,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=A,f=A.version,p=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function d(T,y){T.getRGB(sa,vl(i)),n.buffers.color.setClear(sa.r,sa.g,sa.b,y,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,y=1){a.set(T),c=y,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,d(a,c)},render:_,addToRenderList:m,dispose:b}}function tm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(v,I,U,B,G){let J=!1,H=u(B,U,I);r!==H&&(r=H,l(r.object)),J=p(v,B,U,G),J&&g(v,B,U,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,y(v,I,U,B),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,I,U){let B=U.wireframe===!0,G=n[v.id];G===void 0&&(G={},n[v.id]=G);let J=G[I.id];J===void 0&&(J={},G[I.id]=J);let H=J[B];return H===void 0&&(H=f(c()),J[B]=H),H}function f(v){let I=[],U=[],B=[];for(let G=0;G<t;G++)I[G]=0,U[G]=0,B[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:B,object:v,attributes:{},index:null}}function p(v,I,U,B){let G=r.attributes,J=I.attributes,H=0,W=U.getAttributes();for(let z in W)if(W[z].location>=0){let ae=G[z],se=J[z];if(se===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(se=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(se=v.instanceColor)),ae===void 0||ae.attribute!==se||se&&ae.data!==se.data)return!0;H++}return r.attributesNum!==H||r.index!==B}function g(v,I,U,B){let G={},J=I.attributes,H=0,W=U.getAttributes();for(let z in W)if(W[z].location>=0){let ae=J[z];ae===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(ae=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(ae=v.instanceColor));let se={};se.attribute=ae,ae&&ae.data&&(se.data=ae.data),G[z]=se,H++}r.attributes=G,r.attributesNum=H,r.index=B}function _(){let v=r.newAttributes;for(let I=0,U=v.length;I<U;I++)v[I]=0}function m(v){d(v,0)}function d(v,I){let U=r.newAttributes,B=r.enabledAttributes,G=r.attributeDivisors;U[v]=1,B[v]===0&&(i.enableVertexAttribArray(v),B[v]=1),G[v]!==I&&(i.vertexAttribDivisor(v,I),G[v]=I)}function b(){let v=r.newAttributes,I=r.enabledAttributes;for(let U=0,B=I.length;U<B;U++)I[U]!==v[U]&&(i.disableVertexAttribArray(U),I[U]=0)}function T(v,I,U,B,G,J,H){H===!0?i.vertexAttribIPointer(v,I,U,G,J):i.vertexAttribPointer(v,I,U,B,G,J)}function y(v,I,U,B){_();let G=B.attributes,J=U.getAttributes(),H=I.defaultAttributeValues;for(let W in J){let z=J[W];if(z.location>=0){let ie=G[W];if(ie===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(ie=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(ie=v.instanceColor)),ie!==void 0){let ae=ie.normalized,se=ie.itemSize,De=e.get(ie);if(De===void 0)continue;let Je=De.buffer,Ke=De.type,Oe=De.bytesPerElement,Z=Ke===i.INT||Ke===i.UNSIGNED_INT||ie.gpuType===bo;if(ie.isInterleavedBufferAttribute){let K=ie.data,pe=K.stride,Ce=ie.offset;if(K.isInstancedInterleavedBuffer){for(let Me=0;Me<z.locationSize;Me++)d(z.location+Me,K.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Me=0;Me<z.locationSize;Me++)m(z.location+Me);i.bindBuffer(i.ARRAY_BUFFER,Je);for(let Me=0;Me<z.locationSize;Me++)T(z.location+Me,se/z.locationSize,Ke,ae,pe*Oe,(Ce+se/z.locationSize*Me)*Oe,Z)}else{if(ie.isInstancedBufferAttribute){for(let K=0;K<z.locationSize;K++)d(z.location+K,ie.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let K=0;K<z.locationSize;K++)m(z.location+K);i.bindBuffer(i.ARRAY_BUFFER,Je);for(let K=0;K<z.locationSize;K++)T(z.location+K,se/z.locationSize,Ke,ae,se*Oe,se/z.locationSize*K*Oe,Z)}}else if(H!==void 0){let ae=H[W];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(z.location,ae);break;case 3:i.vertexAttrib3fv(z.location,ae);break;case 4:i.vertexAttrib4fv(z.location,ae);break;default:i.vertexAttrib1fv(z.location,ae)}}}}b()}function A(){P();for(let v in n){let I=n[v];for(let U in I){let B=I[U];for(let G in B)h(B[G].object),delete B[G];delete I[U]}delete n[v]}}function E(v){if(n[v.id]===void 0)return;let I=n[v.id];for(let U in I){let B=I[U];for(let G in B)h(B[G].object),delete B[G];delete I[U]}delete n[v.id]}function R(v){for(let I in n){let U=n[I];if(U[v.id]===void 0)continue;let B=U[v.id];for(let G in B)h(B[G].object),delete B[G];delete U[v.id]}}function P(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function nm(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function c(l,h,u,f){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function im(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==un&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let P=R===xs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Sn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==bn&&!P)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:y,vertexTextures:A,maxSamples:E}}function sm(i){let e=this,t=null,n=0,s=!1,r=!1,o=new wn,a=new Fe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let b=r?0:n,T=b*4,y=d.clippingState||null;c.value=y,y=h(g,f,T,p);for(let A=0;A!==T;++A)y[A]=t[A];d.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let d=p+_*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<d)&&(m=new Float32Array(d));for(let T=0,y=p;T!==_;++T,y+=4)o.copy(u[T]).applyMatrix4(b,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function rm(i){let e=new WeakMap;function t(o,a){return a===vo?o.mapping=Ui:a===Mo&&(o.mapping=Ni),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===vo||a===Mo)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Kr(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ss=4,bh=[.125,.215,.35,.446,.526,.582],ki=20,Tl=new Li,Th=new ze,wl=null,El=0,Al=0,Cl=!1,zi=(1+Math.sqrt(5))/2,Ms=1/zi,wh=[new D(-zi,Ms,0),new D(zi,Ms,0),new D(-Ms,0,zi),new D(Ms,0,zi),new D(0,zi,-Ms),new D(0,zi,Ms),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],om=new D,aa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=om}=r;wl=this._renderer.getRenderTarget(),El=this._renderer.getActiveCubeFace(),Al=this._renderer.getActiveMipmapLevel(),Cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ch(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ah(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(wl,El,Al),this._renderer.xr.enabled=Cl,e.scissorTest=!1,ra(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ui||e.mapping===Ni?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wl=this._renderer.getRenderTarget(),El=this._renderer.getActiveCubeFace(),Al=this._renderer.getActiveMipmapLevel(),Cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:xs,format:un,colorSpace:Ai,depthBuffer:!1},s=Eh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Eh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=am(r)),this._blurMaterial=lm(r,e,t)}return s}_compileMaterial(e){let t=new ct(this._lodPlanes[0],e);this._renderer.compile(t,Tl)}_sceneToCubeUV(e,t,n,s,r){let c=new Pt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(Th),u.toneMapping=qn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new hn({name:"PMREM.Background",side:Ht,depthWrite:!1,depthTest:!1}),m=new ct(new vn,_),d=!1,b=e.background;b?b.isColor&&(_.color.copy(b),e.background=null,d=!0):(_.color.copy(Th),d=!0);for(let T=0;T<6;T++){let y=T%3;y===0?(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[T],r.y,r.z)):y===1?(c.up.set(0,0,l[T]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[T],r.z)):(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[T]));let A=this._cubeSize;ra(s,y*A,T>2?A:0,A,A),u.setRenderTarget(s),d&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=f,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ui||e.mapping===Ni;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ch()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ah());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ct(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;ra(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Tl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=wh[(s-r-1)%wh.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ct(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ki-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):ki;m>ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ki}`);let d=[],b=0;for(let R=0;R<ki;++R){let P=R/_,S=Math.exp(-P*P/2);d.push(S),R===0?b+=S:R<m&&(b+=2*S)}for(let R=0;R<d.length;R++)d[R]=d[R]/b;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:T}=this;f.dTheta.value=g,f.mipInt.value=T-n;let y=this._sizeLods[s],A=3*y*(s>T-Ss?s-T+Ss:0),E=4*(this._cubeSize-y);ra(t,A,E,3*y,2*y),c.setRenderTarget(t),c.render(u,Tl)}};function am(i){let e=[],t=[],n=[],s=i,r=i-Ss+1+bh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Ss?c=bh[o-i+Ss-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,d=1,b=new Float32Array(_*g*p),T=new Float32Array(m*g*p),y=new Float32Array(d*g*p);for(let E=0;E<p;E++){let R=E%3*2/3-1,P=E>2?0:-1,S=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];b.set(S,_*g*E),T.set(f,m*g*E);let v=[E,E,E,E,E,E];y.set(v,d*g*E)}let A=new $t;A.setAttribute("position",new Et(b,_)),A.setAttribute("uv",new Et(T,m)),A.setAttribute("faceIndex",new Et(y,d)),e.push(A),s>Ss&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Eh(i,e,t){let n=new En(i,e,t);return n.texture.mapping=lr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ra(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function lm(i,e,t){let n=new Float32Array(ki),s=new D(0,1,0);return new Mn({name:"SphericalGaussianBlur",defines:{n:ki,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bl(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Ah(){return new Mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bl(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Ch(){return new Mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Bl(){return`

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
	`}function cm(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===vo||c===Mo,h=c===Ui||c===Ni;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new aa(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new aa(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function hm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ls("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function um(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let p in f)e.update(f[p],i.ARRAY_BUFFER)}function l(u){let f=[],p=u.index,g=u.attributes.position,_=0;if(p!==null){let b=p.array;_=p.version;for(let T=0,y=b.length;T<y;T+=3){let A=b[T+0],E=b[T+1],R=b[T+2];f.push(A,E,E,R,R,A)}}else if(g!==void 0){let b=g.array;_=g.version;for(let T=0,y=b.length/3-1;T<y;T+=3){let A=T+0,E=T+1,R=T+2;f.push(A,E,E,R,R,A)}}else return;let m=new(yl(f)?Zs:Ys)(f,1);m.version=_;let d=r.get(u);d&&e.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function dm(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*o),t.update(p,n,1)}function l(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*o,g),t.update(p,n,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function u(f,p,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)l(f[d]/o,p[d],_[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,_,0,g);let d=0;for(let b=0;b<g;b++)d+=p[b]*_[b];t.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function fm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function pm(i,e,t){let n=new WeakMap,s=new et;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let S=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],T=0;p===!0&&(T=1),g===!0&&(T=2),_===!0&&(T=3);let y=a.attributes.position.count*T,A=1;y>e.maxTextureSize&&(A=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*A*4*u),R=new qs(E,y,A,u);R.type=bn,R.needsUpdate=!0;let P=T*4;for(let v=0;v<u;v++){let I=m[v],U=d[v],B=b[v],G=y*A*4*v;for(let J=0;J<I.count;J++){let H=J*P;p===!0&&(s.fromBufferAttribute(I,J),E[G+H+0]=s.x,E[G+H+1]=s.y,E[G+H+2]=s.z,E[G+H+3]=0),g===!0&&(s.fromBufferAttribute(U,J),E[G+H+4]=s.x,E[G+H+5]=s.y,E[G+H+6]=s.z,E[G+H+7]=0),_===!0&&(s.fromBufferAttribute(B,J),E[G+H+8]=s.x,E[G+H+9]=s.y,E[G+H+10]=s.z,E[G+H+11]=B.itemSize===4?s.w:1)}}f={count:u,texture:R,size:new He(y,A)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function mm(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Yh=new Vt,Rh=new js(1,1),Zh=new qs,Jh=new Jr,$h=new $s,Ih=[],Ph=[],Lh=new Float32Array(16),Dh=new Float32Array(9),Uh=new Float32Array(4);function Ts(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ih[s];if(r===void 0&&(r=new Float32Array(s),Ih[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Mt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ca(i,e){let t=Ph[e];t===void 0&&(t=new Int32Array(e),Ph[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function gm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function _m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2fv(this.addr,e),Mt(t,e)}}function xm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vt(t,e))return;i.uniform3fv(this.addr,e),Mt(t,e)}}function ym(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4fv(this.addr,e),Mt(t,e)}}function vm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Mt(t,e)}else{if(vt(t,n))return;Uh.set(n),i.uniformMatrix2fv(this.addr,!1,Uh),Mt(t,n)}}function Mm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Mt(t,e)}else{if(vt(t,n))return;Dh.set(n),i.uniformMatrix3fv(this.addr,!1,Dh),Mt(t,n)}}function Sm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Mt(t,e)}else{if(vt(t,n))return;Lh.set(n),i.uniformMatrix4fv(this.addr,!1,Lh),Mt(t,n)}}function bm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Tm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2iv(this.addr,e),Mt(t,e)}}function wm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;i.uniform3iv(this.addr,e),Mt(t,e)}}function Em(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4iv(this.addr,e),Mt(t,e)}}function Am(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Cm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2uiv(this.addr,e),Mt(t,e)}}function Rm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;i.uniform3uiv(this.addr,e),Mt(t,e)}}function Im(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4uiv(this.addr,e),Mt(t,e)}}function Pm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Rh.compareFunction=_l,r=Rh):r=Yh,t.setTexture2D(e||r,s)}function Lm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Jh,s)}function Dm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||$h,s)}function Um(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Zh,s)}function Nm(i){switch(i){case 5126:return gm;case 35664:return _m;case 35665:return xm;case 35666:return ym;case 35674:return vm;case 35675:return Mm;case 35676:return Sm;case 5124:case 35670:return bm;case 35667:case 35671:return Tm;case 35668:case 35672:return wm;case 35669:case 35673:return Em;case 5125:return Am;case 36294:return Cm;case 36295:return Rm;case 36296:return Im;case 35678:case 36198:case 36298:case 36306:case 35682:return Pm;case 35679:case 36299:case 36307:return Lm;case 35680:case 36300:case 36308:case 36293:return Dm;case 36289:case 36303:case 36311:case 36292:return Um}}function Fm(i,e){i.uniform1fv(this.addr,e)}function Om(i,e){let t=Ts(e,this.size,2);i.uniform2fv(this.addr,t)}function Bm(i,e){let t=Ts(e,this.size,3);i.uniform3fv(this.addr,t)}function zm(i,e){let t=Ts(e,this.size,4);i.uniform4fv(this.addr,t)}function km(i,e){let t=Ts(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Vm(i,e){let t=Ts(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Hm(i,e){let t=Ts(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Gm(i,e){i.uniform1iv(this.addr,e)}function Wm(i,e){i.uniform2iv(this.addr,e)}function Xm(i,e){i.uniform3iv(this.addr,e)}function qm(i,e){i.uniform4iv(this.addr,e)}function Ym(i,e){i.uniform1uiv(this.addr,e)}function Zm(i,e){i.uniform2uiv(this.addr,e)}function Jm(i,e){i.uniform3uiv(this.addr,e)}function $m(i,e){i.uniform4uiv(this.addr,e)}function Km(i,e,t){let n=this.cache,s=e.length,r=ca(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),Mt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Yh,r[o])}function Qm(i,e,t){let n=this.cache,s=e.length,r=ca(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),Mt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Jh,r[o])}function jm(i,e,t){let n=this.cache,s=e.length,r=ca(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),Mt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||$h,r[o])}function eg(i,e,t){let n=this.cache,s=e.length,r=ca(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),Mt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Zh,r[o])}function tg(i){switch(i){case 5126:return Fm;case 35664:return Om;case 35665:return Bm;case 35666:return zm;case 35674:return km;case 35675:return Vm;case 35676:return Hm;case 5124:case 35670:return Gm;case 35667:case 35671:return Wm;case 35668:case 35672:return Xm;case 35669:case 35673:return qm;case 5125:return Ym;case 36294:return Zm;case 36295:return Jm;case 36296:return $m;case 35678:case 36198:case 36298:case 36306:case 35682:return Km;case 35679:case 36299:case 36307:return Qm;case 35680:case 36300:case 36308:case 36293:return jm;case 36289:case 36303:case 36311:case 36292:return eg}}var Il=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Nm(t.type)}},Pl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=tg(t.type)}},Ll=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Rl=/(\w+)(\])?(\[|\.)?/g;function Nh(i,e){i.seq.push(e),i.map[e.id]=e}function ng(i,e,t){let n=i.name,s=n.length;for(Rl.lastIndex=0;;){let r=Rl.exec(n),o=Rl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Nh(t,l===void 0?new Il(a,i,e):new Pl(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Ll(a),Nh(t,u)),t=u}}}var bs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);ng(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Fh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ig=37297,sg=0;function rg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Oh=new Fe;function og(i){Ye._getMatrix(Oh,Ye.workingColorSpace,i);let e=`mat3( ${Oh.elements.map(t=>t.toFixed(4))} )`;switch(Ye.getTransfer(i)){case Gs:return[e,"LinearTransferOETF"];case tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Bh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+rg(i.getShaderSource(e),a)}else return r}function ag(i,e){let t=og(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function lg(i,e){let t;switch(e){case eh:t="Linear";break;case th:t="Reinhard";break;case nh:t="Cineon";break;case ih:t="ACESFilmic";break;case rh:t="AgX";break;case oh:t="Neutral";break;case sh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var oa=new D;function cg(){Ye.getLuminanceCoefficients(oa);let i=oa.x.toFixed(4),e=oa.y.toFixed(4),t=oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mr).join(`
`)}function ug(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function dg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function mr(i){return i!==""}function zh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function kh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var fg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dl(i){return i.replace(fg,mg)}var pg=new Map;function mg(i,e){let t=Ve[e];if(t===void 0){let n=pg.get(e);if(n!==void 0)t=Ve[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Dl(t)}var gg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vh(i){return i.replace(gg,_g)}function _g(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function xg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ar?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Dc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Cn&&(e="SHADOWMAP_TYPE_VSM"),e}function yg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ui:case Ni:e="ENVMAP_TYPE_CUBE";break;case lr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function vg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ni:e="ENVMAP_MODE_REFRACTION";break}return e}function Mg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case al:e="ENVMAP_BLENDING_MULTIPLY";break;case Qc:e="ENVMAP_BLENDING_MIX";break;case jc:e="ENVMAP_BLENDING_ADD";break}return e}function Sg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function bg(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=xg(t),l=yg(t),h=vg(t),u=Mg(t),f=Sg(t),p=hg(t),g=ug(r),_=s.createProgram(),m,d,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(mr).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(mr).join(`
`),d.length>0&&(d+=`
`)):(m=[Hh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mr).join(`
`),d=[Hh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qn?"#define TONE_MAPPING":"",t.toneMapping!==qn?Ve.tonemapping_pars_fragment:"",t.toneMapping!==qn?lg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,ag("linearToOutputTexel",t.outputColorSpace),cg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(mr).join(`
`)),o=Dl(o),o=zh(o,t),o=kh(o,t),a=Dl(a),a=zh(a,t),a=kh(a,t),o=Vh(o),a=Vh(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let T=b+m+o,y=b+d+a,A=Fh(s,s.VERTEX_SHADER,T),E=Fh(s,s.FRAGMENT_SHADER,y);s.attachShader(_,A),s.attachShader(_,E),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(I){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(_)||"",B=s.getShaderInfoLog(A)||"",G=s.getShaderInfoLog(E)||"",J=U.trim(),H=B.trim(),W=G.trim(),z=!0,ie=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,E);else{let ae=Bh(s,A,"vertex"),se=Bh(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+J+`
`+ae+`
`+se)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(H===""||W==="")&&(ie=!1);ie&&(I.diagnostics={runnable:z,programLog:J,vertexShader:{log:H,prefix:m},fragmentShader:{log:W,prefix:d}})}s.deleteShader(A),s.deleteShader(E),P=new bs(s,_),S=dg(s,_)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,ig)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=sg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=E,this}var Tg=0,Ul=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Nl(e),t.set(e,n)),n}},Nl=class{constructor(e){this.id=Tg++,this.code=e,this.usedTimes=0}};function wg(i,e,t,n,s,r,o){let a=new hs,c=new Ul,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,v,I,U,B){let G=U.fog,J=B.geometry,H=S.isMeshStandardMaterial?U.environment:null,W=(S.isMeshStandardMaterial?t:e).get(S.envMap||H),z=W&&W.mapping===lr?W.image.height:null,ie=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let ae=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,se=ae!==void 0?ae.length:0,De=0;J.morphAttributes.position!==void 0&&(De=1),J.morphAttributes.normal!==void 0&&(De=2),J.morphAttributes.color!==void 0&&(De=3);let Je,Ke,Oe,Z;if(ie){let Qe=In[ie];Je=Qe.vertexShader,Ke=Qe.fragmentShader}else Je=S.vertexShader,Ke=S.fragmentShader,c.update(S),Oe=c.getVertexShaderID(S),Z=c.getFragmentShaderID(S);let K=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),Ce=B.isInstancedMesh===!0,Me=B.isBatchedMesh===!0,Ge=!!S.map,xt=!!S.matcap,C=!!W,qe=!!S.aoMap,Ne=!!S.lightMap,Pe=!!S.bumpMap,xe=!!S.normalMap,ht=!!S.displacementMap,ye=!!S.emissiveMap,ke=!!S.metalnessMap,Tt=!!S.roughnessMap,_t=S.anisotropy>0,w=S.clearcoat>0,x=S.dispersion>0,O=S.iridescence>0,q=S.sheen>0,Q=S.transmission>0,X=_t&&!!S.anisotropyMap,Te=w&&!!S.clearcoatMap,re=w&&!!S.clearcoatNormalMap,ve=w&&!!S.clearcoatRoughnessMap,Se=O&&!!S.iridescenceMap,te=O&&!!S.iridescenceThicknessMap,de=q&&!!S.sheenColorMap,Ie=q&&!!S.sheenRoughnessMap,be=!!S.specularMap,he=!!S.specularColorMap,Be=!!S.specularIntensityMap,L=Q&&!!S.transmissionMap,ne=Q&&!!S.thicknessMap,oe=!!S.gradientMap,me=!!S.alphaMap,j=S.alphaTest>0,$=!!S.alphaHash,_e=!!S.extensions,Ue=qn;S.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ue=i.toneMapping);let st={shaderID:ie,shaderType:S.type,shaderName:S.name,vertexShader:Je,fragmentShader:Ke,defines:S.defines,customVertexShaderID:Oe,customFragmentShaderID:Z,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Me,batchingColor:Me&&B._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&B.instanceColor!==null,instancingMorph:Ce&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Ai,alphaToCoverage:!!S.alphaToCoverage,map:Ge,matcap:xt,envMap:C,envMapMode:C&&W.mapping,envMapCubeUVHeight:z,aoMap:qe,lightMap:Ne,bumpMap:Pe,normalMap:xe,displacementMap:f&&ht,emissiveMap:ye,normalMapObjectSpace:xe&&S.normalMapType===hh,normalMapTangentSpace:xe&&S.normalMapType===gl,metalnessMap:ke,roughnessMap:Tt,anisotropy:_t,anisotropyMap:X,clearcoat:w,clearcoatMap:Te,clearcoatNormalMap:re,clearcoatRoughnessMap:ve,dispersion:x,iridescence:O,iridescenceMap:Se,iridescenceThicknessMap:te,sheen:q,sheenColorMap:de,sheenRoughnessMap:Ie,specularMap:be,specularColorMap:he,specularIntensityMap:Be,transmission:Q,transmissionMap:L,thicknessMap:ne,gradientMap:oe,opaque:S.transparent===!1&&S.blending===wi&&S.alphaToCoverage===!1,alphaMap:me,alphaTest:j,alphaHash:$,combine:S.combine,mapUv:Ge&&_(S.map.channel),aoMapUv:qe&&_(S.aoMap.channel),lightMapUv:Ne&&_(S.lightMap.channel),bumpMapUv:Pe&&_(S.bumpMap.channel),normalMapUv:xe&&_(S.normalMap.channel),displacementMapUv:ht&&_(S.displacementMap.channel),emissiveMapUv:ye&&_(S.emissiveMap.channel),metalnessMapUv:ke&&_(S.metalnessMap.channel),roughnessMapUv:Tt&&_(S.roughnessMap.channel),anisotropyMapUv:X&&_(S.anisotropyMap.channel),clearcoatMapUv:Te&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:re&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:te&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:de&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&_(S.sheenRoughnessMap.channel),specularMapUv:be&&_(S.specularMap.channel),specularColorMapUv:he&&_(S.specularColorMap.channel),specularIntensityMapUv:Be&&_(S.specularIntensityMap.channel),transmissionMapUv:L&&_(S.transmissionMap.channel),thicknessMapUv:ne&&_(S.thicknessMap.channel),alphaMapUv:me&&_(S.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(xe||_t),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!J.attributes.uv&&(Ge||me),fog:!!G,useFog:S.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pe,skinning:B.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:De,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ue,decodeVideoTexture:Ge&&S.map.isVideoTexture===!0&&Ye.getTransfer(S.map.colorSpace)===tt,decodeVideoTextureEmissive:ye&&S.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(S.emissiveMap.colorSpace)===tt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Rn,flipSided:S.side===Ht,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:_e&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&S.extensions.multiDraw===!0||Me)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return st.vertexUv1s=l.has(1),st.vertexUv2s=l.has(2),st.vertexUv3s=l.has(3),l.clear(),st}function d(S){let v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)v.push(I),v.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(b(v,S),T(v,S),v.push(i.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function b(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function T(S,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let v=g[S.type],I;if(v){let U=In[v];I=Mh.clone(U.uniforms)}else I=S.uniforms;return I}function A(S,v){let I;for(let U=0,B=h.length;U<B;U++){let G=h[U];if(G.cacheKey===v){I=G,++I.usedTimes;break}}return I===void 0&&(I=new bg(i,v,S,r),h.push(I)),I}function E(S){if(--S.usedTimes===0){let v=h.indexOf(S);h[v]=h[h.length-1],h.pop(),S.destroy()}}function R(S){c.remove(S)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:y,acquireProgram:A,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:P}}function Eg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ag(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Gh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Wh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,p,g,_,m){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=_,d.group=m),e++,d}function a(u,f,p,g,_,m){let d=o(u,f,p,g,_,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):t.push(d)}function c(u,f,p,g,_,m){let d=o(u,f,p,g,_,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function l(u,f){t.length>1&&t.sort(u||Ag),n.length>1&&n.sort(f||Gh),s.length>1&&s.sort(f||Gh)}function h(){for(let u=e,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Cg(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Wh,i.set(n,[o])):s>=r.length?(o=new Wh,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Rg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new ze};break;case"SpotLight":t={position:new D,direction:new D,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Ig(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Pg=0;function Lg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Dg(i){let e=new Rg,t=Ig(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let s=new D,r=new rt,o=new rt;function a(l){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,_=0,m=0,d=0,b=0,T=0,y=0,A=0,E=0,R=0;l.sort(Lg);for(let S=0,v=l.length;S<v;S++){let I=l[S],U=I.color,B=I.intensity,G=I.distance,J=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=U.r*B,u+=U.g*B,f+=U.b*B;else if(I.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(I.sh.coefficients[H],B);R++}else if(I.isDirectionalLight){let H=e.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,z=t.get(I);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize=W.mapSize,n.directionalShadow[p]=z,n.directionalShadowMap[p]=J,n.directionalShadowMatrix[p]=I.shadow.matrix,b++}n.directional[p]=H,p++}else if(I.isSpotLight){let H=e.get(I);H.position.setFromMatrixPosition(I.matrixWorld),H.color.copy(U).multiplyScalar(B),H.distance=G,H.coneCos=Math.cos(I.angle),H.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),H.decay=I.decay,n.spot[_]=H;let W=I.shadow;if(I.map&&(n.spotLightMap[A]=I.map,A++,W.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[_]=W.matrix,I.castShadow){let z=t.get(I);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize=W.mapSize,n.spotShadow[_]=z,n.spotShadowMap[_]=J,y++}_++}else if(I.isRectAreaLight){let H=e.get(I);H.color.copy(U).multiplyScalar(B),H.halfWidth.set(I.width*.5,0,0),H.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=H,m++}else if(I.isPointLight){let H=e.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),H.distance=I.distance,H.decay=I.decay,I.castShadow){let W=I.shadow,z=t.get(I);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize=W.mapSize,z.shadowCameraNear=W.camera.near,z.shadowCameraFar=W.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=I.shadow.matrix,T++}n.point[g]=H,g++}else if(I.isHemisphereLight){let H=e.get(I);H.skyColor.copy(I.color).multiplyScalar(B),H.groundColor.copy(I.groundColor).multiplyScalar(B),n.hemi[d]=H,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=le.LTC_FLOAT_1,n.rectAreaLTC2=le.LTC_FLOAT_2):(n.rectAreaLTC1=le.LTC_HALF_1,n.rectAreaLTC2=le.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==d||P.numDirectionalShadows!==b||P.numPointShadows!==T||P.numSpotShadows!==y||P.numSpotMaps!==A||P.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=y+A-E,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,P.directionalLength=p,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=d,P.numDirectionalShadows=b,P.numPointShadows=T,P.numSpotShadows=y,P.numSpotMaps=A,P.numLightProbes=R,n.version=Pg++)}function c(l,h){let u=0,f=0,p=0,g=0,_=0,m=h.matrixWorldInverse;for(let d=0,b=l.length;d<b;d++){let T=l[d];if(T.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(T.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(T.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(T.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(T.width*.5,0,0),y.halfHeight.set(0,T.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(T.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(m),f++}else if(T.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(T.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function Xh(i){let e=new Dg(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Ug(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Xh(i),e.set(s,[a])):r>=o.length?(a=new Xh(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ng=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fg=`uniform sampler2D shadow_pass;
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
}`;function Og(i,e,t){let n=new ps,s=new He,r=new He,o=new et,a=new jr({depthPacking:ch}),c=new eo,l={},h=t.maxTextureSize,u={[zn]:Ht,[Ht]:zn,[Rn]:Rn},f=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:Ng,fragmentShader:Fg}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new $t;g.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ct(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ar;let d=this.type;this.render=function(E,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let S=i.getRenderTarget(),v=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Xn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let B=d!==Cn&&this.type===Cn,G=d===Cn&&this.type!==Cn;for(let J=0,H=E.length;J<H;J++){let W=E[J],z=W.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let ie=z.getFrameExtents();if(s.multiply(ie),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ie.x),s.x=r.x*ie.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ie.y),s.y=r.y*ie.y,z.mapSize.y=r.y)),z.map===null||B===!0||G===!0){let se=this.type!==Cn?{minFilter:Zt,magFilter:Zt}:{};z.map!==null&&z.map.dispose(),z.map=new En(s.x,s.y,se),z.map.texture.name=W.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let ae=z.getViewportCount();for(let se=0;se<ae;se++){let De=z.getViewport(se);o.set(r.x*De.x,r.y*De.y,r.x*De.z,r.y*De.w),U.viewport(o),z.updateMatrices(W,se),n=z.getFrustum(),y(R,P,z.camera,W,this.type)}z.isPointLightShadow!==!0&&this.type===Cn&&b(z,P),z.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(S,v,I)};function b(E,R){let P=e.update(_);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new En(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(R,null,P,f,_,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(R,null,P,p,_,null)}function T(E,R,P,S){let v=null,I=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)v=I;else if(v=P.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let U=v.uuid,B=R.uuid,G=l[U];G===void 0&&(G={},l[U]=G);let J=G[B];J===void 0&&(J=v.clone(),G[B]=J,R.addEventListener("dispose",A)),v=J}if(v.visible=R.visible,v.wireframe=R.wireframe,S===Cn?v.side=R.shadowSide!==null?R.shadowSide:R.side:v.side=R.shadowSide!==null?R.shadowSide:u[R.side],v.alphaMap=R.alphaMap,v.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,v.map=R.map,v.clipShadows=R.clipShadows,v.clippingPlanes=R.clippingPlanes,v.clipIntersection=R.clipIntersection,v.displacementMap=R.displacementMap,v.displacementScale=R.displacementScale,v.displacementBias=R.displacementBias,v.wireframeLinewidth=R.wireframeLinewidth,v.linewidth=R.linewidth,P.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let U=i.properties.get(v);U.light=P}return v}function y(E,R,P,S,v){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&v===Cn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);let B=e.update(E),G=E.material;if(Array.isArray(G)){let J=B.groups;for(let H=0,W=J.length;H<W;H++){let z=J[H],ie=G[z.materialIndex];if(ie&&ie.visible){let ae=T(E,ie,S,v);E.onBeforeShadow(i,E,R,P,B,ae,z),i.renderBufferDirect(P,null,B,ae,E,z),E.onAfterShadow(i,E,R,P,B,ae,z)}}}else if(G.visible){let J=T(E,G,S,v);E.onBeforeShadow(i,E,R,P,B,J,null),i.renderBufferDirect(P,null,B,J,E,null),E.onAfterShadow(i,E,R,P,B,J,null)}}let U=E.children;for(let B=0,G=U.length;B<G;B++)y(U[B],R,P,S,v)}function A(E){E.target.removeEventListener("dispose",A);for(let P in l){let S=l[P],v=E.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}var Bg={[fo]:po,[mo]:xo,[go]:yo,[Ei]:_o,[po]:fo,[xo]:mo,[yo]:go,[_o]:Ei};function zg(i,e){function t(){let L=!1,ne=new et,oe=null,me=new et(0,0,0,0);return{setMask:function(j){oe!==j&&!L&&(i.colorMask(j,j,j,j),oe=j)},setLocked:function(j){L=j},setClear:function(j,$,_e,Ue,st){st===!0&&(j*=Ue,$*=Ue,_e*=Ue),ne.set(j,$,_e,Ue),me.equals(ne)===!1&&(i.clearColor(j,$,_e,Ue),me.copy(ne))},reset:function(){L=!1,oe=null,me.set(-1,0,0,0)}}}function n(){let L=!1,ne=!1,oe=null,me=null,j=null;return{setReversed:function($){if(ne!==$){let _e=e.get("EXT_clip_control");$?_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.ZERO_TO_ONE_EXT):_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.NEGATIVE_ONE_TO_ONE_EXT),ne=$;let Ue=j;j=null,this.setClear(Ue)}},getReversed:function(){return ne},setTest:function($){$?K(i.DEPTH_TEST):pe(i.DEPTH_TEST)},setMask:function($){oe!==$&&!L&&(i.depthMask($),oe=$)},setFunc:function($){if(ne&&($=Bg[$]),me!==$){switch($){case fo:i.depthFunc(i.NEVER);break;case po:i.depthFunc(i.ALWAYS);break;case mo:i.depthFunc(i.LESS);break;case Ei:i.depthFunc(i.LEQUAL);break;case go:i.depthFunc(i.EQUAL);break;case _o:i.depthFunc(i.GEQUAL);break;case xo:i.depthFunc(i.GREATER);break;case yo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=$}},setLocked:function($){L=$},setClear:function($){j!==$&&(ne&&($=1-$),i.clearDepth($),j=$)},reset:function(){L=!1,oe=null,me=null,j=null,ne=!1}}}function s(){let L=!1,ne=null,oe=null,me=null,j=null,$=null,_e=null,Ue=null,st=null;return{setTest:function(Qe){L||(Qe?K(i.STENCIL_TEST):pe(i.STENCIL_TEST))},setMask:function(Qe){ne!==Qe&&!L&&(i.stencilMask(Qe),ne=Qe)},setFunc:function(Qe,Ln,Tn){(oe!==Qe||me!==Ln||j!==Tn)&&(i.stencilFunc(Qe,Ln,Tn),oe=Qe,me=Ln,j=Tn)},setOp:function(Qe,Ln,Tn){($!==Qe||_e!==Ln||Ue!==Tn)&&(i.stencilOp(Qe,Ln,Tn),$=Qe,_e=Ln,Ue=Tn)},setLocked:function(Qe){L=Qe},setClear:function(Qe){st!==Qe&&(i.clearStencil(Qe),st=Qe)},reset:function(){L=!1,ne=null,oe=null,me=null,j=null,$=null,_e=null,Ue=null,st=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,b=null,T=null,y=null,A=null,E=null,R=new ze(0,0,0),P=0,S=!1,v=null,I=null,U=null,B=null,G=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,W=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(z)[1]),H=W>=1):z.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),H=W>=2);let ie=null,ae={},se=i.getParameter(i.SCISSOR_BOX),De=i.getParameter(i.VIEWPORT),Je=new et().fromArray(se),Ke=new et().fromArray(De);function Oe(L,ne,oe,me){let j=new Uint8Array(4),$=i.createTexture();i.bindTexture(L,$),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let _e=0;_e<oe;_e++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,j):i.texImage2D(ne+_e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,j);return $}let Z={};Z[i.TEXTURE_2D]=Oe(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=Oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=Oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=Oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(Ei),Pe(!1),xe(il),K(i.CULL_FACE),qe(Xn);function K(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function pe(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Ce(L,ne){return u[L]!==ne?(i.bindFramebuffer(L,ne),u[L]=ne,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ne),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ne),!0):!1}function Me(L,ne){let oe=p,me=!1;if(L){oe=f.get(ne),oe===void 0&&(oe=[],f.set(ne,oe));let j=L.textures;if(oe.length!==j.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let $=0,_e=j.length;$<_e;$++)oe[$]=i.COLOR_ATTACHMENT0+$;oe.length=j.length,me=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,me=!0);me&&i.drawBuffers(oe)}function Ge(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let xt={[li]:i.FUNC_ADD,[Nc]:i.FUNC_SUBTRACT,[Fc]:i.FUNC_REVERSE_SUBTRACT};xt[Oc]=i.MIN,xt[Bc]=i.MAX;let C={[zc]:i.ZERO,[kc]:i.ONE,[Vc]:i.SRC_COLOR,[Vr]:i.SRC_ALPHA,[Yc]:i.SRC_ALPHA_SATURATE,[Xc]:i.DST_COLOR,[Gc]:i.DST_ALPHA,[Hc]:i.ONE_MINUS_SRC_COLOR,[Hr]:i.ONE_MINUS_SRC_ALPHA,[qc]:i.ONE_MINUS_DST_COLOR,[Wc]:i.ONE_MINUS_DST_ALPHA,[Zc]:i.CONSTANT_COLOR,[Jc]:i.ONE_MINUS_CONSTANT_COLOR,[$c]:i.CONSTANT_ALPHA,[Kc]:i.ONE_MINUS_CONSTANT_ALPHA};function qe(L,ne,oe,me,j,$,_e,Ue,st,Qe){if(L===Xn){_===!0&&(pe(i.BLEND),_=!1);return}if(_===!1&&(K(i.BLEND),_=!0),L!==Uc){if(L!==m||Qe!==S){if((d!==li||y!==li)&&(i.blendEquation(i.FUNC_ADD),d=li,y=li),Qe)switch(L){case wi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sl:i.blendFunc(i.ONE,i.ONE);break;case rl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ol:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case rl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ol:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}b=null,T=null,A=null,E=null,R.set(0,0,0),P=0,m=L,S=Qe}return}j=j||ne,$=$||oe,_e=_e||me,(ne!==d||j!==y)&&(i.blendEquationSeparate(xt[ne],xt[j]),d=ne,y=j),(oe!==b||me!==T||$!==A||_e!==E)&&(i.blendFuncSeparate(C[oe],C[me],C[$],C[_e]),b=oe,T=me,A=$,E=_e),(Ue.equals(R)===!1||st!==P)&&(i.blendColor(Ue.r,Ue.g,Ue.b,st),R.copy(Ue),P=st),m=L,S=!1}function Ne(L,ne){L.side===Rn?pe(i.CULL_FACE):K(i.CULL_FACE);let oe=L.side===Ht;ne&&(oe=!oe),Pe(oe),L.blending===wi&&L.transparent===!1?qe(Xn):qe(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let me=L.stencilWrite;a.setTest(me),me&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ye(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(L){v!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),v=L)}function xe(L){L!==Pc?(K(i.CULL_FACE),L!==I&&(L===il?i.cullFace(i.BACK):L===Lc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pe(i.CULL_FACE),I=L}function ht(L){L!==U&&(H&&i.lineWidth(L),U=L)}function ye(L,ne,oe){L?(K(i.POLYGON_OFFSET_FILL),(B!==ne||G!==oe)&&(i.polygonOffset(ne,oe),B=ne,G=oe)):pe(i.POLYGON_OFFSET_FILL)}function ke(L){L?K(i.SCISSOR_TEST):pe(i.SCISSOR_TEST)}function Tt(L){L===void 0&&(L=i.TEXTURE0+J-1),ie!==L&&(i.activeTexture(L),ie=L)}function _t(L,ne,oe){oe===void 0&&(ie===null?oe=i.TEXTURE0+J-1:oe=ie);let me=ae[oe];me===void 0&&(me={type:void 0,texture:void 0},ae[oe]=me),(me.type!==L||me.texture!==ne)&&(ie!==oe&&(i.activeTexture(oe),ie=oe),i.bindTexture(L,ne||Z[L]),me.type=L,me.texture=ne)}function w(){let L=ae[ie];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function O(){try{i.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(){try{i.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{i.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Te(){try{i.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function re(){try{i.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ve(){try{i.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Se(){try{i.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function te(){try{i.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function de(L){Je.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Je.copy(L))}function Ie(L){Ke.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Ke.copy(L))}function be(L,ne){let oe=l.get(ne);oe===void 0&&(oe=new WeakMap,l.set(ne,oe));let me=oe.get(L);me===void 0&&(me=i.getUniformBlockIndex(ne,L.name),oe.set(L,me))}function he(L,ne){let me=l.get(ne).get(L);c.get(ne)!==me&&(i.uniformBlockBinding(ne,me,L.__bindingPointIndex),c.set(ne,me))}function Be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ie=null,ae={},u={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,b=null,T=null,y=null,A=null,E=null,R=new ze(0,0,0),P=0,S=!1,v=null,I=null,U=null,B=null,G=null,Je.set(0,0,i.canvas.width,i.canvas.height),Ke.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:pe,bindFramebuffer:Ce,drawBuffers:Me,useProgram:Ge,setBlending:qe,setMaterial:Ne,setFlipSided:Pe,setCullFace:xe,setLineWidth:ht,setPolygonOffset:ye,setScissorTest:ke,activeTexture:Tt,bindTexture:_t,unbindTexture:w,compressedTexImage2D:x,compressedTexImage3D:O,texImage2D:Se,texImage3D:te,updateUBOMapping:be,uniformBlockBinding:he,texStorage2D:re,texStorage3D:ve,texSubImage2D:q,texSubImage3D:Q,compressedTexSubImage2D:X,compressedTexSubImage3D:Te,scissor:de,viewport:Ie,reset:Be}}function kg(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new He,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,x){return p?new OffscreenCanvas(w,x):Xs("canvas")}function _(w,x,O){let q=1,Q=_t(w);if((Q.width>O||Q.height>O)&&(q=O/Math.max(Q.width,Q.height)),q<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let X=Math.floor(q*Q.width),Te=Math.floor(q*Q.height);u===void 0&&(u=g(X,Te));let re=x?g(X,Te):u;return re.width=X,re.height=Te,re.getContext("2d").drawImage(w,0,0,X,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+X+"x"+Te+")."),re}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),w;return w}function m(w){return w.generateMipmaps}function d(w){i.generateMipmap(w)}function b(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(w,x,O,q,Q=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let X=x;if(x===i.RED&&(O===i.FLOAT&&(X=i.R32F),O===i.HALF_FLOAT&&(X=i.R16F),O===i.UNSIGNED_BYTE&&(X=i.R8)),x===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.R8UI),O===i.UNSIGNED_SHORT&&(X=i.R16UI),O===i.UNSIGNED_INT&&(X=i.R32UI),O===i.BYTE&&(X=i.R8I),O===i.SHORT&&(X=i.R16I),O===i.INT&&(X=i.R32I)),x===i.RG&&(O===i.FLOAT&&(X=i.RG32F),O===i.HALF_FLOAT&&(X=i.RG16F),O===i.UNSIGNED_BYTE&&(X=i.RG8)),x===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.RG8UI),O===i.UNSIGNED_SHORT&&(X=i.RG16UI),O===i.UNSIGNED_INT&&(X=i.RG32UI),O===i.BYTE&&(X=i.RG8I),O===i.SHORT&&(X=i.RG16I),O===i.INT&&(X=i.RG32I)),x===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.RGB8UI),O===i.UNSIGNED_SHORT&&(X=i.RGB16UI),O===i.UNSIGNED_INT&&(X=i.RGB32UI),O===i.BYTE&&(X=i.RGB8I),O===i.SHORT&&(X=i.RGB16I),O===i.INT&&(X=i.RGB32I)),x===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),O===i.UNSIGNED_INT&&(X=i.RGBA32UI),O===i.BYTE&&(X=i.RGBA8I),O===i.SHORT&&(X=i.RGBA16I),O===i.INT&&(X=i.RGBA32I)),x===i.RGB&&(O===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),x===i.RGBA){let Te=Q?Gs:Ye.getTransfer(q);O===i.FLOAT&&(X=i.RGBA32F),O===i.HALF_FLOAT&&(X=i.RGBA16F),O===i.UNSIGNED_BYTE&&(X=Te===tt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function y(w,x){let O;return w?x===null||x===pi||x===ys?O=i.DEPTH24_STENCIL8:x===bn?O=i.DEPTH32F_STENCIL8:x===_s&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===pi||x===ys?O=i.DEPTH_COMPONENT24:x===bn?O=i.DEPTH_COMPONENT32F:x===_s&&(O=i.DEPTH_COMPONENT16),O}function A(w,x){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==Zt&&w.minFilter!==yn?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function E(w){let x=w.target;x.removeEventListener("dispose",E),P(x),x.isVideoTexture&&h.delete(x)}function R(w){let x=w.target;x.removeEventListener("dispose",R),v(x)}function P(w){let x=n.get(w);if(x.__webglInit===void 0)return;let O=w.source,q=f.get(O);if(q){let Q=q[x.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(w),Object.keys(q).length===0&&f.delete(O)}n.remove(w)}function S(w){let x=n.get(w);i.deleteTexture(x.__webglTexture);let O=w.source,q=f.get(O);delete q[x.__cacheKey],o.memory.textures--}function v(w){let x=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(x.__webglFramebuffer[q]))for(let Q=0;Q<x.__webglFramebuffer[q].length;Q++)i.deleteFramebuffer(x.__webglFramebuffer[q][Q]);else i.deleteFramebuffer(x.__webglFramebuffer[q]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[q])}else{if(Array.isArray(x.__webglFramebuffer))for(let q=0;q<x.__webglFramebuffer.length;q++)i.deleteFramebuffer(x.__webglFramebuffer[q]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let q=0;q<x.__webglColorRenderbuffer.length;q++)x.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[q]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let O=w.textures;for(let q=0,Q=O.length;q<Q;q++){let X=n.get(O[q]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove(O[q])}n.remove(w)}let I=0;function U(){I=0}function B(){let w=I;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),I+=1,w}function G(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function J(w,x){let O=n.get(w);if(w.isVideoTexture&&ke(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&O.__version!==w.version){let q=w.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(O,w,x);return}}else w.isExternalTexture&&(O.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+x)}function H(w,x){let O=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){Z(O,w,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+x)}function W(w,x){let O=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){Z(O,w,x);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+x)}function z(w,x){let O=n.get(w);if(w.version>0&&O.__version!==w.version){K(O,w,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+x)}let ie={[Gr]:i.REPEAT,[ai]:i.CLAMP_TO_EDGE,[Wr]:i.MIRRORED_REPEAT},ae={[Zt]:i.NEAREST,[ah]:i.NEAREST_MIPMAP_NEAREST,[cr]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[So]:i.LINEAR_MIPMAP_NEAREST,[fi]:i.LINEAR_MIPMAP_LINEAR},se={[uh]:i.NEVER,[_h]:i.ALWAYS,[dh]:i.LESS,[_l]:i.LEQUAL,[fh]:i.EQUAL,[gh]:i.GEQUAL,[ph]:i.GREATER,[mh]:i.NOTEQUAL};function De(w,x){if(x.type===bn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===yn||x.magFilter===So||x.magFilter===cr||x.magFilter===fi||x.minFilter===yn||x.minFilter===So||x.minFilter===cr||x.minFilter===fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,ie[x.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,ie[x.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,ie[x.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ae[x.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ae[x.minFilter]),x.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,se[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Zt||x.minFilter!==cr&&x.minFilter!==fi||x.type===bn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Je(w,x){let O=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",E));let q=x.source,Q=f.get(q);Q===void 0&&(Q={},f.set(q,Q));let X=G(x);if(X!==w.__cacheKey){Q[X]===void 0&&(Q[X]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),Q[X].usedTimes++;let Te=Q[w.__cacheKey];Te!==void 0&&(Q[w.__cacheKey].usedTimes--,Te.usedTimes===0&&S(x)),w.__cacheKey=X,w.__webglTexture=Q[X].texture}return O}function Ke(w,x,O){return Math.floor(Math.floor(w/O)/x)}function Oe(w,x,O,q){let X=w.updateRanges;if(X.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,O,q,x.data);else{X.sort((te,de)=>te.start-de.start);let Te=0;for(let te=1;te<X.length;te++){let de=X[Te],Ie=X[te],be=de.start+de.count,he=Ke(Ie.start,x.width,4),Be=Ke(de.start,x.width,4);Ie.start<=be+1&&he===Be&&Ke(Ie.start+Ie.count-1,x.width,4)===he?de.count=Math.max(de.count,Ie.start+Ie.count-de.start):(++Te,X[Te]=Ie)}X.length=Te+1;let re=i.getParameter(i.UNPACK_ROW_LENGTH),ve=i.getParameter(i.UNPACK_SKIP_PIXELS),Se=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let te=0,de=X.length;te<de;te++){let Ie=X[te],be=Math.floor(Ie.start/4),he=Math.ceil(Ie.count/4),Be=be%x.width,L=Math.floor(be/x.width),ne=he,oe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Be),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),t.texSubImage2D(i.TEXTURE_2D,0,Be,L,ne,oe,O,q,x.data)}w.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,re),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),i.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function Z(w,x,O){let q=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(q=i.TEXTURE_3D);let Q=Je(w,x),X=x.source;t.bindTexture(q,w.__webglTexture,i.TEXTURE0+O);let Te=n.get(X);if(X.version!==Te.__version||Q===!0){t.activeTexture(i.TEXTURE0+O);let re=Ye.getPrimaries(Ye.workingColorSpace),ve=x.colorSpace===Yn?null:Ye.getPrimaries(x.colorSpace),Se=x.colorSpace===Yn||re===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let te=_(x.image,!1,s.maxTextureSize);te=Tt(x,te);let de=r.convert(x.format,x.colorSpace),Ie=r.convert(x.type),be=T(x.internalFormat,de,Ie,x.colorSpace,x.isVideoTexture);De(q,x);let he,Be=x.mipmaps,L=x.isVideoTexture!==!0,ne=Te.__version===void 0||Q===!0,oe=X.dataReady,me=A(x,te);if(x.isDepthTexture)be=y(x.format===vs,x.type),ne&&(L?t.texStorage2D(i.TEXTURE_2D,1,be,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,be,te.width,te.height,0,de,Ie,null));else if(x.isDataTexture)if(Be.length>0){L&&ne&&t.texStorage2D(i.TEXTURE_2D,me,be,Be[0].width,Be[0].height);for(let j=0,$=Be.length;j<$;j++)he=Be[j],L?oe&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,he.width,he.height,de,Ie,he.data):t.texImage2D(i.TEXTURE_2D,j,be,he.width,he.height,0,de,Ie,he.data);x.generateMipmaps=!1}else L?(ne&&t.texStorage2D(i.TEXTURE_2D,me,be,te.width,te.height),oe&&Oe(x,te,de,Ie)):t.texImage2D(i.TEXTURE_2D,0,be,te.width,te.height,0,de,Ie,te.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){L&&ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,be,Be[0].width,Be[0].height,te.depth);for(let j=0,$=Be.length;j<$;j++)if(he=Be[j],x.format!==un)if(de!==null)if(L){if(oe)if(x.layerUpdates.size>0){let _e=bl(he.width,he.height,x.format,x.type);for(let Ue of x.layerUpdates){let st=he.data.subarray(Ue*_e/he.data.BYTES_PER_ELEMENT,(Ue+1)*_e/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,Ue,he.width,he.height,1,de,st)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,he.width,he.height,te.depth,de,he.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,be,he.width,he.height,te.depth,0,he.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,he.width,he.height,te.depth,de,Ie,he.data):t.texImage3D(i.TEXTURE_2D_ARRAY,j,be,he.width,he.height,te.depth,0,de,Ie,he.data)}else{L&&ne&&t.texStorage2D(i.TEXTURE_2D,me,be,Be[0].width,Be[0].height);for(let j=0,$=Be.length;j<$;j++)he=Be[j],x.format!==un?de!==null?L?oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,he.width,he.height,de,he.data):t.compressedTexImage2D(i.TEXTURE_2D,j,be,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?oe&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,he.width,he.height,de,Ie,he.data):t.texImage2D(i.TEXTURE_2D,j,be,he.width,he.height,0,de,Ie,he.data)}else if(x.isDataArrayTexture)if(L){if(ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,be,te.width,te.height,te.depth),oe)if(x.layerUpdates.size>0){let j=bl(te.width,te.height,x.format,x.type);for(let $ of x.layerUpdates){let _e=te.data.subarray($*j/te.data.BYTES_PER_ELEMENT,($+1)*j/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,te.width,te.height,1,de,Ie,_e)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,de,Ie,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,be,te.width,te.height,te.depth,0,de,Ie,te.data);else if(x.isData3DTexture)L?(ne&&t.texStorage3D(i.TEXTURE_3D,me,be,te.width,te.height,te.depth),oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,de,Ie,te.data)):t.texImage3D(i.TEXTURE_3D,0,be,te.width,te.height,te.depth,0,de,Ie,te.data);else if(x.isFramebufferTexture){if(ne)if(L)t.texStorage2D(i.TEXTURE_2D,me,be,te.width,te.height);else{let j=te.width,$=te.height;for(let _e=0;_e<me;_e++)t.texImage2D(i.TEXTURE_2D,_e,be,j,$,0,de,Ie,null),j>>=1,$>>=1}}else if(Be.length>0){if(L&&ne){let j=_t(Be[0]);t.texStorage2D(i.TEXTURE_2D,me,be,j.width,j.height)}for(let j=0,$=Be.length;j<$;j++)he=Be[j],L?oe&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,de,Ie,he):t.texImage2D(i.TEXTURE_2D,j,be,de,Ie,he);x.generateMipmaps=!1}else if(L){if(ne){let j=_t(te);t.texStorage2D(i.TEXTURE_2D,me,be,j.width,j.height)}oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de,Ie,te)}else t.texImage2D(i.TEXTURE_2D,0,be,de,Ie,te);m(x)&&d(q),Te.__version=X.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function K(w,x,O){if(x.image.length!==6)return;let q=Je(w,x),Q=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+O);let X=n.get(Q);if(Q.version!==X.__version||q===!0){t.activeTexture(i.TEXTURE0+O);let Te=Ye.getPrimaries(Ye.workingColorSpace),re=x.colorSpace===Yn?null:Ye.getPrimaries(x.colorSpace),ve=x.colorSpace===Yn||Te===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let Se=x.isCompressedTexture||x.image[0].isCompressedTexture,te=x.image[0]&&x.image[0].isDataTexture,de=[];for(let $=0;$<6;$++)!Se&&!te?de[$]=_(x.image[$],!0,s.maxCubemapSize):de[$]=te?x.image[$].image:x.image[$],de[$]=Tt(x,de[$]);let Ie=de[0],be=r.convert(x.format,x.colorSpace),he=r.convert(x.type),Be=T(x.internalFormat,be,he,x.colorSpace),L=x.isVideoTexture!==!0,ne=X.__version===void 0||q===!0,oe=Q.dataReady,me=A(x,Ie);De(i.TEXTURE_CUBE_MAP,x);let j;if(Se){L&&ne&&t.texStorage2D(i.TEXTURE_CUBE_MAP,me,Be,Ie.width,Ie.height);for(let $=0;$<6;$++){j=de[$].mipmaps;for(let _e=0;_e<j.length;_e++){let Ue=j[_e];x.format!==un?be!==null?L?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,_e,0,0,Ue.width,Ue.height,be,Ue.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,_e,Be,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,_e,0,0,Ue.width,Ue.height,be,he,Ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,_e,Be,Ue.width,Ue.height,0,be,he,Ue.data)}}}else{if(j=x.mipmaps,L&&ne){j.length>0&&me++;let $=_t(de[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,me,Be,$.width,$.height)}for(let $=0;$<6;$++)if(te){L?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,de[$].width,de[$].height,be,he,de[$].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Be,de[$].width,de[$].height,0,be,he,de[$].data);for(let _e=0;_e<j.length;_e++){let st=j[_e].image[$].image;L?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,_e+1,0,0,st.width,st.height,be,he,st.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,_e+1,Be,st.width,st.height,0,be,he,st.data)}}else{L?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,be,he,de[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Be,be,he,de[$]);for(let _e=0;_e<j.length;_e++){let Ue=j[_e];L?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,_e+1,0,0,be,he,Ue.image[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,_e+1,Be,be,he,Ue.image[$])}}}m(x)&&d(i.TEXTURE_CUBE_MAP),X.__version=Q.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function pe(w,x,O,q,Q,X){let Te=r.convert(O.format,O.colorSpace),re=r.convert(O.type),ve=T(O.internalFormat,Te,re,O.colorSpace),Se=n.get(x),te=n.get(O);if(te.__renderTarget=x,!Se.__hasExternalTextures){let de=Math.max(1,x.width>>X),Ie=Math.max(1,x.height>>X);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,X,ve,de,Ie,x.depth,0,Te,re,null):t.texImage2D(Q,X,ve,de,Ie,0,Te,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),ye(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,Q,te.__webglTexture,0,ht(x)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,Q,te.__webglTexture,X),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(w,x,O){if(i.bindRenderbuffer(i.RENDERBUFFER,w),x.depthBuffer){let q=x.depthTexture,Q=q&&q.isDepthTexture?q.type:null,X=y(x.stencilBuffer,Q),Te=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=ht(x);ye(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,X,x.width,x.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,re,X,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,X,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,w)}else{let q=x.textures;for(let Q=0;Q<q.length;Q++){let X=q[Q],Te=r.convert(X.format,X.colorSpace),re=r.convert(X.type),ve=T(X.internalFormat,Te,re,X.colorSpace),Se=ht(x);O&&ye(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,ve,x.width,x.height):ye(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se,ve,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ve,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(w,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(x.depthTexture);q.__renderTarget=x,(!q.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),J(x.depthTexture,0);let Q=q.__webglTexture,X=ht(x);if(x.depthTexture.format===as)ye(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(x.depthTexture.format===vs)ye(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ge(w){let x=n.get(w),O=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let q=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),q){let Q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,q.removeEventListener("dispose",Q)};q.addEventListener("dispose",Q),x.__depthDisposeCallback=Q}x.__boundDepthTexture=q}if(w.depthTexture&&!x.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let q=w.texture.mipmaps;q&&q.length>0?Me(x.__webglFramebuffer[0],w):Me(x.__webglFramebuffer,w)}else if(O){x.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[q]),x.__webglDepthbuffer[q]===void 0)x.__webglDepthbuffer[q]=i.createRenderbuffer(),Ce(x.__webglDepthbuffer[q],w,!1);else{let Q=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=x.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,X)}}else{let q=w.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Ce(x.__webglDepthbuffer,w,!1);else{let Q=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,X)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(w,x,O){let q=n.get(w);x!==void 0&&pe(q.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Ge(w)}function C(w){let x=w.texture,O=n.get(w),q=n.get(x);w.addEventListener("dispose",R);let Q=w.textures,X=w.isWebGLCubeRenderTarget===!0,Te=Q.length>1;if(Te||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=x.version,o.memory.textures++),X){O.__webglFramebuffer=[];for(let re=0;re<6;re++)if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer[re]=[];for(let ve=0;ve<x.mipmaps.length;ve++)O.__webglFramebuffer[re][ve]=i.createFramebuffer()}else O.__webglFramebuffer[re]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer=[];for(let re=0;re<x.mipmaps.length;re++)O.__webglFramebuffer[re]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Te)for(let re=0,ve=Q.length;re<ve;re++){let Se=n.get(Q[re]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&ye(w)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let re=0;re<Q.length;re++){let ve=Q[re];O.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[re]);let Se=r.convert(ve.format,ve.colorSpace),te=r.convert(ve.type),de=T(ve.internalFormat,Se,te,ve.colorSpace,w.isXRRenderTarget===!0),Ie=ht(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,de,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,O.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Ce(O.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),De(i.TEXTURE_CUBE_MAP,x);for(let re=0;re<6;re++)if(x.mipmaps&&x.mipmaps.length>0)for(let ve=0;ve<x.mipmaps.length;ve++)pe(O.__webglFramebuffer[re][ve],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ve);else pe(O.__webglFramebuffer[re],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);m(x)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let re=0,ve=Q.length;re<ve;re++){let Se=Q[re],te=n.get(Se),de=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(de=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,te.__webglTexture),De(de,Se),pe(O.__webglFramebuffer,w,Se,i.COLOR_ATTACHMENT0+re,de,0),m(Se)&&d(de)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(re=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,q.__webglTexture),De(re,x),x.mipmaps&&x.mipmaps.length>0)for(let ve=0;ve<x.mipmaps.length;ve++)pe(O.__webglFramebuffer[ve],w,x,i.COLOR_ATTACHMENT0,re,ve);else pe(O.__webglFramebuffer,w,x,i.COLOR_ATTACHMENT0,re,0);m(x)&&d(re),t.unbindTexture()}w.depthBuffer&&Ge(w)}function qe(w){let x=w.textures;for(let O=0,q=x.length;O<q;O++){let Q=x[O];if(m(Q)){let X=b(w),Te=n.get(Q).__webglTexture;t.bindTexture(X,Te),d(X),t.unbindTexture()}}}let Ne=[],Pe=[];function xe(w){if(w.samples>0){if(ye(w)===!1){let x=w.textures,O=w.width,q=w.height,Q=i.COLOR_BUFFER_BIT,X=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(w),re=x.length>1;if(re)for(let Se=0;Se<x.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);let ve=w.texture.mipmaps;ve&&ve.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Se=0;Se<x.length;Se++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Se]);let te=n.get(x[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,O,q,0,0,O,q,Q,i.NEAREST),c===!0&&(Ne.length=0,Pe.length=0,Ne.push(i.COLOR_ATTACHMENT0+Se),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Ne.push(X),Pe.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Pe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let Se=0;Se<x.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Se]);let te=n.get(x[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,te,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){let x=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ht(w){return Math.min(s.maxSamples,w.samples)}function ye(w){let x=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ke(w){let x=o.render.frame;h.get(w)!==x&&(h.set(w,x),w.update())}function Tt(w,x){let O=w.colorSpace,q=w.format,Q=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||O!==Ai&&O!==Yn&&(Ye.getTransfer(O)===tt?(q!==un||Q!==Sn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),x}function _t(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=U,this.setTexture2D=J,this.setTexture2DArray=H,this.setTexture3D=W,this.setTextureCube=z,this.rebindTextures=xt,this.setupRenderTarget=C,this.updateRenderTargetMipmap=qe,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ye}function Vg(i,e){function t(n,s=Yn){let r,o=Ye.getTransfer(s);if(n===Sn)return i.UNSIGNED_BYTE;if(n===To)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ul)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===cl)return i.BYTE;if(n===hl)return i.SHORT;if(n===_s)return i.UNSIGNED_SHORT;if(n===bo)return i.INT;if(n===pi)return i.UNSIGNED_INT;if(n===bn)return i.FLOAT;if(n===xs)return i.HALF_FLOAT;if(n===fl)return i.ALPHA;if(n===pl)return i.RGB;if(n===un)return i.RGBA;if(n===as)return i.DEPTH_COMPONENT;if(n===vs)return i.DEPTH_STENCIL;if(n===Eo)return i.RED;if(n===Ao)return i.RED_INTEGER;if(n===ml)return i.RG;if(n===Co)return i.RG_INTEGER;if(n===Ro)return i.RGBA_INTEGER;if(n===hr||n===ur||n===dr||n===fr)if(o===tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Io||n===Po||n===Lo||n===Do)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Io)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Po)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Lo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Do)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Uo||n===No||n===Fo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Uo||n===No)return o===tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fo)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Oo||n===Bo||n===zo||n===ko||n===Vo||n===Ho||n===Go||n===Wo||n===Xo||n===qo||n===Yo||n===Zo||n===Jo||n===$o)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Oo)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bo)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zo)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ko)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vo)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ho)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Go)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wo)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xo)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qo)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yo)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zo)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jo)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$o)return o===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ko||n===Qo||n===jo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ko)return o===tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ea||n===ta||n===na||n===ia)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ea)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ta)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ia)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Hg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gg=`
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

}`,Fl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new er(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mn({vertexShader:Hg,fragmentShader:Gg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new Vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ol=class extends kn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,g=null,_=typeof XRWebGLBinding<"u",m=new Fl,d={},b=t.getContextAttributes(),T=null,y=null,A=[],E=[],R=new He,P=null,S=new Pt;S.viewport=new et;let v=new Pt;v.viewport=new et;let I=[S,v],U=new uo,B=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let K=A[Z];return K===void 0&&(K=new us,A[Z]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Z){let K=A[Z];return K===void 0&&(K=new us,A[Z]=K),K.getGripSpace()},this.getHand=function(Z){let K=A[Z];return K===void 0&&(K=new us,A[Z]=K),K.getHandSpace()};function J(Z){let K=E.indexOf(Z.inputSource);if(K===-1)return;let pe=A[K];pe!==void 0&&(pe.update(Z.inputSource,Z.frame,l||o),pe.dispatchEvent({type:Z.type,data:Z.inputSource}))}function H(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",W);for(let Z=0;Z<A.length;Z++){let K=E[Z];K!==null&&(E[Z]=null,A[Z].disconnect(K))}B=null,G=null,m.reset();for(let Z in d)delete d[Z];e.setRenderTarget(T),p=null,f=null,u=null,s=null,y=null,Oe.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",H),s.addEventListener("inputsourceschange",W),b.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,Ce=null,Me=null;b.depth&&(Me=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=b.stencil?vs:as,Ce=b.stencil?ys:pi);let Ge={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ge),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new En(f.textureWidth,f.textureHeight,{format:un,type:Sn,depthTexture:new js(f.textureWidth,f.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let pe={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new En(p.framebufferWidth,p.framebufferHeight,{format:un,type:Sn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Oe.setContext(s),Oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(Z){for(let K=0;K<Z.removed.length;K++){let pe=Z.removed[K],Ce=E.indexOf(pe);Ce>=0&&(E[Ce]=null,A[Ce].disconnect(pe))}for(let K=0;K<Z.added.length;K++){let pe=Z.added[K],Ce=E.indexOf(pe);if(Ce===-1){for(let Ge=0;Ge<A.length;Ge++)if(Ge>=E.length){E.push(pe),Ce=Ge;break}else if(E[Ge]===null){E[Ge]=pe,Ce=Ge;break}if(Ce===-1)break}let Me=A[Ce];Me&&Me.connect(pe)}}let z=new D,ie=new D;function ae(Z,K,pe){z.setFromMatrixPosition(K.matrixWorld),ie.setFromMatrixPosition(pe.matrixWorld);let Ce=z.distanceTo(ie),Me=K.projectionMatrix.elements,Ge=pe.projectionMatrix.elements,xt=Me[14]/(Me[10]-1),C=Me[14]/(Me[10]+1),qe=(Me[9]+1)/Me[5],Ne=(Me[9]-1)/Me[5],Pe=(Me[8]-1)/Me[0],xe=(Ge[8]+1)/Ge[0],ht=xt*Pe,ye=xt*xe,ke=Ce/(-Pe+xe),Tt=ke*-Pe;if(K.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Tt),Z.translateZ(ke),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Me[10]===-1)Z.projectionMatrix.copy(K.projectionMatrix),Z.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let _t=xt+ke,w=C+ke,x=ht-Tt,O=ye+(Ce-Tt),q=qe*C/w*_t,Q=Ne*C/w*_t;Z.projectionMatrix.makePerspective(x,O,q,Q,_t,w),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function se(Z,K){K===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(K.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let K=Z.near,pe=Z.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(pe=m.depthFar)),U.near=v.near=S.near=K,U.far=v.far=S.far=pe,(B!==U.near||G!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),B=U.near,G=U.far),U.layers.mask=Z.layers.mask|6,S.layers.mask=U.layers.mask&3,v.layers.mask=U.layers.mask&5;let Ce=Z.parent,Me=U.cameras;se(U,Ce);for(let Ge=0;Ge<Me.length;Ge++)se(Me[Ge],Ce);Me.length===2?ae(U,S,v):U.projectionMatrix.copy(S.projectionMatrix),De(Z,U,Ce)};function De(Z,K,pe){pe===null?Z.matrix.copy(K.matrixWorld):(Z.matrix.copy(pe.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(K.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(K.projectionMatrix),Z.projectionMatrixInverse.copy(K.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=qr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(Z){return d[Z]};let Je=null;function Ke(Z,K){if(h=K.getViewerPose(l||o),g=K,h!==null){let pe=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Ce=!1;pe.length!==U.cameras.length&&(U.cameras.length=0,Ce=!0);for(let C=0;C<pe.length;C++){let qe=pe[C],Ne=null;if(p!==null)Ne=p.getViewport(qe);else{let xe=u.getViewSubImage(f,qe);Ne=xe.viewport,C===0&&(e.setRenderTargetTextures(y,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(y))}let Pe=I[C];Pe===void 0&&(Pe=new Pt,Pe.layers.enable(C),Pe.viewport=new et,I[C]=Pe),Pe.matrix.fromArray(qe.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(qe.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),C===0&&(U.matrix.copy(Pe.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ce===!0&&U.cameras.push(Pe)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let C=u.getDepthInformation(pe[0]);C&&C.isValid&&C.texture&&m.init(C,s.renderState)}if(Me&&Me.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let C=0;C<pe.length;C++){let qe=pe[C].camera;if(qe){let Ne=d[qe];Ne||(Ne=new er,d[qe]=Ne);let Pe=u.getCameraImage(qe);Ne.sourceTexture=Pe}}}}for(let pe=0;pe<A.length;pe++){let Ce=E[pe],Me=A[pe];Ce!==null&&Me!==void 0&&Me.update(Ce,K,l||o)}Je&&Je(Z,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}let Oe=new qh;Oe.setAnimationLoop(Ke),this.setAnimationLoop=function(Z){Je=Z},this.dispose=function(){}}},Bi=new tn,Wg=new rt;function Xg(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,vl(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,b,T,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,y)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),_(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,b,T):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ht&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ht&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let b=e.get(d),T=b.envMap,y=b.envMapRotation;T&&(m.envMap.value=T,Bi.copy(y),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),m.envMapRotation.value.setFromMatrix4(Wg.makeRotationFromEuler(Bi)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,b,T){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*b,m.scale.value=T*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,b){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ht&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){let b=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qg(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,T){let y=T.program;n.uniformBlockBinding(b,y)}function l(b,T){let y=s[b.id];y===void 0&&(g(b),y=h(b),s[b.id]=y,b.addEventListener("dispose",m));let A=T.program;n.updateUBOMapping(b,A);let E=e.render.frame;r[b.id]!==E&&(f(b),r[b.id]=E)}function h(b){let T=u();b.__bindingPointIndex=T;let y=i.createBuffer(),A=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,A,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,y),y}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let T=s[b.id],y=b.uniforms,A=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let E=0,R=y.length;E<R;E++){let P=Array.isArray(y[E])?y[E]:[y[E]];for(let S=0,v=P.length;S<v;S++){let I=P[S];if(p(I,E,S,A)===!0){let U=I.__offset,B=Array.isArray(I.value)?I.value:[I.value],G=0;for(let J=0;J<B.length;J++){let H=B[J],W=_(H);typeof H=="number"||typeof H=="boolean"?(I.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,U+G,I.__data)):H.isMatrix3?(I.__data[0]=H.elements[0],I.__data[1]=H.elements[1],I.__data[2]=H.elements[2],I.__data[3]=0,I.__data[4]=H.elements[3],I.__data[5]=H.elements[4],I.__data[6]=H.elements[5],I.__data[7]=0,I.__data[8]=H.elements[6],I.__data[9]=H.elements[7],I.__data[10]=H.elements[8],I.__data[11]=0):(H.toArray(I.__data,G),G+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,T,y,A){let E=b.value,R=T+"_"+y;if(A[R]===void 0)return typeof E=="number"||typeof E=="boolean"?A[R]=E:A[R]=E.clone(),!0;{let P=A[R];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return A[R]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function g(b){let T=b.uniforms,y=0,A=16;for(let R=0,P=T.length;R<P;R++){let S=Array.isArray(T[R])?T[R]:[T[R]];for(let v=0,I=S.length;v<I;v++){let U=S[v],B=Array.isArray(U.value)?U.value:[U.value];for(let G=0,J=B.length;G<J;G++){let H=B[G],W=_(H),z=y%A,ie=z%W.boundary,ae=z+ie;y+=ie,ae!==0&&A-ae<W.storage&&(y+=A-ae),U.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=W.storage}}}let E=y%A;return E>0&&(y+=A-E),b.__size=y,b.__cache={},this}function _(b){let T={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(T.boundary=4,T.storage=4):b.isVector2?(T.boundary=8,T.storage=8):b.isVector3||b.isColor?(T.boundary=16,T.storage=12):b.isVector4?(T.boundary=16,T.storage=16):b.isMatrix3?(T.boundary=48,T.storage=48):b.isMatrix4?(T.boundary=64,T.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),T}function m(b){let T=b.target;T.removeEventListener("dispose",m);let y=o.indexOf(T.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function d(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var la=class{constructor(e={}){let{canvas:t=xh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,d=null,b=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,A=!1;this._outputColorSpace=kt;let E=0,R=0,P=null,S=-1,v=null,I=new et,U=new et,B=null,G=new ze(0),J=0,H=t.width,W=t.height,z=1,ie=null,ae=null,se=new et(0,0,H,W),De=new et(0,0,H,W),Je=!1,Ke=new ps,Oe=!1,Z=!1,K=new rt,pe=new D,Ce=new et,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function xt(){return P===null?z:1}let C=n;function qe(M,N){return t.getContext(M,N)}try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",oe,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",j,!1),C===null){let N="webgl2";if(C=qe(N,M),C===null)throw qe(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Ne,Pe,xe,ht,ye,ke,Tt,_t,w,x,O,q,Q,X,Te,re,ve,Se,te,de,Ie,be,he,Be;function L(){Ne=new hm(C),Ne.init(),be=new Vg(C,Ne),Pe=new im(C,Ne,e,be),xe=new zg(C,Ne),Pe.reversedDepthBuffer&&f&&xe.buffers.depth.setReversed(!0),ht=new fm(C),ye=new Eg,ke=new kg(C,Ne,xe,ye,Pe,be,ht),Tt=new rm(y),_t=new cm(y),w=new xd(C),he=new tm(C,w),x=new um(C,w,ht,he),O=new mm(C,x,w,ht),te=new pm(C,Pe,ke),re=new sm(ye),q=new wg(y,Tt,_t,Ne,Pe,he,re),Q=new Xg(y,ye),X=new Cg,Te=new Ug(Ne),Se=new em(y,Tt,_t,xe,O,p,c),ve=new Og(y,O,Pe),Be=new qg(C,ht,Pe,xe),de=new nm(C,Ne,ht),Ie=new dm(C,Ne,ht),ht.programs=q.programs,y.capabilities=Pe,y.extensions=Ne,y.properties=ye,y.renderLists=X,y.shadowMap=ve,y.state=xe,y.info=ht}L();let ne=new Ol(y,C);this.xr=ne,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let M=Ne.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Ne.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(M){M!==void 0&&(z=M,this.setSize(H,W,!1))},this.getSize=function(M){return M.set(H,W)},this.setSize=function(M,N,k=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=M,W=N,t.width=Math.floor(M*z),t.height=Math.floor(N*z),k===!0&&(t.style.width=M+"px",t.style.height=N+"px"),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(H*z,W*z).floor()},this.setDrawingBufferSize=function(M,N,k){H=M,W=N,z=k,t.width=Math.floor(M*k),t.height=Math.floor(N*k),this.setViewport(0,0,M,N)},this.getCurrentViewport=function(M){return M.copy(I)},this.getViewport=function(M){return M.copy(se)},this.setViewport=function(M,N,k,V){M.isVector4?se.set(M.x,M.y,M.z,M.w):se.set(M,N,k,V),xe.viewport(I.copy(se).multiplyScalar(z).round())},this.getScissor=function(M){return M.copy(De)},this.setScissor=function(M,N,k,V){M.isVector4?De.set(M.x,M.y,M.z,M.w):De.set(M,N,k,V),xe.scissor(U.copy(De).multiplyScalar(z).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(M){xe.setScissorTest(Je=M)},this.setOpaqueSort=function(M){ie=M},this.setTransparentSort=function(M){ae=M},this.getClearColor=function(M){return M.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(M=!0,N=!0,k=!0){let V=0;if(M){let F=!1;if(P!==null){let ee=P.texture.format;F=ee===Ro||ee===Co||ee===Ao}if(F){let ee=P.texture.type,ue=ee===Sn||ee===pi||ee===_s||ee===ys||ee===To||ee===wo,ge=Se.getClearColor(),fe=Se.getClearAlpha(),Re=ge.r,Le=ge.g,Ee=ge.b;ue?(g[0]=Re,g[1]=Le,g[2]=Ee,g[3]=fe,C.clearBufferuiv(C.COLOR,0,g)):(_[0]=Re,_[1]=Le,_[2]=Ee,_[3]=fe,C.clearBufferiv(C.COLOR,0,_))}else V|=C.COLOR_BUFFER_BIT}N&&(V|=C.DEPTH_BUFFER_BIT),k&&(V|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",oe,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",j,!1),Se.dispose(),X.dispose(),Te.dispose(),ye.dispose(),Tt.dispose(),_t.dispose(),O.dispose(),he.dispose(),Be.dispose(),q.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Tn),ne.removeEventListener("sessionend",tc),xi.stop()};function oe(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function me(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let M=ht.autoReset,N=ve.enabled,k=ve.autoUpdate,V=ve.needsUpdate,F=ve.type;L(),ht.autoReset=M,ve.enabled=N,ve.autoUpdate=k,ve.needsUpdate=V,ve.type=F}function j(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function $(M){let N=M.target;N.removeEventListener("dispose",$),_e(N)}function _e(M){Ue(M),ye.remove(M)}function Ue(M){let N=ye.get(M).programs;N!==void 0&&(N.forEach(function(k){q.releaseProgram(k)}),M.isShaderMaterial&&q.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,k,V,F,ee){N===null&&(N=Me);let ue=F.isMesh&&F.matrixWorld.determinant()<0,ge=Au(M,N,k,V,F);xe.setMaterial(V,ue);let fe=k.index,Re=1;if(V.wireframe===!0){if(fe=x.getWireframeAttribute(k),fe===void 0)return;Re=2}let Le=k.drawRange,Ee=k.attributes.position,We=Le.start*Re,nt=(Le.start+Le.count)*Re;ee!==null&&(We=Math.max(We,ee.start*Re),nt=Math.min(nt,(ee.start+ee.count)*Re)),fe!==null?(We=Math.max(We,0),nt=Math.min(nt,fe.count)):Ee!=null&&(We=Math.max(We,0),nt=Math.min(nt,Ee.count));let gt=nt-We;if(gt<0||gt===1/0)return;he.setup(F,V,ge,k,fe);let at,it=de;if(fe!==null&&(at=w.get(fe),it=Ie,it.setIndex(at)),F.isMesh)V.wireframe===!0?(xe.setLineWidth(V.wireframeLinewidth*xt()),it.setMode(C.LINES)):it.setMode(C.TRIANGLES);else if(F.isLine){let Ae=V.linewidth;Ae===void 0&&(Ae=1),xe.setLineWidth(Ae*xt()),F.isLineSegments?it.setMode(C.LINES):F.isLineLoop?it.setMode(C.LINE_LOOP):it.setMode(C.LINE_STRIP)}else F.isPoints?it.setMode(C.POINTS):F.isSprite&&it.setMode(C.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)ls("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),it.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Ne.get("WEBGL_multi_draw"))it.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Ae=F._multiDrawStarts,dt=F._multiDrawCounts,Ze=F._multiDrawCount,Kt=fe?w.get(fe).bytesPerElement:1,qi=ye.get(V).currentProgram.getUniforms();for(let Qt=0;Qt<Ze;Qt++)qi.setValue(C,"_gl_DrawID",Qt),it.render(Ae[Qt]/Kt,dt[Qt])}else if(F.isInstancedMesh)it.renderInstances(We,gt,F.count);else if(k.isInstancedBufferGeometry){let Ae=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,dt=Math.min(k.instanceCount,Ae);it.renderInstances(We,gt,dt)}else it.render(We,gt)};function st(M,N,k){M.transparent===!0&&M.side===Rn&&M.forceSinglePass===!1?(M.side=Ht,M.needsUpdate=!0,vr(M,N,k),M.side=zn,M.needsUpdate=!0,vr(M,N,k),M.side=Rn):vr(M,N,k)}this.compile=function(M,N,k=null){k===null&&(k=M),d=Te.get(k),d.init(N),T.push(d),k.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),M!==k&&M.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),d.setupLights();let V=new Set;return M.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let ee=F.material;if(ee)if(Array.isArray(ee))for(let ue=0;ue<ee.length;ue++){let ge=ee[ue];st(ge,k,F),V.add(ge)}else st(ee,k,F),V.add(ee)}),d=T.pop(),V},this.compileAsync=function(M,N,k=null){let V=this.compile(M,N,k);return new Promise(F=>{function ee(){if(V.forEach(function(ue){ye.get(ue).currentProgram.isReady()&&V.delete(ue)}),V.size===0){F(M);return}setTimeout(ee,10)}Ne.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let Qe=null;function Ln(M){Qe&&Qe(M)}function Tn(){xi.stop()}function tc(){xi.start()}let xi=new qh;xi.setAnimationLoop(Ln),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(M){Qe=M,ne.setAnimationLoop(M),M===null?xi.stop():xi.start()},ne.addEventListener("sessionstart",Tn),ne.addEventListener("sessionend",tc),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(N),N=ne.getCamera()),M.isScene===!0&&M.onBeforeRender(y,M,N,P),d=Te.get(M,T.length),d.init(N),T.push(d),K.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Ke.setFromProjectionMatrix(K,xn,N.reversedDepth),Z=this.localClippingEnabled,Oe=re.init(this.clippingPlanes,Z),m=X.get(M,b.length),m.init(),b.push(m),ne.enabled===!0&&ne.isPresenting===!0){let ee=y.xr.getDepthSensingMesh();ee!==null&&Ma(ee,N,-1/0,y.sortObjects)}Ma(M,N,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ie,ae),Ge=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Ge&&Se.addToRenderList(m,M),this.info.render.frame++,Oe===!0&&re.beginShadows();let k=d.state.shadowsArray;ve.render(k,M,N),Oe===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=m.opaque,F=m.transmissive;if(d.setupLights(),N.isArrayCamera){let ee=N.cameras;if(F.length>0)for(let ue=0,ge=ee.length;ue<ge;ue++){let fe=ee[ue];ic(V,F,M,fe)}Ge&&Se.render(M);for(let ue=0,ge=ee.length;ue<ge;ue++){let fe=ee[ue];nc(m,M,fe,fe.viewport)}}else F.length>0&&ic(V,F,M,N),Ge&&Se.render(M),nc(m,M,N);P!==null&&R===0&&(ke.updateMultisampleRenderTarget(P),ke.updateRenderTargetMipmap(P)),M.isScene===!0&&M.onAfterRender(y,M,N),he.resetDefaultState(),S=-1,v=null,T.pop(),T.length>0?(d=T[T.length-1],Oe===!0&&re.setGlobalState(y.clippingPlanes,d.state.camera)):d=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Ma(M,N,k,V){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)k=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)d.pushLight(M),M.castShadow&&d.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||Ke.intersectsSprite(M)){V&&Ce.setFromMatrixPosition(M.matrixWorld).applyMatrix4(K);let ue=O.update(M),ge=M.material;ge.visible&&m.push(M,ue,ge,k,Ce.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||Ke.intersectsObject(M))){let ue=O.update(M),ge=M.material;if(V&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ce.copy(M.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Ce.copy(ue.boundingSphere.center)),Ce.applyMatrix4(M.matrixWorld).applyMatrix4(K)),Array.isArray(ge)){let fe=ue.groups;for(let Re=0,Le=fe.length;Re<Le;Re++){let Ee=fe[Re],We=ge[Ee.materialIndex];We&&We.visible&&m.push(M,ue,We,k,Ce.z,Ee)}}else ge.visible&&m.push(M,ue,ge,k,Ce.z,null)}}let ee=M.children;for(let ue=0,ge=ee.length;ue<ge;ue++)Ma(ee[ue],N,k,V)}function nc(M,N,k,V){let F=M.opaque,ee=M.transmissive,ue=M.transparent;d.setupLightsView(k),Oe===!0&&re.setGlobalState(y.clippingPlanes,k),V&&xe.viewport(I.copy(V)),F.length>0&&yr(F,N,k),ee.length>0&&yr(ee,N,k),ue.length>0&&yr(ue,N,k),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function ic(M,N,k,V){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[V.id]===void 0&&(d.state.transmissionRenderTarget[V.id]=new En(1,1,{generateMipmaps:!0,type:Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float")?xs:Sn,minFilter:fi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ye.workingColorSpace}));let ee=d.state.transmissionRenderTarget[V.id],ue=V.viewport||I;ee.setSize(ue.z*y.transmissionResolutionScale,ue.w*y.transmissionResolutionScale);let ge=y.getRenderTarget(),fe=y.getActiveCubeFace(),Re=y.getActiveMipmapLevel();y.setRenderTarget(ee),y.getClearColor(G),J=y.getClearAlpha(),J<1&&y.setClearColor(16777215,.5),y.clear(),Ge&&Se.render(k);let Le=y.toneMapping;y.toneMapping=qn;let Ee=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),d.setupLightsView(V),Oe===!0&&re.setGlobalState(y.clippingPlanes,V),yr(M,k,V),ke.updateMultisampleRenderTarget(ee),ke.updateRenderTargetMipmap(ee),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let nt=0,gt=N.length;nt<gt;nt++){let at=N[nt],it=at.object,Ae=at.geometry,dt=at.material,Ze=at.group;if(dt.side===Rn&&it.layers.test(V.layers)){let Kt=dt.side;dt.side=Ht,dt.needsUpdate=!0,sc(it,k,V,Ae,dt,Ze),dt.side=Kt,dt.needsUpdate=!0,We=!0}}We===!0&&(ke.updateMultisampleRenderTarget(ee),ke.updateRenderTargetMipmap(ee))}y.setRenderTarget(ge,fe,Re),y.setClearColor(G,J),Ee!==void 0&&(V.viewport=Ee),y.toneMapping=Le}function yr(M,N,k){let V=N.isScene===!0?N.overrideMaterial:null;for(let F=0,ee=M.length;F<ee;F++){let ue=M[F],ge=ue.object,fe=ue.geometry,Re=ue.group,Le=ue.material;Le.allowOverride===!0&&V!==null&&(Le=V),ge.layers.test(k.layers)&&sc(ge,N,k,fe,Le,Re)}}function sc(M,N,k,V,F,ee){M.onBeforeRender(y,N,k,V,F,ee),M.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),F.onBeforeRender(y,N,k,V,M,ee),F.transparent===!0&&F.side===Rn&&F.forceSinglePass===!1?(F.side=Ht,F.needsUpdate=!0,y.renderBufferDirect(k,N,V,F,M,ee),F.side=zn,F.needsUpdate=!0,y.renderBufferDirect(k,N,V,F,M,ee),F.side=Rn):y.renderBufferDirect(k,N,V,F,M,ee),M.onAfterRender(y,N,k,V,F,ee)}function vr(M,N,k){N.isScene!==!0&&(N=Me);let V=ye.get(M),F=d.state.lights,ee=d.state.shadowsArray,ue=F.state.version,ge=q.getParameters(M,F.state,ee,N,k),fe=q.getProgramCacheKey(ge),Re=V.programs;V.environment=M.isMeshStandardMaterial?N.environment:null,V.fog=N.fog,V.envMap=(M.isMeshStandardMaterial?_t:Tt).get(M.envMap||V.environment),V.envMapRotation=V.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,Re===void 0&&(M.addEventListener("dispose",$),Re=new Map,V.programs=Re);let Le=Re.get(fe);if(Le!==void 0){if(V.currentProgram===Le&&V.lightsStateVersion===ue)return oc(M,ge),Le}else ge.uniforms=q.getUniforms(M),M.onBeforeCompile(ge,y),Le=q.acquireProgram(ge,fe),Re.set(fe,Le),V.uniforms=ge.uniforms;let Ee=V.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ee.clippingPlanes=re.uniform),oc(M,ge),V.needsLights=Ru(M),V.lightsStateVersion=ue,V.needsLights&&(Ee.ambientLightColor.value=F.state.ambient,Ee.lightProbe.value=F.state.probe,Ee.directionalLights.value=F.state.directional,Ee.directionalLightShadows.value=F.state.directionalShadow,Ee.spotLights.value=F.state.spot,Ee.spotLightShadows.value=F.state.spotShadow,Ee.rectAreaLights.value=F.state.rectArea,Ee.ltc_1.value=F.state.rectAreaLTC1,Ee.ltc_2.value=F.state.rectAreaLTC2,Ee.pointLights.value=F.state.point,Ee.pointLightShadows.value=F.state.pointShadow,Ee.hemisphereLights.value=F.state.hemi,Ee.directionalShadowMap.value=F.state.directionalShadowMap,Ee.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ee.spotShadowMap.value=F.state.spotShadowMap,Ee.spotLightMatrix.value=F.state.spotLightMatrix,Ee.spotLightMap.value=F.state.spotLightMap,Ee.pointShadowMap.value=F.state.pointShadowMap,Ee.pointShadowMatrix.value=F.state.pointShadowMatrix),V.currentProgram=Le,V.uniformsList=null,Le}function rc(M){if(M.uniformsList===null){let N=M.currentProgram.getUniforms();M.uniformsList=bs.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function oc(M,N){let k=ye.get(M);k.outputColorSpace=N.outputColorSpace,k.batching=N.batching,k.batchingColor=N.batchingColor,k.instancing=N.instancing,k.instancingColor=N.instancingColor,k.instancingMorph=N.instancingMorph,k.skinning=N.skinning,k.morphTargets=N.morphTargets,k.morphNormals=N.morphNormals,k.morphColors=N.morphColors,k.morphTargetsCount=N.morphTargetsCount,k.numClippingPlanes=N.numClippingPlanes,k.numIntersection=N.numClipIntersection,k.vertexAlphas=N.vertexAlphas,k.vertexTangents=N.vertexTangents,k.toneMapping=N.toneMapping}function Au(M,N,k,V,F){N.isScene!==!0&&(N=Me),ke.resetTextureUnits();let ee=N.fog,ue=V.isMeshStandardMaterial?N.environment:null,ge=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ai,fe=(V.isMeshStandardMaterial?_t:Tt).get(V.envMap||ue),Re=V.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Le=!!k.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ee=!!k.morphAttributes.position,We=!!k.morphAttributes.normal,nt=!!k.morphAttributes.color,gt=qn;V.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(gt=y.toneMapping);let at=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,it=at!==void 0?at.length:0,Ae=ye.get(V),dt=d.state.lights;if(Oe===!0&&(Z===!0||M!==v)){let zt=M===v&&V.id===S;re.setState(V,M,zt)}let Ze=!1;V.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==dt.state.version||Ae.outputColorSpace!==ge||F.isBatchedMesh&&Ae.batching===!1||!F.isBatchedMesh&&Ae.batching===!0||F.isBatchedMesh&&Ae.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ae.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ae.instancing===!1||!F.isInstancedMesh&&Ae.instancing===!0||F.isSkinnedMesh&&Ae.skinning===!1||!F.isSkinnedMesh&&Ae.skinning===!0||F.isInstancedMesh&&Ae.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ae.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ae.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ae.instancingMorph===!1&&F.morphTexture!==null||Ae.envMap!==fe||V.fog===!0&&Ae.fog!==ee||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==re.numPlanes||Ae.numIntersection!==re.numIntersection)||Ae.vertexAlphas!==Re||Ae.vertexTangents!==Le||Ae.morphTargets!==Ee||Ae.morphNormals!==We||Ae.morphColors!==nt||Ae.toneMapping!==gt||Ae.morphTargetsCount!==it)&&(Ze=!0):(Ze=!0,Ae.__version=V.version);let Kt=Ae.currentProgram;Ze===!0&&(Kt=vr(V,N,F));let qi=!1,Qt=!1,Ds=!1,ft=Kt.getUniforms(),on=Ae.uniforms;if(xe.useProgram(Kt.program)&&(qi=!0,Qt=!0,Ds=!0),V.id!==S&&(S=V.id,Qt=!0),qi||v!==M){xe.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ft.setValue(C,"projectionMatrix",M.projectionMatrix),ft.setValue(C,"viewMatrix",M.matrixWorldInverse);let Xt=ft.map.cameraPosition;Xt!==void 0&&Xt.setValue(C,pe.setFromMatrixPosition(M.matrixWorld)),Pe.logarithmicDepthBuffer&&ft.setValue(C,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ft.setValue(C,"isOrthographic",M.isOrthographicCamera===!0),v!==M&&(v=M,Qt=!0,Ds=!0)}if(F.isSkinnedMesh){ft.setOptional(C,F,"bindMatrix"),ft.setOptional(C,F,"bindMatrixInverse");let zt=F.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),ft.setValue(C,"boneTexture",zt.boneTexture,ke))}F.isBatchedMesh&&(ft.setOptional(C,F,"batchingTexture"),ft.setValue(C,"batchingTexture",F._matricesTexture,ke),ft.setOptional(C,F,"batchingIdTexture"),ft.setValue(C,"batchingIdTexture",F._indirectTexture,ke),ft.setOptional(C,F,"batchingColorTexture"),F._colorsTexture!==null&&ft.setValue(C,"batchingColorTexture",F._colorsTexture,ke));let an=k.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&te.update(F,k,Kt),(Qt||Ae.receiveShadow!==F.receiveShadow)&&(Ae.receiveShadow=F.receiveShadow,ft.setValue(C,"receiveShadow",F.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(on.envMap.value=fe,on.flipEnvMap.value=fe.isCubeTexture&&fe.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&N.environment!==null&&(on.envMapIntensity.value=N.environmentIntensity),Qt&&(ft.setValue(C,"toneMappingExposure",y.toneMappingExposure),Ae.needsLights&&Cu(on,Ds),ee&&V.fog===!0&&Q.refreshFogUniforms(on,ee),Q.refreshMaterialUniforms(on,V,z,W,d.state.transmissionRenderTarget[M.id]),bs.upload(C,rc(Ae),on,ke)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(bs.upload(C,rc(Ae),on,ke),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ft.setValue(C,"center",F.center),ft.setValue(C,"modelViewMatrix",F.modelViewMatrix),ft.setValue(C,"normalMatrix",F.normalMatrix),ft.setValue(C,"modelMatrix",F.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let zt=V.uniformsGroups;for(let Xt=0,Sa=zt.length;Xt<Sa;Xt++){let yi=zt[Xt];Be.update(yi,Kt),Be.bind(yi,Kt)}}return Kt}function Cu(M,N){M.ambientLightColor.needsUpdate=N,M.lightProbe.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function Ru(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(M,N,k){let V=ye.get(M);V.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),ye.get(M.texture).__webglTexture=N,ye.get(M.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:k,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,N){let k=ye.get(M);k.__webglFramebuffer=N,k.__useDefaultFramebuffer=N===void 0};let Iu=C.createFramebuffer();this.setRenderTarget=function(M,N=0,k=0){P=M,E=N,R=k;let V=!0,F=null,ee=!1,ue=!1;if(M){let fe=ye.get(M);if(fe.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(C.FRAMEBUFFER,null),V=!1;else if(fe.__webglFramebuffer===void 0)ke.setupRenderTarget(M);else if(fe.__hasExternalTextures)ke.rebindTextures(M,ye.get(M.texture).__webglTexture,ye.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ee=M.depthTexture;if(fe.__boundDepthTexture!==Ee){if(Ee!==null&&ye.has(Ee)&&(M.width!==Ee.image.width||M.height!==Ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(M)}}let Re=M.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(ue=!0);let Le=ye.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Le[N])?F=Le[N][k]:F=Le[N],ee=!0):M.samples>0&&ke.useMultisampledRTT(M)===!1?F=ye.get(M).__webglMultisampledFramebuffer:Array.isArray(Le)?F=Le[k]:F=Le,I.copy(M.viewport),U.copy(M.scissor),B=M.scissorTest}else I.copy(se).multiplyScalar(z).floor(),U.copy(De).multiplyScalar(z).floor(),B=Je;if(k!==0&&(F=Iu),xe.bindFramebuffer(C.FRAMEBUFFER,F)&&V&&xe.drawBuffers(M,F),xe.viewport(I),xe.scissor(U),xe.setScissorTest(B),ee){let fe=ye.get(M.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+N,fe.__webglTexture,k)}else if(ue){let fe=N;for(let Re=0;Re<M.textures.length;Re++){let Le=ye.get(M.textures[Re]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Re,Le.__webglTexture,k,fe)}}else if(M!==null&&k!==0){let fe=ye.get(M.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,fe.__webglTexture,k)}S=-1},this.readRenderTargetPixels=function(M,N,k,V,F,ee,ue,ge=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let fe=ye.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ue!==void 0&&(fe=fe[ue]),fe){xe.bindFramebuffer(C.FRAMEBUFFER,fe);try{let Re=M.textures[ge],Le=Re.format,Ee=Re.type;if(!Pe.textureFormatReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pe.textureTypeReadable(Ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-V&&k>=0&&k<=M.height-F&&(M.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+ge),C.readPixels(N,k,V,F,be.convert(Le),be.convert(Ee),ee))}finally{let Re=P!==null?ye.get(P).__webglFramebuffer:null;xe.bindFramebuffer(C.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(M,N,k,V,F,ee,ue,ge=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let fe=ye.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ue!==void 0&&(fe=fe[ue]),fe)if(N>=0&&N<=M.width-V&&k>=0&&k<=M.height-F){xe.bindFramebuffer(C.FRAMEBUFFER,fe);let Re=M.textures[ge],Le=Re.format,Ee=Re.type;if(!Pe.textureFormatReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pe.textureTypeReadable(Ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let We=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,We),C.bufferData(C.PIXEL_PACK_BUFFER,ee.byteLength,C.STREAM_READ),M.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+ge),C.readPixels(N,k,V,F,be.convert(Le),be.convert(Ee),0);let nt=P!==null?ye.get(P).__webglFramebuffer:null;xe.bindFramebuffer(C.FRAMEBUFFER,nt);let gt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await yh(C,gt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,We),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ee),C.deleteBuffer(We),C.deleteSync(gt),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,N=null,k=0){let V=Math.pow(2,-k),F=Math.floor(M.image.width*V),ee=Math.floor(M.image.height*V),ue=N!==null?N.x:0,ge=N!==null?N.y:0;ke.setTexture2D(M,0),C.copyTexSubImage2D(C.TEXTURE_2D,k,0,0,ue,ge,F,ee),xe.unbindTexture()};let Pu=C.createFramebuffer(),Lu=C.createFramebuffer();this.copyTextureToTexture=function(M,N,k=null,V=null,F=0,ee=null){ee===null&&(F!==0?(ls("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=F,F=0):ee=0);let ue,ge,fe,Re,Le,Ee,We,nt,gt,at=M.isCompressedTexture?M.mipmaps[ee]:M.image;if(k!==null)ue=k.max.x-k.min.x,ge=k.max.y-k.min.y,fe=k.isBox3?k.max.z-k.min.z:1,Re=k.min.x,Le=k.min.y,Ee=k.isBox3?k.min.z:0;else{let an=Math.pow(2,-F);ue=Math.floor(at.width*an),ge=Math.floor(at.height*an),M.isDataArrayTexture?fe=at.depth:M.isData3DTexture?fe=Math.floor(at.depth*an):fe=1,Re=0,Le=0,Ee=0}V!==null?(We=V.x,nt=V.y,gt=V.z):(We=0,nt=0,gt=0);let it=be.convert(N.format),Ae=be.convert(N.type),dt;N.isData3DTexture?(ke.setTexture3D(N,0),dt=C.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(ke.setTexture2DArray(N,0),dt=C.TEXTURE_2D_ARRAY):(ke.setTexture2D(N,0),dt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,N.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,N.unpackAlignment);let Ze=C.getParameter(C.UNPACK_ROW_LENGTH),Kt=C.getParameter(C.UNPACK_IMAGE_HEIGHT),qi=C.getParameter(C.UNPACK_SKIP_PIXELS),Qt=C.getParameter(C.UNPACK_SKIP_ROWS),Ds=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,at.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,at.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Re),C.pixelStorei(C.UNPACK_SKIP_ROWS,Le),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ee);let ft=M.isDataArrayTexture||M.isData3DTexture,on=N.isDataArrayTexture||N.isData3DTexture;if(M.isDepthTexture){let an=ye.get(M),zt=ye.get(N),Xt=ye.get(an.__renderTarget),Sa=ye.get(zt.__renderTarget);xe.bindFramebuffer(C.READ_FRAMEBUFFER,Xt.__webglFramebuffer),xe.bindFramebuffer(C.DRAW_FRAMEBUFFER,Sa.__webglFramebuffer);for(let yi=0;yi<fe;yi++)ft&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ye.get(M).__webglTexture,F,Ee+yi),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ye.get(N).__webglTexture,ee,gt+yi)),C.blitFramebuffer(Re,Le,ue,ge,We,nt,ue,ge,C.DEPTH_BUFFER_BIT,C.NEAREST);xe.bindFramebuffer(C.READ_FRAMEBUFFER,null),xe.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(F!==0||M.isRenderTargetTexture||ye.has(M)){let an=ye.get(M),zt=ye.get(N);xe.bindFramebuffer(C.READ_FRAMEBUFFER,Pu),xe.bindFramebuffer(C.DRAW_FRAMEBUFFER,Lu);for(let Xt=0;Xt<fe;Xt++)ft?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,an.__webglTexture,F,Ee+Xt):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,an.__webglTexture,F),on?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,zt.__webglTexture,ee,gt+Xt):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,zt.__webglTexture,ee),F!==0?C.blitFramebuffer(Re,Le,ue,ge,We,nt,ue,ge,C.COLOR_BUFFER_BIT,C.NEAREST):on?C.copyTexSubImage3D(dt,ee,We,nt,gt+Xt,Re,Le,ue,ge):C.copyTexSubImage2D(dt,ee,We,nt,Re,Le,ue,ge);xe.bindFramebuffer(C.READ_FRAMEBUFFER,null),xe.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else on?M.isDataTexture||M.isData3DTexture?C.texSubImage3D(dt,ee,We,nt,gt,ue,ge,fe,it,Ae,at.data):N.isCompressedArrayTexture?C.compressedTexSubImage3D(dt,ee,We,nt,gt,ue,ge,fe,it,at.data):C.texSubImage3D(dt,ee,We,nt,gt,ue,ge,fe,it,Ae,at):M.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ee,We,nt,ue,ge,it,Ae,at.data):M.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ee,We,nt,at.width,at.height,it,at.data):C.texSubImage2D(C.TEXTURE_2D,ee,We,nt,ue,ge,it,Ae,at);C.pixelStorei(C.UNPACK_ROW_LENGTH,Ze),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Kt),C.pixelStorei(C.UNPACK_SKIP_PIXELS,qi),C.pixelStorei(C.UNPACK_SKIP_ROWS,Qt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ds),ee===0&&N.generateMipmaps&&C.generateMipmap(dt),xe.unbindTexture()},this.initRenderTarget=function(M){ye.get(M).__webglFramebuffer===void 0&&ke.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?ke.setTextureCube(M,0):M.isData3DTexture?ke.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?ke.setTexture2DArray(M,0):ke.setTexture2D(M,0),xe.unbindTexture()},this.resetState=function(){E=0,R=0,P=null,xe.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}};var As=(...i)=>new D(...i),ws=As(0,12,8),Es=[[0,12,-6],[0,12,-27],[0,16,-51],[13,19,-68],[34,21,-68],[46,18,-51],[46,16,-25],[29,19,-7],[15,23,10],[10,26,32],[0,26,46],[-16,25,40],[-29,22,18],[-11,20,-7]].map(i=>As(...i)),Vi=Es.map((i,e)=>{let t=e?Es[e-1]:ws,s=(Es[e+1]||i).clone().sub(t).normalize();return{point:i,normal:s,r:e===5?3.9:4.2}}),_r=i=>Math.floor(i/60)+":"+(i%60).toFixed(2).padStart(5,"0"),ha=As();function Yg({point:i,normal:e,r:t},n,s){let r=ha.subVectors(n,i).dot(e),o=ha.subVectors(s,i).dot(e);return r<0&&o>=0||r>0&&o<=0?ha.lerpVectors(n,s,r/(r-o)).distanceToSquared(i)<=t*t:!1}function Zg(i,e,t){let n,s=0,r=As(),o=[],a=0,c=[],l={progress:0,time:0,started:!1,finished:!1,record:!1,split:0};try{let g=JSON.parse(i.getItem(e));g?.time>0&&Number.isFinite(g.time)&&g.times?.length===Vi.length&&g.times.every(Number.isFinite)&&Array.isArray(g.trace)&&g.trace.length<=9600&&g.trace.length%4===0&&g.trace.every(Number.isFinite)&&(n=g)}catch{}let h=(g,_)=>o.push(+g.toFixed(3),+_.x.toFixed(2),+_.y.toFixed(2),+_.z.toFixed(2));function u(){Object.assign(l,{progress:0,time:0,started:!1,finished:!1,record:!1,split:0}),s=a=0,r.copy(ws),o=[],c=[],h(0,ws)}function f(g,_){if(!(l.finished||!(g>0))&&!(!l.started&&r.distanceToSquared(_)<1e-8)){if(l.started=!0,l.time+=g,l.time>=a&&o.length<9596&&(h(l.time,_),a=l.time+.095),Yg(Vi[l.progress],r,_)){let m=n?.times[l.progress];if(l.split=m?l.time-m:null,c.push(l.time),l.progress++,l.progress===Vi.length&&(l.finished=!0,!n||l.time<n.time)){l.record=!0,o.length>=9596?o=[]:h(l.time,_),n={time:l.time,times:c,trace:o};try{i.setItem(e,JSON.stringify(n))}catch{}}t?.(l)}r.copy(_)}}function p(g){let _=n?.trace;if(!_?.length||l.time>=n.time||l.finished)return!1;for(;s+7<_.length&&_[s+4]<l.time;)s+=4;let m=s;if(m+7>=_.length)return!1;let d=Math.max(0,Math.min(1,(l.time-_[m])/Math.max(1e-4,_[m+4]-_[m])));return g.set(_[m+1],_[m+2],_[m+3]).lerp(ha.set(_[m+5],_[m+6],_[m+7]),d),!0}return u(),{state:l,update:f,reset:u,ghost:p,get best(){return n}}}function Kh(i,e,t,n){let s=new Yt;i.add(s),s.visible=!1;let r=(W,z=1)=>new hn({color:W,transparent:z<1,opacity:z,depthWrite:z===1,toneMapped:!1}),o=r(1056825),a=r(7536624),c=r(16757573),l=r(16121855),h=r(3931110,.16),u=new An(1,.052,8,56),f=(W,z,ie,ae=0)=>{let se=new ct(z,ie);return se.position.z=ae,W.add(se),se},p=new vn(.115,.19,.115),g=Vi.map(({point:W,normal:z,r:ie},ae)=>{let se=new Yt,De=ae===Vi.length-1?c:a;se.position.copy(W),se.quaternion.setFromUnitVectors(As(0,0,1),z),se.scale.setScalar(ie),s.add(se),f(se,u,o);for(let Oe of[-.045,.045])f(se,new An(1,.026,6,56),De,Oe);let Je=f(se,new An(1,.091,6,48),h),Ke=new Yt;se.add(Ke);for(let Oe=0;Oe<8;Oe++){let Z=f(Ke,p,Oe%2?l:c),K=Oe*Math.PI/4;Z.position.set(Math.sin(K),Math.cos(K),0),Z.rotation.z=-K}return{root:se,glow:Je,bezel:Ke}}),_=new Hn(.14,6,5),m=[];for(let W=0;W<9;W++)m.push(f(s,_,W%2?l:a));let d=new Yt,b=r(13674239,.7);s.add(d);for(let W of[-.45,.45]){let z=f(d,new vn(.115,.097,1.52),b);z.rotation.y=W*1.67;for(let ie of[-.54,.54]){let ae=f(d,new An(.298,.055,5,14),b);ae.position.set(W,0,ie),ae.rotation.x=Math.PI/2}}f(d,new sr(.243),b);let T=document.getElementById("hud"),y=document.createElement("div"),A=document.createElement("div");y.id="racePanel",A.id="raceAim",y.innerHTML='<div><b></b><time></time></div><div class="raceDots">'+Vi.map(()=>"<i></i>").join("")+"</div><small></small>",T.append(y,A);let E=y.querySelector("b"),R=y.querySelector("time"),P=y.querySelector("small"),S=y.querySelectorAll("i"),v=-1,I=-1,U=Zg(e,t,W=>{v=W.time,n(W.progress,W.finished)}),B=As();function G(W){s.visible=W,y.hidden=A.hidden=!W,T.classList.toggle("racing",W)}G(!1);function J(W){W.reset(),W.key("KeyE"),W.first=!0,Object.assign(W.drone,{x:ws.x,y:ws.y,z:ws.z}),U.reset(),v=-1,I=-1,G(!0)}function H(W,z,ie){let{time:ae,progress:se,finished:De,started:Je,record:Ke,split:Oe}=U.state;if(se!==I){I=se,E.textContent=De?Ke?"\u041B\u0438\u0447\u043D\u044B\u0439 \u0440\u0435\u043A\u043E\u0440\u0434":"\u0424\u0438\u043D\u0438\u0448":"\u041A\u043E\u043B\u044C\u0446\u043E "+(se+1)+" / "+Vi.length,S.forEach((C,qe)=>C.className=qe===se?"current":qe<se?"passed":"");for(let[C,qe]of g.entries())qe.root.visible=C===se||C===se+1,qe.glow.visible=qe.bezel.visible=C===se;let Ge=Es[se],xt=Es[se+1];m.forEach((C,qe)=>{C.visible=!!xt,xt&&C.position.lerpVectors(Ge,xt,(2+qe)/12)})}R.textContent=_r(ae),d.visible=Je&&U.ghost(d.position)&&d.position.distanceToSquared(W.drone)>3;let Z=Je?De?"O \xB7 \u0415\u0449\u0451 \u043A\u0440\u0443\u0433   /   P \xB7 \u041C\u0435\u043D\u044E":v>0&&ae-v<2?Oe==null?"\u041A\u043E\u043B\u044C\u0446\u043E \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u043E":(Oe>0?"+":"\u2212")+Math.abs(Oe).toFixed(2)+" \u0441 \u043A \u0440\u0435\u043A\u043E\u0440\u0434\u0443":U.best?"\u0420\u0435\u043A\u043E\u0440\u0434  "+_r(U.best.time):"O \xB7 \u041D\u0430\u0447\u0430\u0442\u044C \u0437\u0430\u043D\u043E\u0432\u043E":"W \xB7 \u0421\u0442\u0430\u0440\u0442 \u0441 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F";if(P.textContent!==Z&&(P.textContent=Z),De){A.hidden=!0;return}g[se].bezel.rotation.z=ie*.19,g[se].glow.scale.setScalar(1.025+.016*Math.sin(ie*4));let K=Es[se],pe=K.distanceTo(W.drone);z.updateMatrixWorld(),B.copy(K).applyMatrix4(z.matrixWorldInverse),B.z>=0?B.set(Math.sign(B.x||1),0,0):B.copy(K).project(z);let Ce=Math.max(1,Math.abs(B.x)/.76,Math.abs(B.y)/.57),Me=Ce>1?["\u2192","\u2197","\u2191","\u2196","\u2190","\u2199","\u2193","\u2198"][(Math.round(Math.atan2(B.y,B.x)*4/Math.PI)+8)%8]:"\u25C6";A.textContent=Me+" "+Math.ceil(pe)+" \u043C",A.style.left=50+50*B.x/Ce+"%",A.style.top=50-50*B.y/Ce+"%",A.hidden=Ce===1&&pe<7}return{reset:J,draw:H,visibility:G,run:U}}function Qh(i){let e=i==="alpine",t="orbiz.guide."+i,n=p=>document.getElementById(p),s=n("guideOpen"),r=n("hud"),o=document.createElement("dialog"),a=document.createElement("div");o.id="controlsSheet",a.id="keyGuide",o.innerHTML='<div class="guideHead"><h2>\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435</h2><button aria-label="\u0417\u0430\u043A\u0440\u044B\u0442\u044C" type="button">\xD7</button></div><div class="entries"></div><label><input type="checkbox"> \u041F\u0430\u043C\u044F\u0442\u043A\u0430 \u0432\u043E \u0432\u0440\u0435\u043C\u044F \u0438\u0433\u0440\u044B</label>',o.setAttribute("aria-label","\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435"),a.innerHTML='<button type="button" aria-label="\u0421\u043A\u0440\u044B\u0442\u044C \u043F\u0430\u043C\u044F\u0442\u043A\u0443"><span>\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435</span><kbd>H</kbd></button><div class="entries"></div>',document.body.append(o),r.append(a);let c=o.querySelector("input"),l=!matchMedia("(pointer:coarse)").matches;try{let p=localStorage.getItem(t);p!==null&&(l=p==="1")}catch{}function h(){c.checked=l,a.hidden=!l,r.classList.toggle("guideOff",!l)}function u(){l=!l,h();try{localStorage.setItem(t,l?"1":"0")}catch{}}c.onchange=u,a.querySelector("button").onclick=u,o.querySelector("button").onclick=()=>o.close(),o.addEventListener("click",p=>{if(p.target===o){let g=o.getBoundingClientRect();(p.clientX<g.left||p.clientX>g.right||p.clientY<g.top||p.clientY>g.bottom)&&o.close()}}),s.onclick=()=>o.showModal(),document.addEventListener("keydown",p=>{p.code==="KeyH"&&!p.repeat&&!p.altKey&&!p.ctrlKey&&!p.metaKey&&(!r.hidden||o.open)&&!n("shop")?.open&&(p.preventDefault(),p.stopImmediatePropagation(),u())},!0);function f(p,g){let _=p.querySelector(".entries");_.replaceChildren();for(let[m,d]of g){let b=document.createElement("div"),T=document.createElement("kbd"),y=document.createElement("span");T.textContent=m,y.textContent=d,b.append(T,y),_.append(b)}}return h(),(p={})=>{let g=p.anchor?.slice(3)||"E",_=e?[["W A S D","\u0428\u0430\u0433"],["\u041C\u044B\u0448\u044C","\u041E\u0441\u043C\u043E\u0442\u0440"],["\u041B\u041A\u041C / \u041F\u041A\u041C","\u041B\u0435\u0434\u043E\u0440\u0443\u0431\u044B \u043F\u043E \u043E\u0447\u0435\u0440\u0435\u0434\u0438"],[g,"\u0417\u0430\u0436\u0430\u0442\u044C \xB7 \u0441\u0442\u0430\u0432\u0438\u0442\u044C / \u0441\u043D\u044F\u0442\u044C"],["Shift","\u0421 W \xB7 \u0432\u0434\u043E\u043B\u044C \u0433\u0440\u0435\u0431\u043D\u044F"],["F","\u041E\u0442\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0445\u0432\u0430\u0442"],[g==="N"?"G":"N","\u041F\u0440\u043E\u0444\u0438\u043B\u044C \u0438 \u043C\u0435\u0442\u0435\u043B\u044C"],["P","\u041F\u0430\u0443\u0437\u0430"]]:[["E","\u041F\u0443\u043B\u044C\u0442 / \u043F\u0438\u043B\u043E\u0442"],["W A S D","\u0414\u0432\u0438\u0436\u0435\u043D\u0438\u0435"],["\u041C\u044B\u0448\u044C","\u041D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u043F\u043E\u043B\u0451\u0442\u0430"],["\u041F\u0440\u043E\u0431\u0435\u043B / C","\u0412\u0432\u0435\u0440\u0445 / \u0432\u043D\u0438\u0437"],["Q / R","\u041A\u0440\u0435\u043D"],["Shift","\u0423\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u0435"],["V","\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u0432\u0438\u0434"],["U","\u041C\u0430\u0433\u0430\u0437\u0438\u043D"],["P","\u041F\u0430\u0443\u0437\u0430"]];f(a,_),f(o,[..._,["K","\u041A\u0430\u0447\u0430\u043D\u0438\u0435 \u043A\u0430\u043C\u0435\u0440\u044B"],["H","\u0421\u043A\u0440\u044B\u0442\u044C / \u0432\u0435\u0440\u043D\u0443\u0442\u044C \u043F\u0430\u043C\u044F\u0442\u043A\u0443"],e?["R","\u041D\u0430\u0447\u0430\u0442\u044C \u0437\u0430\u043D\u043E\u0432\u043E"]:["O","\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0433\u043E\u0440\u043E\u0434"]])}}var jh=(i,e,t)=>Math.min(t,Math.max(e,i));function eu(i,e,t,n=14,s={}){let r=[{...i},{...e}],o={speed:n,pilot:i,drone:e,fly:!1,linked:!1,first:!1,bank:0,yaw:0,pitch:-.16,v:{x:0,y:0,z:0}},a=o.pose=new Jt,c=new Jt,l=new tn,h=new D,u=new D,f=0;o.turn=(_,m,d=0)=>{if(!o.fly){o.yaw+=_,o.pitch=jh(o.pitch+m,-1.43,1.43);return}a.multiply(c.setFromEuler(l.set(m,-_,d,"YXZ"))).normalize(),f+=_};let p=()=>Object.assign(o.v,{x:0,y:0,z:0}),g=()=>Math.hypot(i.x-e.x,i.z-e.z,Math.max(0,e.y-1.6));return o.reset=()=>{a.identity(),o.bank=f=0,Object.assign(i,r[0]),Object.assign(e,r[1]),p(),Object.assign(o,{fly:!1,linked:!1,yaw:0,pitch:-.16})},o.distance=g,o.key=_=>(_==="KeyE"&&(o.linked=!0,o.fly=!o.fly,p()),_==="KeyV"&&(o.first=!o.first),!0),o.tick=(_,m)=>{let{fly:d,v:b}=o,T=d?e:i;if(!d)return;let y=+!!m.KeyW-+!!m.KeyS,A=+!!m.KeyD-+!!m.KeyA,E=+!!m.KeyQ-+!!m.KeyR;E&&o.turn(0,0,E*_*(s.roll??4.6));let R=jh(-f*2.7-A*.43,-1.52,1.52);o.bank+=(R-o.bank)*(1-Math.exp(-_*12)),f*=Math.exp(-_*6),h.set(0,0,-1).applyQuaternion(a),u.set(1,0,0).applyQuaternion(a);let P=h.multiplyScalar(y).addScaledVector(u,A);P.y+=+!!m.Space-+!!m.KeyC;let S=o.speed*(m.ShiftLeft||m.ShiftRight?s.boost??1.38:1)/Math.max(1,P.length()),v=d?1.04*(o.scale||1):.34,I=d?.27*(o.scale||1):.89;for(let U of["x","z","y"]){if(!d&&U==="y")continue;let G=P.lengthSq()<1e-8?o.stop||2:s.response??6.5;b[U]+=(P[U]*S-b[U])*(1-Math.exp(-_*G)),Math.abs(b[U])<.007&&(b[U]=0);let J=T[U];T[U]+=b[U]*_;let H=t.find(W=>!W.gone&&Math.abs(T.x-W.x)<W.w/2+v&&Math.abs(T.y-W.y)<W.h/2+I&&Math.abs(T.z-W.z)<W.d/2+v);if(H||T.y<I+.045||T.y>(s.height??56)||Math.abs(T.x)>(s.x??79)-v||Math.abs(T.z)>(s.z??87)-v){let W=Math.abs(b[U])>=(s.hard??4),z=T.y<I+.045;if(T[U]=J,b[U]=0,H&&(H.owner||H).parts)return H.owner||H;if(W&&(H||z))return{accident:!0,name:z?"\u0417\u0435\u043C\u043B\u044F":"\u0421\u0442\u0435\u043D\u0430"}}}},o}function nu(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new $t,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=tu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let _=0;_<o[h].length;++_)p.push(o[h][_][f]);let g=tu(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function tu(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Et(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,p=h.count;f<p;f++)for(let g=0;g<t;g++){let _=h.getComponent(f,g);a.setComponent(f+u,g,_)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Wt=(...i)=>new D(...i),Jg=new vn,$g=new Hn(1,14,10),Kg=new tr(.5,.5,1,16),Rs=new Map;function bt(i,e=0,t=0,n=0){let s=new Yt;return i.add(s),s.position.set(e,t,n),s}function ua(i,e,t,n,s,r,o,a,c){Rs.has(t)||Rs.set(t,new Gn({color:t,roughness:.72}));let l=new ct(e,Rs.get(t));return l.position.set(n,s,r),l.scale.set(o,a,c),i.add(l),l.castShadow=l.receiveShadow=!0,l}var Y=(i,e,...t)=>ua(i,Jg,e,...t),je=(i,e,t,n,s,r,o)=>ua(i,Kg,e,t,n,s,r,o,r),Zn=(i,e,...t)=>ua(i,$g,e,...t),$e="#1c293c",Hi="#24445d",Gt="#fff0cc",St="#ffbd30",Cs="#ff5832",Qg=new Gn({vertexColors:!0,roughness:.75});function Gi(i){let e=[];i.updateMatrixWorld(!0);let t=i.matrixWorld.clone().invert();if(i.traverse(s=>{if(!s.isMesh)return;let r=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();r.applyMatrix4(t.clone().multiply(s.matrixWorld));let o=r.attributes.position.count,a=new Float32Array(o*3);for(let c=0;c<o;c++)s.material.color.toArray(a,3*c);r.setAttribute("color",new Et(a,3)),r.deleteAttribute("uv"),e.push(r)}),!e.length)return;let n=new ct(nu(e),Qg);i.clear(),i.add(n),n.castShadow=n.receiveShadow=!0,e.forEach(s=>s.dispose())}function kl(i,e,t,n,s,r,o,a="#133849",c="#fff7e4"){let l=document.createElement("canvas");l.width=768,l.height=144;let h=l.getContext("2d");h.fillStyle=a,h.fillRect(0,0,768,144),h.fillStyle=c,h.font="900 88px Arial",h.textAlign="center",h.fillText(e,384,106,710);let u=new Qs(l);u.colorSpace=kt,u.anisotropy=4;let f=new ct(new Vn(r,o),new hn({map:u}));return f.position.set(t,n,s),i.add(f),f}function da(i,e,t=1,n=[0,0,0]){t=[0,4,1,5,2,6,3,7][t];let s=bt(i),r=[],[o,a,c]=n;if(t===0&&Zn(s,e,0,.25,0,.312,.18,.32),t===2&&Y(s,e,0,.21,0,.75,.22,.85),t===3)for(let l=0;l<5;l++)je(s,St,(l-2)*.092,.37+Math.abs(l-2)*.022,0,.075,l%2?.21:.35);for(let l of[-1,1]){if(t===4&&Zn(s,e,l*.21,.19,.12,.17,.19,.44),t===5&&(Y(s,e,l*.34,.21,.08,.14,.12,1.04).rotation.y=-l*.48),t===6)for(let h=0;h<3;h++)Y(s,e,l*(.29+h*.055),.21+h*.035,.28,.09,.16,.53-h*.1).rotation.x=.38;t===7&&(Y(s,e,l*.32,.23,0,.24,.18,.96),Y(s,Gt,l*.32,.33,0,.08,.03,.87)),(t===1||t===3)&&(Y(s,e,l*.33,.19,.3,.085,.38,.38).rotation.z=-l*.51),t>=2&&Y(s,t===3?Cs:e,l*.63,.04,0,.19,.16,1.35);for(let h=0;h<o;h++)Y(s,"#1af6fc",l*(.28+h*.035),.16+h*.04,.39,.062,.105,.23);for(let h=0;h<c;h++)Y(s,St,l*(.064+h*.05),.29,-.342,.037,.062,.186);for(let h of[-1,1])if(a||t===7||t===4||t===0||t===2){let u=jg(.432,.018+a*.004,a?"#48fbce":e);u.position.set(l*.63,.147,h*.63),u.rotation.x=1.57,s.add(u)}}for(let l=0;l<c;l++)Y(s,St,(l-2)*.084,.144,.425,.048,.095,.044);Y(s,$e,0,0,0,.49,.25,.78),Y(s,e,0,.13,.025,.52,.11,.73),Y(s,"#263448",0,.23,.07,.29,.135,.52);for(let l of[-.09,.22])Y(s,"#546270",0,.24,l,.307,.14,.045);Y(s,Hi,0,.04,-.42,.34,.26,.18);for(let[l,h,u]of[[.23,$e,-.53],[.165,"#41dbed",-.55],[.115,Hi,-.57]])je(s,h,0,.05,u,l,.04).rotation.x=Math.PI/2;for(let l of[-1,1]){Y(s,"#47ffda",l*.13,.008,.406,.19,.072,.022),Y(s,$e,l*.16,.295,.324,.025,.32,.025).rotation.z=-l*.36,je(s,Cs,l*.218,.46,.324,.062,.047);for(let h of[-1,1]){Y(s,$e,l*.34,0,h*.34,.132,.096,.93).rotation.y=l*h*.78,je(s,e,l*.63,.04,h*.63,.218,.2),je(s,$e,l*.63,-.123,h*.63,.14,.15);let u=bt(i,l*.63,.171,h*.63);r.push(u);for(let f=0;f<3;f++){let p=bt(u);p.rotation.y=f*2*Math.PI/3,Y(p,"#233348",.182,0,0,.37,.025,.082).rotation.x=.25,Y(p,Gt,.365,0,0,.06,.022,.079)}je(u,"#92a2a4",0,.02,0,.09,.06),Gi(u)}}for(let side of [-1,1]){ Y(s,"#0e2038",side*.24,-.17,.03,.044,.27,.54); Y(s,"#64768b",side*.24,-.31,.03,.077,.055,.69); for(let j=0;j<4;j++)Y(s,"#1e2b38",side*.254,.086,.2-j*.092,.025,.048,.045); for(let d of [-1,1]){je(s,"#ffbe50",side*.63,.116,d*.63,.222,.035);Y(s,d<0?"#81f5ff":"#ff452e",side*.63,.02,d*.741,.09,.052,.025)}}je(s,"#0b1b2b",0,.05,-.594,.108,.022).rotation.x=Math.PI/2;je(s,"#acf4fb",-.025,.078,-.61,.027,.014).rotation.x=Math.PI/2;return Gi(s),r}function Vl(i,e,t){let n=bt(i,0,-.9,0),s=t?"#d18b66":"#e2a37d";if(Zn(n,e,0,1,0,.3,.43,.207),je(n,s,0,1.49,0,.43,.39),Zn(n,$e,0,1.68,0,.235,.135,.232),t){Y(n,$e,0,1.55,-.17,.49,.183,.16),Y(n,"#57d5cb",0,1.55,-.26,.34,.09,.024),Y(n,$e,0,1.07,.203,.39,.57,.194),Y(n,$e,0,1,-.38,.39,.12,.19);for(let o of[-1,1])Y(n,St,o*.135,1.15,-.167,.055,.35,.049)}else Y(n,e,0,1.675,-.168,.41,.054,.31);trim=bt(n);Y(trim,"#263854",0,.79,0,.49,.09,.38);Y(trim,"#d1a569",0,.79,-.205,.108,.083,.05);Y(trim,t?"#f69942":"#fff7dd",0,1.255,0,.48,.082,.39);for(let k of [-1,1]){ Y(trim,"#202335",k*.231,1.497,.016,.067,.145,.16); Y(trim,t?"#fdaa34":"#45607a",k*.254,1.5,.016,.046,.09,.114); Y(trim,"#e4f0ef",k*.14,1.09,-.172,.043,.19,.04); if(!t)Y(trim,"#11192e",k*.086,1.509,-.182,.04,.055,.028)}if(!t){Y(trim,"#723325",0,1.411,-.188,.09,.017,.024);Y(trim,"#41415c",0,1.08,.208,.346,.357,.132)}else Y(trim,"#95f6ff",0,1.555,-.283,.21,.023,.02);Gi(trim);let let r=[];for(let o of[-1,1]){let a=bt(n,o*.14,.75),c=bt(n,o*.31,1.23);je(a,$e,0,-.31,0,.22,.657),Y(a,Gt,0,-.657,-.047,.236,.153,.32),je(c,e,0,-.17,0,.181,.421),Zn(c,s,0,-.44,0,.094,.145,.096),c.rotation.x=t?.83:0,c.rotation.z=-o*(t?.36:.07),r.push([a,c,o])}return o=>{for(let[a,c,l]of r){if(t){a.rotation.x=1.19;continue}a.rotation.x=l*Math.sin(o)*.43,t||(c.rotation.x=-a.rotation.x)}}}function iu(i,e,t){let{w:n,h:s,d:r,color:o}=e,a={house:"\u0414\u043E\u043C",small:"\u041C\u0430\u043A\u0435\u0442 \xB7 \u0414\u043E\u043C",car:"\u0410\u0432\u0442\u043E",toy:"\u0422\u0430\u043D\u043A",tower:"\u0411\u0430\u0448\u043D\u044F",hall:"\u0410\u043D\u0433\u0430\u0440"}[e.prefab]||"";if(a.includes("\u0410\u0432\u0442\u043E")){Y(i,o,0,-.19,0,n,.74,r),Y(i,Hi,0,.375,.16,n*.88,.58,r*.57),Y(i,o,0,.73,.16,n*.89,.14,r*.56);for(let c of[-1,1]){Y(i,o,c*n*.44,.4,.19,.08,.56,.11),Y(i,Gt,c*.74,-.08,r*.5,.53,.2,.043),Y(i,Cs,c*.74,-.08,-r*.5,.5,.21,.043);for(let l of[-1,1])je(i,$e,c*n*.45,-.5,l*r*.31,.73,.31).rotation.z=Math.PI/2,je(i,"#bfd0ce",c*n*.517,-.5,l*r*.31,.39,.067).rotation.z=Math.PI/2}Y(i,$e,0,-.31,r*.505,1.06,.22,.07)}else if(a.includes("\u0422\u0430\u043D\u043A")){Y(i,o,0,-.22,0,n*.84,.97,r*.89);for(let c of[-1,1]){Y(i,$e,c*1.35,-.65,0,.76,.93,r);for(let l=-1.65;l<1.8;l+=.82)je(i,St,c*1.743,-.64,l,.64,.094).rotation.z=1.57;Y(i,St,c*1.39,-.07,0,.79,.19,r),Zn(i,Gt,c*.37,.55,.92,.21,.21,.11),Zn(i,$e,c*.37,.57,1.01,.087,.103,.057)}je(i,o,0,.54,0,2,.81),je(i,St,0,1,0,1.28,.21),Zn(i,Cs,0,1.18,0,.22,.125,.22)}else if(a.startsWith("\u0411\u0430\u0448\u043D\u044F")){je(i,o,0,0,0,n,s);for(let c of[-7,6,9,11])je(i,Cs,0,c,0,n+.12,1.36)}else if(a.startsWith("\u0410\u043D\u0433\u0430\u0440")){Y(i,o,0,0,0,n,s,r);for(let c=-5;c<=5;c++)Y(i,$e,c,s*.06,r/2+.03,.09,s*.82,.1);Y(i,Hi,0,-.89,r/2+.12,7,6,.22),Y(i,St,0,2.4,r/2+.14,8,.35,.41);for(let c=-3;c<2;c+=.69)Y(i,"#557288",0,c,r/2+.24,6.9,.068,.04);Y(i,$e,0,s*.48,0,n+.36,.34,r+.39)}else if(a.includes("\u0414\u043E\u043C")){let c=Math.floor(s/3);if(!a.startsWith("\u041C\u0430\u043A\u0435\u0442"))if(t%3===0){for(let l of[-1,1])for(let h of[-1,1])Y(i,$e,l*1.1,s*.5+1,h*1.1,.19,2,.19);je(i,"#b77242",0,s*.5+2.7,0,3.35,2.86);for(let l of[1.6,3.79])je(i,$e,0,s*.5+l,0,3.47,.15);je(i,Gt,0,s*.5+4.19,0,3.68,.22)}else if(t%3===1){for(let l=0;l<4;l++)Y(i,Hi,-n*.31,s*.5+.51,l*2.15-3,3.6,.2,1.91).rotation.x=.25;for(let l of[-1,1])Y(i,Gt,l*n*.44,0,r*.5+.09,.48,s,.42)}else for(let l of[-1,1])Y(i,"#bb5d43",l*n*.25,s*.5+1.18,0,n*.57,.32,r+.42).rotation.z=-l*.3;Y(i,o,0,0,0,n,s,r),Y(i,Gt,0,s/2,0,n+.25,.32,r+.25),Y(i,"#546778",n*.21,s/2+.42,.36,2,.8,2);for(let l of[-1,1])for(let h=0;h<c;h++){let u=-s/2+1.54+h*3;for(let f=-n/2+1.56;f<n/2-.65;f+=2.63)Y(i,Hi,f,u,l*(r/2+.036),1.69,1.71,.12),Y(i,"#83adc1",f,u+.46,l*(r/2+.114),1.5,.51,.054),t%2&&Y(i,Gt,f,u-.92,l*(r/2+.23),2,.15,.57);for(let f=-r/2+1.8;f<r/2-1;f+=3)Y(i,Hi,l*(n/2+.04),u,f,.13,1.61,1.88);t%3===0&&Y(i,Gt,0,u+1.18,l*(r/2+.064),n,.2,.24)}Y(i,$e,0,-s/2+1.24,r/2+.13,1.99,2.51,.19),Y(i,t%2?Cs:St,0,-s/2+2.68,r/2+.32,4,.21,1)}else Y(i,o,0,0,0,n,s,r)}function su(i,e){let t=bt(i);function n(s,r,o,a,c,l,h,u){let f=bt(i,r,o,a);for(let p of t.children.slice(s))f.add(p),p.position.sub(f.position);e.push({x:r,y:o,z:a,w:c,h:l,d:h,root:f,name:u,parts:f.children.slice()}),Gi(f)}Y(t,"#5295ad",0,-2.5,0,490,2,490);for(let s of[-1,1]){Y(t,"#bbc7bd",0,-1.15,s*92,178,2.1,4),Y(t,"#bbc7bd",s*86,-1.15,0,4,2.1,182);for(let o=0;o<4;o++){let a=s*(12+o*4.2);Y(t,"#d7c096",a,.04,35,3.8,.11,14)}for(let o of[29,41])for(let a of[35,45]){let c=t.children.length;Y(t,"#9b5b3e",s*a,.52,o,3,.18,.72),Y(t,"#9b5b3e",s*a,.94,o+.35,3,.62,.12);for(let l of[-1,1])Y(t,$e,s*a+l,.26,o,.11,.52,.62);n(c,s*a,.52,o,3,1,.75,"\u0421\u043A\u0430\u043C\u044C\u044F")}let r=t.children.length;je(t,"#b1c6bb",s*40,.21,35,6.6,.46),je(t,"#4babca",s*40,.48,35,6,.12),je(t,Gt,s*40,.95,35,1.3,1.04),je(t,"#4babca",s*40,1.51,35,2.6,.23),n(r,s*40,.8,35,6.6,1.6,6.6,"\u0424\u043E\u043D\u0442\u0430\u043D");for(let o=0;o<6;o++){let a=t.children.length,c=s*(36+o*5.7),l=-37;Y(t,o%2?"#bd5939":"#32627d",c,1.52,l,5.4,3,7);for(let h=0;h<8;h++)Y(t,$e,c-2.42+h*.685,1.52,l+3.51,.072,2.77,.07);n(a,c,1.52,l,5.4,3,7,"\u041A\u043E\u043D\u0442\u0435\u0439\u043D\u0435\u0440")}}Y(t,"#78987d",0,-.23,0,177,.4,188);for(let s of[18,49,-10])Y(t,"#566074",0,-.034,s,166,.08,10);for(let s of[-30,30,0]){Y(t,"#545d70",s,-.017,29,12,.06,104);for(let r=-4;r<80;r+=6)for(let o of[-5,5])Y(t,Gt,s+o,.024,r,.146,.018,3)}for(let s of[11,25,42,56])for(let r=-4;r<5;r++)Y(t,Gt,r,.026,s,.52,.015,2);Y(t,"#4e5867",0,-.01,-42,46,.086,60);for(let s of[-22,22])for(let r=-70;r<-12;r+=3)Y(t,St,s,.044,r,.44,.02,1.81);for(let s of[-12,-71])for(let r=-22;r<23;r+=3)Y(t,St,r,.046,s,1.78,.02,.45);for(let s of[-7,-2,3,8])for(let r of[-1,1])Y(t,"#3debd2",r*.77,.04,s,.36,.025,2.38).rotation.y=r*.83;for(let s of[-4,4])Y(t,St,s,.16,16,.21,.29,5);for(let s of[-1,1]){for(let r of[-5,3,9,29,39,59]){let o=s*5.82,a=t.children.length;je(t,$e,o,1.76,r,.17,3.52),Y(t,"#ffec99",o,3.65,r,.59,.56,.59),Y(t,$e,o,4,r,.7,.14,.7),n(a,o,2,r,.68,4,.68,"\u0424\u043E\u043D\u0430\u0440\u044C")}for(let r of[-14,-21,-28,-35,-42]){let o=s*20,a=t.children.length;Y(t,"#f7762a",o,.8,r,.28,.53,3.8);for(let c=-1;c<=1;c++)Y(t,Gt,o,.8,r+c*1.25,.3,.54,.48);for(let c of[-1,1])Y(t,$e,o,.3,r+c*1.5,.28,.6,.28);n(a,o,.55,r,.31,1.1,3.8,"\u041E\u0433\u0440\u0430\u0436\u0434\u0435\u043D\u0438\u0435")}}for(let s=0;s<80;s++){let r=(s%2?1:-1)*(8+Math.floor(s/2)%4*14.35),o=-5+Math.floor(s/8)*8.55;if(Math.abs(o-18)<4||Math.abs(o-49)<4)continue;let a=t.children.length;je(t,"#735747",r,1.15,o,.34,2.32),ua(t,new nr(1),s%3?"#388765":"#8fa843",r,3.13,o,1.47,1.65+s%3*.38,1.42),n(a,r,2.34,o,1.5,4.7,1.5,"\u0414\u0435\u0440\u0435\u0432\u043E")}for(let s=0;s<48;s++){let r=s*2.4,o=8+s*7%27,a=Math.sin(r)*141,c=Math.cos(r)*141;Y(t,s%3?"#889baa":"#a7a5a6",a,o/2-2,c,12,o,14),Y(t,"#576576",a,-2,c,29,3,29);for(let l=2;l<o-2;l+=3)Y(t,"#546478",a,l,c,12.09,1.14,14.09);s%3===0&&Y(t,"#71808c",a,o-1,c,7,3,9)}kl(i,"\u041F\u041E\u041B\u0418\u0413\u041E\u041D",0,.052,-16,11,2.2,"#26374a","#ffcb4e").rotation.x=-Math.PI/2,Gi(t)}function ru(i,e){let t=bt(i);function n(h,u,f,p,g,_,m){Y(t,h,u,f,p,g,_,m),e.push({x:u,y:f,z:p,w:g,h:_,d:m,root:{position:Wt(u,f,p)}})}let s="#ae6543",r="#ffefd2",o="#16344c",a="#30cbd6";n(o,0,4.42,19.5,10.96,8.84,10.99);for(let h of[16,19,22])for(let u of[2,5.6])for(let f of[-1,1])Y(t,a,5.5*f,u,h,.1,1.9,1.7);n("#405679",0,11.38,25,11,4.8,.22),n("#465d80",0,13.85,19.5,11,.22,11);for(let h of[-1,1]){n("#56678b",5.49*h,11.38,19.5,.22,4.8,11),n("#465d80",4.26*h,11.38,14,2.52,4.8,.25),Y(t,a,3*h,11.36,14.18,.086,4.5,.08);for(let u=0;u<7;u++)Y(t,"#163a58",h*(3.25+u*.31),11.38,14.28,.24,4.57,.22)}n(o,0,9.37,14,6,.74,.3),n(o,0,13.46,14,6,.62,.3),Y(t,r,0,9.78,14,6.1,.14,.72);for(let h=0;h<22;h++)Y(t,h%2?"#b57b59":"#c28661",0,9.008,14.25+h*.5,10.9,.012,.49);n(s,-2.1,9.85,18.86,3.8,.14,1.4);for(let h of[-3.78,-.44])Y(t,o,h,9.4,18.81,.12,.8,1.22);Y(t,$e,-1.92,10.5,18.54,1.85,1.11,.12),Y(t,a,-1.92,10.51,18.612,1.77,1,.026),Y(t,$e,-1.92,9.97,19.24,1.06,.062,.36),Y(t,$e,-3.39,10.39,18.9,.56,.96,.85);for(let h=0;h<2;h++)je(t,a,-3.39,10.2+h*.39,19.34,.329,.046).rotation.x=1.57;Y(t,"#0e6371",-1.92,9.47,20,.89,.16,.9),Y(t,"#0e6371",-1.92,9.88,20.44,.88,1.05,.17),je(t,$e,-1.92,9.24,20,.16,.47),n(s,3.79,9.32,20.46,2.66,.61,4.55),Y(t,r,3.79,9.75,20.46,2.64,.34,4.48),Y(t,"#387bc5",3.79,9.95,19.85,2.69,.2,3.34);for(let h of[3.19,4.39])Y(t,r,h,10,22,1.1,.28,.74);Y(t,St,3.79,10.07,18.88,2.71,.04,.32),Y(t,"#287882",0,9.04,21.6,4.22,.04,3.36);for(let h=0;h<3;h++)Y(t,r,0,9.07,20.5+h*.22,4,.02,.061);Y(t,o,-4.8,10.44,16,1.29,2.88,2);for(let h=0;h<5;h++)Y(t,s,-4.78,9.2+h*.59,16,1.42,.09,2.1);Gi(t),kl(i,"ORBIZ   /   ONLINE",-1.92,10.5,18.632,1.69,.33,o,"#73ffe2"),kl(i,"STUDIO  07",4.16,11.35,14.44,2.24,.5);let c=new Wn(16764307,43,10);c.position.set(1,12.6,19.7),i.add(c);let l=new Wn(5623039,16,6);l.position.set(-2,11.5,19),i.add(l)}var zl=new Map;function jg(i,e,t){return zl.has(e)||zl.set(e,new An(i,e,6,28)),Rs.has(t)||Rs.set(t,new Gn({color:t})),new ct(zl.get(e),Rs.get(t))}function ou(i){let e=[bt(i),bt(i),bt(i)];for(let t of[-1,1]){let n=new Wn(t>0?16724144:60159,25,7);n.position.set(t*4,11,20),e[0].add(n);for(let r of[9.18,13.58])Y(e[0],t>0?"#ff3aa8":"#33ebff",5.31*t,r,19.5,.1,.132,10.6);Y(e[0],"#bd68ff",t*2.7,13.55,14.48,5.4,.15,.15);let s=bt(e[1],-1.92+t*1.41,10.55,18.79);s.rotation.y=-t*.42,Y(s,$e,0,0,0,.92,1.43,.123),Y(s,t>0?"#ff489b":"#22d6ff",0,0,.07,.82,1.29,.033);for(let r=0;r<6;r++)Y(s,Gt,-.08,.43-r*.12,.094,.36+r%3*.1,.024,.01);Y(e[1],$e,-1.92+t*1.12,10.08,19.32,.27,.39,.24),je(e[1],St,-1.92+t*1.12,10.08,19.46,.17,.041).rotation.x=1.57;for(let r=0;r<4;r++)Y(e[2],St,t*(3.25+r*.55),11.35,14.56,.082,4.35,.09)}Y(e[2],"#6b33bf",0,9.087,21.6,4.32,.02,3.54);for(let t of[-2,2])Y(e[2],St,t,9.11,21.6,.098,.02,3.4);return Y(e[2],"#702cc5",3.79,10.135,19.87,2.7,.126,3.39),Y(e[2],St,3.79,10.21,19,2.71,.04,.32),je(e[2],$e,1.95,9.62,16,1,1.22),je(e[2],St,1.95,10.54,16,.22,.77),Zn(e[2],St,1.95,11,16,.54,.42,.54),t=>e.forEach((n,s)=>n.visible=s<t)}var ot=[],fa=[],pa=[],au=[],Jn=new Set,Hl=new Map,Gl=new Map,Ct={coins:0,stock:1,wait:15,speed:14,brake:5,inspect:!1},sn=["speed","stop","income"].map(i=>({stat:i,step:0,price:0,cap:0})),Wl=i=>pa.find(e=>e.match.split("|").some(t=>t.trim()&&i.includes(t.trim()))),Is=i=>Wl(i)?.rank??0,ma=(i,e,t)=>i+ot[e].extra+t*sn[0].step;function lu(i,e,t){switch(i){case"prefab3":Gl.set(t.id,e.kind);break;case"bind3":Hl.set(e.code,e.action);break;case"vehicle3":Object.assign(Ct,{vehicle:t.id,speed:e.speed,brake:e.brake});break;case"seat3":Ct.seat=t.id;break;case"scenery3":Jn.add(e.pack);break;case"bank3":Object.assign(Ct,e);break;case"inspect3":Ct.inspect=e.enabled==="yes";break;case"steer3":case"arena3":Object.assign(Ct,e);break;case"product3":ot.length<32&&ot.push({...e,name:e.label,rank:Math.round(e.rank),cost:Math.round(e.cost)});break;case"style3":au[Math.round(e.slot)-1]={color:/^#[0-9a-f]{6}$/i.test(e.color)?e.color:"#34aaff",scale:e.scale,skin:Math.round(e.skin)-1};break;case"prize3":pa.length<100&&pa.push(e);break;case"room3":fa.length<3&&fa.push([e.label,e.info,Math.round(e.cost)]);break;case"upgrade3":Object.assign(sn.find(n=>n.stat===e.stat),e);break;default:return!1}return!0}function cu(){if(!Ct.vehicle)throw Error("\u0414\u043E\u0431\u0430\u0432\u044C \u0431\u043B\u043E\u043A \xAB\u042D\u0442\u043E\u0442 \u043E\u0431\u044A\u0435\u043A\u0442 \u2014 \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\xBB \u043F\u043E\u0434 \u0441\u043E\u0431\u044B\u0442\u0438\u0435\u043C \u0441\u0431\u043E\u0440\u043A\u0438 \u0441\u0446\u0435\u043D\u044B.");ot.length||ot.push({name:"\u0411\u0430\u0437\u043E\u0432\u0430\u044F",rank:1,cost:1,extra:0}),ot.forEach((i,e)=>Object.assign(i,{skin:e%8,scale:.7,color:"#36decb"},au[e],{desc:pa.filter(t=>t.rank===i.rank).map(t=>t.match.split("|").join(", ")).join(", ")}))}var mi=i=>document.getElementById(i),e0=[["\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C","\u26A1"],["\u0422\u043E\u0440\u043C\u043E\u0436\u0435\u043D\u0438\u0435","\u25CE"],["\u0414\u043E\u0445\u043E\u0434","\u2605"]];function hu(i,e,t,n){let s=e.data,r=e0.map(([f,p],g)=>[f,"+"+sn[g].step+[" \u043C/\u0441 \xB7 \u043A\u0440\u044B\u043B\u044C\u044F"," \xB7 \u043A\u043E\u043B\u044C\u0446\u0430","% \xB7 \u043F\u043E\u043B\u043E\u0441\u044B"][g],p]),o=f=>{let p=document.createElement("span");return p.textContent=f,p.innerHTML},a="fleet",c=new Map;function l(f){let p=f+":"+s.levels.join("");if(c.has(p))return c.get(p);let g=new Ri,_=new Li(-1.48,1.48,1.48,-1.48,.01,20);g.background=new ze("#ffffff");let m=bt(g);da(m,ot[f].color,ot[f].skin,s.levels),_.position.set(1.7,2.4,-3.3),_.lookAt(0,0,0);let d=new Di("#fff8e6",2.4);d.position.set(3,5,-4),g.add(d,new Pi("#ffffff","#bdceff",2));let b=i.domElement,T=Math.min(520,b.width,b.height),y=i.getPixelRatio();i.setViewport(0,0,T/y,T/y),i.render(g,_);let A=document.createElement("canvas");A.width=A.height=320,A.getContext("2d").drawImage(b,0,b.height-T,T,T,0,0,320,320),i.setViewport(0,0,b.width/y,b.height/y),m.traverse(R=>R.geometry?.dispose());let E=A.toDataURL();return c.set(p,E),E}let h;mi("shop").addEventListener("close",()=>clearTimeout(h));function u(){clearTimeout(h);let f=Math.max(0,Math.ceil((s.ready-Date.now())/1e3));f&&a==="fleet"&&!e.price(0)&&(h=setTimeout(u,1e3)),mi("bank").textContent="\u25CF "+s.coins.toLocaleString("ru"),mi("offers").replaceChildren(),mi("offers").className=a;for(let g of document.querySelectorAll("#tabs button"))g.setAttribute("aria-pressed",String(a===g.dataset.tab));mi("save").textContent=!e.price(0)&&a==="fleet"?"\u0411\u0430\u043D\u043A\u0440\u043E\u0442\u0441\u0442\u0432\u043E! \u041C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0430\u044F \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442 \u043F\u0435\u0440\u0432\u0443\u044E \u043C\u043E\u0434\u0435\u043B\u044C \u0431\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u043E. \u0423\u043B\u0443\u0447\u0448\u0435\u043D\u0438\u044F \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0442\u0441\u044F.":s.volatile?"\u0425\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0435 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E. \u041F\u0440\u043E\u0433\u0440\u0435\u0441\u0441 \u0442\u043E\u043B\u044C\u043A\u043E \u0432 \u044D\u0442\u043E\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0435.":a==="fleet"?"\u0426\u0435\u043D\u0430 \u0437\u0430 1 \u0434\u0440\u043E\u043D. \u0412 \xAB\u0420\u0430\u0437\u0440\u0443\u0448\u0435\u043D\u0438\u044F\u0445\xBB \u0441\u0442\u043E\u043B\u043A\u043D\u043E\u0432\u0435\u043D\u0438\u0435 \u0441 \u0434\u0435\u043A\u043E\u0440\u0430\u0446\u0438\u0435\u0439 \u0440\u0430\u0441\u0445\u043E\u0434\u0443\u0435\u0442 \u0434\u0440\u043E\u043D \u0434\u0430\u0436\u0435 \u043F\u0440\u0438 \u043D\u0435\u0443\u0434\u0430\u0447\u0435. \u0412 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u043C \u043F\u043E\u043B\u0451\u0442\u0435 \u043F\u043E\u0442\u0435\u0440\u044C \u043D\u0435\u0442.":a==="mods"?"\u0423\u043B\u0443\u0447\u0448\u0435\u043D\u0438\u044F \u043E\u0441\u0442\u0430\u044E\u0442\u0441\u044F \u043D\u0430\u0432\u0441\u0435\u0433\u0434\u0430 \u0438 \u043C\u0435\u043D\u044F\u044E\u0442 \u0432\u0438\u0434 \u0432\u0441\u0435\u0445 \u043C\u043E\u0434\u0435\u043B\u0435\u0439.":"\u041F\u043E\u043A\u0443\u043F\u0430\u0439 \u0443\u0440\u043E\u0432\u043D\u0438 \u043F\u043E \u043F\u043E\u0440\u044F\u0434\u043A\u0443. \u041D\u043E\u0432\u0430\u044F \u043E\u0431\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u043F\u043E\u044F\u0432\u0438\u0442\u0441\u044F \u0441\u0440\u0430\u0437\u0443.",(a==="fleet"?ot:a==="mods"?r:fa).forEach((g,_)=>{if(a==="mods"&&!sn[_].cap)return;let m=document.createElement("article"),d=a==="fleet",b=a==="home",T=d&&s.selected===_&&s.stock[_]>0,y=b?_<s.home:!d&&s.levels[_]>=sn[_].cap,A=b&&_>s.home,E=d?e.price(_):b?g[2]:e.cost(_),R=d?'<img alt="" src="'+l(_)+'">':b?["\u2726","\u25A3","\u265B"][_]:g[2];m.className="skin"+(d?g.skin:_)+(T?" chosen":""),m.innerHTML='<div class="art">'+R+"<span>"+(d?"\u041A\u041B\u0410\u0421\u0421 "+g.rank:b?"\u042D\u0422\u0410\u041F "+(_+1):"\u0423\u0420. "+s.levels[_]+" / "+sn[_].cap)+"</span></div><h3>"+o(d?g.name:g[0])+'</h3><div class="desc">'+o(d?ma(t,_,s.levels[0])+" \u043C/\u0441 \xB7 "+g.desc:g[1])+"</div>";function P(S,v,I,U){let B=document.createElement("button");B.className=U,B.textContent=S,B.disabled=I,B.onclick=()=>{e.order(v,_)&&(n(v,_),u())},m.append(B)}d&&P((T?"\u2713 \u0412\u044B\u0431\u0440\u0430\u043D":s.stock[_]?"\u0412\u044B\u0431\u0440\u0430\u0442\u044C":"\u0412 \u0430\u043D\u0433\u0430\u0440\u0435")+" \xB7 "+s.stock[_],"pick",T||!s.stock[_],"pick"),P(y?"\u2713 \u0413\u043E\u0442\u043E\u0432\u043E":A?"\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u044D\u0442\u0430\u043F "+_:E?(d?"\u041A\u0443\u043F\u0438\u0442\u044C":"\u0423\u043B\u0443\u0447\u0448\u0438\u0442\u044C")+"  \u25CF "+E:f?"\u0420\u0435\u043C\u043E\u043D\u0442 \xB7 "+f+" \u0441":"\u0417\u0430\u0431\u0440\u0430\u0442\u044C \u0431\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u043E",a,!E&&f>0||y||A||s.coins<E,"buy"),mi("offers").append(m)})}for(let f of document.querySelectorAll("#tabs button"))f.onclick=()=>{a=f.dataset.tab,u()};return()=>{a="fleet",u(),mi("shop").showModal(),mi("shop").scrollTop=0}}function uu(i,e){let t=()=>({coins:Math.round(Ct.coins),ready:0,levels:[0,0,0],total:0,stock:ot.map((m,d)=>d===0?Math.round(Ct.stock):0),home:0,selected:0}),n=t(),s=e+".previous",r=(m,d=1e9)=>Number.isInteger(m)&&m>=0&&m<=d;try{let m=JSON.parse(i.getItem(e));if(m){if(m.stock?.length===4&&ot.length===8&&e==="orbiz.district.coins.1"){let d=[0,2,4,6],b=m.stock;m.stock=ot.map((T,y)=>b[d.indexOf(y)]??0),m.selected=d[m.selected]??0}for(let[d,b]of[["ready",1e13],["coins",1e9],["total",1e9],["selected",ot.length-1],["home",3]])r(m[d],b)&&(n[d]=m[d]);for(let[d,b,T]of[["stock",ot.length,1e6],["levels",3,5]])Array.isArray(m[d])&&m[d].length===b&&m[d].every(y=>r(y,T))&&(n[d]=m[d])}}catch{}function o(){try{i.setItem(e,JSON.stringify(n))}catch{n.volatile=!0}}function a(m){return Math.round(sn[m].price*2**n.levels[m])}function c(m){return m===0&&n.coins<ot[0].cost&&!n.stock.some(Boolean)?0:ot[m].cost}function l(m,d){let b;if(m==="pick")return!ot[d]||!n.stock[d]?!1:(n.selected=d,o(),!0);if(m==="fleet"&&ot[d])b=c(d);else if(m==="home"&&d===n.home&&decor[d])b=decor[d][2];else if(m==="mods"&&n.levels[d]<sn[d].cap)b=a(d);else return!1;return b===0&&n.ready>Date.now()||n.coins<b?!1:(n.coins-=b,b===0&&(n.ready=0),m==="fleet"&&(n.stock[d]++,n.selected=d),m==="home"&&n.home++,m==="mods"&&n.levels[d]++,o(),!0)}function h(m){let d=Wl(m);return!d||ot[n.selected].rank<d.rank?0:Math.round(d.coins*(1+sn[2].step/100*n.levels[2]))}function u(){n.stock[n.selected]&&(n.stock[n.selected]--,c(0)===0&&(n.ready=Date.now()+Ct.wait*1e3),o())}function f(m){n.coins=Math.round(Math.max(0,Math.min(1e9,n.coins+m))),o()}function p(m){n.total++,f(m)}function g(m=!1){try{let d=i.getItem(s);if(m&&!d)return!1;i.setItem(s,JSON.stringify(n));try{i.setItem(e,m?d:JSON.stringify(t()))}catch(b){throw d?i.setItem(s,d):i.removeItem(s),b}return!0}catch{return!1}}function _(){try{return!!i.getItem(s)}catch{return!1}}return{restart:g,canUndo:_,data:n,cost:a,price:c,order:l,reward:h,spend:u,pay:p,credit:f}}function du(i,e,t){let n=new or,s=new He,r=[],o=[],a=[],c=new Map(e.filter(u=>u.parts).map(u=>[u.root,u]));function l(u,f){if(u!==t){f=c.get(u)||f,u.isMesh&&r.push({obj:u,owner:f});for(let p of u.children)l(p,f)}}l(i);let h=new Map(r.map(({obj:u,owner:f})=>[u,f]));return u=>{u.updateMatrixWorld(),i.updateMatrixWorld(),n.setFromCamera(s,u),o.length=a.length=0;for(let{obj:f}of r){let p=f;for(;p&&p.visible;)p=p.parent;p||o.push(f)}return n.intersectObjects(o,!1,a),a.length?h.get(a[0].object):null}}function fu(i,e,t){let n=p=>Math.max(...p.scale.toArray())>3,s=[],o=new Ks(new ir(1,0),new hn({color:16771012,transparent:!0,opacity:.27,depthWrite:!1}),38);o.frustumCulled=!1,i.add(o);let a=new Wn(16760391,0,17),c=new ct(new Hn(1,24,16),new hn({color:16771996,transparent:!0,depthWrite:!1}));i.add(a,c),c.visible=!1,o.count=0;let l=new At,h=9,u={count:0,kick:0,parts:s,limit:88};function f(p){let g=s.splice(p,1)[0];i.remove(g.o)}return u.burst=(p,g,_)=>{if(_&&(p.gone=!0,p.root.visible=!1,u.count++),h=0,u.kick=.26,t(),a.position.copy(g),c.position.copy(g),c.material.color.set(_?16767825:16730230),!!_){for(let m of p.parts.slice(0,54)){s.length>=88&&f(0);let d=m.clone();d.position.add(p.root.position),n(d)&&d.scale.clampScalar(.06,3),i.add(d),s.push({o:d,base:d.scale.clone(),v:Wt(Math.random()*9-4.5,2+Math.random()*5,Math.random()*9-4.5),life:2.4+Math.random()*1.1,spin:Math.random()*6-3})}return!0}},u.update=p=>{h+=p,u.kick=Math.max(0,u.kick-p),a.intensity=160*Math.max(0,1-h*6),c.visible=h<.34,c.scale.setScalar(.3+h*18),c.material.opacity=Math.max(0,.62-h*1.9),o.count=h<1.6?38:0;for(let g=0;g<o.count;g++){let _=g*2.39,m=(1+h*3)*(1+g%4*.25);l.position.set(Math.sin(_)*m,h*(.5+g%5)-.4,Math.cos(_)*m).add(a.position),l.scale.setScalar((.58+h*.9)*(1-h/1.6)),l.updateMatrix(),o.setMatrixAt(g,l.matrix)}o.count&&(o.instanceMatrix.needsUpdate=!0);for(let g=s.length-1;g>=0;g--){let _=s[g];if(_.life-=p,_.life<=0){f(g);continue}_.v.y-=13*p,_.o.position.addScaledVector(_.v,p),_.o.position.y<.24&&(_.o.position.y=.24,_.v.y=Math.abs(_.v.y)*.25,_.v.multiplyScalar(.82),_.spin*=.75),_.o.rotation.x+=p*_.spin,_.o.rotation.z+=p*_.spin*.7,_.o.scale.copy(_.base).multiplyScalar(Math.min(1,_.life*1.6))}},u.reset=()=>{for(;s.length;)f(0);u.count=0,u.kick=0,h=9,u.update(0);for(let p of e)p.parts&&(p.gone=!1,p.root.visible=!0)},u}var we=i=>document.getElementById(i),jn=we("view");Qh("district")();var jl;try{jl=localStorage}catch{}var ut,ga,Kn=matchMedia("(pointer:coarse)").matches;Kn&&(we("intro").textContent="\u041D\u0430\u0436\u043C\u0438 \xAB\u041F\u0443\u043B\u044C\u0442\xBB \u0438 \u043B\u0435\u0442\u0438 \u0432\u043F\u0435\u0440\u0451\u0434 \u0447\u0435\u0440\u0435\u0437 \u043E\u043A\u043D\u043E. \u0412\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u0432\u0432\u0435\u0440\u0445 \u0434\u043B\u044F \u0441\u0430\u043B\u044C\u0442\u043E. \u21B6 \u0438 \u21B7 \u2014 \u043A\u0440\u0435\u043D.",document.querySelector(".fine").textContent="\u0422\u043E\u0440\u043C\u043E\u0437\u0438 \u0437\u0430\u0440\u0430\u043D\u0435\u0435! \u0412 \xAB\u0420\u0430\u0437\u0440\u0443\u0448\u0435\u043D\u0438\u044F\u0445\xBB \u0441\u0438\u043B\u044C\u043D\u044B\u0439 \u0443\u0434\u0430\u0440 \u043E \u0441\u0442\u0435\u043D\u0443 \u0438\u043B\u0438 \u0437\u0435\u043C\u043B\u044E \u0441\u0442\u043E\u0438\u0442 \u0434\u0440\u043E\u043D\u0430.");var Ut,Dt=!1;function t0(i,e){if(Bt)for(let[t,n]of(e?[523,659,784,1046]:[560+22*i,840+33*i]).entries()){let s=Bt.createOscillator(),r=Bt.createGain(),o=Bt.currentTime+t*(e?.12:.065);s.frequency.value=n,r.gain.setValueAtTime(.001,o),r.gain.exponentialRampToValueAtTime(.053,o+.01),r.gain.exponentialRampToValueAtTime(.001,o+.31),s.connect(r),r.connect(Bt.destination),s.start(o),s.stop(o+.34)}}var gu,$l,_u,xu,yu,dn=0,_a="";function vu(){let i=ut.data.selected,e=ot[i];ce.speed=ma($l,i,ga[0]),ce.stop=_u*.4+ga[1]*sn[1].step,ce.scale=e.scale,xu(ut.data.home),fn.traverse(t=>t.geometry?.dispose()),fn.clear(),fn.scale.setScalar(e.scale),Mu=da(fn,e.color,e.skin,ga),window.orbizEditor?.moving(fn,Ct.vehicle,[1.9,.45,1.9])}we("resume").onclick=()=>we("shop").close();we("shop").onclose=()=>va(It);var Xi;try{Xi=new la({canvas:jn,antialias:new URLSearchParams(location.search).get("quality")!=="low"})}catch(i){throw we("intro").textContent="\u0414\u043B\u044F \u043F\u043E\u043B\u0451\u0442\u0430 \u043D\u0443\u0436\u0435\u043D WebGL 2. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0430\u043F\u043F\u0430\u0440\u0430\u0442\u043D\u043E\u0435 \u0443\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u0435 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430.",document.querySelector(".modes").hidden=!0,i}Xi.setPixelRatio(Math.min(new URLSearchParams(location.search).get("quality")==="low"?.75:Kn?1:1.5,devicePixelRatio));Xi.shadowMap.enabled=new URLSearchParams(location.search).get("quality")!=="low";Xi.shadowMap.type=ar;var Rt=new Pt(64,1,.05,410);onresize=()=>{Xi.setSize(innerWidth,innerHeight),Rt.aspect=innerWidth/innerHeight,Rt.updateProjectionMatrix()};onresize();var Lt,$n,xr,fn,Kl,Mu,_i,ce,Ql,rn={},pn=!1,gi=!1,It=!1,xa=!1,Pn=0,pu=0,Su="",Qn=0,Bt;function n0(){if(!Bt)return;let i=Bt.sampleRate*.52|0,e=Bt.createBuffer(1,i,Bt.sampleRate),t=e.getChannelData(0);for(let o=0;o<i;o++)t[o]=(Math.random()*2-1)*(1-o/i)**3;let n=Bt.createBufferSource(),s=Bt.createBiquadFilter(),r=Bt.createGain();s.frequency.value=1850,s.frequency.exponentialRampToValueAtTime(110,Bt.currentTime+.43),r.gain.value=.45,n.buffer=e,n.connect(s).connect(r).connect(Bt.destination),n.start()}function i0(i,e){const editor=window.orbizEditor;
const district=editor&&i.sceneKey==="7170c0ee-ba29-4b30-8f3b-005a9827783e";
let t=i.sprites.filter(o=>o.world&&o.world.shape!=="group"&&o.visible!==!1).map(o=>({id:o.id,name:o.name,x:o.x/12,y:o.y/12,z:(o.modelDepth||0)/12,w:o.world.scale[0],h:o.world.scale[1],d:o.world.scale[2],role:o.world.role,color:o.world.color,solid:o.world.body==="fixed"})),n=t.find(o=>o.id===Ct.vehicle);if(!n)throw Error("\u0422\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442 \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C \u0432\u0438\u0434\u0438\u043C\u044B\u043C \u043E\u0431\u044A\u0435\u043A\u0442\u043E\u043C 3D.");let s=t.find(o=>o.id===Ct.seat)||{...n,z:n.z+3};_u=Ct.brake,Lt=new Ri,Lt.background=new ze("#94d7f3"),Lt.fog=new ds("#c3e3ed",.0087);let r=new Di("#fff0d6",2.24);if(r.position.set(-49,75,42),r.castShadow=!0,Object.assign(r.shadow.camera,{left:-102,right:102,top:102,bottom:-102,far:240}),r.shadow.camera.updateProjectionMatrix(),r.shadow.mapSize.setScalar(Kn?1024:2048),r.shadow.normalBias=.035,r.shadow.bias=-2e-4,Lt.add(r,new Pi("#f0fbff","#b3adbb",1.68)),$n=[],Jn.has("streets")){
 if(district)editor.districtLayer(Lt,$n,su,editor.objects.get("dc19c3c6-474c-4c20-9dca-ac35a737150a"),[0,-.17,0],[150,.32,150]);
 else su(Lt,$n)
}else{let o=new ct(new Vn(500,500),new Gn({color:"#738974"}));o.rotation.x=-Math.PI/2,Lt.add(o)}xu=()=>{};
if(Jn.has("room")){
 if(district)xu=editor.districtLayer(Lt,$n,(root,boxes)=>{ru(root,boxes);return ou(root)},editor.objects.get("62289e40-ee61-45ed-97e3-ff31cbcbbfc5"),[0,8.9,19.5],[11,.2,11])||xu;
 else{ru(Lt,$n);xu=ou(Lt)}
}
xr=bt(Lt),fn=bt(Lt),Kl=Vl(xr,s.color,!0),Ql=[];for(let[o,a]of t.entries()){if(a.prefab=Gl.get(a.id)||"box",a===s||a===n)continue;
let actor=editor?.objects.get(a.id);
if(a.prefab==="skip"&&!actor?.world.scenery&&!actor?.world.replaced)continue;
let c=bt(Lt,a.x,a.y,a.z);
if(actor&&(actor.world.replaced||actor.world.scenery||!Gl.has(a.id)&&a.role!=="resident")){
 a.root=c;editor.mount(c,a.id,true);if(a.solid)$n.push(a);continue
}
if(actor)c.rotation.set(...[actor.modelPitch,actor.modelYaw,actor.modelRoll].map(v=>(v||0)*Math.PI/180),"YXZ");
if(a.root=c,a.role==="resident"){if(!Jn.has("people"))continue;Ql.push({name:a.name,root:c,x:a.x,z:a.z,anim:Vl(c,a.color,!1)});c.rotation.set(0,0,0);editor?.moving(c,a.id,[.8,1.8,.8]);continue}if(iu(c,a,o),a.prefab==="house"){ const {w:W,h:H,d:L}=a; for(let side of [-1,1]){   Y(c,"#37425a",side*(W/2-.16),0,L/2+.065,.15,H,.125);   Y(c,"#eae6d9",0,H/2-.23,side*(L/2+.065),W+.22,.18,.18);   for(let k=0;k<Math.floor(H/3);k+=2){    let x=(o%2?1:-1)*W*.23,y=-H/2+k*3+.46,z=side*(L/2+.31);    Y(c,"#dad9cd",x,y,z,1.94,.11,.63);    Y(c,"#273c50",x,y+.66,z+side*.27,1.91,.068,.066);    for(let j=-2;j<=2;j++)Y(c,"#415169",x+j*.46,y+.33,z+side*.27,.045,.66,.045);    Y(c,"#b75136",x-.38,y+.17,z,.69,.24,.21);    Zn(c,"#478b57",x-.38,y+.33,z,.4,.19,.15)   } }}if(a.solid){a.parts=c.children.slice();for(let l=a.parts.length-1;l>=0;l--){let h=a.parts[l];if(!(h.scale.y<3||h.scale.x<5)){a.parts.splice(l,1);for(let u=0;u<8;u++){let f=h.clone();f.scale.multiplyScalar(.5),f.position.add(Wt(f.scale.x*(u&1?.5:-.5),f.scale.y*(u&2?.5:-.5),f.scale.z*(u&4?.5:-.5))),a.parts.push(f)}}}}if(Gi(c),actor?.world.finish&&editor.applyFinish(c,actor.world),a.solid&&$n.push(a),a.prefab==="house"){let l=o%3===0?[0,2.2,0,3.6,4.4,3.6]:o%3===1?[-a.w*.31,.42,0,3.6,.84,8.5]:[0,1.1,0,a.w,2.2,a.d],[h,u,f,p,g,_]=l,m=a.x+h,d=a.y+a.h/2+u,b=a.z+f;$n.push({owner:a,get gone(){return a.gone},x:m,y:d,z:b,w:p,h:g,d:_,root:{position:Wt(m,d,b)}})}}ce=eu({...s},{...n},$n,Ct.speed,Ct),Jn.has("streets")&&e==="orbiz-district-blocks-v1"&&(Ut=Kh(Lt,jl,ya+".rings.1",t0),we("circuit").hidden=!1,we("intro").textContent=Ut.run.best?"\u041A\u043E\u043B\u044C\u0446\u0435\u0432\u0430\u044F \u0433\u043E\u043D\u043A\u0430 \xB7 \u0440\u0435\u043A\u043E\u0440\u0434 "+_r(Ut.run.best.time):"\u041D\u043E\u0432\u044B\u0439 \u043C\u0430\u0440\u0448\u0440\u0443\u0442 \xB7 14 \u043A\u043E\u043B\u0435\u0446 \u043D\u0430\u0434 \u043A\u0440\u044B\u0448\u0430\u043C\u0438 \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0430."),$l=ce.speed,vu(),editor?.moving(xr,s.id,[.75,1.8,.75]),yu=hu(Xi,ut,$l,(o,a)=>{mt.variables.set("\u041F\u043E\u043A\u0443\u043F\u043A\u0430",a+1),mt.variables.set("\u0420\u0430\u0437\u0434\u0435\u043B",o),mt.trigger("purchase3",void 0,a+1)}),gu=du(Lt,$n,fn),_i=fu(Lt,$n,n0),gi=!1,Qn=0}function Wi(i){Su=i,Qn=Pn+1.6}function ec(){pn&&(pn=!1,rn={},mt?.keys.clear(),document.exitPointerLock?.(),we("panel").hidden=!1,we("hud").hidden=!0,we("panel").classList.add("paused"),we("eyebrow").textContent="\u041F\u0410\u0423\u0417\u0410",we("intro").textContent=(It?"\u0420\u0430\u0437\u0440\u0443\u0448\u0435\u043D\u0438\u044F":"\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043F\u043E\u043B\u0451\u0442")+" \xB7 \u0421\u043C\u0435\u043D\u0430 \u0440\u0435\u0436\u0438\u043C\u0430 \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442 \u0433\u043E\u0440\u043E\u0434.",we("free").textContent=Dt||It?"\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043F\u043E\u043B\u0451\u0442":"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C",we("break").textContent=It?"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C":"\u0420\u0430\u0437\u0440\u0443\u0448\u0435\u043D\u0438\u044F",Ut&&(we("circuit").classList.toggle("primary",Dt),we("circuit").textContent=Dt?Ut.run.state.finished?"\u0415\u0449\u0451 \u043A\u0440\u0443\u0433":"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C":"\u0413\u043E\u043D\u043A\u0430 \u043F\u043E \u043A\u043E\u043B\u044C\u0446\u0430\u043C",Dt&&(we("intro").textContent="\u041A\u043E\u043B\u044C\u0446\u0435\u0432\u0430\u044F \u0433\u043E\u043D\u043A\u0430 \xB7 "+Ut.run.state.progress+" / 14   \xB7   "+_r(Ut.run.state.time))),we("free").classList.toggle("primary",!It&&!Dt),we("break").classList.toggle("primary",It))}function va(i,e=!1){if(!ce)return;let t=e!==Dt;gi&&(i!==It||t)&&(_i.reset(),ce.reset(),dn=0,ce.first=!1,Qn=0);let n=!gi;if(It=i,pn=gi=!0,we("hud").hidden=!1,we("panel").hidden=!0,window.AudioContext&&(Bt??=new AudioContext,Bt.resume()),n){for(let s of mt.actors)mt.watchConditions(s);mt.trigger("start")}Dt=e,Ut&&(Ut.visibility(Dt),Dt&&(t||Ut.run.state.finished)&&Ut.reset(ce)),Kn||jn.requestPointerLock?.()?.catch(()=>{})}we("circuit").onclick=()=>{Ut&&va(!1,!0)};we("free").onclick=()=>va(!1);we("break").onclick=()=>va(!0);jn.onclick=()=>{pn&&!Kn&&!document.pointerLockElement&&jn.requestPointerLock?.()?.catch(()=>{})};onblur=ec;document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&pn&&ec()});onmousemove=i=>{pn&&(document.pointerLockElement||i.buttons&1)&&ce.turn(i.movementX*.004,-i.movementY*.004)};var Ps=null;jn.onpointerdown=i=>{i.pointerType==="touch"&&(jn.setPointerCapture(i.pointerId),Ps=i)};jn.onpointermove=i=>{pn&&Ps?.pointerId===i.pointerId&&(ce.turn((i.clientX-Ps.clientX)*.009,-(i.clientY-Ps.clientY)*.009),Ps=i)};jn.onpointerup=jn.onpointercancel=()=>Ps=null;for(let i of document.querySelectorAll("[data-k]"))i.onpointerdown=e=>{e.preventDefault(),i.setPointerCapture(e.pointerId),onkeydown({code:i.dataset.k,preventDefault(){}})},i.onpointerup=i.onpointercancel=i.onlostpointercapture=()=>onkeyup({code:i.dataset.k});onkeyup=i=>{rn[i.code]=!1,mt?.keys.delete(i.code==="Space"?" ":i.code)};onkeydown=i=>{if(!pn||i.repeat||Ls)return;let e=i.code;if(rn[e]=!0,e==="Space"&&i.preventDefault(),e==="Escape"||e==="KeyP"){ec();return}if(dn)return;if(Dt){e==="KeyO"&&(Ut.reset(ce),rn={},Qn=0),e==="KeyV"&&ce.key("KeyV");return}let t=e==="Space"?" ":e;mt.keys.add(t),mt.trigger("key",t)};var mt,Ls,bu=!0,Xl="",ya;function s0(i,e,t,n){if(bu){lu(i,e,t);return}if(i==="skyColor"){Lt.background=new ze(e.color);return}if(i==="mist"){Lt.fog=new ds(e.color,e.n);return}if(i==="viewMode"){ce.first=e.mode==="first";return}if(i==="playerSpeed"){ce.speed=e.n;return}let s=Ls;switch(i){case"update3":ce.reset(),ce.first=!1,Qn=0,vu();return;case"credit3":ut.credit(e.delta);return;case"prompt3":Wi(e.text);return;case"scored3":return It?n():void 0;case"enough3":return s?.eligible?n():void 0;case"spend3":s&&!s.spent&&(ut.spend(),s.spent=!0);return;case"pay3":s&&!s.paid&&(s.paid=ut.reward(s.hit.name),ut.pay(s.paid));return;case"break3":s?.hit.parts&&(s.breakApart=!0);return;case"flash3":s&&(s.flash=!0);return;case"home3":s?s.delay=e.sec:ce.reset();return;case"inspect3":Ct.inspect=e.enabled==="yes";return}if(!(!pn||dn||Ls)){if(It&&ce.fly&&Math.hypot(ce.v.x,ce.v.y,ce.v.z)>2&&["switch3","restore3","shop3"].includes(i))return Wi("\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0437\u0430\u0442\u043E\u0440\u043C\u043E\u0437\u0438 \u0434\u043E 2 \u043C/\u0441");if(i==="shop3"||i==="switch3"&&It&&!ut.data.stock[ut.data.selected]){pn=!1,rn={},mt?.keys.clear(),document.exitPointerLock?.(),yu();return}i==="restore3"&&(Pn=0,_i.reset(),ce.reset(),dn=0,ce.first=!1,rn={},mt?.keys.clear(),Wi("\u0421\u0446\u0435\u043D\u0430 \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0430")),i==="wobble3"&&(xa=!xa,Wi("\u041A\u0430\u0447\u0430\u043D\u0438\u0435 "+(xa?"\u0432\u043A\u043B\u044E\u0447\u0435\u043D\u043E":"\u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u043E"))),i==="lens3"&&ce.key("KeyV"),i==="switch3"&&(ce.key("KeyE"),Qn=0)}}async function r0(i){let e=Ls={hit:i,paid:0,eligible:!!i.parts&&Is(i.name)>0&&Is(i.name)<=ot[ut.data.selected].rank};try{mt.variables.set("\u041E\u0431\u044A\u0435\u043A\u0442 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u0430",i.name),mt.variables.set("\u041D\u0430\u0433\u0440\u0430\u0434\u0430",ut.reward(i.name)),await Promise.all(mt.trigger("impact3",void 0,i.name)),(e.flash||e.breakApart)&&_i.burst(i,Wt(ce.drone.x,ce.drone.y,ce.drone.z),!!e.breakApart),e.delay&&(dn=e.delay,rn={},mt?.keys.clear(),ce.first=!1,_a=(e.paid?"+"+e.paid+" \u043C\u043E\u043D\u0435\u0442":i.accident?i.name+" \xB7 \u0430\u0432\u0430\u0440\u0438\u044F \xB7 0 \u043C\u043E\u043D\u0435\u0442":"\u041D\u0443\u0436\u0435\u043D \u043A\u043B\u0430\u0441\u0441 "+Is(i.name)+" \xB7 0 \u043C\u043E\u043D\u0435\u0442")+(e.spent?" \xB7 \u22121 "+ot[ut.data.selected].name:""),ut.price(0)===0&&(_a+=" \xB7 \u0411\u0430\u043D\u043A\u0440\u043E\u0442\u0441\u0442\u0432\u043E"),Wi(_a))}finally{Ls=null}}var Tu=new Jt,wu=Wt(0,0,1),ql=new Ci,mu=new cn;function o0(){let i=gi&&!ce.fly&&!ce.first&&Rt.aspect<1.3?87:64;Rt.fov!==i&&(Rt.fov=i,Rt.updateProjectionMatrix());let e=ce.fly?ce.drone:ce.pilot,t=ce.fly?Wt(0,0,-1).applyQuaternion(ce.pose):Wt(Math.sin(ce.yaw)*Math.cos(ce.pitch),Math.sin(ce.pitch),-Math.cos(ce.yaw)*Math.cos(ce.pitch)),n=Wt(e.x,e.y+(ce.fly?0:.69),e.z);if(ce.fly&&Rt.quaternion.copy(ce.pose).multiply(Tu.setFromAxisAngle(wu,ce.bank*.55)),!gi){Rt.position.set(ce.drone.x+1.86,ce.drone.y+1.16,ce.drone.z+2.81),Rt.lookAt(ce.drone.x-1.08,ce.drone.y+.31,ce.drone.z+.47);return}if(!ce.fly&&!ce.first&&Jn.has("room")){Rt.position.set(.65,11.86,24.61),Rt.lookAt(.12,10.28,18.55);return}let s=n.clone();if(!ce.first){s.addScaledVector(t,ce.fly?ce.drone.z>10?-2.95:-5.25:-4.3),ce.fly?s.addScaledVector(Wt(0,1,0).applyQuaternion(Rt.quaternion),ce.drone.z>10?.93:1.36):s.y+=1.04,s.y<.12&&s.lerp(n,(.12-s.y)/(n.y-s.y));let r=s.clone().sub(n),o=r.length();ql.set(n,r.normalize());for(let a of $n)if(!a.gone){mu.setFromCenterAndSize(a.root.position,Wt(a.w+.26,a.h+.26,a.d+.26));let c=ql.intersectBox(mu,Wt());c&&(o=Math.min(o,Math.max(.06,n.distanceTo(c)-.14)))}s.copy(ql.at(o,Wt()))}xa&&_i.kick&&(s.y+=Math.sin(Pn*75)*_i.kick*.36),Rt.position.copy(s),ce.fly||Rt.lookAt(n.addScaledVector(t,ce.first?1:4.7))}function a0(i){if(pn){Pn+=i,dn||ce.turn((+!!rn.ArrowRight-+!!rn.ArrowLeft)*i*3.65,(+!!rn.ArrowUp-+!!rn.ArrowDown)*i*3.65);let o={};for(let[c,l]of Hl)rn[c===" "?"Space":c]&&(o[l]=!0);let a=Math.ceil(i*120)||1;if(dn)dn=Math.max(0,dn-i),dn||(ce.reset(),rn={},mt?.keys.clear(),Wi(_a),Qn=Pn+3);else if(!Ls)for(let c=0;c<a&&!(Dt&&Ut.run.state.finished);c++){let l=ce.tick(i/a,o);if(Dt){Ut.run.update(i/a,ce.drone);continue}if(l&&ce.fly){r0(l);break}}_i.update(i)}let{pilot:e,drone:t,fly:n,yaw:s,v:r}=ce;xr.position.set(e.x,e.y,e.z),fn.position.set(t.x,t.y,t.z),xr.visible=!gi||n||!ce.first,fn.visible=!dn&&(!It||ut.data.stock[ut.data.selected]>0)&&(!gi||!n||!ce.first),n||(xr.rotation.y=0,Kl(Math.hypot(r.x,r.z)>.1?Pn*9:0)),n&&Kl(0),n&&!ce.first&&Rt.position.distanceTo(fn.position)<1.1*ce.scale&&(fn.visible=!1),n?fn.quaternion.copy(ce.pose).multiply(Tu.setFromAxisAngle(wu,ce.bank)):fn.rotation.set(0,0,0),Mu.forEach((o,a)=>o.rotation.y+=i*(a%2?1:-1)*(n?40:1.4));for(let[o,a]of Ql.entries()){let c=(Pn*.74+o)*1.1;a.root.position.z=a.z+Math.sin(c)*2.6,a.root.rotation.y=Math.cos(c)>0?Math.PI:0,a.anim(c*7)}if(o0(),pn){we("who").textContent=n?"\u0414\u0420\u041E\u041D":"\u041F\u0418\u041B\u041E\u0422",Dt&&Ut.draw(ce,Rt,Pn),we("mode").textContent=Dt?"\u041A\u041E\u041B\u042C\u0426\u0415\u0412\u0410\u042F \u0413\u041E\u041D\u041A\u0410":It?"\u0420\u0410\u0417\u0420\u0423\u0428\u0415\u041D\u0418\u042F  /  "+_i.count:"\u0421\u0412\u041E\u0411\u041E\u0414\u041D\u042B\u0419 \u041F\u041E\u041B\u0401\u0422";let o=ut.data.selected,a=ot[o],c=ut.data.stock[o],l=!Dt&&n&&!dn&&Ct.inspect?gu(Rt):null,h=l&&Is(l.name)?l:null;mt.variables.set("\u041C\u043E\u043D\u0435\u0442\u044B",ut.data.coins),mt.variables.set("\u041A\u043B\u0430\u0441\u0441 \u043C\u043E\u0434\u0435\u043B\u0438",a.rank);let u=h?ut.reward(h.name):0,f=h?h.name.replace("\u041C\u0430\u043A\u0435\u0442 \xB7 ","")+" \xB7 "+(It?u?"\u2713 \u041C\u043E\u0436\u043D\u043E \xB7 +"+u+" \u25CF":"\xD7 \u041D\u0443\u0436\u0435\u043D \u043A\u043B\u0430\u0441\u0441 "+Is(h.name)+" \xB7 0 \u25CF":"\u0422\u0440\u0435\u043D\u0438\u0440\u043E\u0432\u043A\u0430 \xB7 0 \u25CF"):"";we("dot").style.color=!h||!It?"white":u?"#62ffc0":"#ff8484",we("hint").dataset.state=!h||!It?"":u?"yes":"no",we("purse").textContent="\u25CF "+ut.data.coins+" \xB7 "+a.name+(It?" \xD7"+c:"")+(Kn?" \xB7 \u041C\u0430\u0433\u0430\u0437\u0438\u043D":"");let p=Jn.has("room")&&t.z>14&&t.z<25&&Math.abs(t.x)<5.5;we("hint").textContent=Dt?"":Qn>Pn?Su:n?f||(p?Kn?"\u2191 \u0412\u044B\u043B\u0435\u0442\u0438 \u0432 \u043E\u043A\u043D\u043E":"W \xB7 \u0412\u044B\u043B\u0435\u0442\u0438 \u0432 \u043E\u043A\u043D\u043E":""):It&&!c?(Kn?"\u041C\u0430\u0433\u0430\u0437\u0438\u043D":"E \xB7 \u0412 \u043C\u0430\u0433\u0430\u0437\u0438\u043D")+" \u2014 \u0432\u044B\u0431\u0435\u0440\u0438 \u0434\u0440\u043E\u043D":Kn?"\u041D\u0430\u0436\u043C\u0438 \xAB\u041F\u0443\u043B\u044C\u0442\xBB":"E \xB7 \u0412\u0437\u044F\u0442\u044C \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0434\u0440\u043E\u043D\u043E\u043C",we("hud").classList.contains("guideOff")&&!f&&Qn<=Pn&&(we("hint").textContent=""),we("readout").textContent=Dt&&Ut.run.state.finished?"":n?t.y.toFixed(1)+" \u043C  \xB7  "+Math.hypot(r.x,r.y,r.z).toFixed(1)+" \u043C/\u0441":""}Xi.render(Lt,Rt)}var Yl=0,Zl=0;function Eu(i){ce&&(a0(Math.min(.062,(i-pu)/1e3)),pu=i,Yl++,i-Zl>700&&(we("perf").textContent=Math.round(1e3*Yl/(i-Zl))+" FPS",Zl=i,Yl=0),requestAnimationFrame(Eu))}async function Jl(i,e){try{let t=validated(i);if(!usesVehicle3(t))throw Error("\u0414\u043B\u044F \u044D\u0442\u043E\u0439 \u0441\u0446\u0435\u043D\u044B \u043D\u0443\u0436\u0435\u043D \u0431\u043B\u043E\u043A \xAB\u043F\u0440\u0438 \u0441\u0431\u043E\u0440\u043A\u0435 3D-\u0441\u0446\u0435\u043D\u044B\xBB.");if(ya=e||"orbiz.arcade."+t.id,mt=new Runtime(()=>{},()=>{},{worldCommand:s0,error:n=>{Xl=n,Wi(n)}}),mt.reset(t),mt.active=!0,await Promise.all(mt.trigger("sceneReady3")),Xl)throw Error(Xl);cu(),bu=!1,ut=uu(jl,ya),window.orbizDistrict=()=>({residents:Ql,camera:Rt,canvas:jn,pilot:xr,game:ce,key:ya,free:pn&&!It&&!Dt&&!dn&&!Ls}),window.orbizArcade=()=>ut,ga=ut.data.levels,document.title=t.title+" \xB7 Orbiz",document.querySelector("h1").textContent=t.title,we("panel").classList.remove("paused"),we("eyebrow").textContent="\u0421\u0418\u041C\u0423\u041B\u042F\u0422\u041E\u0420 \u0414\u0420\u041E\u041D\u0410",we("intro").textContent="\u0412\u044B\u0431\u0435\u0440\u0438 \u0440\u0435\u0436\u0438\u043C \u043F\u043E\u043B\u0451\u0442\u0430.",we("free").textContent="\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043F\u043E\u043B\u0451\u0442",we("break").textContent="\u0420\u0430\u0437\u0440\u0443\u0448\u0435\u043D\u0438\u044F",we("free").classList.add("primary"),we("break").classList.remove("primary"),parent!==window&&(document.querySelector("nav").style.display="none"),we("resetDialog").querySelector("h2").textContent=t.title,we("resetDialog").querySelector("p").textContent="\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u043D\u0430\u0447\u0430\u043B\u044C\u043D\u044B\u0435 \u043C\u043E\u043D\u0435\u0442\u044B, \u043C\u043E\u0434\u0435\u043B\u0438 \u0438 \u0438\u043D\u0442\u0435\u0440\u044C\u0435\u0440 \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435? \u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0435\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435 \u043C\u043E\u0436\u043D\u043E \u0432\u0435\u0440\u043D\u0443\u0442\u044C \u0437\u0434\u0435\u0441\u044C.",i0(t,i.id),document.querySelectorAll(".modes button:not(#guideOpen)").forEach(n=>n.disabled=!1),requestAnimationFrame(Eu)}catch(t){we("intro").textContent=t.message,console.error(t)}}document.querySelectorAll(".modes button:not(#guideOpen)").forEach(i=>i.disabled=!0);location.hash==="#preview"&&sessionStorage.getItem("orbiz.preview")?Jl(JSON.parse(sessionStorage.getItem("orbiz.preview"))):window.orbizSource?Jl(window.orbizSource.project,window.orbizSource.slot):parent!==window&&(document.querySelector("nav").style.display="none",window.addEventListener("message",function i(e){e.source!==parent||e.origin!==location.origin||!e.data?.orbiz||(window.removeEventListener("message",i),Jl(e.data.orbiz))}),parent.postMessage("orbiz-ready",location.origin==="null"?"*":location.origin));we("file").onchange=async i=>{try{let e=JSON.parse(await i.target.files[0].text());if(!usesVehicle3(validated(e)))throw Error();sessionStorage.setItem("orbiz.preview",JSON.stringify(e)),location.hash="preview",location.reload()}catch{we("intro").textContent="\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043F\u0440\u043E\u0435\u043A\u0442"}};we("progress").onclick=()=>{we("restore").hidden=!ut.canUndo(),we("resetDialog").showModal()};we("cancelReset").onclick=()=>we("resetDialog").close();for(let i of["restart","restore"])we(i).onclick=()=>{ut.restart(i==="restore")?location.reload():we("resetDialog").querySelector("p").textContent="\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0434\u043E\u0441\u0442\u0443\u043F \u043A \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0443 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430."};window.addEventListener("storage",i=>{i.key===ya&&location.reload()});})();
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