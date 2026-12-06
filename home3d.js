import * as THREE from "three";

const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const coarse = matchMedia("(pointer: coarse)").matches;
const BASE_SPIN = 0.22;

const figure = document.getElementById("figure");
const canvas = document.getElementById("figureCanvas");
const fallback = document.getElementById("figureFallback");
const fallbackImg = fallback ? fallback.querySelector("img") : null;
const stage = document.querySelector(".hero__stage");

const root = document.documentElement;
let started = false;
let loopOn = false;
let raf = 0;
let renderer = null;
let webglOn = false;

function is3d() {
  return root.classList.contains("mode-3d");
}

function clamp(v, a, b) {
  return Math.min(b, Math.max(a, v));
}

function showFallback() {
  if (!figure) return;
  webglOn = false;
  figure.classList.remove("is-webgl");
  figure.classList.add("is-fallback");
  if (canvas) canvas.hidden = true;
  if (fallback) fallback.hidden = false;
}

function showWebGL() {
  webglOn = true;
  figure.classList.add("is-webgl");
  figure.classList.remove("is-fallback");
  canvas.hidden = false;
  if (fallback) fallback.hidden = true;
  canvas.setAttribute("role", "img");
  canvas.setAttribute(
    "aria-label",
    reduce
      ? "Хромированная переливающаяся объёмная фигура"
      : "Хромированная переливающаяся объёмная фигура. Крутится сама, её можно повернуть перетаскиванием."
  );
}

function hasWebGL() {
  try {
    const probe = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (probe.getContext("webgl2") || probe.getContext("webgl")));
  } catch (err) {
    return false;
  }
}

function dotTexture() {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const g = c.getContext("2d");
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, "rgba(255,255,255,1)");
  grd.addColorStop(0.4, "rgba(255,255,255,0.75)");
  grd.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function studioEnv(gl) {
  const room = new THREE.Scene();
  const geo = new THREE.PlaneGeometry(1, 1);
  function panel(color, x, y, z, w, h) {
    const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide }));
    mesh.scale.set(w, h, 1);
    mesh.position.set(x, y, z);
    mesh.lookAt(0, 0, 0);
    room.add(mesh);
  }
  panel(0xff2a3a, 5.4, 0.2, -1.4, 4.2, 6);
  panel(0xf7f1ea, -4.8, 2.6, 1.6, 3.4, 3.4);
  panel(0x6ec8ff, -2.2, -1.2, 4.8, 3.2, 2.4);
  panel(0xc9a2ff, 2.4, 2.8, 3.6, 2.6, 2.2);
  panel(0x12080c, 0, -3.4, 0.2, 12, 6);
  const pmrem = new THREE.PMREMGenerator(gl);
  const tex = pmrem.fromScene(room, 0.04).texture;
  pmrem.dispose();
  return tex;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function sampleStops(p, stops) {
  if (p <= stops[0].p) return stops[0];
  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i];
    const b = stops[i + 1];
    if (p <= b.p) {
      const t = (p - a.p) / (b.p - a.p || 1);
      const s = t * t * (3 - 2 * t);
      return {
        x: lerp(a.x, b.x, s),
        y: lerp(a.y, b.y, s),
        s: lerp(a.s, b.s, s),
        o: lerp(a.o, b.o, s),
      };
    }
  }
  return stops[stops.length - 1];
}

const motion = {
  heading: 0.6,
  velY: 0,
  velX: 0,
  leanX: 0,
  leanY: 0,
  leanTX: 0,
  leanTY: 0,
  burst: 0,
  ease: 0,
  lastScroll: window.scrollY || 0,
  sized: 0,
};

function scrollProgress() {
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  return clamp((window.scrollY || 0) / max, 0, 1);
}

function driftPose(p) {
  const mobile = window.innerWidth < 861;
  const stops = mobile
    ? [
        { p: 0, x: 0.5, y: 0.78, s: 0.86, o: 1 },
        { p: 0.34, x: 0.86, y: 0.74, s: 0.5, o: 0.78 },
        { p: 0.66, x: 0.84, y: 0.8, s: 0.48, o: 0.76 },
        { p: 1, x: 0.82, y: 0.66, s: 0.52, o: 0.84 },
      ]
    : [
        { p: 0, x: 0.78, y: 0.5, s: 1, o: 1 },
        { p: 0.28, x: 0.86, y: 0.28, s: 0.42, o: 0.9 },
        { p: 0.55, x: 0.1, y: 0.84, s: 0.4, o: 0.88 },
        { p: 0.82, x: 0.9, y: 0.82, s: 0.42, o: 0.9 },
        { p: 1, x: 0.16, y: 0.58, s: 0.48, o: 0.92 },
      ];
  return sampleStops(p, stops);
}

