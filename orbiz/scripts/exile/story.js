// ===== Сюжет «Изгнанника»: цепочка заданий, диалоги, трекер цели и вступительный ролик =====
let storyState = null, storyAcc = 0, storyDialog = null;
const HERMIT = 'Старый Ивар', WARDEN = 'Хранитель Пепла';
const hero = () => player.name || nickname || 'Кай';
const tileOf = a => ({ x: Math.floor((a.x + player.w / 2) / TILE), y: Math.floor((a.y + player.h / 2) / TILE) });
const nearTile = (p, r) => { const q = tileOf(player); return Math.hypot(q.x - p.x, q.y - p.y) <= r; };
const campT = () => storyMap.camp, altarT = () => storyMap.altar;
const entryT = () => ({ x: storyMap.entrance, y: heightmap[storyMap.entrance] - 1 });

const STEPS = [
  { ch: 'Глава I · Выживание', goal: 'Добудь брёвна', need: 8, have: () => countItem('wood'), hint: 'Руби деревья: ЛКМ по стволу' },
  { ch: 'Глава I · Выживание', goal: 'Сделай верстак', done: () => countItem('bench') > 0 || nearWorkbench(), hint: 'Инвентарь (E) → крафт' },
  { ch: 'Глава I · Выживание', goal: 'Переживи первую ночь', done: s => dayCount > s.day0 && gameTime > 0.27 && gameTime < 0.5, hint: 'Построй укрытие и поставь факелы' },
  { ch: 'Глава II · Следы огня', goal: 'Найди лагерь отшельника', target: campT, near: 4, talk: 'camp' },
  { ch: 'Глава II · Следы огня', goal: 'Добудь железо для Ивара', need: 3, have: () => countItem('iron'), hint: 'Железо глубже под землёй', take: ['iron', 3] },
  { ch: 'Глава II · Следы огня', goal: 'Одолей ночных тварей', need: 6, have: s => s.kills, hint: 'Ночью они выходят сами' },
  { ch: 'Глава II · Следы огня', goal: 'Вернись к Ивару', target: campT, near: 4, talk: 'sign' },
  { ch: 'Глава III · Пепельный культ', goal: 'Найди вход в пепельные пещеры', target: entryT, near: 7 },
  { ch: 'Глава III · Пепельный культ', goal: 'Спустись к алтарю', target: altarT, near: 9, talk: 'altar' },
  { ch: 'Глава III · Пепельный культ', goal: 'Собери пепельные осколки', need: 3, have: () => countItem('ashShard'), hint: 'Их носят пепельные призраки' },
  { ch: 'Глава III · Пепельный культ', goal: 'Положи осколки на алтарь', target: altarT, near: 4, talk: 'summon' },
  { ch: 'Глава IV · Правда', goal: 'Победи Хранителя Пепла', done: s => s.warden, target: altarT },
  { ch: 'Глава IV · Правда', goal: 'Вернись к Ивару', target: campT, near: 4, talk: 'end' },
];

const TALKS = {
  intro: [[null, 'Медальон всё ещё тёплый. На нём выжжен знак, которого ты никогда не видел.'], [hero, 'Сначала — пережить эту ночь. Потом я узнаю, кто сжёг Ольховку.']],
  camp: [[HERMIT, 'Ещё один изгнанник? Не смотри так — в этих краях других не бывает.'], [HERMIT, 'Ольховка, говоришь... Сгорела? Значит, они снова проснулись.'], [hero, 'Кто — «они»? Меня обвинили в поджоге!'], [HERMIT, 'Покажи медальон... Этот знак я видел сорок лет назад. Пепельный культ.'], [HERMIT, 'Принеси три слитка железа: на кузнечном камне знак покажет, куда ведёт.']],
  sign: [[HERMIT, 'Смотри: знак горит и тянет вниз. Под землёй их алтарь.'], [HERMIT, 'Культ служит Хранителю Пепла. Раз в сорок лет он жжёт деревню и кормится страхом.'], [HERMIT, 'Иди туда, куда тянет медальон. И не мешкай ночью: его призраки уже ищут тебя.']],
  altar: [[null, 'На чёрном камне вырезано: «Три осколка пепла — и Хранитель услышит зов».'], [hero, 'Осколки носят его призраки. Значит, придётся отнять.']],
  summon: [[WARDEN, 'Маленький изгнанник. Я сжёг твой дом, а ты сам принёс мне его пепел.'], [WARDEN, 'Сгори вместе с ним!']],
  end: [[HERMIT, 'Ты вернулся, и пепел на тебе больше не тлеет. Хранитель пал.'], [HERMIT, 'В Ольховке узнают правду. А ты, похоже, нашёл здесь новый дом.'], [hero, 'Пусть так. «Изгнанник» — тоже имя. Теперь его запомнят.']],
};

function initStory() {
  storyDialog = null;
  if (network.session || !storyMap) { storyState = null; questPanel(); return; }
  if (!storyState || !Number.isInteger(storyState.step)) storyState = { step: 0, kills: 0, day0: dayCount, intro: false };
  questPanel();
}

function storyKill(e) {
  if (!storyState) return;
  if (e.type === 'ashwarden') storyState.warden = true;
  else if (storyState.step === 5) storyState.kills++;
}

