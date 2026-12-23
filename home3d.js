import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js";

/* ==========================================================================
   LEV // IRKUTSK — Glacial 3D Architectural Cluster + Tactile Physics + Mill
   ========================================================================== */

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
   2. Scroll Reveal (Editorial Architectural Rhythm)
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
    { threshold: 0.14 }
  );
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("is-in"));
}

/* --------------------------------------------------------------------------
   3. Optional Procedural WebAudio Ambient ("Addiction" nocturnal drone)
   -------------------------------------------------------------------------- */
const soundBtn = document.getElementById("soundToggle");
const soundLabel = document.getElementById("soundLabel");
let audioCtx = null;
let masterGain = null;
let audioOn = false;
let chimeCooldown = 0;

function initAudio() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  const ctx = new AC();
  const master = ctx.createGain();
  master.gain.value = 0.0001;
  master.connect(ctx.destination);

  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 420;
  filter.Q.value = 2.4;
  filter.connect(master);

  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  lfo.frequency.value = 0.11;
  lfoGain.gain.value = 180;
  lfo.connect(lfoGain);
  lfoGain.connect(filter.frequency);
  lfo.start();

  const freqs = [73.42, 110.0, 174.61, 329.63];
  freqs.forEach((f, idx) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = idx === 0 ? "sine" : idx === 1 ? "triangle" : "sine";
    osc.frequency.value = f;
    osc.detune.value = (idx - 1.5) * 4.5;
    g.gain.value = idx === 0 ? 0.22 : idx === 1 ? 0.11 : 0.045;
    osc.connect(g);
    g.connect(filter);
    osc.start();
  });

  audioCtx = ctx;
  masterGain = master;
  return ctx;
}

function playCrystalChime(intensity = 0.5) {
  if (!audioOn || !audioCtx || !masterGain) return;
  const now = audioCtx.currentTime;
  if (now < chimeCooldown) return;
  chimeCooldown = now + 0.18;

  const notes = [587.33, 659.25, 880.0, 1046.5, 1318.5];
  const freq = notes[Math.floor(Math.random() * notes.length)];
  const osc = audioCtx.createOscillator();
  const g = audioCtx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, now);
  g.gain.setValueAtTime(0.0001, now);
  g.gain.exponentialRampToValueAtTime(0.035 * Math.min(1, intensity), now + 0.03);
  g.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);
  osc.connect(g);
  g.connect(masterGain);
  osc.start(now);
  osc.stop(now + 1.2);
}

if (soundBtn) {
  soundBtn.addEventListener("click", () => {
    if (!audioCtx) initAudio();
    if (!audioCtx) return;
    if (audioCtx.state === "suspended") audioCtx.resume();
    audioOn = !audioOn;
    const now = audioCtx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setTargetAtTime(audioOn ? 0.28 : 0.0001, now, 0.35);
    soundBtn.setAttribute("aria-pressed", String(audioOn));
    if (soundLabel) soundLabel.textContent = audioOn ? "ЗВУК: ВКЛ" : "ЗВУК: ВЫКЛ";
    if (audioOn) playCrystalChime(0.7);
  });
}

/* --------------------------------------------------------------------------
   4. HUD Telemetry (Section + Scroll Progress + Camera Z)
   -------------------------------------------------------------------------- */
const hudSec = document.getElementById("hudSec");
const hudZ = document.getElementById("hudZ");
const hudProgress = document.getElementById("hudProgress");
const sections = Array.from(document.querySelectorAll("section[data-sec]"));

let scrollProgress = 0;
let activeSectionCode = "01";

function updateScrollMetrics() {
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  scrollProgress = Math.max(0, Math.min(1, window.scrollY / maxScroll));
  if (hudProgress) {
    hudProgress.style.transform = "scaleY(" + (0.04 + scrollProgress * 0.96).toFixed(4) + ")";
  }

  const probe = window.innerHeight * 0.42;
  let current = "01";
  for (const s of sections) {
    const r = s.getBoundingClientRect();
    if (r.top <= probe) current = s.getAttribute("data-sec") || current;
  }
  if (current !== activeSectionCode) {
    activeSectionCode = current;
    if (hudSec) hudSec.textContent = "SEC " + current + " / 05";
    playCrystalChime(0.45);
  }
}

window.addEventListener("scroll", updateScrollMetrics, { passive: true });
window.addEventListener("resize", updateScrollMetrics, { passive: true });
updateScrollMetrics();

