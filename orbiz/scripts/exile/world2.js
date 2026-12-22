// ===== Генератор мира v2: только для миров с gen >= 2, старые сохранения строятся прежним кодом =====
function gen2() { return (currentWorld?.gen || 0) >= 2; }
let storyMap = null;

// Вызывается внутри seededWorld, поэтому Math.random детерминирован сидом мира.
function noise1(seedK) {
  const t = new Float32Array(512); for (let i = 0; i < 512; i++) t[i] = Math.random();
  return x => { const i = Math.floor(x), f = x - i, a = t[i & 511], b = t[(i + 1) & 511], s = f * f * (3 - 2 * f); return a + (b - a) * s; };
}
function fbm(n, x, oct = 4) { let s = 0, a = 1, w = 0; for (let o = 0; o < oct; o++) { s += n(x) * a; w += a; a *= 0.5; x *= 2.03; } return s / w; }

function genBiomes2() {
  let x = 0, prev = -1;
  while (x < WORLD_W) {
    let b; do b = Math.floor(Math.random() * 3); while (b === prev);
    const w = 130 + Math.floor(Math.random() * 200);
    for (let i = x; i < Math.min(WORLD_W, x + w); i++) biomes[i] = b;
    prev = b; x += w;
  }
}

// Параметры рельефа плавно смешиваются на границах биомов, чтобы не было обрывов.
function heights2() {
  const P = [{ amp: 13, ridge: 0.15, dune: 0 }, { amp: 7, ridge: 0, dune: 1 }, { amp: 30, ridge: 1, dune: 0 }];
  const R = 34, amp = new Float32Array(WORLD_W), ridge = new Float32Array(WORLD_W), dune = new Float32Array(WORLD_W);
  const pa = [0], pr = [0], pd = [0];
  for (let x = 0; x < WORLD_W; x++) { const p = P[biomes[x]]; pa.push(pa[x] + p.amp); pr.push(pr[x] + p.ridge); pd.push(pd[x] + p.dune); }
  for (let x = 0; x < WORLD_W; x++) {
    const a = Math.max(0, x - R), b = Math.min(WORLD_W, x + R + 1), n = b - a;
    amp[x] = (pa[b] - pa[a]) / n; ridge[x] = (pr[b] - pr[a]) / n; dune[x] = (pd[b] - pd[a]) / n;
  }
  const n1 = noise1(), n2 = noise1(), n3 = noise1(), out = [];
  for (let x = 0; x < WORLD_W; x++) {
    let h = WORLD_H * 0.35;
    h -= (fbm(n1, x / 140) - 0.5) * 2 * amp[x];
    const r = 1 - Math.abs(2 * fbm(n2, x / 46, 3) - 1);
    h -= ridge[x] * r * r * amp[x] * 0.9;
    h -= dune[x] * Math.abs(Math.sin(x * 0.09 + n3(x / 60) * 4)) * 4;
    if (dune[x] > 0.6 && n3(x / 90 + 40) > 0.72) h -= 6;
    out[x] = Math.max(WORLD_H * 0.17, Math.min(WORLD_H * 0.43, Math.floor(h)));
  }
  return out;
}

function carveDisc(cx, cy, r, fill = 0) {
  const R = Math.ceil(r);
  for (let dx = -R; dx <= R; dx++) for (let dy = -R; dy <= R; dy++) {
    if (dx * dx + dy * dy > r * r) continue;
    const x = Math.round(cx) + dx, y = Math.round(cy) + dy;
    if (x < 1 || x >= WORLD_W - 1 || y < 6 || y >= WORLD_H - 2) continue;
    if (world[x][y] !== 18) world[x][y] = fill;
  }
}

function carveCaves2() {
  const worm = (x, y, ang, len, r0, entrance) => {
    for (let i = 0; i < len; i++) {
      ang += (Math.random() - 0.5) * 0.55;
      const r = r0 * (0.75 + 0.5 * Math.sin(i * 0.13 + r0));
      carveDisc(x, y, r);
      x += Math.cos(ang); y += Math.sin(ang) * 0.7;
      if (x < 4 || x > WORLD_W - 4 || y > WORLD_H - 6) break;
      const floor = heightmap[Math.round(x)] + (entrance ? 0 : 7);
      if (y < floor) { y = floor; ang = Math.abs(ang) % Math.PI; if (ang < 0.3) ang = 0.6; }
    }
  };
  for (let i = 0; i < 300; i++) {
    const x = 10 + Math.random() * (WORLD_W - 20), y = WORLD_H * (0.42 + Math.random() * 0.52);
    worm(x, y, Math.random() * Math.PI * 2, 50 + Math.random() * 150, 1.3 + Math.random() * 1.6, false);
  }
  for (let i = 0; i < 46; i++) {
    const x = 30 + Math.random() * (WORLD_W - 60);
    worm(x, heightmap[Math.floor(x)] - 1, Math.PI / 2 + (Math.random() < 0.5 ? -0.7 : 0.7), 60 + Math.random() * 70, 1.6, true);
  }
  for (let i = 0; i < 28; i++) {
    const cx = 40 + Math.random() * (WORLD_W - 80), cy = WORLD_H * (0.55 + Math.random() * 0.33);
    const rx = 10 + Math.random() * 14, ry = 5 + Math.random() * 5, wet = Math.random() < 0.45;
    for (let dx = -rx; dx <= rx; dx++) {
      const k = Math.sqrt(1 - (dx / rx) ** 2), edge = 0.85 + Math.random() * 0.25;
      for (let dy = -ry * k * edge; dy <= ry * k * edge; dy++) {
        const x = Math.round(cx + dx), y = Math.round(cy + dy);
        if (x < 1 || x >= WORLD_W - 1 || y < 6 || y >= WORLD_H - 2 || world[x][y] === 18) continue;
        world[x][y] = wet && dy > ry * 0.35 ? 19 : 0;
      }
    }
  }
}

