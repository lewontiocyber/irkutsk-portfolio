/* АвтоПрактик — машина на круглом подиуме.
   Подиум медленно крутится сам. Левая и правая кнопка мыши, а на телефоне
   горизонтальный жест, меняют угол камеры (OrbitControls). Колёсико не зумит,
   чтобы страница листалась. Без WebGL остаётся car-fallback.png. */

const container = document.getElementById("hero-3d");
const fallback = document.getElementById("hero-fallback");
const splash = document.getElementById("hero-splash");
const dragHint = document.getElementById("hero-drag");

const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const mobile = window.matchMedia("(max-width: 820px), (pointer: coarse)").matches;

if (dragHint && window.matchMedia("(pointer: coarse), (max-width: 820px)").matches) {
  dragHint.textContent = "Потяните в сторону, чтобы повернуть";
}

function showFallback() {
  if (splash) splash.classList.remove("hero__splash--visible");
}

function boot() {
  if (!container) return;
  if (splash) splash.classList.add("hero__splash--visible");
  Promise.all([
    import("three"),
    import("three/addons/controls/OrbitControls.js"),
    import("three/addons/loaders/GLTFLoader.js"),
    import("three/addons/environments/RoomEnvironment.js"),
  ])
    .then(([THREE, { OrbitControls }, { GLTFLoader }, { RoomEnvironment }]) =>
      initScene(THREE, OrbitControls, GLTFLoader, RoomEnvironment)
    )
    .catch(() => showFallback());
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();

function initScene(THREE, OrbitControls, GLTFLoader, RoomEnvironment) {
  const ACCENT = 0xff6b00;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: !mobile,
      alpha: true,
      powerPreference: mobile ? "low-power" : "high-performance",
    });
  } catch (err) {
    showFallback();
    return;
  }
  if (!renderer.getContext()) {
    showFallback();
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.6));
  renderer.setSize(container.clientWidth || 1, container.clientHeight || 1, false);
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = mobile ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;

  const canvas = renderer.domElement;
  canvas.style.opacity = "0";
  canvas.style.touchAction = "pan-y";
  container.appendChild(canvas);
  canvas.addEventListener("contextmenu", (event) => event.preventDefault());

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 80);

  try {
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = mobile ? 0.42 : 0.55;
    pmrem.dispose();
  } catch (err) {
    /* без карты отражений машина всё равно читается за счёт света */
  }

  scene.add(new THREE.HemisphereLight(0xc5d2ea, 0x0a0a0f, 0.38));

  const key = new THREE.DirectionalLight(0xffffff, 1.25);
  key.position.set(4.5, 8.5, 3.5);
  key.castShadow = true;
  const shadowSize = mobile ? 512 : 1024;
  key.shadow.mapSize.set(shadowSize, shadowSize);
  key.shadow.camera.near = 1;
  key.shadow.camera.far = 26;
  key.shadow.camera.left = key.shadow.camera.bottom = -6;
  key.shadow.camera.right = key.shadow.camera.top = 6;
  key.shadow.bias = -0.00045;
  key.shadow.normalBias = 0.025;
  scene.add(key);

  const fill = new THREE.DirectionalLight(0xb9c8ea, 0.5);
  fill.position.set(-6, 3.5, -2);
  scene.add(fill);

  const rim = new THREE.SpotLight(ACCENT, 180, 28, 0.7, 0.85);
  rim.position.set(-3.2, 3.2, -6.5);
  rim.target.position.set(0, 0.6, 0);
  scene.add(rim);
  scene.add(rim.target);

  const down = new THREE.SpotLight(0xfff6ee, 80, 16, 0.55, 0.6);
  down.position.set(0.4, 7.2, 1.4);
  down.target.position.set(0, 0, 0);
  scene.add(down);
  scene.add(down.target);

  const turntable = new THREE.Group();
  scene.add(turntable);

  const controls = new OrbitControls(camera, canvas);
  controls.target.set(0, 0.78, 0);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.enableZoom = false;
  controls.enablePan = false;
  controls.autoRotate = false;
  controls.rotateSpeed = mobile ? 0.65 : 0.8;
  controls.minPolarAngle = 0.42;
  controls.maxPolarAngle = Math.PI / 2 - 0.1;
  controls.minDistance = 5.4;
  controls.maxDistance = 9.2;
  controls.mouseButtons.LEFT = THREE.MOUSE.ROTATE;
  controls.mouseButtons.RIGHT = THREE.MOUSE.ROTATE;
  controls.touches.ONE = THREE.TOUCH.ROTATE;
  controls.touches.TWO = THREE.TOUCH.ROTATE;
  canvas.style.touchAction = "pan-y";
  controls.update();

  let userMoved = false;
  controls.addEventListener("start", () => {
    userMoved = true;
  });

  const frameCamera = () => {
    const w = container.clientWidth || 1;
    const h = container.clientHeight || 1;
    const portrait = w / h < 0.85;
    camera.aspect = w / h;
    camera.fov = portrait ? 52 : 32;
    camera.updateProjectionMatrix();
    if (portrait) {
      const vFov = (camera.fov * Math.PI) / 180;
      const hFov = 2 * Math.atan(Math.tan(vFov / 2) * camera.aspect);
      const dist = THREE.MathUtils.clamp(3.05 / Math.tan(hFov / 2), 7.2, 15);
      controls.target.set(0, 0.05, 0);
      const dir = new THREE.Vector3(0.7, 0.38, 0.68).normalize();
      camera.position.copy(controls.target).addScaledVector(dir, dist);
      controls.minDistance = dist * 0.82;
      controls.maxDistance = dist * 1.18;
    } else {
      controls.target.set(0, 0.78, 0);
      camera.position.set(5.15, 1.72, 4.55);
      controls.minDistance = 5.4;
      controls.maxDistance = 9.2;
    }
    controls.update();
    renderer.setSize(w, h, false);
  };

  const resize = () => {
    if (!container.clientWidth || !container.clientHeight) return;
    if (userMoved) {
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight, false);
      return;
    }
    frameCamera();
  };
  frameCamera();
  window.addEventListener("resize", resize);

  let visible = true;
  if ("IntersectionObserver" in window) {
    const watcher = new IntersectionObserver(
      (entries) => {
        visible = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    watcher.observe(container);
  }

  const reveal = () => {
    requestAnimationFrame(() => {
      canvas.style.opacity = "1";
      if (fallback) {
        fallback.style.opacity = "0";
        fallback.style.pointerEvents = "none";
      }
      showFallback();
    });
  };

  const normalize = (model) => {
    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    const longest = Math.max(size.x, size.z, 0.001);
    model.scale.setScalar(4.4 / longest);
    const fitted = new THREE.Box3().setFromObject(model);
    const center = fitted.getCenter(new THREE.Vector3());
    model.position.x -= center.x;
    model.position.z -= center.z;
    model.position.y -= fitted.min.y;
    model.position.y += 0.012;
    model.traverse((obj) => {
      if (!obj.isMesh) return;
      obj.castShadow = true;
      obj.receiveShadow = true;
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((mat) => {
        if (mat && "envMapIntensity" in mat) {
          mat.envMapIntensity = 1.05;
          mat.needsUpdate = true;
        }
      });
    });
    return new THREE.Box3().setFromObject(model).getSize(new THREE.Vector3());
  };

  const addPlatform = (size) => {
    const radius = Math.hypot(size.x, size.z) * 0.5 + 0.42;
    const disc = new THREE.Mesh(
      new THREE.CylinderGeometry(radius, radius * 1.015, 0.16, mobile ? 36 : 72),
      new THREE.MeshStandardMaterial({ color: 0x14141c, metalness: 0.68, roughness: 0.3 })
    );
    disc.position.y = -0.08;
    disc.receiveShadow = true;
    turntable.add(disc);

    const lip = new THREE.Mesh(
      new THREE.TorusGeometry(radius * 0.985, 0.02, mobile ? 8 : 12, mobile ? 64 : 128),
      new THREE.MeshStandardMaterial({
        color: ACCENT,
        emissive: ACCENT,
        emissiveIntensity: 0.9,
        metalness: 0.35,
        roughness: 0.32,
      })
    );
    lip.rotation.x = Math.PI / 2;
    lip.position.y = 0.015;
    turntable.add(lip);

    const groove = new THREE.Mesh(
      new THREE.RingGeometry(radius * 0.62, radius * 0.645, mobile ? 40 : 80),
      new THREE.MeshBasicMaterial({ color: ACCENT, transparent: true, opacity: 0.45, side: THREE.DoubleSide })
    );
    groove.rotation.x = -Math.PI / 2;
    groove.position.y = 0.004;
    turntable.add(groove);

    const blot = document.createElement("canvas");
    blot.width = blot.height = 256;
    const ctx = blot.getContext("2d");
    const grd = ctx.createRadialGradient(128, 128, 24, 128, 128, 122);
    grd.addColorStop(0, "rgba(0,0,0,0.5)");
    grd.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, 256, 256);
    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(size.x * 0.92, size.z * 0.92),
      new THREE.MeshBasicMaterial({
        map: new THREE.CanvasTexture(blot),
        transparent: true,
        depthWrite: false,
      })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.006;
    turntable.add(shadow);
  };

  let spinning = false;
  new GLTFLoader().load(
    "car.glb",
    (gltf) => {
      const model = gltf.scene;
      const size = normalize(model);
      addPlatform(size);
      turntable.add(model);
      spinning = true;
      reveal();
    },
    undefined,
    () => {
      showFallback();
      canvas.remove();
    }
  );

  const spin = prefersReduced ? 0 : 0.34;
  const clock = new THREE.Clock();
  let running = true;

  const frame = () => {
    if (!running) return;
    requestAnimationFrame(frame);
    const dt = Math.min(clock.getDelta(), 0.05);
    if (document.hidden || !visible) return;
    if (spinning) turntable.rotation.y += spin * dt;
    controls.update();
    renderer.render(scene, camera);
  };
  frame();

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) clock.getDelta();
  });
}
