'use strict';
(() => {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const coarse = matchMedia('(pointer: coarse)');
  const MAX_TILT = 3.8; // tasteful subtle perspective tilt in degrees

  // Cursor-tracking 3D tilt + specular glass sheen
  let activeTiltCard = null;
  let rafId = 0;
  let pendingEvent = null;

  function applyTilt() {
    rafId = 0;
    if (!pendingEvent || !activeTiltCard) return;
    const card = activeTiltCard;
    const rect = card.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = Math.max(0, Math.min(1, (pendingEvent.clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (pendingEvent.clientY - rect.top) / rect.height));
    card.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
    card.style.setProperty('--my', (py * 100).toFixed(1) + '%');
    if (!motion.matches && !coarse.matches) {
      const rx = ((0.5 - py) * 2 * MAX_TILT).toFixed(2);
      const ry = ((px - 0.5) * 2 * MAX_TILT).toFixed(2);
      card.style.transform = 'perspective(960px) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg) translateY(-3px)';
    }
  }

  function resetTilt(card) {
    if (!card) return;
    card.style.transform = '';
    card.style.removeProperty('--mx');
    card.style.removeProperty('--my');
  }

  document.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch' || motion.matches || coarse.matches) return;
    const card = e.target.closest('.card');
    if (card !== activeTiltCard) {
      resetTilt(activeTiltCard);
      activeTiltCard = card;
    }
    if (!card) return;
    pendingEvent = e;
    if (!rafId) rafId = requestAnimationFrame(applyTilt);
  }, { passive: true });

  document.addEventListener('pointerleave', () => {
    resetTilt(activeTiltCard);
    activeTiltCard = null;
  });

  window.addEventListener('scroll', () => {
    if (activeTiltCard) {
      resetTilt(activeTiltCard);
      activeTiltCard = null;
    }
  }, { passive: true });

  // Staggered viewport entrance for catalog cards
  const revealObserver = new IntersectionObserver(entries => {
    let delay = 0;
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const el = entry.target;
      revealObserver.unobserve(el);
      el.style.transitionDelay = delay + 'ms';
      el.classList.add('wow-visible');
      setTimeout(() => { el.style.transitionDelay = ''; }, 560 + delay);
      delay = Math.min(delay + 45, 220);
    }
  }, { rootMargin: '40px 0px', threshold: 0.05 });

  function wireReveals() {
    if (motion.matches) return;
    document.querySelectorAll('.card:not(.wow-wired)').forEach(card => {
      card.classList.add('wow-wired');
      const rect = card.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        card.classList.add('wow-visible');
      } else {
        card.classList.add('wow-reveal');
        revealObserver.observe(card);
      }
    });
  }

  const mainEl = document.querySelector('main');
  if (mainEl) {
    wireReveals();
    new MutationObserver(wireReveals).observe(mainEl, { childList: true, subtree: true });
  }
})();