function stagePose() {
  if (!stage) return null;
  const r = stage.getBoundingClientRect();
  if (r.width < 20 || r.height < 20) return null;
  return {
    x: (r.left + r.width / 2) / window.innerWidth,
    y: (r.top + r.height / 2) / window.innerHeight,
    s: 0.96,
    o: 1,
  };
}

function overlapDim() {
  const fr = figure.getBoundingClientRect();
  if (fr.width < 4) return 1;
  const blocks = document.querySelectorAll(".hero__copy, .term, .mill__info");
  let hit = 0;
  for (let i = 0; i < blocks.length; i++) {
    const r = blocks[i].getBoundingClientRect();
    const ix = Math.max(0, Math.min(fr.right, r.right) - Math.max(fr.left, r.left));
    const iy = Math.max(0, Math.min(fr.bottom, r.bottom) - Math.max(fr.top, r.top));
    const area = ix * iy;
    if (area > hit) hit = area;
  }
  const frac = hit / (fr.width * fr.height);
  return 1 - Math.min(0.22, frac * 0.35);
}

let shown = null;

function place(snap) {
  const mobile = window.innerWidth < 861;
  const base = mobile ? Math.min(window.innerWidth * 0.56, 220) : Math.min(Math.max(window.innerWidth * 0.34, 360), 500);
  const drift = driftPose(scrollProgress());
  const anchor = stagePose();
  let pose = drift;
  if (anchor) {
    const center = stage.getBoundingClientRect().top + stage.getBoundingClientRect().height * 0.5;
    const presence = reduce
      ? 1
      : center < window.innerHeight * 0.2
        ? 0
        : clamp((center - window.innerHeight * 0.18) / (window.innerHeight * 0.45), 0, 1);
    pose = {
      x: lerp(drift.x, anchor.x, presence),
      y: lerp(drift.y, anchor.y, presence),
      s: lerp(drift.s, anchor.s, presence),
      o: lerp(drift.o, anchor.o, presence),
    };
  }
  if (!shown || snap) shown = { x: pose.x, y: pose.y, s: pose.s, o: pose.o };
  else {
    const k = 0.18;
    shown.x += (pose.x - shown.x) * k;
    shown.y += (pose.y - shown.y) * k;
    shown.s += (pose.s - shown.s) * k;
    shown.o += (pose.o - shown.o) * k;
  }
  if (base !== motion.sized) {
    motion.sized = base;
    figure.style.width = base + "px";
    figure.style.height = base + "px";
    if (renderer) resize();
  }
  const scale = shown.s;
  const x = shown.x * window.innerWidth - (base * scale) / 2;
  const y = shown.y * window.innerHeight - (base * scale) / 2;
  figure.style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0) scale(" + scale.toFixed(3) + ")";
  const opacity = clamp(shown.o * overlapDim(), 0.58, 1);
  figure.style.opacity = opacity.toFixed(3);
  const rect = figure.getBoundingClientRect();
  const onScreen = rect.bottom > 8 && rect.top < window.innerHeight - 8 && rect.right > 8 && rect.left < window.innerWidth - 8;
  figure.dataset.onScreen = onScreen ? "1" : "0";
}

function controlTarget(el) {
  return !!(el && el.closest && el.closest("a, button, input, textarea, select, label, summary, .mill, .pf-switch, dialog, .card"));
}

function emptyTarget(el) {
  if (!el || el === document.body || el === document.documentElement) return true;
  if (!el.closest) return false;
  if (el.closest(".hero__copy, .term, .mill__info, .foot__inner, .msgs, .mill__head")) return false;
  return !!el.closest(".hero__stage, .hero, .terms, .works, .foot, .grain");
}

