'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const clips = { hornli: 'alpine', district: 'district', below: 'below' };
  const shortNames = { hornli: 'Маттерхорн', district: 'FPV · Квартал', below: 'Ниже отметки' };

  /* ---------- 1. Hero «Игра дня» with live MP4 background ---------- */
  const welcome = $('welcome');
  let heroVideo = null;
  let heroLive = null;
  function setupHero() {
    if (!welcome || welcome.querySelector('.hero-live')) return;
    heroLive = document.createElement('div');
    heroLive.className = 'hero-live';
    heroLive.setAttribute('aria-hidden', 'true');
    heroVideo = document.createElement('video');
    heroVideo.muted = true;
    heroVideo.defaultMuted = true;
    heroVideo.loop = true;
    heroVideo.playsInline = true;
    heroVideo.preload = 'metadata';
    heroVideo.disablePictureInPicture = true;
    heroVideo.setAttribute('muted', '');
    heroVideo.setAttribute('playsinline', '');
    heroVideo.tabIndex = -1;
    const shade = document.createElement('div');
    shade.className = 'hero-live-shade';
    const liveTag = document.createElement('span');
    liveTag.className = 'hero-live-tag';
    liveTag.innerHTML = '<i></i><b>LIVE · ГЕЙМПЛЕЙ</b>';
    heroLive.append(heroVideo, shade, liveTag);
    welcome.prepend(heroLive);
    welcome.classList.add('day-hero');

    const day = document.createElement('span');
    day.className = 'day-badge';
    day.textContent = 'Игра дня';
    $('gameKicker')?.prepend(day);

    syncHero();
    new MutationObserver(syncHero).observe(welcome, { attributes: true, attributeFilter: ['data-scene', 'hidden', 'class'] });
    new MutationObserver(decorateTabs).observe($('sceneTabs'), { childList: true });
    decorateTabs();
    document.addEventListener('visibilitychange', () => {
      if (!heroVideo) return;
      if (document.hidden) heroVideo.pause();
      else if (heroWanted()) heroVideo.play().catch(() => {});
    });
    motion.addEventListener('change', syncHero);
  }

  function heroWanted() {
    return welcome && !welcome.hidden && !motion.matches && !navigator.connection?.saveData && !document.hidden;
  }

  function syncHero() {
    if (!welcome || !heroVideo) return;
    const scene = welcome.dataset.scene || 'hornli';
    const clip = clips[scene] || 'alpine';
    const src = './engine/reel-' + clip + '.mp4?v=edit2';
    if (heroVideo.dataset.clip !== clip) {
      heroVideo.dataset.clip = clip;
      heroLive.classList.remove('ready');
      const still = $('islandStill')?.getAttribute('src');
      if (still) heroVideo.poster = still;
      if (motion.matches || navigator.connection?.saveData) {
        heroVideo.removeAttribute('src');
      } else {
        heroVideo.src = src;
      }
    }
    if (heroWanted()) {
      heroVideo.play().then(() => heroLive.classList.add('ready')).catch(() => {});
    } else {
      heroVideo.pause();
    }
    decorateTabs();
  }
  if (heroVideo === null) {
    // mark ready when frames arrive
  }

  function decorateTabs() {
    const tabs = $('sceneTabs');
    if (!tabs) return;
    [...tabs.children].forEach((tab, i) => {
      if (tab.querySelector('.scene-pill-name')) return;
      const key = Object.keys(shortNames)[i];
      const name = document.createElement('span');
      name.className = 'scene-pill-name';
      name.textContent = shortNames[key] || tab.getAttribute('aria-label') || '';
      tab.append(name);
      tab.classList.add('scene-pill');
    });
  }

  /* ---------- 2. Ambient glow ---------- */
  const glow = document.createElement('div');
  glow.id = 'ambientGlow';
  glow.setAttribute('aria-hidden', 'true');
  glow.innerHTML = '<i class="ambient-a"></i><i class="ambient-b"></i>';
  document.body.prepend(glow);
  let flip = false;
  const colorCache = new Map();

  function dominantColor(img) {
    const key = img.currentSrc || img.src;
    if (colorCache.has(key)) return colorCache.get(key);
    let result = null;
    try {
      const c = document.createElement('canvas');
      c.width = 24; c.height = 16;
      const ctx = c.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(img, 0, 0, 24, 16);
      const d = ctx.getImageData(0, 0, 24, 16).data;
      let best = null, bestScore = -1, ar = 0, ag = 0, ab = 0, n = 0;
      for (let i = 0; i < d.length; i += 4) {
        const r = d[i], g = d[i + 1], b = d[i + 2];
        const max = Math.max(r, g, b), min = Math.min(r, g, b);
        const sat = max ? (max - min) / max : 0;
        const light = max / 255;
        ar += r; ag += g; ab += b; n++;
        const score = sat * 1.4 + light * 0.6;
        if (light > 0.18 && score > bestScore) { bestScore = score; best = [r, g, b]; }
      }
      if (!best) best = [ar / n, ag / n, ab / n];
      // lift very dark colors so the glow stays visible on the dark page
      const m = Math.max(...best);
      if (m < 120) best = best.map(v => Math.min(255, v * (150 / Math.max(m, 1))));
      result = best.map(v => Math.round(v)).join(' ');
    } catch { result = null; }
    colorCache.set(key, result);
    return result;
  }

  function setGlow(card) {
    const img = card?.querySelector('.preview img');
    const rect = card.getBoundingClientRect();
    const color = img && img.complete && img.naturalWidth ? dominantColor(img) : null;
    const x = ((rect.left + rect.width / 2) / innerWidth * 100).toFixed(1) + '%';
    const y = ((rect.top + rect.height / 3) / innerHeight * 100).toFixed(1) + '%';
    const next = glow.querySelector(flip ? '.ambient-a' : '.ambient-b');
    const prev = glow.querySelector(flip ? '.ambient-b' : '.ambient-a');
    flip = !flip;
    next.style.setProperty('--gx', x);
    next.style.setProperty('--gy', y);
    next.style.setProperty('--gc', color || '232 199 148');
    next.classList.add('on');
    prev.classList.remove('on');
    glow.classList.add('active');
    document.documentElement.style.setProperty('--ambient-accent', 'rgb(' + (color || '232 199 148') + ')');
  }
  function clearGlow() {
    glow.querySelectorAll('i').forEach(i => i.classList.remove('on'));
  }
  let glowCard = null;
  document.addEventListener('pointerover', e => {
    if (e.pointerType === 'touch') return;
    const card = e.target.closest?.('.card');
    if (card === glowCard) return;
    glowCard = card;
    if (card) setGlow(card); else clearGlow();
  }, { passive: true });
  document.addEventListener('pointerleave', () => { glowCard = null; clearGlow(); });
  document.addEventListener('focusin', e => {
    const card = e.target.closest?.('.card');
    if (card) setGlow(card);
  });

  /* ---------- 3/5. Section markers for Bento & carousels ---------- */
  function markSections() {
    $('featured')?.classList.add('bento');
  }

  /* ---------- Card preview posters: expose accent for hover border ---------- */
  function boot() {
    setupHero();
    markSections();
    if (heroVideo) {
      heroVideo.addEventListener('playing', () => heroLive.classList.add('ready'));
      heroVideo.addEventListener('loadeddata', () => { if (!heroVideo.paused) heroLive.classList.add('ready'); });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
