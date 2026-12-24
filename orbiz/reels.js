'use strict';
(() => {
  const clips = {
    'example-hornli': 'alpine',
    'example-district': 'district',
    'example-below': 'below'
  };
  const HOVER_DELAY = 900; // ~0.9s dwell before live gameplay launches
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const coarse = matchMedia('(pointer: coarse)');
  const cardSelector = '.card[data-kind="project"][data-asset-id]';

  let target = null;
  let timer = null;
  let activeLayer = null;
  let activeVideo = null;
  let activeFrame = null;
  let activeFallbackTimer = null;
  let activeCard = null;
  let chargeBar = null;
  let detail = null;

  // --- Detail modal video player (unchanged API for app.js) ---
  function releaseDetail() {
    if (!detail) return;
    const v = detail;
    detail = null;
    v.pause();
    v.abortLoad?.abort();
    if (v.src && v.src.startsWith('blob:')) URL.revokeObjectURL(v.src);
    v.removeAttribute('src');
    v.load();
    v.remove();
  }
  const modal = document.getElementById('dialog');
  if (modal) {
    modal.addEventListener('close', () => { if (!modal.open) releaseDetail(); });
    new MutationObserver(() => { if (detail && !detail.isConnected) releaseDetail(); })
      .observe(modal, { childList: true, subtree: true });
  }

  window.detailMovie = (preview, id) => {
    releaseDetail();
    if (!Object.hasOwn(clips, id)) return;
    const v = document.createElement('video');
    detail = v;
    v.className = 'detail-movie';
    v.controls = true;
    v.muted = true;
    v.loop = true;
    v.playsInline = true;
    v.setAttribute('aria-label', 'Нарезка игрового процесса');
    const cover = preview.querySelector('img');
    if (cover) v.poster = cover.src;
    v.onloadeddata = () => { if (v === detail) v.classList.add('loaded'); };
    v.onerror = () => { if (v === detail) releaseDetail(); };
    const clip = './engine/reel-' + clips[id] + '.mp4?v=edit2';
    v.abortLoad = new AbortController();
    const strip = document.createElement('div');
    strip.className = 'cut-strip';
    const titles = {
      alpine: ['Восхождение', 'Ледоруб', 'У обрыва'],
      district: ['Старт', 'Кольца', 'Над крышами'],
      below: ['Станция', 'Плотина', 'У воды']
    };
    titles[clips[id]].forEach((title, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = title;
      b.onclick = e => {
        e.stopPropagation();
        v.currentTime = i * 3 + 0.14;
        v.play().catch(() => {});
      };
      strip.append(b);
    });
    v.ontimeupdate = () => Array.from(strip.children).forEach((b, i) =>
      b.setAttribute('aria-pressed', String(i === Math.min(2, Math.floor(v.currentTime / 3))))
    );
    v.addEventListener('error', () => strip.remove());
    preview.append(v);
    preview.after(strip);
    if (!strip.isConnected && preview.parentNode === null) {
      queueMicrotask(() => { if (preview.isConnected && detail === v) preview.after(strip); });
    }
    const auto = !motion.matches && !navigator.connection?.saveData;
    if (!auto) v.classList.add('loaded');
    fetch(clip, { signal: v.abortLoad.signal })
      .then(r => { if (!r.ok) throw Error(); return r.blob(); })
      .then(blob => {
        if (detail !== v) return;
        v.src = URL.createObjectURL(blob);
        if (auto) v.play().catch(() => v.classList.add('loaded'));
      })
      .catch(() => { if (detail === v) { strip.remove(); releaseDetail(); } });
  };

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      detail?.pause();
      stop();
    }
  });

  // --- Card Live Gameplay Preview Engine ---
  const enabled = () =>
    !motion.matches &&
    !navigator.connection?.saveData &&
    localStorage.getItem('orbiz-reels') !== 'off';

  function clearCharge() {
    if (chargeBar) {
      chargeBar.remove();
      chargeBar = null;
    }
    if (target) target.classList.remove('preview-charging');
  }

  function stop() {
    clearTimeout(timer);
    timer = null;
    clearTimeout(activeFallbackTimer);
    activeFallbackTimer = null;
    clearCharge();
    if (activeVideo) {
      try {
        activeVideo.pause();
        activeVideo.removeAttribute('src');
        activeVideo.load();
      } catch {}
      activeVideo = null;
    }
    if (activeFrame) {
      try {
        activeFrame.src = 'about:blank';
        activeFrame.remove();
      } catch {}
      activeFrame = null;
    }
    if (activeLayer) {
      activeLayer.remove();
      activeLayer = null;
    }
    if (activeCard) {
      activeCard.classList.remove('preview-live', 'preview-charging');
      const btn = activeCard.querySelector('.touch-preview-btn');
      if (btn) btn.setAttribute('aria-pressed', 'false');
      activeCard = null;
    }
    target = null;
  }

  function createBadge(text, live) {
    const pill = document.createElement('span');
    pill.className = 'live-badge' + (live ? ' is-live' : '');
    const dot = document.createElement('i');
    dot.className = 'live-dot';
    const label = document.createElement('b');
    label.textContent = text;
    pill.append(dot, label);
    return pill;
  }

  function mountCharge(card) {
    clearCharge();
    const preview = card.querySelector('.preview');
    if (!preview) return;
    card.classList.add('preview-charging');
    const bar = document.createElement('span');
    bar.className = 'preview-charge';
    bar.setAttribute('aria-hidden', 'true');
    const fill = document.createElement('span');
    fill.className = 'preview-charge-fill';
    fill.style.setProperty('--charge-ms', HOVER_DELAY + 'ms');
    const hint = document.createElement('span');
    hint.className = 'preview-charge-hint';
    hint.textContent = 'Превью геймплея…';
    bar.append(hint, fill);
    preview.append(bar);
    chargeBar = bar;
  }

  function startVideoPreview(card, preview, id) {
    const layer = document.createElement('span');
    layer.className = 'orbiz-live-stage orbiz-live-video';
    layer.setAttribute('aria-hidden', 'true');

    const video = document.createElement('video');
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.disablePictureInPicture = true;
    video.preload = 'auto';
    video.src = './engine/reel-' + clips[id] + '.mp4?v=edit2';

    const progressTrack = document.createElement('span');
    progressTrack.className = 'orbiz-live-progress';
    const progressFill = document.createElement('i');
    progressTrack.append(progressFill);

    const badge = createBadge('LIVE · ГЕЙМПЛЕЙ', true);
    layer.append(video, badge, progressTrack);
    preview.append(layer);

    activeLayer = layer;
    activeVideo = video;
    activeCard = card;

    const markPlaying = () => {
      if (activeVideo !== video) return;
      clearCharge();
      layer.classList.add('playing');
      card.classList.add('preview-live');
    };

    video.addEventListener('playing', markPlaying);
    video.addEventListener('loadeddata', () => {
      if (activeVideo === video && !video.paused) markPlaying();
    });
    video.addEventListener('timeupdate', () => {
      if (activeVideo === video && video.duration > 0) {
        progressFill.style.transform = 'scaleX(' + Math.min(1, video.currentTime / video.duration).toFixed(4) + ')';
      }
    });
    video.addEventListener('error', () => {
      if (activeVideo !== video) return;
      // Fallback to live engine iframe if MP4 fails
      activeVideo = null;
      layer.remove();
      startEnginePreview(card, preview, id);
    });

    video.play().catch(() => {
      if (activeVideo === video) stop();
    });
  }

  function buildEnginePreviewUrl(id) {
    const base = new URL('./engine/', location.href);
    if (id === 'example-below') {
      base.searchParams.set('example', 'below');
    } else {
      base.searchParams.set('library', id);
    }
    base.searchParams.set('play', '1');
    base.searchParams.set('launch', 'preview');
    base.searchParams.set('mute', '1');
    return base.href;
  }

  function startEnginePreview(card, preview, id) {
    const layer = document.createElement('span');
    layer.className = 'orbiz-live-stage orbiz-live-engine';
    layer.setAttribute('aria-hidden', 'true');

    const iframe = document.createElement('iframe');
    iframe.className = 'live-engine-frame';
    iframe.title = 'Живой предпросмотр геймплея';
    iframe.setAttribute('tabindex', '-1');
    iframe.setAttribute('loading', 'eager');
    iframe.setAttribute('sandbox', 'allow-scripts allow-same-origin');
    iframe.setAttribute('allow', 'autoplay');
    iframe.src = buildEnginePreviewUrl(id);

    const badge = createBadge('LIVE · ГЕЙМПЛЕЙ', true);
    layer.append(iframe, badge);
    preview.append(layer);

    activeLayer = layer;
    activeFrame = iframe;
    activeCard = card;

    const reveal = () => {
      if (activeFrame !== iframe) return;
      clearTimeout(activeFallbackTimer);
      clearCharge();
      layer.classList.add('playing');
      card.classList.add('preview-live');
    };

    iframe.addEventListener('load', () => {
      if (activeFrame !== iframe) return;
      activeFallbackTimer = setTimeout(reveal, 950);
    });
    iframe.addEventListener('error', () => {
      if (activeFrame === iframe) stop();
    });
    // Safety fallback if postMessage doesn't arrive
    activeFallbackTimer = setTimeout(reveal, 2200);
  }

  window.addEventListener('message', e => {
    if (!activeFrame || !activeCard) return;
    if (e.source !== activeFrame.contentWindow) return;
    if (e.data && e.data.type === 'orbiz-preview-ready') {
      clearTimeout(activeFallbackTimer);
      clearCharge();
      activeLayer?.classList.add('playing');
      activeCard.classList.add('preview-live');
    }
  });

  function launchPreview(card, force = false) {
    const preview = card?.querySelector('.preview');
    if (!preview?.isConnected || document.hidden || modal?.open) return stop();
    if (!force && (!card.matches(':hover') || !enabled())) return stop();
    const id = card.dataset.assetId;
    if (!id) return stop();

    const btn = card.querySelector('.touch-preview-btn');
    if (btn) btn.setAttribute('aria-pressed', 'true');

    if (Object.hasOwn(clips, id)) {
      startVideoPreview(card, preview, id);
    } else {
      startEnginePreview(card, preview, id);
    }
  }

  // Desktop hover (0.9s dwell)
  document.addEventListener('pointerover', e => {
    if (e.pointerType === 'touch' || !enabled()) return;
    const card = e.target.closest(cardSelector);
    if (!card) return;
    if (card === target || card === activeCard) return;
    stop();
    target = card;
    mountCharge(card);
    timer = setTimeout(() => launchPreview(card, false), HOVER_DELAY);
  });

  document.addEventListener('pointerout', e => {
    const current = target || activeCard;
    if (!current) return;
    if (!current.contains(e.relatedTarget)) stop();
  });

  // Mobile / touch preview button injection
  function decorateTouchButtons() {
    document.querySelectorAll(cardSelector).forEach(card => {
      if (card.querySelector('.touch-preview-btn')) return;
      const preview = card.querySelector('.preview');
      if (!preview) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'touch-preview-btn';
      btn.setAttribute('aria-pressed', 'false');
      btn.setAttribute('aria-label', 'Предпросмотр геймплея');
      btn.title = 'Посмотреть геймплей';
      btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4" fill="currentColor" stroke="none"/></svg><span>Превью</span>';
      btn.addEventListener('click', ev => {
        ev.preventDefault();
        ev.stopPropagation();
        if (activeCard === card) {
          stop();
        } else {
          stop();
          target = card;
          launchPreview(card, true);
        }
      });
      card.append(btn);
    });
  }

  const mainEl = document.querySelector('main');
  if (mainEl) {
    decorateTouchButtons();
    new MutationObserver(() => {
      if ((target && !target.isConnected) || (activeCard && !activeCard.isConnected)) stop();
      decorateTouchButtons();
    }).observe(mainEl, { childList: true, subtree: true });
  }

  // Instant cleanup on scroll, click, blur, Escape, reduced-motion change
  let lastScrollY = window.scrollY;
  window.addEventListener('scroll', () => {
    if (Math.abs(window.scrollY - lastScrollY) > 18) {
      lastScrollY = window.scrollY;
      if (target || activeCard) stop();
    }
  }, { passive: true });

  document.addEventListener('pointerdown', e => {
    if (e.target.closest('.touch-preview-btn')) return;
    if (target || activeCard) stop();
  }, true);

  window.addEventListener('blur', () => { if (activeFrame && document.activeElement === activeFrame) return; stop(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') stop(); });
  motion.addEventListener('change', stop);
  coarse.addEventListener('change', () => {});
})();

function reelPreference() {
  const label = document.createElement('label');
  const input = document.createElement('input');
  input.type = 'checkbox';
  input.checked = localStorage.getItem('orbiz-reels') !== 'off';
  input.onchange = () => localStorage.setItem('orbiz-reels', input.checked ? 'on' : 'off');
  label.className = 'reel-setting';
  label.append(input, 'Показывать живой геймплей при наведении');
  return label;
}