function onFigure(x, y) {
  const r = figure.getBoundingClientRect();
  const pad = 12;
  return x >= r.left - pad && x <= r.right + pad && y >= r.top - pad && y <= r.bottom + pad;
}

let gesture = null;

function bindInput() {
  if (reduce) return;

  window.addEventListener(
    "pointermove",
    function (e) {
      if (!is3d()) return;
      if (!gesture) {
        const over = onFigure(e.clientX, e.clientY) && !controlTarget(e.target);
        root.classList.toggle("can-grab", over);
      }
      if (!coarse && (!gesture || gesture.mode !== "spin")) {
        motion.leanTX = (e.clientX / window.innerWidth) * 2 - 1;
        motion.leanTY = (e.clientY / window.innerHeight) * 2 - 1;
      }
      if (!gesture || e.pointerId !== gesture.id || gesture.mode === "scroll") return;
      const dx = e.clientX - gesture.x;
      const dy = e.clientY - gesture.y;
      if (!gesture.mode) {
        if (Math.hypot(dx, dy) < 9) return;
        gesture.mode = Math.abs(dy) > Math.abs(dx) * 1.15 ? "scroll" : "spin";
        if (gesture.mode === "scroll") return;
        root.classList.add("is-grabbing");
      }
      if (gesture.mode !== "spin") return;
      if (e.pointerType !== "mouse" && e.cancelable) e.preventDefault();
      const ddx = e.clientX - gesture.lx;
      const ddy = e.clientY - gesture.ly;
      const now = performance.now();
      const dt = Math.max(8, now - gesture.t);
      motion.heading += ddx * 0.012;
      motion.velX += ddy * -0.01;
      motion.velX = clamp(motion.velX, -1.6, 1.6);
      gesture.vx = gesture.vx * 0.62 + (ddx / dt) * 0.38;
      gesture.lx = e.clientX;
      gesture.ly = e.clientY;
      gesture.t = now;
    },
    { passive: false }
  );

  window.addEventListener("pointerdown", function (e) {
    if (reduce || !is3d() || e.button > 0) return;
    if (controlTarget(e.target)) return;
    if (!onFigure(e.clientX, e.clientY) && !emptyTarget(e.target)) return;
    gesture = {
      id: e.pointerId,
      type: e.pointerType,
      x: e.clientX,
      y: e.clientY,
      lx: e.clientX,
      ly: e.clientY,
      t: performance.now(),
      mode: e.pointerType === "mouse" ? "spin" : null,
      vx: 0,
    };
    if (e.pointerType === "mouse") root.classList.add("is-grabbing");
  });

  function endGesture(e) {
    if (!gesture || (e && e.pointerId !== gesture.id)) return;
    if (gesture.mode === "spin") motion.velY += gesture.vx * 1.15;
    motion.velY = clamp(motion.velY, -2.6, 2.6);
    gesture = null;
    root.classList.remove("is-grabbing");
  }
  window.addEventListener("pointerup", endGesture);
  window.addEventListener("pointercancel", endGesture);
}

let sceneObjects = null;

function resize() {
  if (!renderer || !sceneObjects) return;
  const w = figure.clientWidth;
  const h = figure.clientHeight;
  if (w < 2 || h < 2) return;
  sceneObjects.camera.aspect = w / h;
  sceneObjects.camera.updateProjectionMatrix();
  const dprCap = coarse ? 1.5 : 2;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap));
  renderer.setSize(w, h, false);
}

