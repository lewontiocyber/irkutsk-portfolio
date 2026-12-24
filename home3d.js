import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js";

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* --------------------------------------------------------------------------
   0. Fast Architectural Preloader (<0.85s guaranteed dismiss)
   -------------------------------------------------------------------------- */
const preloader = document.getElementById("preloader");
const preFill = document.getElementById("preFill");
const prePct = document.getElementById("prePct");

if (preloader) {
  const start = performance.now();
  const duration = prefersReducedMotion ? 120 : 620;
  function tickPre(now) {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    const pct = Math.round(eased * 100);
    if (preFill) preFill.style.width = pct + "%";
    if (prePct) prePct.textContent = String(pct).padStart(2, "0") + "%";
    if (t < 1) {
      requestAnimationFrame(tickPre);
    } else {
      preloader.classList.add("is-done");
      setTimeout(() => {
        preloader.style.display = "none";
      }, 450);
    }
  }
  requestAnimationFrame(tickPre);
  setTimeout(() => {
    if (!preloader.classList.contains("is-done")) {
      if (preFill) preFill.style.width = "100%";
      if (prePct) prePct.textContent = "100%";
      preloader.classList.add("is-done");
      setTimeout(() => { preloader.style.display = "none"; }, 420);
    }
  }, 750);
}

/* --------------------------------------------------------------------------
   1. Order Modal
   -------------------------------------------------------------------------- */
const dlg = document.getElementById("dlg");
const dlgX = document.getElementById("dlgX");
document.querySelectorAll("[data-order-open]").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (dlg && typeof dlg.showModal === "function") dlg.showModal();
  });
});
if (dlgX && dlg) dlgX.addEventListener("click", () => dlg.close());
if (dlg) {
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg) dlg.close();
  });
}

/* --------------------------------------------------------------------------
   2. Scroll Reveal
   -------------------------------------------------------------------------- */
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !prefersReducedMotion) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-in");
          io.unobserve(en.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("is-in"));
}

/* --------------------------------------------------------------------------
   3. Procedural WebAudio Arctic Soundscape (Wind + Drone + Crystal Chime)
   -------------------------------------------------------------------------- */
const soundBtn = document.getElementById("soundToggle");
const soundLabel = document.getElementById("soundLabel");
let audioCtx = null;
let masterGain = null;
let windFilter = null;
let windGain = null;
let audioOn = false;
let chimeCooldown = 0;

function initAudio() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  const ctx = new AC();
  const master = ctx.createGain();
  master.gain.value = 0.0001;
  master.connect(ctx.destination);

  const bufSize = ctx.sampleRate * 3;
  const noiseBuf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
  const data = noiseBuf.getChannelData(0);
  let lastOut = 0;
  for (let i = 0; i < bufSize; i++) {
    const white = Math.random() * 2 - 1;
    data[i] = (lastOut + 0.03 * white) / 1.03;
    lastOut = data[i];
    data[i] *= 2.8;
  }
  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuf;
  noise.loop = true;

  const wf = ctx.createBiquadFilter();
  wf.type = "bandpass";
  wf.frequency.value = 340;
  wf.Q.value = 1.6;

  const wg = ctx.createGain();
  wg.gain.value = 0.18;

  noise.connect(wf);
  wf.connect(wg);
  wg.connect(master);
  noise.start();

  const droneFilter = ctx.createBiquadFilter();
  droneFilter.type = "lowpass";
  droneFilter.frequency.value = 520;
  droneFilter.Q.value = 1.8;
  droneFilter.connect(master);

  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  lfo.frequency.value = 0.09;
  lfoGain.gain.value = 140;
  lfo.connect(lfoGain);
  lfoGain.connect(droneFilter.frequency);
  lfo.start();

  const freqs = [65.41, 98.0, 196.0, 293.66];
  freqs.forEach((f, idx) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = idx === 1 ? "triangle" : "sine";
    osc.frequency.value = f;
    g.gain.value = idx === 0 ? 0.14 : idx === 1 ? 0.08 : 0.035;
    osc.connect(g);
    g.connect(droneFilter);
    osc.start();
  });

  windFilter = wf;
  windGain = wg;
  return { ctx, master };
}

function playCrystalChime(freq = 880) {
  if (!audioOn || !audioCtx || !masterGain) return;
  const now = audioCtx.currentTime;
  if (now < chimeCooldown) return;
  chimeCooldown = now + 0.12;

  const osc = audioCtx.createOscillator();
  const g = audioCtx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, now);
  osc.frequency.exponentialRampToValueAtTime(freq * 1.18, now + 0.28);

  g.gain.setValueAtTime(0.0001, now);
  g.gain.exponentialRampToValueAtTime(0.06, now + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);

  osc.connect(g);
  g.connect(masterGain);
  osc.start(now);
  osc.stop(now + 0.44);
}

if (soundBtn) {
  soundBtn.addEventListener("click", async () => {
    if (!audioCtx) {
      const built = initAudio();
      if (!built) return;
      audioCtx = built.ctx;
      masterGain = built.master;
    }
    if (audioCtx.state === "suspended") await audioCtx.resume();
    audioOn = !audioOn;
    soundBtn.setAttribute("aria-pressed", String(audioOn));
    if (soundLabel) soundLabel.textContent = audioOn ? "ЗВУК: ВКЛ" : "ЗВУК: ВЫКЛ";
    const now = audioCtx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setTargetAtTime(audioOn ? 0.32 : 0.0001, now, 0.25);
    if (audioOn) playCrystalChime(784);
  });
}

/* --------------------------------------------------------------------------
   4. Station 03 Demo Artifact Switcher (Refined Optical Glass Palettes)
   -------------------------------------------------------------------------- */
