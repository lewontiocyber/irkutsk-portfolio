// ===== Мобы: новые виды, их повадки и отрисовка; заменяют старые прямоугольные спрайты =====
ITEMS.ashShard = { name: 'Пепельный осколок', stack: 99, color: '#ff7a3a', cat: 'material', desc: 'Тлеет в руке. Нужен для пепельного алтаря' };

function setupMob(e, type) {
  const T = TILE;
  if (type === 'ashwraith') {
    Object.assign(e, { w: T * 0.9, h: T * 1.5, hp: 38, maxHp: 38, dmg: 11, color: '#3a3038', xp: 20, flying: true, blinkCd: 2 + Math.random() * 2 });
    e.loot = Math.random() < 0.6 ? [['ashShard', 1], ['magicDust', 1]] : [['magicDust', 1 + Math.floor(Math.random() * 2)]];
  } else if (type === 'emberling') {
    Object.assign(e, { w: T * 0.8, h: T * 0.9, hp: 16, maxHp: 16, dmg: 6, color: '#3a2a22', xp: 9, fast: true, fuse: 0 });
    e.loot = [['coal', 1 + Math.floor(Math.random() * 2)]];
  } else if (type === 'shieldbearer') {
    Object.assign(e, { w: T * 0.95, h: T * 1.85, hp: 70, maxHp: 70, dmg: 13, color: '#c9c2a8', xp: 24, bashCd: 2, stagger: 0 });
    e.loot = [['bone', 2], ['iron', 1 + Math.floor(Math.random() * 2)], ['coin', 3 + Math.floor(Math.random() * 4)]];
  } else if (type === 'ashwarden') {
    Object.assign(e, { w: T * 2.4, h: T * 3, hp: 1000, maxHp: 1000, dmg: 30, color: '#2a2024', xp: 420, boss: true, bossName: 'ХРАНИТЕЛЬ ПЕПЛА', chargeCd: 3.5, volleyCd: 2.5, summonCd: 6, rainCd: 7, rain: 0 });
    e.loot = [['heart', 2], ['diamond', 4], ['golemCore', 2], ['star', 2], ['coin', 250]];
  } else return false;
  return true;
}

function freeAt(px, py, w, h) {
  for (let x = Math.floor(px / TILE); x <= Math.floor((px + w) / TILE); x++)
    for (let y = Math.floor(py / TILE); y <= Math.floor((py + h) / TILE); y++)
      if (x < 1 || x >= WORLD_W - 1 || y < 1 || y >= WORLD_H - 1 || BLOCKS[world[x][y]]?.solid) return false;
  return true;
}

function emberBlast(e) {
  const cx = e.x + e.w / 2, cy = e.y + e.h / 2;
  e.dead = true; shakeCamera(3); SFX.boom ? SFX.boom() : SFX.hurt();
  for (let k = 0; k < 30; k++) addParticle(cx, cy, ['#ffd25a', '#ff7a2a', '#5a3a2a'][k % 3], 1, 8);
  const hit = a => Math.hypot(a.x + player.w / 2 - cx, a.y + player.h / 2 - cy) < 92;
  if (!player.dead && hit(player)) {
    const dmg = Math.max(2, 24 - player.defense);
    player.hp -= currentWorld?.diff === 'hard' ? dmg * 1.5 : dmg;
    player.vx = Math.sign(player.x - cx || 1) * 7; player.vy = -6; player.hurtCooldown = 0.6;
    addDamageNumber(player.x + player.w / 2, player.y, dmg, '#ff7a3a'); SFX.hurt();
  }
  if (network.host) for (const a of network.peers) if (!a.dead && hit(a)) journal(['wound', a.id, 24]);
}

