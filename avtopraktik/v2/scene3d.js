/* АвтоПрактик — 3D-hero: GLB-модель автомобиля, студийный свет, орбита.
   Lazy-load: three.js и модель подгружаются после загрузки страницы.
   Фолбэк: статичный рендер car-fallback.png уже в HTML — при отказе от 3D он и остаётся.

   Интерактив: после показа лёгкой модели (car.glb) в фоне грузится parts-версия
   (.glb, ~40 МБ). Из неё в рантайме вырезаются 4 двери (разбиение по
   треугольникам), фары получают свет и свечение. Клик по двери — открыть/закрыть,
   клик по фаре — свет, наведение на фару — моргание. */

const container = document.getElementById("hero-3d");
const fallback = document.getElementById("hero-fallback");
const splash = document.getElementById("hero-splash");

const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const smallScreen = window.matchMedia("(max-width: 820px)").matches;
const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
const lowPower =
  (navigator.hardwareConcurrency || 8) <= 4 ||
  (navigator.deviceMemory && navigator.deviceMemory <= 4);

const useStatic = prefersReduced || smallScreen || coarsePointer || lowPower;

if (!useStatic && container) {
  splash.classList.add("hero__splash--visible");
  const start = () =>
    Promise.all([
      import("three"),
      import("three/addons/controls/OrbitControls.js"),
      import("three/addons/loaders/GLTFLoader.js"),
      import("three/addons/environments/RoomEnvironment.js"),
    ])
      .then(([THREE, { OrbitControls }, { GLTFLoader }, { RoomEnvironment }]) =>
        initScene(THREE, OrbitControls, GLTFLoader, RoomEnvironment)
      )
      .catch(() => splash.classList.remove("hero__splash--visible"));

  if (document.readyState === "complete") {
    requestIdleCallback ? requestIdleCallback(start, { timeout: 1200 }) : start();
  } else {
    window.addEventListener("load", () =>
      requestIdleCallback ? requestIdleCallback(start, { timeout: 1200 }) : start()
    );
  }
}