const DEMOS = [
  {
    name: "Автосервис «АвтоПрактик»",
    tag: "ДЕМО · АВТОСЕРВИС",
    code: "SCULPTURE 01 // SMOKED RUBY · AUTO",
    desc: "Полноэкранное ночное видео, калькулятор сметы с пересчётом под класс автомобиля (Седан, Кроссовер, Внедорожник) и онлайн-запись в бокс.",
    href: "avtopraktik/index.html",
    img: "images/avtoservice1.jpg",
    dot: "#9e3342",
    glassColor: 0xe6d4d8,
    attenColor: 0xa83848,
    lightColor: 0xff6b7f,
    chime: 659.25,
  },
  {
    name: "Салон красоты «Люмьер»",
    tag: "ДЕМО · САЛОН КРАСОТЫ",
    code: "SCULPTURE 02 // PEARL CHAMPAGNE · BEAUTY",
    desc: "Спокойный журнальный стиль в приглушённой палитре, готовые комплексы процедур, выбор мастера и удобная запись с телефона.",
    href: "beauty.html",
    img: "images/hair2.jpg",
    dot: "#b59b84",
    glassColor: 0xf4eee8,
    attenColor: 0xd9c2ad,
    lightColor: 0xffe8d2,
    chime: 739.99,
  },
  {
    name: "Кофейня «Тёплый край»",
    tag: "ДЕМО · КОФЕЙНЯ",
    code: "SCULPTURE 03 // AMBER CRYSTAL · COFFEE",
    desc: "Атмосферная витрина спешелти-кофейни с авторским меню напитков, акцентом на продукт и быстрым переходом к локации.",
    href: "coffee.html",
    img: "images/coffee1.jpg",
    dot: "#b88248",
    glassColor: 0xf2e6d8,
    attenColor: 0xc98f52,
    lightColor: 0xffc47d,
    chime: 830.61,
  },
  {
    name: "Студия «Gulchin Nails»",
    tag: "ДЕМО · НОГТЕВАЯ СТУДИЯ",
    code: "SCULPTURE 04 // ROSE QUARTZ · NAILS",
    desc: "Светлая жемчужно-вишнёвая эстетика nail-бара, галерея работ с фильтрами и визуальный конструктор маникюра с живым превью.",
    href: "gulchin-nails/index.html",
    img: "gulchin-nails/beatifulnails.webp",
    dot: "#c26c88",
    glassColor: 0xf5e6ec,
    attenColor: 0xd67c9b,
    lightColor: 0xffa6c4,
    chime: 932.33,
  },
];

let activeDemoIdx = 0;
const artifactItems = document.querySelectorAll(".artifact-item");
const demoImg = document.getElementById("demoImg");
const demoTag = document.getElementById("demoTag");
const demoName = document.getElementById("demoName");
const demoDesc = document.getElementById("demoDesc");
const demoLink = document.getElementById("demoLink");
const artifactCode = document.getElementById("artifactCode");
const artifactDot = document.getElementById("artifactDot");

let onArtifactChange = () => {};

function selectDemo(idx) {
  if (idx < 0 || idx >= DEMOS.length) return;
  activeDemoIdx = idx;
  const d = DEMOS[idx];
  artifactItems.forEach((el, i) => {
    const active = i === idx;
    el.classList.toggle("is-active", active);
    el.setAttribute("aria-selected", String(active));
  });
  if (demoImg) {
    demoImg.src = d.img;
    demoImg.alt = d.name;
  }
  if (demoTag) demoTag.textContent = d.tag;
  if (demoName) demoName.textContent = d.name;
  if (demoDesc) demoDesc.textContent = d.desc;
  if (demoLink) demoLink.href = d.href;
  if (artifactCode) artifactCode.textContent = d.code;
  if (artifactDot) artifactDot.style.background = d.dot;
  playCrystalChime(d.chime);
  onArtifactChange(d, idx);
}

artifactItems.forEach((item, idx) => {
  item.addEventListener("mouseenter", () => selectDemo(idx));
  item.addEventListener("click", (e) => {
    if (e.target.closest("a")) return;
    selectDemo(idx);
  });
  item.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      selectDemo(idx);
    }
  });
});

/* --------------------------------------------------------------------------
   5. Sculptural Monochrome Alpine Terrain (Smooth Glacial Lake Valley + Ridges)
   -------------------------------------------------------------------------- */
function hash2(x, z) {
  const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function valueNoise(x, z) {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx);
  const uz = fz * fz * (3 - 2 * fz);
  const a = hash2(ix, iz);
  const b = hash2(ix + 1, iz);
  const c = hash2(ix, iz + 1);
  const d = hash2(ix + 1, iz + 1);
  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
}

function ridgedFbm(x, z) {
  let sum = 0;
  let amp = 0.56;
  let freq = 0.036;
  for (let i = 0; i < 4; i++) {
    const n = valueNoise(x * freq + i * 17.3, z * freq - i * 11.7);
    const ridge = 1.0 - Math.abs(n * 2.0 - 1.0);
    sum += ridge * ridge * amp;
    freq *= 2.02;
    amp *= 0.46;
  }
  return sum;
}

function getTerrainHeight(x, z) {
  const valleyCenter = Math.sin(z * 0.024) * 3.6;
  const distFromValley = Math.abs(x - valleyCenter);

  // Flat, serene frozen glacial lake corridor in the center; sculptural peaks on flanks
  const corridorFactor = THREE.MathUtils.smoothstep(distFromValley, 6.5, 24.0);
  const outerPeaks = THREE.MathUtils.smoothstep(distFromValley, 18.0, 58.0);

  const ridge = ridgedFbm(x, z);
  const horizonWall = THREE.MathUtils.smoothstep(-z, 158, 206) * (9.5 + ridge * 17.0);

  const lakeFloor = -5.2;
  const flankHeight = corridorFactor * (3.8 + ridge * 14.5) + outerPeaks * (6.0 + ridge * 14.5);

  return lakeFloor + flankHeight + horizonWall;
}

/* --------------------------------------------------------------------------
   6. High-Polygon Sculptural Geometry Builders (Zero Primitives!)
   -------------------------------------------------------------------------- */