function advanceStory() {
  const s = storyState, st = STEPS[s.step];
  if (st.take) removeFromInventory(st.take[0], st.take[1]);
  s.step++; s.kills = 0; s.day0 = dayCount;
  SFX.level ? SFX.level() : playSound(660, 0.2, 'triangle', 0.08);
  gainXP(40 + s.step * 15);
  if (s.step >= STEPS.length) {
    s.done = true; addToInventory('coin', 100); addToInventory('hpPot', 3); gainXP(300);
    showMsg('🏆 Путь завершён: ты стал легендой этих земель');
  } else if (STEPS[s.step].ch !== st.ch) showMsg('📜 ' + STEPS[s.step].ch);
  else showMsg('✔ ' + st.goal);
  saveRun();
}

function storyTick(dt) {
  const s = storyState;
  if (!s || s.done || network.session) return;
  if (storyDialog) { player.hurtCooldown = Math.max(player.hurtCooldown, 0.3); return; }
  storyAcc += dt; if (storyAcc < 0.25) return; storyAcc = 0;
  if (!document.body.classList.contains('playing') || creatorOpen || player.dead) return;
  if (!s.intro) { s.intro = true; return talk('intro'); }
  const st = STEPS[s.step];
  if (s.step === 11 && !s.warden && nearTile(altarT(), 14) && !enemies.some(e => e.type === 'ashwarden' && !e.dead)) summonWarden();
  let ok = st.done ? st.done(s) : st.need ? st.have(s) >= st.need : st.target ? nearTile(st.target(), st.near) : false;
  if (ok && st.talk) {
    if (st.talk === 'summon' && countItem('ashShard') < 3) { s.step = 9; return questPanel(); }
    return talk(st.talk, () => { if (st.talk === 'summon') { removeFromInventory('ashShard', 3); summonWarden(); } advanceStory(); questPanel(); });
  }
  if (ok) advanceStory();
  questPanel();
}

function summonWarden() {
  const a = altarT();
  const side = player.x / TILE < a.x ? 1 : -1;
  const e = new Enemy((a.x + side * 9 - 1) * TILE, (a.y - 3) * TILE, 'ashwarden');
  e.aggro = true; enemies.push(e); SFX.boss(); shakeCamera(5);
  for (let k = 0; k < 40; k++) addParticle(a.x * TILE, a.y * TILE, ['#ff8a3a', '#2a2024', '#ffd25a'][k % 3], 1, 9);
  showMsg('⚠️ Босс: ХРАНИТЕЛЬ ПЕПЛА');
}

// ---------- трекер цели ----------
let questEl = null;
function questPanel() {
  if (!questEl) {
    const css = document.createElement('style');
    css.textContent = `#quest{margin-top:9px;padding:8px 10px 9px;border-radius:9px;background:linear-gradient(180deg,rgba(40,28,24,.72),rgba(20,14,16,.78));border:1px solid rgba(255,160,80,.28);font-size:12px;color:#f3e6d6;max-width:240px}
#quest .qc{font-size:9.5px;letter-spacing:1.4px;text-transform:uppercase;color:#ffb36a;font-weight:800;display:flex;align-items:center;gap:6px}
#quest .qg{font-weight:800;margin-top:3px;font-size:12.5px}#quest .qh{color:#bba893;font-size:10.5px;margin-top:2px}
#quest .qb{height:4px;border-radius:3px;background:rgba(255,255,255,.12);margin-top:6px;overflow:hidden}#quest .qb i{display:block;height:100%;background:linear-gradient(90deg,#ff9a3a,#ffd25a);transition:width .3s}
#quest .qd{margin-top:5px;font-size:10.5px;color:#ffd7a8;display:flex;gap:6px;align-items:center}#quest .qd b{display:inline-block;transition:transform .2s}
#quest.flash{animation:qf .9s ease-out}@keyframes qf{0%{box-shadow:0 0 0 0 rgba(255,170,80,.7)}100%{box-shadow:0 0 0 14px rgba(255,170,80,0)}}
#storyBox{position:fixed;left:50%;bottom:118px;transform:translateX(-50%);width:min(640px,86vw);z-index:1500;background:linear-gradient(180deg,rgba(28,20,22,.95),rgba(14,10,12,.96));border:1px solid rgba(255,170,90,.35);border-radius:12px;padding:14px 18px 12px;color:#f5ebe0;font-size:15px;line-height:1.45;box-shadow:0 18px 50px rgba(0,0,0,.55);animation:sbIn .25s cubic-bezier(.2,.8,.2,1)}
#storyBox .sn{font-size:11px;letter-spacing:1.6px;text-transform:uppercase;font-weight:800;color:#ffb36a;margin-bottom:4px}#storyBox .sn.w{color:#ff6a4a}#storyBox .sn.n{color:#a9b4c8}
#storyBox .sk{float:right;font-size:10.5px;color:#a8988a;margin-top:6px}@keyframes sbIn{from{opacity:0;transform:translate(-50%,10px)}}`;
    document.head.append(css);
    questEl = document.createElement('div'); questEl.id = 'quest';
    document.getElementById('ui')?.append(questEl);
  }
  const s = storyState;
  if (!s) { questEl.style.display = storyMap || network.session ? 'none' : 'block'; if (!storyMap && !network.session) questEl.innerHTML = '<div class="qc">Сюжет</div><div class="qh">Сюжетная кампания доступна в новых мирах</div>'; return; }
  questEl.style.display = 'block';
  if (s.done) { questEl.innerHTML = '<div class="qc">✦ Легенда</div><div class="qg">Путь изгнанника пройден</div><div class="qh">Мир открыт — строй и исследуй</div>'; return; }
  const st = STEPS[s.step], key = s.step;
  let bar = '', dist = '';
  if (st.need) { const v = Math.min(st.need, st.have(s)); bar = `<div class="qb"><i style="width:${v / st.need * 100}%"></i></div>`; }
  const t = st.target?.();
  if (t) {
    const p = tileOf(player), d = Math.round(Math.hypot(t.x - p.x, t.y - p.y)), a = Math.atan2(t.y - p.y, t.x - p.x) * 180 / Math.PI;
    dist = `<div class="qd"><b style="transform:rotate(${a.toFixed(0)}deg)">➜</b>${d} м${t.y - p.y > 12 ? ' · вниз' : ''}</div>`;
  }
  const count = st.need ? ` <span style="color:#ffd25a">${Math.min(st.need, st.have(s))}/${st.need}</span>` : '';
  questEl.innerHTML = `<div class="qc">${sigilSvg(12)}${st.ch}</div><div class="qg">${st.goal}${count}</div>${st.hint ? `<div class="qh">${st.hint}</div>` : ''}${bar}${dist}`;
  if (questEl.dataset.step !== String(key)) { questEl.dataset.step = key; questEl.classList.remove('flash'); void questEl.offsetWidth; questEl.classList.add('flash'); }
}
function sigilSvg(n) { return `<svg width="${n}" height="${n}" viewBox="0 0 20 20" fill="none" stroke="#ffb36a" stroke-width="2"><circle cx="10" cy="10" r="8"/><path d="M10 3L16 14H4Z"/><path d="M10 6V17"/></svg>`; }

