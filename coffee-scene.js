(() => {
  const section = document.querySelector("#scene");
  const panel = section.querySelector(".scene__sticky");
  const canvas = section.querySelector("canvas");
  const title = document.querySelector("#brew-title");
  const description = document.querySelector("#brew-description");
  const bar = document.querySelector("#bar");
  const play = document.querySelector("#brewPlay");
  const order = document.querySelector("#brewAdd");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const narrow = matchMedia("(max-width:740px)");
  const phases = [
    ["Готовим эспрессо", "Фиксируем рожок и ставим чашку под группу."],
    ["Двойной эспрессо", "Горячая вода проходит через кофе. В чашке появляется крема."],
    ["Эспрессо готов", "Можно добавить чашку в заявку или посмотреть меню."]
  ];
  let engine, loading = false, nearby = false, onScreen = false, raf = 0, idleFrame = 0;
  let progress = 0, currentPhase = -1, playbackStart = null, playFinished = false;
  let controlState = "";
  let previousTime = 0, sceneStart = 0, sceneDistance = 1, pinned = false;
  let mouseX = 0, mouseY = 0, orbitX = 0, orbitY = 0;

  const enabled = () => document.documentElement.classList.contains("mode-3d");
  const clamp = value => Math.max(0, Math.min(1, value));

  function schedule() {
    if (!raf && engine && onScreen && enabled() && !document.hidden) {
      clearTimeout(idleFrame);
      raf = requestAnimationFrame(frame);
    }
  }

  function measure() {
    const rect = section.getBoundingClientRect();
    const pinTop = parseFloat(getComputedStyle(panel).top);
    pinned = Number.isFinite(pinTop) && section.offsetHeight > panel.offsetHeight + 4;
    sceneStart = rect.top + scrollY - (pinned ? pinTop : 0);
    sceneDistance = Math.max(1, section.offsetHeight - panel.offsetHeight);
    engine?.resize();
    schedule();
  }

  function displayPhase(value) {
    const index = value < 0.30 ? 0 : value < 0.85 ? 1 : 2;
    if (index !== currentPhase) {
      currentPhase = index;
      const [heading, detail] = phases[index];
      title.textContent = heading;
      description.textContent = detail;
    }
    const ready = value >= 0.92;
    const state = playbackStart !== null ? "playing" : ready ? "done" : "ready";
    if (state !== controlState) {
      controlState = state;
      order.hidden = !ready;
      play.textContent = state === "playing" ? "Готовим…" : ready ? "Повторить" : "Сварить эспрессо";
      play.disabled = state === "playing";
    }
    bar.style.transform = "scaleX(" + value + ")";
  }

  function frame(now) {
    raf = 0;
    if (!onScreen || !enabled() || document.hidden) { previousTime = 0; return; }
    const dt = previousTime ? Math.min((now - previousTime) / 1000, 0.05) : 1 / 60;
    previousTime = now;
    let target = pinned ? clamp((scrollY - sceneStart) / sceneDistance) : 0;
    if (playbackStart !== null) {
      target = clamp((now - playbackStart) / 7800);
      if (target === 1) { playbackStart = null; playFinished = true; }
    } else if (playFinished || reduced.matches && progress === 1) target = 1;
    progress += (target - progress) * (reduced.matches ? 1 : 1 - Math.exp(-13 * dt));
    if (Math.abs(target - progress) < 0.0005) progress = target;
    orbitX += (mouseX - orbitX) * (1 - Math.exp(-4 * dt));
    orbitY += (mouseY - orbitY) * (1 - Math.exp(-4 * dt));
    displayPhase(progress);
    engine.render(progress, reduced.matches ? 0 : now / 1000, orbitX, orbitY);
    const activeSteam = progress > 0.31 && !reduced.matches;
    if (playbackStart !== null || activeSteam || progress !== target ||
      Math.abs(mouseX - orbitX) + Math.abs(mouseY - orbitY) > 0.002) schedule();
    else if (!reduced.matches) idleFrame = setTimeout(schedule, 110);
  }

  play.addEventListener("click", () => {
    playFinished = false;
    progress = 0;
    if (reduced.matches) playFinished = true;
    else playbackStart = performance.now();
    schedule();
  });
  panel.addEventListener("pointermove", event => {
    if (event.pointerType !== "mouse" || reduced.matches) return;
    const rect = panel.getBoundingClientRect();
    mouseX = clamp((event.clientX - rect.left) / rect.width) - 0.5;
    mouseY = clamp((event.clientY - rect.top) / rect.height) - 0.5;
    schedule();
  });
  panel.addEventListener("pointerleave", () => { mouseX = mouseY = 0; schedule(); });
  window.addEventListener("scroll", () => {
    if (pinned && playbackStart === null && playFinished) playFinished = false;
    schedule();
  }, { passive:true });
  window.addEventListener("resize", measure);
  document.addEventListener("visibilitychange", () => { previousTime = 0; schedule(); });
  reduced.addEventListener("change", () => {
    playbackStart = null;
    progress = 0;
    playFinished = false;
    mouseX = mouseY = orbitX = orbitY = 0;
    measure();
  });

  async function load() {
    if (loading || engine || !nearby || !enabled()) return;
    loading = true;
    try {
      const [T, { RoomEnvironment }, panorama] = await Promise.all([
        import("three"), import("three/addons/environments/RoomEnvironment.js"), loadPanorama()
      ]);
      engine = build(T, RoomEnvironment, panorama);
      engine.resize();
      engine.render(0, 0, 0, 0);
      section.classList.add("is-ready");
      play.hidden = false;
      measure();
    } catch (error) {
      canvas.hidden = true;
      canvas.style.display = "none";
      console.warn("3D-сцена кофейни недоступна", error);
    }
  }

  new IntersectionObserver(([entry]) => { nearby = entry.isIntersecting; load(); }, { rootMargin:"100% 0px" }).observe(panel);
  new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; previousTime = 0; schedule(); }).observe(panel);
  new ResizeObserver(measure).observe(section);
  document.addEventListener("sitemode", () => { load(); measure(); });

  function loadPanorama() {
    const image = new Image();
    if (location.protocol !== "file:") {
      image.src = "images/coffee-winter-window.webp";
      return image.decode().then(() => image, () => null);
    }
    return new Promise(resolve => {
      const source = document.createElement("script");
      source.src = "images/coffee-winter-window.js";
      source.onerror = () => { source.remove(); resolve(null); };
      source.onload = () => {
        source.remove();
        const encoded = window.coffeeWinterPanorama;
        delete window.coffeeWinterPanorama;
        if (!encoded) { resolve(null); return; }
        image.src = encoded;
        image.decode().then(() => resolve(image), () => resolve(null));
      };
      document.head.append(source);
    });
  }

  function build(T, RoomEnvironment, panorama) {
    const renderer = new T.WebGLRenderer({ canvas, antialias:false, alpha:true, powerPreference:"high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0, 0);
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.shadowMap.enabled = false;
    const scene = new T.Scene();
    const camera = new T.PerspectiveCamera(36, 1, 0.1, 48);
    const studio = new RoomEnvironment();
    const pmrem = new T.PMREMGenerator(renderer);
    const environment = pmrem.fromScene(studio, 0.036);
    scene.environment = null;
    studio.dispose();
    pmrem.dispose();

    scene.add(new T.HemisphereLight(0xfff6ee, 0x8a624c, 1.55));
    const key = new T.DirectionalLight(0xfff3e6, 2.15);
    key.position.set(-4.6, 7.2, 4.2);
    scene.add(key);

    const material = options => {
      const plain = { ...options };
      delete plain.clearcoat;
      delete plain.clearcoatRoughness;
      delete plain.anisotropy;
      delete plain.transmission;
      delete plain.thickness;
      delete plain.ior;
      return new T.MeshStandardMaterial(plain);
    };
    const flat = options => new T.MeshLambertMaterial({ color: options.color, map: options.map });
    const enamel = material({ color:0x5e2325, roughness:0.28, metalness:0.28, clearcoat:0.83, clearcoatRoughness:0.25 });
    const graphite = material({ color:0x252327, roughness:0.45, metalness:0.32 });
    const steel = material({ color:0xacadb0, roughness:0.28, metalness:0.93, anisotropy:0.7 });
    const brass = material({ color:0xb78a58, roughness:0.29, metalness:0.83 });
    const ceramic = material({ color:0xede2cf, roughness:0.21, clearcoat:0.95, clearcoatRoughness:0.14 });
    enamel.envMap = steel.envMap = brass.envMap = ceramic.envMap = environment.texture;
    const ceramicTrim = material({ color:0x5d2627, roughness:0.28, clearcoat:0.69 });
    const coffee = material({ color:0x6a2a0c, roughness:0.25, clearcoat:0.68 });
    const indicator = material({ color:0xffbb78, emissive:0xff6722, emissiveIntensity:0.24 });
    const walnut = material({ color:0xa27b63, roughness:0.53, map:woodTexture() });

    function texture(width, height, paint, srgb = true) {
      const sheet = document.createElement("canvas");
      sheet.width = width;
      sheet.height = height;
      paint(sheet.getContext("2d"));
      const map = new T.CanvasTexture(sheet);
      if (srgb) map.colorSpace = T.SRGBColorSpace;
      return map;
    }

    function woodTexture() {
      const map = texture(768, 384, ctx => {
        const base = ctx.createLinearGradient(0, 0, 40, 384);
        ["#412519","#854b2c","#503020","#6a3b25"].forEach((color, i) => base.addColorStop(i / 3, color));
        ctx.fillStyle = base;
        ctx.fillRect(0, 0, 768, 384);
        for (let i = 0; i < 270; i++) {
          const y = i * 1.43;
          ctx.beginPath();
          ctx.strokeStyle = i % 3 ? "#29120c36" : "#dda67135";
          ctx.lineWidth = i % 7 === 0 ? 1.5 : 0.5;
          ctx.moveTo(0, y);
          ctx.bezierCurveTo(170, y + Math.sin(i) * 18, 580, y + Math.cos(i * 0.41) * 16, 768, y + Math.sin(i * 0.7) * 5);
          ctx.stroke();
        }
      });
      map.wrapS = map.wrapT = T.RepeatWrapping;
      map.repeat.set(.37, .82);
      map.anisotropy = renderer.capabilities.getMaxAnisotropy();
      return map;
    }

    function rounded(w, h, depth, radius = 0.07) {
      const x = w / 2, y = h / 2, r = radius;
      const outline = new T.Shape();
      outline.moveTo(-x + r, -y);
      outline.lineTo(x - r, -y); outline.quadraticCurveTo(x, -y, x, -y + r);
      outline.lineTo(x, y - r); outline.quadraticCurveTo(x, y, x - r, y);
      outline.lineTo(-x + r, y); outline.quadraticCurveTo(-x, y, -x, y - r);
      outline.lineTo(-x, -y + r); outline.quadraticCurveTo(-x, -y, -x + r, -y);
      const geometry = new T.ExtrudeGeometry(outline, { depth, bevelEnabled:true, bevelSegments:1,
        bevelSize:0.018, bevelThickness:0.018, curveSegments:3 });
      return geometry.translate(0, 0, -depth / 2);
    }

    function mesh(geometry, appearance, x, y, z, parent = scene) {
      const object = new T.Mesh(geometry, appearance);
      object.position.set(x, y, z);
      parent.add(object);
      return object;
    }

    function lathe(profile, appearance, x, y, z, parent) {
      return mesh(new T.LatheGeometry(profile.map(([r, h]) => new T.Vector2(r, h)), 24), appearance, x, y, z, parent);
    }

    function tube(points, radius, appearance, parent) {
      const curve = new T.CatmullRomCurve3(points.map(point => new T.Vector3(...point)));
      return mesh(new T.TubeGeometry(curve, 28, radius, 10, false), appearance, 0, 0, 0, parent);
    }

    function frontRing(radius, width, appearance, x, y, z, parent) {
      return mesh(new T.TorusGeometry(radius, width, 10, 52), appearance, x, y, z, parent);
    }

    const wall = texture(1024, 1024, ctx => {
      ctx.fillStyle = "#ead8c8";
      ctx.fillRect(0, 0, 1024, 1024);
      for (let i = 0; i < 46; i++) {
        const x = Math.random() * 1024, y = Math.random() * 1024, r = 80 + Math.random() * 220;
        const patch = ctx.createRadialGradient(x, y, 0, x, y, r);
        patch.addColorStop(0, i % 2 ? "rgba(255,244,232,.45)" : "rgba(150,96,68,.28)");
        patch.addColorStop(1, "rgba(234,216,200,0)");
        ctx.fillStyle = patch;
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
      }
      ctx.globalAlpha = 0.18;
      for (let x = 0; x < 1024; x += 7) {
        ctx.strokeStyle = x % 2 ? "#fff6ee" : "#8d5b40";
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.bezierCurveTo(x + 8, 300, x - 10, 700, x + 4, 1024);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    });
    wall.wrapS = wall.wrapT = T.RepeatWrapping;
    wall.anisotropy = 4;
    const tile = material({ color:0xfff6ee, map:wall, roughness:0.86, metalness:0.02 });
    const backdrop = mesh(new T.PlaneGeometry(24, 8), tile, 0, 2.6, -2.35);
    backdrop.receiveShadow = true;
    const leftWall = mesh(new T.PlaneGeometry(11, 8), tile, -6.0, 2.6, 3.15);
    leftWall.rotation.y = Math.PI / 2;
    leftWall.receiveShadow = true;
    const floorMaterial = material({ color:0x8a5a3c, roughness:0.48, metalness:0.06, map:woodTexture() });
    const floor = mesh(new T.PlaneGeometry(25, 16), floorMaterial, 0, -1.42, 4);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    const windowFrame = material({color:0x493027,map:woodTexture(),roughness:.48});
    const wainscot = material({ color:0x4e3024, map:woodTexture(), roughness:0.5, metalness:0.12 });
    mesh(new T.BoxGeometry(18, 1.45, 0.08), wainscot, 0, 0.05, -2.22);
    mesh(new T.BoxGeometry(0.08, 1.45, 10), wainscot, -5.7, 0.05, 1.2);
    mesh(new T.BoxGeometry(18, 0.045, 0.12), brass, 0, 0.8, -2.16);
    const outside = new T.Group();
    outside.position.set(-1.55, 2.85, -1.72);
    scene.add(outside);
    const viewWidth=6.62, viewHeight=3.52;
    const winterMap = panorama ? new T.Texture(panorama) : texture(384,196,ctx=>{
      const sky=ctx.createLinearGradient(0,0,0,196);
      sky.addColorStop(0,"#263950");sky.addColorStop(.64,"#6b8eb1");sky.addColorStop(1,"#b7d0e3");
      ctx.fillStyle=sky;ctx.fillRect(0,0,384,196);
      ctx.fillStyle="#708dab";ctx.fillRect(0,132,384,64);
      for (let i=0;i<8;i++) {
        const x=i*58-15,y=82+9*Math.sin(i*8);
        ctx.fillStyle="#465d76";ctx.fillRect(x,y,42,61);
        ctx.fillStyle="#d7e2ee";ctx.fillRect(x-2,y-2,46,5);
        ctx.fillStyle="#c6a579";ctx.fillRect(x+11,y+20,7,9);
      }
    });
    if (panorama) {
      const bright = document.createElement("canvas");
      bright.width = panorama.naturalWidth;
      bright.height = panorama.naturalHeight;
      const paint = bright.getContext("2d");
      paint.filter = "brightness(1.45) contrast(1.12) saturate(1.15)";
      paint.drawImage(panorama, 0, 0);
      winterMap.image = bright;
      winterMap.colorSpace = T.SRGBColorSpace;
      winterMap.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    }
    winterMap.needsUpdate = true;
    const windowPaint = new T.MeshBasicMaterial({ map:winterMap, color:0xffffff, toneMapped:false });
    mesh(new T.PlaneGeometry(viewWidth,viewHeight),windowPaint,0,0,0,outside);
    for (const sign of [-1,1]) {
      mesh(rounded(viewWidth+.23,.113,.11,.015),windowFrame,0,sign*viewHeight*.5,.087,outside);
      mesh(rounded(.112,viewHeight,.11,.015),windowFrame,sign*viewWidth*.5,0,.087,outside);
    }
    for (const x of [-viewWidth/6,viewWidth/6]) {
      mesh(rounded(.053,viewHeight,.08,.008),windowFrame,x,0,.104,outside);
    }
    mesh(rounded(viewWidth+.30,.071,.32,.022),walnut,0,-viewHeight*.5-.045,.149,outside);
    const glass = new T.MeshStandardMaterial({
      color:0xd5e4f2,metalness:0,roughness:0,transparent:true,opacity:0.04,depthWrite:false
    });
    mesh(new T.PlaneGeometry(viewWidth-.12,viewHeight-.13),glass,0,0,.068,outside);
    const windowLight = new T.DirectionalLight(0xe4eeff, 0.35);
    windowLight.position.set(-2.5,3.1,-.97);
    scene.add(windowLight);

    const snowCount=54, snowPositions=new Float32Array(snowCount*3);
    const snowGeometry=new T.BufferGeometry();
    snowGeometry.setAttribute("position",new T.BufferAttribute(snowPositions,3));
    const flakeMap=texture(32,32,ctx=>{
      const g=ctx.createRadialGradient(16,16,0,16,16,16);
      g.addColorStop(0,"#fff");g.addColorStop(.26,"#e8f1ff");g.addColorStop(1,"#e8f1ff00");
      ctx.fillStyle=g;ctx.fillRect(0,0,32,32);
    });
    const snow=new T.Points(snowGeometry,new T.PointsMaterial({
      color:0xd9eaff,size:.029,map:flakeMap,transparent:true,opacity:.65,depthWrite:false
    }));
    snow.frustumCulled=false;
    outside.add(snow);
    const shelf = mesh(rounded(3.12,.08,.68,.035),walnut,3.20,3.00,-1.98);
    shelf.receiveShadow = true;
    mesh(new T.BoxGeometry(2.94,.019,.025),new T.MeshBasicMaterial({ color:0xc4864d }),3.20,2.95,-1.67);

    const stoneware = material({ color:0x8c9990, roughness:.34, clearcoat:.37 });
    function shelfMug(x,z,angle,size,glaze,y=3.063) {
      const mug = new T.Group();
      mug.position.set(x,y,z);
      mug.rotation.y=angle;
      mug.scale.setScalar(size);
      scene.add(mug);
      lathe([[0,0],[.12,0],[.14,.027],[.158,.23],[.151,.249],[.136,.247],
        [.132,.224],[.108,.039],[0,.034]],glaze,0,0,0,mug);
      tube([[.15,.193,0],[.238,.189,0],[.258,.125,0],[.213,.064,0],[.14,.072,0]],.021,glaze,mug);
      return mug;
    }
    for (const [x,z,angle,size,glaze] of [
      [1.90,-1.96,.29,.93,ceramic],[2.91,-1.92,-.55,.86,stoneware],
      [3.34,-1.94,.39,.91,ceramic],[4.16,-1.89,-.58,.98,stoneware],
      [4.55,-1.96,.55,.88,ceramic]
    ]) shelfMug(x,z,angle,size,glaze).traverse(object=>{if(object.isMesh)object.castShadow=true});
    for (let i=0;i<4;i++) {
      lathe([[0,0],[.19,0],[.215,.024],[.221,.043],[.192,.037],[.16,.025],[0,.025]],
        ceramic,3.78,3.056+i*.034,-1.94,scene);
    }
    const beanJar=new T.Group();
    beanJar.position.set(2.42,3.055,-1.89);
    beanJar.rotation.y=.24;
    scene.add(beanJar);
    const jarGlass=material({color:0xd5c4aa,roughness:.13,clearcoat:1,transparent:true,opacity:.25,depthWrite:false});
    lathe([[.09,0],[.195,0],[.211,.022],[.214,.078],[.214,.345],[.198,.404],[.169,.450],[.169,.47]],
      jarGlass,0,0,0,beanJar);
    mesh(new T.CylinderGeometry(.179,.179,.048,44),brass,0,.483,0,beanJar);
    const jarLabelMap=texture(256,96,ctx=>{
      const g=ctx.createLinearGradient(0,0,0,96);
      g.addColorStop(0,"#294f43");g.addColorStop(.49,"#376449");g.addColorStop(1,"#183a31");
      ctx.fillStyle=g;ctx.fillRect(0,0,256,96);
      ctx.strokeStyle="#c7a86c";ctx.lineWidth=2;ctx.strokeRect(4,4,248,88);
      ctx.strokeStyle="#e0bf81";ctx.lineWidth=3;
      ctx.beginPath();ctx.ellipse(128,48,13,22,.55,0,Math.PI*2);ctx.stroke();
      ctx.beginPath();ctx.moveTo(117,64);ctx.bezierCurveTo(139,53,118,48,139,32);ctx.stroke();
    });
    mesh(new T.CylinderGeometry(.215,.215,.151,40,1,true,-Math.PI*.67,Math.PI*1.34),
      material({map:jarLabelMap,roughness:.53}),0,.191,0,beanJar);
    const beans=new T.InstancedMesh(new T.SphereGeometry(1,9,7),material({color:0xffffff,roughness:.56}),96);
    const beanTypes=[0x4c2518,0x62351e,0x7d482c,0x4b2d23].map(c=>new T.Color(c));
    const bean=new T.Object3D();
    for (let i=0;i<96;i++) {
      const layer=Math.floor(i/17), a=i*2.399963, r=Math.sqrt((i*37%17)/17)*.173;
      bean.position.set(r*Math.cos(a),.046+layer*.046+(i%7)*.0019,r*Math.sin(a));
      bean.rotation.set(i*.59,a,i*.32);
      bean.scale.set(.027+(i%4)*.0018,.015,.020);
      bean.updateMatrix();
      beans.setMatrixAt(i,bean.matrix);
      beans.setColorAt(i,beanTypes[i%4]);
    }
    beanJar.add(beans);

    const machine = new T.Group();
    scene.add(machine);
    mesh(rounded(3.7, 0.34, 1.96, 0.12), graphite, 0, 0.27, 0.02, machine);
    mesh(rounded(3.5, 2.55, 0.73, 0.16), enamel, 0, 1.48, -0.55, machine);
    mesh(rounded(3.68, 0.72, 1.72, 0.13), enamel, 0, 2.64, -0.04, machine);
    mesh(rounded(3.60, 0.56, 0.08, 0.09), steel, 0, 2.64, 0.834, machine);
    mesh(rounded(3.40, 0.05, 0.08, 0.019), brass, 0, 2.348, 0.88, machine);
    const dripTray = mesh(rounded(3.34, 0.08, 1.24, 0.07), steel, 0, 0.45, 0.35, machine);
    dripTray.receiveShadow = true;
    mesh(rounded(3.42, 0.08, 0.045, 0.02), brass, 0, 0.405, 1.005, machine);
    for (let i = -10; i <= 10; i++) mesh(new T.BoxGeometry(0.028, 0.009, 1.05), graphite, i * 0.148, 0.493, 0.37, machine);
    for (const x of [-1.46, 1.46]) {
      for (const z of [-0.62, 0.68]) mesh(new T.CylinderGeometry(0.13, 0.16, 0.14, 24), graphite, x, 0.07, z, machine);
      mesh(rounded(0.20, 1.24, 1.06, 0.08), enamel, x * 1.18, 1.42, -0.32, machine);
      for (let slot = 0; slot < 7; slot++) {
        const vent = mesh(new T.BoxGeometry(0.018, 0.028, 0.47), graphite, x * 1.26, 1.22 + slot * 0.095, -0.39, machine);
        vent.rotation.z = Math.sign(x) * 0.05;
      }
    }

    const brandMap = texture(448, 106, ctx => {
      ctx.fillStyle = "#272224"; ctx.fillRect(0, 0, 448, 106);
      ctx.strokeStyle = "#a88055"; ctx.lineWidth = 2; ctx.strokeRect(4, 4, 440, 98);
      ctx.fillStyle = "#f4d0a6"; ctx.textAlign = "center"; ctx.font = "600 39px Georgia";
      ctx.fillText("ТЁПЛЫЙ КРАЙ", 224, 67);
    });
    mesh(new T.PlaneGeometry(1.34, 0.317), new T.MeshBasicMaterial({ map:brandMap }), 0, 2.64, 0.904, machine);
    const dialMap = texture(320, 320, ctx => {
      ctx.fillStyle = "#201c1b";ctx.fillRect(0, 0, 320, 320);
      ctx.translate(160, 160);ctx.textAlign = "center";ctx.textBaseline = "middle";
      for (let n = 0; n <= 12; n++) {
        const a = 0.78 * Math.PI + n / 12 * 1.44 * Math.PI;
        ctx.strokeStyle = n > 9 ? "#db8b69" : "#ecdcc9";ctx.lineWidth = n % 3 ? 2 : 4;
        ctx.beginPath();ctx.moveTo(Math.cos(a) * (n % 3 ? 121 : 112), Math.sin(a) * (n % 3 ? 121 : 112));
        ctx.lineTo(Math.cos(a) * 137, Math.sin(a) * 137);ctx.stroke();
        if (n % 3 === 0) { ctx.font = "22px Arial";ctx.fillStyle = "#ecdcc9";ctx.fillText(String(n), Math.cos(a) * 89, Math.sin(a) * 89); }
      }
      ctx.fillStyle = "#e0b48d";ctx.font = "18px Arial";ctx.fillText("bar", 0, 57);
    });
    mesh(new T.CircleGeometry(0.221, 52), new T.MeshBasicMaterial({ map:dialMap }), -1.21, 2.65, 0.894, machine);
    frontRing(0.225, 0.022, brass, -1.21, 2.65, 0.904, machine);
    const needle = new T.Group();
    needle.position.set(-1.21, 2.65, 0.919);
    machine.add(needle);
    mesh(new T.BoxGeometry(0.159, 0.013, 0.008), indicator, 0.054, 0, 0, needle);
    mesh(new T.CircleGeometry(0.025, 20), new T.MeshBasicMaterial({ color:0xe9caaa }), 0, 0, 0.02, needle);
    for (const x of [1.01, 1.31, 1.55]) {
      frontRing(0.070, 0.010, indicator, x, 2.64, 0.918, machine);
      const control = mesh(new T.CylinderGeometry(0.061, 0.066, 0.045, 24), graphite, x, 2.64, 0.917, machine);
      control.rotation.x = Math.PI / 2;
    }

    const brewZ = 0.60;
    lathe([[0,0],[.29,0],[.36,.06],[.36,.20],[.29,.26],[0,.26]], steel, 0, 2.02, brewZ, machine);
    const handle = new T.Group();
    handle.position.set(0, 1.94, brewZ);
    machine.add(handle);
    lathe([[0,0],[.24,0],[.31,.065],[.32,.132],[.27,.152],[0,.152]], steel, 0, -0.015, 0, handle);
    const gripStem = mesh(new T.CylinderGeometry(0.05, 0.055, 0.34, 18), brass, 0, 0.06, 0.39, handle);
    gripStem.rotation.x = Math.PI / 2;
    const grip = mesh(new T.CapsuleGeometry(0.078, 0.60, 6, 22), walnut, 0, 0.06, 0.77, handle);
    grip.rotation.x = Math.PI / 2;
    const nozzles = [-1,1].map(sign => {
      const end = [sign * .151, -.212, 0];
      tube([[0, -.02, 0], [sign * .085, -.105, 0], end], .032, steel, handle);
      return new T.Vector3(...end);
    });
    tube([[1.37,2.38,.52],[1.60,2.05,.72],[1.49,1.55,.97],[1.32,1.28,1.0]], .042, steel, machine);
    tube([[1.32,1.29,1.0],[1.31,1.23,1.0],[1.30,1.20,1.0]], .052, brass, machine);
    const contact = texture(128, 128, ctx => {
      const shade = ctx.createRadialGradient(64, 64, 8, 64, 64, 62);
      shade.addColorStop(0, "rgba(40,18,12,.42)");
      shade.addColorStop(1, "rgba(40,18,12,0)");
      ctx.fillStyle = shade;
      ctx.fillRect(0, 0, 128, 128);
    }, false);
    const blob = mesh(new T.PlaneGeometry(3.6, 1.7), new T.MeshBasicMaterial({ map:contact, transparent:true, depthWrite:false }), 0.15, -0.015, 0.35);
    blob.rotation.x = -Math.PI / 2;
    machine.traverse(object => { if (object.isMesh) object.castShadow = false; });

    const counter = mesh(rounded(11, 0.20, 5.2, 0.15), walnut, 0, -0.12, 0.28);
    counter.receiveShadow = true;
    mesh(rounded(10.98, 0.043, 0.046, 0.01), brass, 0, -0.06, 2.89);
    const apron = material({color:0x4a2d24,map:woodTexture(),roughness:.59});
    mesh(rounded(10.80,1.08,.12,.04),apron,0,-.76,2.74).receiveShadow=true;
    mesh(rounded(.12,1.08,4.97,.04),apron,-5.43,-.76,.28).receiveShadow=true;
    const sideTable = mesh(new T.CylinderGeometry(.80,.82,.105,48),walnut,-3.85,-.35,3.74);
    sideTable.receiveShadow=true;
    mesh(new T.CylinderGeometry(.066,.081,1.02,20),graphite,-3.85,-.83,3.74);
    mesh(new T.CylinderGeometry(.35,.38,.069,32),graphite,-3.85,-1.365,3.74);
    shelfMug(-3.66,3.69,-.47,.84,stoneware,-.296);
    const foldedNapkin = mesh(rounded(.39,.035,.28,.033),
      material({color:0xc1a692,roughness:.93}),-4.03,-.281,3.88);
    foldedNapkin.rotation.y=.23;

    const cup = new T.Group();
    scene.add(cup);
    lathe([[0,0],[.24,0],[.37,.014],[.49,.044],[.50,.073],[.47,.105],[.38,.076],[.27,.066],[0,.066]], ceramic, 0, 0, 0, cup);
    lathe([[.005,.071],[.22,.071],[.255,.115],[.286,.22],[.327,.46],[.337,.525],
      [.333,.546],[.31,.553],[.294,.529],[.288,.49],[.268,.294],[.22,.163],[.005,.158]], ceramic, 0, 0, 0, cup);
    const cupBand = frontRing(.329, .008, ceramicTrim, 0, .508, 0, cup);
    cupBand.rotation.x = -Math.PI / 2;
    const cupFoot = frontRing(.246, .009, ceramicTrim, 0, .105, 0, cup);
    cupFoot.rotation.x = -Math.PI / 2;
    tube([[.303,.455,0],[.47,.47,0],[.55,.36,0],[.50,.24,0],[.3,.195,0]], .042, ceramic, cup);
    const spoon=new T.Group();
    spoon.position.set(-.31,.079,.26);
    spoon.rotation.y=-.31;
    cup.add(spoon);
    const spoonBowl=mesh(new T.SphereGeometry(1,22,12),steel,0,.009,0,spoon);
    spoonBowl.scale.set(.057,.013,.087);
    const spoonNeck=mesh(new T.CapsuleGeometry(.010,.195,4,12),steel,0,.008,.155,spoon);
    spoonNeck.rotation.x=Math.PI/2;
    cup.traverse(object => { if (object.isMesh) object.castShadow = true; });

    const cremaMap = texture(256, 256, ctx => {
      const gradient = ctx.createRadialGradient(122, 116, 10, 128, 128, 130);
      gradient.addColorStop(0, "#cb8b4e");gradient.addColorStop(.6, "#ad622d");gradient.addColorStop(1, "#59260e");
      ctx.fillStyle = gradient;ctx.fillRect(0, 0, 256, 256);
      for (let j = 0; j < 17; j++) {
        ctx.beginPath();
        for (let i = 0; i <= 54; i++) {
          const a = i / 54 * Math.PI * 2;
          const radius = 9 + j * 7 + Math.sin(a * 2 + j * .37) * 5 + Math.cos(a * 3) * 3;
          const x = 128 + radius * Math.cos(a), y = 128 + radius * Math.sin(a);
          if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y);
        }
        ctx.strokeStyle = j % 3 === 0 ? "#f5be754c" : "#6f310d35";
        ctx.lineWidth = j % 4 === 0 ? 2.5 : 1;
        ctx.stroke();
      }
      for (let i = 0; i < 190; i++) {
        const angle = i * 2.39996, radius = Math.sqrt((i * 71 % 191) / 191) * 124;
        ctx.fillStyle = i % 4 === 0 ? "#ffe0ae75" : "#65300844";
        ctx.beginPath();ctx.arc(128 + Math.cos(angle) * radius, 128 + Math.sin(angle) * radius, .42 + i % 5 * .25, 0, Math.PI * 2);ctx.fill();
      }
    });
    const liquid = mesh(new T.CircleGeometry(1, 56), material({ map:cremaMap, roughness:0.39, clearcoat:0.38, envMapIntensity:0.52 }), 0, .15, 0, cup);
    liquid.rotation.x = -Math.PI / 2;
    const rippleMaterial = new T.MeshBasicMaterial({ color:0xf6c48e, transparent:true, depthWrite:false });
    const ripples = [-0.10, 0.10].map(x => {
      const ring = frontRing(0.046, 0.002, rippleMaterial, x, .15, 0, cup);
      ring.rotation.x = -Math.PI / 2;
      return ring;
    });

    const streamRings = 12, streamSides = 8;
    const streams = nozzles.map(() => {
      const shape = new T.BufferGeometry(), vertices = [], normals = [], triangles = [];
      for (let ring = 0; ring <= streamRings; ring++) {
        for (let side = 0; side < streamSides; side++) {
          const angle = side / streamSides * Math.PI * 2;
          vertices.push(0,0,0);
          normals.push(Math.cos(angle),0,Math.sin(angle));
          if (ring === streamRings) continue;
          const a = ring * streamSides + side, b = ring * streamSides + (side + 1) % streamSides;
          triangles.push(a,b,a + streamSides,b,b + streamSides,a + streamSides);
        }
      }
      shape.setIndex(triangles);
      shape.setAttribute("position",new T.Float32BufferAttribute(vertices,3).setUsage(T.DynamicDrawUsage));
      shape.setAttribute("normal",new T.Float32BufferAttribute(normals,3));
      const stream = mesh(shape,coffee,0,0,0);
      stream.frustumCulled = false;
      return stream;
    });
    const drops = Array.from({ length:12 }, (_, i) => ({
      object:mesh(new T.SphereGeometry(.012, 8, 6), coffee, 0, 0, brewZ), seed:i / 12
    }));
    const vapor = texture(80, 80, ctx => {
      const gradient = ctx.createRadialGradient(40, 40, 3, 40, 40, 39);
      gradient.addColorStop(0, "rgba(255,244,227,.84)");
      gradient.addColorStop(.36, "rgba(255,244,227,.35)");
      gradient.addColorStop(1, "rgba(255,244,227,0)");
      ctx.fillStyle = gradient;ctx.fillRect(0, 0, 80, 80);
    });
    const steam = Array.from({ length:16 }, () => {
      const plume = new T.Sprite(new T.SpriteMaterial({ map:vapor, transparent:true, depthWrite:false }));
      scene.add(plume);
      return plume;
    });

    let width = 1, height = 1;
    const target = new T.Vector3(), position = new T.Vector3();
    const nozzleTips = nozzles.map(() => new T.Vector3());
    const smooth = (p, from, to) => T.MathUtils.smoothstep(p, from, to);
    function resize() {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h || (w === width && h === height)) return;
      width = w; height = h;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.setViewOffset(width, height, narrow.matches ? 0 : -width * 0.155, narrow.matches ? height * 0.045 : 0, width, height);
    }

    function render(p, time, mouseX, mouseY) {
      for (let i=0;i<snowCount;i++) {
        const phase=((i*.618 + time*(.043+(i%5)*.006))%1);
        const x=((i*.754877+time*.012+Math.sin(time*.66+i)*.010)%1+1)%1;
        snowPositions[i*3]=(x-.5)*(viewWidth-.09);
        snowPositions[i*3+1]=(.5-phase)*(viewHeight-.08);
        snowPositions[i*3+2]=.020+(i%5)*.005;
      }
      snowGeometry.getAttribute("position").needsUpdate=true;
      const arrive = smooth(p, 0.04, 0.31);
      const brew = smooth(p, 0.32, 0.74);
      const serve = smooth(p, 0.76, 0.99);
      const close = smooth(p, 0.24, 0.43);
      handle.rotation.y = -1.05 + 0.98 * smooth(p, 0.07, 0.28);
      handle.position.y = 1.82 + 0.12 * smooth(p, 0.035, 0.19);
      handle.updateWorldMatrix(true, false);
      nozzles.forEach((point,i) => nozzleTips[i].copy(point).applyMatrix4(handle.matrixWorld));
      const pressure = smooth(p, 0.24, 0.52) * (1 - 0.83 * smooth(p, 0.71, 0.87));
      needle.rotation.z = 2.46 + pressure * 3.44;
      indicator.emissiveIntensity = 0.25 + 2.1 * pressure;

      const lift = smooth(p,.76,.83) * (1 - smooth(p,.86,.992));
      cup.position.set(1.04 * (1 - arrive) + 0.43 * serve, 0.493 + .083 * lift - .493 * smooth(p, 0.89, 0.995), brewZ + 1.16 * serve);
      cup.rotation.y = -0.32 + serve * 0.46;
      const surface = 0.163 + 0.267 * brew;
      const surfaceRadius = 0.215 + 0.070 * brew;
      liquid.visible = brew > 0.003;
      liquid.position.y = surface;
      liquid.scale.set(surfaceRadius, surfaceRadius, 1);
      liquid.rotation.z = .37 + 2.65 * brew + .03 * Math.sin(time * 2.7) * (1 - serve);
      const intensity = smooth(p, .313, .365) * (1 - smooth(p, .71, .76));
      rippleMaterial.opacity = intensity * (.34 + .18 * Math.sin(time * 16));
      ripples.forEach((ring, i) => {
        ring.visible = intensity > .03 && brew > .025;
        ring.position.y = surface + 0.001;
        ring.scale.setScalar(0.70 + ((time * 1.8 + i * .5) % 1) * 0.65);
      });
      const bottom = cup.position.y + surface;
      const flow = smooth(p,.35,.42) * (1 - smooth(p,.66,.74));
      streams.forEach((stream, i) => {
        stream.visible = flow > .04;
        if (!stream.visible) return;
        const {x,y,z} = nozzleTips[i], coords = stream.geometry.getAttribute("position");
        const pulse = flow * (.78 + .22 * Math.sin(time * 18 + i * 1.4));
        for (let ring = 0; ring <= streamRings; ring++) {
          const t = ring / streamRings;
          const drift = t * t * Math.sin(t * 15 - time * 10 + i * 2) * .014;
          const radius = (.0106 - .0036 * t) * Math.max(.09,pulse + .16 * Math.sin(t * 18 - time * 25));
          for (let side = 0; side < streamSides; side++) {
            const angle = side / streamSides * Math.PI * 2;
            coords.setXYZ(ring * streamSides + side, x + drift + Math.cos(angle) * radius,
              T.MathUtils.lerp(y,bottom,t), z + Math.sin(angle) * radius - t * .017);
          }
        }
        coords.needsUpdate = true;
      });
      for (const { object, seed } of drops) {
        const tip = nozzleTips[seed < .5 ? 0 : 1], fall = (time * 2.1 + seed) % 1;
        object.visible = intensity > .10 && (flow < .72 || seed > .75);
        object.position.set(tip.x + Math.sin(fall * 12 + seed * 12) * .013,
          T.MathUtils.lerp(tip.y, bottom, fall * fall), tip.z + Math.sin(seed * 32) * .009);
        object.scale.set(.64, .70 + fall * .85, .64);
      }
      steam.forEach((plume, i) => {
        const age = (time * .43 + i / steam.length) % 1;
        const strength = smooth(p, .34, .70);
        plume.visible = strength > .02;
        const drift = Math.sin(i * 3.07 + age * 6 - time * .63);
        plume.position.set(cup.position.x + drift * (.024 + age * age * .27),
          bottom + .032 + age * .98, cup.position.z + .16 * age * Math.cos(i * 2.81 + age * 3));
        plume.scale.set(.082 + age * .38, .20 + age * .55, 1);
        plume.material.opacity = Math.sin(Math.PI * age) ** 1.6 * strength * .17;
        plume.material.rotation = Math.sin(time * .6 + i) * .43;
      });

      const wide = narrow.matches;
      const retreat = Math.max(0, 1.18 - width / height) * 3.15;
      position.set(3.95 - 1.6 * close + .34 * serve + mouseX * .56,
        3.52 - 1.28 * close + .78 * serve - mouseY * .38 + retreat * .18,
        8.16 - 2.60 * close - .19 * serve + retreat + (wide ? 2.75 - 0.80 * close : 0));
      target.set(.05 + .41 * serve, 1.45 - .39 * close - .35 * serve, .10 + .75 * serve);
      camera.position.copy(position);
      camera.lookAt(target);
      renderer.render(scene, camera);
    }

    return { resize, render };
  }
})();