// A. Station 01 Hero: Smooth Parametric Twisted 3-Lobed Fluted Glass Column (128 x 96)
function buildTwistedSculpture(height = 5.4, baseRadius = 1.25, radialSegs = 96, heightSegs = 128) {
  const geo = new THREE.CylinderGeometry(baseRadius, baseRadius, height, radialSegs, heightSegs, false);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const t = y / (height * 0.5); // -1 .. +1
    const rOrig = Math.hypot(x, z);
    if (rOrig < 0.0001) continue;

    // Silky organic pinch at top and bottom (rounded sculptural ends)
    const env = Math.pow(Math.max(0.0, 1.0 - t * t), 0.42);
    const angle = Math.atan2(z, x);
    // Smooth helical twist + 3-lobed sculptural fluting
    const twist = t * Math.PI * 0.85;
    const flute = 1.0 + 0.28 * Math.cos(3.0 * (angle + twist)) + 0.07 * Math.cos(6.0 * (angle + twist));
    const newR = (rOrig / baseRadius) * baseRadius * env * flute;

    pos.setXYZ(i, Math.cos(angle) * newR, y, Math.sin(angle) * newR);
  }
  geo.computeVertexNormals();
  return geo;
}

// B. Station 02 Teremok: Smooth Superellipsoid Museum Rounded Optical Glass Cube
function buildRoundedGlassCube(size = 2.85, segs = 28, power = 6.5) {
  const geo = new THREE.BoxGeometry(size, size, size, segs, segs, segs);
  const pos = geo.attributes.position;
  const half = size * 0.5;
  for (let i = 0; i < pos.count; i++) {
    const nx = pos.getX(i) / half;
    const ny = pos.getY(i) / half;
    const nz = pos.getZ(i) / half;
    const lp = Math.pow(Math.pow(Math.abs(nx), power) + Math.pow(Math.abs(ny), power) + Math.pow(Math.abs(nz), power), 1 / power);
    const scale = lp > 0.0001 ? 1.0 / lp : 1.0;
    pos.setXYZ(i, nx * scale * half, ny * scale * half, nz * scale * half);
  }
  geo.computeVertexNormals();
  return geo;
}

// C. Station 05 Portal: Monolithic High-Poly Architectural Beveled Ring (LatheGeometry, 128 segs)
function buildMonolithicPortalRing(innerR = 3.55, outerR = 4.35, depth = 0.62, radialSegs = 128) {
  // Smooth rounded architectural chamfer profile in 2D (x = radius, y = z-depth)
  const pts = [];
  const cx = (innerR + outerR) * 0.5;
  const rx = (outerR - innerR) * 0.5;
  const ry = depth * 0.5;
  const profSegs = 36;
  for (let i = 0; i <= profSegs; i++) {
    const a = (i / profSegs) * Math.PI * 2;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    // Superellipse cross-section for sleek Apple-bevel monolithic ring
    const sx = Math.sign(ca) * Math.pow(Math.abs(ca), 0.55) * rx;
    const sy = Math.sign(sa) * Math.pow(Math.abs(sa), 0.55) * ry;
    pts.push(new THREE.Vector2(cx + sx, sy));
  }
  const geo = new THREE.LatheGeometry(pts, radialSegs);
  // Rotate so ring faces camera (+Z)
  geo.rotateX(Math.PI / 2);
  geo.computeVertexNormals();
  return geo;
}

// D. Organic Smooth Sculpted Pebble/Droplet (for Hero floating accents)
function buildOrganicDroplet(radius = 0.36) {
  const geo = new THREE.SphereGeometry(radius, 48, 36);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const deform = 1.0 + 0.12 * Math.sin(y * 5.0) * Math.cos(x * 4.0);
    pos.setXYZ(i, x * deform * 0.85, y * 1.25, z * deform * 0.85);
  }
  geo.computeVertexNormals();
  return geo;
}

/* --------------------------------------------------------------------------
   7. Pure Monochrome Cinematic Shaders (igloo.inc / Denis Villeneuve)
   -------------------------------------------------------------------------- */
const SKY_VERT = [
  "varying vec3 vDir;",
  "void main() {",
  "  vDir = normalize(position);",
  "  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);",
  "}",
].join("\n");

const SKY_FRAG = [
  "uniform vec3 uZenith;",
  "uniform vec3 uMid;",
  "uniform vec3 uHorizon;",
  "uniform vec3 uSunDir;",
  "varying vec3 vDir;",
  "void main() {",
  "  float h = clamp(vDir.y, 0.0, 1.0);",
  "  vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.28, h));",
  "  col = mix(col, uZenith, smoothstep(0.24, 0.88, h));",
  "  float sunHalo = pow(max(dot(normalize(vDir), uSunDir), 0.0), 10.0);",
  "  col += vec3(1.0, 1.0, 1.0) * sunHalo * 0.22;",
  "  gl_FragColor = vec4(col, 1.0);",
  "}",
].join("\n");

const TERRAIN_VERT = [
  "varying vec3 vWorldPos;",
  "varying vec3 vNormalW;",
  "void main() {",
  "  vec4 wp = modelMatrix * vec4(position, 1.0);",
  "  vWorldPos = wp.xyz;",
  "  vNormalW = normalize(mat3(modelMatrix) * normal);",
  "  gl_Position = projectionMatrix * viewMatrix * wp;",
  "}",
].join("\n");