/* --------------------------------------------------------------------------
   5. Glacial 3D Mill Carousel (All projects open in a new tab)
   -------------------------------------------------------------------------- */
(function initMill() {
  const mill = document.getElementById("mill");
  const ring = document.getElementById("ring");
  if (!mill || !ring) return;

  const cards = Array.from(ring.querySelectorAll(".card"));
  const n = cards.length;
  const cnt = document.getElementById("millCnt");
  const sub = document.getElementById("millSub");
  const title = document.getElementById("millTitle");
  const desc = document.getElementById("millDesc");
  const go = document.getElementById("millGo");
  const prevBtn = document.getElementById("millPrev");
  const nextBtn = document.getElementById("millNext");
  const toTop = document.getElementById("toTop");

  let active = 0;

  function renderMill() {
    const isMob = window.innerWidth < 720;
    const xSpread = isMob ? 175 : 310;
    const zDrop = isMob ? 140 : 190;

    cards.forEach((card, i) => {
      let d = i - active;
      if (d > n / 2) d -= n;
      if (d < -n / 2) d += n;

      const abs = Math.abs(d);
      const tx = d * xSpread;
      const tz = -abs * zDrop;
      const ry = d * -24;
      const sc = Math.max(0.72, 1 - abs * 0.14);
      const op = abs > 2 ? 0 : 1 - abs * 0.34;

      card.style.transform =
        "translate3d(" + tx + "px, 0px, " + tz + "px) rotateY(" + ry + "deg) scale(" + sc + ")";
      card.style.opacity = String(op);
      card.style.zIndex = String(10 - abs);
      card.classList.toggle("is-active", d === 0);
    });

    const cur = cards[active];
    if (cnt) cnt.textContent = "0" + (active + 1) + " / 0" + n;
    if (sub) sub.textContent = cur.querySelector("small")?.textContent || "";
    if (title) title.textContent = cur.querySelector("h3")?.textContent || "";
    if (desc) desc.textContent = cur.querySelector("p")?.textContent || "";
    if (go) {
      go.href = cur.getAttribute("href") || "#";
      go.setAttribute("target", "_blank");
      go.setAttribute("rel", "noopener noreferrer");
      const em = cur.querySelector("em")?.textContent || "Открыть";
      go.textContent = em.replace(" ↗", "");
    }
  }

  function step(dir) {
    active = (active + dir + n) % n;
    renderMill();
    playCrystalChime(0.55);
  }

  cards.forEach((card, i) => {
    card.addEventListener("click", (e) => {
      if (i !== active) {
        e.preventDefault();
        active = i;
        renderMill();
        playCrystalChime(0.5);
      }
    });
  });

  if (prevBtn) prevBtn.addEventListener("click", () => step(-1));
  if (nextBtn) nextBtn.addEventListener("click", () => step(1));
  if (toTop) {
    toTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }

  mill.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    }
  });

  let dragX = 0;
  let dragging = false;
  ring.addEventListener("pointerdown", (e) => {
    dragging = true;
    dragX = e.clientX;
  });
  window.addEventListener("pointerup", (e) => {
    if (!dragging) return;
    dragging = false;
    const dx = e.clientX - dragX;
    if (Math.abs(dx) > 42) step(dx < 0 ? 1 : -1);
  });

  let wheelLock = 0;
  mill.addEventListener(
    "wheel",
    (e) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 18) {
        e.preventDefault();
        const now = performance.now();
        if (now - wheelLock > 320) {
          wheelLock = now;
          step(e.deltaX > 0 ? 1 : -1);
        }
      }
    },
    { passive: false }
  );

  window.addEventListener("resize", renderMill, { passive: true });
  renderMill();
})();

/* --------------------------------------------------------------------------
   6. Procedural Architectural Crystal Prism Builder
   -------------------------------------------------------------------------- */