function flatSpot(from, to, w) {
  let best = -1, bestScore = 1e9;
  for (let x = Math.max(20, Math.min(from, to)); x <= Math.min(WORLD_W - 40, Math.max(from, to)); x += 3) {
    let lo = 1e9, hi = -1e9, bad = false;
    for (let dx = -2; dx <= w + 2; dx++) {
      const h = heightmap[x + dx], b = world[x + dx][h];
      if (b === 19 || b === 20 || b === 17) { bad = true; break; }
      lo = Math.min(lo, h); hi = Math.max(hi, h);
    }
    if (!bad && hi - lo < bestScore) { bestScore = hi - lo; best = x; }
  }
  return best;
}

function genStory2() {
  let sx = WORLD_W >> 1;
  seededWorld(WORLD_SEED ^ 0x59ef31, () => { sx = findSpawnColumn(); });
  const dir = sx > WORLD_W / 2 ? -1 : 1;
  // Лагерь отшельника
  let cx = flatSpot(sx + dir * 130, sx + dir * 210, 9);
  if (cx < 0) cx = Math.max(30, Math.min(WORLD_W - 40, sx + dir * 160));
  const cy = heightmap[cx];
  structFloor(cx - 3, cx + 12, cy);
  for (let x = cx - 3; x <= cx + 12; x++) { heightmap[x] = cy; for (let y = cy; y < cy + 3; y++) if (world[x][y] === 0 || world[x][y] === 19) world[x][y] = 1; }
  buildHouse(cx, cy, 7, 5, 38, 49, 22, dir > 0 ? 'L' : 'R');
  const chest = chests.find(c => c.x === cx + 5 && c.y === cy - 1);
  if (chest) chest.items = [{ id: 'bread', count: 4 }, { id: 'torch', count: 8 }, { id: 'hpPot', count: 2 }, { id: 'rope', count: 4 }, { id: 'coin', count: 15 }];
  const fire = dir > 0 ? cx - 2 : cx + 9;
  world[fire][cy - 1] = 27;
  structures.push({ type: 'camp', x: cx, y: cy });
  // Пепельный алтарь глубоко под землёй
  let ax = Math.max(60, Math.min(WORLD_W - 60, sx + dir * (560 + Math.floor(Math.random() * 200))));
  const ay = Math.floor(WORLD_H * 0.6);
  for (let x = ax - 16; x <= ax + 16; x++) for (let y = ay - 9; y <= ay + 2; y++) {
    const arch = y < ay - 6 && Math.abs(x - ax) > 16 - (ay - y - 5) * 3;
    world[x][y] = arch ? 23 : y >= ay ? 31 : 0;
  }
  for (let x = ax - 17; x <= ax + 17; x++) { world[x][ay - 10] = 23; world[x][ay + 1] = 31; }
  for (let y = ay - 10; y <= ay + 1; y++) { world[ax - 17][y] = 23; world[ax + 17][y] = 23; }
  for (const px of [-12, -6, 6, 12]) { for (let y = ay - 9; y <= ay - 6; y++) world[ax + px][y] = 30; world[ax + px][ay - 5] = 27; }
  for (const lx of [-9, 9]) world[ax + lx][ay] = 20;
  for (let x = -2; x <= 2; x++) world[ax + x][ay - 1] = 46;
  world[ax][ay - 2] = 48;
  // Спуск серпантином: перепады по одному блоку, без отвесных шахт
  const entry = ax - dir * 40;
  let tx = entry, ty = heightmap[tx] - 2, d = dir, k = 0;
  while (ty < ay - 3 && k++ < 2000) {
    carveDisc(tx, ty, 1.7);
    tx += d; if (Math.abs(tx - entry) > 26) d = -d;
    if (Math.random() < 0.6) ty++;
  }
  for (let x = Math.min(tx, ax); x <= Math.max(tx, ax); x++) {
    if (Math.abs(x - ax) <= 2) continue;
    for (let y = ay - 4; y < ay; y++) world[x][y] = 0;
    if (Math.abs(x - ax) > 16 && !BLOCKS[world[x][ay]]?.solid) world[x][ay] = 3;
  }
  for (let x = ax - 10; x <= ax + 10; x++) { const h = heightmap[x]; if (world[x][h] === 2 || world[x][h] === 15 || world[x][h] === 14) world[x][h] = 3; structClear(x, h - 12, x, h - 1); }
  structures.push({ type: 'altar', x: ax, y: ay });
  storyMap = { spawn: sx, camp: { x: dir > 0 ? cx - 1 : cx + 8, y: cy - 1 }, altar: { x: ax, y: ay - 2 }, entrance: entry };
}