const TERRAIN_FRAG = [
  "uniform vec3 uLightDir;",
  "uniform vec3 uSnow;",
  "uniform vec3 uSilver;",
  "uniform vec3 uSlate;",
  "uniform vec3 uLake;",
  "uniform vec3 uFogColor;",
  "uniform float uFogDensity;",
  "varying vec3 vWorldPos;",
  "varying vec3 vNormalW;",
  "float h21(vec2 p) {",
  "  p = fract(p * vec2(123.34, 456.21));",
  "  p += dot(p, p + 45.32);",
  "  return fract(p.x * p.y);",
  "}",
  "float vnoise(vec2 p) {",
  "  vec2 i = floor(p); vec2 f = fract(p);",
  "  vec2 u = f * f * (3.0 - 2.0 * f);",
  "  return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), u.x),",
  "             mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), u.x), u.y);",
  "}",
  "float softFbm(vec2 p) {",
  "  float s = 0.0; float a = 0.52; float f = 0.14;",
  "  mat2 r = mat2(0.8, -0.6, 0.6, 0.8);",
  "  for (int i = 0; i < 3; i++) {",
  "    s += vnoise(p * f) * a;",
  "    p = r * p; f *= 2.15; a *= 0.45;",
  "  }",
  "  return s;",
  "}",
  "void main() {",
  "  vec2 wpXZ = vWorldPos.xz;",
  "  float alt = vWorldPos.y;",
  "  // Smooth frozen ice lake in valley floor vs sculpted monochrome ridges",
  "  float isMountain = smoothstep(-5.05, -3.6, alt);",
  "  float grain = softFbm(wpXZ);",
  "  // Subtle alpine slope detail ONLY on mountains (zero messy waves on lake!)",
  "  float eps = 0.28;",
  "  float g0 = grain;",
  "  float gx = softFbm(wpXZ + vec2(eps, 0.0));",
  "  float gz = softFbm(wpXZ + vec2(0.0, eps));",
  "  vec3 microGrad = vec3((g0 - gx) / eps, 0.0, (g0 - gz) / eps);",
  "  vec3 N = normalize(normalize(vNormalW) + microGrad * (0.14 * isMountain));",
  "  vec3 L = normalize(uLightDir);",
  "  vec3 V = normalize(cameraPosition - vWorldPos);",
  "  vec3 H = normalize(L + V);",
  "  // Soft studio-overcast wrap lighting (Denis Villeneuve / igloo.inc cinema look)",
  "  float ndl = max(dot(N, L), 0.0);",
  "  float wrap = clamp((dot(N, L) + 0.35) / 1.35, 0.0, 1.0);",
  "  float slope = clamp(N.y, 0.0, 1.0);",
  "  // Pure alabaster-silver-slate monochrome palette",
  "  float snowMask = smoothstep(0.50, 0.78, slope + (grain - 0.5) * 0.16);",
  "  vec3 mtnBase = mix(uSlate, uSilver, smoothstep(0.28, 0.62, slope));",
  "  mtnBase = mix(mtnBase, uSnow, snowMask);",
  "  // Overcast luminous alpine shading",
  "  vec3 mtnShade = mtnBase * (0.58 + 0.44 * wrap);",
  "  // Gentle rim highlight along snow silhouettes",
  "  float rim = pow(1.0 - max(dot(N, V), 0.0), 3.0) * smoothstep(-2.0, 6.0, alt);",
  "  mtnShade += vec3(0.95, 0.97, 1.0) * rim * 0.22;",
  "  // Smooth frosted glacier lake with delicate specular sky sheen & faint hairline ice veins",
  "  float lakeFresnel = pow(1.0 - max(dot(vec3(0.0, 1.0, 0.0), V), 0.0), 2.2);",
  "  // View-dependent diamond-dust snow crystal glints (pure monochrome sparkle)",
  "  vec2 glintCell = floor(wpXZ * 3.8);",
  "  vec2 glintSub = fract(wpXZ * 3.8) - 0.5;",
  "  float cellSeed = h21(glintCell);",
  "  vec3 randFacet = normalize(vec3(cellSeed - 0.5, 0.85, fract(cellSeed * 19.3) - 0.5));",
  "  float viewGlint = pow(max(dot(randFacet, H), 0.0), 92.0);",
  "  float crystalDot = smoothstep(0.24, 0.04, length(glintSub)) * step(0.68, cellSeed);",
  "  float distFade = 1.0 - smoothstep(18.0, 78.0, length(cameraPosition - vWorldPos));",
  "  float snowSparkle = viewGlint * crystalDot * snowMask * distFade * 1.45;",
  "  mtnShade += vec3(1.0, 1.0, 1.0) * snowSparkle;",
  "  float lakeSpec = pow(max(dot(vec3(0.0, 1.0, 0.0), H), 0.0), 28.0);",
  "  float sheen = softFbm(wpXZ * 0.35) * 0.04;",
  "  float lakeGlint = viewGlint * crystalDot * distFade * 0.85;",
  "  vec3 lakeCol = mix(uLake, vec3(0.90, 0.92, 0.95), lakeFresnel * 0.6 + lakeSpec * 0.32 + sheen) + vec3(1.0) * lakeGlint;",
  "  vec3 shade = mix(lakeCol, mtnShade, isMountain);",
  "  // Clean silver-alabaster aerial perspective (vast depth)",
  "  float dist = length(cameraPosition - vWorldPos);",
  "  float fogF = 1.0 - exp(-pow(dist * uFogDensity, 1.85));",
  "  vec3 finalCol = mix(shade, uFogColor, clamp(fogF, 0.0, 0.96));",
  "  gl_FragColor = vec4(finalCol, 1.0);",
  "}",
].join("\n");

/* --------------------------------------------------------------------------
   8. Build the Awwwards 2026 Monochrome World & High-Poly Glass/Chrome Sculptures
   -------------------------------------------------------------------------- */
const canvas = document.getElementById("iceCanvas");
let renderer = null;

try {
  renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: "high-performance",
  });
} catch {
  renderer = null;
}