function createScene() {
  renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: !coarse,
    alpha: true,
    powerPreference: "high-performance",
  });
  if (!renderer.getContext()) throw new Error("no context");
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.28;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
  camera.position.set(0, 0.08, 8.15);
  const group = new THREE.Group();
  scene.add(group);

  const segments = coarse ? 110 : 200;
  const radial = coarse ? 12 : 18;
  const geo = new THREE.TorusKnotGeometry(1.15, 0.34, segments, radial, 2, 3);
  const material = new THREE.MeshPhysicalMaterial({
    color: 0xf7f4f1,
    metalness: 1,
    roughness: 0.045,
    clearcoat: 1,
    clearcoatRoughness: 0.03,
    iridescence: 1,
    iridescenceIOR: 1.45,
    iridescenceThicknessRange: [90, 520],
    envMapIntensity: 1.65,
    sheen: 0.35,
    sheenRoughness: 0.25,
    sheenColor: new THREE.Color(0xffc2d6),
    transparent: true,
    opacity: 1,
  });
  const mesh = new THREE.Mesh(geo, material);
  group.add(mesh);
  try {
    scene.environment = studioEnv(renderer);
  } catch (err) {
    material.envMapIntensity = 0.35;
  }

  const src = geo.getAttribute("position");
  const count = src.count;
  const base = new Float32Array(count * 3);
  const scatter = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const x = src.getX(i);
    const y = src.getY(i);
    const z = src.getZ(i);
    const i3 = i * 3;
    base[i3] = x;
    base[i3 + 1] = y;
    base[i3 + 2] = z;
    const len = Math.hypot(x, y, z) || 1;
    const nx = x / len;
    const ny = y / len;
    const nz = z / len;
    const dist = 0.7 + Math.random() * 1.15;
    const side = (Math.random() - 0.5) * 0.7;
    const tx = -ny;
    const ty = nx;
    const tl = Math.hypot(tx, ty) || 1;
    scatter[i3] = nx * dist + (tx / tl) * side;
    scatter[i3 + 1] = ny * dist + (ty / tl) * side + 0.12;
    scatter[i3 + 2] = nz * dist + (Math.random() - 0.5) * 0.45;
    const heat = Math.random();
    colors[i3] = 0.72 + heat * 0.28;
    colors[i3 + 1] = 0.03 + heat * 0.06;
    colors[i3 + 2] = 0.06 + heat * 0.05;
  }
  const pointsGeo = new THREE.BufferGeometry();
  pointsGeo.setAttribute("position", new THREE.BufferAttribute(base.slice(), 3));
  pointsGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  const pointsMat = new THREE.PointsMaterial({
    size: coarse ? 0.1 : 0.072,
    map: dotTexture(),
    vertexColors: true,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    toneMapped: false,
    sizeAttenuation: true,
  });
  const points = new THREE.Points(pointsGeo, pointsMat);
  points.visible = false;
  points.renderOrder = 2;
  group.add(points);

  scene.add(new THREE.AmbientLight(0xd8d4e4, 0.35));
  const key = new THREE.DirectionalLight(0xfff8f4, 3.1);
  key.position.set(-3.4, 4.6, 5.2);
  scene.add(key);
  const rim = new THREE.PointLight(0xff3355, 28, 0, 2);
  rim.position.set(2.6, 1.4, -2.6);
  scene.add(rim);
  const cool = new THREE.PointLight(0x7ec8ff, 22, 0, 2);
  cool.position.set(-3.2, -0.4, 2.4);
  scene.add(cool);
  const fill = new THREE.DirectionalLight(0xe8d0ff, 0.85);
  fill.position.set(1.2, -2.2, 3.4);
  scene.add(fill);

  sceneObjects = {
    scene,
    camera,
    group,
    mesh,
    material,
    points,
    pointsMat,
    posAttr: pointsGeo.getAttribute("position"),
    base,
    scatter,
    count,
    applied: -1,
  };

  canvas.addEventListener(
    "webglcontextlost",
    function (e) {
      e.preventDefault();
      pause();
      showFallback();
    },
    false
  );
}

function applyDissolve(e) {
  const o = sceneObjects;
  if (Math.abs(e - o.applied) < 0.004) return;
  o.applied = e;
  const arr = o.posAttr.array;
  for (let i = 0; i < o.count; i++) {
    const i3 = i * 3;
    arr[i3] = o.base[i3] + o.scatter[i3] * e;
    arr[i3 + 1] = o.base[i3 + 1] + o.scatter[i3 + 1] * e;
    arr[i3 + 2] = o.base[i3 + 2] + o.scatter[i3 + 2] * e;
  }
  o.posAttr.needsUpdate = true;
  o.material.opacity = 1 - e * 0.85;
  o.material.depthWrite = e < 0.08;
  o.mesh.visible = true;
  o.pointsMat.opacity = Math.min(0.9, e * 1.4);
  o.points.visible = e > 0.02;
  figure.dataset.phase = e > 0.08 ? "burst" : "solid";
}

