import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const canvas = document.getElementById("car");
const status = document.getElementById("carStatus");
if (!canvas) throw new Error("missing canvas");

const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

function studioEnv(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new THREE.Scene();
  const wall = (color) => new THREE.MeshBasicMaterial({ color, side: THREE.BackSide });
  room.add(new THREE.Mesh(new THREE.BoxGeometry(14, 8, 14), [
    wall(0x22242c),
    wall(0x121318),
    wall(0xf7f4ef),
    wall(0x0c0c0e),
    wall(0xfff8f2),
    wall(0x1a1c22),
  ]));
  const tex = pmrem.fromScene(room, 0.04).texture;
  pmrem.dispose();
  return tex;
}

function roadTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 1024;
  const g = c.getContext("2d");
  g.fillStyle = "#17191d";
  g.fillRect(0, 0, 256, 1024);
  g.fillStyle = "#2a2d33";
  for (let y = 0; y < 1024; y += 8) {
    g.globalAlpha = 0.35;
    g.fillRect(40 + (y % 17), y, 180, 2);
  }
  g.globalAlpha = 1;
  g.fillStyle = "#d9d3c7";
  g.fillRect(16, 0, 5, 1024);
  g.fillRect(235, 0, 5, 1024);
  for (let y = 20; y < 1024; y += 90) g.fillRect(122, y, 12, 42);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 6);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function shadowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d");
  const grd = g.createRadialGradient(128, 128, 16, 128, 128, 118);
  grd.addColorStop(0, "rgba(0,0,0,0.62)");
  grd.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: true,
  preserveDrawingBuffer: true,
  powerPreference: "high-performance",
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.35;
renderer.setClearColor(0x000000, 0);

const scene = new THREE.Scene();
scene.environment = studioEnv(renderer);

const roadMat = new THREE.MeshStandardMaterial({
  map: roadTexture(),
  roughness: 0.92,
  metalness: 0.04,
});
const road = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 28), roadMat);
road.rotation.x = -Math.PI / 2;
road.position.y = 0;
scene.add(road);

const shadow = new THREE.Mesh(
  new THREE.PlaneGeometry(1, 1),
  new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false })
);
shadow.rotation.x = -Math.PI / 2;
shadow.position.y = 0.015;
scene.add(shadow);

scene.add(new THREE.HemisphereLight(0xe7eef8, 0x1a140f, 0.55));
const key = new THREE.DirectionalLight(0xfff6ea, 4.2);
key.position.set(4, 8, 6);
const rim = new THREE.DirectionalLight(0x8eb6ff, 2.2);
rim.position.set(-6, 3, -3);
const warm = new THREE.PointLight(0xffb067, 8, 14);
warm.position.set(1.5, 1.2, 3);
scene.add(key, rim, warm);

const camera = new THREE.PerspectiveCamera(34, 1, 0.05, 80);
const target = new THREE.Vector3(0, 0.55, 0);
let radius = 7.2;
let yaw = 0.62;
let pitch = 0.28;
let dragging = false;
let lastX = 0;
let lastY = 0;
const wheels = [];
let car = null;
let baseZ = 0;
let distance = 0;

function resize() {
  const stage = canvas.parentElement;
  const w = stage.clientWidth;
  const h = stage.clientHeight;
  camera.aspect = w / Math.max(1, h);
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(w, h, false);
}

function placeCamera() {
  const cp = Math.cos(pitch);
  camera.position.set(
    Math.sin(yaw) * cp * radius,
    Math.sin(pitch) * radius + 0.15,
    Math.cos(yaw) * cp * radius
  );
  camera.lookAt(target);
}

canvas.addEventListener("pointerdown", (event) => {
  dragging = true;
  lastX = event.clientX;
  lastY = event.clientY;
  canvas.setPointerCapture(event.pointerId);
});
canvas.addEventListener("pointermove", (event) => {
  if (!dragging) return;
  yaw -= (event.clientX - lastX) * 0.005;
  pitch = Math.min(0.7, Math.max(0.08, pitch + (event.clientY - lastY) * 0.003));
  lastX = event.clientX;
  lastY = event.clientY;
});
function endDrag() { dragging = false; }
canvas.addEventListener("pointerup", endDrag);
canvas.addEventListener("pointercancel", endDrag);

const loader = new GLTFLoader();
loader.load("coupe.glb", (gltf) => {
  car = gltf.scene;
  car.traverse((node) => {
    if (/^wheel-/.test(node.name) && node.children && node.children.length) wheels.push(node);
    if (node.isMesh && node.material) {
      const list = Array.isArray(node.material) ? node.material : [node.material];
      list.forEach((material) => {
        material.envMapIntensity = 1.25;
        if (material.name === "paintC") {
          material.metalness = 0.85;
          material.roughness = 0.22;
          material.color = new THREE.Color(0x14161a);
        }
        if (material.transmission > 0) {
          material.transmission = 0;
          material.transparent = true;
          material.opacity = 0.86;
          material.metalness = 0.1;
          material.roughness = 0.06;
          material.color = new THREE.Color(0x243038);
        }
      });
    }
  });
  const raw = new THREE.Box3().setFromObject(car).getSize(new THREE.Vector3());
  if (raw.x > raw.z) car.rotation.y = Math.PI / 2;
  car.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(car);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  const fit = 4.4 / Math.max(size.x, size.z);
  car.scale.setScalar(fit);
  car.position.set(-center.x * fit, -box.min.y * fit, -center.z * fit);
  baseZ = car.position.z;
  scene.add(car);
  const fitted = new THREE.Box3().setFromObject(car);
  const fittedSize = fitted.getSize(new THREE.Vector3());
  shadow.scale.set(fittedSize.x * 1.15, fittedSize.z * 1.35, 1);
  target.y = fittedSize.y * 0.42;
  radius = Math.max(fittedSize.x, fittedSize.z) * 1.55;
  if (status) status.hidden = true;
  canvas.removeAttribute("aria-busy");
}, undefined, () => {
  if (status) status.textContent = "Не удалось загрузить 3D-модель";
});

let raf = 0;
let running = true;
let last = performance.now();
function frame(now) {
  if (!running) return;
  raf = requestAnimationFrame(frame);
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!reduce && !dragging) {
    distance += dt * 9;
    if (roadMat.map) roadMat.map.offset.y = distance * 0.16;
    if (car) car.position.z = baseZ + Math.sin(distance * 0.22) * 1.1;
    wheels.forEach((wheel) => { wheel.rotation.x += dt * 9; });
  }
  placeCamera();
  renderer.render(scene, camera);
}

const view = new IntersectionObserver((entries) => {
  running = entries[0].isIntersecting && !document.hidden;
  if (running) {
    last = performance.now();
    raf = requestAnimationFrame(frame);
  } else {
    cancelAnimationFrame(raf);
  }
}, { threshold: 0.05 });
view.observe(canvas.parentElement);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    running = false;
    cancelAnimationFrame(raf);
  } else if (canvas.getBoundingClientRect().bottom > 0) {
    running = true;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }
});

window.addEventListener("resize", resize);
resize();
placeCamera();
raf = requestAnimationFrame(frame);