// ---------- диалоги ----------
function talk(id, after) {
  const lines = TALKS[id]; let i = 0, shown = 0, typer = 0;
  releaseControls(); cutsceneActive = true;
  const box = document.createElement('div'); box.id = 'storyBox'; document.body.append(box);
  storyDialog = box;
  const render = () => {
    const [who, text] = lines[i], name = typeof who === 'function' ? who() : who;
    box.innerHTML = `<div class="sn ${name === WARDEN ? 'w' : name ? '' : 'n'}">${name || '· · ·'}</div><div class="st"></div><span class="sk">E / клик — далее</span>`;
    const el = box.querySelector('.st'); shown = 0; clearInterval(typer);
    typer = setInterval(() => { shown = Math.min(text.length, shown + 2); el.textContent = text.slice(0, shown); if (shown % 6 === 0) playSound(name === WARDEN ? 120 : 520 + Math.random() * 80, 0.03, 'triangle', 0.025); if (shown >= text.length) clearInterval(typer); }, 22);
  };
  const next = e => {
    if (e.type === 'keydown' && !['e', 'E', 'у', 'У', 'Enter', ' ', 'Escape'].includes(e.key)) return;
    e.preventDefault(); e.stopPropagation();
    const text = lines[i][1];
    if (shown < text.length && e.key !== 'Escape') { shown = text.length; clearInterval(typer); box.querySelector('.st').textContent = text; return; }
    if (++i < lines.length && e.key !== 'Escape') return render();
    clearInterval(typer); removeEventListener('keydown', next, true); box.removeEventListener('pointerdown', next);
    box.remove(); storyDialog = null; cutsceneActive = false; releaseControls(); after?.();
  };
  addEventListener('keydown', next, true); box.addEventListener('pointerdown', next);
  render();
}