if (renderer) {
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const FOG_HEX = 0xd8dfe6;
  scene.background = new THREE.Color(FOG_HEX);
  scene.fog = new THREE.FogExp2(FOG_HEX, 0.0085);

  // Clean Cinema4D / Apple Softbox Studio Environment Map (pure neutral silver & white, zero neon blue!)
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0xcfd6de);

  const softWhite = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide });
  const softPearl = new THREE.MeshBasicMaterial({ color: 0xf0f3f7, side: THREE.DoubleSide });
  const darkSlate = new THREE.MeshBasicMaterial({ color: 0x2a313a, side: THREE.DoubleSide });
  const midGrey = new THREE.MeshBasicMaterial({ color: 0x677280, side: THREE.DoubleSide });

  const sb1 = new THREE.Mesh(new THREE.PlaneGeometry(18, 9), softWhite);
  sb1.position.set(11, 11, 9); sb1.lookAt(0, 0, 0); envScene.add(sb1);

  const sb2 = new THREE.Mesh(new THREE.PlaneGeometry(16, 7), softWhite);
  sb2.position.set(-13, 8, 6); sb2.lookAt(0, 0, 0); envScene.add(sb2);

  const sb3 = new THREE.Mesh(new THREE.PlaneGeometry(20, 8), softPearl);
  sb3.position.set(0, 15, -10); sb3.lookAt(0, 0, 0); envScene.add(sb3);

  const sb4 = new THREE.Mesh(new THREE.PlaneGeometry(14, 4), darkSlate);
  sb4.position.set(-10, -3, -9); sb4.lookAt(0, 0, 0); envScene.add(sb4);

  const sb5 = new THREE.Mesh(new THREE.PlaneGeometry(14, 4), midGrey);
  sb5.position.set(11, -2, -8); sb5.lookAt(0, 0, 0); envScene.add(sb5);

  const floorEnv = new THREE.Mesh(new THREE.PlaneGeometry(36, 36), darkSlate);
  floorEnv.position.set(0, -12, 0); floorEnv.rotation.x = -Math.PI / 2; envScene.add(floorEnv);

  scene.environment = pmrem.fromScene(envScene, 0.025).texture;
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.2, 340);
  camera.position.set(0, 2.2, 13.5);

  // Clean overcast studio lighting
  const hemiLight = new THREE.HemisphereLight(0xf6f8fb, 0x5c6673, 1.35);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
  keyLight.position.set(28, 36, 20);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xe4ebf2, 1.15);
  rimLight.position.set(-24, 18, -18);
  scene.add(rimLight);

  // Shared luxury physical materials
  const liquidChromeMat = new THREE.MeshPhysicalMaterial({
    color: 0xeff3f7,
    metalness: 1.0,
    roughness: 0.05,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    envMapIntensity: 1.9,
  });

  const brushedTitaniumMat = new THREE.MeshPhysicalMaterial({
    color: 0xd9e0e8,
    metalness: 0.94,
    roughness: 0.16,
    clearcoat: 0.5,
    envMapIntensity: 1.65,
  });

  // --- A. Pale Silver-Alabaster Sky Dome ---
  const skyGeo = new THREE.SphereGeometry(280, 32, 24);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uZenith: { value: new THREE.Color(0x98a4b2) },
      uMid: { value: new THREE.Color(0xcfd7e0) },
      uHorizon: { value: new THREE.Color(0xeaf0f5) },
      uSunDir: { value: new THREE.Vector3(0.52, 0.34, -0.78).normalize() },
    },
    vertexShader: SKY_VERT,
    fragmentShader: SKY_FRAG,
  });
  const skyMesh = new THREE.Mesh(skyGeo, skyMat);
  scene.add(skyMesh);

  // --- B. Monochrome Alpine Mountains & Frosted Ice Lake ---
  const terrainW = 190;
  const terrainL = 260;
  const terrainGeo = new THREE.PlaneGeometry(terrainW, terrainL, 180, 240);
  terrainGeo.rotateX(-Math.PI / 2);

  const posAttr = terrainGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const z = posAttr.getZ(i) - 90;
    posAttr.setZ(i, z);
    posAttr.setY(i, getTerrainHeight(x, z));
  }
  terrainGeo.computeVertexNormals();

  const terrainMat = new THREE.ShaderMaterial({
    uniforms: {
      uLightDir: { value: new THREE.Vector3(0.62, 0.52, 0.42).normalize() },
      uSnow: { value: new THREE.Color(0xecf0f4) },
      uSilver: { value: new THREE.Color(0xc2cbd5) },
      uSlate: { value: new THREE.Color(0x525d6b) },
      uLake: { value: new THREE.Color(0xbcc6d1) },
      uFogColor: { value: new THREE.Color(FOG_HEX) },
      uFogDensity: { value: 0.0085 },
    },
    vertexShader: TERRAIN_VERT,
    fragmentShader: TERRAIN_FRAG,
  });

  const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
  scene.add(terrainMesh);

  // --- C. STATION 01: Monumental Twisted Optical-Glass & Liquid-Chrome Monolith ---
  const heroGroup = new THREE.Group();
  const heroX = 3.15;
  const heroZ = 0.0;
  const heroFloor = getTerrainHeight(heroX, heroZ);
  const heroBase = new THREE.Vector3(heroX, Math.max(heroFloor + 4.8, 1.15), heroZ);
  heroGroup.position.copy(heroBase);
  scene.add(heroGroup);

  const heroGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xf4f8fc,
    metalness: 0.04,
    roughness: 0.05,
    transmission: 0.9,
    thickness: 2.4,
    ior: 1.48,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    iridescence: 0.5,
    iridescenceIOR: 1.3,
    attenuationColor: new THREE.Color(0xdce6f0),
    attenuationDistance: 3.8,
    envMapIntensity: 1.85,
  });

  const heroOuter = new THREE.Mesh(buildTwistedSculpture(5.2, 1.28, 96, 128), heroGlassMat);
  heroGroup.add(heroOuter);

  const heroInner = new THREE.Mesh(buildTwistedSculpture(4.1, 0.52, 64, 96), liquidChromeMat);
  heroInner.rotation.y = Math.PI * 0.35;
  heroGroup.add(heroInner);

  // 4 smooth sculptural chrome & frosted-glass droplets orbiting cleanly outside
  const heroDroplets = [];
  const dropGeo = buildOrganicDroplet(0.32);
  const dropSpecs = [
    { angle: 0.5, rad: 2.15, y: 1.15, scale: 0.95, chrome: true },
    { angle: 2.4, rad: 2.35, y: -0.95, scale: 1.15, chrome: false },
    { angle: 4.1, rad: 2.05, y: 0.35, scale: 0.72, chrome: true },
    { angle: 5.5, rad: 2.45, y: -0.25, scale: 0.85, chrome: false },
  ];
  dropSpecs.forEach((sp, i) => {
    const m = new THREE.Mesh(dropGeo, sp.chrome ? liquidChromeMat : heroGlassMat);
    m.scale.setScalar(sp.scale);
    m.position.set(Math.cos(sp.angle) * sp.rad, sp.y, Math.sin(sp.angle) * sp.rad);
    heroGroup.add(m);
    heroDroplets.push({ mesh: m, angle: sp.angle, rad: sp.rad, y: sp.y, speed: 0.14 + i * 0.03 });
  });

  // --- D. STATION 02: Museum Rounded Optical-Glass Vitrine + Liquid-Chrome Sculpture ---
  const caseGroup = new THREE.Group();
  const caseX = -3.55;
  const caseZ = -38.0;
  const caseFloor = getTerrainHeight(caseX, caseZ);
  const caseBase = new THREE.Vector3(caseX, Math.max(caseFloor + 4.4, 0.85), caseZ);
  caseGroup.position.copy(caseBase);
  scene.add(caseGroup);

  const vitrineGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xf6f9fc,
    metalness: 0.02,
    roughness: 0.04,
    transmission: 0.92,
    thickness: 1.9,
    ior: 1.46,
    clearcoat: 1.0,
    clearcoatRoughness: 0.02,
    iridescence: 0.38,
    iridescenceIOR: 1.28,
    attenuationColor: new THREE.Color(0xe3ebf2),
    attenuationDistance: 4.2,
    envMapIntensity: 1.75,
  });

  const caseCube = new THREE.Mesh(buildRoundedGlassCube(2.85, 28, 6.5), vitrineGlassMat);
  caseGroup.add(caseCube);

  const caseCore = new THREE.Mesh(new THREE.TorusKnotGeometry(0.76, 0.23, 180, 40, 2, 3), liquidChromeMat);
  caseGroup.add(caseCore);

  // --- E. STATION 03: Organic Glass & Liquid-Chrome Interactive Demo Sculpture ---
  const worksGroup = new THREE.Group();
  const worksX = 0.0;
  const worksZ = -78.0;
  const worksFloor = getTerrainHeight(worksX, worksZ);
  const worksBase = new THREE.Vector3(worksX, Math.max(worksFloor + 5.2, 2.0), worksZ);
  worksGroup.position.copy(worksBase);
  scene.add(worksGroup);

  const worksGlassMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(DEMOS[0].glassColor),
    metalness: 0.06,
    roughness: 0.05,
    transmission: 0.88,
    thickness: 2.3,
    ior: 1.5,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    iridescence: 0.55,
    iridescenceIOR: 1.32,
    attenuationColor: new THREE.Color(DEMOS[0].attenColor),
    attenuationDistance: 2.6,
    envMapIntensity: 1.85,
  });

  const worksOuter = new THREE.Mesh(new THREE.TorusKnotGeometry(1.42, 0.42, 220, 48, 2, 3), worksGlassMat);
  worksGroup.add(worksOuter);

  const worksInner = new THREE.Mesh(new THREE.TorusKnotGeometry(1.42, 0.14, 180, 36, 2, 3), liquidChromeMat);
  worksGroup.add(worksInner);

  const worksAccentLight = new THREE.PointLight(DEMOS[0].lightColor, 8.0, 14);
  worksAccentLight.position.set(2.2, 2.4, 3.2);
  worksGroup.add(worksAccentLight);

  const targetGlassCol = new THREE.Color(DEMOS[0].glassColor);
  const targetAttenCol = new THREE.Color(DEMOS[0].attenColor);
  const targetLightCol = new THREE.Color(DEMOS[0].lightColor);
  let artifactSpinBoost = 0;

  onArtifactChange = (demo) => {
    targetGlassCol.setHex(demo.glassColor);
    targetAttenCol.setHex(demo.attenColor);
    targetLightCol.setHex(demo.lightColor);
    artifactSpinBoost = 0.12;
  };

  // --- F. STATION 04: Minimalist Floating Frosted Glass Monoliths ---
  const approachGroup = new THREE.Group();
  scene.add(approachGroup);
  const ridgeMonoliths = [];
  const pillGeo = new THREE.CapsuleGeometry(0.45, 1.8, 24, 48);
  const ridgeSpecs = [
    { x: -6.4, z: -108, s: 1.0, chrome: false },
    { x: 6.6, z: -112, s: 1.15, chrome: true },
    { x: -5.0, z: -118, s: 0.78, chrome: true },
    { x: 5.2, z: -120, s: 0.85, chrome: false },
  ];
  ridgeSpecs.forEach((sp, idx) => {
    const m = new THREE.Mesh(pillGeo, sp.chrome ? brushedTitaniumMat : heroGlassMat);
    const fl = getTerrainHeight(sp.x, sp.z);
    const baseY = Math.max(fl + 3.8, 0.8);
    m.scale.setScalar(sp.s);
    m.position.set(sp.x, baseY, sp.z);
    m.rotation.z = (idx % 2 === 0 ? 1 : -1) * 0.22;
    approachGroup.add(m);
    ridgeMonoliths.push({ mesh: m, baseY, phase: idx * 1.4 });
  });

  // --- G. STATION 05: Monolithic Frosted-Glass & Titanium Architectural Portal ---
  const portalGroup = new THREE.Group();
  const portalX = 0.0;
  const portalZ = -152.0;
  const portalFloor = getTerrainHeight(portalX, portalZ);
  const portalBase = new THREE.Vector3(portalX, Math.max(portalFloor + 8.0, 5.15), portalZ);
  portalGroup.position.copy(portalBase);
  scene.add(portalGroup);

  const portalGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xeef3f8,
    metalness: 0.14,
    roughness: 0.14,
    transmission: 0.72,
    thickness: 1.6,
    ior: 1.46,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    iridescence: 0.35,
    attenuationColor: new THREE.Color(0xd5dee8),
    attenuationDistance: 4.0,
    envMapIntensity: 1.85,
  });

  const portalBody = new THREE.Mesh(buildMonolithicPortalRing(3.55, 4.38, 0.62, 128), portalGlassMat);
  portalGroup.add(portalBody);

  // Polished light-titanium inner structural inlay (cleanly seated inside inner edge)
  const portalTitanium = new THREE.Mesh(new THREE.TorusGeometry(3.48, 0.065, 32, 128), brushedTitaniumMat);
  portalGroup.add(portalTitanium);

  // Soft luminous pearl-white inner atmospheric rim
  const portalGlow = new THREE.Mesh(
    new THREE.TorusGeometry(3.38, 0.024, 24, 128),
    new THREE.MeshBasicMaterial({ color: 0xffffff })
  );
  portalGroup.add(portalGlow);

  // --- H. Subtle Drifting Arctic Snow Motes (Soft Circular Sprites) ---
  function createSnowTexture() {
    const c = document.createElement("canvas");
    c.width = 64;
    c.height = 64;
    const g = c.getContext("2d");
    const grad = g.createRadialGradient(32, 32, 2, 32, 32, 30);
    grad.addColorStop(0, "rgba(255,255,255,0.95)");
    grad.addColorStop(0.45, "rgba(242,246,250,0.55)");
    grad.addColorStop(1, "rgba(242,246,250,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, 64, 64);
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }
  const snowTex = createSnowTexture();

  function buildSnowLayer(count, spreadX, spreadY, minZ, maxZ, size, opacity) {
    const geo = new THREE.BufferGeometry();
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * spreadX;
      arr[i * 3 + 1] = Math.random() * spreadY - 2.0;
      arr[i * 3 + 2] = maxZ - Math.random() * (maxZ - minZ);
    }
    geo.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    const mat = new THREE.PointsMaterial({
      color: 0xffffff,
      map: snowTex,
      size,
      transparent: true,
      opacity,
      alphaTest: 0.02,
      depthWrite: false,
      sizeAttenuation: true,
    });
    const pts = new THREE.Points(geo, mat);
    scene.add(pts);
    return pts;
  }

  function createCrystalFlakeTexture() {
    const c = document.createElement("canvas");
    c.width = 128;
    c.height = 128;
    const g = c.getContext("2d");
    g.translate(64, 64);
    // Soft crystalline core glow
    const core = g.createRadialGradient(0, 0, 1, 0, 0, 24);
    core.addColorStop(0, "rgba(255,255,255,1)");
    core.addColorStop(0.5, "rgba(244,248,252,0.55)");
    core.addColorStop(1, "rgba(244,248,252,0)");
    g.fillStyle = core;
    g.beginPath();
    g.arc(0, 0, 24, 0, Math.PI * 2);
    g.fill();
    // Crisp 6-pointed ice crystal arms with tiny side facets
    g.strokeStyle = "rgba(255,255,255,0.96)";
    g.lineCap = "round";
    for (let i = 0; i < 6; i++) {
      g.save();
      g.rotate((i * Math.PI) / 3);
      g.lineWidth = 2.6;
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(0, -48);
      g.stroke();
      g.lineWidth = 1.9;
      for (const d of [22, 35]) {
        g.beginPath();
        g.moveTo(0, -d);
        g.lineTo(-10, -d - 9);
        g.moveTo(0, -d);
        g.lineTo(10, -d - 9);
        g.stroke();
      }
      g.restore();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }
  const crystalTex = createCrystalFlakeTexture();

  function buildCrystalLayer(count, spreadX, spreadY, minZ, maxZ, size, opacity) {
    const geo = new THREE.BufferGeometry();
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * spreadX;
      arr[i * 3 + 1] = Math.random() * spreadY - 2.0;
      arr[i * 3 + 2] = maxZ - Math.random() * (maxZ - minZ);
    }
    geo.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    const mat = new THREE.PointsMaterial({
      color: 0xffffff,
      map: crystalTex,
      size,
      transparent: true,
      opacity,
      alphaTest: 0.03,
      depthWrite: false,
      sizeAttenuation: true,
    });
    const pts = new THREE.Points(geo, mat);
    scene.add(pts);
    return pts;
  }

  const mistSnow = buildSnowLayer(820, 68, 22, -175, 22, 0.12, 0.42);
  const nearSnow = buildCrystalLayer(260, 34, 14, -170, 20, 0.34, 0.82);

  /* ------------------------------------------------------------------------
     9. Smooth Camera Flight Path Through All 5 Stations
     ------------------------------------------------------------------------ */
  const WAYPOINTS = [
    { pos: new THREE.Vector3(-0.6, 2.35, 12.2), look: new THREE.Vector3(1.5, 1.25, 0.0), alt: 1420 },
    { pos: new THREE.Vector3(0.9, 1.85, -26.5), look: new THREE.Vector3(-2.35, 0.85, -38.0), alt: 1260 },
    { pos: new THREE.Vector3(-0.2, 2.85, -66.5), look: new THREE.Vector3(0.0, 1.9, -78.0), alt: 1340 },
    { pos: new THREE.Vector3(0.0, 3.6, -101.0), look: new THREE.Vector3(0.0, 1.7, -118.0), alt: 1510 },
    { pos: new THREE.Vector3(0.0, 3.6, -136.5), look: new THREE.Vector3(0.0, 3.9, -152.0), alt: 1680 },
  ];

  const hudSec = document.getElementById("hudSec");
  const hudAlt = document.getElementById("hudAlt");
  const hudZ = document.getElementById("hudZ");
  const hudProgress = document.getElementById("hudProgress");
  const hudDots = document.querySelectorAll(".hud__dot");

  let targetScroll = 0;
  let smoothScroll = 0;
  let scrollVel = 0;
  let mouseX = 0;
  let mouseY = 0;
  let dragActive = false;
  let lastPointerX = 0;
  let lastPointerY = 0;
  let heroRotY = 0;
  let heroRotX = 0;
  let heroVelY = 0;
  let heroVelX = 0;

  function computeScrollFraction() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    return THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1);
  }

  targetScroll = computeScrollFraction();
  smoothScroll = targetScroll;

  window.addEventListener("scroll", () => { targetScroll = computeScrollFraction(); }, { passive: true });

  window.addEventListener(
    "pointermove",
    (e) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
      if (dragActive) {
        const dx = e.clientX - lastPointerX;
        const dy = e.clientY - lastPointerY;
        heroVelY += dx * 0.0045;
        heroVelX += dy * 0.003;
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;
      }
    },
    { passive: true }
  );

  canvas.addEventListener("pointerdown", (e) => {
    dragActive = true;
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;
    const hint = document.getElementById("dragHint");
    if (hint) hint.style.opacity = "0.4";
  });

  window.addEventListener("pointerup", () => { dragActive = false; });

  window.addEventListener("resize", () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  });

  const camPos = new THREE.Vector3();
  const camLook = new THREE.Vector3();
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;

    const prevScroll = smoothScroll;
    smoothScroll += (targetScroll - smoothScroll) * (prefersReducedMotion ? 1 : Math.min(1, dt * 9.5));
    scrollVel = Math.abs(smoothScroll - prevScroll) / Math.max(dt, 0.001);

    if (audioOn && windFilter && windGain && audioCtx) {
      const now = audioCtx.currentTime;
      const boost = Math.min(scrollVel * 450, 520);
      windFilter.frequency.setTargetAtTime(340 + boost, now, 0.12);
      windGain.gain.setTargetAtTime(0.16 + Math.min(scrollVel * 0.25, 0.22), now, 0.12);
    }

    const segFloat = smoothScroll * (WAYPOINTS.length - 1);
    const segIdx = Math.min(Math.floor(segFloat), WAYPOINTS.length - 2);
    const localT = segFloat - segIdx;
    const easeT = localT * localT * (3 - 2 * localT);

    const wpA = WAYPOINTS[segIdx];
    const wpB = WAYPOINTS[segIdx + 1];
    camPos.lerpVectors(wpA.pos, wpB.pos, easeT);
    camLook.lerpVectors(wpA.look, wpB.look, easeT);

    const px = prefersReducedMotion ? 0 : mouseX * 0.55;
    const py = prefersReducedMotion ? 0 : mouseY * 0.32;
    camera.position.set(camPos.x + px, camPos.y + py, camPos.z);
    camera.lookAt(camLook.x + px * 0.35, camLook.y + py * 0.25, camLook.z);

    skyMesh.position.copy(camera.position);

    const stationIdx = Math.min(WAYPOINTS.length - 1, Math.round(segFloat));
    if (hudSec) hudSec.textContent = "ST 0" + (stationIdx + 1) + " / 05";
    const altVal = Math.round(THREE.MathUtils.lerp(wpA.alt, wpB.alt, easeT));
    if (hudAlt) hudAlt.textContent = "ALT " + altVal + "M";
    if (hudZ) hudZ.textContent = "Z " + (camera.position.z >= 0 ? "+" : "") + camera.position.z.toFixed(1);
    if (hudProgress) hudProgress.style.height = Math.round(12 + smoothScroll * 88) + "%";
    hudDots.forEach((dot, i) => dot.classList.toggle("is-active", i === stationIdx));

    // Expressive Station Choreography: outgoing sculpture glides upward/sideways, incoming glides cleanly into focus
    function applyChoreography(group, basePos, stationIndex, sideDir) {
      if (prefersReducedMotion) {
        group.position.copy(basePos);
        group.scale.setScalar(1);
        return 0;
      }
      const d = THREE.MathUtils.clamp(segFloat - stationIndex, -1.25, 1.25);
      // Smooth signed curve: 0 at station center, ramps gracefully away
      const eased = Math.sign(d) * Math.pow(Math.abs(d), 1.35);
      const liftY = eased * 4.6;
      const driftX = eased * sideDir * 2.2;
      const depthZ = -Math.abs(eased) * 2.6;
      group.position.set(basePos.x + driftX, basePos.y + liftY, basePos.z + depthZ);
      const sc = THREE.MathUtils.clamp(1.0 - Math.abs(eased) * 0.18, 0.76, 1.0);
      group.scale.setScalar(sc);
      return eased;
    }

    const dHero = applyChoreography(heroGroup, heroBase, 0, 1);
    const dCase = applyChoreography(caseGroup, caseBase, 1, -1);
    const dWorks = applyChoreography(worksGroup, worksBase, 2, 1);
    const dPortal = applyChoreography(portalGroup, portalBase, 4, -0.5);

    // Station 01 Twisted Monolith
    heroRotY += heroVelY + (prefersReducedMotion ? 0 : dt * 0.2);
    heroRotX = THREE.MathUtils.clamp(heroRotX + heroVelX, -0.45, 0.45);
    heroVelY *= 0.92;
    heroVelX *= 0.92;
    heroGroup.rotation.y = heroRotY + mouseX * 0.14 + dHero * 0.55;
    heroGroup.rotation.x = heroRotX + mouseY * 0.08;
    heroInner.rotation.y = -t * 0.35;

    heroDroplets.forEach((d) => {
      const a = d.angle + t * d.speed;
      d.mesh.position.x = Math.cos(a) * d.rad;
      d.mesh.position.z = Math.sin(a) * d.rad;
      d.mesh.position.y = d.y + Math.sin(t * 1.1 + d.angle) * 0.18;
      d.mesh.rotation.y = t * 0.4;
    });

    // Station 02 Rounded Glass Vitrine
    caseCube.rotation.y = t * 0.18 + dCase * 0.65;
    caseCube.rotation.x = Math.sin(t * 0.35) * 0.15;
    caseCore.rotation.y = -t * 0.42;
    caseCore.rotation.x = t * 0.24;

    // Station 03 Organic Glass & Chrome Demo Sculpture
    worksGlassMat.color.lerp(targetGlassCol, Math.min(1, dt * 4.5));
    worksGlassMat.attenuationColor.lerp(targetAttenCol, Math.min(1, dt * 4.5));
    worksAccentLight.color.lerp(targetLightCol, Math.min(1, dt * 4.5));
    artifactSpinBoost *= 0.92;
    worksOuter.rotation.y += dt * 0.26 + artifactSpinBoost;
    worksOuter.rotation.x = Math.sin(t * 0.4) * 0.18 + dWorks * 0.35;
    worksInner.rotation.copy(worksOuter.rotation);

    // Station 04 Floating Monoliths
    ridgeMonoliths.forEach((r) => {
      r.mesh.position.y = r.baseY + Math.sin(t * 0.7 + r.phase) * 0.24;
      r.mesh.rotation.y = t * 0.18 + r.phase;
    });

    // Station 05 Monolithic Portal
    portalGroup.rotation.y = Math.sin(t * 0.25) * 0.08 + dPortal * 0.25;
    portalBody.rotation.z = t * 0.06;

    if (!prefersReducedMotion) {
      mistSnow.position.x = Math.sin(t * 0.15) * 1.4 - mouseX * 0.6;
      mistSnow.position.y = -((t * 0.28) % 3.0);
      nearSnow.position.x = Math.cos(t * 0.22) * 1.0 - mouseX * 1.2;
      nearSnow.position.y = -((t * 0.55) % 4.0);
    }

    renderer.render(scene, camera);
  }

  animate();
}
