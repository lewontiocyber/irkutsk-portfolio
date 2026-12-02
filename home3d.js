import * as THREE from "three";

const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const coarse = matchMedia("(pointer: coarse)").matches;

const figure = document.getElementById("figure");
const canvas = document.getElementById("figureCanvas");
const fallback = document.getElementById("figureFallback");

function is3d() {
  return document.documentElement.classList.contains("mode-3d");
}

function showFallback() {
  if (!figure) return;
  figure.classList.remove("is-webgl");
  figure.classList.add("is-fallback");
  if (canvas) canvas.hidden = true;
  if (fallback) fallback.hidden = false;
}

function showWebGL() {
  figure.classList.add("is-webgl");
  figure.classList.remove("is-fallback");
  canvas.hidden = false;
  if (fallback) fallback.hidden = true;
  canvas.setAttribute("role", "img");
  canvas.setAttribute(
    "aria-label",
    reduce
      ? "Абстрактная тёмно-красная объёмная фигура"
      : "Абстрактная тёмно-красная объёмная фигура. При прокрутке рассыпается на частицы и собирается обратно."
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

function studioEnv(renderer) {
  const room = new THREE.Scene();
  const geo = new THREE.PlaneGeometry(1, 1);
  function panel(color, x, y, z, w, h) {
    const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide }));
    mesh.scale.set(w, h, 1);
    mesh.position.set(x, y, z);
    mesh.lookAt(0, 0, 0);
    room.add(mesh);
  }
  panel(0xd3122a, 5.2, 0.4, -1.2, 5, 7);
  panel(0xf3ecec, -4.6, 2.4, 1.4, 3.2, 3.2);
  panel(0x14080a, 0, -3.2, 0.4, 12, 8);
  panel(0x101014, 0, 3.6, -2, 10, 2.4);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const tex = pmrem.fromScene(room, 0.04).texture;
  pmrem.dispose();
  return tex;
}

function scrollEase() {
  const rect = figure.getBoundingClientRect();
  if (rect.height < 20) return 0;
  const vh = window.innerHeight || 1;
  const center = (rect.top + rect.height * 0.5) / vh;
  const start = 0.52;
  const end = 0.14;
  const t = (start - center) / (start - end);
  const c = Math.min(1, Math.max(0, t));
  return c * c * (3 - 2 * c);
}

let started = false;
let loopOn = false;
let raf = 0;
let renderer;
let pause = function () {};
let resume = function () {};

