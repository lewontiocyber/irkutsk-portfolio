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
    cv.style.display = 'block'; skip.style.display = 'block'; skip.textContent = 'Пропустить ▸ (Esc)';
    let W = 0, H = 0, done = false, t0 = performance.now();
    const fit = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; }; fit(); addEventListener('resize', fit);
    const finish = () => { if (done) return; done = true; cutsceneActive = false; cv.style.display = skip.style.display = 'none'; removeEventListener('keydown', onKey, true); removeEventListener('resize', fit); resolve(); };
    const onKey = e => { if (['Escape', 'Enter', ' '].includes(e.key)) { e.preventDefault(); e.stopPropagation(); finish(); } };
    addEventListener('keydown', onKey, true); skip.onclick = finish;
    const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
    const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ease = v => v * v * (3 - 2 * v);
    const sky = st => { const g = c.createLinearGradient(0, 0, 0, H); st.forEach(([k, col]) => g.addColorStop(k, col)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
    const glow = (x, y, r, col, a) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); c.globalAlpha = a; c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); c.globalAlpha = 1; };
    const hills = (y, amp, f, col, off, seed) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W + 8; x += 8) c.lineTo(x, y - (Math.sin((x + off) * f + seed) * 0.6 + Math.sin((x + off) * f * 2.3 + seed * 2) * 0.4) * amp); c.lineTo(W, H); c.fill(); };
    const pine = (x, y, h, col) => { c.fillStyle = col; c.fillRect(x - h * 0.03, y - h * 0.25, h * 0.06, h * 0.25); for (let k = 0; k < 4; k++) { const w = h * (0.3 - k * 0.06), yy = y - h * (0.2 + k * 0.2); c.beginPath(); c.moveTo(x - w, yy); c.lineTo(x, yy - h * 0.32); c.lineTo(x + w, yy); c.fill(); } };
    const stars = (a) => { c.fillStyle = '#fff'; for (let i = 0; i < 160; i++) { c.globalAlpha = a * (0.3 + 0.7 * rnd(i * 3)) * (0.7 + 0.3 * Math.sin(T * 2 + i)); c.fillRect(rnd(i) * W, rnd(i + 9) * H * 0.55, 1.6, 1.6); } c.globalAlpha = 1; };
    const house = (x, y, w, h, roof, lit, burn) => {
      c.fillStyle = '#2a1e1a'; c.fillRect(x, y - h, w, h);
      c.fillStyle = roof; c.beginPath(); c.moveTo(x - w * 0.12, y - h); c.lineTo(x + w / 2, y - h - w * 0.45); c.lineTo(x + w * 1.12, y - h); c.fill();
      c.fillStyle = lit; c.fillRect(x + w * 0.2, y - h * 0.65, w * 0.18, h * 0.26); c.fillRect(x + w * 0.62, y - h * 0.65, w * 0.18, h * 0.26);
      if (burn > 0) for (let k = 0; k < 9; k++) { const fx = x + rnd(k + x) * w, fh = (20 + rnd(k * 7 + x) * 40) * burn * (0.7 + 0.3 * Math.sin(T * 12 + k)); c.fillStyle = k % 2 ? '#ff8a2a' : '#ffd25a'; c.beginPath(); c.moveTo(fx - 9, y - h - w * 0.2 * rnd(k)); c.quadraticCurveTo(fx, y - h - fh - w * 0.25, fx + 9, y - h - w * 0.2 * rnd(k)); c.fill(); }
    };
    const person = (x, y, s, col, o = {}) => {
      s *= Math.max(1, H / 480);
      const ph = o.walk ? Math.sin(T * 7 + (o.ph || 0)) : 0;
      c.save(); c.translate(x, y); c.scale(s * (o.flip ? -1 : 1), s); c.strokeStyle = col; c.lineCap = 'round';
      c.lineWidth = 3.4; c.beginPath(); c.moveTo(-2, -14); c.lineTo(-2 - ph * 4, 0); c.moveTo(2, -14); c.lineTo(2 + ph * 4, 0); c.stroke();
      c.fillStyle = col; c.beginPath(); c.moveTo(-6, -30); c.lineTo(6, -30); c.lineTo(o.cloak ? 9 : 5, -12); c.lineTo(o.cloak ? -9 : -5, -12); c.fill();
      c.beginPath(); c.arc(0, -35, 5, 0, 7); c.fill();
      if (o.hood) { c.beginPath(); c.moveTo(-6, -32); c.lineTo(0, -45); c.lineTo(6, -32); c.fill(); }
      if (o.eyes) { c.fillStyle = o.eyes; c.fillRect(1, -37, 2, 1.6); c.fillRect(-2.5, -37, 2, 1.6); }
      if (o.arm != null) { c.lineWidth = 3; c.beginPath(); c.moveTo(0, -27); c.lineTo(Math.cos(o.arm) * 13, -27 + Math.sin(o.arm) * 13); c.stroke(); }
      if (o.torch) { c.restore(); glow(x + 12 * s * (o.flip ? -1 : 1), y - 44 * s, 26 * s, 'rgba(255,170,60,1)', 0.5 + 0.2 * Math.sin(T * 14)); c.fillStyle = '#ffcf5a'; c.beginPath(); c.arc(x + 12 * s * (o.flip ? -1 : 1), y - 44 * s, 3 * s, 0, 7); c.fill(); return; }
      if (o.lantern) { c.restore(); glow(x + 9 * s * (o.flip ? -1 : 1), y - 22 * s, 30 * s, 'rgba(255,210,120,1)', 0.55); return; }
      c.restore();
    };
    const sigil = (x, y, r, col, a) => { c.save(); c.globalAlpha = a; c.strokeStyle = col; c.lineWidth = Math.max(1.5, r * 0.09); c.translate(x, y); c.rotate(T * 0.25); c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); c.beginPath(); c.moveTo(0, -r * 0.78); c.lineTo(r * 0.68, r * 0.45); c.lineTo(-r * 0.68, r * 0.45); c.closePath(); c.stroke(); c.beginPath(); c.moveTo(0, -r * 0.45); c.lineTo(0, r * 0.86); c.stroke(); c.restore(); };
    const embers = (n, a, col = '255,150,60') => { for (let i = 0; i < n; i++) { const y = H - ((rnd(i) * H + T * (30 + rnd(i + 3) * 60)) % (H * 1.1)), x = rnd(i + 7) * W + Math.sin(T + i) * 20; c.fillStyle = `rgba(${col},${a * (0.4 + 0.6 * rnd(i + 2))})`; c.fillRect(x, y, 2.2, 2.2); } };
    const SC = [
      { d: 8, text: ['НОЧЬ УРОЖАЯ', 'Ольховка праздновала урожай. Фонари горели до самого леса.'] },
      { d: 8, text: ['ПЕПЕЛЬНЫЕ', 'После полуночи из тумана вышли люди в пепельных плащах.'] },
      { d: 8.5, text: ['ОБВИНЕНИЕ', 'Наутро нашли лишь тебя — с обугленным медальоном в руке.'] },
      { d: 8.5, text: ['ИЗГНАНИЕ', 'Ты ушёл на север. Знак на медальоне жжёт ладонь и зовёт к пепелищу.'] },
      { d: 6, text: null },
    ];
    let T = 0;
    const frame = now => {
      if (done) return;
      T = (now - t0) / 1000;
      let acc = 0, i = 0; while (i < SC.length - 1 && T > acc + SC[i].d) acc += SC[i++].d;
      const lt = T - acc, sc = SC[i], fade = Math.min(cl(lt / 0.9), cl((sc.d - lt) / 0.9)), GY = H * 0.74, pan = lt * 14;
      c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.fillStyle = '#000'; c.fillRect(0, 0, W, H);
      if (i === 0) {
        sky([[0, '#0b1230'], [0.6, '#2a2450'], [1, '#4a3050']]); stars(1); glow(W * 0.8, H * 0.2, 60, 'rgba(255,250,220,1)', 0.35); c.fillStyle = '#f6eed2'; c.beginPath(); c.arc(W * 0.8, H * 0.2, 26, 0, 7); c.fill();
        hills(GY - 60, 40, 0.004, '#1c1a3a', pan * 0.3, 1); hills(GY - 20, 26, 0.007, '#151430', pan * 0.6, 4);
        for (let k = 0; k < 5; k++) house(W * 0.12 + k * W * 0.17 - pan, GY, 90, 60, '#3a2420', '#ffcf6a', 0);
        c.strokeStyle = 'rgba(40,30,30,.9)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(0, GY - 120); c.quadraticCurveTo(W / 2, GY - 70, W, GY - 120); c.stroke();
        for (let k = 0; k < 18; k++) { const x = k / 17 * W, y = GY - 120 + Math.sin(k / 17 * Math.PI) * 25; glow(x, y + 6, 14, ['rgba(255,190,90,1)', 'rgba(255,120,90,1)', 'rgba(255,230,140,1)'][k % 3], 0.8); }
        c.fillStyle = '#0d0a14'; c.fillRect(0, GY, W, H - GY);
        for (let k = 0; k < 7; k++) person(W * (0.2 + k * 0.1) - pan * 0.5, GY, 1.4, '#0d0a14', { walk: k % 2, ph: k, arm: k % 3 ? -1 : -2.2 });
        person(W * 0.55, GY, 1.6, '#1a1424', { arm: 0.6 });
      } else if (i === 1) {
        const burn = cl((lt - 2.5) / 3);
        sky([[0, '#0a0a1a'], [0.6, burn > 0 ? `rgb(${60 + burn * 120},${30 + burn * 20},40)` : '#1c1a30'], [1, burn > 0 ? '#c04a2a' : '#2a2440']]); stars(1 - burn);
        hills(GY - 30, 24, 0.006, '#120e1c', pan * 0.4, 2);
        for (let k = 0; k < 5; k++) house(W * 0.08 + k * W * 0.17 - pan * 0.3, GY, 90, 60, '#2a1a18', burn > 0.3 ? '#ff7a2a' : '#5a4a3a', cl(burn * 1.6 - k * 0.15));
        c.fillStyle = 'rgba(160,150,170,.12)'; for (let k = 0; k < 6; k++) c.fillRect(0, GY - 20 - k * 9, W, 6);
        c.fillStyle = '#08060c'; c.fillRect(0, GY, W, H - GY);
        for (let k = 0; k < 4; k++) person(W * 1.05 - lt * 70 - k * 60, GY, 1.6, '#16121a', { walk: 1, ph: k, hood: 1, cloak: 1, eyes: '#ff8a3a', torch: k % 2 === 0, flip: 1 });
        if (burn > 0) embers(90, burn);
        if (lt > 2.2 && lt < 3.2) glow(W * 0.5, GY - 80, 200, 'rgba(255,140,60,1)', 0.3 * (1 - Math.abs(lt - 2.7) * 2));
      } else if (i === 2) {
        sky([[0, '#3a1a1a'], [0.7, '#a0503a'], [1, '#e0a060']]);
        glow(W * 0.5, GY - 20, W * 0.6, 'rgba(255,160,80,1)', 0.25);
        for (let k = 0; k < 5; k++) { const x = W * 0.06 + k * W * 0.19; c.fillStyle = '#1a1010'; c.fillRect(x, GY - 40, 70, 40); c.fillRect(x + 10, GY - 70, 8, 30); c.fillRect(x + 48, GY - 58, 6, 18); }
        c.fillStyle = 'rgba(80,70,70,.35)'; for (let k = 0; k < 4; k++) { c.beginPath(); c.ellipse(W * (0.15 + k * 0.25), GY - 120 - Math.sin(T + k) * 10, 80, 30, 0, 0, 7); c.fill(); }
        c.fillStyle = '#140c0c'; c.fillRect(0, GY, W, H - GY);
        for (let k = 0; k < 9; k++) person(W * 0.55 + k * 34 + Math.sin(k) * 8, GY, 1.5 + rnd(k) * 0.2, '#120a0a', { torch: k % 3 === 0, flip: 1, arm: k % 3 === 1 ? 3.6 : null });
        person(W * 0.5, GY, 1.9, '#1a0c0c', { flip: 1, arm: Math.PI + 0.25, cloak: 1 });
        person(W * 0.3 - Math.max(0, lt - 5) * 30, GY, 1.6, '#24161a', { walk: lt > 5 ? 1 : 0, flip: lt > 5 ? 1 : 0, arm: -0.4 });
        const mx = W * 0.3 - Math.max(0, lt - 5) * 30 + 10, my = GY - 44;
        glow(mx, my, 26, 'rgba(255,120,50,1)', 0.6 + 0.3 * Math.sin(T * 5)); sigil(mx, my, 6, '#ffcf8a', 0.95);
        embers(30, 0.6, '200,190,180');
      } else if (i === 3) {
        sky([[0, '#0c1424'], [0.65, '#2a3450'], [1, '#5a5a70']]); stars(0.6);
        glow(W * 0.85, GY - 90, 180, 'rgba(255,110,50,1)', 0.35 + 0.1 * Math.sin(T * 2)); sigil(W * 0.85, H * 0.22, 40, '#ff9a4a', 0.35 + 0.25 * cl((lt - 2) / 3));
        hills(GY - 70, 50, 0.003, '#1a2034', pan * 0.2, 3); hills(GY - 30, 30, 0.006, '#141a2a', pan * 0.5, 6);
        for (let k = 0; k < 16; k++) pine(((k * 140 - pan * 1.4) % (W + 200) + W + 200) % (W + 200) - 100, GY + 4, 90 + rnd(k) * 60, '#0c1220');
        c.fillStyle = '#dfe6f4'; c.fillRect(0, GY, W, H - GY); c.fillStyle = 'rgba(160,180,210,.5)'; c.fillRect(0, GY, W, 6);
        person(W * 0.3 + lt * 8, GY, 1.7, '#1a1e2c', { walk: 1, cloak: 1, hood: 1, lantern: 1 });
        c.fillStyle = 'rgba(255,255,255,.8)'; for (let k = 0; k < 140; k++) { const x = (rnd(k) * W - T * (120 + rnd(k + 1) * 160)) % W, y = (rnd(k + 5) * H + T * (40 + rnd(k + 2) * 60)) % H; c.fillRect((x + W) % W, y, 2, 2); }
      } else {
        sky([[0, '#08060c'], [1, '#1a0c0a']]); embers(160, 0.9);
        const a = cl(lt / 1.6);
        glow(W / 2, H * 0.45, 260, 'rgba(255,110,40,1)', 0.35 * a);
        sigil(W / 2, H * 0.45 - 4, 120, '#ff8a3a', 0.25 * a);
        c.textAlign = 'center'; c.globalAlpha = a; c.fillStyle = '#ffe9c8'; c.font = `bold ${Math.round(Math.min(W / 9, 96))}px Georgia,serif`;
        c.fillText('ИЗГНАННИК', W / 2, H * 0.47); c.globalAlpha = cl((lt - 1.4) / 1.2); c.fillStyle = '#ffb36a'; c.font = `600 ${Math.round(Math.min(W / 40, 22))}px sans-serif`;
        c.fillText('Узнай, кто сжёг твой дом', W / 2, H * 0.47 + 52); c.globalAlpha = 1;
      }
      const bar = H * 0.1 * ease(cl(T / 1.2)); c.fillStyle = '#000'; c.fillRect(0, 0, W, bar); c.fillRect(0, H - bar, W, bar);
      if (sc.text) {
        const sh = c.createLinearGradient(0, H - bar - 100, 0, H - bar); sh.addColorStop(0, 'rgba(0,0,0,0)'); sh.addColorStop(1, `rgba(0,0,0,${0.7 * fade})`); c.fillStyle = sh; c.fillRect(0, H - bar - 100, W, 100);
        const [title, line] = sc.text, n = Math.floor(cl((lt - 0.6) * 34, 0, line.length));
        c.textAlign = 'center'; c.globalAlpha = fade; c.fillStyle = '#ffb36a'; c.font = '800 12px sans-serif'; c.fillText(title.split('').join(' '), W / 2, H - bar - 56);
        c.fillStyle = '#f5ebe0'; c.font = `500 ${Math.round(Math.min(W / 46, 20))}px Georgia,serif`; c.fillText(line.slice(0, n), W / 2, H - bar - 26); c.globalAlpha = 1;
      }
      c.fillStyle = `rgba(0,0,0,${1 - fade})`; c.fillRect(0, 0, W, H);
      if (T > SC.reduce((s, x) => s + x.d, 0)) return finish();
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  });
}