function createCrystalPrism(opts) {
  const {
    sides = 6,
    rBot = 0.42,
    rMid = 0.62,
    rTop = 0.36,
    height = 2.6,
    tipTop = 0.92,
    tipBot = 0.72,
    twist = 0.14,
    asym = 0.12,
    seed = 1,
  } = opts;

  const verts = [];
  const pushTri = (a, b, c) => {
    verts.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
  };

  const ring = (y, r, angOff, seedMul) => {
    const pts = [];
    for (let i = 0; i < sides; i++) {
      const a = (i / sides) * Math.PI * 2 + angOff;
      const jitter = 1 + Math.sin(i * 2.3 + seed * seedMul) * asym;
      const yJit = Math.cos(i * 1.9 + seed * 3.1) * asym * 0.35;
      pts.push(new THREE.Vector3(Math.cos(a) * r * jitter, y + yJit, Math.sin(a) * r * jitter));
    }
    return pts;
  };

  const half = height * 0.5;
  const botApex = new THREE.Vector3(Math.sin(seed) * 0.06, -half - tipBot, Math.cos(seed) * 0.06);
  const topApex = new THREE.Vector3(Math.cos(seed * 1.7) * 0.09, half + tipTop, Math.sin(seed * 1.7) * 0.09);

  const r0 = ring(-half * 0.72, rBot, 0, 1.3);
  const r1 = ring(half * 0.18, rMid, twist * 0.55, 2.1);
  const r2 = ring(half * 0.88, rTop, twist, 3.7);

  for (let i = 0; i < sides; i++) {
    const ni = (i + 1) % sides;
    // Bottom termination
    pushTri(botApex, r0[ni], r0[i]);
    // Lower shaft
    pushTri(r0[i], r0[ni], r1[ni]);
    pushTri(r0[i], r1[ni], r1[i]);
    // Upper faceted shoulder
    pushTri(r1[i], r1[ni], r2[ni]);
    pushTri(r1[i], r2[ni], r2[i]);
    // Top chiseled crown
    pushTri(r2[i], r2[ni], topApex);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
  geo.computeVertexNormals();

  // Add barycentric attribute for crisp glowing facet edges
  const count = verts.length / 3;
  const bary = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 3) {
    bary[i * 3 + 0] = 1;
    bary[i * 3 + 1] = 0;
    bary[i * 3 + 2] = 0;
    bary[(i + 1) * 3 + 0] = 0;
    bary[(i + 1) * 3 + 1] = 1;
    bary[(i + 1) * 3 + 2] = 0;
    bary[(i + 2) * 3 + 0] = 0;
    bary[(i + 2) * 3 + 1] = 0;
    bary[(i + 2) * 3 + 2] = 1;
  }
  geo.setAttribute("aBary", new THREE.BufferAttribute(bary, 3));
  return geo;
}

/* --------------------------------------------------------------------------
   7. Three.js Glacial 3D World + Multi-Crystal Sculptural Art Object
   -------------------------------------------------------------------------- */
