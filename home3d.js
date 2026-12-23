import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js";

/* ==========================================================================
   LEV // IRKUTSK — Glacial 3D World + Tactile Crystal + Mill + Audio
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
   5. Glacial 3D Mill Carousel (Upgraded Bottom Showcase)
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
      const isExt = cur.getAttribute("target") === "_blank";
      if (isExt) {
        go.setAttribute("target", "_blank");
        go.setAttribute("rel", "noopener");
      } else {
        go.removeAttribute("target");
        go.removeAttribute("rel");
      }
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
   6. Three.js Glacial 3D World + Tactile Crystal Monolith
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
  renderer.toneMappingExposure = 1.18;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x05080f, 0.044);

  const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 90);
  camera.position.set(0.9, 0.25, 7.6);

  const ambientLight = new THREE.AmbientLight(0x88b8e8, 0.55);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xd8ecff, 2.2);
  keyLight.position.set(5, 6, 6);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x5aa2f0, 1.9);
  rimLight.position.set(-6, -3, -4);
  scene.add(rimLight);

  const corePointLight = new THREE.PointLight(0x80c4ff, 4.5, 16, 1.6);
  corePointLight.position.set(0, 0, 0);
  scene.add(corePointLight);

  const monolithGroup = new THREE.Group();
  scene.add(monolithGroup);

  const crystalGeo = new THREE.IcosahedronGeometry(1.98, 2);
  const crystalUniforms = {
    uTime: { value: 0 },
    uEnergy: { value: 0 },
    uLightDir: { value: new THREE.Vector3(0.55, 0.65, 0.75).normalize() },
    uDeepColor: { value: new THREE.Color(0x091628) },
    uMidColor: { value: new THREE.Color(0x2d68a8) },
    uRimColor: { value: new THREE.Color(0xcce7ff) },
  };

  const crystalMat = new THREE.ShaderMaterial({
    uniforms: crystalUniforms,
    transparent: true,
    depthWrite: true,
    side: THREE.FrontSide,
    vertexShader: "uniform float uTime;\nuniform float uEnergy;\nvarying vec3 vNormalW;\nvarying vec3 vWorldPos;\nvarying vec3 vViewDir;\nvarying float vDisp;\n\nfloat crystalField(vec3 p, float t) {\n  float a = sin(p.x * 2.4 + t * 0.65) * cos(p.y * 2.2 - t * 0.45);\n  float b = sin(p.z * 3.1 + p.x * 1.6 - t * 0.55) * 0.55;\n  float c = abs(sin(p.y * 3.4 - p.z * 2.6 + t * 0.4)) * 0.38;\n  return (a + b + c) * 0.21;\n}\n\nvoid main() {\n  vec3 n = normalize(normal);\n  float breath = sin(uTime * 1.25) * 0.035;\n  float disp = crystalField(position, uTime) * (1.0 + uEnergy * 0.45) + breath;\n  vec3 displaced = position + n * disp;\n  vec4 worldPos = modelMatrix * vec4(displaced, 1.0);\n  vWorldPos = worldPos.xyz;\n  vNormalW = normalize(mat3(modelMatrix) * n);\n  vViewDir = normalize(cameraPosition - worldPos.xyz);\n  vDisp = disp;\n  gl_Position = projectionMatrix * viewMatrix * worldPos;\n}",
    fragmentShader: "uniform float uTime;\nuniform float uEnergy;\nuniform vec3 uLightDir;\nuniform vec3 uDeepColor;\nuniform vec3 uMidColor;\nuniform vec3 uRimColor;\nvarying vec3 vNormalW;\nvarying vec3 vWorldPos;\nvarying vec3 vViewDir;\nvarying float vDisp;\n\nvoid main() {\n  vec3 flatN = normalize(cross(dFdx(vWorldPos), dFdy(vWorldPos)));\n  vec3 smoothN = normalize(vNormalW);\n  vec3 N = normalize(mix(smoothN, flatN, 0.82));\n  vec3 V = normalize(vViewDir);\n  vec3 L = normalize(uLightDir);\n  vec3 L2 = normalize(vec3(-0.75, -0.4, 0.5));\n\n  float ndotv = clamp(dot(N, V), 0.0, 1.0);\n  float fresnel = pow(1.0 - ndotv, 2.35);\n\n  float diff = max(dot(N, L), 0.0);\n  float diff2 = max(dot(N, L2), 0.0);\n\n  vec3 H = normalize(L + V);\n  float spec = pow(max(dot(N, H), 0.0), 96.0);\n\n  vec3 H2 = normalize(L2 + V);\n  float spec2 = pow(max(dot(N, H2), 0.0), 42.0);\n\n  float facetEdge = clamp(length(flatN - smoothN) * 2.2, 0.0, 1.0);\n  float ridge = smoothstep(-0.05, 0.28, vDisp);\n\n  vec3 col = mix(uDeepColor, uMidColor, diff * 0.72 + ridge * 0.35);\n  col += vec3(0.24, 0.58, 0.96) * diff2 * 0.38;\n  col = mix(col, uRimColor, fresnel * (0.78 + uEnergy * 0.2));\n  col += vec3(0.76, 0.91, 1.0) * facetEdge * 0.22;\n  col += vec3(0.96, 0.99, 1.0) * (spec * 1.35 + spec2 * 0.45);\n\n  float glow = (0.5 + 0.5 * sin(uTime * 1.25)) * 0.1 + uEnergy * 0.14;\n  col += vec3(0.32, 0.66, 1.0) * (1.0 - ndotv) * glow;\n\n  float alpha = clamp(0.78 + fresnel * 0.22, 0.0, 0.97);\n  gl_FragColor = vec4(col, alpha);\n}",
  });

  const crystalMesh = new THREE.Mesh(crystalGeo, crystalMat);
  monolithGroup.add(crystalMesh);

  const innerCoreGeo = new THREE.OctahedronGeometry(1.12, 1);
  const innerCoreMat = new THREE.MeshStandardMaterial({
    color: 0x7bc2ff,
    emissive: 0x2c7be5,
    emissiveIntensity: 1.35,
    roughness: 0.18,
    metalness: 0.25,
    flatShading: true,
  });
  const innerCore = new THREE.Mesh(innerCoreGeo, innerCoreMat);
  monolithGroup.add(innerCore);

  const cageGeo = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(2.52, 1));
  const cageMat = new THREE.LineBasicMaterial({
    color: 0x9ccdff,
    transparent: true,
    opacity: 0.22,
  });
  const cageMesh = new THREE.LineSegments(cageGeo, cageMat);
  monolithGroup.add(cageMesh);

  const ringGeo = new THREE.TorusGeometry(3.15, 0.009, 8, 128);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0x9ccdff,
    transparent: true,
    opacity: 0.28,
  });
  const eqRing = new THREE.Mesh(ringGeo, ringMat);
  eqRing.rotation.x = Math.PI * 0.42;
  eqRing.rotation.y = 0.25;
  monolithGroup.add(eqRing);

  const shardGroup = new THREE.Group();
  scene.add(shardGroup);
  const shardMat = new THREE.MeshStandardMaterial({
    color: 0x8ec5ff,
    emissive: 0x102744,
    emissiveIntensity: 0.65,
    roughness: 0.16,
    metalness: 0.35,
    flatShading: true,
    transparent: true,
    opacity: 0.78,
  });
  const shardGeos = [
    new THREE.OctahedronGeometry(0.18, 0),
    new THREE.TetrahedronGeometry(0.22, 0),
    new THREE.IcosahedronGeometry(0.14, 0),
  ];
  const shards = [];
  for (let i = 0; i < 30; i++) {
    const mesh = new THREE.Mesh(shardGeos[i % shardGeos.length], shardMat);
    const angle = (i / 30) * Math.PI * 2 + (i % 3) * 0.4;
    const radius = 3.6 + (i % 5) * 1.15;
    const y = ((i * 1.73) % 8) - 4;
    const z = Math.sin(angle) * radius - (i % 4) * 2.2;
    mesh.position.set(Math.cos(angle) * radius, y, z);
    const sc = 0.55 + (i % 4) * 0.42;
    mesh.scale.set(sc, sc * 1.45, sc);
    mesh.rotation.set(i * 0.5, i * 0.9, i * 0.3);
    shardGroup.add(mesh);
    shards.push({
      mesh,
      baseY: y,
      speed: 0.25 + (i % 5) * 0.08,
      phase: i * 0.7,
    });
  }

  const dustCanvas = document.createElement("canvas");
  dustCanvas.width = 64;
  dustCanvas.height = 64;
  const dctx = dustCanvas.getContext("2d");
  if (dctx) {
    const grad = dctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, "rgba(235, 246, 255, 1)");
    grad.addColorStop(0.35, "rgba(156, 205, 255, 0.55)");
    grad.addColorStop(1, "rgba(156, 205, 255, 0)");
    dctx.fillStyle = grad;
    dctx.fillRect(0, 0, 64, 64);
  }
  const dustTex = new THREE.CanvasTexture(dustCanvas);

  const dustCount = 850;
  const dustPos = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    dustPos[i * 3] = (Math.random() - 0.5) * 32;
    dustPos[i * 3 + 1] = (Math.random() - 0.5) * 20;
    dustPos[i * 3 + 2] = (Math.random() - 0.5) * 28 - 4;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
  const dustMat = new THREE.PointsMaterial({
    size: 0.14,
    map: dustTex,
    transparent: true,
    opacity: 0.65,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const dustPoints = new THREE.Points(dustGeo, dustMat);
  scene.add(dustPoints);

  const gridHelper = new THREE.GridHelper(48, 36, 0x2c5684, 0x102238);
  gridHelper.position.y = -4.9;
  if (Array.isArray(gridHelper.material)) {
    gridHelper.material.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.24;
    });
  } else {
    gridHelper.material.transparent = true;
    gridHelper.material.opacity = 0.24;
  }
  scene.add(gridHelper);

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
      { t: 0.0, cam: [isMobile ? 0.0 : 0.85, 0.25, isMobile ? 10.6 : 7.8], objX: isMobile ? 0.35 : 1.75, objY: isMobile ? -0.35 : 0.05 },
      { t: 0.26, cam: [isMobile ? 0.0 : -1.25, 0.45, 5.9], objX: isMobile ? 0.0 : -1.85, objY: -0.1 },
      { t: 0.54, cam: [0.55, -0.35, 4.6], objX: isMobile ? 0.0 : 1.35, objY: 0.2 },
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
      .set(0.45 + smoothPtrX * 0.85, 0.55 + smoothPtrY * 0.75, 0.85)
      .normalize();

    const baseSpin = prefersReducedMotion ? 0 : elapsed * 0.16;
    crystalMesh.rotation.y = baseSpin + spinRotY + smoothPtrX * 0.32;
    crystalMesh.rotation.x = spinRotX - smoothPtrY * 0.24;

    innerCore.rotation.y = -baseSpin * 1.45 + spinRotY * 0.6;
    innerCore.rotation.z = elapsed * 0.22;

    cageMesh.rotation.y = baseSpin * 0.65 + spinRotY * 0.85 + smoothPtrX * 0.18;
    cageMesh.rotation.x = spinRotX * 0.75 - smoothPtrY * 0.16;

    eqRing.rotation.z = elapsed * 0.18;

    if (!prefersReducedMotion) {
      shardGroup.rotation.y = elapsed * 0.035 + smoothScroll * 1.2;
      shards.forEach((s) => {
        s.mesh.position.y = s.baseY + Math.sin(elapsed * s.speed + s.phase) * 0.35;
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
