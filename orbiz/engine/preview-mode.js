'use strict';
(() => {
  const params = new URLSearchParams(location.search);
  const isPreview = params.get('launch') === 'preview' || params.get('preview') === '1';
  const isMuted = isPreview || params.get('mute') === '1';
  if (!isPreview && !isMuted) return;

  if (isPreview) {
    document.documentElement.dataset.preview = 'true';
    const style = document.createElement('style');
    style.textContent = [
      ':root[data-preview], :root[data-preview] body { overflow: hidden !important; background: #07090d !important; margin: 0 !important; padding: 0 !important; }',
      ':root[data-preview] #exitCleanPlay, :root[data-preview] #toast, :root[data-preview] #fullscreenDebug, :root[data-preview] .top, :root[data-preview] #playerError, :root[data-preview] .exit-hint, :root[data-preview] #exitHint, :root[data-preview] .clean-hint, :root[data-preview] #cleanHint, :root[data-preview] .stage-hint, :root[data-preview] .stage-viewport, :root[data-preview] #worldBar { display: none !important; opacity: 0 !important; pointer-events: none !important; }',
      ':root[data-preview] .stage-wrap.large-window { position: fixed !important; inset: 0 !important; width: 100vw !important; height: 100vh !important; margin: 0 !important; padding: 0 !important; border: 0 !important; border-radius: 0 !important; background: #07090d !important; display: flex !important; align-items: center !important; justify-content: center !important; }',
      ':root[data-preview] .large-window #gameFrame { width: 100vw !important; height: 100vh !important; max-width: none !important; max-height: none !important; border-radius: 0 !important; }',
      ':root[data-preview] .large-window #gameFrame canvas { width: 100% !important; height: 100% !important; object-fit: cover !important; }'
    ].join('\n');
    document.head.append(style);

    // Prevent fullscreen / pointer lock / activity pings during card hover preview
    try { Element.prototype.requestFullscreen = () => Promise.resolve(); } catch {}
    try { Element.prototype.requestPointerLock = () => {}; } catch {}
    window.orbizNowPlaying = () => {};
    try { HTMLElement.prototype.focus = () => {}; } catch {}
  }

  if (isMuted) {
    try {
      const OrigAudio = window.Audio;
      if (OrigAudio) {
        window.Audio = function(...args) {
          const a = new OrigAudio(...args);
          a.muted = true;
          a.volume = 0;
          return a;
        };
        window.Audio.prototype = OrigAudio.prototype;
      }
      HTMLMediaElement.prototype.play = new Proxy(HTMLMediaElement.prototype.play, {
        apply(target, thisArg, args) {
          try { thisArg.muted = true; thisArg.volume = 0; } catch {}
          return Promise.resolve();
        }
      });
    } catch {}
    try {
      for (const name of ['AudioContext', 'webkitAudioContext']) {
        const Ctx = window[name];
        if (!Ctx) continue;
        const origConnect = AudioNode.prototype.connect;
        if (!origConnect.__orbizMuted) {
          const wrapped = function(dest, ...rest) {
            if (dest && dest.context && dest === dest.context.destination) {
              const g = dest.context.createGain();
              g.gain.value = 0;
              origConnect.call(g, dest);
              return origConnect.call(this, g, ...rest);
            }
            return origConnect.call(this, dest, ...rest);
          };
          wrapped.__orbizMuted = true;
          AudioNode.prototype.connect = wrapped;
        }
      }
    } catch {}
  }

  if (isPreview) {
    window.__orbizNotifyPreviewReady = (id) => {
      try {
        requestAnimationFrame(() => requestAnimationFrame(() => {
          window.parent?.postMessage({ type: 'orbiz-preview-ready', id: id || params.get('library') || params.get('example') || '' }, '*');
        }));
      } catch {}
    };
  }
})();