(function initIceWorld() {
  const canvas = document.getElementById("iceCanvas");
  if (!canvas) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
  } catch (err) {
    document.documentElement.classList.add("webgl-fallback");
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.22;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x05080f, 0.042);

  const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 95);
  camera.position.set(0.85, 0.25, 7.8);

  const ambientLight = new THREE.AmbientLight(0x88b8e8, 0.55);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xdff0ff, 2.3);
  keyLight.position.set(5, 6, 6);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x52a6ff, 1.9);
  rimLight.position.set(-6, -3, -4);
  scene.add(rimLight);

  // Main Tactile Sculpture Root
  const monolithGroup = new THREE.Group();
  scene.add(monolithGroup);

  const clusterGroup = new THREE.Group();
  monolithGroup.add(clusterGroup);

  const crystalUniforms = {
    uTime: { value: 0 },
    uEnergy: { value: 0 },
    uLightDir: { value: new THREE.Vector3(0.55, 0.65, 0.78).normalize() },
    uDeepColor: { value: new THREE.Color(0x071326) },
    uMidColor: { value: new THREE.Color(0x2867ad) },
    uRimColor: { value: new THREE.Color(0xd8eeff) },
  };

  const crystalMat = new THREE.ShaderMaterial({
    uniforms: crystalUniforms,
    transparent: true,
    depthWrite: true,
    side: THREE.FrontSide,
    vertexShader: "attribute vec3 aBary;\nuniform float uTime;\nuniform float uEnergy;\nvarying vec3 vNormalW;\nvarying vec3 vWorldPos;\nvarying vec3 vLocalPos;\nvarying vec3 vViewDir;\nvarying vec3 vBary;\n\nvoid main() {\n  vec3 pos = position;\n  float breath = sin(uTime * 1.15 + pos.y * 0.9) * 0.018 * (1.0 + uEnergy * 0.8);\n  pos += normalize(normal) * breath;\n  vec4 worldPos = modelMatrix * vec4(pos, 1.0);\n  vWorldPos = worldPos.xyz;\n  vLocalPos = pos;\n  vNormalW = normalize(mat3(modelMatrix) * normal);\n  vViewDir = normalize(cameraPosition - worldPos.xyz);\n  vBary = aBary;\n  gl_Position = projectionMatrix * viewMatrix * worldPos;\n}",
    fragmentShader: "uniform float uTime;\nuniform float uEnergy;\nuniform vec3 uLightDir;\nuniform vec3 uDeepColor;\nuniform vec3 uMidColor;\nuniform vec3 uRimColor;\nvarying vec3 vNormalW;\nvarying vec3 vWorldPos;\nvarying vec3 vLocalPos;\nvarying vec3 vViewDir;\nvarying vec3 vBary;\n\nfloat hash31(vec3 p) {\n  p = fract(p * 0.1031);\n  p += dot(p, p.yzx + 33.33);\n  return fract((p.x + p.y) * p.z);\n}\n\nfloat noise3(vec3 p) {\n  vec3 i = floor(p);\n  vec3 f = fract(p);\n  f = f * f * (3.0 - 2.0 * f);\n  float n000 = hash31(i + vec3(0.0, 0.0, 0.0));\n  float n100 = hash31(i + vec3(1.0, 0.0, 0.0));\n  float n010 = hash31(i + vec3(0.0, 1.0, 0.0));\n  float n110 = hash31(i + vec3(1.0, 1.0, 0.0));\n  float n001 = hash31(i + vec3(0.0, 0.0, 1.0));\n  float n101 = hash31(i + vec3(1.0, 0.0, 1.0));\n  float n011 = hash31(i + vec3(0.0, 1.0, 1.0));\n  float n111 = hash31(i + vec3(1.0, 1.0, 1.0));\n  float nx00 = mix(n000, n100, f.x);\n  float nx10 = mix(n010, n110, f.x);\n  float nx01 = mix(n001, n101, f.x);\n  float nx11 = mix(n011, n111, f.x);\n  float nxy0 = mix(nx00, nx10, f.y);\n  float nxy1 = mix(nx01, nx11, f.y);\n  return mix(nxy0, nxy1, f.z);\n}\n\nfloat fbm(vec3 p) {\n  float v = 0.0;\n  float a = 0.52;\n  for (int i = 0; i < 4; i++) {\n    v += a * noise3(p);\n    p = p * 2.08 + vec3(13.1, 7.7, 5.3);\n    a *= 0.48;\n  }\n  return v;\n}\n\nvoid main() {\n  vec3 flatN = normalize(cross(dFdx(vWorldPos), dFdy(vWorldPos)));\n  vec3 N = normalize(mix(normalize(vNormalW), flatN, 0.90));\n  vec3 V = normalize(vViewDir);\n  vec3 L = normalize(uLightDir);\n  vec3 L2 = normalize(vec3(-0.78, -0.35, 0.52));\n  vec3 L3 = normalize(vec3(0.15, 0.92, -0.36));\n\n  // Procedural internal ice veins & frost fractures (parallax-shifted along view ray)\n  vec3 refrP = vLocalPos * 2.15 - V * 0.42;\n  float n1 = fbm(refrP + vec3(0.0, uTime * 0.04, 0.0));\n  float n2 = fbm(refrP * 2.4 - vec3(uTime * 0.03, 0.0, 0.0));\n  float vein = smoothstep(0.46, 0.51, abs(n1 - 0.5) * 2.0);\n  float cracks = pow(1.0 - clamp(abs(n2 - 0.5) * 3.8, 0.0, 1.0), 3.0);\n\n  float ndotv = clamp(dot(N, V), 0.0, 1.0);\n  float fresnel = pow(1.0 - ndotv, 2.45);\n  float fresnelSharp = pow(1.0 - ndotv, 4.6);\n\n  // Multi-light speculars for razor-sharp cut crystal\n  float diff1 = max(dot(N, L), 0.0);\n  float diff2 = max(dot(N, L2), 0.0);\n  float diff3 = max(dot(N, L3), 0.0);\n  float spec1 = pow(max(dot(N, normalize(L + V)), 0.0), 110.0);\n  float spec2 = pow(max(dot(N, normalize(L2 + V)), 0.0), 54.0);\n  float spec3 = pow(max(dot(N, normalize(L3 + V)), 0.0), 80.0);\n\n  // Cold chromatic dispersion at grazing angles (arctic cyan -> silver white -> deep indigo)\n  vec3 dispCold = mix(vec3(0.42, 0.88, 1.0), vec3(0.32, 0.48, 0.96), clamp(N.y * 0.5 + 0.5, 0.0, 1.0));\n\n  // Core subsurface luminance strongest near the center of the cluster\n  float coreDist = length(vWorldPos);\n  float innerGlow = exp(-coreDist * 0.85) * (0.55 + 0.18 * sin(uTime * 1.25) + uEnergy * 0.35);\n\n  vec3 col = mix(uDeepColor, uMidColor, diff1 * 0.62 + n1 * 0.35);\n  col += vec3(0.22, 0.56, 0.95) * diff2 * 0.40;\n  col += vec3(0.68, 0.88, 1.0) * diff3 * 0.28;\n  col += vec3(0.55, 0.86, 1.0) * cracks * 0.36;\n  col += vec3(0.20, 0.50, 0.88) * (1.0 - vein) * 0.16;\n  col += vec3(0.38, 0.76, 1.0) * innerGlow * 0.78;\n\n  // Layered Fresnel + chromatic edge\n  col = mix(col, uRimColor, fresnel * (0.68 + uEnergy * 0.18));\n  col += dispCold * fresnelSharp * 0.62;\n\n  // Micro-bevel crystal edge gleam via barycentric screen-space derivative\n  vec3 dB = fwidth(vBary);\n  vec3 a3 = smoothstep(vec3(0.0), dB * 1.45, vBary);\n  float edge = 1.0 - min(min(a3.x, a3.y), a3.z);\n  col += vec3(0.78, 0.93, 1.0) * edge * (0.28 + fresnel * 0.38);\n\n  // Crisp specular diamond flashes\n  col += vec3(0.97, 0.99, 1.0) * (spec1 * 1.45 + spec2 * 0.52 + spec3 * 0.62);\n\n  float alpha = clamp(0.76 + fresnel * 0.22 + edge * 0.08, 0.0, 0.97);\n  gl_FragColor = vec4(col, alpha);\n}",
  });

  // Sculptural Cluster Specs: central obelisk + 6 interlocking angled prisms
  const prismSpecs = [
    { sides: 6, rBot: 0.56, rMid: 0.84, rTop: 0.44, height: 2.85, tipTop: 1.08, tipBot: 0.86, twist: 0.16, asym: 0.10, seed: 1.1, pos: [0, 0.05, 0], rot: [0.06, 0.25, -0.08] },
    { sides: 6, rBot: 0.34, rMid: 0.50, rTop: 0.26, height: 2.15, tipTop: 0.82, tipBot: 0.58, twist: -0.18, asym: 0.13, seed: 2.4, pos: [0.72, -0.22, 0.34], rot: [0.24, 0.45, -0.46] },
    { sides: 5, rBot: 0.32, rMid: 0.46, rTop: 0.24, height: 2.00, tipTop: 0.78, tipBot: 0.52, twist: 0.20, asym: 0.14, seed: 3.7, pos: [-0.74, -0.16, -0.22], rot: [-0.22, -0.50, 0.52] },
    { sides: 6, rBot: 0.26, rMid: 0.38, rTop: 0.20, height: 1.62, tipTop: 0.66, tipBot: 0.44, twist: 0.12, asym: 0.12, seed: 4.9, pos: [-0.46, -0.34, 0.62], rot: [0.46, 0.20, 0.34] },
    { sides: 5, rBot: 0.28, rMid: 0.40, rTop: 0.22, height: 1.75, tipTop: 0.70, tipBot: 0.48, twist: -0.15, asym: 0.13, seed: 6.2, pos: [0.42, 0.18, -0.64], rot: [-0.42, 0.65, -0.28] },
    { sides: 5, rBot: 0.20, rMid: 0.30, rTop: 0.15, height: 1.24, tipTop: 0.50, tipBot: 0.34, twist: 0.22, asym: 0.15, seed: 7.5, pos: [0.92, -0.58, -0.18], rot: [0.18, -0.30, -0.82] },
    { sides: 6, rBot: 0.19, rMid: 0.28, rTop: 0.14, height: 1.18, tipTop: 0.48, tipBot: 0.32, twist: -0.20, asym: 0.14, seed: 8.8, pos: [-0.88, -0.52, 0.28], rot: [-0.30, 0.40, 0.84] },
  ];

  prismSpecs.forEach((sp) => {
    const geo = createCrystalPrism(sp);
    const mesh = new THREE.Mesh(geo, crystalMat);
    mesh.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
    mesh.rotation.set(sp.rot[0], sp.rot[1], sp.rot[2]);
    clusterGroup.add(mesh);
  });

  // Inner Luminous Core Crystal + Soft Volumetric Halo Sprite
  const innerCoreGeo = new THREE.OctahedronGeometry(0.62, 0);
  const innerCoreMat = new THREE.MeshStandardMaterial({
    color: 0xa6dcff,
    emissive: 0x3b96ff,
    emissiveIntensity: 1.85,
    roughness: 0.15,
    metalness: 0.2,
    flatShading: true,
  });
  const innerCore = new THREE.Mesh(innerCoreGeo, innerCoreMat);
  innerCore.scale.set(0.82, 1.75, 0.82);
  clusterGroup.add(innerCore);

  const glowCanvas = document.createElement("canvas");
  glowCanvas.width = 128;
  glowCanvas.height = 128;
  const gctx = glowCanvas.getContext("2d");
  if (gctx) {
    const gr = gctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, "rgba(180, 232, 255, 0.78)");
    gr.addColorStop(0.35, "rgba(90, 168, 255, 0.28)");
    gr.addColorStop(1, "rgba(5, 8, 15, 0)");
    gctx.fillStyle = gr;
    gctx.fillRect(0, 0, 128, 128);
  }
  const glowSprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: new THREE.CanvasTexture(glowCanvas),
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      opacity: 0.62,
    })
  );
  glowSprite.scale.set(4.6, 5.4, 1);
  clusterGroup.add(glowSprite);

  // Precision Engineering Telemetry Rings + Tick Nodes
  const techGroup = new THREE.Group();
  monolithGroup.add(techGroup);

  const ringMat1 = new THREE.MeshBasicMaterial({ color: 0x9ccdff, transparent: true, opacity: 0.28 });
  const eqRing1 = new THREE.Mesh(new THREE.TorusGeometry(2.75, 0.007, 8, 160), ringMat1);
  eqRing1.rotation.set(Math.PI * 0.44, 0.22, 0);
  techGroup.add(eqRing1);

  const ringMat2 = new THREE.MeshBasicMaterial({ color: 0x7bc2ff, transparent: true, opacity: 0.18 });
  const eqRing2 = new THREE.Mesh(new THREE.TorusGeometry(3.26, 0.005, 8, 160), ringMat2);
  eqRing2.rotation.set(Math.PI * 0.34, -0.44, 0.22);
  techGroup.add(eqRing2);

  // Procedural Tick Dots along Primary Orbit Ring
  const tickCount = 72;
  const tickPos = new Float32Array(tickCount * 3);
  for (let i = 0; i < tickCount; i++) {
    const a = (i / tickCount) * Math.PI * 2;
    const rad = i % 6 === 0 ? 2.84 : 2.75;
    tickPos[i * 3] = Math.cos(a) * rad;
    tickPos[i * 3 + 1] = Math.sin(a) * rad;
    tickPos[i * 3 + 2] = 0;
  }
  const tickGeo = new THREE.BufferGeometry();
  tickGeo.setAttribute("position", new THREE.BufferAttribute(tickPos, 3));
  const tickPoints = new THREE.Points(
    tickGeo,
    new THREE.PointsMaterial({ color: 0xcce8ff, size: 0.045, transparent: true, opacity: 0.65 })
  );
  eqRing1.add(tickPoints);

  // Refined Architectural Geodesic Halo
  const cageMesh = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.OctahedronGeometry(2.92, 1)),
    new THREE.LineBasicMaterial({ color: 0x9ccdff, transparent: true, opacity: 0.14 })
  );
  techGroup.add(cageMesh);

  // Swarm of Floating Sharp Crystal Splinters across Z-depth
  const shardGroup = new THREE.Group();
  scene.add(shardGroup);
  const shardMat = new THREE.MeshStandardMaterial({
    color: 0xaad7ff,
    emissive: 0x163864,
    emissiveIntensity: 0.72,
    roughness: 0.14,
    metalness: 0.38,
    flatShading: true,
    transparent: true,
    opacity: 0.82,
  });
  const splinterGeo = createCrystalPrism({
    sides: 5,
    rBot: 0.07,
    rMid: 0.10,
    rTop: 0.05,
    height: 0.36,
    tipTop: 0.18,
    tipBot: 0.14,
    twist: 0.1,
    asym: 0.15,
    seed: 9.1,
  });
  const shards = [];
  for (let i = 0; i < 36; i++) {
    const mesh = new THREE.Mesh(splinterGeo, shardMat);
    const angle = (i / 36) * Math.PI * 2 + (i % 3) * 0.35;
    const radius = 3.4 + (i % 6) * 1.1;
    const y = ((i * 1.67) % 8.4) - 4.2;
    const z = Math.sin(angle) * radius - (i % 4) * 2.1;
    mesh.position.set(Math.cos(angle) * radius, y, z);
    const sc = 0.55 + (i % 4) * 0.36;
    mesh.scale.set(sc, sc * 1.25, sc);
    mesh.rotation.set(i * 0.6, i * 1.1, i * 0.4);
    shardGroup.add(mesh);
    shards.push({
      mesh,
      baseY: y,
      speed: 0.24 + (i % 5) * 0.08,
      phase: i * 0.73,
    });
  }

  // Soft Circular Ice Dust Particles
  const dustCanvas = document.createElement("canvas");
  dustCanvas.width = 64;
  dustCanvas.height = 64;
  const dctx = dustCanvas.getContext("2d");
  if (dctx) {
    const grad = dctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, "rgba(240, 249, 255, 1)");
    grad.addColorStop(0.32, "rgba(156, 205, 255, 0.55)");
    grad.addColorStop(1, "rgba(156, 205, 255, 0)");
    dctx.fillStyle = grad;
    dctx.fillRect(0, 0, 64, 64);
  }
  const dustTex = new THREE.CanvasTexture(dustCanvas);

  const dustCount = 950;
  const dustPos = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    dustPos[i * 3] = (Math.random() - 0.5) * 34;
    dustPos[i * 3 + 1] = (Math.random() - 0.5) * 20;
    dustPos[i * 3 + 2] = (Math.random() - 0.5) * 30 - 4;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
  const dustMat = new THREE.PointsMaterial({
    size: 0.135,
    map: dustTex,
    transparent: true,
    opacity: 0.68,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const dustPoints = new THREE.Points(dustGeo, dustMat);
  scene.add(dustPoints);

  // Subtle Abyssal Architectural Horizon Grid
  const gridHelper = new THREE.GridHelper(52, 40, 0x2c5684, 0x102238);
  gridHelper.position.y = -4.9;
  if (Array.isArray(gridHelper.material)) {
    gridHelper.material.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.22;
    });
  } else {
    gridHelper.material.transparent = true;
    gridHelper.material.opacity = 0.22;
  }
  scene.add(gridHelper);

  // Tactile Cursor & Drag Physics
  let ptrX = 0;
  let ptrY = 0;
  let smoothPtrX = 0;
  let smoothPtrY = 0;
  let isDragging = false;
  let lastDragX = 0;
  let lastDragY = 0;
  let spinRotY = 0;
  let spinRotX = 0;
  let velY = 0;
  let velX = 0;
  let energy = 0;
  const dragHint = document.getElementById("dragHint");

  window.addEventListener(
    "pointermove",
    (e) => {
      ptrX = (e.clientX / window.innerWidth) * 2 - 1;
      ptrY = -((e.clientY / window.innerHeight) * 2 - 1);
      if (isDragging) {
        const dx = e.clientX - lastDragX;
        const dy = e.clientY - lastDragY;
        lastDragX = e.clientX;
        lastDragY = e.clientY;
        velY = dx * 0.009;
        velX = dy * 0.007;
        spinRotY += velY;
        spinRotX = Math.max(-1.1, Math.min(1.1, spinRotX + velX));
        energy = Math.min(1.0, energy + 0.14);
      }
    },
    { passive: true }
  );

  canvas.addEventListener("pointerdown", (e) => {
    isDragging = true;
    lastDragX = e.clientX;
    lastDragY = e.clientY;
    canvas.classList.add("is-dragging");
    if (dragHint) dragHint.classList.add("is-hidden");
    energy = Math.min(1.0, energy + 0.35);
    playCrystalChime(0.65);
  });

  window.addEventListener("pointerup", () => {
    isDragging = false;
    canvas.classList.remove("is-dragging");
  });

  function getCameraTarget(t, isMobile) {
    const stops = [
      { t: 0.0, cam: [isMobile ? 0.0 : 0.85, 0.25, isMobile ? 10.6 : 7.8], objX: isMobile ? 0.3 : 1.78, objY: isMobile ? -0.35 : 0.05 },
      { t: 0.26, cam: [isMobile ? 0.0 : -1.25, 0.45, 5.9], objX: isMobile ? 0.0 : -1.85, objY: -0.1 },
      { t: 0.54, cam: [0.55, -0.35, 5.1], objX: isMobile ? 0.0 : 1.45, objY: 0.15 },
      { t: 0.78, cam: [0.0, 0.65, 8.9], objX: 0.0, objY: -0.3 },
      { t: 1.0, cam: [0.0, -0.05, 6.4], objX: 0.0, objY: 0.1 },
    ];
    for (let i = 0; i < stops.length - 1; i++) {
      const a = stops[i];
      const b = stops[i + 1];
      if (t >= a.t && t <= b.t) {
        const k = (t - a.t) / (b.t - a.t);
        const s = k * k * (3 - 2 * k);
        return {
          cx: a.cam[0] + (b.cam[0] - a.cam[0]) * s,
          cy: a.cam[1] + (b.cam[1] - a.cam[1]) * s,
          cz: a.cam[2] + (b.cam[2] - a.cam[2]) * s,
          ox: a.objX + (b.objX - a.objX) * s,
          oy: a.objY + (b.objY - a.objY) * s,
        };
      }
    }
    const last = stops[stops.length - 1];
    return { cx: last.cam[0], cy: last.cam[1], cz: last.cam[2], ox: last.objX, oy: last.objY };
  }

  function onResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }
  window.addEventListener("resize", onResize, { passive: true });

  const clock = new THREE.Clock();
  let smoothScroll = scrollProgress;

  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.getElapsedTime();
    const isMob = window.innerWidth < 1080;

    smoothScroll += (scrollProgress - smoothScroll) * 0.07;
    smoothPtrX += (ptrX - smoothPtrX) * 0.06;
    smoothPtrY += (ptrY - smoothPtrY) * 0.06;

    if (!isDragging) {
      velY *= 0.94;
      velX *= 0.94;
      spinRotY += velY;
      spinRotX = (spinRotX + velX) * 0.985;
      energy *= 0.95;
    }

    const target = getCameraTarget(smoothScroll, isMob);
    camera.position.x += (target.cx + smoothPtrX * 0.45 - camera.position.x) * 0.07;
    camera.position.y += (target.cy + smoothPtrY * 0.3 - camera.position.y) * 0.07;
    camera.position.z += (target.cz - camera.position.z) * 0.07;
    camera.lookAt(monolithGroup.position.x * 0.35, monolithGroup.position.y * 0.35, 0);

    monolithGroup.position.x += (target.ox - monolithGroup.position.x) * 0.065;
    monolithGroup.position.y += (target.oy + Math.sin(elapsed * 0.85) * 0.14 - monolithGroup.position.y) * 0.065;

    if (hudZ) {
      const zVal = camera.position.z;
      hudZ.textContent = "Z " + (zVal >= 0 ? "+" : "") + zVal.toFixed(2).padStart(5, "0");
    }

    crystalUniforms.uTime.value = prefersReducedMotion ? 0 : elapsed;
    crystalUniforms.uEnergy.value = energy;
    crystalUniforms.uLightDir.value
      .set(0.48 + smoothPtrX * 0.88, 0.56 + smoothPtrY * 0.78, 0.86)
      .normalize();

    const baseSpin = prefersReducedMotion ? 0 : elapsed * 0.18;
    clusterGroup.rotation.y = baseSpin + spinRotY + smoothPtrX * 0.34;
    clusterGroup.rotation.x = spinRotX - smoothPtrY * 0.24;

    innerCore.rotation.y = -baseSpin * 1.6;
    glowSprite.material.opacity = 0.54 + 0.12 * Math.sin(elapsed * 1.25) + energy * 0.18;

    eqRing1.rotation.z = elapsed * 0.16;
    eqRing2.rotation.z = -elapsed * 0.11;
    cageMesh.rotation.y = -baseSpin * 0.45 + spinRotY * 0.5 + smoothPtrX * 0.15;
    cageMesh.rotation.x = spinRotX * 0.5 - smoothPtrY * 0.12;

    if (!prefersReducedMotion) {
      shardGroup.rotation.y = elapsed * 0.032 + smoothScroll * 1.15;
      shards.forEach((s) => {
        s.mesh.position.y = s.baseY + Math.sin(elapsed * s.speed + s.phase) * 0.34;
        s.mesh.rotation.x += dt * 0.22;
        s.mesh.rotation.y += dt * 0.18;
      });
      dustPoints.rotation.y = elapsed * 0.014;
      dustPoints.position.y = Math.sin(elapsed * 0.2) * 0.3;
    }

    renderer.render(scene, camera);
  }

  animate();
})();