function initScene(THREE, OrbitControls, GLTFLoader, RoomEnvironment) {
  const ACCENT = 0xff6b00;
  const gsap = () => window.gsap;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setClearColor(0x000000, 0); // прозрачный — под ним CSS-градиент и гигантское слово
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  const canvas = renderer.domElement;
  canvas.style.opacity = "0";
  canvas.style.transition = "opacity 0.9s ease";
  container.appendChild(canvas);

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    32,
    container.clientWidth / container.clientHeight,
    0.1,
    100
  );
  camera.position.set(5.2, 1.5, 4.6);

  // Отражения студии
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.35;


  /* ---------- Свет ---------- */
  scene.add(new THREE.HemisphereLight(0x9fb0d0, 0x0a0a0f, 0.3));


  const key = new THREE.DirectionalLight(0xffffff, 1.1);

  key.position.set(5, 8, 4);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.left = key.shadow.camera.bottom = -6;
  key.shadow.camera.right = key.shadow.camera.top = 6;
  key.shadow.radius = 8;
  key.shadow.bias = -0.0004;
  scene.add(key);

  const fill = new THREE.DirectionalLight(0xbfd0ff, 0.45);

  fill.position.set(-6, 4, -3);
  scene.add(fill);

  const rim = new THREE.SpotLight(ACCENT, 220, 32, 0.65, 1);
  rim.position.set(-3, 3.5, -7);
  scene.add(rim);

  /* ---------- Тень и светящееся кольцо ---------- */
  const shadowPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 24),
    new THREE.ShadowMaterial({ opacity: 0.4 })
  );
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.receiveShadow = true;
  scene.add(shadowPlane);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(3.0, 0.014, 8, 96),
    new THREE.MeshBasicMaterial({ color: ACCENT, transparent: true, opacity: 0.9 })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.01;
  scene.add(ring);

  /* ---------- Модель ---------- */
  const carGroup = new THREE.Group();
  scene.add(carGroup);

  // Нормализация: длина по X → 4.5 условных метра, низ на y=0, центр по XZ в нуле
  const normalize = (model) => {
    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    model.scale.setScalar(4.5 / Math.max(size.x, size.z));
    const box2 = new THREE.Box3().setFromObject(model);
    const center = box2.getCenter(new THREE.Vector3());
    model.position.x -= center.x;
    model.position.z -= center.z;
    model.position.y -= box2.min.y;
    model.traverse((obj) => {
      if (obj.isMesh) {
        obj.castShadow = true;
        if (obj.material) {
          obj.material.envMapIntensity = 1.1;
          obj.material.needsUpdate = true;
        }
      }
    });
  };

  let baseModel = null;

  new GLTFLoader().load(
    "../car.glb",
    (gltf) => {
      baseModel = gltf.scene;
      normalize(baseModel);
      carGroup.add(baseModel);
      reveal();
      loadInteractive();
    },
    undefined,
    () => splash.classList.remove("hero__splash--visible") // ошибка — остаётся фолбэк
  );

  /* ---------- Орбита ---------- */
  const controls = new OrbitControls(camera, canvas);
  controls.target.set(0, 0.85, 0);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.enableZoom = false;
  controls.enablePan = false;
  controls.minPolarAngle = 0.9;
  controls.maxPolarAngle = Math.PI / 2 - 0.08;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.7;

  let idleTimer;
  controls.addEventListener("start", () => {
    controls.autoRotate = false;
    clearTimeout(idleTimer);
  });
  controls.addEventListener("end", () => {
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => (controls.autoRotate = true), 2500);
  });

  // Скролл hero: машина разворачивается, камера отъезжает
  let scrollP = 0;
  window.addEventListener("hero-scroll", (e) => (scrollP = e.detail));
  let distance = 7.4;

  /* ==================== ИНТЕРАКТИВ: двери и фары ==================== */

  // Зоны дверей в сырых координатах модели (x — вдоль, y — вверх, z — стороны).
  // Петля — на передней кромке каждой двери.
  const DOOR_ZONES = [
    { id: "fl", minX: 0.01, maxX: 0.22, minY: -0.13, maxY: 0.12, side: 1 },
    { id: "rl", minX: -0.22, maxX: 0.0, minY: -0.13, maxY: 0.12, side: 1 },
    { id: "fr", minX: 0.01, maxX: 0.22, minY: -0.13, maxY: 0.12, side: -1 },
    { id: "rr", minX: -0.22, maxX: 0.0, minY: -0.13, maxY: 0.12, side: -1 },
  ];
  const DOOR_Z_MIN = 0.115; // только «кожа» борта, не салон
  const DOOR_ANGLE = 0.85; // ~49°

  const it = {
    ready: false,
    doorsOpen: false,
    lightsOn: false,
    hazardsOn: false,
    doors: [], // { pivot, dir, open }
    doorMeshes: [],
    headlightMeshes: [],
    tailMeshes: [],
    spots: [],
    glows: [], // белое свечение фар
    hazardGlows: [], // янтарное свечение по углам
    pool: null,
    hazardTimer: null,
  };

  function debugHint(msg) {
    const tools = document.getElementById("hero-tools");
    if (!tools) return;
    tools.hidden = false;
    tools.classList.add("hero__tools--visible");
    const hint = tools.querySelector(".hero__tools-hint");
    if (hint) hint.textContent = msg;
  }

  function loadInteractive() {
  return;


    new GLTFLoader().load(
      "car-parts.glb",
      (gltf) => {
        try {
          buildInteractive(gltf.scene);
        } catch (e) {
          // тихо остаёмся на базовой модели
        }
      },
      undefined,
      () => {} // нет parts-версии — просто нет интерактива
    );
  }

  /* Вырезание дверей: треугольники, чей центроид попал в зону двери,
     уходят в отдельный меш на петле; остальное остаётся на месте. */
  function buildInteractive(rawScene) {
    rawScene.updateMatrixWorld(true);

    const meshes = [];
    rawScene.traverse((o) => o.isMesh && meshes.push(o));

    const va = new THREE.Vector3();
    const vb = new THREE.Vector3();
    const vc = new THREE.Vector3();

    const classify = (cx, cy, cz) => {
      if (Math.abs(cz) < DOOR_Z_MIN) return -1;
      for (let d = 0; d < DOOR_ZONES.length; d++) {
        const z = DOOR_ZONES[d];
        if (
          Math.sign(cz) === z.side &&
          cx >= z.minX && cx <= z.maxX &&
          cy >= z.minY && cy <= z.maxY
        ) {
          return d;
        }
      }
      return -1;
    };

    // bucket[doorIndex][materialIndex] -> { pos: [], norm: [], uv: [] }
    const splitMesh = (mesh) => {
      const geo = mesh.geometry;
      const pos = geo.attributes.position;
      const norm = geo.attributes.normal;
      const uv = geo.attributes.uv;
      const index = geo.index;
      const triCount = (index ? index.count : pos.count) / 3;

      const groups =
        geo.groups && geo.groups.length
          ? geo.groups
          : [{ start: 0, count: triCount * 3, materialIndex: 0 }];
      const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];

      const buckets = new Map(); // key `${door}:${mat}` -> arrays
      const push = (door, mat, vIdx, w) => {
        const k = door + ":" + mat;
        if (!buckets.has(k)) buckets.set(k, { door, mat, pos: [], norm: [], uv: [] });
        const b = buckets.get(k);
        va.fromBufferAttribute(pos, vIdx).applyMatrix4(mesh.matrixWorld);
        b.pos.push(va.x, va.y, va.z);
        if (norm) {
          vb.fromBufferAttribute(norm, vIdx);
          // нормали: без масштаба в матрице — можно applyMatrix3 через normalMatrix,
          // но в parts-модели scale=1, достаточно поворота
          const e = mesh.matrixWorld.elements;
          const nx = e[0] * vb.x + e[4] * vb.y + e[8] * vb.z;
          const ny = e[1] * vb.x + e[5] * vb.y + e[9] * vb.z;
          const nz = e[2] * vb.x + e[6] * vb.y + e[10] * vb.z;
          b.norm.push(nx, ny, nz);
        }
        if (uv) b.uv.push(uv.getX(vIdx), uv.getY(vIdx));
      };

      for (const g of groups) {
        const end = g.start + g.count;
        for (let i = g.start; i < end; i += 3) {
          const i0 = index ? index.getX(i) : i;
          const i1 = index ? index.getX(i + 1) : i + 1;
          const i2 = index ? index.getX(i + 2) : i + 2;
          va.fromBufferAttribute(pos, i0).applyMatrix4(mesh.matrixWorld);
          vb.fromBufferAttribute(pos, i1).applyMatrix4(mesh.matrixWorld);
          vc.fromBufferAttribute(pos, i2).applyMatrix4(mesh.matrixWorld);
          const door = classify(
            (va.x + vb.x + vc.x) / 3,
            (va.y + vb.y + vc.y) / 3,
            (va.z + vb.z + vc.z) / 3
          );
          const mat = g.materialIndex || 0;
          push(door, mat, i0);
          push(door, mat, i1);
          push(door, mat, i2);
        }
      }

      // Собираем новые меши в мировых координатах сцены модели
      const parent = mesh.parent;
      mesh.removeFromParent();
      for (const b of buckets.values()) {
        const g2 = new THREE.BufferGeometry();
        g2.setAttribute("position", new THREE.Float32BufferAttribute(b.pos, 3));
        if (b.norm.length) g2.setAttribute("normal", new THREE.Float32BufferAttribute(b.norm, 3));
        if (b.uv.length) g2.setAttribute("uv", new THREE.Float32BufferAttribute(b.uv, 2));
        const m2 = new THREE.Mesh(g2, materials[b.mat] || materials[0]);
        m2.castShadow = true;
        m2.name = mesh.name + (b.door >= 0 ? "__door" + b.door : "__keep");
        if (b.door >= 0) {
          m2.userData.doorIndex = b.door;
          it.doorMeshes.push(m2);
        }
        parent.add(m2);
      }
    };

    // Сплитим только меши, чьи границы пересекают зоны дверей
    const zonesBox = new THREE.Box3(
      new THREE.Vector3(-0.27, -0.14, -0.25),
      new THREE.Vector3(0.28, 0.13, 0.25)
    );
    const tmpBox = new THREE.Box3();
    for (const mesh of meshes) {
      if (!mesh.geometry) continue;
      if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
      tmpBox.copy(mesh.geometry.boundingBox).applyMatrix4(mesh.matrixWorld);
      if (tmpBox.intersectsBox(zonesBox)) splitMesh(mesh);
    }

    // Петли дверей: ось на передней кромке двери
    for (const doorMesh of [...it.doorMeshes]) {
      const zone = DOOR_ZONES[doorMesh.userData.doorIndex];
      const hinge = new THREE.Vector3(zone.maxX, 0, zone.side * 0.16);

      const pivot = new THREE.Group();
      pivot.position.copy(hinge);
      rawScene.add(pivot);

      doorMesh.geometry.translate(-hinge.x, -hinge.y, -hinge.z);
      doorMesh.removeFromParent();
      pivot.add(doorMesh);

      it.doors.push({ pivot, dir: zone.side, open: false, mesh: doorMesh });
    }

    // Фары и задние фонари — по именам нод parts-модели
    const byName = (n) => rawScene.getObjectByName(n);
    for (const n of ["part_53", "part_55"]) {
      const m = byName(n);
      if (m && m.isMesh) {
        m.material = m.material.clone();
        m.material.emissive = new THREE.Color(0xfff2d8);
        m.material.emissiveIntensity = 0;
        m.userData.light = true;
        it.headlightMeshes.push(m);
      }
    }
    for (const n of ["part_54", "part_59"]) {
      const m = byName(n);
      if (m && m.isMesh) {
        m.material = m.material.clone();
        m.material.emissive = new THREE.Color(0xff2211);
        m.material.emissiveIntensity = 0;
        it.tailMeshes.push(m);
      }
    }

    normalize(rawScene);
    rawScene.traverse((o) => {
      if (o.isMesh) o.castShadow = true;
    });

    // Бесшовная замена базовой модели интерактивной
    if (baseModel) {
      carGroup.remove(baseModel);
    }
    carGroup.add(rawScene);
    baseModel = rawScene;

    setupLights(rawScene);
    setupPointer();
    setupTools();
    it.ready = true;
  }

  /* ----- Фары: споты, свечение, лужа света на полу ----- */
  function makeGlowTexture(inner, outer) {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const ctx = c.getContext("2d");
    const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 64);
    g.addColorStop(0, inner);
    g.addColorStop(1, outer);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }

  function setupLights(root) {
    const headPos = [];
    const box = new THREE.Box3();
    const center = new THREE.Vector3();
    for (const m of it.headlightMeshes) {
      box.setFromObject(m).getCenter(center);
      headPos.push(center.clone());
    }
    if (headPos.length < 2) return; // не нашли фары — без света

    const glowTex = makeGlowTexture("rgba(255,240,214,1)", "rgba(255,240,214,0)");
    const amberTex = makeGlowTexture("rgba(255,150,30,1)", "rgba(255,150,30,0)");

    for (const p of headPos) {
      const spot = new THREE.SpotLight(0xfff0d0, 0, 16, 0.42, 0.65, 1.2);
      spot.position.copy(p).add(new THREE.Vector3(0.12, 0.02, 0));
      const target = new THREE.Object3D();
      target.position.set(p.x + 9, p.y - 0.75, p.z * 1.25);
      carGroup.add(target);
      spot.target = target;
      carGroup.add(spot);
      it.spots.push(spot);

      const glow = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: glowTex,
          transparent: true,
          opacity: 0,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        })
      );
      glow.position.copy(p).add(new THREE.Vector3(0.06, 0, 0));
      glow.scale.setScalar(0.55);
      carGroup.add(glow);
      it.glows.push(glow);
    }

    // Лужа света на полу перед машиной
    const pool = new THREE.Mesh(
      new THREE.PlaneGeometry(6.4, 3.2),
      new THREE.MeshBasicMaterial({
        map: glowTex,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    pool.rotation.x = -Math.PI / 2;
    pool.position.set(4.4, 0.015, 0);
    carGroup.add(pool);
    it.pool = pool;

    // Аварийка: янтарные огни по четырём углам
    const tailPos = [];
    for (const m of it.tailMeshes) {
      box.setFromObject(m).getCenter(center);
      tailPos.push(center.clone());
    }
    const corners = [...headPos];
    if (tailPos.length) corners.push(...tailPos);
    else headPos.forEach((p) => corners.push(new THREE.Vector3(-p.x, p.y, p.z)));

    for (const p of corners) {
      const g = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: amberTex,
          transparent: true,
          opacity: 0,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        })
      );
      g.position.copy(p);
      g.scale.setScalar(0.4);
      carGroup.add(g);
      it.hazardGlows.push(g);
    }
  }

  const setLights = (on) => {
    it.lightsOn = on;
    const g = gsap();
    const toI = on ? 85 : 0;
    const toO = on ? 0.9 : 0;
    const toPool = on ? 0.32 : 0;
    const toHeadEm = on ? 4 : 0;
    const toTailEm = on ? 2.5 : 0;
    for (const s of it.spots) g ? g.to(s, { intensity: toI, duration: 0.35 }) : (s.intensity = toI);
    for (const gl of it.glows)
      g ? g.to(gl.material, { opacity: toO, duration: 0.35 }) : (gl.material.opacity = toO);
    if (it.pool)
      g ? g.to(it.pool.material, { opacity: toPool, duration: 0.4 }) : (it.pool.material.opacity = toPool);
    for (const m of it.headlightMeshes)
      g ? g.to(m.material, { emissiveIntensity: toHeadEm, duration: 0.3 }) : (m.material.emissiveIntensity = toHeadEm);
    for (const m of it.tailMeshes)
      g ? g.to(m.material, { emissiveIntensity: toTailEm, duration: 0.3 }) : (m.material.emissiveIntensity = toTailEm);
  };

  // Моргание при наведении на фару
  let flashing = false;
  const flashLights = () => {
    if (flashing || it.lightsOn || !gsap()) return;
    flashing = true;
    const tl = gsap().timeline({ onComplete: () => (flashing = false) });
    for (let i = 0; i < 2; i++) {
      tl.to(it.glows.map((g) => g.material), { opacity: 0.9, duration: 0.09 })
        .to(it.headlightMeshes.map((m) => m.material), { emissiveIntensity: 3.5, duration: 0.09 }, "<")
        .to(it.glows.map((g) => g.material), { opacity: 0, duration: 0.14 })
        .to(it.headlightMeshes.map((m) => m.material), { emissiveIntensity: 0, duration: 0.14 }, "<");
    }
  };

  const setHazards = (on) => {
    it.hazardsOn = on;
    clearInterval(it.hazardTimer);
    if (!on) {
      for (const g of it.hazardGlows) g.material.opacity = 0;
      return;
    }
    let phase = false;
    it.hazardTimer = setInterval(() => {
      phase = !phase;
      for (const g of it.hazardGlows) g.material.opacity = phase ? 0.95 : 0;
    }, 420);
  };

  const setDoor = (door, open) => {
    door.open = open;
    const target = open ? door.dir * DOOR_ANGLE : 0;
    if (gsap()) {
      gsap().to(door.pivot.rotation, { y: target, duration: 0.9, ease: "power2.inOut" });
    } else {
      door.pivot.rotation.y = target;
    }
  };

  const toggleAllDoors = () => {
    it.doorsOpen = !it.doorsOpen;
    it.doors.forEach((d, i) => setTimeout(() => setDoor(d, it.doorsOpen), i * 120));
  };

  /* ----- Указатель: hover/click по дверям и фарам ----- */
  function setupPointer() {
    const ray = new THREE.Raycaster();
    const ptr = new THREE.Vector2();
    let downX = 0;
    let downY = 0;
    let hoverTick = 0;

    const pick = (e) => {
      const r = canvas.getBoundingClientRect();
      ptr.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      ptr.y = -((e.clientY - r.top) / r.height) * 2 + 1;
      ray.setFromCamera(ptr, camera);
      const hits = ray.intersectObjects([...it.doorMeshes, ...it.headlightMeshes], false);
      return hits.length ? hits[0].object : null;
    };

    canvas.addEventListener("pointerdown", (e) => {
      downX = e.clientX;
      downY = e.clientY;
    });

    canvas.addEventListener("pointerup", (e) => {
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) return; // это был драг орбиты
      const obj = pick(e);
      if (!obj) return;
      if (obj.userData.light) {
        setLights(!it.lightsOn);
      } else if (obj.userData.doorIndex !== undefined) {
        const door = it.doors.find((d) => d.mesh === obj);
        if (door) setDoor(door, !door.open);
      }
    });

    canvas.addEventListener("pointermove", (e) => {
      const now = performance.now();
      if (now - hoverTick < 90) return;
      hoverTick = now;
      const obj = pick(e);
      canvas.style.cursor = obj ? "pointer" : "";
      if (obj && obj.userData.light) flashLights();
    });
  }

  /* ----- Панель кнопок в hero ----- */
  function setupTools() {
    const tools = document.getElementById("hero-tools");
    if (!tools) return;
    tools.hidden = false;
    requestAnimationFrame(() => tools.classList.add("hero__tools--visible"));
    const hint = tools.querySelector(".hero__tools-hint");
    if (hint) hint.textContent = "Кликните по дверям и фарам — или жмите кнопки:";
    tools.querySelectorAll("[data-tool]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const t = btn.dataset.tool;
        if (t === "doors") {
          toggleAllDoors();
          btn.classList.toggle("is-active", it.doorsOpen);
        }
        if (t === "lights") {
          setLights(!it.lightsOn);
          btn.classList.toggle("is-active", it.lightsOn);
        }
        if (t === "hazards") {
          setHazards(!it.hazardsOn);
          btn.classList.toggle("is-active", it.hazardsOn);
        }
      });
    });
  }

  /* ---------- Цикл ---------- */
  const clock = new THREE.Clock();
  let raf = 0;
  let frames = 0;
  let fpsStart = 0;
  let degraded = false;

  const renderFrame = () => {
    const dt = clock.getDelta();
    controls.update();

    // Скролл-хореография: разворот на 200° + отъезд камеры
    carGroup.rotation.y = scrollP * Math.PI * 1.15;
    const targetDist = 7.4 + scrollP * 3.2;
    distance += (targetDist - distance) * Math.min(dt * 4, 1);
    const dir = camera.position.clone().sub(controls.target).normalize();
    camera.position.copy(controls.target).addScaledVector(dir, distance);

    // Кольцо дышит
    ring.material.opacity = 0.55 + Math.sin(clock.elapsedTime * 1.3) * 0.25;

    renderer.render(scene, camera);
  };

  const loop = () => {
    raf = requestAnimationFrame(loop);
    renderFrame();

    // Замер FPS: слабое устройство — один статичный кадр
    if (!degraded) {
      if (!fpsStart) fpsStart = performance.now();
      frames++;
      const elapsed = performance.now() - fpsStart;
      if (elapsed > 2500) {
        degraded = true;
        if (frames / (elapsed / 1000) < 24) {
          cancelAnimationFrame(raf);
          controls.enabled = false;
          renderFrame();
        }
      }
    }
  };

  window.addEventListener("resize", () => {
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
  });

  function reveal() {
    splash.classList.remove("hero__splash--visible");
    canvas.style.opacity = "1";
    if (window.gsap) {
      window.gsap.to(fallback, { opacity: 0, duration: 0.9, onComplete: () => fallback.remove() });
      carGroup.scale.setScalar(0.94);
      window.gsap.to(carGroup.scale, { x: 1, y: 1, z: 1, duration: 1.6, ease: "power3.out" });
    } else {
      fallback.remove();
    }
    renderFrame();
    loop();
  }
}
