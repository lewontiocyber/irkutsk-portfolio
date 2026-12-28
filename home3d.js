(() => {
  "use strict";
  const $ = (selector) => document.querySelector(selector);
  const all = (selector) => [...document.querySelectorAll(selector)];
  const body = document.body;
  const orbit = $("#orbitView"),
    city = $("#irkutskView"),
    dock = $("#projectSheet");
  const beacon = $("#irkutskBeaconBtn"),
    pinLayer = $("#mapPinLayer"),
    flash = $("#diveOverlay");
  const menu = $("#menuToggle"),
    dialog = $("#orderDialog"),
    canvas = $("#earthCanvas");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const mix = (a, b, t) => a + (b - a) * t;
  const ease = (t) => t * t * (3 - 2 * t);
  const step = (a, b, x) => ease(clamp((x - a) / (b - a)));
  const damp = (a, b, k, dt) => mix(a, b, 1 - Math.exp(-dt * k));
  const PI = Math.PI,
    rad = PI / 180;
  const latitude = 52.2869,
    longitude = 104.2807;
  const facingX = latitude * rad,
    facingY = -(90 + longitude) * rad;
  const homeX = facingX - 0.245,
    homeY = facingY + 0.19;
  const position = (lat, lon) => ({
    x: ((lon - 104.15039) / (104.41406 - 104.15039) - 0.5) * 12.8,
    z: ((52.34876 - lat) / (52.34876 - 52.21434) - 0.5) * 8,
  });
  const center = position(latitude, longitude);
  const projects = [
    ["teremok", "Теремок", 52.2385, 104.2965, 0xffcd88],
    ["avtopraktik", "АвтоПрактик", 52.2565, 104.2605, 0x76baff],
    ["beauty", "Люмьер", 52.2865, 104.2895, 0xc8a2ff],
    ["coffee", "Тёплый край", 52.2795, 104.2775, 0x63ebdc],
    ["gulchin", "Gulchin Nails", 52.263, 104.342, 0xff9cc4],
  ].map(([id, label, lat, lon, color]) => ({ id, label, color, ...position(lat, lon), card: $("#card-" + id) }));

  let state = "orbit",
    route = 0,
    destination = "orbit",
    active = projects[0],
    lockHover = false;
  let stage,
    mapBox,
    mapHeight,
    W,
    H,
    scene,
    drag,
    scroll = 0,
    time = 0,
    frameId = 0;
  let originX = homeX,
    originY = homeY,
    rotX = homeX,
    rotY = homeY,
    vx = 0,
    vy = 0,
    idle = 0;
  let aimX = 0,
    aimZ = 0,
    panX = 0,
    panZ = 0,
    panVX = 0,
    panVZ = 0;
  let mouseX = 0,
    mouseY = 0,
    mx = 0,
    my = 0,
    last = 0;
  const clock = new Intl.DateTimeFormat("ru-RU", {
    timeZone: "Asia/Irkutsk",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  function showTime() {
    $("#irkClock").textContent = "Иркутск · " + clock.format(new Date());
  }
  showTime();
  setInterval(showTime, 1000);

  function closeMenu() {
    body.classList.remove("menu-open");
    menu.setAttribute("aria-expanded", "false");
  }
  menu.onclick = () => menu.setAttribute("aria-expanded", body.classList.toggle("menu-open"));
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".hud-top")) closeMenu();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || dialog.open) return;
    if (body.classList.contains("menu-open")) {
      closeMenu();
      menu.focus();
    } else if (state === "irkutsk") returnToOrbit();
  });
  for (const el of all("#openOrderBtn,#irkutskOrderBtn"))
    el.onclick = () => {
      closeMenu();
      dialog.showModal();
    };
  $("#closeOrderBtn").onclick = () => dialog.close();
  dialog.onclick = (e) => {
    if (e.target === dialog) dialog.close();
  };

  const reveal = new IntersectionObserver(
    (records) => {
      for (const { target, isIntersecting } of records)
        if (isIntersecting) {
          target.classList.remove("is-pending");
          target.classList.add("is-revealed");
          reveal.unobserve(target);
        }
    },
    { threshold: 0, rootMargin: "80px" },
  );
  all(".term-card,.sec-head,.contact__panel,article[data-pin],.irkutsk-foot").forEach((el, i) => {
    el.classList.add("is-pending");
    el.style.setProperty("--delay", (i % 3) * 0.06 + "s");
    reveal.observe(el);
  });
  for (const card of all(".tilt-card")) {
    let pending;
    card.addEventListener("pointerleave", () => {
      cancelAnimationFrame(pending);
      card.classList.remove("tracking");
    });
    card.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      card.classList.add("tracking");
      if (reduced.matches) return;
      cancelAnimationFrame(pending);
      pending = requestAnimationFrame(() => {
        const r = card.getBoundingClientRect();
        const x = clamp((e.clientX - r.left) / r.width),
          y = clamp((e.clientY - r.top) / r.height);
        const strength = card.id === "card-teremok" ? 3.2 : 6;
        card.style.setProperty("--x", x * 100 + "%");
        card.style.setProperty("--y", y * 100 + "%");
        card.style.setProperty("--rx", (0.5 - y) * strength + "deg");
        card.style.setProperty("--ry", (x - 0.5) * strength + "deg");
      });
    });
  }
  function nav(id) {
    for (const btn of all(".hud-nav__btn")) {
      const current = btn.dataset.nav === id;
      btn.classList.toggle("is-active", current);
      if (current) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    }
  }
  function trackScroll() {
    if (state !== "orbit") return;
    const y = scrollY + H * 0.41;
    nav(y >= $("#contact").offsetTop ? "contact" : y >= $("#terms").offsetTop ? "terms" : "orbit");
    body.classList.toggle("scrolled", scrollY > 45);
    scroll = clamp(scrollY / H);
    requestDraw();
  }
  addEventListener("scroll", trackScroll, { passive: true });
  // Touch / narrow screens: iOS shows and hides its URL bar while scrolling or
  // swiping, which fires resize with a height-only change (50-180px). Re-measuring
  // would resize the WebGL buffer and recompute the camera projection, so the map
  // jumps. On mobile, ignore height-only changes (rotation changes the width).
  // Layout itself uses svh so it does not reflow either.
  const coarsePointer = matchMedia("(pointer: coarse)");
  const isTouchLayout = () => coarsePointer.matches || innerWidth < 900;
  let measuredW = 0,
    measuredH = 0;
  function lockCanvasBox() {
    if (!isTouchLayout()) {
      canvas.style.width = "";
      canvas.style.height = "";
      document.documentElement.style.removeProperty("--app-h");
      return;
    }
    canvas.style.width = W + "px";
    canvas.style.height = H + "px";
    // Freeze the layout height too: in some mobile browsers svh follows the
    // URL bar, so pin the stage to the measured height until the width changes.
    document.documentElement.style.setProperty("--app-h", H + "px");
  }
  function measure(force) {
    const nw = innerWidth,
      nh = innerHeight;
    const ignoreChrome =
      force !== true && measuredW && isTouchLayout() && nw === measuredW && Math.abs(nh - measuredH) < 260;
    if (!ignoreChrome) {
      measuredW = nw;
      measuredH = nh;
      W = nw;
      H = nh;
      lockCanvasBox();
    }
    // Layout boxes (map window, orbit stage) are always re-measured: the view
    // switch calls measure() and the map cannot be drawn without mapBox.
    if (!orbit.hidden) {
      const r = $("#orbitStage").getBoundingClientRect();
      stage = {
        x: r.left + r.width * 0.5,
        y: r.top + scrollY + r.height * 0.46,
        radius: Math.min(r.width * 0.434, r.height * 0.418),
      };
    }
    if (!city.hidden) {
      const r = $("#mapStage").getBoundingClientRect();
      mapHeight = Math.round(r.bottom);
      mapBox = { left: r.left, top: r.top, width: r.width, height: r.height, right: r.right, bottom: r.bottom };
      for (const p of projects) {
        p.w = p.btn.offsetWidth;
        p.h = p.btn.offsetHeight;
      }
    }
    scene?.resize();
    layoutDeck();
    requestDraw();
  }
  addEventListener("resize", () => measure());
  if (window.visualViewport) visualViewport.addEventListener("resize", () => measure());
  addEventListener("orientationchange", () => setTimeout(() => measure(true), 250));
  document.fonts.ready.then(() => measure(true));

  const svgNS = "http://www.w3.org/2000/svg";
  const leaders = document.createElementNS(svgNS, "svg");
  leaders.setAttribute("aria-hidden", "true");
  pinLayer.append(leaders);
  for (const p of projects) {
    p.btn = document.createElement("button");
    p.btn.type = "button";
    p.btn.className = "map-pin-btn";
    p.btn.textContent = p.label;
    p.btn.setAttribute("aria-controls", p.card.id);
    p.hit = document.createElement("span");
    p.hit.className = "map-hit";
    p.hit.setAttribute("aria-hidden", "true");
    p.line = document.createElementNS(svgNS, "line");
    for (const el of [p.btn, p.hit, p.line]) el.dataset.pin = p.id;
    leaders.append(p.line);
    pinLayer.append(p.hit, p.btn);
    p.btn.onclick = p.hit.onclick = () => openProject(p.id);
  }
  const deckPills = all(".deck-pill");
  let hoverPin = null;
  let sheetOpen = false,
    sheetTimer = 0;
  function layoutDeck() {
    for (const item of projects) {
      const on = item === active;
      item.card.classList.toggle("is-shown", on);
      item.card.setAttribute("aria-hidden", on && sheetOpen ? "false" : "true");
    }
    const idx = Math.max(0, projects.indexOf(active));
    const count = $("#projectSheetCount");
    if (count) count.innerHTML = String(idx + 1).padStart(2, "0") + ' <i>/ 0' + projects.length + "</i>";
  }
  function openProject(id) {
    focusProject(id, true);
    if (!dock) return;
    clearTimeout(sheetTimer);
    dock.hidden = false;
    sheetOpen = true;
    pinLayer.style.visibility = "hidden";
    layoutDeck();
    requestAnimationFrame(() => requestAnimationFrame(() => dock.classList.add("is-open")));
    $("#sheetClose").focus({ preventScroll: true });
  }
  function closeProject() {
    if (!dock || dock.hidden) return;
    sheetOpen = false;
    dock.classList.remove("is-open");
    clearTimeout(sheetTimer);
    sheetTimer = setTimeout(() => {
      dock.hidden = true;
      pinLayer.style.visibility = "";
    }, reduced.matches ? 0 : 380);
    layoutDeck();
    const pill = document.querySelector('.deck-pill[data-pin="' + active.id + '"]');
    pill?.focus({ preventScroll: true });
  }
  function focusProject(id, go = false) {
    const p = projects.find((item) => item.id === id);
    if (!p) return;
    if (state !== "irkutsk" && !go) return;
    active = p;
    aimX = (p.x - 0.35) * 0.5;
    aimZ = (p.z - 1.11) * 0.5;
    panVX = panVZ = 0;
    for (const item of projects) {
      item.btn.classList.toggle("is-active", item === p);
      item.btn.setAttribute("aria-pressed", String(item === p));
      item.card.classList.toggle("is-active", item === p);
    }
    for (const pill of deckPills) {
      const on = pill.dataset.pin === p.id;
      pill.classList.toggle("is-active", on);
      pill.setAttribute("aria-pressed", String(on));
    }
    layoutDeck();
    requestDraw();
  }
  function stepDeck(dir) {
    if (state !== "irkutsk" || !sheetOpen) return;
    const i = projects.indexOf(active);
    const next = projects[(i + dir + projects.length) % projects.length];
    focusProject(next.id, true);
  }
  $("#sheetPrev").onclick = () => stepDeck(-1);
  $("#sheetNext").onclick = () => stepDeck(1);
  $("#sheetClose").onclick = () => closeProject();
  $("#projectBackdrop").onclick = () => closeProject();
  for (const pill of deckPills) pill.onclick = () => openProject(pill.dataset.pin);
  addEventListener(
    "keydown",
    (e) => {
      if (e.key === "Escape" && sheetOpen) {
        e.preventDefault();
        e.stopImmediatePropagation();
        closeProject();
      }
    },
    true,
  );
  dock.addEventListener("keydown", (e) => {
    if (state !== "irkutsk") return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      stepDeck(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepDeck(-1);
    }
  });
  addEventListener("keydown", (e) => {
    if (state !== "irkutsk" || dialog.open) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      stepDeck(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepDeck(-1);
    }
  });
  let swipe = null;
  const stageEl = $("#projectSheetCards");
  stageEl.addEventListener(
    "pointerdown",
    (e) => {
      if (!e.isPrimary) return;
      swipe = { id: e.pointerId, x: e.clientX, y: e.clientY };
    },
    { passive: true },
  );
  stageEl.addEventListener(
    "pointerup",
    (e) => {
      if (!swipe || swipe.id !== e.pointerId) return;
      const dx = e.clientX - swipe.x;
      const dy = e.clientY - swipe.y;
      swipe = null;
      if (Math.abs(dx) < 42 || Math.abs(dx) < Math.abs(dy)) return;
      stepDeck(dx < 0 ? 1 : -1);
    },
    { passive: true },
  );
  layoutDeck();

  // «Собрать похожий сайт» configurator inside the project sheet.
  const sheetConfig = $("#sheetConfig");
  if (sheetConfig) {
    const cfgNiches = {
      teremok: ["Теремок", "Зоогостиница", "зоогостиница"],
      avtopraktik: ["АвтоПрактик", "Автосервис", "автосервис"],
      beauty: ["Люмьер", "Салон красоты", "салон красоты"],
      coffee: ["Тёплый край", "Кофейня", "кофейня"],
      gulchin: ["Gulchin Nails", "Студия маникюра", "студия маникюра"],
    };
    const cfgOpts = all(".sheet-config__opt");
    const cfgOn = (key) => cfgOpts.some((b) => b.dataset.cfg === key && b.classList.contains("is-on"));
    const renderConfig = () => {
      const [name, niche, nicheLower] = cfgNiches[active.id] || cfgNiches.teremok;
      // Base 2–3 дня; +1 day for catalog together with booking, +1 day for the interactive map.
      let lo = 2;
      if (cfgOn("booking") && cfgOn("catalog")) lo += 1;
      if (cfgOn("map")) lo += 1;
      const hi = lo + 1;
      const days = lo + "–" + hi + " " + (hi === 5 ? "дней" : "дня");
      const chosen = cfgOpts.filter((b) => b.classList.contains("is-on")).map((b) => b.textContent.trim());
      $("#sheetConfigNiche").textContent = "Ниша: " + niche;
      $("#sheetConfigDays").textContent = days;
      const text =
        "Привет, Лев! Хочу похожий сайт (ниша: «" + name + "» / " + nicheLower + "). " +
        (chosen.length ? "Нужно: " + chosen.join(", ") + ". " : "Нужен базовый сайт. ") +
        "Ориентир по сроку: " + days + ".";
      $("#sheetConfigWa").href = "https://wa.me/79500811735?text=" + encodeURIComponent(text);
      $("#sheetConfigTg").href = "https://t.me/LEVOUY?text=" + encodeURIComponent(text);
    };
    for (const b of cfgOpts)
      b.onclick = () => {
        const on = !b.classList.contains("is-on");
        b.classList.toggle("is-on", on);
        b.setAttribute("aria-pressed", String(on));
        renderConfig();
      };
    // Arrow keys on a pill should not flip the project.
    sheetConfig.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") e.stopPropagation();
    });
    const baseLayoutDeck = layoutDeck;
    layoutDeck = function () {
      baseLayoutDeck();
      renderConfig();
    };
    renderConfig();
  }

  // Keep each label outside the five crystal silhouettes. Evaluate several
  // leader directions before using a second row in narrow portrait layouts.
  // Mobile: keep each label at a fixed offset from its pin once placed, so the
  // slot search cannot flip between frames (which reads as label vibration).
  const labelLock = new Map();
  let labelLockKey = "";
  function placeLabels() {
    const compactNow = W <= 880;
    const key = [W, H, mapBox && Math.round(mapBox.height), active.id, compactNow ? 1 : 0].join(":");
    if (key !== labelLockKey) {
      labelLock.clear();
      labelLockKey = key;
    }
    const used = [],
      compact = W <= 880;
    const minX = compact ? 5 : mapBox.left,
      maxX = compact ? W - 5 : mapBox.right;
    const minY = mapBox.top + (compact ? 5 : 15),
      maxY = mapBox.bottom - 6;
    const intersects = (l, t, w, h, b) =>
      Math.max(0, Math.min(l + w, b.r) - Math.max(l, b.l)) * Math.max(0, Math.min(t + h, b.b) - Math.max(t, b.t));
    const obstacles = projects.map((p) => ({ l: p.sx - 15, r: p.sx + 15, t: p.sy - 13, b: p.base + 6 }));
    const hudText = document.querySelector(".irkutsk-view .map-hud");
    if (hudText) {
      const hr = hudText.getBoundingClientRect();
      obstacles.push({ l: hr.left - 6, r: hr.right + 6, t: hr.top - 6, b: hr.bottom + 6 });
    }
    const hud = document.querySelector(".irkutsk-view .map-hud");
    if (hud) {
      const hr = hud.getBoundingClientRect();
      obstacles.push({ l: hr.left - 8, r: hr.right + 8, t: hr.top - 8, b: hr.bottom + 8 });
    }
    const pillsBar = document.querySelector(".irkutsk-view .deck-pills");
    if (pillsBar) {
      const pr = pillsBar.getBoundingClientRect();
      obstacles.push({ l: pr.left - 6, r: pr.right + 6, t: pr.top - 6, b: H + 10 });
    }
    for (const p of [projects[2], projects[3], projects[1], projects[4], projects[0]]) {
      const { sx: x, sy: y, w, h } = p;
      const locked = compactNow && labelLock.get(p.id);
      if (locked) {
        const left = clamp(x + locked[0], minX, Math.max(minX, maxX - w));
        const top = clamp(y + locked[1], minY, Math.max(minY, maxY - h));
        used.push({ l: left - 5, t: top - 5, r: left + w + 5, b: top + h + 5 });
        p.btn.style.transform = "translate3d(" + Math.round(left) + "px," + Math.round(top) + "px,0)";
        p.hit.style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0)";
        p.line.setAttribute("x1", x);
        p.line.setAttribute("y1", y);
        p.line.setAttribute("x2", clamp(x, left + 5, left + w - 5));
        p.line.setAttribute("y2", clamp(y, top + 4, top + h - 4));
        continue;
      }
      const sign = p.id === "coffee" || (p.id === "avtopraktik" && compact) ? -1 : 1;
      let best = Infinity,
        left,
        top;
      for (const [dx, dy] of [
        [sign, -0.6],
        [0, -1.7],
        [-sign, -0.6],
        [sign, 0.8],
        [-sign, 0.8],
        [sign, -2],
        [-sign, -2],
        [0, -3.1],
        [sign, 2.1],
        [-sign, 2.1],
        [0, 2.5],
      ]) {
        const l = clamp(x - w * 0.5 + dx * (w * 0.5 + (compact ? 18 : 24)), minX, maxX - w);
        const t = clamp(y - h * 0.5 + dy * h, minY, maxY - h);
        let cost = Math.hypot(l + w / 2 - x, t + h / 2 - y) * 0.1 + (dy > 0 ? 3 : 0) + (dx !== sign ? 2 : 0);
        for (const box of used) cost += intersects(l, t, w, h, box) * 10;
        for (const box of obstacles) cost += intersects(l, t, w, h, box);
        if (cost < best) {
          best = cost;
          left = l;
          top = t;
        }
      }
      if (!compact && p.id === "avtopraktik") {
        left = clamp(x + 78, minX, maxX - w);
        top = clamp(y + 18, minY, maxY - h);
      }
      used.push({ l: left - 5, t: top - 5, r: left + w + 5, b: top + h + 5 });
      if (compactNow) labelLock.set(p.id, [left - x, top - y]);
      p.btn.style.transform =
        "translate3d(" + (compactNow ? Math.round(left) : left.toFixed(1)) + "px," + (compactNow ? Math.round(top) : top.toFixed(1)) + "px,0)";
      p.hit.style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0)";
      p.line.setAttribute("x1", x);
      p.line.setAttribute("y1", y);
      p.line.setAttribute("x2", clamp(x, left + 5, left + w - 5));
      p.line.setAttribute("y2", clamp(y, top + 4, top + h - 4));
    }
  }
  const beaconNote = beacon.querySelector("small");
  let rimDirX = 0,
    rimDirY = -1;
  function showBeacon(x, y, visible, behind = false) {
    beacon.hidden = !visible;
    if (!visible) {
      beacon.classList.remove("is-behind");
      return;
    }
    const compact = W <= 880;
    beacon.classList.toggle("is-behind", behind);
    beacon.classList.toggle("flip", x > W - (compact ? 168 : 210));
    // Keep the label on screen: drop it under the dot near the header, lift it near the bottom.
    beacon.classList.toggle("below", y < (compact ? 150 : 176));
    beacon.classList.toggle("above-edge", y > H - (compact ? 96 : 110));
    if (beaconNote) beaconNote.textContent = behind ? "за планетой · нажми" : "5 проектов";
    beacon.style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0)";
  }
  function switchView(inCity) {
    orbit.hidden = inCity;
    city.hidden = !inCity;
    pinLayer.hidden = !inCity;
    body.dataset.mode = inCity ? "irkutsk" : "orbit";
    body.classList.remove("scrolled");
    if (sheetOpen) closeProject();
    if (inCity) {
      dock.scrollTop = 0;
      aimX = 0;
      aimZ = 0;
      panX = aimX;
      panZ = aimZ;
      panVX = panVZ = 0;
      active = projects[0];
    }
    window.scrollTo(0, 0);
    scroll = 0;
    measure();
  }
  function navigate(id) {
    closeMenu();
    const toCity = id === "irkutsk";
    destination = id;
    if (state === id || (!toCity && state === "orbit")) {
      if (toCity) focusProject("teremok", true);
      else $("#" + id).scrollIntoView({ behavior: reduced.matches ? "instant" : "smooth" });
      return;
    }
    drag = null;
    if (state === "orbit") {
      originX = rotX;
      originY = facingY + Math.atan2(Math.sin(rotY - facingY), Math.cos(rotY - facingY));
      vx = vy = 0;
    }
    state = toCity ? "diving" : "returning";
    body.classList.add("flying");
    orbit.inert = city.inert = true;
    beacon.hidden = true;
    nav(id);
    requestDraw();
  }
  function flyToIrkutsk() {
    navigate("irkutsk");
  }
  function returnToOrbit(id) {
    navigate(["terms", "contact"].includes(id) ? id : "orbit");
  }
  function finish(inCity) {
    state = inCity ? "irkutsk" : "orbit";
    body.classList.remove("flying");
    orbit.inert = city.inert = false;
    if (inCity) {
      $("#mapStage").focus?.({ preventScroll: true });
    } else {
      rotX = homeX;
      rotY = homeY;
      idle = 0;
      $("#" + destination).scrollIntoView({ behavior: "instant" });
      trackScroll();
      $(".brand").focus({ preventScroll: true });
    }
  }
  for (const el of all("[data-nav]"))
    el.onclick = (e) => {
      e.preventDefault();
      navigate(el.dataset.nav);
    };
  for (const el of all("#flyToIrkutskBtn,#flyToIrkutskBtn2,#irkutskBeaconBtn")) el.onclick = flyToIrkutsk;
  for (const el of all("#backToOrbitTop,#backToOrbitMain,#backToOrbitBottom")) el.onclick = () => returnToOrbit();

  for (const area of all("#orbitStage,#mapStage")) {
    area.onpointerdown = (e) => {
      if (e.button !== 0 || !e.isPrimary || body.classList.contains("flying")) return;
      drag = {
        id: e.pointerId,
        x: e.clientX,
        y: e.clientY,
        t: e.timeStamp,
        map: area.id === "mapStage",
        touch: e.pointerType !== "mouse",
      };
      area.setPointerCapture(e.pointerId);
      vx = vy = panVX = panVZ = idle = 0;
    };
    area.onlostpointercapture = (e) => {
      if (drag && e.timeStamp - drag.t > 90) vx = vy = panVX = panVZ = 0;
      drag = null;
    };
  }
  addEventListener(
    "pointermove",
    (e) => {
      // Touch never drives hover parallax: finger swipes (carousel included)
      // would otherwise tilt the camera and make the map jitter.
      if (e.pointerType === "mouse" && !coarsePointer.matches) {
        mouseX = (e.clientX / W) * 2 - 1;
        mouseY = 1 - (e.clientY / H) * 2;
      }
      if (drag?.id !== e.pointerId) return;
      // Only a drag that began on the map canvas pans the map.
      if (state === "irkutsk" && drag.map !== true) return;
      const dx = e.clientX - drag.x,
        dy = e.clientY - drag.y,
        dt = Math.max(0.012, (e.timeStamp - drag.t) * 0.001);
      drag.x = e.clientX;
      drag.y = e.clientY;
      drag.t = e.timeStamp;
      if (state === "orbit") {
        const k = 1 / stage.radius;
        rotY += dx * k;
        rotX = clamp(rotX + dy * k, -1.4, 1.4);
        vx = clamp((dy * k) / dt, -3, 3);
        vy = clamp((dx * k) / dt, -4, 4);
      } else if (state === "irkutsk") {
        const k = 5 / mapBox.width;
        aimX = clamp(aimX - dx * k, -2.8, 2.8);
        aimZ = clamp(aimZ - dy * k * 1.6, -2, 2);
        const glide = drag.touch ? 0.45 : 1;
        panVX = clamp(((-dx * k) / dt) * glide, -5, 5);
        panVZ = clamp(((-dy * k) / dt) * glide, -5, 5);
      }
      requestDraw();
    },
    { passive: true },
  );
  window.__earthPortfolio = { flyToIrkutsk, returnToOrbit, focusProject, getMode: () => state };

  function makeScene(T, gl) {
    const renderer = new T.WebGLRenderer({ canvas, context: gl, alpha: false, antialias: true });
    const sky = new T.Scene(),
      land = new T.Scene(),
      veil = new T.Scene();
    const camera = new T.PerspectiveCamera(38, W / H, 0.008, 320);
    const cityCam = new T.PerspectiveCamera(55, W / H, 0.04, 320);
    const flat = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const V = T.Vector3,
      tmp = new V(),
      target = new V();
    const u = (value) => ({ value });
    const t = u(0),
      cursor = u(new T.Vector2()),
      resolution = u(new T.Vector2(W, H));
    const loader = new T.TextureLoader();
    const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    const satAniso = Math.min(16, renderer.capabilities.getMaxAnisotropy());
    function texture(path) {
      const tex = loader.load(
        path,
        () => requestDraw(),
        undefined,
        () => requestDraw(),
      );
      tex.anisotropy = aniso;
      if (path.startsWith("assets/earth/")) tex.wrapS = T.RepeatWrapping;
      return tex;
    }
    const day = texture("assets/earth/earth-day.jpg"),
      night = texture("assets/earth/earth-night.jpg");
    const bump = texture("assets/earth/earth-bump.png"),
      sea = texture("assets/earth/earth-specular.jpg");
    const clouds = texture("assets/earth/earth-clouds.png"),
      sat = texture("assets/earth-previews/irkutsk-sat.jpg");
    sat.anisotropy = satAniso;
    sat.minFilter = T.LinearMipmapLinearFilter;
    sat.magFilter = T.LinearFilter;
    sat.generateMipmaps = true;
    sat.needsUpdate = true;
    let seed = 38172;
    function random() {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    }
    const additive = { blending: T.AdditiveBlending, transparent: true, depthWrite: false };
    const shader = (uniforms, vertexShader, fragmentShader, options = {}) =>
      new T.ShaderMaterial({
        uniforms,
        vertexShader,
        fragmentShader,
        ...options,
      });
    const fullscreen = `
    varying vec2 st;
    void main(){ st=uv; gl_Position=vec4(position.xy,1.,1.); }
  `;
    const noise = `
    float hash(vec2 p) {
      vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
      a+=dot(a,a.yzx+33.33);
      return fract((a.x+a.y)*a.z);
    }
    float vn(vec2 p){
      vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
    }
    float fractal(vec2 p){
      float a=0.,w=.52;
      for(int i=0;i<5;i++){a+=vn(p)*w;p=mat2(1.63,-1.23,1.23,1.63)*p+5.4;w*=.49;}
      return a;
    }
  `;
    function screen(parent, material, order) {
      const m = new T.Mesh(new T.PlaneGeometry(2, 2), material);
      m.frustumCulled = false;
      m.renderOrder = order;
      parent.add(m);
      return m;
    }
    const disk = u(new V()),
      intensity = u(1);
    screen(
      sky,
      shader(
        { disk, resolution, intensity },
        fullscreen,
        `
    varying vec2 st;
    uniform vec3 disk;
    uniform float intensity;
    uniform vec2 resolution;
    void main(){
      vec2 p=(st*resolution-disk.xy)/disk.z;
      float r=length(p), h=max(0.,r-1.);
      float sun=max(0.,dot(normalize(p+1e-6),vec2(.73,.683)));
      vec3 col=vec3(.009,.017,.041)+vec3(.014,.032,.082)*exp(-r*r*.6);
      float rim=exp(-h*100.)*.9+exp(-h*25.)*.44+exp(-h*5.)*.17;
      col+=vec3(.17,.48,1.)*rim*(.36+1.5*pow(sun,3.))*intensity;
      vec2 flare=p-vec2(.733,.68);
      col+=(vec3(.25,.5,1.)*exp(-length(flare)*5.)+
            vec3(.86,.95,1.)*exp(-length(flare)*28.)+
            vec3(.36,.6,1.)*exp(-abs(flare.y)*212.-abs(flare.x)*6.))*intensity;
      gl_FragColor=vec4(col,1.);
    }`,
        { depthTest: false, depthWrite: false },
      ),
      -20,
    );

    // Stars are drawn in a single pass in screen space. Subtle parallax stays
    // independent of the off-axis lens used for the Earth.
    const stars = [],
      count = 4200;
    for (let i = 0; i < count; i++) {
      const x = random() * 2.2 - 1.1;
      const y = i % 3 === 0 ? x * 0.65 + (random() + random() + random() - 1.5) * 0.37 : random() * 2.2 - 1.1;
      stars.push(x, y, random());
    }
    const starGeo = new T.BufferGeometry();
    starGeo.setAttribute("position", new T.Float32BufferAttribute(stars, 3));
    const pixels = u(1);
    const field = new T.Points(
      starGeo,
      shader(
        { cursor, t, pixels, resolution },
        `
    uniform vec2 cursor,resolution;
    uniform float t,pixels;
    varying float alpha,size;
    void main(){
      float z=position.z;
      vec2 p=position.xy+cursor*(.006+.026*z)+.004*vec2(sin(t*.4+z*13.),cos(t*.25+z*7.));
      vec2 d=(p-cursor)*resolution/resolution.y;
      float force=exp(-dot(d,d)*24.);
      p+=d*force*.26;
      gl_Position=vec4(p,.999,1.);
      size=pow(z,8.);
      gl_PointSize=(1.15+size*3.3+force*1.7)*pixels;
      alpha=mix(.48,1.,smoothstep(480.,1000.,resolution.x))*(.2+.65*z)*(.79+.2*sin(t*1.3+z*142.))*(.33+.67*smoothstep(-1.,.32,p.x));
    }`,
        `
    varying float alpha,size;
    void main(){
      float r=length(gl_PointCoord-.5);
      gl_FragColor=vec4(mix(vec3(.44,.67,1.),vec3(.94,.97,1.),size),alpha*(1.-smoothstep(.03,.5,r)));
    }`,
        { ...additive, depthTest: false },
      ),
    );
    field.frustumCulled = false;
    field.renderOrder = -15;
    sky.add(field);

    const root = new T.Group(),
      globe = new T.Group();
    sky.add(root);
    root.add(globe);
    function geo(lat, lon, r = 1) {
      const c = Math.cos(lat * rad);
      return new V(c * Math.cos(lon * rad), Math.sin(lat * rad), -c * Math.sin(lon * rad)).multiplyScalar(r);
    }
    const beaconPos = geo(latitude, longitude, 1.002);
    const sphere = new T.SphereGeometry(1, 160, 100);
    const sphereVS = `
    varying vec2 st;
    varying vec3 n,v;
    void main(){
      st=uv;
      vec4 mv=modelViewMatrix*vec4(position,1.);
      n=normalMatrix*normal; v=-mv.xyz;
      gl_Position=projectionMatrix*mv;
    }`;
    const earthMat = shader(
      { day: u(day), night: u(night), sea: u(sea), bump: u(bump), clouds: u(clouds), t },
      sphereVS,
      `
    varying vec2 st;
    varying vec3 n,v;
    uniform sampler2D day,night,sea,bump,clouds;
    uniform float t;
    void main(){
      vec3 N=normalize(n),V=normalize(v),L=normalize(vec3(.82,.77,-.32));
      float mu=dot(N,L), limb=1.-clamp(dot(N,V),0.,1.);
      float sun=smoothstep(-.25,.62,mu);
      vec3 base=texture2D(day,st).rgb;
      float ocean=texture2D(sea,st).r;
      float h=texture2D(bump,st).r;
      float relief=clamp((h-texture2D(bump,st+vec2(.0007,.00045)).r)*2.,-.28,.28);
      vec3 midnight=base*vec3(.13,.22,.38)+vec3(.002,.016,.045);
      vec3 daylight=mix(base*vec3(.82,.96,1.13),vec3(.025,.16,.37)+base*.34,ocean*.82);
      vec3 rgb=mix(midnight,daylight*(1.+relief),sun);
      float shimmer=pow(max(0.,dot(normalize(L+V),N)),45.)*ocean;
      rgb+=shimmer*vec3(.37,.55,.72);
      vec3 lights=texture2D(night,st).rgb;
      float city=max(lights.r,lights.g*.9);
      rgb+=vec3(1.,.70,.38)*smoothstep(.045,.76,city)*(1.-sun)*1.32;
      rgb+=lights*vec3(.45,.26,.13)*(1.-sun);
      vec4 shadow=texture2D(clouds,st+vec2(.002+t*.00072,.002));
      rgb*=1.-shadow.r*shadow.a*sun*.21;
      rgb+=vec3(.08,.33,.79)*pow(limb,2.4)*(.55+sun);
      rgb+=vec3(.46,.79,1.)*pow(limb,7.)*(.46+sun);
      gl_FragColor=vec4(rgb,1.);
    }`,
    );
    globe.add(new T.Mesh(sphere, earthMat));
    for (let layer = 0; layer < 2; layer++) {
      const mesh = new T.Mesh(
        sphere,
        shader(
          { t, clouds: u(clouds), layer: u(layer) },
          sphereVS,
          `
      varying vec2 st;
      varying vec3 n,v;
      uniform sampler2D clouds;
      uniform float layer,t;
      void main(){
        vec2 uv0=st+vec2(t*mix(.00072,.00116,layer)+.064*layer,.018*layer);
        vec4 cloud=texture2D(clouds,uv0);
        float coverage=cloud.r*cloud.a;
        float day=smoothstep(-.32,.68,dot(normalize(n),normalize(vec3(.82,.77,-.32))));
        float edge=pow(1.-clamp(dot(normalize(v),normalize(n)),0.,1.),2.);
        vec3 col=mix(vec3(.28,.47,.8),vec3(.92,.97,1.),day)+edge*.23;
        gl_FragColor=vec4(col,coverage*(.20+day*.69+edge*.18)*mix(1.,.34,layer));
      }`,
          { transparent: true, depthWrite: false },
        ),
      );
      mesh.scale.setScalar(1.005 + layer * 0.006);
      mesh.renderOrder = layer + 1;
      globe.add(mesh);
    }
    const decorations = new T.Group();
    globe.add(decorations);
    const orbits = new T.Group();
    root.add(orbits);
    const pulses = [],
      satellites = [],
      fade = [];
    function line(parent, points, color, opacity) {
      const mat = new T.LineBasicMaterial({ color, ...additive, opacity });
      fade.push([mat, opacity]);
      const obj = new T.Line(new T.BufferGeometry().setFromPoints(points), mat);
      obj.renderOrder = 4;
      parent.add(obj);
    }
    function dot(parent, r, color) {
      const m = new T.Mesh(new T.SphereGeometry(r, 10, 8), new T.MeshBasicMaterial({ color, ...additive }));
      m.renderOrder = 5;
      parent.add(m);
      return m;
    }
    for (const [lat, lon] of [
      [55.76, 37.62],
      [35.68, 139.65],
      [1.35, 103.82],
      [25.2, 55.27],
      [61.5, 160.4],
    ]) {
      const end = geo(lat, lon),
        angle = beaconPos.angleTo(end);
      const points = Array.from({ length: 97 }, (_, i) => {
        const s = i / 96;
        return beaconPos
          .clone()
          .lerp(end, s)
          .normalize()
          .multiplyScalar(1.009 + Math.sin(PI * s) * angle * 0.21);
      });
      const curve = new T.CatmullRomCurve3(points);
      line(decorations, points, 0x83cfff, 0.56);
      pulses.push({ curve, offset: random() });
    }
    // One dynamic point buffer for all five travelling trails.
    const trailGeo = new T.BufferGeometry();
    const trailPos = new T.BufferAttribute(new Float32Array(pulses.length * 9 * 3), 3);
    const trailLight = new T.BufferAttribute(new Float32Array(pulses.length * 9), 1);
    trailGeo.setAttribute("position", trailPos);
    trailGeo.setAttribute("lightness", trailLight);
    const trails = new T.Points(
      trailGeo,
      shader(
        { pixels, intensity },
        `
    uniform float pixels;
    attribute float lightness;
    varying float power;
    void main(){
      power=lightness;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      gl_PointSize=pixels*(1.+power*6.);
    }`,
        `
    uniform float intensity;
    varying float power;
    void main(){
      float r=length(gl_PointCoord-.5);
      gl_FragColor=vec4(.8,.92,1.,power*intensity*(1.-smoothstep(.1,.5,r)));
    }`,
        additive,
      ),
    );
    trails.frustumCulled = false;
    trails.renderOrder = 5;
    decorations.add(trails);
    // ---- Detailed orbital satellites (procedural, lightweight) ----
    function solarTexture() {
      const c = document.createElement("canvas");
      c.width = 256;
      c.height = 128;
      const g = c.getContext("2d");
      const bg = g.createLinearGradient(0, 0, 256, 128);
      bg.addColorStop(0, "#0b1d4a");
      bg.addColorStop(0.5, "#16357e");
      bg.addColorStop(1, "#081638");
      g.fillStyle = bg;
      g.fillRect(0, 0, 256, 128);
      const cols = 8,
        rows = 4,
        pad = 3;
      const cw = (256 - pad) / cols,
        ch = (128 - pad) / rows;
      for (let i = 0; i < cols; i++)
        for (let j = 0; j < rows; j++) {
          const x = pad + i * cw,
            y = pad + j * ch;
          const cell = g.createLinearGradient(x, y, x + cw, y + ch);
          cell.addColorStop(0, "#1d3f93");
          cell.addColorStop(0.55, "#122a6b");
          cell.addColorStop(1, "#0c1f55");
          g.fillStyle = cell;
          g.fillRect(x + 1, y + 1, cw - 3, ch - 3);
          g.strokeStyle = "#6f93d855";
          g.lineWidth = 0.6;
          for (let k = 1; k < 4; k++) {
            g.beginPath();
            g.moveTo(x + 1 + ((cw - 3) * k) / 4, y + 1);
            g.lineTo(x + 1 + ((cw - 3) * k) / 4, y + ch - 2);
            g.stroke();
          }
          g.strokeStyle = "#9fc0ff33";
          g.beginPath();
          g.moveTo(x + 1, y + ch * 0.5);
          g.lineTo(x + cw - 2, y + ch * 0.5);
          g.stroke();
        }
      // specular sheen streak
      const sheen = g.createLinearGradient(40, 0, 150, 128);
      sheen.addColorStop(0, "#ffffff00");
      sheen.addColorStop(0.5, "#cfe4ff3a");
      sheen.addColorStop(1, "#ffffff00");
      g.fillStyle = sheen;
      g.fillRect(0, 0, 256, 128);
      const tex = new T.CanvasTexture(c);
      tex.colorSpace = T.SRGBColorSpace;
      tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      return tex;
    }
    function foilTexture() {
      const c = document.createElement("canvas");
      c.width = 128;
      c.height = 128;
      const g = c.getContext("2d");
      g.fillStyle = "#d9a441";
      g.fillRect(0, 0, 128, 128);
      // crinkled MLI foil: soft facets
      let seed = 7;
      const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
      for (let i = 0; i < 90; i++) {
        const x = rnd() * 128,
          y = rnd() * 128,
          s = 8 + rnd() * 22;
        g.fillStyle = rnd() > 0.5 ? "#f2c76633" : "#8a5e1633";
        g.beginPath();
        g.moveTo(x, y);
        g.lineTo(x + s, y + s * (rnd() - 0.5));
        g.lineTo(x + s * (rnd() - 0.3), y + s);
        g.closePath();
        g.fill();
      }
      g.strokeStyle = "#7a521444";
      g.lineWidth = 1;
      for (let i = 16; i < 128; i += 16) {
        g.beginPath();
        g.moveTo(i, 0);
        g.lineTo(i, 128);
        g.moveTo(0, i);
        g.lineTo(128, i);
        g.stroke();
      }
      const tex = new T.CanvasTexture(c);
      tex.colorSpace = T.SRGBColorSpace;
      tex.wrapS = tex.wrapT = T.RepeatWrapping;
      return tex;
    }
    const solarMap = solarTexture();
    const foilMap = foilTexture();
    const matFoil = new T.MeshStandardMaterial({ map: foilMap, color: 0xffd27a, metalness: 0.82, roughness: 0.34 });
    const matTitanium = new T.MeshStandardMaterial({ color: 0xc9d1dc, metalness: 0.92, roughness: 0.28 });
    const matDark = new T.MeshStandardMaterial({ color: 0x2a3140, metalness: 0.7, roughness: 0.45 });
    const matPanel = new T.MeshStandardMaterial({ map: solarMap, color: 0xffffff, metalness: 0.35, roughness: 0.32 });
    const matPanelBack = new T.MeshStandardMaterial({ color: 0x1a1d24, metalness: 0.4, roughness: 0.7 });
    const matDish = new T.MeshStandardMaterial({ color: 0xe8edf5, metalness: 0.55, roughness: 0.3, side: T.DoubleSide });
    const matLens = new T.MeshStandardMaterial({ color: 0x0a1a33, metalness: 0.9, roughness: 0.08 });
    const beacons = [];
    function mesh(parent, geo, mat, pos, rot) {
      const m = new T.Mesh(geo, mat);
      if (pos) m.position.set(pos[0], pos[1], pos[2]);
      if (rot) m.rotation.set(rot[0], rot[1], rot[2]);
      parent.add(m);
      return m;
    }
    function strut(parent, a, b, r, mat) {
      const va = new V(...a),
        vb = new V(...b);
      const len = va.distanceTo(vb);
      const m = new T.Mesh(new T.CylinderGeometry(r, r, len, 6), mat);
      m.position.copy(va).add(vb).multiplyScalar(0.5);
      m.quaternion.setFromUnitVectors(new V(0, 1, 0), vb.sub(va).normalize());
      parent.add(m);
      return m;
    }
    // Solar wing: boom + hinge + N segments of photovoltaic panels.
    function solarWing(parent, side, segments, segLen, width, tilt) {
      const wing = new T.Group();
      wing.rotation.x = tilt || 0;
      parent.add(wing);
      const boomLen = 0.05;
      mesh(wing, new T.CylinderGeometry(0.0035, 0.0035, boomLen, 6), matTitanium, [side * (0.036 + boomLen / 2), 0, 0], [0, 0, PI / 2]);
      mesh(wing, new T.CylinderGeometry(0.007, 0.007, 0.012, 10), matDark, [side * (0.036 + boomLen), 0, 0], [0, 0, PI / 2]);
      const start = 0.036 + boomLen + 0.008;
      for (let i = 0; i < segments; i++) {
        const cx = side * (start + segLen * (i + 0.5) + i * 0.004);
        const panel = new T.Mesh(new T.BoxGeometry(segLen, 0.0025, width), [matPanelBack, matPanelBack, matPanel, matPanelBack, matPanelBack, matPanelBack]);
        panel.position.set(cx, 0, 0);
        wing.add(panel);
        // silver frame rails
        mesh(wing, new T.BoxGeometry(segLen + 0.002, 0.0032, 0.003), matTitanium, [cx, 0, width / 2]);
        mesh(wing, new T.BoxGeometry(segLen + 0.002, 0.0032, 0.003), matTitanium, [cx, 0, -width / 2]);
        if (i < segments - 1)
          mesh(wing, new T.BoxGeometry(0.005, 0.004, width * 0.92), matTitanium, [side * (start + segLen * (i + 1) + i * 0.004 + 0.002), 0, 0]);
      }
      return wing;
    }
    function dishAntenna(parent, radius, pos, aim) {
      const dish = new T.Group();
      dish.position.set(pos[0], pos[1], pos[2]);
      dish.rotation.set(aim[0], aim[1], aim[2]);
      parent.add(dish);
      const pts = [];
      for (let i = 0; i <= 10; i++) {
        const rr = (radius * i) / 10;
        pts.push(new T.Vector2(rr, (rr * rr) / (radius * 1.6)));
      }
      mesh(dish, new T.LatheGeometry(pts, 28), matDish);
      mesh(dish, new T.TorusGeometry(radius, 0.0022, 6, 28), matTitanium, [0, radius / 1.6, 0], [PI / 2, 0, 0]);
      const hornY = radius * 1.25;
      mesh(dish, new T.CylinderGeometry(0.004, 0.007, 0.014, 8), matDark, [0, hornY, 0]);
      for (let k = 0; k < 3; k++) {
        const a = (k / 3) * PI * 2;
        strut(dish, [Math.cos(a) * radius * 0.92, radius * 0.53, Math.sin(a) * radius * 0.92], [0, hornY - 0.004, 0], 0.0012, matTitanium);
      }
      return dish;
    }
    function beaconLed(parent, pos, color) {
      const m = new T.Mesh(
        new T.SphereGeometry(0.0045, 8, 6),
        new T.MeshBasicMaterial({ color, transparent: true, blending: T.AdditiveBlending, depthWrite: false }),
      );
      m.position.set(pos[0], pos[1], pos[2]);
      parent.add(m);
      beacons.push({ m, phase: beacons.length * 1.7 });
      return m;
    }
    function thruster(parent, pos) {
      mesh(parent, new T.CylinderGeometry(0.006, 0.017, 0.022, 14, 1, true), matDark, pos, [PI / 2, 0, 0]);
      mesh(parent, new T.CylinderGeometry(0.005, 0.005, 0.006, 10), matTitanium, [pos[0], pos[1], pos[2] - 0.012]);
    }
    function satellite(parent, kind) {
      const sat = new T.Group();
      if (kind === "comms") {
        // hexagonal gold-foil bus
        mesh(sat, new T.CylinderGeometry(0.034, 0.034, 0.078, 6), matFoil, [0, 0, 0], [PI / 2, 0, 0]);
        mesh(sat, new T.CylinderGeometry(0.036, 0.036, 0.008, 6), matTitanium, [0, 0, 0.04], [PI / 2, 0, 0]);
        mesh(sat, new T.CylinderGeometry(0.036, 0.036, 0.008, 6), matTitanium, [0, 0, -0.04], [PI / 2, 0, 0]);
        // instrument ring + boxes
        mesh(sat, new T.TorusGeometry(0.037, 0.0025, 6, 24), matTitanium, [0, 0, 0.012]);
        mesh(sat, new T.BoxGeometry(0.016, 0.012, 0.018), matTitanium, [0.03, 0.012, -0.01]);
        thruster(sat, [0, 0, -0.056]);
        solarWing(sat, 1, 3, 0.062, 0.05, 0);
        solarWing(sat, -1, 3, 0.062, 0.05, 0);
        dishAntenna(sat, 0.04, [0, 0.036, 0.03], [-0.55, 0, 0]);
        strut(sat, [0, 0.03, 0.03], [0, 0.04, 0.03], 0.003, matTitanium);
        mesh(sat, new T.CylinderGeometry(0.0012, 0.0012, 0.06, 5), matTitanium, [0.012, -0.06, -0.01]);
        mesh(sat, new T.CylinderGeometry(0.0012, 0.0012, 0.045, 5), matTitanium, [-0.014, -0.052, 0.012], [0.3, 0, 0.2]);
        beaconLed(sat, [0, 0.012, 0.047], 0x66e0ff);
        beaconLed(sat, [0, -0.036, 0.0], 0xffb347);
      } else if (kind === "observer") {
        // octagonal bus with optical lens barrel
        mesh(sat, new T.CylinderGeometry(0.032, 0.032, 0.07, 8), matFoil, [0, 0, 0], [PI / 2, 0, PI / 8]);
        mesh(sat, new T.CylinderGeometry(0.034, 0.034, 0.006, 8), matTitanium, [0, 0, 0.037], [PI / 2, 0, PI / 8]);
        mesh(sat, new T.CylinderGeometry(0.034, 0.034, 0.006, 8), matTitanium, [0, 0, -0.037], [PI / 2, 0, PI / 8]);
        // telescope barrel pointing down toward Earth (+z is forward)
        mesh(sat, new T.CylinderGeometry(0.017, 0.02, 0.05, 18), matTitanium, [0, -0.012, 0.058], [PI / 2, 0, 0]);
        mesh(sat, new T.CylinderGeometry(0.014, 0.014, 0.004, 18), matLens, [0, -0.012, 0.084], [PI / 2, 0, 0]);
        mesh(sat, new T.TorusGeometry(0.0185, 0.0022, 6, 18), matDark, [0, -0.012, 0.08]);
        mesh(sat, new T.BoxGeometry(0.014, 0.018, 0.012), matDark, [0.026, 0.02, -0.012]);
        thruster(sat, [0, 0.004, -0.052]);
        solarWing(sat, 1, 2, 0.07, 0.046, 0.42);
        solarWing(sat, -1, 2, 0.07, 0.046, -0.42);
        dishAntenna(sat, 0.022, [0.0, 0.04, -0.02], [-1.1, 0.4, 0]);
        mesh(sat, new T.CylinderGeometry(0.0012, 0.0012, 0.05, 5), matTitanium, [-0.02, 0.05, 0.01], [0, 0, 0.35]);
        beaconLed(sat, [0.0, 0.034, 0.03], 0xffb347);
      } else {
        // compact relay: box bus, single wing pair, twin whip antennas
        mesh(sat, new T.BoxGeometry(0.05, 0.046, 0.06), matFoil);
        mesh(sat, new T.BoxGeometry(0.054, 0.006, 0.064), matTitanium, [0, 0.024, 0]);
        mesh(sat, new T.BoxGeometry(0.054, 0.006, 0.064), matTitanium, [0, -0.024, 0]);
        mesh(sat, new T.BoxGeometry(0.02, 0.014, 0.01), matDark, [0.012, 0.0, 0.034]);
        thruster(sat, [0, 0, -0.042]);
        solarWing(sat, 1, 2, 0.058, 0.04, 0.15);
        solarWing(sat, -1, 2, 0.058, 0.04, 0.15);
        dishAntenna(sat, 0.026, [0, 0.03, 0.012], [-0.8, 0, 0]);
        mesh(sat, new T.CylinderGeometry(0.0011, 0.0011, 0.055, 5), matTitanium, [0.018, -0.048, 0.0], [0, 0, -0.25]);
        mesh(sat, new T.CylinderGeometry(0.0011, 0.0011, 0.04, 5), matTitanium, [-0.018, -0.042, -0.01], [0.2, 0, 0.3]);
        beaconLed(sat, [-0.02, 0.028, 0.03], 0x66e0ff);
      }
      parent.add(sat);
      return sat;
    }
    const satKinds = ["comms", "observer", "relay"];
    for (let i = 0; i < 3; i++) {
      const band = new T.Group();
      orbits.add(band);
      const tilt = [
        [0.26, -0.33, 0.36],
        [-0.32, 0.12, -0.5],
        [0.62, 0.42, 0.1],
      ][i];
      band.rotation.set(tilt[0], tilt[1], tilt[2], "ZXY");
      const r = [1.41, 1.23, 1.33][i];
      const circle = (s) => new V(Math.cos(s) * r, 0, Math.sin(s) * r);
      line(
        band,
        Array.from({ length: 201 }, (_, j) => circle((PI * 2 * j) / 200)),
        0x91cfff,
        i === 0 ? 0.42 : i === 1 ? 0.24 : 0.18,
      );
      satellites.push({ mesh: satellite(band, satKinds[i]), circle, kind: i });
    }
    sky.add(new T.AmbientLight(0xaccaff, 1.9));
    const light = new T.DirectionalLight(0xe4f6ff, 3.2);
    light.position.set(3, 5, 4);
    sky.add(light);
    const dust = [];
    for (let i = 0; i < 1000; i++) {
      const a = random() * PI * 2,
        r = 1.13 + random() * 0.42;
      dust.push(r * Math.cos(a), r * (random() - 0.5) * 0.22, r * Math.sin(a));
    }
    const dustGeo = new T.BufferGeometry();
    dustGeo.setAttribute("position", new T.Float32BufferAttribute(dust, 3));
    const particles = new T.Points(
      dustGeo,
      shader(
        { t, cursor, pixels, resolution, intensity },
        `
    uniform vec2 cursor,resolution;
    uniform float pixels,t;
    varying float value;
    void main(){
      vec4 pos=projectionMatrix*modelViewMatrix*vec4(position,1.);
      vec2 d=pos.xy/pos.w-cursor;
      float k=exp(-dot(d,d)*24.);
      pos.xy+=d*k*.46*pos.w;
      value=.38+.21*sin(t*1.6+position.z*97.)+k*.48;
      gl_Position=pos; gl_PointSize=pixels*(1.+value*2.);
    }`,
        `
    varying float value;
    uniform float intensity;
    void main(){gl_FragColor=vec4(.54,.78,1.,value*intensity*(1.-smoothstep(.1,.5,length(gl_PointCoord-.5))));}
  `,
        additive,
      ),
    );
    particles.rotation.set(0.26, -0.33, 0.36, "ZXY");
    orbits.add(particles);

    // Keep the original stitched satellite footprint and local project coordinates.
    const extent = new T.Vector4(-17.0667, -10.3829, 17.0669, 10.4178);
    const ground = new T.PlaneGeometry(2, 2, 208, 176);
    ground.rotateX(-PI / 2);
    const attr = ground.attributes.position;
    const stretch = (x) => x * (14 + Math.pow(x, 4) * 125);
    for (let i = 0; i < attr.count; i++) attr.setXYZ(i, stretch(attr.getX(i)), 0, stretch(attr.getZ(i)));
    const groundMat = shader(
      { sat: u(sat), bounds: u(extent) },
      `
    varying vec3 world;
    ${noise}
    void main(){
      vec2 p=position.xz;
      float r=length(p);
      float rock=fractal(p*.16);
      float hills=(rock-.27)*(.23+smoothstep(6.,24.,r)*3.1);
      float y=hills*smoothstep(2.8,7.5,r);
      world=vec3(p.x,y,p.y);
      gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
    }`,
      `
    uniform sampler2D sat;
    uniform vec4 bounds;
    varying vec3 world;
    ${noise}
    void main(){
      vec2 p=world.xz;
      vec2 uv0=(p-bounds.xy)/(bounds.zw-bounds.xy);
      uv0.y=1.-uv0.y;
      float d=distance(p,cameraPosition.xz);
      float radius=length((uv0-.5)*2.);
      float blend=smoothstep(.57,.98,radius+.035*sin(p.x*1.6)+.02*sin(p.y*2.7));
      vec2 satUv=clamp(uv0,0.,1.);
      vec3 albedo=texture2D(sat,satUv).rgb;
      vec2 texel=vec2(1./3072.,1./2496.);
      vec3 blur=(texture2D(sat,satUv+vec2(texel.x,0.)).rgb+texture2D(sat,satUv-vec2(texel.x,0.)).rgb+texture2D(sat,satUv+vec2(0.,texel.y)).rgb+texture2D(sat,satUv-vec2(0.,texel.y)).rgb)*.25;
      albedo=clamp(albedo+(albedo-blur)*0.55,0.,1.);
      float lum=dot(albedo,vec3(.27,.58,.15));
      vec3 city=albedo*vec3(.86,.93,1.02)+vec3(.006,.016,.038);
      city+=smoothstep(.28,.7,lum)*vec3(.03,.05,.08);
      float urban=smoothstep(.24,.56,lum);
      vec2 block=p*34.;
      float grain=hash(floor(block));
      vec2 core=fract(block)-.5;
      float light=(1.-smoothstep(.02,.42,length(core)))*step(.78,grain)*urban;
      city+=vec3(.96,.64,.34)*light*.86*(1.-smoothstep(6.,12.,d));
      vec3 normal=normalize(cross(dFdx(world),dFdy(world)));
      float contour=world.y*8.;
      float edge=abs(fract(contour+.5)-.5)/max(.0001,fwidth(contour));
      float relief=dot(normal,normalize(vec3(.35,.8,-.4)));
      vec3 wild=vec3(.013,.036,.084)+vec3(.036,.073,.122)*relief;
      wild+=vec3(.08,.23,.35)*(1.-smoothstep(0.,1.1,edge))*.55;
      vec2 villages=p*3.;
      float windowLight=step(.82,hash(floor(villages)))*smoothstep(.48,.74,vn(p*.36));
      wild+=vec3(1.,.72,.45)*windowLight*(1.-smoothstep(.01,.26,length(fract(villages)-.5)));
      vec3 col=mix(city,wild,blend);
      vec2 grid=abs(fract(p*.5-.5)-.5)/max(fwidth(p*.5),vec2(.0001));
      col+=vec3(.047,.14,.22)*(1.-smoothstep(0.,.85,min(grid.x,grid.y)))*.38;
      float fog=1.-exp(-max(0.,d-4.)*.044);
      col=mix(col,vec3(.103,.246,.49),fog);
      gl_FragColor=vec4(col,1.);
    }`,
    );
    const terrain = new T.Mesh(ground, groundMat);
    terrain.frustumCulled = false;
    land.add(terrain);
    screen(
      land,
      shader(
        { resolution },
        fullscreen,
        `
    uniform vec2 resolution;
    varying vec2 st;
    void main(){
      float up=1.-st.y;
      gl_FragColor=vec4(mix(vec3(.014,.032,.075),vec3(.103,.246,.49),smoothstep(.0,.175,up)),1.);
    }`,
        { depthWrite: false, depthTest: false },
      ),
      -20,
    );

    // Approximate low-rise massing only on bright, neutral urban pixels.
    // Read once, downsampled. All buildings share one instanced draw.
    let sampled = false;
    function buildings() {
      if (sampled || !sat.image) return;
      sampled = true;
      const c = document.createElement("canvas");
      c.width = 768;
      c.height = 480;
      const ctx = c.getContext("2d");
      ctx.drawImage(sat.image, 0, 0, c.width, c.height);
      const data = ctx.getImageData(0, 0, c.width, c.height).data;
      const geo = new T.BoxGeometry(1, 1, 1);
      const mat = shader(
        {},
        `
      varying float glow;
      varying vec3 wp;
      void main(){
        glow=normal.y*.5+normal.x*.22+.48;
        wp=(instanceMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
      }`,
        `
      varying float glow;
      varying vec3 wp;
      void main(){
        vec3 col=vec3(.045,.094,.17)+vec3(.16,.23,.31)*glow;
        float windows=step(.7,fract((wp.x+wp.z)*140.))*step(.6,fract(wp.y*122.));
        col+=vec3(.8,.53,.26)*windows*.53;
        gl_FragColor=vec4(mix(col,vec3(.103,.246,.49),smoothstep(4.,15.,distance(cameraPosition,wp))),1.);
      }`,
      );
      const mesh = new T.InstancedMesh(geo, mat, 1700),
        obj = new T.Object3D();
      let count = 0;
      for (let i = 0; i < 10600 && count < 1700; i++) {
        const x = random() * 11 - 5.5,
          z = random() * 9 - 4.5;
        const j =
          4 *
          (Math.floor(((x - extent.x) / (extent.z - extent.x)) * 768) +
            768 * Math.floor(((z - extent.y) / (extent.w - extent.y)) * 480));
        const r = data[j],
          g = data[j + 1],
          b = data[j + 2];
        if (projects.some((p) => Math.hypot(p.x - x, p.z - z) < 0.28)) continue;
        if (r < 79 || g < 74 || b > r * 1.28 || g > r * 1.15 || Math.hypot(x, z) > 5.5) continue;
        const h = 0.025 + Math.pow(random(), 3) * 0.11;
        obj.position.set(x, h * 0.5 - 0.012, z);
        obj.scale.set(0.026 + 0.038 * random(), h, 0.022 + 0.026 * random());
        obj.rotation.y = x < 0 ? 0.43 : -0.61;
        obj.updateMatrix();
        mesh.setMatrixAt(count++, obj.matrix);
      }
      mesh.count = count;
      land.add(mesh);
    }
    const beamGeo = new T.CylinderGeometry(0.07, 0.26, 1, 28, 1, true);
    const ringGeo = new T.RingGeometry(0.9, 1, 72);
    // Bespoke miniature sculptures, one per business niche.
    const anchors = [];
    const metalDark = new T.MeshBasicMaterial({ color: 0x22324f });
    const metalTop = new T.MeshBasicMaterial({ color: 0x3a5078 });
    const sculptVS = [
      "varying vec3 vPos; varying vec3 vN;",
      "void main(){",
      "  vec4 mv=modelViewMatrix*vec4(position,1.);",
      "  vPos=mv.xyz; vN=normalMatrix*normal;",
      "  gl_Position=projectionMatrix*mv;",
      "}"].join("\n");
    const sculptFS = [
      "varying vec3 vPos; varying vec3 vN;",
      "uniform vec3 color; uniform float glow; uniform float metal; uniform float alpha; uniform float glassy;",
      "void main(){",
      "  vec3 n=normalize(vN); if(!gl_FrontFacing) n=-n;",
      "  vec3 v=normalize(-vPos);",
      "  vec3 l=normalize(vec3(.38,.82,.42));",
      "  vec3 l2=normalize(vec3(-.7,.25,-.35));",
      "  float diff=max(dot(n,l),0.);",
      "  float fill=max(dot(n,l2),0.);",
      "  vec3 h=normalize(l+v);",
      "  float spec=pow(max(dot(n,h),0.),48.);",
      "  float fres=pow(1.-abs(dot(n,v)),2.4);",
      "  vec3 col=color*(.34+.7*diff+.16*fill);",
      "  col+=vec3(1.,.98,.94)*spec*(.3+.8*metal);",
      "  col+=mix(color,vec3(1.),.5)*fres*(.45+.5*glassy);",
      "  col+=color*glow;",
      "  float a=alpha;",
      "  if(glassy>0.) a=alpha*(.55+.45*fres);",
      "  gl_FragColor=vec4(col,a);",
      "}"].join("\n");
    function sculpt(hex, opt = {}) {
      const { metal = 0.7, glow = 0, alpha = 1, glassy = 0 } = opt;
      return shader(
        { color: u(new T.Color(hex)), glow: u(glow), metal: u(metal), alpha: u(alpha), glassy: u(glassy) },
        sculptVS,
        sculptFS,
        { transparent: alpha < 1 || glassy > 0, depthWrite: !(alpha < 1 || glassy > 0), side: T.DoubleSide },
      );
    }
    const glowMat = (hex, opacity = 1) => new T.MeshBasicMaterial({ color: hex, transparent: opacity < 1, opacity });
    function roundedRect(w, h, r) {
      const sh = new T.Shape();
      const x = -w / 2, y = 0;
      sh.moveTo(x + r, y);
      sh.lineTo(x + w - r, y);
      sh.quadraticCurveTo(x + w, y, x + w, y + r);
      sh.lineTo(x + w, y + h - r);
      sh.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      sh.lineTo(x + r, y + h);
      sh.quadraticCurveTo(x, y + h, x, y + h - r);
      sh.lineTo(x, y + r);
      sh.quadraticCurveTo(x, y, x + r, y);
      return sh;
    }
    function extrudeZ(shape, depth, bevel = 0.02) {
      const g = new T.ExtrudeGeometry(shape, {
        depth: depth - bevel * 2,
        bevelEnabled: bevel > 0,
        bevelThickness: bevel,
        bevelSize: bevel,
        bevelSegments: 3,
        curveSegments: 10,
      });
      g.translate(0, 0, -(depth - bevel * 2) / 2);
      return g;
    }
    function makeChalet() {
      const g = new T.Group();
      const wall = sculpt(0xeae0cf, { metal: 0.12, glow: 0.04 });
      const gold = sculpt(0x9c8a74, { metal: 0.2, glow: 0.02 });
      const roofMat = sculpt(0x8b4a2b, { metal: 0.25, glow: 0.03 });
      const body = new T.Mesh(extrudeZ(roundedRect(0.7, 0.62, 0.02), 0.56, 0.016), wall);
      g.add(body);
      const plinth = new T.Mesh(new T.BoxGeometry(0.8, 0.04, 0.64), gold);
      plinth.position.y = 0.018;
      g.add(plinth);
      // Triangular gables face the camera (+z) so the chalet reads as an A-frame, not a box.
      const tri = new T.Shape();
      tri.moveTo(-0.37, 0);
      tri.lineTo(0.37, 0);
      tri.lineTo(0, 0.5);
      tri.closePath();
      for (const z of [0.278, -0.302]) {
        const gable = new T.Mesh(new T.ExtrudeGeometry(tri, { depth: 0.022, bevelEnabled: false }), wall);
        gable.position.set(0, 0.62, z);
        g.add(gable);
      }
      const roof = new T.Shape();
      roof.moveTo(-0.5, 0.56);
      roof.lineTo(0, 1.16);
      roof.lineTo(0.5, 0.56);
      roof.lineTo(0.46, 0.52);
      roof.lineTo(0, 1.1);
      roof.lineTo(-0.46, 0.52);
      roof.closePath();
      const roofGeo = new T.ExtrudeGeometry(roof, {
        depth: 0.72,
        bevelEnabled: true,
        bevelThickness: 0.008,
        bevelSize: 0.006,
        bevelSegments: 2,
      });
      roofGeo.translate(0, 0, -0.36);
      const roofMesh = new T.Mesh(roofGeo, roofMat);
      roofMesh.position.z = 0.02;
      roofMesh.add(
        new T.LineSegments(
          new T.EdgesGeometry(roofGeo, 18),
          new T.LineBasicMaterial({ color: 0x5e3019, transparent: true, opacity: 0.7 }),
        ),
      );
      g.add(roofMesh);
      const ridge = new T.Mesh(new T.BoxGeometry(0.04, 0.035, 0.94), sculpt(0x6e3820, { metal: 0.2 }));
      ridge.position.set(0, 1.17, 0.02);
      g.add(ridge);
      const chimney = new T.Mesh(new T.BoxGeometry(0.085, 0.26, 0.085), sculpt(0x7a695c, { metal: 0.15 }));
      chimney.position.set(0.16, 1.02, -0.12);
      const chimTop = new T.Mesh(new T.BoxGeometry(0.115, 0.028, 0.115), sculpt(0x5f5147, { metal: 0.15 }));
      chimTop.position.set(0.16, 1.16, -0.12);
      g.add(chimney, chimTop);
      const warm = glowMat(0xffcf70);
      const door = new T.Mesh(new T.BoxGeometry(0.15, 0.24, 0.018), warm);
      door.position.set(0, 0.14, 0.305);
      const arch = new T.Mesh(new T.CylinderGeometry(0.075, 0.075, 0.018, 22, 1, false, 0, PI), warm);
      arch.rotation.x = PI / 2;
      arch.rotation.z = PI;
      arch.position.set(0, 0.26, 0.305);
      g.add(door, arch);
      const doorFrame = new T.LineSegments(
        new T.EdgesGeometry(new T.BoxGeometry(0.19, 0.32, 0.01)),
        new T.LineBasicMaterial({ color: 0x8a6a45 }),
      );
      doorFrame.position.set(0, 0.17, 0.312);
      g.add(doorFrame);
      for (const sx of [-0.378, 0.378]) {
        const win = new T.Mesh(new T.BoxGeometry(0.018, 0.13, 0.16), glowMat(0xffcf70));
        win.position.set(sx, 0.27, 0.02);
        const fr = new T.LineSegments(
          new T.EdgesGeometry(new T.BoxGeometry(0.02, 0.16, 0.19)),
          new T.LineBasicMaterial({ color: 0x8a6a45 }),
        );
        fr.position.copy(win.position);
        g.add(win, fr);
      }
      const gableWin = new T.Mesh(new T.BoxGeometry(0.1, 0.1, 0.016), glowMat(0xffcf70));
      gableWin.position.set(0, 0.62, 0.312);
      g.add(gableWin);
      g.rotation.y = -0.28;
      g.userData.chalet = true;
      return g;
    }
    function makeCoupe() {
      const g = new T.Group();
      const paint = sculpt(0xd2dae4, { metal: 0.95, glow: 0.08 });
      const glass = sculpt(0x1b222c, { metal: 0.85, glassy: 0.6, alpha: 0.96 });
      const sh = new T.Shape();
      sh.moveTo(-0.86, 0.09);
      sh.quadraticCurveTo(-0.92, 0.12, -0.88, 0.2);
      sh.lineTo(-0.74, 0.26);
      sh.lineTo(-0.46, 0.29);
      sh.quadraticCurveTo(-0.3, 0.46, -0.1, 0.48);
      sh.lineTo(0.12, 0.47);
      sh.quadraticCurveTo(0.34, 0.4, 0.5, 0.27);
      sh.lineTo(0.8, 0.22);
      sh.quadraticCurveTo(0.92, 0.18, 0.88, 0.1);
      sh.lineTo(0.74, 0.07);
      sh.lineTo(-0.72, 0.07);
      sh.closePath();
      const bodyGeo = extrudeZ(sh, 0.42, 0.02);
      g.add(new T.Mesh(bodyGeo, paint));
      g.add(
        new T.LineSegments(
          new T.EdgesGeometry(bodyGeo, 28),
          new T.LineBasicMaterial({ color: 0xf2f6fb, transparent: true, opacity: 0.35 }),
        ),
      );
      const cab = new T.Shape();
      cab.moveTo(-0.42, 0.3);
      cab.quadraticCurveTo(-0.26, 0.45, -0.08, 0.455);
      cab.lineTo(0.1, 0.445);
      cab.quadraticCurveTo(0.3, 0.38, 0.44, 0.28);
      cab.closePath();
      const cabin = new T.Mesh(extrudeZ(cab, 0.36, 0.01), glass);
      g.add(cabin);
      const tire = sculpt(0x14171c, { metal: 0.2 });
      const rimMat = sculpt(0xd0d8e2, { metal: 1 });
      for (const x of [-0.5, 0.52]) {
        for (const z of [-0.22, 0.22]) {
          const wheel = new T.Mesh(new T.CylinderGeometry(0.145, 0.145, 0.075, 28), tire);
          wheel.rotation.x = PI / 2;
          wheel.position.set(x, 0.145, z);
          const rim = new T.Mesh(new T.TorusGeometry(0.095, 0.016, 8, 28), rimMat);
          rim.position.set(x, 0.145, z + Math.sign(z) * 0.04);
          const hub = new T.Mesh(new T.CylinderGeometry(0.032, 0.032, 0.08, 14), sculpt(0xd0d8e2, { metal: 1 }));
          hub.rotation.x = PI / 2;
          hub.position.set(x, 0.145, z);
          g.add(wheel, rim, hub);
        }
      }
      const head = new T.Mesh(new T.BoxGeometry(0.025, 0.028, 0.34), glowMat(0xffffff));
      head.position.set(0.89, 0.18, 0);
      const tail = new T.Mesh(new T.BoxGeometry(0.022, 0.03, 0.34), glowMat(0xff3838));
      tail.position.set(-0.89, 0.22, 0);
      const skirt = new T.Mesh(new T.BoxGeometry(1.28, 0.016, 0.43), sculpt(0x1a1d22, { metal: 0.3 }));
      skirt.position.y = 0.062;
      g.add(head, tail, skirt);
      g.rotation.y = -0.42;
      return g;
    }
    function makeCup() {
      const g = new T.Group();
      const ceramic = sculpt(0xf4f2ee, { metal: 0.3, glow: 0.06 });
      const teal = sculpt(0xe2ddd4, { metal: 0.35, glow: 0.04 });
      const saucerPts = [[0, 0], [0.3, 0], [0.46, 0.03], [0.56, 0.07], [0.55, 0.085], [0.3, 0.05], [0, 0.045]].map(([x, y]) => new T.Vector2(x, y));
      g.add(new T.Mesh(new T.LatheGeometry(saucerPts, 48), ceramic));
      const saucerRim = new T.Mesh(new T.TorusGeometry(0.55, 0.01, 8, 64), teal);
      saucerRim.rotation.x = PI / 2;
      saucerRim.position.y = 0.07;
      g.add(saucerRim);
      const cupPts = [[0, 0.05], [0.2, 0.05], [0.24, 0.1], [0.29, 0.3], [0.31, 0.5], [0.3, 0.52], [0.27, 0.51], [0.25, 0.3], [0.2, 0.12], [0, 0.11]].map(([x, y]) => new T.Vector2(x, y));
      g.add(new T.Mesh(new T.LatheGeometry(cupPts, 48), ceramic));
      const lip = new T.Mesh(new T.TorusGeometry(0.29, 0.012, 8, 48), teal);
      lip.rotation.x = PI / 2;
      lip.position.y = 0.515;
      g.add(lip);
      const coffee = new T.Mesh(new T.CircleGeometry(0.265, 40), sculpt(0x4a2511, { metal: 0.45, glow: 0.04 }));
      coffee.rotation.x = -PI / 2;
      coffee.position.y = 0.47;
      g.add(coffee);
      const crema = new T.Mesh(new T.RingGeometry(0.2, 0.262, 48), sculpt(0x9a643a, { metal: 0.3, glow: 0.05 }));
      crema.rotation.x = -PI / 2;
      crema.position.y = 0.472;
      g.add(crema);
      const handle = new T.Mesh(new T.TorusGeometry(0.13, 0.028, 10, 32, PI * 1.25), ceramic);
      handle.position.set(0.31, 0.32, 0);
      handle.rotation.z = -PI * 0.62;
      g.add(handle);
      const steam = [];
      for (const [ox, ph] of [[-0.08, 0], [0.09, 1.7]]) {
        const curve = new T.CatmullRomCurve3([
          new T.Vector3(ox, 0.56, 0),
          new T.Vector3(ox + 0.06, 0.7, 0.01),
          new T.Vector3(ox - 0.05, 0.84, -0.01),
          new T.Vector3(ox + 0.03, 1.0, 0),
        ]);
        const wisp = new T.Mesh(new T.TubeGeometry(curve, 24, 0.014, 6, false), new T.MeshBasicMaterial({ color: 0xf5f5f5, transparent: true, depthWrite: false, opacity: 0.55 }));
        wisp.userData.phase = ph;
        g.add(wisp);
        steam.push(wisp);
      }
      g.userData.steam = steam;
      return g;
    }
    function makeFlacon() {
      const g = new T.Group();
      const glass = sculpt(0xeef3f8, { metal: 0.5, glassy: 0.8, alpha: 0.42 });
      const silver = sculpt(0xd8b263, { metal: 1 });
      const gold = sculpt(0xd8b263, { metal: 1 });
      const bodyGeo = extrudeZ(roundedRect(0.62, 0.62, 0.08), 0.34, 0.035);
      const body = new T.Mesh(bodyGeo, glass);
      body.position.y = 0.02;
      body.add(new T.LineSegments(new T.EdgesGeometry(bodyGeo, 25), new T.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.75 })));
      g.add(body);
      const core = new T.Mesh(new T.BoxGeometry(0.34, 0.36, 0.16), sculpt(0xe6be78, { metal: 0.35, glow: 0.12 }));
      core.position.y = 0.33;
      g.add(core);
      const base = new T.Mesh(new T.BoxGeometry(0.66, 0.035, 0.38), gold);
      base.position.y = 0.018;
      g.add(base);
      const neck = new T.Mesh(new T.CylinderGeometry(0.1, 0.12, 0.12, 24), silver);
      neck.position.y = 0.72;
      const collar = new T.Mesh(new T.CylinderGeometry(0.135, 0.135, 0.045, 24), gold);
      collar.position.y = 0.67;
      g.add(neck, collar);
      const cap = new T.Mesh(new T.IcosahedronGeometry(0.17, 1), sculpt(0xf2f4f8, { metal: 0.6, glassy: 0.6, alpha: 0.92 }));
      cap.scale.y = 0.85;
      cap.position.y = 0.9;
      const capRing = new T.Mesh(new T.TorusGeometry(0.15, 0.012, 8, 32), silver);
      capRing.rotation.x = PI / 2;
      capRing.position.y = 0.9;
      g.add(cap, capRing);
      return g;
    }
    function makePolish() {
      const g = new T.Group();
      const glass = sculpt(0xf1f4f8, { metal: 0.45, glassy: 0.8, alpha: 0.38 });
      const lacquer = sculpt(0xd8325c, { metal: 0.55, glow: 0.08 });
      const capMat = sculpt(0x17181d, { metal: 0.8, glow: 0.04 });
      const chrome = sculpt(0xd8dee8, { metal: 1 });
      const bottleGeo = extrudeZ(roundedRect(0.5, 0.56, 0.14), 0.4, 0.04);
      const bottle = new T.Mesh(bottleGeo, glass);
      bottle.add(new T.LineSegments(new T.EdgesGeometry(bottleGeo, 30), new T.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.7 })));
      g.add(bottle);
      const fill = new T.Mesh(extrudeZ(roundedRect(0.4, 0.44, 0.11), 0.3, 0.03), lacquer);
      fill.position.y = 0.05;
      g.add(fill);
      const neck = new T.Mesh(new T.CylinderGeometry(0.1, 0.12, 0.08, 24), glass);
      neck.position.y = 0.62;
      g.add(neck);
      const cap = new T.Mesh(new T.CylinderGeometry(0.13, 0.17, 0.5, 32), capMat);
      cap.position.y = 0.9;
      const band = new T.Mesh(new T.CylinderGeometry(0.175, 0.175, 0.05, 32), chrome);
      band.position.y = 0.67;
      const capTop = new T.Mesh(new T.CylinderGeometry(0.1, 0.13, 0.03, 32), chrome);
      capTop.position.y = 1.16;
      g.add(cap, band, capTop);
      return g;
    }
    const pinUp = new T.Vector3(0, 1, 0), pinDir = new T.Vector3();
    const makers = { teremok: makeChalet, avtopraktik: makeCoupe, coffee: makeCup, beauty: makeFlacon, gulchin: makePolish };
    for (const p of projects) {
      const flagship = p.id === "teremok";
      const group = new T.Group();
      group.position.set(p.x, 0.012, p.z);
      land.add(group);
      const color = new T.Color(p.color).convertLinearToSRGB();
      const ray = new T.Mesh(
        beamGeo,
        shader(
          { color: u(color) },
          `
      varying vec2 st;
      varying vec3 n,v;
      void main(){
        st=uv;
        vec4 mv=modelViewMatrix*vec4(position,1.);
        n=normalMatrix*normal;v=-mv.xyz;
        gl_Position=projectionMatrix*mv;
      }`,
          `
      uniform vec3 color;
      varying vec2 st;
      varying vec3 n,v;
      void main(){
        float core=pow(abs(dot(normalize(n),normalize(v))),5.);
        float fade=smoothstep(0.,.25,st.y)*(1.-smoothstep(.55,1.,st.y));
        gl_FragColor=vec4(color,(.05+.7*core)*fade);
      }`,
          additive,
        ),
      );
      ray.position.y = 0.5;
      ray.visible = false;
      group.add(ray);

      // No pedestal: the miniature floats cleanly over the map.
      const pedestal = new T.Group();
      pedestal.visible = false;

      const crystal = new T.Group();
      const gemMat = { uniforms: { glow: { value: 0 } } };
      const model = makers[p.id]();
      crystal.add(model);
      crystal.scale.setScalar(flagship ? 0.92 : p.id === "avtopraktik" ? 0.9 : 0.78);
      crystal.position.y = 0.2;
      crystal.userData.model = model;
      group.add(crystal);

      // No orbit ring, halo or radar rings: only a tiny soft contact shadow on the ground.
      const orbitPivot = new T.Group();
      orbitPivot.visible = false;
      const orbitRing = new T.Mesh(new T.BufferGeometry(), new T.MeshBasicMaterial());
      const bead = new T.Mesh(new T.BufferGeometry(), new T.MeshBasicMaterial());
      const gem = crystal;
      const halo = new T.Mesh(new T.BufferGeometry(), new T.MeshBasicMaterial());
      halo.visible = false;
      const shadowTex = (() => {
        const c = document.createElement("canvas");
        c.width = c.height = 128;
        const ctx = c.getContext("2d");
        const grd = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
        grd.addColorStop(0, "rgba(0,0,0,0.55)");
        grd.addColorStop(0.45, "rgba(0,0,0,0.28)");
        grd.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = grd;
        ctx.fillRect(0, 0, 128, 128);
        return new T.CanvasTexture(c);
      })();
      const shadow = new T.Mesh(
        new T.PlaneGeometry(1.3, 0.9),
        new T.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }),
      );
      shadow.rotation.x = -PI * 0.5;
      shadow.position.y = 0.006;
      group.add(shadow);
      // Minimalist white map-pin dot at the ground anchor + a thin stem up to the floating miniature.
      const pinDot = new T.Mesh(
        new T.SphereGeometry(0.13, 20, 14),
        new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95, depthWrite: false }),
      );
      pinDot.position.y = 0.1;
      group.add(pinDot);
      const pinStem = new T.Mesh(
        new T.CylinderGeometry(0.018, 0.03, 1, 10, 1, true),
        new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55, depthWrite: false }),
      );
      group.add(pinStem);
      const rings = [];
      p.pick = new T.Mesh(
        new T.SphereGeometry(0.95, 8, 6),
        new T.MeshBasicMaterial({ visible: false }),
      );
      p.pick.position.y = 0.6;
      p.pick.userData.pin = p.id;
      group.add(p.pick);
      anchors.push({ p, group, gem, halo, rings, ray, crystal, orbitPivot, orbitRing, bead, gemMat, flagship, pinDot, pinStem });
    }

    // A shared time parameter drives the descent and the reverse climb.
    const progress = u(0);
    screen(
      veil,
      shader(
        { progress, resolution },
        fullscreen,
        `
    uniform float progress;
    uniform vec2 resolution;
    varying vec2 st;
    ${noise}
    void main(){
      vec2 p=(st-.5)*vec2(resolution.x/resolution.y,1.);
      float r=length(p);
      float angle=atan(p.y,p.x+.00001);
      float scale=exp((.56-progress)*7.);
      float cloud=fractal(p*scale*4.+vec2(4.,progress*1.7));
      float mist=smoothstep(.24,.71,cloud+r*.19);
      float lane=hash(vec2(floor(angle*86.),8.));
      float streak=pow(max(0.,cos(angle*540.)),14.)*step(.74,lane);
      streak*=smoothstep(.08,.65,r)*pow(max(0.,sin(log(r+.05)*5.-progress*49.+lane*25.)),5.);
      vec3 rgb=mix(vec3(.22,.44,.78),vec3(.89,.97,1.),mist)+streak;
      float amount=smoothstep(.34,.55,progress)*(1.-smoothstep(.56,.78,progress));
      gl_FragColor=vec4(rgb,clamp(amount*(mist*.9+.2+streak),0.,1.));
    }`,
        { transparent: true, depthWrite: false, depthTest: false },
      ),
      0,
    );

    let density = 1,
      quality = 1,
      prevW = 0,
      prevH = 0,
      prevD = 0;
    function resize() {
      density = Math.min(window.devicePixelRatio || 1, 2) * quality;
      if (prevW === W && prevH === H && prevD === density) return;
      prevW = W;
      prevH = H;
      prevD = density;
      renderer.setPixelRatio(density);
      renderer.setSize(W, H, false);
      starGeo.setDrawRange(0, Math.min(count, Math.round((W * H) / 265)));
      dustGeo.setDrawRange(0, W < 650 ? 420 : 1000);
      resolution.value.set(W, H);
      pixels.value = density;
      camera.aspect = W / H;
    }
    function offset(cam, x, y) {
      cam.setViewOffset(W, H, W * 0.5 - x, H * 0.5 - y, W, H);
      cam.updateMatrixWorld();
    }
    function drawEarth(s) {
      const align = step(0, 0.35, s),
        approach = step(0.17, 0.68, s);
      const radius = stage.radius * (1 - 0.26 * scroll);
      const cx = mix(stage.x + (W > 880 ? (W * 0.797 - stage.x) * scroll : 0), W * 0.5, align);
      const cy = mix(stage.y + (H * 0.5 - stage.y) * scroll, H * 0.5, align);
      const focal = H / (2 * Math.tan(camera.fov * rad * 0.5));
      const base = Math.sqrt(1 + (focal / radius) ** 2);
      camera.position.set(0, 0, 1 + (base - 1) * Math.exp(-approach * 5.25));
      offset(camera, cx, cy);
      disk.value.set(cx, H - cy, focal / Math.sqrt(camera.position.z ** 2 - 1));
      const alpha = 1 - step(0.18, 0.39, s);
      intensity.value = alpha;
      globe.rotation.set(
        mix(rotX + scroll * 0.12, facingX, align),
        mix(rotY + scroll * 0.38, facingY, align),
        0,
        "XYZ",
      );
      orbits.visible = decorations.visible = alpha > 0.001;
      for (const [mat, opacity] of fade) mat.opacity = opacity * alpha;
      if (alpha > 0) {
        let j = 0;
        for (const { curve, offset } of pulses) {
          for (let i = 0; i < 9; i++) {
            const k = (time * 0.187 + offset + 1 - i * 0.006) % 1;
            curve.getPoint(k, tmp);
            trailPos.setXYZ(j, tmp.x, tmp.y, tmp.z);
            trailLight.setX(j++, Math.sin(k * PI) * (1 - i * 0.085));
          }
        }
        trailPos.needsUpdate = trailLight.needsUpdate = true;
      }
      satellites.forEach(({ mesh, circle, kind }, i) => {
        const a = i === 0 ? 3.38 + time * 0.042 : i === 1 ? 0.73 - time * 0.061 : 5.1 + time * 0.05;
        mesh.position.copy(circle(a));
        // Orient each craft along its orbit with its own attitude.
        mesh.rotation.set(
          kind === 1 ? 0.55 : 0.22,
          a + (kind === 2 ? 0.8 : kind === 1 ? -0.4 : 0.15),
          kind === 1 ? -0.35 : 0.12 + Math.sin(time * 0.3 + i) * 0.05,
        );
        mesh.scale.setScalar(Math.max(1, 230 / radius) * alpha * 1.18);
      });
      for (const { m, phase } of beacons) {
        const pulse = 0.5 + 0.5 * Math.sin(time * 4.2 + phase);
        m.material.opacity = 0.25 + 0.75 * pulse * pulse;
        m.scale.setScalar(0.8 + pulse * 0.7);
      }
      particles.rotation.y = time * 0.035 - 0.33 + mx * 0.1;
      particles.rotation.x = 0.26 + my * 0.07;
      renderer.render(sky, camera);
      tmp.copy(beaconPos).applyMatrix4(globe.matrixWorld);
      // Silhouette of the unit sphere seen from camera z: world z = 1 / zCam.
      // Stay pinned to Irkutsk until it is essentially on the limb itself.
      const limbZ = 1 / camera.position.z;
      const front = tmp.z > limbZ - 0.004;
      const vxw = tmp.x,
        vyw = tmp.y;
      tmp.project(camera);
      let bx = (tmp.x + 1) * W * 0.5,
        by = (1 - tmp.y) * H * 0.5;
      const behind = !front;
      if (behind) {
        // Irkutsk is on the far side: park the indicator on the glowing rim,
        // in the screen direction of Irkutsk, so it can still be found and tapped.
        let dx = vxw,
          dy = -vyw;
        const len = Math.hypot(dx, dy);
        if (len > 0.012) {
          rimDirX = dx / len;
          rimDirY = dy / len;
        }
        const rim = disk.value.z * 1.015;
        bx = cx + rimDirX * rim;
        by = cy + rimDirY * rim;
      } else {
        const dx = bx - cx,
          dy = by - cy,
          len = Math.hypot(dx, dy);
        if (len > 6) {
          rimDirX = dx / len;
          rimDirY = dy / len;
        }
      }
      const compactB = W <= 880;
      bx = clamp(bx, 30, W - 30);
      by = clamp(by, compactB ? 84 : 112, H - 34);
      showBeacon(bx, by, state === "orbit" && scroll < 0.08, behind);
    }

    function drawMap(s) {
      buildings();
      const box = mapBox,
        compact = W <= 880;
      const descent = step(0.55, 1, s);
      const rise = 1 - descent;
      const focal = Math.min(box.height * 0.95, W * 1.2);
      cityCam.fov = (2 * Math.atan(H / (2 * focal))) / rad;
      const phone = W <= 768;
      const parX = coarsePointer.matches || compact ? 0 : mx,
        parY = coarsePointer.matches || compact ? 0 : my;
      const pitch = mix(0.54 + (compact ? 0.24 : 0) + (phone ? 0.2 : 0) + panZ * 0.05 + parY * 0.014, 1.51, rise);
      const yaw = mix(-0.11 + panX * 0.145 + parX * 0.028, 0, rise);
      const cp = Math.cos(pitch),
        sp = Math.sin(pitch),
        sn = Math.sin(yaw),
        cs = Math.cos(yaw);
      const tx = mix(0.35 + panX, center.x, rise),
        tz = mix(1.11 + panZ, center.z, rise);
      target.set(tx, 0, tz);
      const px = clamp(box.height * 0.105, 20, 45);
      const left = box.left + 24,
        right = box.right - 24,
        top = box.top + px * 1.5 + (compact ? 17 : 36),
        bottom = box.bottom - px * 0.65 - 10;
      // Fit the projected ground footprint analytically in the free rectangle.
      // Use the nearest allowable principal point when the user pans to an edge.
      for (const { p } of anchors) {
        const x = p.x - tx,
          z = p.z - tz;
        p.lateral = x * cs - z * sn;
        p.forward = x * sn + z * cs;
      }
      let xmin, xmax, ymin, ymax, edgeL, edgeT, edgeR, edgeB;
      function fit(d) {
        xmin = ymin = Infinity;
        xmax = ymax = -Infinity;
        edgeL = edgeT = -Infinity;
        edgeR = edgeB = Infinity;
        for (const { p } of anchors) {
          const depth = d - p.forward * cp;
          if (depth < 0.1) return false;
          const x = (focal * p.lateral) / depth,
            y = (focal * p.forward * sp) / depth;
          xmin = Math.min(xmin, x);
          xmax = Math.max(xmax, x);
          ymin = Math.min(ymin, y);
          ymax = Math.max(ymax, y);
          // Perspective exaggerates vertical objects near the camera. Include
          // the raised crystals, their bob range, and their touch targets.
          const lift = 0.012 + ((px * depth) / focal) * 1.13 * (p.id === "teremok" ? 1.42 : 1.08);
          const headDepth = depth - lift * sp;
          const hx = (focal * p.lateral) / headDepth;
          const hy = (focal * (p.forward * sp - lift * cp)) / headDepth;
          const safe = Math.max(26, px * 0.77);
          // The coupe is wide and sits on the western edge; keep its nose inside the phone frame.
          const leftSafe = safe + (phone && p.id === "avtopraktik" ? 46 : 0);
          edgeL = Math.max(edgeL, box.left + leftSafe - Math.min(hx, x));
          edgeR = Math.min(edgeR, box.right - safe - Math.max(hx, x));
          edgeT = Math.max(edgeT, box.top + safe - Math.min(hy, y));
          edgeB = Math.min(edgeB, box.bottom - safe - Math.max(hy, y));
        }
        return (
          edgeL <= edgeR &&
          edgeT <= edgeB &&
          xmax - xmin <= (right - left) * 0.84 &&
          ymax - ymin <= (bottom - top) * 0.86
        );
      }
      let lo = 0.2,
        hi = 55;
      for (let i = 0; i < 13; i++) {
        const m = (lo + hi) * 0.5;
        if (fit(m)) hi = m;
        else lo = m;
      }
      fit(hi);
      const distance = hi * Math.exp(rise * 1.94);
      const baseX = (left + right - xmin - xmax) * 0.5;
      const baseY = (top + bottom - ymin - ymax) * 0.5;
      const cx = clamp(clamp(baseX - panX * box.width * 0.095, left - xmin, right - xmax), edgeL, edgeR);
      const cy = clamp(clamp(baseY - panZ * box.height * 0.083, top - ymin, bottom - ymax), edgeT, edgeB);
      cityCam.position.set(tx + distance * cp * sn, distance * sp, tz + distance * cp * cs);
      cityCam.lookAt(target);
      offset(cityCam, mix(cx, W * 0.5, rise), mix(cy, H * 0.5, rise));
      const show = step(0.68, 0.95, s);
      for (const [i, { p, group, gem, halo, rings, ray, crystal, orbitPivot, bead, gemMat, flagship, pinDot, pinStem }] of anchors.entries()) {
        const current = p === active && sheetOpen;
        const hovered = p.id === hoverPin;
        const depth = distance - p.forward * cp;
        const mobileShrink = W <= 760 ? 0.66 : 1;
        const scale = ((px * depth) / focal) * (compact ? 1.2 : 1.5) * mobileShrink * (current ? 1.16 : 1) * (hovered ? 1.1 : 1) * (pressed === p.id ? 1.06 : 1) * (flagship ? 1.12 : 1) * show;
        group.visible = scale > 0.001;
        group.scale.setScalar(scale);
        const stretch = flagship ? 1.7 : 1.4;
        ray.scale.y = stretch * (hovered || current ? 1.15 : 1);
        ray.position.y = ray.scale.y * 0.5;
        const bob = 0.11 * Math.sin(time * 1.9 + i * 1.25) + (hovered ? 0.12 : 0) + (pressed === p.id ? 0.08 : 0) + (current ? 0.06 : 0);
        {
          const breath = 0.5 + 0.5 * Math.sin(time * 2.4 + i * 1.25);
          pinDot.material.opacity = 0.72 + 0.28 * breath;
          pinDot.scale.setScalar((0.92 + 0.12 * breath) * (hovered || pressed === p.id ? 1.25 : 1));
          // On steep phone views the ground point sits under the model: nudge the pin toward the camera so it stays visible.
          const pinOff = phone ? 0.42 : 0.12;
          pinDot.position.set(sn * pinOff, 0.1, cs * pinOff);
          const stemTop = Math.max(0.3, crystal.position.y - 0.02);
          const stemBottom = 0.2;
          pinStem.position.x = sn * pinOff * 0.5;
          pinStem.position.z = cs * pinOff * 0.5;
          pinStem.quaternion.setFromUnitVectors(pinUp, pinDir.set(-sn * pinOff, stemTop - stemBottom, -cs * pinOff).normalize());
          pinStem.scale.y = Math.hypot(stemTop - stemBottom, pinOff);
          pinStem.scale.x = pinStem.scale.z = phone ? 1.5 : 1;
          pinStem.position.y = (stemTop + stemBottom) * 0.5;
          pinStem.material.opacity = hovered || pressed === p.id ? 0.8 : 0.5;
        }
        crystal.position.y = 0.2 + bob;
        // Gentle sway keeps each sculpture front toward the camera so silhouettes stay readable.
        crystal.rotation.y = Math.sin(time * 0.55 + i * 1.3) * 0.38;
        if (crystal.userData.model && crystal.userData.model.userData.chalet) {
          crystal.userData.model.rotation.y = W <= 768 ? -0.28 : -0.78;
        }
        const steam = crystal.userData.model && crystal.userData.model.userData.steam;
        if (steam) for (const w of steam) {
          const k = (time * 0.35 + w.userData.phase) % 1;
          w.position.y = k * 0.12;
          w.material.opacity = 0.25 + 0.6 * Math.sin(k * PI);
        }
        halo.position.y = crystal.position.y + 0.05;
        orbitPivot.position.y = crystal.position.y + 0.04;
        orbitPivot.rotation.y = time * (flagship ? 0.9 : 0.7) + i;
        const br = flagship ? 0.86 : 0.78;
        bead.position.set(Math.cos(time * 1.3 + i) * br, 0, Math.sin(time * 1.3 + i) * br);
        gemMat.uniforms.glow.value = (hovered ? 0.8 : 0) + (current ? 0.5 : 0);
        gem.rotation.y = 0;
        rings.forEach((ring, j) => {
          const k = (time * 0.57 + i * 0.17 + j * 0.5) % 1;
          ring.scale.setScalar(j ? 0.19 + k * 0.52 : 0.21);
          ring.material.opacity = j ? (1 - k) * 0.74 : 0.92;
        });
        if (state === "irkutsk") {
          tmp.copy(group.position).project(cityCam);
          p.base = (1 - tmp.y) * H * 0.5;
          tmp.copy(group.position);
          tmp.y += scale * (crystal.position.y + (p.id === "avtopraktik" ? 1.7 : 1.25) * crystal.scale.y);
          tmp.project(cityCam);
          p.sx = (1 + tmp.x) * W * 0.5;
          p.sy = (1 - tmp.y) * H * 0.5;
        }
      }
      if (state === "irkutsk") {
        // Full-bleed: the satellite terrain keeps rendering behind and around the
        // carousel instead of being cut off at the bottom of the map window.
        placeLabels();
      }
      renderer.render(land, cityCam);
      renderer.setScissorTest(false);
    }
    function draw(s) {
      t.value = time;
      cursor.value.set(mx, my);
      if (s < 0.55) drawEarth(s);
      else drawMap(s);
      if (s > 0.34 && s < 0.78) {
        progress.value = s;
        renderer.autoClear = false;
        renderer.render(veil, flat);
        renderer.autoClear = true;
      }
    }
    // Click / hover directly on a 3D beacon (in addition to its label and hit area).
    const raycaster = new T.Raycaster();
    const ndc = new T.Vector2();
    function pickBeacon(clientX, clientY) {
      if (state !== "irkutsk") return null;
      ndc.set((clientX / W) * 2 - 1, -(clientY / H) * 2 + 1);
      raycaster.setFromCamera(ndc, cityCam);
      const visible = anchors.filter((a) => a.group.visible);
      const hits = raycaster.intersectObjects(
        visible.map((a) => a.p.pick),
        false,
      );
      if (hits.length) return hits[0].object.userData.pin;
      const meshHits = raycaster.intersectObjects(
        visible.map((a) => a.crystal),
        true,
      );
      if (!meshHits.length) return null;
      let node = meshHits[0].object;
      while (node) {
        const found = visible.find((a) => a.crystal === node || a.group === node);
        if (found) return found.p.id;
        node = node.parent;
      }
      return null;
    }
    let tapStart = null;
    let pressed = null;
    canvas.style.pointerEvents = "none";
    const mapArea = $("#mapStage");
    mapArea.addEventListener("pointerdown", (e) => {
      tapStart = { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp };
      pressed = sheetOpen ? null : pickBeacon(e.clientX, e.clientY);
      if (pressed) requestDraw();
    });
    mapArea.addEventListener("pointerup", (e) => {
      if (!tapStart || tapStart.id !== e.pointerId) return;
      const moved = Math.hypot(e.clientX - tapStart.x, e.clientY - tapStart.y);
      tapStart = null;
      if (pressed) { pressed = null; requestDraw(); }
      if (moved > 7 || sheetOpen) return;
      const id = pickBeacon(e.clientX, e.clientY);
      if (id) openProject(id);
    });
    mapArea.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const id = sheetOpen ? null : pickBeacon(e.clientX, e.clientY);
      if (id !== hoverPin) {
        hoverPin = id;
        mapArea.style.cursor = id ? "pointer" : "";
        requestDraw();
      }
    });
    function lowerResolution() {
      // Keep the satellite map at full device resolution so streets stay sharp.
      return;
    }
    resize();
    // Compile the surface and flight effects before the first scene change.
    const prepare = () => {
      if (gl.isContextLost()) return;
      buildings();
      if (gl.getExtension("KHR_parallel_shader_compile")) {
        renderer.compileAsync(land, cityCam);
        renderer.compileAsync(veil, flat);
      } else {
        renderer.compile(land, cityCam);
        renderer.compile(veil, flat);
      }
    };
    if ("requestIdleCallback" in window) requestIdleCallback(prepare, { timeout: 1600 });
    else setTimeout(prepare, 600);
    return { draw, resize, lowerResolution };
  }

  function simpleScene() {
    body.classList.add("fallback");
    return {
      resize() {},
      lowerResolution() {},
      draw(s) {
        if (s < 0.55) showBeacon(stage.x, stage.y, state === "orbit" && scroll < 0.08);
        else if (state === "irkutsk") {
          for (const p of projects) {
            p.sx = mapBox.left + mapBox.width * (0.44 + p.x * 0.156);
            p.sy = mapBox.top + mapBox.height * (0.26 + p.z * 0.207);
            p.base = p.sy;
          }
          placeLabels();
        }
      },
    };
  }
  let slowFrames = 0;
  function requestDraw() {
    if (!frameId && !document.hidden) frameId = requestAnimationFrame(tick);
  }
  function tick(now) {
    frameId = 0;
    if (!scene || document.hidden) return;
    const delta = last ? (now - last) * 0.001 : 1 / 60;
    const dt = Math.min(0.05, delta);
    last = now;
    const quiet = reduced.matches;
    if (!quiet) {
      time += dt;
      mx = damp(mx, mouseX, 5, dt);
      my = damp(my, mouseY, 5, dt);
    }
    if (state === "diving" || state === "returning") {
      const down = state === "diving";
      route = quiet ? Number(down) : clamp(route + (down ? 1 / 2.95 : -1 / 2.6) * Math.min(0.15, delta));
      if (route >= 0.55 !== orbit.hidden) switchView(route >= 0.55);
      if (route < 0.55) {
        rotX = down ? originX : homeX;
        rotY = down ? originY : homeY;
      }
      flash.style.opacity = String(step(0.435, 0.55, route) * (1 - step(0.55, 0.676, route)));
      if (route === (down ? 1 : 0)) finish(down);
    } else if (state === "orbit" && !drag && !quiet) {
      idle += dt;
      rotX = clamp(rotX + vx * dt, -1.4, 1.4);
      rotY += vy * dt;
      vx *= Math.exp(-5.3 * dt);
      vy *= Math.exp(-5.3 * dt);
      if (idle > 6) {
        const target = homeY + 0.19 * Math.sin(time * 0.15) + mx * 0.026;
        rotY += Math.atan2(Math.sin(target - rotY), Math.cos(target - rotY)) * (1 - Math.exp(-0.55 * dt));
        rotX = damp(rotX, homeX + my * 0.017, 0.55, dt);
      }
    }
    if (!drag && !quiet) {
      aimX = clamp(aimX + panVX * dt, -2.8, 2.8);
      aimZ = clamp(aimZ + panVZ * dt, -2, 2);
      panVX *= Math.exp(-6 * dt);
      panVZ *= Math.exp(-6 * dt);
    }
    panX = quiet ? aimX : damp(panX, aimX, drag ? 16 : 5.7, dt);
    panZ = quiet ? aimZ : damp(panZ, aimZ, drag ? 16 : 5.7, dt);
    scene.draw(route);
    if (!quiet && densityCheck(delta)) scene.lowerResolution();
    if (!quiet || state === "diving" || state === "returning") requestDraw();
  }
  function densityCheck(delta) {
    if (delta > 0.021 && delta < 1) slowFrames++;
    else slowFrames = Math.max(0, slowFrames - 1);
    if (slowFrames < 44) return false;
    slowFrames = 0;
    return true;
  }
  document.addEventListener("visibilitychange", () => {
    last = 0;
    if (document.hidden) {
      cancelAnimationFrame(frameId);
      frameId = 0;
    } else requestDraw();
  });
  reduced.addEventListener("change", requestDraw);
  canvas.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    scene = simpleScene();
    requestDraw();
  });
  canvas.addEventListener("webglcontextrestored", () => start());

  // Conditions: interactive launch configurator.
  const launch = $("#launchConsole");
  if (launch) {
    const formats = all(".launch__format");
    const opts = all(".launch__opt");
    const base = {
      card: ["Одна страница: услуги, цены и контакты", "Адаптация под телефон"],
      catalog: ["Каталог услуг или работ", "Адаптация под телефон"],
      flagship: ["Индивидуальный дизайн под нишу", "Подготовка к 2ГИС и поиску", "Адаптация под телефон"],
    };
    const render = () => {
      const f = formats.find((b) => b.classList.contains("is-active")) || formats[0];
      const chosen = opts.filter((o) => o.classList.contains("is-on")).map((o) => o.dataset.opt);
      let days = Number(f.dataset.days);
      if (f.dataset.format === "card" && chosen.includes("Калькулятор стоимости")) days = 3;
      $("#launchDays").textContent = String(days);
      $("#launchDaysWord").textContent = days === 2 ? "дня" : "дня";
      $("#launchFormatName").textContent = f.querySelector("b").textContent;
      all("#launchTrack li").forEach((li, i) => li.classList.toggle("is-on", i < days));
      const items = [...base[f.dataset.format], ...chosen.filter((c) => !c.startsWith("Быстрый"))];
      $("#launchIncl").innerHTML = items.map((t) => "<li>" + t + "</li>").join("");
      const text =
        "Здравствуйте! Интересует сайт: " +
        f.querySelector("b").textContent +
        (chosen.length ? ". Опции: " + chosen.join(", ") : "") +
        ".";
      $("#launchCta").href = "https://t.me/LEVOUY?text=" + encodeURIComponent(text);
    };
    for (const b of formats)
      b.onclick = () => {
        for (const o of formats) {
          o.classList.toggle("is-active", o === b);
          o.setAttribute("aria-checked", String(o === b));
        }
        render();
      };
    for (const o of opts)
      o.onclick = () => {
        const on = o.classList.toggle("is-on");
        o.setAttribute("aria-pressed", String(on));
        render();
      };
    render();
  }

  // Contacts: live Irkutsk time + copy phone.
  const contactClock = $("#contactClock");
  if (contactClock) {
    const fmt = new Intl.DateTimeFormat("ru-RU", { timeZone: "Asia/Irkutsk", hour: "2-digit", minute: "2-digit" });
    const upd = () => (contactClock.textContent = fmt.format(new Date()));
    upd();
    setInterval(upd, 15000);
  }
  const copyBtn = $("#copyPhone");
  if (copyBtn) {
    let badgeTimer = 0;
    copyBtn.onclick = async () => {
      const phone = "+7 950 081-17-35";
      try {
        await navigator.clipboard.writeText(phone);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = phone;
        document.body.append(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      const badge = $("#copyBadge");
      badge.classList.add("is-on");
      copyBtn.textContent = "Скопировано ✓";
      clearTimeout(badgeTimer);
      badgeTimer = setTimeout(() => {
        badge.classList.remove("is-on");
        copyBtn.textContent = "Скопировать номер";
      }, 1800);
    };
  }

  async function start() {
    measure();
    trackScroll();
    const gl = canvas.getContext("webgl2", { antialias: true, alpha: false, powerPreference: "high-performance" });
    if (gl) {
      const THREE = await import("https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js").catch(
        () => null,
      );
      if (THREE) {
        body.classList.remove("fallback");
        scene = makeScene(THREE, gl);
      }
    }
    if (!scene) scene = simpleScene();
    last = 0;
    requestDraw();
  }
  start();
})();