const MOB_AI = {
  ashwraith(e, dt, dx, dy, dist) {
    e.blinkCd -= dt;
    if (e.blinkCd <= 0 && dist < 380 && dist > 60) {
      e.blinkCd = 3.5 + Math.random() * 1.5;
      const side = Math.sign(e.x - player.x) || 1;
      for (const off of [70, 110, 50]) {
        const nx = player.x - side * off, ny = player.y - 10;
        if (!freeAt(nx, ny, e.w, e.h)) continue;
        addParticle(e.x + e.w / 2, e.y + e.h / 2, '#4a3a44', 14, 5);
        e.x = nx; e.y = ny; e.vx = e.vy = 0;
        addParticle(nx + e.w / 2, ny + e.h / 2, '#ff8a3a', 12, 4);
        SFX.magic(); break;
      }
    }
    e.shootTimer -= dt;
    if (e.shootTimer <= 0 && dist < 320 && dist > 90) {
      e.shootTimer = 2.6;
      const len = dist || 1;
      projectiles.push({ x: e.x + e.w / 2, y: e.y + e.h * 0.35, vx: dx / len * 4.2, vy: dy / len * 4.2, dmg: 9, life: 150, owner: 'enemy', type: 'fire' });
    }
  },
  emberling(e, dt, dx, dy, dist) {
    if (e.fuse > 0) {
      e.fuse -= dt; e.vx *= 0.75;
      if (Math.random() < dt * 20) addParticle(e.x + e.w / 2, e.y, '#ffb04a', 1, 3);
      if (e.fuse <= 0) emberBlast(e);
    } else if (dist < 64) { e.fuse = 0.85; SFX.magic(); }
  },
  shieldbearer(e, dt, dx, dy, dist) {
    if (e.stagger > 0) { e.stagger -= dt; e.vx *= 0.8; return; }
    e.bashCd -= dt;
    if (e.bashCd <= 0 && dist < 96 && e.onGround) { e.bashCd = 2.8; e.vx = Math.sign(dx) * 6.5; e.vy = -2; }
  },
  ashwarden(e, dt, dx, dy, dist) {
    const enraged = e.hp < e.maxHp * 0.5, cx = e.x + e.w / 2, cy = e.y + e.h * 0.3;
    if (enraged && !e.enraged) { e.enraged = true; showMsg('🔥 Хранитель Пепла в ярости!'); shakeCamera(5); SFX.roar(); }
    e.volleyCd -= dt;
    if (e.volleyCd <= 0 && dist < 520) {
      e.volleyCd = enraged ? 1.9 : 2.8;
      const a0 = Math.atan2(dy, dx), n = enraged ? 7 : 5;
      for (let k = 0; k < n; k++) { const a = a0 + (k - (n - 1) / 2) * 0.16; projectiles.push({ x: cx, y: cy, vx: Math.cos(a) * 5, vy: Math.sin(a) * 5, dmg: 14, life: 170, owner: 'enemy', type: 'fire' }); }
      SFX.magic();
    }
    if (!enraged) return;
    e.summonCd -= dt;
    if (e.summonCd <= 0 && enemies.filter(q => !q.dead && q.type === 'ashwraith').length < 4) {
      e.summonCd = 9;
      for (const s of [-1, 1]) { const w = new Enemy(cx + s * 90, e.y, 'ashwraith'); w.memory = 6; enemies.push(w); addParticle(cx + s * 90, e.y, '#ff8a3a', 14, 4); }
    }
    e.rainCd -= dt;
    if (e.rainCd <= 0) { e.rainCd = 8; e.rain = 2.6; showMsg('☄️ С потолка сыплется пламя!'); }
    if (e.rain > 0) {
      e.rain -= dt;
      if (Math.random() < dt * 4) projectiles.push({ x: player.x + player.w / 2 + (Math.random() - 0.5) * 260, y: player.y - 220, vx: 0, vy: 6, dmg: 12, life: 120, owner: 'enemy', type: 'fire' });
    }
  },
};

// Щит держит удар спереди; со спины или мощным ударом его можно пробить.
function shieldDamage(e, dmg, src) {
  if (e.type !== 'shieldbearer' || e.stagger > 0) return dmg;
  const front = Math.sign((src.x + (src.w || player.w) / 2) - (e.x + e.w / 2)) === (e.facing || 1);
  if (!front) return dmg * 1.25;
  if (dmg >= 30) { e.stagger = 1.6; showMsg('Щит пробит!'); addParticle(e.x + e.w / 2, e.y + e.h / 2, '#d8d8e0', 12, 6); return dmg * 0.6; }
  addParticle(e.x + e.w / 2 + e.facing * 14, e.y + e.h * 0.45, '#f0f0ff', 5, 4);
  if (SFX.clang) SFX.clang(); else playSound(900, 0.06, 'square', 0.05);
  return Math.max(1, Math.round(dmg * 0.15));
}