function boot() {
  if (started || !figure || !canvas) return;
  started = true;
  if (!hasWebGL()) {
    showFallback();
    return;
  }

  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: !coarse,
      alpha: true,
      powerPreference: "high-performance",
    });
  } catch (err) {
    showFallback();
    return;
  }
  if (!renderer.getContext()) {
    showFallback();
    return;
  }

  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
  camera.position.set(0, 0.08, 8.15);

  const group = new THREE.Group();
  group.rotation.z = 0.42;
  scene.add(group);

  const segments = coarse ? 110 : 200;
  const radial = coarse ? 12 : 18;
  const geo = new THREE.TorusKnotGeometry(1.15, 0.34, segments, radial, 2, 3);
  const material = new THREE.MeshPhysicalMaterial({
    color: 0x6a1220,
    metalness: 0.96,
    roughness: 0.26,
    clearcoat: 0.72,
    clearcoatRoughness: 0.18,
    envMapIntensity: 1.2,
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
    const dist = 1.05 + Math.random() * 1.65;
    const side = (Math.random() - 0.5) * 1.1;
    const tx = -ny;
    const ty = nx;
    const tl = Math.hypot(tx, ty) || 1;
    scatter[i3] = nx * dist + (tx / tl) * side;
    scatter[i3 + 1] = ny * dist + (ty / tl) * side + 0.2;
    scatter[i3 + 2] = nz * dist + (Math.random() - 0.5) * 0.8;
    const heat = Math.random();
    colors[i3] = 0.72 + heat * 0.28;
    colors[i3 + 1] = 0.03 + heat * 0.06;
    colors[i3 + 2] = 0.06 + heat * 0.05;
  }

  const pointsGeo = new THREE.BufferGeometry();
  pointsGeo.setAttribute("position", new THREE.BufferAttribute(base.slice(), 3));
  pointsGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  const pointsMat = new THREE.PointsMaterial({
    size: coarse ? 0.11 : 0.078,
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
  const posAttr = pointsGeo.getAttribute("position");

  scene.add(new THREE.AmbientLight(0x2a1216, 0.55));
  const key = new THREE.DirectionalLight(0xfff4f2, 2.6);
  key.position.set(-3.2, 4.2, 5.4);
  scene.add(key);
  const rim = new THREE.PointLight(0xff2438, 46, 0, 2);
  rim.position.set(2.8, 1.1, -2.4);
  scene.add(rim);
  const rim2 = new THREE.PointLight(0xff6d7a, 16, 0, 2);
  rim2.position.set(-3.1, -1.6, 2.2);
  scene.add(rim2);
  const fill = new THREE.DirectionalLight(0x4a1520, 0.7);
  fill.position.set(1.5, -2, 3);
  scene.add(fill);

  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  let lastMove = 0;
  let spin = reduce ? 0.75 : 0.4;
  let ease = -1;
  const clock = new THREE.Clock();

  function applyDissolve(e) {
    const arr = posAttr.array;
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      arr[i3] = base[i3] + scatter[i3] * e;
      arr[i3 + 1] = base[i3 + 1] + scatter[i3 + 1] * e;
      arr[i3 + 2] = base[i3 + 2] + scatter[i3 + 2] * e;
    }
    posAttr.needsUpdate = true;
    material.opacity = 1 - e;
    material.depthWrite = e < 0.08;
    mesh.visible = e < 0.985;
    pointsMat.opacity = Math.min(1, e * 1.25);
    points.visible = e > 0.015;
    figure.dataset.phase = e > 0.85 ? "scattered" : e > 0.05 ? "dissolving" : "solid";
  }

  function resize() {
    const w = figure.clientWidth;
    const h = figure.clientHeight;
    if (w < 2 || h < 2) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const dprCap = coarse ? 1.5 : 2;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap));
    renderer.setSize(w, h, false);
    if (reduce) render();
  }

  function render() {
    if (reduce) {
      group.rotation.y = 0.75;
      group.rotation.x = 0.18;
      if (ease !== 0) {
        ease = 0;
        applyDissolve(0);
      }
    }
    renderer.render(scene, camera);
  }

  function step() {
    const dt = Math.min(clock.getDelta(), 0.05);
    spin += dt * 0.22;
    if (!coarse && performance.now() - lastMove > 700) {
      mouse.tx *= 0.9;
      mouse.ty *= 0.9;
    }
    mouse.x += (mouse.tx - mouse.x) * 0.06;
    mouse.y += (mouse.ty - mouse.y) * 0.06;
    group.rotation.y = spin + mouse.x * 0.45;
    group.rotation.x = 0.16 + mouse.y * 0.22;
    const next = scrollEase();
    if (Math.abs(next - ease) > 0.004) {
      ease = next;
      applyDissolve(ease);
    }
    renderer.render(scene, camera);
  }

  function loop() {
    if (!loopOn) return;
    raf = requestAnimationFrame(loop);
    step();
  }

  pause = function () {
    loopOn = false;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  };
  resume = function () {
    if (!is3d() || reduce) {
      resize();
      render();
      return;
    }
    if (loopOn) return;
    loopOn = true;
    clock.getDelta();
    loop();
  };

  if (!coarse && !reduce) {
    window.addEventListener(
      "pointermove",
      function (e) {
        lastMove = performance.now();
        mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
        mouse.ty = (e.clientY / window.innerHeight) * 2 - 1;
      },
      { passive: true }
    );
  }

  canvas.addEventListener(
    "webglcontextlost",
    function (e) {
      e.preventDefault();
      pause();
      showFallback();
    },
    false
  );

  new ResizeObserver(resize).observe(figure);
  const seen = new IntersectionObserver(
    function (entries) {
      if (entries[0].isIntersecting && is3d()) resume();
      else pause();
    },
    { threshold: 0.05 }
  );
  seen.observe(figure);

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) pause();
    else if (is3d()) resume();
  });
  document.addEventListener("sitemode", function () {
    if (is3d()) {
      resize();
      resume();
    } else pause();
  });

  resize();
  applyDissolve(reduce ? 0 : scrollEase());
  ease = reduce ? 0 : scrollEase();
  showWebGL();
  render();
  if (!reduce && is3d()) resume();
}

if (is3d()) boot();
document.addEventListener("sitemode", function () {
  if (is3d()) boot();
});
