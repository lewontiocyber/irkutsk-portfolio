import * as THREE from "three";

const canvas = document.getElementById("ribbon");
if (canvas && matchMedia("(pointer: coarse)").matches === false) {
  canvas.style.cursor = "default";
}

const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

function studioEnv(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new THREE.Scene();
  const wall = (color) => new THREE.MeshBasicMaterial({ color, side: THREE.BackSide });
  room.add(new THREE.Mesh(new THREE.BoxGeometry(12, 8, 12), [
    wall(0x1c1e28),
    wall(0x101116),
    wall(0xf4f1ec),
    wall(0x070708),
    wall(0xfff7f0),
    wall(0x3a1218),
  ]));
  const glow = new THREE.Mesh(
    new THREE.SphereGeometry(0.6, 24, 16),
    new THREE.MeshBasicMaterial({ color: 0xff3350 })
  );
  glow.position.set(-2.2, 0.4, -1.4);
  room.add(glow);
  const strip = new THREE.Mesh(
    new THREE.PlaneGeometry(0.18, 5),
    new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide })
  );
  strip.position.set(0.2, 1.1, 2.8);
  room.add(strip);
  const tex = pmrem.fromScene(room, 0.04).texture;
  pmrem.dispose();
  return tex;
}

function windingCurve() {
  const points = [];
  const turns = 8;
  const span = 42;
  for (let i = 0; i <= 96; i++) {
    const t = i / 96;
    const a = t * Math.PI * 2 * turns;
    const radius = 1.55 + Math.sin(t * Math.PI * 2.5) * 0.55;
    points.push(new THREE.Vector3(
      Math.cos(a) * radius,
      (0.5 - t) * span,
      Math.sin(a) * radius * 0.78
    ));
  }
  return new THREE.CatmullRomCurve3(points);
}

function ribbonGeometry(curve, segments, width, thickness) {
  const positions = [];
  const indices = [];
  const pts = curve.getSpacedPoints(segments);
  const tangents = [];
  for (let i = 0; i <= segments; i++) {
    const prev = pts[Math.max(0, i - 1)];
    const next = pts[Math.min(segments, i + 1)];
    tangents.push(new THREE.Vector3().subVectors(next, prev).normalize());
  }
  let transport = new THREE.Vector3(0, 0, 1);
  const normal = new THREE.Vector3();
  const binormal = new THREE.Vector3();
  const hw = width / 2;
  const ht = thickness / 2;
  const corners = [[hw, ht], [-hw, ht], [-hw, -ht], [hw, -ht]];

  for (let i = 0; i <= segments; i++) {
    const tangent = tangents[i];
    normal.crossVectors(tangent, transport);
    if (normal.lengthSq() < 1e-8) normal.crossVectors(tangent, new THREE.Vector3(1, 0, 0));
    normal.normalize();
    binormal.crossVectors(normal, tangent).normalize();
    transport.copy(binormal);
    const twist = (i / segments) * Math.PI * 6.5;
    const c = Math.cos(twist);
    const s = Math.sin(twist);
    const p = pts[i];
    for (let k = 0; k < 4; k++) {
      const cu = corners[k][0];
      const cv = corners[k][1];
      const u = cu * c - cv * s;
      const v = cu * s + cv * c;
      positions.push(
        p.x + normal.x * u + binormal.x * v,
        p.y + normal.y * u + binormal.y * v,
        p.z + normal.z * u + binormal.z * v
      );
    }
  }
  for (let i = 0; i < segments; i++) {
    for (let k = 0; k < 4; k++) {
      const a = i * 4 + k;
      const b = i * 4 + ((k + 1) % 4);
      const c = (i + 1) * 4 + k;
      const d = (i + 1) * 4 + ((k + 1) % 4);
      indices.push(a, c, b, b, c, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function boot() {
  if (!canvas) return;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
    });
  } catch (error) {
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  renderer.setClearColor(0x070709, 1);

  const scene = new THREE.Scene();
  scene.environment = studioEnv(renderer);
  scene.background = new THREE.Color(0x070709);

  const curve = windingCurve();
  const mesh = new THREE.Mesh(
    ribbonGeometry(curve, 720, 0.46, 0.055),
    new THREE.MeshPhysicalMaterial({
      color: 0xd5d8de,
      metalness: 1,
      roughness: 0.08,
      iridescence: 1,
      iridescenceIOR: 1.8,
      iridescenceThicknessRange: [80, 520],
      clearcoat: 1,
      clearcoatRoughness: 0.04,
      envMapIntensity: 1.8,
    })
  );
  scene.add(mesh);

  const key = new THREE.DirectionalLight(0xfff4ea, 2.6);
  key.position.set(3, 4, 2);
  const rim = new THREE.PointLight(0xff2d45, 18, 12);
  const cool = new THREE.PointLight(0x9fd0ff, 12, 10);
  scene.add(key, rim, cool, new THREE.AmbientLight(0x9aa0aa, 0.25));

  const camera = new THREE.PerspectiveCamera(38, window.innerWidth / window.innerHeight, 0.05, 40);
  const eye = new THREE.Vector3();
  const look = new THREE.Vector3();
  const side = new THREE.Vector3();
  const tangent = new THREE.Vector3();

  function place(progress) {
    const t = 0.06 + progress * 0.86;
    const ahead = Math.min(0.985, t + 0.045);
    curve.getPointAt(t, eye);
    curve.getPointAt(ahead, look);
    curve.getTangentAt(t, tangent);
    side.crossVectors(tangent, new THREE.Vector3(0, 1, 0));
    if (side.lengthSq() < 1e-6) side.set(1, 0, 0);
    side.normalize();
    const bias = 2.05 + Math.sin(progress * Math.PI) * 0.35;
    camera.position.copy(eye).addScaledVector(side, bias).addScaledVector(tangent, -0.15);
    camera.position.y += 0.42;
    camera.lookAt(look);
  }

  function resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / Math.max(1, h);
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
  }
  window.addEventListener("resize", resize);

  let raf = 0;
  let running = true;
  function frame(now) {
    if (!running) return;
    raf = requestAnimationFrame(frame);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progress = reduce ? 0.18 : (max > 0 ? window.scrollY / max : 0);
    place(progress);
    const spin = now * 0.00035;
    rim.position.set(Math.cos(spin) * 2.4, eye.y + 0.3, Math.sin(spin) * 2.4);
    cool.position.set(Math.sin(spin * 0.7) * -2, eye.y + 0.8, Math.cos(spin * 0.7) * 1.6);
    renderer.render(scene, camera);
  }

  document.addEventListener("visibilitychange", () => {
    running = !document.hidden;
    if (running) raf = requestAnimationFrame(frame);
    else cancelAnimationFrame(raf);
  });

  resize();
  raf = requestAnimationFrame(frame);
}

boot();