function applySpin() {
  const g = sceneObjects.group;
  g.rotation.y = motion.heading + motion.leanX * 0.72;
  g.rotation.x = 0.18 + Math.sin(motion.heading * 0.37) * 0.16 + motion.leanY * 0.5 + motion.velX * 0.15;
  g.rotation.z = 0.38 + Math.cos(motion.heading * 0.23) * 0.08 + motion.leanX * 0.1;
  g.position.x = motion.leanX * 0.16;
  g.position.y = motion.leanY * -0.1;
  if (fallbackImg && !webglOn) fallbackImg.style.transform = "rotate(" + motion.heading.toFixed(3) + "rad)";
}

function renderFrame() {
  if (!renderer || !sceneObjects) return;
  applyDissolve(reduce ? 0 : motion.ease);
  applySpin();
  renderer.render(sceneObjects.scene, sceneObjects.camera);
}

function step(dt) {
  motion.heading += (BASE_SPIN + motion.velY) * dt;
  const damp = Math.exp(-dt * 1.65);
  motion.velY *= damp;
  motion.velX *= damp;
  if (!gesture || gesture.mode !== "spin") {
    motion.leanX += (motion.leanTX - motion.leanX) * 0.08;
    motion.leanY += (motion.leanTY - motion.leanY) * 0.08;
  }
  const dy = (window.scrollY || 0) - motion.lastScroll;
  motion.lastScroll = window.scrollY || 0;
  const speed = Math.abs(dy) / dt;
  motion.velY = clamp(motion.velY + dy * 0.0028, -2.6, 2.6);
  const kick = Math.min(0.34, speed / 4600);
  if (kick > motion.burst) motion.burst = kick;
  else motion.burst += (0 - motion.burst) * (1 - Math.exp(-dt * 3.4));
  motion.ease += (motion.burst - motion.ease) * (1 - Math.exp(-dt * 7));
  motion.ease = clamp(motion.ease, 0, 0.34);
  place(false);
  figure.dataset.heading = motion.heading.toFixed(3);
  figure.dataset.rate = (BASE_SPIN + motion.velY).toFixed(3);
  if (webglOn) renderFrame();
  else if (fallbackImg) fallbackImg.style.transform = "rotate(" + motion.heading.toFixed(3) + "rad)";
}

const clock = new THREE.Clock();

function loop() {
  if (!loopOn) return;
  raf = requestAnimationFrame(loop);
  step(Math.min(clock.getDelta(), 0.05));
}

function pause() {
  loopOn = false;
  if (raf) cancelAnimationFrame(raf);
  raf = 0;
}

function startLoop() {
  if (!is3d()) return;
  if (reduce) {
    place(true);
    motion.ease = 0;
    if (webglOn) {
      applyDissolve(0);
      sceneObjects.group.rotation.set(0.18, 0.75, 0.38);
      renderer.render(sceneObjects.scene, sceneObjects.camera);
    }
    figure.dataset.phase = "solid";
    figure.dataset.rate = "0";
    return;
  }
  if (loopOn) return;
  loopOn = true;
  clock.getDelta();
  loop();
}

function boot() {
  if (started || !figure || !canvas) return;
  started = true;
  bindInput();
  if (!hasWebGL()) {
    showFallback();
    place(true);
    startLoop();
    return;
  }
  try {
    createScene();
  } catch (err) {
    showFallback();
    place(true);
    startLoop();
    return;
  }
  showWebGL();
  place(true);
  resize();
  if (reduce) {
    applyDissolve(0);
    sceneObjects.group.rotation.set(0.18, 0.75, 0.38);
    renderer.render(sceneObjects.scene, sceneObjects.camera);
    figure.dataset.phase = "solid";
    figure.dataset.rate = "0";
    figure.dataset.heading = "0.750";
  }
  startLoop();
  window.addEventListener("resize", function () {
    motion.sized = 0;
    place(reduce);
    if (reduce && webglOn) renderer.render(sceneObjects.scene, sceneObjects.camera);
  });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) pause();
    else startLoop();
  });
  document.addEventListener("sitemode", function () {
    if (is3d()) {
      motion.sized = 0;
      place(true);
      resize();
      startLoop();
    } else {
      pause();
      root.classList.remove("can-grab", "is-grabbing");
    }
  });
}

if (is3d()) boot();
document.addEventListener("sitemode", function () {
  if (is3d()) boot();
});