function spawnMobsTick(dt, isNight, ptx, pty) {
  const own = t => enemies.filter(q => !q.dead && q.type === t).length;
  const surfaceSpot = side => {
    const sx = player.x + side * (VW / 2 + 90), tx = Math.floor(sx / TILE);
    if (tx < 2 || tx >= WORLD_W - 2) return null;
    const sy = heightmap[tx];
    return sy > 2 && world[tx][sy] && !BLOCKS[world[tx][sy]]?.liquid ? { x: tx * TILE, y: (sy - 2) * TILE } : null;
  };
  const underground = pty > heightmap[Math.max(0, Math.min(WORLD_W - 1, ptx))] + 8;
  if (isNight && !underground && enemies.length < 6 && Math.random() < dt * 0.12) {
    const spot = surfaceSpot(Math.random() < 0.5 ? -1 : 1);
    if (spot) {
      const b = biomes[ptx] || 0, r = Math.random();
      const type = r < 0.4 ? (b === 1 ? 'emberling' : 'shieldbearer') : r < 0.7 ? 'emberling' : (storyState?.step >= 4 ? 'ashwraith' : 'shieldbearer');
      if (own(type) < 3) enemies.push(new Enemy(spot.x, spot.y, type));
    }
  }
  if (storyMap && Math.abs(ptx - storyMap.altar.x) < 70 && pty > WORLD_H * 0.45 && own('ashwraith') < 3 && Math.random() < dt * 0.25) {
    const spot = findClearSpawn(12, 22, 2);
    if (spot) enemies.push(new Enemy(spot.x, spot.y, 'ashwraith'));
  }
  if (underground && pty > WORLD_H * 0.5 && own('emberling') < 2 && Math.random() < dt * 0.03) {
    const spot = findClearSpawn(14, 24, 1);
    if (spot) enemies.push(new Enemy(spot.x, spot.y, 'emberling'));
  }
}

// ---------- отрисовка ----------
const OUT = '#140c10';
const hc = (e, c) => e.hurtTimer > 0 ? '#ffffff' : c;
function face(e, ex, ey, fn) { ctx.save(); ctx.translate(Math.round(ex + e.w / 2), Math.round(ey)); if ((e.facing || 1) < 0) ctx.scale(-1, 1); fn(e.w, e.h); ctx.restore(); }
function poly(pts, fill, stroke = OUT, lw = 1.5) { ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.stroke(); } ctx.fillStyle = fill; ctx.fill(); }
function oval(x, y, rx, ry, fill, stroke = OUT, lw = 1.5) { ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, 7); if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } ctx.fillStyle = fill; ctx.fill(); }
function seg(x1, y1, x2, y2, col, w) { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }

const MOB_DRAW = {
  ghost(e, ex, ey) {
    const t = e.animTimer, bob = Math.sin(t * 2.4) * 3;
    face(e, ex, ey + bob, (W, H) => {
      ctx.globalAlpha = 0.78;
      const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, hc(e, '#eef0ff')); g.addColorStop(1, 'rgba(170,180,255,0.15)');
      ctx.beginPath(); ctx.moveTo(-W * 0.5, H * 0.45); ctx.quadraticCurveTo(-W * 0.52, -H * 0.05, 0, -H * 0.02); ctx.quadraticCurveTo(W * 0.52, -H * 0.05, W * 0.5, H * 0.45);
      for (let i = 0; i <= 4; i++) { const x = W * 0.5 - i * W / 4, y = H * (0.92 + 0.06 * Math.sin(t * 5 + i * 1.7)); ctx.lineTo(x, y); if (i < 4) ctx.lineTo(x - W / 8, H * 0.8); }
      ctx.closePath(); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = 'rgba(40,40,90,0.55)'; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.globalAlpha = 1;
      oval(-W * 0.14, H * 0.28, 3.2, 4.4, '#1a1838', null); oval(W * 0.16, H * 0.28, 3.2, 4.4, '#1a1838', null);
      oval(-W * 0.12, H * 0.27, 1.2, 1.4, '#9fd8ff', null); oval(W * 0.18, H * 0.27, 1.2, 1.4, '#9fd8ff', null);
      oval(W * 0.02, H * 0.46, 3, 2 + Math.abs(Math.sin(t * 3)) * 2, '#1a1838', null);
    });
    drawGlow(ex + e.w / 2, ey + e.h * 0.4 + bob, 34, '#9fb0ff', 0.18);
  },
  spider(e, ex, ey) {
    const t = e.animTimer * 9, W = e.w, H = e.h, cx = ex + W / 2, cy = ey + H * 0.55, f = e.facing || 1;
    ctx.lineCap = 'round';
    for (let i = 0; i < 4; i++) for (const s of [-1, 1]) {
      const ph = Math.sin(t + i * 1.4 + (s > 0 ? 0 : Math.PI)) * 3, kx = cx + s * (6 + i * 3), ky = cy - 7 - Math.abs(ph);
      seg(cx + s * 3, cy, kx + s * 5, ky, OUT, 3.4); seg(kx + s * 5, ky, kx + s * (11 + i * 2), ey + H + ph * 0.3, OUT, 3.4);
      seg(cx + s * 3, cy, kx + s * 5, ky, hc(e, '#2c2630'), 2); seg(kx + s * 5, ky, kx + s * (11 + i * 2), ey + H + ph * 0.3, hc(e, '#2c2630'), 2);
    }
    oval(cx - f * W * 0.18, cy - 2, W * 0.3, H * 0.42, hc(e, '#2a2430'));
    ctx.fillStyle = '#c0283a'; ctx.beginPath(); const hx = cx - f * W * 0.2; ctx.moveTo(hx - 3, cy - 6); ctx.lineTo(hx + 3, cy - 6); ctx.lineTo(hx, cy - 1); ctx.lineTo(hx + 3, cy + 4); ctx.lineTo(hx - 3, cy + 4); ctx.lineTo(hx, cy - 1); ctx.fill();
    oval(cx + f * W * 0.2, cy, W * 0.17, H * 0.28, hc(e, '#3a3240'));
    for (const [ox, oy, r] of [[0.27, -3, 1.6], [0.34, -1, 1.3], [0.22, -1, 1.2], [0.3, 1.5, 1]]) oval(cx + f * W * ox, cy + oy, r, r, '#ff3348', null);
    drawGlow(cx + f * W * 0.3, cy - 1, 10, '#ff3348', 0.3);
  },
  wolf(e, ex, ey) {
    const t = e.animTimer * 11, run = Math.min(1, Math.abs(e.vx) / 2);
    face(e, ex, ey, (W, H) => {
      const fur = hc(e, e.color), dark = hc(e, '#3e342c'), belly = hc(e, '#a89880');
      const leg = (x, ph, col) => { const a = Math.sin(t + ph) * 0.6 * run; seg(x, H * 0.55, x + Math.sin(a) * 7, H - 1, OUT, 5); seg(x, H * 0.55, x + Math.sin(a) * 7, H - 1, col, 3); };
      leg(-W * 0.3, Math.PI, dark); leg(W * 0.22, 0, dark);
      poly([[-W * 0.5, H * 0.3], [-W * 0.62, H * 0.1 + Math.sin(t * 0.5) * 2], [-W * 0.4, H * 0.38]], fur);
      poly([[-W * 0.42, H * 0.3], [-W * 0.1, H * 0.2], [W * 0.28, H * 0.22], [W * 0.36, H * 0.48], [W * 0.1, H * 0.66], [-W * 0.38, H * 0.62]], fur);
      poly([[-W * 0.25, H * 0.6], [W * 0.15, H * 0.62], [W * 0.05, H * 0.66], [-W * 0.2, H * 0.66]], belly, null);
      poly([[-W * 0.38, H * 0.3], [-W * 0.05, H * 0.18], [W * 0.2, H * 0.22], [-W * 0.1, H * 0.3]], dark, null);
      leg(-W * 0.22, 0, fur); leg(W * 0.3, Math.PI, fur);
      poly([[W * 0.22, H * 0.2], [W * 0.34, -H * 0.02], [W * 0.4, H * 0.12], [W * 0.62, H * 0.28], [W * 0.58, H * 0.4], [W * 0.38, H * 0.44], [W * 0.26, H * 0.4]], fur);
      poly([[W * 0.28, H * 0.14], [W * 0.3, -H * 0.08], [W * 0.38, H * 0.1]], dark);
      oval(W * 0.6, H * 0.3, 2, 1.6, '#111', null);
      oval(W * 0.42, H * 0.22, 1.8, 1.4, '#ffd23a', null);
      seg(W * 0.4, H * 0.42, W * 0.56, H * 0.4, '#e8e0d0', 1);
    });
  },
  demon(e, ex, ey) {
    const t = e.animTimer, flap = Math.sin(t * 9);
    face(e, ex, ey + Math.sin(t * 3) * 2, (W, H) => {
      const skin = hc(e, '#9a1a1a'), dark = hc(e, '#4a0808'), wing = hc(e, '#3a0a14');
      for (const s of [-1, 1]) poly([[s * W * 0.2, H * 0.3], [s * W * (0.9 + 0.1 * flap), H * (0.05 - 0.15 * flap)], [s * W * 1.0, H * 0.45], [s * W * 0.7, H * 0.38], [s * W * 0.6, H * 0.6], [s * W * 0.25, H * 0.5]], wing);
      poly([[-W * 0.3, H * 0.3], [W * 0.3, H * 0.3], [W * 0.24, H * 0.75], [W * 0.1, H], [-W * 0.1, H], [-W * 0.24, H * 0.75]], skin);
      poly([[-W * 0.18, H * 0.4], [W * 0.18, H * 0.4], [W * 0.12, H * 0.6], [-W * 0.12, H * 0.6]], dark, null);
      oval(0, H * 0.2, W * 0.26, H * 0.15, skin);
      for (const s of [-1, 1]) poly([[s * W * 0.14, H * 0.1], [s * W * 0.34, -H * 0.12], [s * W * 0.24, H * 0.12]], '#e8d8b8');
      oval(W * 0.1, H * 0.19, 2.4, 1.8, '#ffd23a', null); oval(-W * 0.08, H * 0.19, 2.4, 1.8, '#ffd23a', null);
      seg(-W * 0.08, H * 0.28, W * 0.12, H * 0.28, '#2a0000', 1.5);
    });
    drawGlow(ex + e.w / 2, ey + e.h * 0.2, 22, '#ff4a2a', 0.25);
  },
  mage(e, ex, ey) {
    const t = e.animTimer, sway = Math.sin(t * 2) * 1.5;
    face(e, ex, ey, (W, H) => {
      const robe = hc(e, '#4a1a6a'), robeD = hc(e, '#2a0c40'), trim = '#d8b04a';
      poly([[-W * 0.3, H * 0.3], [W * 0.3, H * 0.3], [W * 0.5 + sway, H], [-W * 0.5 + sway, H]], robe);
      poly([[W * 0.05, H * 0.3], [W * 0.3, H * 0.3], [W * 0.5 + sway, H], [W * 0.15 + sway, H]], robeD, null);
      seg(-W * 0.48 + sway, H - 1, W * 0.48 + sway, H - 1, trim, 2);
      poly([[-W * 0.32, H * 0.34], [0, -H * 0.04], [W * 0.32, H * 0.34], [W * 0.2, H * 0.36], [-W * 0.2, H * 0.36]], robe);
      oval(W * 0.04, H * 0.24, W * 0.18, H * 0.09, '#0c0614', null);
      oval(-W * 0.02, H * 0.23, 1.6, 1.4, '#e8a0ff', null); oval(W * 0.12, H * 0.23, 1.6, 1.4, '#e8a0ff', null);
      seg(W * 0.42, H * 0.12, W * 0.48, H * 0.98, OUT, 4); seg(W * 0.42, H * 0.12, W * 0.48, H * 0.98, '#6b4423', 2.4);
      seg(W * 0.18, H * 0.46, W * 0.44, H * 0.5, robe, 5);
      const glow = 0.6 + 0.4 * Math.sin(t * 6);
      oval(W * 0.42, H * 0.1, 4, 4, '#d090ff', OUT, 1.2);
      ctx.globalAlpha = glow; oval(W * 0.42, H * 0.1, 2, 2, '#ffffff', null); ctx.globalAlpha = 1;
    });
    drawGlow(ex + e.w / 2 + (e.facing || 1) * e.w * 0.42, ey + e.h * 0.1, 22, '#c080ff', 0.35);
  },
  ashwraith(e, ex, ey) {
    const t = e.animTimer, bob = Math.sin(t * 3) * 3;
    face(e, ex, ey + bob, (W, H) => {
      const cloak = hc(e, '#2e262c'), cloakD = hc(e, '#18121a');
      ctx.beginPath(); ctx.moveTo(-W * 0.32, H * 0.28); ctx.quadraticCurveTo(0, -H * 0.12, W * 0.32, H * 0.28);
      for (let i = 0; i <= 5; i++) { const x = W * 0.42 - i * W * 0.168; ctx.lineTo(x, H * (0.86 + 0.1 * Math.sin(t * 6 + i * 2))); if (i < 5) ctx.lineTo(x - W * 0.084, H * 0.74); }
      ctx.closePath(); ctx.fillStyle = cloak; ctx.fill(); ctx.strokeStyle = OUT; ctx.lineWidth = 1.5; ctx.stroke();
      poly([[W * 0.05, H * 0.1], [W * 0.3, H * 0.3], [W * 0.38, H * 0.82], [W * 0.12, H * 0.7]], cloakD, null);
      oval(W * 0.06, H * 0.24, W * 0.2, H * 0.1, '#050305', null);
      oval(-W * 0.02, H * 0.23, 2, 1.4, '#ff9a3a', null); oval(W * 0.14, H * 0.23, 2, 1.4, '#ff9a3a', null);
      ctx.strokeStyle = 'rgba(255,120,40,0.75)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(-W * 0.1, H * 0.42); ctx.lineTo(-W * 0.02, H * 0.55); ctx.lineTo(-W * 0.12, H * 0.66); ctx.moveTo(W * 0.12, H * 0.45); ctx.lineTo(W * 0.04, H * 0.58); ctx.stroke();
      seg(W * 0.25, H * 0.42, W * 0.5, H * 0.5, cloak, 4);
      oval(W * 0.52, H * 0.5, 3, 3, '#ff7a2a', null);
    });
    drawGlow(ex + e.w / 2, ey + e.h * 0.3 + bob, 30, '#ff7a2a', 0.22);
    if (Math.random() < 0.15) addParticle(ex + camX + e.w / 2, ey + camY + e.h * 0.9, '#5a4a50', 1, 1);
  },
  emberling(e, ex, ey) {
    const t = e.animTimer, fuse = e.fuse > 0, pulse = fuse ? 0.5 + 0.5 * Math.sin(t * 40) : 0;
    const sw = fuse ? 1 + pulse * 0.15 : 1;
    face(e, ex, ey, (W, H) => {
      ctx.save(); ctx.translate(0, H * 0.55); ctx.scale(sw, sw);
      const rock = hc(e, fuse && pulse > 0.5 ? '#ffe0a0' : '#3a2a22');
      const leg = Math.sin(t * 16) * 3;
      seg(-W * 0.2, H * 0.2, -W * 0.25 + leg, H * 0.45, OUT, 4); seg(W * 0.2, H * 0.2, W * 0.25 - leg, H * 0.45, OUT, 4);
      poly([[-W * 0.42, H * 0.1], [-W * 0.35, -H * 0.3], [-W * 0.05, -H * 0.42], [W * 0.32, -H * 0.32], [W * 0.45, H * 0.05], [W * 0.25, H * 0.3], [-W * 0.25, H * 0.3]], rock);
      ctx.strokeStyle = fuse ? '#fff4c0' : '#ff8a2a'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(-W * 0.3, -H * 0.1); ctx.lineTo(-W * 0.1, H * 0.05); ctx.lineTo(W * 0.05, -H * 0.2); ctx.moveTo(W * 0.1, H * 0.15); ctx.lineTo(W * 0.3, -H * 0.05); ctx.stroke();
      oval(W * 0.18, -H * 0.12, 2.4, 2, '#ffd23a', null);
      const fl = Math.sin(t * 14) * 2;
      poly([[-W * 0.18, -H * 0.38], [-W * 0.05 + fl, -H * 0.85], [W * 0.05, -H * 0.5], [W * 0.15 - fl, -H * 0.75], [W * 0.22, -H * 0.34]], fuse ? '#fff0b0' : '#ff9a2a', null);
      ctx.restore();
    });
    drawGlow(ex + e.w / 2, ey + e.h * 0.4, fuse ? 40 + pulse * 20 : 24, '#ff8a2a', fuse ? 0.5 : 0.3);
  },
  shieldbearer(e, ex, ey) {
    const t = e.animTimer, wk = Math.sin(t * 6) * Math.min(1, Math.abs(e.vx) / 1.5), st = e.stagger > 0;
    face(e, ex, ey, (W, H) => {
      const bone = hc(e, '#e8e2cc'), boneD = hc(e, '#a8a28a'), steel = hc(e, '#7a8494'), steelD = hc(e, '#4a5262');
      seg(-3, H * 0.62, -3 - wk * 6, H - 1, OUT, 5); seg(-3, H * 0.62, -3 - wk * 6, H - 1, boneD, 3);
      seg(3, H * 0.62, 3 + wk * 6, H - 1, OUT, 5); seg(3, H * 0.62, 3 + wk * 6, H - 1, bone, 3);
      poly([[-8, H * 0.32], [8, H * 0.32], [7, H * 0.64], [-7, H * 0.64]], steel);
      poly([[0, H * 0.32], [8, H * 0.32], [7, H * 0.64], [0, H * 0.64]], steelD, null);
      seg(-6, H * 0.36, -16, H * 0.2 + Math.sin(t * 5) * 2, OUT, 5); seg(-6, H * 0.36, -16, H * 0.2 + Math.sin(t * 5) * 2, bone, 3);
      seg(-16, H * 0.22, -12, -H * 0.12, OUT, 4); seg(-16, H * 0.22, -12, -H * 0.12, '#c8ccd8', 2.4);
      oval(0, H * 0.18, 8, 8, bone);
      poly([[-9, H * 0.15], [-8, H * 0.02], [0, -H * 0.04], [9, H * 0.04], [10, H * 0.16]], steel);
      poly([[-2, -H * 0.04], [2, -H * 0.14], [6, -H * 0.02]], '#c0283a');
      oval(4, H * 0.18, 2, 2.2, '#1a1010', null); oval(4.5, H * 0.18, 0.9, 0.9, '#ff5030', null);
      ctx.save(); ctx.translate(W * 0.42, H * 0.5); ctx.rotate(st ? 0.5 : 0);
      poly([[-5, -H * 0.3], [6, -H * 0.3], [6, H * 0.18], [0.5, H * 0.3], [-5, H * 0.18]], steel, OUT, 2);
      poly([[-2, -H * 0.24], [3, -H * 0.24], [3, H * 0.14], [0.5, H * 0.22], [-2, H * 0.14]], '#8a2a2a', null);
      oval(0.5, -H * 0.04, 2.6, 2.6, '#d8b04a', null);
      ctx.restore();
    });
    if (st) { ctx.fillStyle = '#ffe07a'; for (let k = 0; k < 3; k++) { const a = t * 5 + k * 2.1; ctx.fillRect(ex + e.w / 2 + Math.cos(a) * 10 - 1.5, ey - 6 + Math.sin(a) * 3, 3, 3); } }
  },
  ashwarden(e, ex, ey) {
    const t = e.animTimer, rage = e.hp < e.maxHp * 0.5, step = Math.sin(t * 4) * Math.min(1, Math.abs(e.vx) / 1.5);
    drawGlow(ex + e.w / 2, ey + e.h * 0.45, rage ? 130 : 95, '#ff6a2a', rage ? 0.4 : 0.26);
    face(e, ex, ey, (W, H) => {
      const arm = hc(e, '#4a3c44'), armL = hc(e, '#76646e'), lava = rage ? '#fff0a0' : '#ffb04a';
      ctx.shadowColor = rage ? '#ffb04a' : '#ff7a2a'; ctx.shadowBlur = 10;
      for (const [s, ph] of [[-1, 0], [1, Math.PI]]) { const k = Math.sin(t * 4 + ph) * step; poly([[s * W * 0.12 - 7, H * 0.62], [s * W * 0.12 + 7, H * 0.62], [s * W * 0.14 + 8 + k * 8, H], [s * W * 0.14 - 9 + k * 8, H]], arm); }
      poly([[-W * 0.34, H * 0.22], [W * 0.34, H * 0.22], [W * 0.26, H * 0.66], [-W * 0.26, H * 0.66]], arm, OUT, 2);
      poly([[0, H * 0.22], [W * 0.34, H * 0.22], [W * 0.26, H * 0.66], [0, H * 0.66]], armL, null);
      ctx.strokeStyle = lava; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-W * 0.2, H * 0.3); ctx.lineTo(-W * 0.06, H * 0.42); ctx.lineTo(-W * 0.16, H * 0.55); ctx.moveTo(W * 0.18, H * 0.28); ctx.lineTo(W * 0.06, H * 0.44); ctx.lineTo(W * 0.2, H * 0.6); ctx.stroke();
      oval(0, H * 0.4, W * 0.09, W * 0.09, lava, OUT, 2);
      for (const s of [-1, 1]) poly([[s * W * 0.3, H * 0.2], [s * W * 0.52, H * 0.16], [s * W * 0.5, H * 0.32], [s * W * 0.32, H * 0.32]], armL);
      oval(0, H * 0.12, W * 0.17, H * 0.11, arm, OUT, 2);
      for (const s of [-1, 1]) poly([[s * W * 0.12, H * 0.06], [s * W * 0.36, -H * 0.1], [s * W * 0.2, H * 0.12]], '#1a1418');
      for (let k = -2; k <= 2; k++) poly([[k * W * 0.06 - 3, H * 0.02], [k * W * 0.06, -H * (0.06 + 0.03 * Math.sin(t * 8 + k))], [k * W * 0.06 + 3, H * 0.02]], lava, null);
      seg(-W * 0.04, H * 0.12, W * 0.12, H * 0.12, lava, 3);
      const swing = Math.sin(t * 2.2) * 0.25;
      ctx.save(); ctx.translate(W * 0.46, H * 0.3); ctx.rotate(-0.4 + swing);
      poly([[-3, 0], [3, 0], [4, -H * 0.62], [0, -H * 0.72], [-4, -H * 0.62]], '#3a2e34', OUT, 2);
      seg(0, -4, 0, -H * 0.6, lava, 2);
      seg(-9, 0, 9, 0, OUT, 4); seg(0, 0, 0, 10, '#5a4030', 4);
      ctx.restore();
      seg(W * 0.3, H * 0.26, W * 0.46, H * 0.32, arm, 7);
      seg(-W * 0.3, H * 0.26, -W * 0.44, H * 0.5, arm, 7);
      oval(-W * 0.44, H * 0.52, 5, 5, armL);
      ctx.shadowBlur = 0;
    });
    if (Math.random() < 0.4) addParticle(ex + camX + Math.random() * e.w, ey + camY + Math.random() * e.h * 0.6, '#ff8a3a', 1, 2);
  },
};