// ---------- мир: отшельник, алтарь, указатель ----------
function drawStoryWorld(camX, camY) {
  if (!storyMap) return;
  const time = performance.now() / 1000, s = storyState;
  const c = campT(), hx = c.x * TILE + TILE / 2 - camX, hy = (c.y + 1) * TILE - camY;
  if (hx > -60 && hx < VW + 60 && hy > -80 && hy < VH + 80 && !(s?.done && s.left)) {
    ctx.save(); ctx.translate(hx, hy); const f = player.x + player.w / 2 - camX > hx ? 1 : -1; ctx.scale(f, 1);
    const br = Math.sin(time * 1.6) * 0.8;
    ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(0, 0, 13, 3.5, 0, 0, 7); ctx.fill();
    poly([[-9, -34 + br], [9, -34 + br], [12, 0], [-12, 0]], '#5a4a3a');
    poly([[0, -34 + br], [9, -34 + br], [12, 0], [2, 0]], '#463a2e', null);
    poly([[-9, -30 + br], [0, -50 + br], [10, -30 + br], [6, -28 + br], [-6, -28 + br]], '#6a5844');
    oval(3, -36 + br, 5, 5.5, '#e0b48a', null);
    poly([[-1, -33 + br], [7, -33 + br], [5, -22 + br], [2, -24 + br]], '#e8e4dc', null);
    oval(5, -37 + br, 1, 1, '#2a1a10', null);
    seg(13, -46, 15, 0, OUT, 4); seg(13, -46, 15, 0, '#7a5630', 2.4);
    seg(8, -26 + br, 13, -28, '#5a4a3a', 4);
    ctx.restore();
    if (s && !s.done && STEPS[s.step]?.target === campT) { ctx.fillStyle = '#ffd25a'; ctx.font = 'bold 18px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('!', hx, hy - 60 + Math.sin(time * 4) * 3); }
    ctx.fillStyle = '#f3e6d6'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(HERMIT, hx, hy - 52);
  }
  const a = altarT(), ax = a.x * TILE + TILE / 2 - camX, ay = a.y * TILE - camY;
  if (ax > -120 && ax < VW + 120 && ay > -160 && ay < VH + 120) {
    const calm = s?.warden, col = calm ? '#7ad8ff' : '#ff8a3a', pulse = 0.5 + 0.5 * Math.sin(time * 2.4);
    drawGlow(ax, ay - 30, 70 + pulse * 20, col, 0.25 + pulse * 0.15);
    ctx.save(); ctx.translate(ax, ay - 34); ctx.rotate(time * 0.3); ctx.strokeStyle = col; ctx.globalAlpha = 0.55 + pulse * 0.35; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, 0, 22, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, -17); ctx.lineTo(15, 10); ctx.lineTo(-15, 10); ctx.closePath(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(0, 19); ctx.stroke();
    ctx.restore(); ctx.globalAlpha = 1;
  }
  // указатель к цели на краю экрана
  const st = s && !s.done && STEPS[s.step], t = st?.target?.();
  if (t && !storyDialog) {
    const tx = t.x * TILE + TILE / 2 - camX, ty = t.y * TILE - camY;
    if (tx < 30 || tx > VW - 30 || ty < 30 || ty > VH - 30) {
      const cx = VW / 2, cy = VH / 2, ang = Math.atan2(ty - cy, tx - cx), k = Math.min((VW / 2 - 40) / Math.abs(Math.cos(ang) || 1e-6), (VH / 2 - 50) / Math.abs(Math.sin(ang) || 1e-6));
      const px = cx + Math.cos(ang) * k, py = cy + Math.sin(ang) * k;
      ctx.save(); ctx.translate(px, py); ctx.rotate(ang); ctx.globalAlpha = 0.85 + Math.sin(time * 4) * 0.15;
      poly([[14, 0], [-6, -9], [-2, 0], [-6, 9]], '#ffb36a', 'rgba(20,10,8,.8)', 2); ctx.restore(); ctx.globalAlpha = 1;
    }
  }
}

// ---------- вступительный ролик ----------
function playIntro3() {
  cutsceneActive = true;
  return new Promise(resolve => {
    const cv = document.getElementById('cut'), c = cv.getContext('2d'), skip = document.getElementById('cutskip');
    cv.style.display = 'block'; skip.style.display = 'block'; skip.textContent = 'Пропустить  ▸  Esc';
    let W = 0, H = 0, done = false, t0 = performance.now(), raf = 0;
    const fit = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; c.imageSmoothingEnabled = true; };
    fit(); addEventListener('resize', fit);
    const finish = () => {
      if (done) return; done = true; cutsceneActive = false;
      cv.style.display = skip.style.display = 'none';
      cancelAnimationFrame(raf);
      removeEventListener('keydown', onKey, true); removeEventListener('resize', fit);
      resolve();
    };
    const onKey = e => { if (['Escape', 'Enter', ' '].includes(e.key)) { e.preventDefault(); e.stopPropagation(); finish(); } };
    addEventListener('keydown', onKey, true); skip.onclick = finish;
    const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
    const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
    const ease = v => { v = cl(v); return v * v * (3 - 2 * v); };
    const lerp = (a, b, k) => a + (b - a) * k;
    const sky = st => { const g = c.createLinearGradient(0, 0, 0, H); st.forEach(([k, col]) => g.addColorStop(k, col)); c.fillStyle = g; c.fillRect(-W, -H, W * 3, H * 3); };
    const glow = (x, y, r, col, a) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); c.save(); c.globalAlpha = a; c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); c.restore(); };
    const hills = (y, amp, f, col, off, seed) => {
      c.fillStyle = col; c.beginPath(); c.moveTo(-40, H + 40);
      for (let x = -40; x <= W + 40; x += 10) c.lineTo(x, y - (Math.sin((x + off) * f + seed) * 0.62 + Math.sin((x + off) * f * 2.2 + seed * 1.7) * 0.38) * amp);
      c.lineTo(W + 40, H + 40); c.fill();
    };
    const pine = (x, y, h, col, snow) => {
      c.fillStyle = '#2a1a10'; c.fillRect(x - h * 0.025, y - h * 0.22, h * 0.05, h * 0.22);
      c.fillStyle = col;
      for (let k = 0; k < 4; k++) {
        const w = h * (0.28 - k * 0.05), yy = y - h * (0.16 + k * 0.2);
        c.beginPath(); c.moveTo(x - w, yy); c.lineTo(x, yy - h * 0.28); c.lineTo(x + w, yy); c.closePath(); c.fill();
        if (snow) { c.fillStyle = 'rgba(230,240,255,0.85)'; c.beginPath(); c.moveTo(x - w * 0.45, yy - h * 0.08); c.lineTo(x, yy - h * 0.28); c.lineTo(x + w * 0.45, yy - h * 0.08); c.fill(); c.fillStyle = col; }
      }
    };
    const oak = (x, y, s, leaf, trunk) => {
      c.fillStyle = trunk; c.fillRect(x - 4 * s, y - 46 * s, 8 * s, 46 * s);
      c.fillStyle = leaf;
      for (const [ox, oy, r] of [[0, -62, 22], [-16, -50, 16], [16, -50, 16], [0, -46, 18], [-10, -68, 12], [11, -66, 12]]) {
        c.beginPath(); c.arc(x + ox * s, y + oy * s, r * s, 0, 7); c.fill();
      }
      c.fillStyle = 'rgba(255,255,255,0.12)';
      c.beginPath(); c.arc(x - 8 * s, y - 68 * s, 7 * s, 0, 7); c.fill();
    };
    const stars = (a, t) => {
      for (let i = 0; i < 140; i++) {
        c.globalAlpha = a * (0.25 + 0.75 * rnd(i * 3)) * (0.65 + 0.35 * Math.sin(t * 2.2 + i));
        c.fillStyle = i % 7 ? '#fff' : '#ffd8b0';
        c.fillRect(rnd(i) * W, rnd(i + 9) * H * 0.58, rnd(i + 2) > 0.92 ? 2.2 : 1.4, 1.4);
      }
      c.globalAlpha = 1;
    };
    const house = (x, y, w, h, roof, lit, burn, t) => {
      c.fillStyle = '#241814'; c.fillRect(x, y - h, w, h);
      c.fillStyle = '#3a2820'; c.fillRect(x + 4, y - h + 4, w - 8, h - 4);
      c.fillStyle = roof; c.beginPath(); c.moveTo(x - w * 0.14, y - h); c.lineTo(x + w / 2, y - h - w * 0.48); c.lineTo(x + w * 1.14, y - h); c.closePath(); c.fill();
      c.fillStyle = '#1a100c'; c.fillRect(x + w * 0.42, y - h * 0.42, w * 0.16, h * 0.42);
      const flick = 0.75 + 0.25 * Math.sin(t * 9 + x);
      c.fillStyle = lit; c.globalAlpha = flick; c.fillRect(x + w * 0.16, y - h * 0.68, w * 0.18, h * 0.24); c.fillRect(x + w * 0.66, y - h * 0.68, w * 0.18, h * 0.24); c.globalAlpha = 1;
      if (burn > 0) {
        glow(x + w / 2, y - h, 70 + burn * 40, 'rgba(255,120,40,1)', 0.28 * burn);
        for (let k = 0; k < 8; k++) {
          const fx = x + rnd(k + x) * w, fh = (18 + rnd(k * 7 + x) * 46) * burn * (0.7 + 0.3 * Math.sin(t * 13 + k));
          c.fillStyle = k % 2 ? '#ff8a2a' : '#ffd25a';
          c.beginPath(); c.moveTo(fx - 8, y - h); c.quadraticCurveTo(fx, y - h - fh, fx + 8, y - h); c.fill();
        }
      }
    };
    const person = (x, y, s, o = {}) => {
      s *= Math.max(1.15, H / 470);
      const ph = o.walk ? Math.sin(T * 8 + (o.ph || 0)) : 0;
      const bob = o.walk ? Math.abs(Math.sin(T * 8 + (o.ph || 0))) * 1.8 : 0;
      const shirt = o.shirt || (o.cloak ? (o.ash ? '#3a3236' : '#243044') : '#6a3a28');
      const pants = o.pants || '#1c1824';
      c.save(); c.translate(x, y - bob); c.scale(s * (o.flip ? -1 : 1), s);
      c.fillStyle = 'rgba(0,0,0,0.38)'; c.beginPath(); c.ellipse(0, 2, 13, 3.6, 0, 0, 7); c.fill();
      c.strokeStyle = pants; c.lineCap = 'round'; c.lineWidth = 4.2;
      c.beginPath(); c.moveTo(-3.2, -15); c.lineTo(-3.4 - ph * 5.5, 0); c.moveTo(3.2, -15); c.lineTo(3.4 + ph * 5.5, 0); c.stroke();
      c.fillStyle = '#2a1c14'; c.fillRect(-6.2 - ph * 5.5, -1.2, 5.2, 2.2); c.fillRect(1.2 + ph * 5.5, -1.2, 5.2, 2.2);
      c.fillStyle = shirt;
      c.beginPath(); c.moveTo(-8, -33); c.lineTo(8, -33); c.lineTo(o.cloak ? 12 : 7, -14); c.lineTo(o.cloak ? -12 : -7, -14); c.closePath(); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.12)'; c.fillRect(-6, -31, 3, 14);
      if (o.cloak) { c.fillStyle = o.ash ? '#2c2628' : '#1a2233'; c.beginPath(); c.moveTo(-9, -30); c.lineTo(-13, -8); c.lineTo(-6, -12); c.closePath(); c.fill(); }
      const arm = o.arm != null ? o.arm : (o.walk ? 0.7 + ph * 0.35 : 1.15);
      c.strokeStyle = o.skin || '#d2a888'; c.lineWidth = 3.2;
      c.beginPath(); c.moveTo(3, -29); c.lineTo(3 + Math.cos(arm) * 13, -29 + Math.sin(arm) * 13); c.stroke();
      c.beginPath(); c.moveTo(-3, -29); c.lineTo(-3 - Math.cos(arm) * 8, -27 + Math.sin(arm + 0.6) * 8); c.stroke();
      c.fillStyle = o.skin || '#d2a888'; c.beginPath(); c.arc(0, -39, 6.1, 0, 7); c.fill();
      c.fillStyle = o.hair || '#2a1a12'; c.beginPath(); c.arc(0, -41.2, 6.2, Math.PI, 0); c.fill();
      if (o.hood) {
        c.fillStyle = o.ash ? '#4a4044' : '#1c1824';
        c.beginPath(); c.moveTo(-8, -34); c.quadraticCurveTo(0, -52, 8, -34); c.lineTo(6, -31); c.lineTo(-6, -31); c.fill();
        c.fillStyle = o.skin || '#c4a088'; c.beginPath(); c.arc(0.4, -38.2, 3.6, 0, 7); c.fill();
      }
      c.fillStyle = o.eyes || '#1a1010'; c.fillRect(1.4, -40, 1.7, 1.6); c.fillRect(-3.2, -40, 1.7, 1.6);
      c.restore();
      const face = o.flip ? -1 : 1;
      if (o.torch) { glow(x + 16 * s * face, y - 52 * s, 42 * s, 'rgba(255,160,50,1)', 0.62 + 0.22 * Math.sin(T * 14)); c.fillStyle = '#ffcf5a'; c.beginPath(); c.arc(x + 16 * s * face, y - 52 * s, 3.6 * s, 0, 7); c.fill(); }
      if (o.lantern) { glow(x + 13 * s * face, y - 28 * s, 46 * s, 'rgba(255,210,120,1)', 0.7); c.fillStyle = '#ffe2a0'; c.fillRect(x + 10 * s * face, y - 32 * s, 5 * s, 7 * s); }
    };
    const sigil = (x, y, r, col, a) => {
      c.save(); c.globalAlpha = a; c.strokeStyle = col; c.lineWidth = Math.max(1.6, r * 0.08); c.translate(x, y); c.rotate(T * 0.18);
      c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke();
      c.beginPath(); c.moveTo(0, -r * 0.78); c.lineTo(r * 0.68, r * 0.45); c.lineTo(-r * 0.68, r * 0.45); c.closePath(); c.stroke();
      c.beginPath(); c.moveTo(0, -r * 0.42); c.lineTo(0, r * 0.84); c.stroke(); c.restore();
    };
    const motes = (n, a, col, speed) => {
      for (let i = 0; i < n; i++) {
        const y = (rnd(i + 4) * H + T * (speed + rnd(i) * 40)) % (H + 20);
        const x = rnd(i + 11) * W + Math.sin(T * 1.4 + i) * 16;
        c.fillStyle = `rgba(${col},${a * (0.35 + 0.65 * rnd(i + 2))})`;
        c.fillRect(x, y, 2.1, 2.1);
      }
    };
    const SC = [
      { d: 9.2, text: ['Ночь урожая', 'Ольховка праздновала урожай. Фонари горели до самого леса.'] },
      { d: 9.0, text: ['Пепельные', 'После полуночи из тумана вышли люди в пепельных плащах.'] },
      { d: 9.2, text: ['Обвинение', 'Наутро нашли лишь тебя — с обугленным медальоном в руке.'] },
      { d: 9.4, text: ['Изгнание', 'Ты ушёл на север. Знак на медальоне жжёт ладонь и зовёт к пепелищу.'] },
      { d: 6.4, text: null },
    ];
    let T = 0;
    const frame = now => {
      if (done) return;
      T = (now - t0) / 1000;
      let acc = 0, i = 0; while (i < SC.length - 1 && T > acc + SC[i].d) acc += SC[i++].d;
      const lt = T - acc, sc = SC[i];
      const fade = Math.min(ease(lt / 0.85), ease((sc.d - lt) / 0.8));
      const GY = H * 0.76;
      c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.fillStyle = '#05040a'; c.fillRect(0, 0, W, H);

      const zoom = i === 4 ? lerp(1.08, 1, ease(lt / 2)) : lerp(1.04, 1.12, ease(lt / sc.d));
      const panX = i === 0 ? lt * 18 : i === 1 ? lt * 10 : i === 3 ? lt * 22 : 0;
      const panY = i === 2 ? Math.sin(lt * 0.4) * 6 : 0;
      c.save();
      c.translate(W / 2, H / 2); c.scale(zoom, zoom); c.translate(-W / 2 - panX, -H / 2 + panY);

      if (i === 0) {
        sky([[0, '#070b22'], [0.45, '#1c1840'], [0.78, '#4a2a48'], [1, '#6a3a40']]);
        stars(1, T); glow(W * 0.82, H * 0.18, 90, 'rgba(255,244,210,1)', 0.4);
        c.fillStyle = '#f4ecd0'; c.beginPath(); c.arc(W * 0.82, H * 0.18, 28, 0, 7); c.fill();
        hills(GY - 78, 46, 0.0034, '#16142e', panX * 0.25, 1);
        hills(GY - 36, 28, 0.006, '#121024', panX * 0.5, 4);
        for (let k = 0; k < 6; k++) oak(W * 0.04 + k * 70 - panX * 0.2, GY + 2, 0.85, '#163024', '#1a120e');
        for (let k = 0; k < 5; k++) house(W * 0.14 + k * W * 0.16 - panX, GY, 96, 64, '#4a2820', '#ffd27a', 0, T);
        c.strokeStyle = 'rgba(30,22,24,0.95)'; c.lineWidth = 1.4;
        c.beginPath(); c.moveTo(-20, GY - 128); c.quadraticCurveTo(W / 2, GY - 78, W + 20, GY - 128); c.stroke();
        for (let k = 0; k < 16; k++) {
          const x = k / 15 * W, y = GY - 128 + Math.sin(k / 15 * Math.PI) * 28;
          const col = ['255,190,90', '255,120,90', '255,220,140'][k % 3];
          glow(x, y + 8, 18, `rgba(${col},1)`, 0.75 + 0.2 * Math.sin(T * 6 + k));
          c.fillStyle = `rgb(${col})`; c.beginPath(); c.arc(x, y + 8, 3.2, 0, 7); c.fill();
        }
        c.fillStyle = '#2a1c18'; c.fillRect(-40, GY, W + 80, H);
        c.fillStyle = '#6a4630'; c.fillRect(-40, GY, W + 80, 10);
        c.fillStyle = 'rgba(255,190,110,0.08)'; c.fillRect(-40, GY, W + 80, 28);
        const shirts = ['#8a3a32', '#2f5a48', '#3a4a78', '#7a4a22', '#5a3060', '#8a6230', '#2c4a62', '#6a3038'];
        for (let k = 0; k < 8; k++) person(W * (0.14 + k * 0.09) - panX * 0.35, GY + 8, 1.55, { walk: k % 2, ph: k, arm: k % 3 ? -0.7 : -2.2, skin: '#d2a888', shirt: shirts[k], hair: k % 2 ? '#3a2418' : '#1a120e' });
        person(W * 0.5, GY + 10, 1.9, { arm: 0.35, cloak: 1, shirt: '#2c4a6e', skin: '#e0b898', hair: '#2a1c14' });
        motes(36, 0.45, '255,210,140', 8);
      } else if (i === 1) {
        const burn = ease(cl((lt - 2.2) / 3.2));
        sky([[0, '#080814'], [0.55, burn > 0.05 ? `rgb(${40 + burn * 130},${22 + burn * 28},${36})` : '#161428'], [1, burn > 0.05 ? '#c44a28' : '#2a2238']]);
        stars(1 - burn, T);
        hills(GY - 40, 26, 0.005, '#100e18', panX * 0.4, 2);
        c.fillStyle = 'rgba(170,160,180,0.10)';
        for (let k = 0; k < 7; k++) c.fillRect(-20, GY - 28 - k * 10 + Math.sin(T + k) * 3, W + 40, 8);
        for (let k = 0; k < 5; k++) house(W * 0.08 + k * W * 0.18 - panX * 0.4, GY, 98, 66, '#2a1816', burn > 0.25 ? '#ff8a3a' : '#6a5848', cl(burn * 1.5 - k * 0.12), T);
        c.fillStyle = '#1a1012'; c.fillRect(-40, GY, W + 80, H);
        c.fillStyle = '#3a2420'; c.fillRect(-40, GY, W + 80, 8);
        for (let k = 0; k < 5; k++) person(W * 1.08 - lt * 78 - k * 70, GY + 8, 1.85, { walk: 1, ph: k, hood: 1, cloak: 1, ash: 1, eyes: '#ff8a3a', torch: k % 2 === 0, flip: 1, skin: '#c4a088', shirt: '#3a3236' });
        if (burn > 0) motes(80, burn, '255,150,60', 46);
        if (lt > 2 && lt < 3.1) glow(W * 0.5, GY - 90, 240, 'rgba(255,140,60,1)', 0.35 * (1 - Math.abs(lt - 2.55)));
      } else if (i === 2) {
        sky([[0, '#2a1214'], [0.55, '#8a4030'], [1, '#e0a060']]);
        glow(W * 0.5, GY - 10, W * 0.55, 'rgba(255,160,80,1)', 0.28);
        hills(GY - 50, 22, 0.004, '#2a1814', 20, 3);
        for (let k = 0; k < 5; k++) {
          const x = W * 0.05 + k * W * 0.19;
          c.fillStyle = '#1a1010'; c.fillRect(x, GY - 36, 74, 36); c.fillRect(x + 12, GY - 68, 8, 32); c.fillRect(x + 50, GY - 54, 6, 18);
        }
        c.fillStyle = 'rgba(70,60,60,0.32)';
        for (let k = 0; k < 5; k++) { c.beginPath(); c.ellipse(W * (0.12 + k * 0.2), GY - 130 - Math.sin(T + k) * 8, 90, 28, 0, 0, 7); c.fill(); }
        c.fillStyle = '#2a1814'; c.fillRect(-40, GY, W + 80, H);
        c.fillStyle = '#5a3828'; c.fillRect(-40, GY, W + 80, 8);
        for (let k = 0; k < 7; k++) person(W * 0.56 + k * 42, GY + 8, 1.55, { torch: k % 3 === 0, flip: 1, arm: k % 3 === 1 ? 3.4 : -0.15, skin: '#d2a888', shirt: k % 2 ? '#4a3028' : '#3a3848', hair: '#241810' });
        person(W * 0.48, GY + 10, 2.05, { flip: 1, arm: Math.PI + 0.15, cloak: 1, shirt: '#5a4030', skin: '#e0b898', hair: '#c8b8a0' });
        const hx = W * 0.26 - Math.max(0, lt - 5.2) * 36;
        person(hx, GY + 10, 1.9, { walk: lt > 5.2, flip: lt > 5.2, arm: -0.4, cloak: 1, hood: 1, shirt: '#2c4a6e', skin: '#e0b898' });
        glow(hx + 16, GY - 52, 36, 'rgba(255,120,50,1)', 0.7 + 0.25 * Math.sin(T * 5));
        sigil(hx + 16, GY - 52, 11, '#ffcf8a', 0.95);
        motes(28, 0.55, '210,200,190', 18);
      } else if (i === 3) {
        sky([[0, '#08101c'], [0.5, '#1c2840'], [1, '#6a7088']]);
        stars(0.55, T);
        glow(W * 0.86, H * 0.2, 160, 'rgba(255,110,50,1)', 0.32);
        sigil(W * 0.86, H * 0.2, 36, '#ff9a4a', 0.3 + 0.35 * ease((lt - 1.5) / 3));
        hills(GY - 86, 54, 0.0028, '#141c2c', panX * 0.2, 3);
        hills(GY - 40, 32, 0.0055, '#101824', panX * 0.45, 6);
        for (let k = 0; k < 14; k++) pine(((k * 150 - panX * 1.3) % (W + 220) + W + 220) % (W + 220) - 110, GY + 6, 100 + rnd(k) * 50, '#0c1420', 1);
        c.fillStyle = '#e4ebf6'; c.fillRect(-40, GY, W + 80, H);
        c.fillStyle = 'rgba(170,190,220,0.55)'; c.fillRect(-40, GY, W + 80, 7);
        person(W * 0.28 + lt * 16, GY + 6, 2.05, { walk: 1, cloak: 1, hood: 1, lantern: 1, shirt: '#2c4a6e', skin: '#e0b898' });
        c.fillStyle = 'rgba(255,255,255,0.9)';
        for (let k = 0; k < 180; k++) {
          const x = (rnd(k) * W - T * (90 + rnd(k + 1) * 140) - panX) % W;
          const y = (rnd(k + 5) * H + T * (36 + rnd(k + 2) * 50)) % H;
          const sz = rnd(k + 8) > 0.82 ? 3.2 : 1.8;
          c.fillRect((x + W) % W, y, sz, sz);
        }
      } else {
        sky([[0, '#07050a'], [1, '#1a0c0a']]);
        motes(90, 0.85, '255,140,60', 40);
        const a = ease(lt / 1.5);
        glow(W / 2, H * 0.44, 280, 'rgba(255,110,40,1)', 0.38 * a);
        sigil(W / 2, H * 0.42, 118, '#ff8a3a', 0.28 * a);
        c.textAlign = 'center'; c.globalAlpha = a; c.fillStyle = '#ffe9c8';
        c.font = `bold ${Math.round(Math.min(W / 9, 92))}px Georgia, serif`;
        c.fillText('ИЗГНАННИК', W / 2, H * 0.46);
        c.globalAlpha = ease((lt - 1.3) / 1.1); c.fillStyle = '#ffb36a';
        c.font = `600 ${Math.round(Math.min(W / 38, 22))}px Georgia, serif`;
        c.fillText('Узнай, кто сжёг твой дом', W / 2, H * 0.46 + 50);
        c.globalAlpha = 1;
      }
      c.restore();

      const bar = H * 0.11 * ease(cl(T / 1.1));
      c.fillStyle = '#000'; c.fillRect(0, 0, W, bar); c.fillRect(0, H - bar, W, bar);
      if (sc.text) {
        const sh = c.createLinearGradient(0, H - bar - 118, 0, H - bar);
        sh.addColorStop(0, 'rgba(0,0,0,0)'); sh.addColorStop(1, `rgba(0,0,0,${0.78 * fade})`);
        c.fillStyle = sh; c.fillRect(0, H - bar - 118, W, 118);
        const [title, line] = sc.text;
        const n = Math.floor(cl((lt - 0.55) * 28, 0, line.length));
        c.textAlign = 'center'; c.globalAlpha = fade;
        c.fillStyle = '#ffb36a'; c.font = '700 13px Trebuchet MS, sans-serif';
        c.fillText(title, W / 2, H - bar - 58);
        c.fillStyle = '#f7efe6'; c.font = `500 ${Math.round(Math.min(W / 42, 22))}px Georgia, serif`;
        c.fillText(line.slice(0, n), W / 2, H - bar - 28);
        c.globalAlpha = 1;
      }
      c.fillStyle = `rgba(0,0,0,${1 - fade})`; c.fillRect(0, 0, W, H);
      if (T > SC.reduce((s, x) => s + x.d, 0)) return finish();
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
  });
}
