
// ============ НАСТРОЙКИ ============
const TILE = 32;
const WORLD_W = 6200;
const WORLD_H = 600;
const GRAVITY = 0.25;          // ≈ как в MC: 0.08 бл/тик² → 0.25 px/шаг² при 60 шагах/с
const JUMP = -7.9;
const MOVE_SPEED_BASE = 3.6;
let WORLD_SEED = 0;
const MAX_FALL = 12;
// ===== v10: физика «как в Minecraft» (в блоках/секунду) =====
const MOVE_SPEED = options.speed/100;        // ~6.7 блока/с — заметно быстрее прежней ходьбы
const STEP_HZ = 60;             // фиксированный шаг физики — не зависит от FPS!
const FRAME_CAL = 1.0;          // dt шага = 1/60 c — реальные секунды для таймеров
const SPRINT_MULT = 1.42;       // Shift — бег
const AIR_MULT = 0.92;          // чуть меньше контроля в воздухе
const JUMP_VEL = -options.jump/100;         // удержание прыжка поднимает примерно на 2.3 блока
const SWIM_SINK = 0.5;
const SWIM_UP = -1.70;
const SWIM_DOWN = 2.0;
const SWIM_HORIZ = 0.80;        // в воде скорость почти как на суше
const WATER_GRAV = 0.08;
const WATER_DRAG = 0.86;
const DAY_LENGTH = 240;

// ============ БЛОКИ ============
const BLOCKS = {
  0: { name: 'Воздух', solid: false },
  1: { name: 'Земля', color: '#8b5a2b', solid: true, hardness: 1 },
  2: { name: 'Трава', color: '#8b5a2b', solid: true, hardness: 1, top: '#5cb048' },
  3: { name: 'Камень', color: '#7a7a7a', solid: true, hardness: 2.5 },
  4: { name: 'Стовол дерева', color: '#6b4423', solid: true, hardness: 1.5, playerPassable: true }, // Игрок проходит, мобы НЕТ
  5: { name: 'Листва', color: '#2d6a1e', solid: false, hardness: 0.3, playerPassable: true },
  6: { name: 'Уголь', color: '#7a7a7a', solid: true, hardness: 3, ore: '#222' },
  7: { name: 'Медь', color: '#7a7a7a', solid: true, hardness: 3.2, ore: '#d97a3a' },
  8: { name: 'Железо', color: '#7a7a7a', solid: true, hardness: 3.5, ore: '#d4a574' },
  9: { name: 'Серебро', color: '#7a7a7a', solid: true, hardness: 3.8, ore: '#d0d0e0' },
  10: { name: 'Золото', color: '#7a7a7a', solid: true, hardness: 4, ore: '#f4d03f' },
  11: { name: 'Алмаз', color: '#7a7a7a', solid: true, hardness: 5, ore: '#4dd0e1' },
  12: { name: 'Доски', color: '#b8864a', solid: true, hardness: 1.5 },
  13: { name: 'Верстак', color: '#8b5a2b', solid: true, hardness: 1.5, special: 'bench' },
  14: { name: 'Песок', color: '#e8d88a', solid: true, hardness: 0.8, gravity: true },
  15: { name: 'Снег', color: '#8b5a2b', solid: true, hardness: 1, top: '#f0f5ff' },
  16: { name: 'Лёд', color: '#a0d8e8', solid: true, hardness: 1.5, slippery: true },
  17: { name: 'Кактус', color: '#3a7a2a', solid: false, hardness: 0.8, playerPassable: true }, // Проходимый!
  18: { name: 'Бедрок', color: '#1a1a1a', solid: true, hardness: 9999 },
  19: { name: 'Вода', color: '#3a7acc', solid: false, hardness: 0, liquid: true, playerPassable: true },
  20: { name: 'Лава', color: '#ff4400', solid: false, hardness: 0, liquid: true, dmg: 5, light: 10, playerPassable: true },
  21: { name: 'Сундук', color: '#8b5a2b', solid: true, hardness: 1.5, special: 'chest' },
  22: { name: 'Стекло', color: '#c0e8f0', solid: true, hardness: 0.5, transparent: true },
  23: { name: 'Кирпич', color: '#a04030', solid: true, hardness: 3 },
  24: { name: 'Цветок', color: '#ff69b4', solid: false, hardness: 0.1, decor: true, playerPassable: true },
  25: { name: 'Гриб', color: '#c04040', solid: false, hardness: 0.1, decor: true, playerPassable: true },
  26: { name: 'Трава высокая', color: '#4a8f3a', solid: false, hardness: 0.1, decor: true, playerPassable: true },
  27: { name: 'Факел', color: '#ffaa00', solid: false, hardness: 0.1, decor: true, light: 8, playerPassable: true },
  28: { name: 'Семена', solid: false, hardness: 0.1, decor: true, playerPassable: true },
  29: { name: 'Пшеница', solid: false, hardness: 0.2, decor: true, playerPassable: true },
  30: { name: 'Адский камень', color: '#4a1a1a', solid: true, hardness: 4 },
  31: { name: 'Обсидиан', color: '#1a0a2a', solid: true, hardness: 8 },
  37: { name: 'Рубиновая руда', color: '#7a7a7a', solid: true, hardness: 5, ore: '#ff2d55' },
  38: { name: 'Уложенное бревно', color: '#6b4423', solid: true, hardness: 1.5 }, // Ставится игроком — сплошное, сквозь НЕ пройти
  // ===== v8: новые руды, стройматериалы и декор =====
  45: { name: 'Дубовые доски', color: '#c8935a', solid: true, hardness: 1.6 },
  46: { name: 'Мрамор', color: '#d8d4e0', solid: true, hardness: 3.2 },
  47: { name: 'Золотой блок', color: '#f4d03f', solid: true, hardness: 3, light: 4 },
  48: { name: 'Кристальный блок', color: '#7df9ff', solid: true, hardness: 3.4, light: 9 },
  49: { name: 'Черепица', color: '#b04a34', solid: true, hardness: 2.2 },
  50: { name: 'Окно', color: '#a8d8f0', solid: true, hardness: 0.6, transparent: true },
  51: { name: 'Лампа', color: '#ffcf6a', solid: true, hardness: 0.8, light: 14 },
  54: { name: 'Прилавок', color: '#a8763e', solid: true, hardness: 2.2, special: 'shopblock' },
  56: { name: 'Оловянная руда', color: '#7a7a7a', solid: true, hardness: 3.4, ore: '#b8c4cc' },
  57: { name: 'Платиновая руда', color: '#7a7a7a', solid: true, hardness: 4.6, ore: '#e8ecff' },
  58: { name: 'Аметистовая руда', color: '#7a7a7a', solid: true, hardness: 4.8, ore: '#b56dff' },
  59: { name: 'Титановая руда', color: '#7a7a7a', solid: true, hardness: 5.6, ore: '#9fd8c8' },
  52: { name: 'Глина', color: '#c07a52', solid: true, hardness: 0.9 },
  55: { name: 'Пень', color: '#7a5028', solid: false, hardness: 1.2, decor: true, playerPassable: true },
  53: { name: 'Дверной проём', color: '#3a2414', solid: false, hardness: 0.1, decor: true, playerPassable: true },
  60: { name: 'Дверь', color: '#8a5a30', solid: true, hardness: 1.3, door: true },
  61: { name: 'Дверь', color: '#8a5a30', solid: true, hardness: 1.3, door: true },
};
const doorOpen = new Set();

// ============ ПРЕДМЕТЫ ============
const ITEMS = {
  dirt: { name: 'Земля', block: 1, stack: 99, color: '#8b5a2b', cat: 'block' },
  grass: { name: 'Трава', block: 2, stack: 99, color: '#5cb048', cat: 'block' },
  stone: { name: 'Камень', block: 3, stack: 99, color: '#7a7a7a', cat: 'block' },
  wood: { name: 'Брёвна', block: 38, stack: 99, color: '#6b4423', cat: 'block', desc: 'Сплошной блок — сквозь него не пройти' },
  leaves: { name: 'Листва', block: 5, stack: 99, color: '#2d6a1e', cat: 'block' },
  coal: { name: 'Уголь', stack: 99, color: '#222', cat: 'ore' },
  copper: { name: 'Медь', stack: 99, color: '#d97a3a', cat: 'ore' },
  iron: { name: 'Железо', stack: 99, color: '#d4a574', cat: 'ore' },
  silver: { name: 'Серебро', stack: 99, color: '#d0d0e0', cat: 'ore' },
  gold: { name: 'Золото', stack: 99, color: '#f4d03f', cat: 'ore' },
  diamond: { name: 'Алмаз', stack: 99, color: '#4dd0e1', cat: 'ore' },
  plank: { name: 'Доски', block: 12, stack: 99, color: '#b8864a', cat: 'block' },
  bench: { name: 'Верстак', block: 13, stack: 99, color: '#8b5a2b', cat: 'station' },
  sand: { name: 'Песок', block: 14, stack: 99, color: '#e8d88a', cat: 'block' },
  snow: { name: 'Снег', block: 15, stack: 99, color: '#f0f5ff', cat: 'block' },
  ice: { name: 'Лёд', block: 16, stack: 99, color: '#a0d8e8', cat: 'block' },
  cactus: { name: 'Кактус', block: 17, stack: 99, color: '#3a7a2a', cat: 'block', desc: 'Можно проходить' },
  chest: { name: 'Сундук', block: 21, stack: 99, color: '#8b5a2b', cat: 'station' },
  glass: { name: 'Стекло', block: 22, stack: 99, color: '#c0e8f0', cat: 'block' },
  brick: { name: 'Кирпич', block: 23, stack: 99, color: '#a04030', cat: 'block' },
  obsidian: { name: 'Обсидиан', block: 31, stack: 99, color: '#1a0a2a', cat: 'block', desc: 'Очень прочный' },
  flower: { name: 'Цветок', block: 24, stack: 99, color: '#ff69b4', cat: 'decor' },
  mushroom: { name: 'Гриб', block: 25, stack: 99, color: '#c04040', cat: 'food', food: 5 },
  tallgrass: { name: 'Трава', block: 26, stack: 99, color: '#4a8f3a', cat: 'decor' },
  torch: { name: 'Факел', block: 27, stack: 99, color: '#ffaa00', cat: 'decor' },
  seed: { name: 'Семена', block: 28, stack: 99, color: '#d4a574', cat: 'seed' },
  wheat: { name: 'Пшеница', stack: 99, color: '#e8c872', cat: 'material' },
  hellstone: { name: 'Адский камень', block: 30, stack: 99, color: '#4a1a1a', cat: 'ore' },
  apple: { name: 'Яблоко', stack: 99, color: '#e74c3c', cat: 'food', food: 15 },
  bread: { name: 'Хлеб', stack: 99, color: '#d4a574', cat: 'food', food: 25 },
  meat: { name: 'Сырое мясо', stack: 99, color: '#c0392b', cat: 'food', food: 10 },
  cookedmeat: { name: 'Жар. мясо', stack: 99, color: '#8b4513', cat: 'food', food: 50 },
  fish: { name: 'Рыба', stack: 99, color: '#3498db', cat: 'food', food: 20 },
  goldfish: { name: 'Золотая рыба', stack: 99, color: '#f5d76e', cat: 'food', use: 'fullheal', desc: 'Съешь — восстановит ВСЁ здоровье и сытость' },
  cookedfish: { name: 'Жар. рыба', stack: 99, color: '#d4a574', cat: 'food', food: 40 },
  hpPot: { name: 'Зелье лечения', stack: 20, color: '#e74c3c', cat: 'potion', use: 'heal', value: 50 },
  speedPot: { name: 'Зелье скорости', stack: 20, color: '#3498db', cat: 'potion', use: 'speed', value: 30 },
  strengthPot: { name: 'Зелье силы', stack: 20, color: '#e67e22', cat: 'potion', use: 'strength', value: 10 },
  nightPot: { name: 'Зелье ночи', stack: 20, color: '#2c3e50', cat: 'potion', use: 'night', value: 60 },
  jumpPot: { name: 'Зелье прыжка', stack: 20, color: '#9b59b6', cat: 'potion', use: 'jump', value: 30 },
  doublePot: { name: 'Зелье двойн. прыжка', stack: 20, color: '#e0a0ff', cat: 'potion', use: 'doublejump', value: 60 },
  wpick: { name: 'Дер. кирка', tool: 'pick', power: 2, stack: 1, color: '#b8864a', cat: 'tool', dmg: 3, tier: 0 },
  cpick: { name: 'Мед. кирка', tool: 'pick', power: 3, stack: 1, color: '#d97a3a', cat: 'tool', dmg: 4, tier: 1 },
  spick: { name: 'Кам. кирка', tool: 'pick', power: 3, stack: 1, color: '#aaa', cat: 'tool', dmg: 4, tier: 1 },
  ipick: { name: 'Жел. кирка', tool: 'pick', power: 4, stack: 1, color: '#ddd', cat: 'tool', dmg: 5, tier: 2 },
  gpick: { name: 'Зол. кирка', tool: 'pick', power: 5, stack: 1, color: '#f4d03f', cat: 'tool', dmg: 6, tier: 3 },
  dpick: { name: 'Алм. кирка', tool: 'pick', power: 6, stack: 1, color: '#4dd0e1', cat: 'tool', dmg: 8, tier: 4 },
  hpick: { name: 'Ад. кирка', tool: 'pick', power: 7, stack: 1, color: '#8b0000', cat: 'tool', dmg: 10, tier: 5 },
  opick: { name: 'Обс. кирка', tool: 'pick', power: 8, stack: 1, color: '#3a1a5a', cat: 'tool', dmg: 12, tier: 6 },
  wsword: { name: 'Дер. меч', tool: 'sword', stack: 1, color: '#b8864a', cat: 'weapon', dmg: 8, reach: 45, tier: 0 },
  csword: { name: 'Мед. меч', tool: 'sword', stack: 1, color: '#d97a3a', cat: 'weapon', dmg: 11, reach: 48, tier: 1 },
  ssword: { name: 'Кам. меч', tool: 'sword', stack: 1, color: '#aaa', cat: 'weapon', dmg: 12, reach: 50, tier: 1 },
  isword: { name: 'Жел. меч', tool: 'sword', stack: 1, color: '#ddd', cat: 'weapon', dmg: 18, reach: 55, tier: 2 },
  gsword: { name: 'Зол. меч', tool: 'sword', stack: 1, color: '#f4d03f', cat: 'weapon', dmg: 22, reach: 58, tier: 3 },
  dsword: { name: 'Алм. меч', tool: 'sword', stack: 1, color: '#4dd0e1', cat: 'weapon', dmg: 30, reach: 65, tier: 4 },
  hsword: { name: 'Ад. меч', tool: 'sword', stack: 1, color: '#8b0000', cat: 'weapon', dmg: 40, reach: 70, tier: 5 },
  osword: { name: 'Обс. меч', tool: 'sword', stack: 1, color: '#3a1a5a', cat: 'weapon', dmg: 50, reach: 75, tier: 6 },
  fbolt: { name: 'Огненный посох', tool: 'staff', stack: 1, color: '#ff4400', cat: 'weapon', dmg: 20, reach: 300, mana: 5, projType: 'fire' },
  ibolt: { name: 'Ледяной посох', tool: 'staff', stack: 1, color: '#4dd0e1', cat: 'weapon', dmg: 15, reach: 300, mana: 4, projType: 'ice', slow: true },
  lbolt: { name: 'Посох молний', tool: 'staff', stack: 1, color: '#f4d03f', cat: 'weapon', dmg: 25, reach: 350, mana: 7, projType: 'lightning', chain: 3 },
  mbolt: { name: 'Посох тьмы', tool: 'staff', stack: 1, color: '#6a1a8a', cat: 'weapon', dmg: 35, reach: 400, mana: 10, projType: 'dark', pierce: true },
  whelm: { name: 'Дер. шлем', armor: 'head', defense: 2, stack: 1, color: '#b8864a', cat: 'armor', tier: 0 },
  wchest: { name: 'Дер. нагр.', armor: 'body', defense: 3, stack: 1, color: '#b8864a', cat: 'armor', tier: 0 },
  wlegs: { name: 'Дер. поножи', armor: 'legs', defense: 2, stack: 1, color: '#b8864a', cat: 'armor', tier: 0 },
  ibhelm: { name: 'Жел. шлем', armor: 'head', defense: 4, stack: 1, color: '#ddd', cat: 'armor', tier: 2 },
  ibchest: { name: 'Жел. нагр.', armor: 'body', defense: 6, stack: 1, color: '#ddd', cat: 'armor', tier: 2 },
  iblegs: { name: 'Жел. поножи', armor: 'legs', defense: 5, stack: 1, color: '#ddd', cat: 'armor', tier: 2 },
  dhelm: { name: 'Алм. шлем', armor: 'head', defense: 7, stack: 1, color: '#4dd0e1', cat: 'armor', tier: 4 },
  dchest: { name: 'Алм. нагр.', armor: 'body', defense: 10, stack: 1, color: '#4dd0e1', cat: 'armor', tier: 4 },
  dlegs: { name: 'Алм. поножи', armor: 'legs', defense: 8, stack: 1, color: '#4dd0e1', cat: 'armor', tier: 4 },
  ohelm: { name: 'Обс. шлем', armor: 'head', defense: 10, stack: 1, color: '#3a1a5a', cat: 'armor', tier: 6 },
  ochest: { name: 'Обс. нагр.', armor: 'body', defense: 14, stack: 1, color: '#3a1a5a', cat: 'armor', tier: 6 },
  olegs: { name: 'Обс. поножи', armor: 'legs', defense: 12, stack: 1, color: '#3a1a5a', cat: 'armor', tier: 6 },
  gel: { name: 'Гель', stack: 99, color: '#4a8f3a', cat: 'material' },
  bone: { name: 'Кость', stack: 99, color: '#f0f0e0', cat: 'material' },
  wolfPelt: { name: 'Шкура волка', stack: 99, color: '#6a5a4a', cat: 'material' },
  magicDust: { name: 'Маг. пыль', stack: 99, color: '#c080ff', cat: 'material' },
  golemCore: { name: 'Ядро голема', stack: 99, color: '#ff8800', cat: 'material' },
  arrow: { name: 'Стрела', stack: 99, color: '#8b4513', cat: 'ammo' },
  gunpowder: { name: 'Порох', stack: 99, color: '#2f2f2f', cat: 'material', desc: 'Из угля и серы. Нужен для пуль.' },
  bullet: { name: 'Пуля', stack: 99, color: '#c9a227', cat: 'ammo', desc: 'Боеприпас для пистолета и ружья' },
  flintlock: { name: 'Кремнёвый пистолет', tool: 'gun', gun: 'pistol', stack: 1, color: '#5a4a3a', cat: 'weapon', dmg: 26, reach: 460, speed: 0.85, ammo: 'bullet', spread: 0.03, noise: 1, tier: 1, maxDura: 260 },
  blunderbuss: { name: 'Мушкетон', tool: 'gun', gun: 'blunderbuss', stack: 1, color: '#7a5a30', cat: 'weapon', dmg: 18, reach: 300, speed: 1.5, ammo: 'bullet', pellets: 5, spread: 0.22, noise: 1.4, tier: 2, maxDura: 320 },
  musket: { name: 'Снайперский мушкет', tool: 'gun', gun: 'musket', stack: 1, color: '#4a3a2a', cat: 'weapon', dmg: 62, reach: 900, speed: 1.7, ammo: 'bullet', spread: 0.005, noise: 1.6, tier: 4, maxDura: 400 },
  arcaneRevolver: { name: 'Аркан-револьвер', tool: 'gun', gun: 'revolver', stack: 1, color: '#6a3aa0', cat: 'weapon', dmg: 34, reach: 520, speed: 0.55, ammo: 'bullet', spread: 0.02, noise: 1, tier: 5, maxDura: 350, glow: '#a06aff' },
  bow: { name: 'Лук', tool: 'bow', stack: 1, color: '#8b4513', cat: 'weapon', dmg: 12, reach: 400 },
  hook: { name: 'Крюк-кошка', tool: 'hook', stack: 1, color: '#aaa', cat: 'tool' },
  rope: { name: 'Верёвка', stack: 99, color: '#d4a574', cat: 'material' },
  coin: { name: 'Монета', stack: 999, color: '#f4d03f', cat: 'currency' },
  heart: { name: 'Кристалл жизни', stack: 20, color: '#e74c3c', cat: 'special', use: 'maxhp', value: 20 },
  star: { name: 'Кристалл маны', stack: 20, color: '#3498db', cat: 'special', use: 'maxmana', value: 20 },
  petfood: { name: 'Корм', stack: 99, color: '#d4a574', cat: 'special', use: 'pet' },
  egg: { name: 'Яйцо питомца', stack: 1, color: '#fff5a0', cat: 'special', use: 'summon' },
};

// ============ РЕЦЕПТЫ ============
const RECIPES = [
  { out: ['gunpowder', 4], in: [['coal', 2], ['sand', 1]], need: null },
  { out: ['bullet', 12], in: [['gunpowder', 2], ['iron', 2]], need: 'bench' },
  { out: ['flintlock', 1], in: [['iron', 8], ['wood', 6], ['gunpowder', 4]], need: 'bench' },
  { out: ['blunderbuss', 1], in: [['iron', 14], ['wood', 10], ['gunpowder', 8]], need: 'bench' },
  { out: ['musket', 1], in: [['silver', 10], ['iron', 12], ['wood', 8], ['gunpowder', 12]], need: 'bench' },
  { out: ['arcaneRevolver', 1], in: [['magicDust', 8], ['platinum', 4], ['gold', 6], ['gunpowder', 16]], need: 'bench' },
  { out: ['plank', 4], in: [['wood', 1]], need: null },
  { out: ['torch', 4], in: [['coal', 1], ['wood', 1]], need: null },
  { out: ['bench', 1], in: [['plank', 10]], need: null },
  { out: ['chest', 1], in: [['plank', 8]], need: 'bench' },
  { out: ['glass', 4], in: [['sand', 4]], need: 'bench' },
  { out: ['brick', 4], in: [['stone', 4], ['coal', 1]], need: 'bench' },
  { out: ['obsidian', 1], in: [['hellstone', 2], ['coal', 2]], need: 'bench' },
  { out: ['rope', 5], in: [['gel', 3]], need: null },
  { out: ['bread', 2], in: [['wheat', 3]], need: null },
  { out: ['arrow', 10], in: [['plank', 1], ['stone', 1]], need: 'bench' },
  { out: ['bow', 1], in: [['plank', 5], ['rope', 3]], need: 'bench' },
  { out: ['rod', 1], in: [['plank', 3], ['rope', 2]], need: 'bench' },
  { out: ['hook', 1], in: [['iron', 5], ['rope', 10]], need: 'bench' },
  { out: ['wpick', 1], in: [['plank', 3], ['wood', 2]], need: 'bench' },
  { out: ['wsword', 1], in: [['plank', 4], ['wood', 1]], need: 'bench' },
  { out: ['whelm', 1], in: [['plank', 5]], need: 'bench' },
  { out: ['wchest', 1], in: [['plank', 8]], need: 'bench' },
  { out: ['wlegs', 1], in: [['plank', 6]], need: 'bench' },
  { out: ['cpick', 1], in: [['copper', 3], ['wood', 2]], need: 'bench' },
  { out: ['csword', 1], in: [['copper', 4], ['wood', 1]], need: 'bench' },
  { out: ['spick', 1], in: [['stone', 3], ['wood', 2]], need: 'bench' },
  { out: ['ssword', 1], in: [['stone', 4], ['wood', 1]], need: 'bench' },
  { out: ['ipick', 1], in: [['iron', 3], ['wood', 2]], need: 'bench' },
  { out: ['isword', 1], in: [['iron', 4], ['wood', 1]], need: 'bench' },
  { out: ['ibhelm', 1], in: [['iron', 5]], need: 'bench' },
  { out: ['ibchest', 1], in: [['iron', 8]], need: 'bench' },
  { out: ['iblegs', 1], in: [['iron', 6]], need: 'bench' },
  { out: ['gpick', 1], in: [['gold', 3], ['wood', 2]], need: 'bench' },
  { out: ['gsword', 1], in: [['gold', 4], ['wood', 1]], need: 'bench' },
  { out: ['dpick', 1], in: [['diamond', 3], ['wood', 2]], need: 'bench' },
  { out: ['dsword', 1], in: [['diamond', 4], ['wood', 1]], need: 'bench' },
  { out: ['dhelm', 1], in: [['diamond', 5]], need: 'bench' },
  { out: ['dchest', 1], in: [['diamond', 8]], need: 'bench' },
  { out: ['dlegs', 1], in: [['diamond', 6]], need: 'bench' },
  { out: ['hpick', 1], in: [['hellstone', 5], ['gold', 2]], need: 'bench' },
  { out: ['hsword', 1], in: [['hellstone', 6], ['gold', 2]], need: 'bench' },
  { out: ['opick', 1], in: [['obsidian', 4], ['golemCore', 2]], need: 'bench' },
  { out: ['osword', 1], in: [['obsidian', 5], ['golemCore', 2]], need: 'bench' },
  { out: ['ohelm', 1], in: [['obsidian', 6]], need: 'bench' },
  { out: ['ochest', 1], in: [['obsidian', 10]], need: 'bench' },
  { out: ['olegs', 1], in: [['obsidian', 8]], need: 'bench' },
  { out: ['fbolt', 1], in: [['gold', 3], ['hellstone', 5], ['magicDust', 5]], need: 'bench' },
  { out: ['ibolt', 1], in: [['silver', 3], ['ice', 10], ['magicDust', 5]], need: 'bench' },
  { out: ['lbolt', 1], in: [['gold', 5], ['diamond', 2], ['magicDust', 10]], need: 'bench' },
  { out: ['mbolt', 1], in: [['obsidian', 3], ['golemCore', 3], ['magicDust', 15]], need: 'bench' },
  { out: ['hpPot', 1], in: [['mushroom', 2], ['gel', 3]], need: 'bench' },
  { out: ['speedPot', 1], in: [['cactus', 2], ['gel', 3]], need: 'bench' },
  { out: ['strengthPot', 1], in: [['iron', 1], ['mushroom', 2]], need: 'bench' },
  { out: ['nightPot', 1], in: [['mushroom', 3], ['coal', 2]], need: 'bench' },
  { out: ['jumpPot', 1], in: [['gel', 5], ['flower', 3]], need: 'bench' },
  { out: ['doublePot', 1], in: [['magicDust', 5], ['gel', 5], ['flower', 3]], need: 'bench' },
  { out: ['cookedmeat', 1], in: [['meat', 1], ['coal', 1]], need: 'bench' },
  { out: ['cookedfish', 1], in: [['fish', 1], ['coal', 1]], need: 'bench' },
  { out: ['rpick', 1], in: [['ruby', 3], ['wood', 2]], need: 'bench' },
  { out: ['rsword', 1], in: [['ruby', 4], ['wood', 1]], need: 'bench' },
];

// ===== НОВЫЕ ПРЕДМЕТЫ (v3) =====
Object.assign(ITEMS, {
  ruby:   { name: 'Рубин', stack: 99, color: '#ff2d55', cat: 'ore', desc: 'Редкий самоцвет из глубин. Основа рубинового оружия' },
  rpick:  { name: 'Руб. кирка', tool: 'pick', power: 7, stack: 1, color: '#ff2d55', cat: 'tool', dmg: 10, tier: 5 },
  rsword: { name: 'Руб. меч', tool: 'sword', stack: 1, color: '#ff2d55', cat: 'weapon', dmg: 34, reach: 70, tier: 5, desc: 'Клинок из чистого рубина' },
  vine: { name: 'Лиана', block: 32, stack: 99, color: '#3f9b3f', cat: 'material', desc: 'Свисает в лиановых пещерах. По ней можно лазить (W/S)' },
  moss: { name: 'Мох', block: 33, stack: 99, color: '#4f8f4a', cat: 'block' },
  crystal: { name: 'Кристалл пещер', block: 34, stack: 99, color: '#7df9ff', cat: 'ore', desc: 'Светится. Нужен для редкого оружия' },
  glowshroom: { name: 'Светогриб', block: 35, stack: 99, color: '#6af0c8', cat: 'decor' },
  dagger:  { name: 'Кинжал охотника', wk: 'dagger', pal: ['#6e7580', '#b8c0cc', '#f2f6fa'], gem: '#c0392b', dmg: 13, reach: 42, speed: 0.17, desc: 'Очень быстрые удары' },
  katana:  { name: 'Катана', wk: 'katana', pal: ['#59616e', '#cfd6e0', '#ffffff'], gem: '#e74c3c', dmg: 30, reach: 66, speed: 0.26, desc: 'Острая сталь серебра' },
  spear:   { name: 'Копьё', wk: 'spear', pal: ['#7a7f88', '#c4cbd4', '#ffffff'], dmg: 26, reach: 100, speed: 0.42, desc: 'Огромная дальность' },
  waxe:    { name: 'Боевой топор', wk: 'axe', pal: ['#5a5f68', '#aab2bd', '#e8eef5'], dmg: 34, reach: 58, speed: 0.5, desc: 'Тяжёлый, но мощный' },
  hammer:  { name: 'Молот гор', wk: 'hammer', pal: ['#4a4a52', '#7f8794', '#c5ccd6'], dmg: 30, reach: 56, speed: 0.6, desc: 'Сокрушает врагов' },
  claymore:{ name: 'Клеймор', wk: 'great', pal: ['#55606e', '#b9c3d0', '#f4f8ff'], gem: '#3498db', dmg: 40, reach: 78, speed: 0.5, desc: 'Двуручный меч рыцарей' },
  vineblade:{ name: 'Лозовой клинок', wk: 'sword', ext: 'vine', pal: ['#1f6b2a', '#4fb64a', '#b6f58a'], gem: '#ff5fa2', glow: '#7dff7d', ls: 0.25, dmg: 19, reach: 56, speed: 0.3, desc: 'Лечит при ударе (25% урона)' },
  frost:   { name: 'Ледяная рапира', wk: 'katana', ext: 'frost', pal: ['#5aa4d6', '#bfe8ff', '#ffffff'], gem: '#4dd0e1', glow: '#9fe8ff', dmg: 30, reach: 68, speed: 0.25, desc: 'Холодный блеск вечной мерзлоты' },
  crystalblade:{ name: 'Кристальный меч', wk: 'sword', ext: 'crystal', pal: ['#1aa3c7', '#7df9ff', '#ffffff'], gem: '#ff9bf5', glow: '#7df9ff', dmg: 46, reach: 76, speed: 0.3, desc: 'Выкован из кристаллов пещер' },
  scythe:  { name: 'Коса жнеца', wk: 'scythe', pal: ['#8f8f80', '#e6e3d2', '#fffff0'], ls: 0.15, dmg: 38, reach: 94, speed: 0.45, desc: 'Костяной серп, лечит (15%)' },
  trident: { name: 'Трезубец глубин', wk: 'trident', pal: ['#2e6a8f', '#59b3d8', '#d6f4ff'], glow: '#59b3d8', dmg: 36, reach: 90, speed: 0.4, desc: 'Серебро и лёд' },
  flameblade:{ name: 'Клинок магмы', wk: 'sword', ext: 'flame', pal: ['#a01a00', '#ff6a00', '#ffe066'], gem: '#ffd23f', glow: '#ff7a1a', dmg: 56, reach: 78, speed: 0.3, desc: 'Раскалённый адским камнем' },
  voidblade:{ name: 'Клинок пустоты', wk: 'great', ext: 'void', pal: ['#2a0a4a', '#7a2fd0', '#e0a8ff'], gem: '#ff4fd8', glow: '#b060ff', ls: 0.12, dmg: 80, reach: 90, speed: 0.38, desc: 'Высасывает жизнь (12%)' },
  rod:  { name: 'Удочка', tool: 'rod', stack: 1, color: '#7a5230', cat: 'tool', dmg: 2, maxDura: 110, desc: 'Клик — забросить к курсору (целься в воду). Когда над поплавком «!» — клик, чтобы подсечь' },
});
for (const id in ITEMS) {
  const it = ITEMS[id];
  if (it.tool === 'sword' && !it.wk) it.wk = 'sword';
  if (it.wk) { it.tool = 'sword'; it.cat = 'weapon'; it.stack = 1; it.color = it.color || (it.pal ? it.pal[1] : '#ccc'); }
}
// цвета для старых мечей: палитра из основного цвета
(function () {
  const sh = (hex, k) => { const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const f = v => Math.max(0, Math.min(255, Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k)));
    return '#' + [f(r), f(g), f(b)].map(v => v.toString(16).padStart(2, '0')).join(''); };
  for (const id in ITEMS) { const it = ITEMS[id]; if (it.wk && !it.pal) { it.pal = [sh(it.color, -0.45), it.color, sh(it.color, 0.6)];
    if (['osword', 'hsword', 'dsword'].includes(id)) it.glow = it.color; it.gem = it.gem || sh(it.color, 0.3); } }
})();

Object.assign(BLOCKS, {
  32: { name: 'Лиана', color: '#3f9b3f', solid: false, hardness: 0.2, decor: true, playerPassable: true },
  33: { name: 'Мох', color: '#5a6a5a', solid: true, hardness: 2 },
  34: { name: 'Кристалл', color: '#5c5f6a', solid: true, hardness: 3, light: 7 },
  35: { name: 'Светогриб', color: '#6af0c8', solid: false, hardness: 0.1, decor: true, light: 6, playerPassable: true },
  36: { name: 'Сталактит', color: '#7a7a7a', solid: false, hardness: 0.4, decor: true, playerPassable: true },
  39: { name: 'Лестница', color: '#a8763e', solid: false, hardness: 0.6, decor: true, playerPassable: true },
  40: { name: 'Крепь', color: '#6b4423', solid: false, hardness: 1, decor: true, playerPassable: true },
  41: { name: 'Балка', color: '#7a5030', solid: false, hardness: 1, decor: true, playerPassable: true },
  42: { name: 'Рельсы', color: '#6a6e76', solid: false, hardness: 0.8, decor: true, playerPassable: true },
  43: { name: 'Вагонетка', color: '#5a5f66', solid: false, hardness: 1.2, decor: true, playerPassable: true },
  44: { name: 'Фонарь', color: '#ffcf6a', solid: false, hardness: 0.3, decor: true, light: 13, playerPassable: true },
});
BLOCKS[28].color = '#7a9a3a'; BLOCKS[29].color = '#e8c872';
Object.assign(ITEMS, {
  ladder: { name: 'Лестница', block: 39, stack: 99, color: '#a8763e', cat: 'decor', desc: 'По ней можно лазить (W/S). Ставится у стены или к другой лестнице' },
  lantern: { name: 'Фонарь', block: 44, stack: 99, color: '#ffcf6a', cat: 'decor', desc: 'Яркий фонарь: вешается под потолок или ставится на пол' },
});
RECIPES.push({ out: ['ladder', 4], in: [['plank', 3]], need: null }, { out: ['lantern', 1], in: [['iron', 1], ['torch', 1]], need: 'bench' });
RECIPES.push(
  { out: ['oakplank', 4], in: [['wood', 1]], need: null },
  { out: ['bronze', 2], in: [['copper', 1], ['tin', 1]], need: 'bench' },
  { out: ['counter', 1], in: [['oakplank', 4], ['wood', 2]], need: 'bench' },
  { out: ['door', 2], in: [['plank', 6]], need: null },
  { out: ['backpack', 1], in: [['wolfPelt', 4], ['rope', 2]], need: 'bench' },
  { out: ['tpick', 1], in: [['tin', 3], ['wood', 2]], need: 'bench' },
  { out: ['bpick', 1], in: [['bronze', 3], ['wood', 2]], need: 'bench' },
  { out: ['ppick', 1], in: [['platinum', 3], ['wood', 2]], need: 'bench' },
  { out: ['apick', 1], in: [['amethyst', 3], ['wood', 2]], need: 'bench' },
  { out: ['tipick', 1], in: [['titanium', 3], ['obsidian', 1]], need: 'bench' },
  { out: ['waxe2', 1], in: [['plank', 3], ['wood', 2]], need: null },
  { out: ['caxe', 1], in: [['copper', 3], ['wood', 2]], need: 'bench' },
  { out: ['saxe', 1], in: [['stone', 3], ['wood', 2]], need: 'bench' },
  { out: ['iaxe', 1], in: [['iron', 3], ['wood', 2]], need: 'bench' },
  { out: ['gaxe', 1], in: [['gold', 3], ['wood', 2]], need: 'bench' },
  { out: ['daxe', 1], in: [['diamond', 3], ['wood', 2]], need: 'bench' },
  { out: ['haxe', 1], in: [['hellstone', 5], ['gold', 2]], need: 'bench' },
  { out: ['oaxe', 1], in: [['obsidian', 4], ['golemCore', 2]], need: 'bench' },
  { out: ['windowp', 4], in: [['glass', 4], ['plank', 1]], need: 'bench' },
  { out: ['roof', 6], in: [['brick', 3], ['clay', 2]], need: 'bench' },
  { out: ['marble', 2], in: [['stone', 3], ['sand', 1]], need: 'bench' },
  { out: ['lampblock', 1], in: [['lantern', 1], ['gold', 2]], need: 'bench' },
  { out: ['goldblock', 1], in: [['gold', 9]], need: 'bench' },
  { out: ['crystalblock', 1], in: [['crystal', 4], ['glass', 2]], need: 'bench' },
  { out: ['brpick', 1], in: [['bronze', 4], ['wood', 2]], need: 'bench' },
);

// ===== v8: НОВЫЕ ПРЕДМЕТЫ =====
Object.assign(ITEMS, {
  tin:      { name: 'Олово', stack: 99, color: '#b8c4cc', cat: 'ore', desc: 'Мягкий металл. Из него куют бронзу' },
  bronze:   { name: 'Бронза', stack: 99, color: '#d4a06a', cat: 'ore', desc: 'Сплав меди и олова' },
  platinum: { name: 'Платина', stack: 99, color: '#e8ecff', cat: 'ore', desc: 'Благородный металл глубин' },
  amethyst: { name: 'Аметист', stack: 99, color: '#b56dff', cat: 'ore', desc: 'Фиолетовый самоцвет, светится в темноте' },
  titanium: { name: 'Титан', stack: 99, color: '#9fd8c8', cat: 'ore', desc: 'Самый прочный металл мира' },
  oakplank: { name: 'Дубовые доски', block: 45, stack: 99, color: '#c8935a', cat: 'block' },
  marble:   { name: 'Мрамор', block: 46, stack: 99, color: '#d8d4e0', cat: 'block' },
  goldblock:{ name: 'Золотой блок', block: 47, stack: 99, color: '#f4d03f', cat: 'block', desc: 'Дорого-богато' },
  crystalblock: { name: 'Крист. блок', block: 48, stack: 99, color: '#7df9ff', cat: 'block', desc: 'Светится ярко-голубым' },
  roof:     { name: 'Черепица', block: 49, stack: 99, color: '#b04a34', cat: 'block' },
  windowp:  { name: 'Окно', block: 50, stack: 99, color: '#a8d8f0', cat: 'block' },
  lampblock:{ name: 'Лампа', block: 51, stack: 99, color: '#ffcf6a', cat: 'block', desc: 'Очень яркий свет' },
  counter:  { name: 'Прилавок', block: 54, stack: 99, color: '#a8763e', cat: 'block', desc: 'Деревянный прилавок с ящиками и товаром на столешнице' },
  door:     { name: 'Дверь', block: 60, stack: 99, color: '#8a5a30', cat: 'block', desc: 'ПКМ — открыть или закрыть. Занимает два блока в высоту' },
  backpack: { name: 'Рюкзак', armor: 'back', stack: 1, color: '#6b4423', cat: 'armor', desc: '12 дополнительных ячеек. Надень в слот «Рюкзак»' },
  tpick: { name: 'Олов. кирка', tool: 'pick', power: 3, stack: 1, color: '#b8c4cc', cat: 'tool', dmg: 4, tier: 1 },
  tsword:{ name: 'Олов. меч', tool: 'sword', stack: 1, color: '#b8c4cc', cat: 'weapon', dmg: 12, reach: 48, tier: 1 },
  bpick: { name: 'Брон. кирка', tool: 'pick', power: 4, stack: 1, color: '#d4a06a', cat: 'tool', dmg: 5, tier: 2 },
  bsword:{ name: 'Брон. меч', tool: 'sword', stack: 1, color: '#d4a06a', cat: 'weapon', dmg: 19, reach: 56, tier: 2 },
  ppick: { name: 'Плат. кирка', tool: 'pick', power: 6, stack: 1, color: '#e8ecff', cat: 'tool', dmg: 8, tier: 3 },
  psword:{ name: 'Плат. меч', tool: 'sword', stack: 1, color: '#e8ecff', cat: 'weapon', dmg: 27, reach: 62, tier: 3 },
  apick: { name: 'Амет. кирка', tool: 'pick', power: 7, stack: 1, color: '#b56dff', cat: 'tool', dmg: 10, tier: 5, glow: '#b56dff' },
  asword:{ name: 'Амет. меч', tool: 'sword', stack: 1, color: '#b56dff', cat: 'weapon', dmg: 42, reach: 72, tier: 5, glow: '#b56dff' },
  tipick:{ name: 'Титан. кирка', tool: 'pick', power: 9, stack: 1, color: '#9fd8c8', cat: 'tool', dmg: 13, tier: 6 },
  tisword:{name: 'Титан. меч', tool: 'sword', stack: 1, color: '#9fd8c8', cat: 'weapon', dmg: 58, reach: 82, tier: 6 },
  cordwood: { name: 'Ствол древеня', stack: 9, color: '#4a6a34', cat: 'material', desc: 'Живая древесина. Из неё выйдет легендарный топор' },
  feather: { name: 'Перо', stack: 99, color: '#f2f4ff', cat: 'material', desc: 'Лёгкое, как облако' },
  sprig: { name: 'Веточка', stack: 99, color: '#8a5a2e', cat: 'material', desc: 'Полезная мелочь для инструментов' },
  fiber: { name: 'Волокно', stack: 99, color: '#c8d488', cat: 'material', desc: 'Из него вьют верёвку' },
  flint: { name: 'Кремень', stack: 99, color: '#6a6e78', cat: 'material', desc: 'Искра для огня' },
  petal: { name: 'Лепесток', stack: 99, color: '#ff8ac8', cat: 'material', desc: 'Красота и зелья' },
  clay: { name: 'Глина', block: 52, stack: 99, color: '#c07a52', cat: 'block', desc: 'Комки глины у воды. Нужна для черепицы' },
  brpick: { name: 'Брон. кирка+', tool: 'pick', power: 4, stack: 1, color: '#c8804a', cat: 'tool', dmg: 6, tier: 2 },
  tahawk: { name: 'Титан. топор', wk: 'axe', pal: ['#4a6a60', '#7ab8a8', '#c8f0e4'], dmg: 48, reach: 62, speed: 0.5, tier: 6, axe: 6, desc: 'Валит деревья одним ударом' },
  axtitan:{ name: 'Титан. кирка-топор', wk: 'hammer', pal: ['#4a6a60', '#9fd8c8', '#e0fff4'], dmg: 44, reach: 60, speed: 0.55, tier: 6, axe: 5, desc: 'И кирка, и топор' },
});

// ===== ТОПОРЫ (v8): отдельный класс инструмента =====
Object.assign(ITEMS, {
  waxe2:   { name: 'Деревянный топор', wk: 'axe', pal: ['#8a5a30', '#c8935a', '#f0d0a0'], dmg: 7, reach: 50, speed: 0.5, axe: 3, tier: 0 },
  caxe:    { name: 'Медный топор',     wk: 'axe', pal: ['#8a3a18', '#d97a3a', '#ffb87a'], dmg: 11, reach: 52, speed: 0.48, axe: 4, tier: 1 },
  saxe:    { name: 'Каменный топор',   wk: 'axe', pal: ['#4a4a52', '#9a9aa6', '#d8d8e0'], dmg: 12, reach: 52, speed: 0.5, axe: 4, tier: 1 },
  iaxe:    { name: 'Железный топор',   wk: 'axe', pal: ['#5a6068', '#c8d0da', '#f4f8ff'], dmg: 20, reach: 56, speed: 0.45, axe: 5, tier: 2 },
  gaxe:    { name: 'Золотой топор',    wk: 'axe', pal: ['#8a6a10', '#f4d03f', '#fff2a0'], dmg: 24, reach: 56, speed: 0.42, axe: 5, tier: 3 },
  daxe:    { name: 'Алмазный топор',   wk: 'axe', pal: ['#1a8a9a', '#4dd0e1', '#c8f8ff'], dmg: 32, reach: 58, speed: 0.4, axe: 6, tier: 4 },
  haxe:    { name: 'Адский топор',     wk: 'axe', pal: ['#6a0a00', '#c02a10', '#ff9a4a'], dmg: 42, reach: 60, speed: 0.42, axe: 7, tier: 5 },
  oaxe:    { name: 'Обсидиановый топор', wk: 'axe', pal: ['#1a0a2a', '#4a2a7a', '#b060ff'], dmg: 52, reach: 62, speed: 0.4, axe: 8, tier: 6 },
});
for (const id in ITEMS) { const it = ITEMS[id]; if (it.axe !== undefined) it.tool = 'axe'; }

// ===== РЕЦЕПТЫ ВЕРСТАКА (сетка 3x3, оружие) =====
for (let i = RECIPES.length - 1; i >= 0; i--) {
  const t = ITEMS[RECIPES[i].out[0]]?.tool;
  if (t === 'sword' || t === 'staff' || t === 'bow') RECIPES.splice(i, 1);
}
const WR = [];
function R(out, pat, key, n = 1) { WR.push({ out: [out, n], pat, key }); }
const SW = (id, m) => R(id, [m, m, 'w'], { [m]: ({ p: 'plank', c: 'copper', s: 'stone', i: 'iron', g: 'gold', d: 'diamond', h: 'hellstone' })[m], w: 'wood' });
SW('wsword', 'p'); SW('csword', 'c'); SW('ssword', 's'); SW('isword', 'i'); SW('gsword', 'g'); SW('dsword', 'd'); SW('hsword', 'h');
R('osword', ['.o.', 'oko', '.w.'], { o: 'obsidian', k: 'golemCore', w: 'wood' });
R('bow', ['.pr', 'p.r', '.pr'], { p: 'plank', r: 'rope' });
R('rod', ['..r', '.r.', 'p..'], { p: 'plank', r: 'rope' });
R('fbolt', ['hm', '.w', '.w'], { h: 'hellstone', m: 'magicDust', w: 'wood' });
R('ibolt', ['em', '.w', '.w'], { e: 'ice', m: 'magicDust', w: 'wood' });
R('lbolt', ['dg', 'mw', '.w'], { d: 'diamond', g: 'gold', m: 'magicDust', w: 'wood' });
R('mbolt', ['ok', 'mw', '.w'], { o: 'obsidian', k: 'golemCore', m: 'magicDust', w: 'wood' });
R('dagger', ['i', 'w'], { i: 'iron', w: 'wood' });
R('katana', ['s', 'i', 'w'], { s: 'silver', i: 'iron', w: 'wood' });
R('spear', ['i', 'w', 'w'], { i: 'iron', w: 'wood' });
R('waxe', ['ii.', 'iw.', '.w.'], { i: 'iron', w: 'wood' });
R('hammer', ['sss', 'sws', '.w.'], { s: 'stone', w: 'wood' });
R('claymore', ['.i.', 'iii', '.w.'], { i: 'iron', w: 'wood' });
R('vineblade', ['v', 'v', 'w'], { v: 'vine', w: 'wood' });
R('frost', ['e', 's', 'w'], { e: 'ice', s: 'silver', w: 'wood' });
R('crystalblade', ['.c.', 'cdc', '.w.'], { c: 'crystal', d: 'diamond', w: 'wood' });
R('scythe', ['bbb', '..w', '..w'], { b: 'bone', w: 'wood' });
R('trident', ['s.s', 'sss', '.w.'], { s: 'silver', w: 'wood' });
R('flameblade', ['.h.', 'hgh', '.w.'], { h: 'hellstone', g: 'gold', w: 'wood' });
R('voidblade', ['.m.', 'obo', 'kwk'], { m: 'magicDust', o: 'obsidian', b: 'crystal', k: 'golemCore', w: 'wood' });
R('rsword', ['r', 'r', 'w'], { r: 'ruby', w: 'wood' });
R('rpick', ['rrr', '.w.', '.w.'], { r: 'ruby', w: 'wood' });
for (const r of WR) r.p2 = r.pat.map(row => [...row].map(ch => ch === '.' ? null : r.key[ch]));

// ===== ПРОЧНОСТЬ ИНСТРУМЕНТОВ =====
const DURA_BY_TIER = [60, 95, 130, 170, 220, 290, 370];
for (const id in ITEMS) {
  const it = ITEMS[id];
  if (it.maxDura) continue;
  const t = it.tool;
  if (!t) continue;
  if (t === 'axe') it.maxDura = DURA_BY_TIER[Math.min(6, it.tier ?? 0)] + 40;
  else if (t === 'bow') it.maxDura = 130;
  else if (t === 'hook') it.maxDura = 90;
  else if (t === 'rod') it.maxDura = 110;
  else it.maxDura = DURA_BY_TIER[Math.min(6, it.tier ?? 0)] + (t === 'sword' ? 20 : 0);
}
function damageHeldItem(n) {
  const held = player.inv[player.hotbar];
  if (!held) return;
  const it = ITEMS[held.id];
  if (!it?.maxDura) return;
  if (held.dura === undefined) held.dura = it.maxDura;
  held.dura -= n;
  if (held.dura <= 0) {
    player.inv[player.hotbar] = null;
    showMsg('💥 ' + it.name + ' сломался!');
    addParticle(player.x + player.w / 2, player.y, '#aaa', 12);
    SFX.break();
    updateHotbar();
    if (invOpen) updateInventoryUI();
    if (chestOpen) renderChestUI();
  } else if (Math.random() < 0.08) updateHotbar(); // изредка обновляем полоску
}

// ============ CANVAS ============
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d', { alpha: false, desynchronized: true }) || canvas.getContext('2d');
const ZOOMS = [1, 1.25, 1.5, 1.75, 2];
let ZOOM = innerWidth >= 1500 ? 1.5 : 1.25, DPR = 1, VW = innerWidth, VH = innerHeight, SCALE = 1;
function resize() {
  DPR = Math.min(1.25, window.devicePixelRatio || 1);
  if (innerWidth * DPR > 1920) DPR = Math.max(1, 1920 / innerWidth);
  canvas.width = Math.round(innerWidth * DPR); canvas.height = Math.round(innerHeight * DPR);
  canvas.style.width = innerWidth + 'px'; canvas.style.height = innerHeight + 'px';
  VW = innerWidth / ZOOM; VH = innerHeight / ZOOM; SCALE = DPR * ZOOM;
  ctx.imageSmoothingEnabled = true;
}
resize();
addEventListener('resize', resize);
function setZoom(z) { ZOOM = z; resize(); showMsg('🔍 Масштаб: ' + Math.round(z * 100) + '%'); }
// ===== v8: плавная камера и лёгкая тряска =====
let camX = 0, camY = 0, camInit = false, camShake = 0;
function shakeCamera(a) { if (SETTINGS.shake) camShake = Math.min(7, Math.max(camShake, a)); }

// ============ ЗВУКИ ============
let audioCtx = null;
function initAudio() { if (!audioCtx) try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch(e) {} }
function playSound(freq, duration, type = 'square', volume = 0.1) {
  if (!audioCtx) return;
  try {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(volume, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start(); osc.stop(audioCtx.currentTime + duration);
  } catch(e) {}
}
const SFX = {
  mine: () => playSound(200 + Math.random() * 100, 0.08, 'square', 0.05),
  break: () => playSound(150, 0.15, 'sawtooth', 0.08),
  place: () => playSound(300, 0.08, 'triangle', 0.06),
  hurt: () => playSound(100, 0.2, 'sawtooth', 0.1),
  jump: () => playSound(400, 0.1, 'sine', 0.05),
  pickup: () => playSound(600, 0.1, 'sine', 0.06),
  shot: (k = 1) => { playSound(150 * k, 0.09, 'sawtooth', 0.16); playSound(62 * k, 0.18, 'triangle', 0.13); setTimeout(() => playSound(300, 0.05, 'square', 0.05), 26); },
  reload: () => { playSound(420, 0.05, 'square', 0.06); setTimeout(() => playSound(300, 0.05, 'square', 0.05), 70); },
  craft: () => { playSound(500, 0.1, 'sine', 0.06); setTimeout(() => playSound(700, 0.1, 'sine', 0.06), 80); },
  sword: () => playSound(250, 0.15, 'sawtooth', 0.08),
  punch: () => { playSound(118 + Math.random() * 36, 0.08, 'square', 0.07); playSound(72, 0.06, 'triangle', 0.05); },
  levelup: () => { playSound(400, 0.15, 'sine', 0.1); setTimeout(() => playSound(600, 0.15, 'sine', 0.1), 100); setTimeout(() => playSound(800, 0.2, 'sine', 0.1), 200); },
  magic: () => playSound(800, 0.3, 'sine', 0.08),
  cast: () => playSound(520, 0.12, 'sine', 0.05),
  splash: () => { playSound(320, 0.18, 'triangle', 0.08); setTimeout(() => playSound(170, 0.24, 'triangle', 0.06), 90); },
  ice: () => { playSound(1500 + Math.random() * 500, 0.035, 'square', 0.022); setTimeout(() => playSound(900 + Math.random() * 300, 0.03, 'square', 0.018), 34); },
  crack: () => { playSound(1200, 0.06, 'square', 0.05); setTimeout(() => playSound(700, 0.09, 'sawtooth', 0.05), 40); setTimeout(() => playSound(400, 0.14, 'triangle', 0.06), 90); },
  pop: () => { playSound(680 + Math.random() * 120, 0.06, 'sine', 0.035); },
  coin: () => { playSound(980, 0.06, 'sine', 0.05); setTimeout(() => playSound(1320, 0.08, 'sine', 0.04), 60); },
  boss: () => { playSound(70, 0.7, 'sawtooth', 0.12); setTimeout(() => playSound(55, 0.9, 'sawtooth', 0.1), 300); },
  roar: () => { playSound(90, 0.45, 'square', 0.09); setTimeout(() => playSound(65, 0.5, 'sawtooth', 0.08), 160); },
};

// ============ ИКОНКИ (v7 HD) ============
function shade(hex, k) {
  if (!hex || hex[0] !== '#') return hex;
  let h = hex.slice(1); if (h.length === 3) h = h.split('').map(c => c + c).join('');
  const n = parseInt(h.slice(0, 6), 16), f = v => Math.max(0, Math.min(255, Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k)));
  return '#' + [f(n >> 16), f((n >> 8) & 255), f(n & 255)].map(v => v.toString(16).padStart(2, '0')).join('');
}
const iconCache = {};
function getItemIcon(id, size = 32) {
  const key = id + '_' + size;
  if (iconCache[key]) return iconCache[key];
  const o = Math.max(1, Math.round(size / 32));
  const raw = document.createElement('canvas'); raw.width = raw.height = size;
  const rc = raw.getContext('2d'); rc.imageSmoothingEnabled = false;
  rc.save(); rc.translate(o, o); const k = (size - o * 3) / size; rc.scale(k, k);
  try { drawItemIcon(rc, id, size); } catch (e) { console.warn('icon', id, e); }
  rc.restore();
  // силуэт для обводки (только плотные пиксели, без ореолов свечения)
  const sil = document.createElement('canvas'); sil.width = sil.height = size;
  const sc = sil.getContext('2d'); sc.drawImage(raw, 0, 0);
  const im = sc.getImageData(0, 0, size, size), d = im.data;
  for (let i = 0; i < d.length; i += 4) { const a = d[i + 3] > 120 ? 235 : 0; d[i] = 18; d[i + 1] = 10; d[i + 2] = 26; d[i + 3] = a; }
  sc.putImageData(im, 0, 0);
  const c = document.createElement('canvas'); c.width = c.height = size;
  const cx = c.getContext('2d'); cx.imageSmoothingEnabled = false;
  cx.globalAlpha = 0.28; cx.drawImage(sil, o, o * 2);
  cx.globalAlpha = 1; for (const [dx, dy] of [[-o, 0], [o, 0], [0, -o], [0, o]]) cx.drawImage(sil, dx, dy);
  cx.drawImage(raw, 0, 0);
  iconCache[key] = c;
  return c;
}

// изометрический кубик из настоящей текстуры блока
function drawCubeIcon(cx, s, b) {
  const T = TILE, m = s / 16, h = (s - 2 * m) / 2, q = h / 2, L = s - 2 * m - h;
  const side = mkTile(b, 0, false), top = mkTile(b, 1, (b === 2 || b === 15) ? 'top' : false);
  const A = [s / 2, m], B = [s - m, m + q], C = [s / 2, m + h], D = [m, m + q];
  const face = (tex, O, U, V, dark) => {
    cx.save(); cx.transform((U[0] - O[0]) / T, (U[1] - O[1]) / T, (V[0] - O[0]) / T, (V[1] - O[1]) / T, O[0], O[1]);
    cx.drawImage(tex, 0, 0); if (dark) { cx.globalCompositeOperation = 'source-atop'; cx.fillStyle = `rgba(10,6,20,${dark})`; cx.fillRect(0, 0, T, T); }
    cx.restore();
  };
  face(top, D, A, C, 0);
  face(side, D, C, [D[0], D[1] + L], 0.2);
  face(side, C, B, [C[0], C[1] + L], 0.42);
  cx.strokeStyle = 'rgba(255,255,255,0.45)'; cx.lineWidth = Math.max(1, m * 0.5); cx.lineJoin = 'round';
  cx.beginPath(); cx.moveTo(D[0], D[1]); cx.lineTo(A[0], A[1]); cx.lineTo(B[0], B[1]); cx.stroke();
  cx.strokeStyle = 'rgba(255,255,255,0.2)'; cx.beginPath(); cx.moveTo(C[0], C[1]); cx.lineTo(C[0], C[1] + L); cx.stroke();
}

function drawItemIcon(cx, id, s) {
  const item = ITEMS[id];
  if (!item) return;
  if (item.wk) { drawWeapon(cx, item, s); return; }
  const c = item.color || '#888', p = s / 16;
  const rect = (x, y, w, h, col) => { cx.fillStyle = col; cx.fillRect(x * p, y * p, w * p, h * p); };
  const circ = (x, y, r, col) => { cx.fillStyle = col; cx.beginPath(); cx.arc(x * p, y * p, r * p, 0, Math.PI * 2); cx.fill(); };
  const ell = (x, y, rx, ry, rot, col) => { cx.fillStyle = col; cx.beginPath(); cx.ellipse(x * p, y * p, rx * p, ry * p, rot, 0, Math.PI * 2); cx.fill(); };
  const path = (pts) => { cx.beginPath(); pts.forEach(([x, y], i) => i ? cx.lineTo(x * p, y * p) : cx.moveTo(x * p, y * p)); cx.closePath(); };
  const poly = (pts, col) => { cx.fillStyle = col; path(pts); cx.fill(); };
  const lg = (x0, y0, x1, y1, stops) => { const g = cx.createLinearGradient(x0 * p, y0 * p, x1 * p, y1 * p); stops.forEach((col, i) => g.addColorStop(i / (stops.length - 1), col)); return g; };
  const rg = (x, y, r, stops, fx, fy) => { const g = cx.createRadialGradient((fx ?? x) * p, (fy ?? y) * p, 0, x * p, y * p, r * p); stops.forEach((col, i) => g.addColorStop(i / (stops.length - 1), col)); return g; };
  const line = (pts, col, w) => { cx.strokeStyle = col; cx.lineWidth = w * p; cx.lineCap = 'round'; cx.lineJoin = 'round'; cx.beginPath(); pts.forEach(([x, y], i) => i ? cx.lineTo(x * p, y * p) : cx.moveTo(x * p, y * p)); cx.stroke(); };
  const glow = (x, y, r, col, a = 'aa') => { cx.fillStyle = rg(x, y, r, [col + a, col + '00']); cx.fillRect((x - r) * p, (y - r) * p, 2 * r * p, 2 * r * p); };
  const spark = (x, y, r) => { cx.fillStyle = '#fff'; poly([[x, y - r], [x + r * 0.25, y - r * 0.25], [x + r, y], [x + r * 0.25, y + r * 0.25], [x, y + r], [x - r * 0.25, y + r * 0.25], [x - r, y], [x - r * 0.25, y - r * 0.25]], '#ffffff'); };
  const D = shade(c, -0.45), L = shade(c, 0.45), LL = shade(c, 0.75);

  const CUBE = { dirt: 1, grass: 2, stone: 3, wood: 38, leaves: 5, plank: 12, sand: 14, snow: 15, ice: 16, glass: 22, brick: 23, obsidian: 31, moss: 33, hellstone: 30, oakplank: 45, marble: 46, goldblock: 47, crystalblock: 48, roof: 49, windowp: 50, lampblock: 51, counter: 54, clay: 52 };
  if (CUBE[id] !== undefined) { drawCubeIcon(cx, s, CUBE[id]); return; }

  if (item.tool === 'pick') {
    line([[2.4, 14.4], [10.8, 6.0]], '#2e1a0a', 2.6);
    line([[2.4, 14.4], [10.8, 6.0]], '#8a5a2e', 1.7);
    line([[2.1, 14.0], [10.4, 5.7]], '#c08850', 0.55);
    for (const t of [0.25, 0.5]) { const x = 2.4 + (10.8 - 2.4) * t, y = 14.4 + (6.0 - 14.4) * t; line([[x - 0.9, y - 0.9], [x + 0.9, y + 0.9]], '#5a3518', 0.5); }
    const outer = [[2.4, 3.6], [5.2, 1.9], [8.6, 1.3], [11.8, 1.7], [14.2, 2.6], [15.1, 5.0], [15.5, 8.2], [14.9, 11.6], [13.2, 14.4]];
    const inner = [[12.0, 13.0], [12.4, 9.6], [11.6, 5.2], [7.2, 4.4], [3.8, 4.8]];
    cx.fillStyle = lg(14, 2, 6, 10, [LL, c, D]); path(outer.concat(inner)); cx.fill();
    line([[3.0, 3.4], [5.4, 2.2], [8.6, 1.8], [11.8, 2.2], [13.8, 3.0]], 'rgba(255,255,255,0.75)', 0.6);
    line([[14.6, 5.0], [15.0, 8.2], [14.5, 11.4]], 'rgba(0,0,0,0.25)', 0.6);
    poly([[10.0, 5.0], [12.4, 4.4], [12.8, 7.2], [10.6, 7.6]], '#4a4a52'); rect(10.6, 5.2, 1.6, 0.6, '#9a9aa6');
    return;
  }
  if (item.tool === 'gun') {
    const gid = item.gun;
    if (gid === 'pistol' || gid === 'revolver') {
      const body = gid === 'revolver' ? '#4a3a5a' : '#5a4632', bodyD = shade(body, -0.4), bodyL = shade(body, 0.4);
      if (gid === 'revolver') glow(11, 6, 6, '#a06aff', '44');
      // ствол
      rect(2.2, 5.2, 11.2, 2.4, lg(0, 5, 0, 8, [bodyL, body, bodyD]));
      rect(2.2, 5.2, 11.2, 0.7, 'rgba(255,255,255,0.35)');
      rect(2.0, 5.0, 2.2, 2.8, '#2a2a30');
      // рамка
      rect(5.4, 7.4, 4.6, 2.2, body);
      // барабан/замок
      if (gid === 'revolver') {
        circ(7.4, 8.6, 2.0, '#2a2a36'); circ(7.4, 8.6, 1.4, '#6a5a8a');
        for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; circ(7.4 + Math.cos(a) * 1.0, 8.6 + Math.sin(a) * 1.0, 0.32, '#c890ff'); }
      } else rect(6.4, 8.2, 2.0, 1.4, '#7a6a52');
      // рукоять
      poly([[8.6, 9.4], [10.6, 9.4], [9.2, 14.4], [7.0, 14.4]], lg(6, 9, 10, 15, ['#8a5a2e', '#5a3518', '#3a220e']));
      line([[8.2, 10.4], [9.6, 13.4]], 'rgba(255,220,160,0.4)', 0.4);
      // курок
      poly([[5.6, 4.6], [6.4, 3.0], [7.4, 4.6]], bodyD);
      if (gid === 'revolver') spark(13.2, 3.4, 1.2);
      return;
    }
    if (gid === 'blunderbuss') {
      // раструб
      cx.fillStyle = lg(1, 3, 6, 12, ['#c8925a', '#7a5a30', '#3a2a16']);
      path([[1.0, 2.4], [6.6, 4.4], [6.6, 10.4], [1.0, 12.4]]); cx.fill();
      poly([[1.0, 2.4], [6.6, 4.4], [6.6, 5.6], [1.0, 3.8]], '#e0b070');
      rect(6.6, 5.6, 7.2, 3.4, lg(0, 5.6, 0, 9, ['#9a7a4a', '#6a4a26', '#3a2610']));
      rect(6.6, 5.6, 7.2, 0.8, 'rgba(255,230,180,0.4)');
      // ложа
      poly([[9.2, 9.0], [12.4, 9.0], [14.6, 14.6], [10.6, 14.6]], lg(9, 9, 13, 15, ['#8a5a2e', '#4a2a12']));
      circ(8.2, 10.0, 1.2, '#c9a227');
      // искры
      spark(13.6, 3.0, 1.3);
      return;
    }
    // мушкет (снайперский)
    rect(0.8, 5.4, 15.0, 1.8, lg(0, 5, 0, 7.4, ['#8a8272', '#5a5448', '#2e2a22']));
    rect(0.8, 5.4, 15.0, 0.6, 'rgba(255,255,255,0.4)');
    rect(0.6, 5.1, 2.0, 2.4, '#1a1a20');
    // оптика
    rect(9.4, 3.0, 4.2, 1.6, '#3a3a46'); rect(9.0, 3.2, 1.0, 1.2, '#1a1a24'); rect(13.6, 3.2, 1.0, 1.2, '#1a1a24');
    circ(11.5, 3.8, 0.5, '#7adfff');
    // ложе
    poly([[4.4, 7.2], [8.4, 7.2], [6.4, 14.6], [2.0, 14.6]], lg(4, 7, 6, 15, ['#7a4a22', '#4a2a12']));
    poly([[2.2, 12.2], [5.4, 12.2], [5.0, 14.6], [1.6, 14.6]], '#3a2410');
    circ(9.6, 8.2, 0.8, '#c9a227');
    return;
  }
  if (id === 'gunpowder') {
    // мешочек пороха
    cx.fillStyle = lg(4, 6, 12, 15, ['#7a7a86', '#4a4a54', '#26262e']);
    path([[4.0, 6.4], [12.0, 6.4], [13.6, 13.6], [2.4, 13.6]]); cx.fill();
    rect(4.6, 4.2, 6.8, 2.6, '#5a5a64');
    line([[5.0, 7.2], [4.2, 13.0]], 'rgba(255,255,255,0.18)', 0.6);
    circ(8, 7.4, 0.9, '#1a1a22');
    for (let i = 0; i < 9; i++) { const x = 3.0 + (i % 5) * 2.4, y = 14.2 + (i / 5 | 0) * 1.2; circ(x, y, 0.34, '#111118'); }
    poly([[6.0, 3.0], [7.4, 1.0], [8.8, 3.0]], '#3a3a44');
    return;
  }
  if (id === 'bullet') {
    const b2 = '#c9a227', bD = '#7a5e12', bL = '#ffe89a';
    for (const [dx, dy] of [[0, 0], [3.4, 5.2]]) {
      poly([[4.0 + dx, 5.0 + dy], [6.4 + dx, 2.6 + dy], [8.8 + dx, 5.0 + dy], [8.8 + dx, 11.6 + dy], [4.0 + dx, 11.6 + dy]], lg(4 + dx, 5 + dy, 9 + dx, 12 + dy, [bL, b2, bD]));
      rect(4.0 + dx, 8.6 + dy, 4.8, 2.4, '#b07a3a');
      line([[5.4 + dx, 3.6 + dy], [5.4 + dx, 4.6 + dy]], 'rgba(255,255,255,0.8)', 0.5);
      rect(4.0 + dx, 10.0 + dy, 4.8, 0.4, 'rgba(0,0,0,0.3)');
    }
    spark(12.6, 3.4, 1.5);
    return;
  }
  if (item.tool === 'staff') {
    glow(11.5, 4.5, 6, c);
    line([[2.2, 15.0], [10.2, 7.0]], '#2e1a0a', 2.4); line([[2.2, 15.0], [10.2, 7.0]], '#7a4a22', 1.5); line([[2.0, 14.6], [9.8, 6.8]], '#b07a40', 0.5);
    line([[3.6, 13.6], [5.0, 12.2]], '#d4af37', 1.9);
    line([[9.2, 8.0], [9.4, 4.6], [11.2, 3.0]], '#d4af37', 0.9); line([[9.2, 8.0], [12.6, 7.4], [14.0, 5.6]], '#d4af37', 0.9);
    circ(11.6, 4.6, 3.1, rg(11.6, 4.6, 3.1, [LL, c, D], 10.6, 3.6));
    circ(10.6, 3.6, 0.9, 'rgba(255,255,255,0.85)');
    spark(14.2, 1.8, 1.4);
    return;
  }
  if (item.tool === 'rod') {
    line([[13.6, 1.6], [13.9, 11.2]], 'rgba(240,240,240,0.9)', 0.4);
    line([[1.8, 15.0], [13.6, 1.6]], '#2e1a0a', 1.8); line([[1.8, 15.0], [13.6, 1.6]], '#b07a40', 1.0);
    line([[1.8, 15.0], [5.0, 11.4]], '#3a2414', 2.4); line([[2.1, 14.6], [4.6, 11.8]], '#6b4423', 1.1);
    for (const t of [0.42, 0.62, 0.8]) { const x = 1.8 + 11.8 * t, y = 15 - 13.4 * t; circ(x, y, 0.5, '#d4af37'); }
    circ(5.6, 12.4, 1.9, '#666a74'); circ(5.6, 12.4, 1.2, '#a8aeb8'); circ(5.6, 12.4, 0.45, '#333');
    ell(13.9, 12.0, 1.4, 1.9, 0, '#f2f2f2'); cx.save(); cx.beginPath(); cx.rect(12 * p, 9 * p, 4 * p, 3 * p); cx.clip(); ell(13.9, 12.0, 1.4, 1.9, 0, '#e53935'); cx.restore();
    rect(13.75, 9.4, 0.3, 1.0, '#222');
    return;
  }
  if (item.tool === 'bow') {
    line([[4.2, 1.4], [4.2, 14.6]], 'rgba(235,225,200,0.95)', 0.45);
    cx.strokeStyle = '#2e1a0a'; cx.lineWidth = 2.6 * p; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(4.2 * p, 1.4 * p); cx.quadraticCurveTo(16.5 * p, 8 * p, 4.2 * p, 14.6 * p); cx.stroke();
    cx.strokeStyle = lg(4, 1, 12, 15, ['#c8925a', '#8b5a2b', '#5a3518']); cx.lineWidth = 1.6 * p; cx.stroke();
    cx.strokeStyle = 'rgba(255,230,190,0.6)'; cx.lineWidth = 0.4 * p; cx.beginPath(); cx.moveTo(4.6 * p, 1.6 * p); cx.quadraticCurveTo(15.6 * p, 8 * p, 4.6 * p, 14.4 * p); cx.stroke();
    rect(9.3, 6.6, 1.6, 2.8, '#7a2a1a'); rect(9.3, 7.0, 1.6, 0.4, '#b04a2a'); rect(9.3, 8.2, 1.6, 0.4, '#b04a2a');
    circ(4.3, 1.5, 0.6, '#d4af37'); circ(4.3, 14.5, 0.6, '#d4af37');
    return;
  }
  if (item.tool === 'hook') {
    cx.strokeStyle = '#c8a070'; cx.lineWidth = 0.8 * p; cx.beginPath(); cx.moveTo(8 * p, 2.6 * p); cx.bezierCurveTo(3 * p, 0, 1 * p, 6 * p, 2.5 * p, 9 * p); cx.stroke();
    circ(8, 2.6, 1.6, '#7a7f88'); circ(8, 2.6, 0.8, '#1a1020');
    rect(7.2, 3.8, 1.6, 7.6, lg(7, 0, 9, 0, ['#d8dde4', '#8a909a', '#4a4e56']));
    for (const dir of [-1, 1]) { cx.strokeStyle = '#3a3e46'; cx.lineWidth = 2.1 * p; cx.beginPath(); cx.moveTo(8 * p, 11 * p); cx.quadraticCurveTo((8 + dir * 6) * p, 12 * p, (8 + dir * 5.6) * p, 6.4 * p); cx.stroke();
      cx.strokeStyle = '#b8bec8'; cx.lineWidth = 1.1 * p; cx.stroke();
      poly([[8 + dir * 5.6, 5.2], [8 + dir * 4.6, 7.0], [8 + dir * 6.6, 7.0]], '#e0e6ee'); }
    poly([[8, 15.2], [6.9, 11.0], [9.1, 11.0]], '#b8bec8'); poly([[8, 15.2], [8, 11.0], [9.1, 11.0]], '#6a707a');
    return;
  }
  if (item.cat === 'food') {
    if (id === 'apple') {
      circ(8, 9.4, 5.6, rg(8, 9.4, 5.6, ['#ff8a7a', c, shade(c, -0.5)], 6, 7.4));
      ell(8, 4.6, 1.8, 0.9, 0, shade(c, -0.55));
      line([[8, 4.8], [8.6, 1.8]], '#5a3518', 0.9);
      ell(10.8, 3.0, 2.3, 1.1, -0.5, '#4fa83a'); line([[9.0, 3.6], [12.2, 2.4]], '#2e7a22', 0.3);
      ell(5.8, 7.4, 1.1, 1.7, 0.5, 'rgba(255,255,255,0.7)');
    } else if (id === 'bread') {
      ell(8, 10, 7, 4.4, -0.15, lg(8, 5, 8, 14, ['#f0c070', '#d08a3a', '#8a5020']));
      ell(8, 9, 6, 3.2, -0.15, lg(8, 6, 8, 12, ['#f6d290', '#dca050']));
      for (const x of [4.6, 7.6, 10.6]) line([[x, 10.2], [x + 1.6, 7.4]], '#fbe6b0', 0.8);
      ell(6.0, 7.6, 1.6, 0.6, -0.4, 'rgba(255,255,255,0.45)');
    } else if (id === 'meat' || id === 'cookedmeat') {
      const raw = id === 'meat';
      line([[3.0, 13.4], [6.6, 9.4]], '#efe6d0', 2.2); circ(2.4, 14.4, 1.3, '#f6efdc'); circ(3.6, 14.6, 1.1, '#f6efdc'); circ(2.2, 13.0, 1.1, '#f6efdc');
      ell(10, 6.6, 5.4, 4.3, -0.7, raw ? rg(10, 6.6, 5.4, ['#ff8a8a', '#d0453a', '#8a2020'], 8.5, 5) : rg(10, 6.6, 5.4, ['#d08a4a', '#8b4513', '#4a2208'], 8.5, 5));
      if (raw) { line([[7.6, 5.6], [10.4, 3.8], [12.6, 4.6]], 'rgba(255,230,230,0.8)', 0.5); line([[8.4, 8.6], [11.6, 7.4]], 'rgba(255,230,230,0.6)', 0.4); }
      else { for (const k of [0, 1, 2]) line([[7.4 + k * 2, 9.2 - k * 0.6], [9.6 + k * 2, 4.4 - k * 0.6]], 'rgba(40,16,4,0.55)', 0.6); ell(8.6, 4.6, 1.8, 0.8, -0.7, 'rgba(255,220,160,0.55)'); }
    } else if (id === 'fish' || id === 'cookedfish' || id === 'goldfish') {
      const gold = id === 'goldfish', cooked = id === 'cookedfish';
      const top = gold ? '#c8901a' : cooked ? '#7a4a20' : '#2a6aa8', mid = gold ? '#ffd54a' : cooked ? '#c88a4a' : '#5aa8e0', bel = gold ? '#fff2b0' : cooked ? '#e8c08a' : '#d8f0ff';
      poly([[11.6, 8.2], [15.4, 4.4], [14.6, 8.2], [15.4, 12.0]], top);
      poly([[6.4, 4.4], [9.4, 2.6], [9.8, 5.0]], top);
      ell(7.4, 8.2, 5.8, 3.6, 0, lg(0, 4.6, 0, 11.8, [top, mid, bel]));
      for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { cx.strokeStyle = 'rgba(255,255,255,0.28)'; cx.lineWidth = 0.35 * p; cx.beginPath(); cx.arc((6.4 + i * 1.8) * p, (7.4 + j * 1.6) * p, 0.9 * p, -1.2, 1.2); cx.stroke(); }
      poly([[7.6, 10.8], [9.6, 13.2], [10.0, 10.6]], top);
      circ(3.8, 7.4, 1.0, '#fff'); circ(3.6, 7.4, 0.55, '#111');
      line([[5.4, 6.0], [5.6, 10.2]], 'rgba(0,0,0,0.25)', 0.4);
      if (cooked) for (const k of [0, 1, 2]) line([[5 + k * 2.4, 11], [7 + k * 2.4, 5.4]], 'rgba(50,20,4,0.6)', 0.55);
      if (gold) { spark(12.6, 2.6, 1.8); spark(2.4, 12.4, 1.1); }
    } else if (id === 'mushroom') {
      cx.fillStyle = lg(6.4, 0, 9.8, 0, ['#fff6e0', '#e0cfae']); path([[6.4, 14.6], [6.9, 8.6], [9.1, 8.6], [9.6, 14.6]]); cx.fill();
      cx.fillStyle = rg(8, 8.6, 6.6, ['#ff7a6a', c, shade(c, -0.5)], 6, 5.2); cx.beginPath(); cx.ellipse(8 * p, 9.0 * p, 6.4 * p, 5.6 * p, 0, Math.PI, 0); cx.fill();
      rect(1.6, 8.6, 12.8, 0.8, shade(c, -0.55));
      circ(5.4, 5.8, 1.2, '#fff'); circ(9.6, 4.6, 0.9, '#fff'); circ(11.6, 7.4, 0.8, '#fff'); circ(7.4, 7.6, 0.6, '#fff');
    } else { circ(8, 8, 5, c); }
    return;
  }
  if (item.cat === 'potion') {
    const pg = cx;
    circ(8, 10.4, 5.4, 'rgba(210,235,255,0.25)');
    pg.save(); pg.beginPath(); pg.arc(8 * p, 10.4 * p, 5.0 * p, 0, Math.PI * 2); pg.clip();
    rect(2, 7.6, 12, 9, lg(0, 7.6, 0, 16, [L, c, D]));
    rect(2, 7.6, 12, 0.7, LL);
    circ(6.4, 12.4, 0.7, 'rgba(255,255,255,0.55)'); circ(9.6, 10.6, 0.5, 'rgba(255,255,255,0.5)'); circ(8.2, 13.8, 0.4, 'rgba(255,255,255,0.45)');
    pg.restore();
    rect(6.4, 2.6, 3.2, 3.6, 'rgba(210,235,255,0.35)'); rect(6.0, 5.2, 4.0, 0.9, 'rgba(220,240,255,0.7)');
    rect(6.2, 0.8, 3.6, 2.4, lg(0, 0.8, 0, 3.2, ['#c8925a', '#7a4a22']));
    cx.strokeStyle = 'rgba(230,245,255,0.85)'; cx.lineWidth = 0.55 * p; cx.beginPath(); cx.arc(8 * p, 10.4 * p, 5.2 * p, 0, Math.PI * 2); cx.stroke();
    cx.strokeStyle = 'rgba(255,255,255,0.85)'; cx.lineWidth = 0.8 * p; cx.beginPath(); cx.arc(8 * p, 10.4 * p, 3.8 * p, 3.4, 4.3); cx.stroke();
    if (item.use === 'night') spark(12.6, 4.2, 1.4);
    return;
  }
  if (item.cat === 'armor') {
    const g = lg(3, 2, 13, 14, [LL, c, D]);
    if (item.armor === 'head') {
      cx.fillStyle = g; cx.beginPath(); cx.arc(8 * p, 9 * p, 6 * p, Math.PI, 0); cx.lineTo(14 * p, 13.4 * p); cx.lineTo(11 * p, 13.4 * p); cx.lineTo(11 * p, 10.6 * p); cx.lineTo(5 * p, 10.6 * p); cx.lineTo(5 * p, 13.4 * p); cx.lineTo(2 * p, 13.4 * p); cx.closePath(); cx.fill();
      rect(4.4, 8.0, 7.2, 1.3, '#141018'); rect(7.4, 3.0, 1.2, 5.0, LL); rect(2, 9.6, 12, 0.8, D);
      circ(3.4, 11.8, 0.5, LL); circ(12.6, 11.8, 0.5, LL);
      if (item.tier >= 4) { poly([[8, 0.6], [9.4, 3.2], [6.6, 3.2]], item.tier >= 6 ? '#b060ff' : '#e74c3c'); }
    } else if (item.armor === 'body') {
      cx.fillStyle = g; path([[1.4, 3.6], [5.4, 2.2], [6.6, 4.2], [8, 5.0], [9.4, 4.2], [10.6, 2.2], [14.6, 3.6], [14.6, 8.4], [12.2, 8.4], [12.2, 14.4], [3.8, 14.4], [3.8, 8.4], [1.4, 8.4]]); cx.fill();
      rect(7.6, 5.4, 0.8, 8.6, D); rect(3.8, 11.0, 8.4, 1.2, D); rect(7.0, 10.8, 2.0, 1.6, '#d4af37');
      ell(5.6, 7.4, 1.4, 2.4, 0.2, 'rgba(255,255,255,0.35)'); rect(1.4, 7.6, 2.4, 0.8, D); rect(12.2, 7.6, 2.4, 0.8, D);
    } else {
      cx.fillStyle = g; path([[3, 2.4], [13, 2.4], [13.6, 14.6], [9.4, 14.6], [8, 7.4], [6.6, 14.6], [2.4, 14.6]]); cx.fill();
      rect(3, 2.4, 10, 1.8, D); rect(7.2, 2.6, 1.6, 1.4, '#d4af37');
      ell(4.8, 9.6, 1.4, 1.2, 0, LL); ell(11.2, 9.6, 1.4, 1.2, 0, LL);
      rect(2.6, 13.2, 3.8, 1.4, D); rect(9.6, 13.2, 3.8, 1.4, D);
    }
    return;
  }
  // --- руды и самоцветы ---
  const ingot = (col) => {
    const cD = shade(col, -0.45), cL = shade(col, 0.5), cLL = shade(col, 0.8);
    poly([[1.4, 10.2], [4.4, 6.6], [15.0, 6.6], [12.0, 10.2]], cL);
    poly([[1.4, 10.2], [12.0, 10.2], [12.0, 13.8], [1.4, 13.8]], lg(0, 10, 0, 14, [col, cD]));
    poly([[12.0, 10.2], [15.0, 6.6], [15.0, 10.2], [12.0, 13.8]], cD);
    line([[4.2, 7.6], [13.2, 7.6]], cLL, 0.5); line([[2.4, 11.0], [11.2, 11.0]], 'rgba(255,255,255,0.35)', 0.4);
    poly([[3.4, 5.0], [6.0, 2.0], [14.0, 2.0], [11.4, 5.0]], cL); poly([[11.4, 5.0], [14.0, 2.0], [14.0, 4.0], [12.4, 6.2]], cD);
    line([[6.2, 2.9], [12.6, 2.9]], cLL, 0.45);
    spark(13.4, 7.4, 1.2);
  };
  const gem = (col) => {
    const cD = shade(col, -0.5), cL = shade(col, 0.4), cLL = shade(col, 0.8);
    glow(8, 8, 8, col, '55');
    poly([[1.6, 6.0], [4.6, 2.4], [11.4, 2.4], [14.4, 6.0], [8, 14.6]], cD);
    poly([[1.6, 6.0], [14.4, 6.0], [8, 14.6]], col);
    poly([[4.6, 2.4], [11.4, 2.4], [10, 6.0], [6, 6.0]], cLL);
    poly([[1.6, 6.0], [4.6, 2.4], [6, 6.0]], cL); poly([[14.4, 6.0], [11.4, 2.4], [10, 6.0]], cL);
    poly([[6, 6.0], [10, 6.0], [8, 14.6]], cL);
    poly([[1.6, 6.0], [6, 6.0], [8, 14.6]], shade(col, -0.2));
    line([[5.2, 3.2], [6.4, 3.2]], '#fff', 0.5); spark(12.2, 3.6, 1.6);
  };
  if (['copper', 'iron', 'silver', 'gold', 'tin', 'platinum', 'bronze', 'titanium'].includes(id)) { ingot(id === 'iron' ? '#c9b8a6' : c); return; }
  if (id === 'diamond') { gem('#4dd0e1'); return; }
  if (id === 'amethyst') { gem('#b56dff'); return; }
  if (id === 'ruby') { gem('#ff2d55'); return; }
  if (id === 'coal') {
    poly([[2.6, 9.0], [4.4, 4.6], [8.6, 3.0], [12.8, 4.8], [14.2, 9.4], [11.6, 13.6], [6.0, 14.0]], '#1c1c22');
    poly([[4.4, 4.6], [8.6, 3.0], [9.4, 7.6], [5.6, 8.4]], '#3e3e4a'); poly([[9.4, 7.6], [12.8, 4.8], [14.2, 9.4]], '#2c2c36');
    poly([[5.6, 8.4], [9.4, 7.6], [11.6, 13.6], [6.0, 14.0]], '#24242c');
    line([[5.2, 5.6], [7.6, 4.4]], '#8a8aa0', 0.5); circ(11.6, 6.4, 0.45, '#9a9ab4');
    return;
  }
  if (id === 'crystal') {
    glow(8, 9, 8, '#7df9ff', '66');
    const prism = (x, y, w, h, col) => { poly([[x, y + h], [x, y + h * 0.3], [x + w / 2, y], [x + w, y + h * 0.3], [x + w, y + h]], col); poly([[x + w / 2, y], [x + w, y + h * 0.3], [x + w, y + h], [x + w / 2, y + h]], shade(col, -0.35)); line([[x + w * 0.3, y + h * 0.35], [x + w * 0.3, y + h * 0.85]], 'rgba(255,255,255,0.7)', 0.4); };
    prism(1.8, 6.4, 4.2, 8.6, '#ff9bf5'); prism(10.2, 5.4, 4.2, 9.6, '#9dffb0'); prism(5.4, 1.4, 5.2, 13.6, '#7df9ff');
    spark(12.8, 2.6, 1.4);
    return;
  }
  // --- блоки-предметы особой формы ---
  if (id === 'torch') {
    glow(8, 4.6, 6, '#ffb030', '88');
    rect(7.0, 6.6, 2.0, 8.6, lg(7, 0, 9, 0, ['#a8703a', '#6b4423'])); rect(6.6, 6.2, 2.8, 1.4, '#4a4a52'); rect(6.6, 6.2, 2.8, 0.4, '#8a8a96');
    poly([[8, 0.6], [10.4, 4.0], [9.6, 6.6], [6.4, 6.6], [5.6, 4.0]], '#ff6a00');
    poly([[8, 2.2], [9.4, 4.6], [8.9, 6.4], [7.1, 6.4], [6.6, 4.6]], '#ffc020');
    ell(8, 5.4, 0.9, 1.2, 0, '#fff6c0');
    return;
  }
  if (id === 'lantern') {
    glow(8, 9, 7, '#ffcf6a', '99');
    line([[8, 0.4], [8, 2.6]], '#3a3a44', 0.6); cx.strokeStyle = '#3a3a44'; cx.lineWidth = 0.6 * p; cx.beginPath(); cx.arc(8 * p, 2.2 * p, 1.2 * p, Math.PI, 0); cx.stroke();
    poly([[4.4, 4.6], [6, 2.8], [10, 2.8], [11.6, 4.6]], '#2e2e36');
    rect(4.6, 4.6, 6.8, 8.4, rg(8, 8.8, 5, ['#fffbe0', '#ffd25a', '#e08a20']));
    rect(4.2, 4.4, 1, 9, '#2e2e36'); rect(10.8, 4.4, 1, 9, '#2e2e36'); rect(7.6, 4.6, 0.8, 8.4, 'rgba(40,40,50,0.6)');
    rect(3.8, 12.8, 8.4, 1.6, '#2e2e36'); rect(4.2, 12.8, 7.6, 0.5, '#6a6a76');
    return;
  }
  if (id === 'ladder') {
    for (const x of [3.2, 11.0]) { rect(x, 0.6, 1.8, 14.8, lg(x, 0, x + 1.8, 0, ['#c8925a', '#7a4a22'])); }
    for (let y = 2; y < 15; y += 3.4) { rect(4.6, y, 6.8, 1.4, lg(0, y, 0, y + 1.4, ['#d6a468', '#8a5a2e'])); circ(4.2, y + 0.7, 0.3, '#3a3a44'); circ(11.8, y + 0.7, 0.3, '#3a3a44'); }
    return;
  }
  if (id === 'bench') {
    rect(2, 7.6, 1.8, 7.4, '#5a3518'); rect(12.2, 7.6, 1.8, 7.4, '#5a3518'); rect(2, 11.4, 12, 1.2, '#6b4423');
    rect(0.8, 5.2, 14.4, 2.8, lg(0, 5.2, 0, 8, ['#e0b070', '#a8703a', '#6b4423'])); rect(0.8, 5.2, 14.4, 0.6, '#f0c888');
    line([[3.2, 4.4], [7.4, 2.0]], '#7a4a22', 0.9); rect(6.4, 0.8, 3.0, 1.8, '#5a5f68'); rect(6.4, 0.8, 3.0, 0.6, '#aab2bd');
    poly([[9.2, 4.8], [14.6, 3.4], [14.6, 4.8]], '#c8ced6'); rect(9.0, 4.0, 1.4, 1.0, '#6b4423');
    return;
  }
  if (id === 'chest') {
    rect(1.4, 6.4, 13.2, 8.4, lg(0, 6, 0, 15, ['#b07a40', '#8b5a2b', '#5a3518']));
    cx.fillStyle = lg(0, 2, 0, 7, ['#c88a4a', '#8b5a2b']); cx.beginPath(); cx.moveTo(1.4 * p, 7 * p); cx.quadraticCurveTo(1.4 * p, 2.2 * p, 8 * p, 2.2 * p); cx.quadraticCurveTo(14.6 * p, 2.2 * p, 14.6 * p, 7 * p); cx.closePath(); cx.fill();
    rect(1.4, 6.6, 13.2, 1.0, '#3a2414');
    for (const x of [3.4, 11.4]) { rect(x, 2.6, 1.4, 12.2, '#4a4e58'); rect(x, 2.6, 0.5, 12.2, '#9aa2ae'); }
    rect(6.6, 6.0, 2.8, 3.6, lg(0, 6, 0, 9.6, ['#fff0a0', '#d4af37', '#8a6a10'])); rect(7.7, 7.4, 0.6, 1.2, '#2a1a08');
    rect(1.4, 14.0, 13.2, 0.8, '#2e1a0a');
    return;
  }
  if (id === 'cactus') {
    const cg = lg(5, 0, 11, 0, ['#2e6a1e', '#5cae3a', '#3a7a2a']);
    rect(5.6, 1.6, 4.8, 13.8, cg); circ(8, 1.8, 2.4, '#5cae3a');
    rect(1.6, 5.6, 2.8, 4.4, cg); rect(1.6, 9.0, 4.2, 2.2, cg); circ(3.0, 5.6, 1.4, '#5cae3a');
    rect(11.6, 7.6, 2.8, 3.8, cg); rect(10.2, 10.4, 4.2, 2.0, cg); circ(13.0, 7.6, 1.4, '#5cae3a');
    line([[8, 1.4], [8, 15]], 'rgba(160,230,120,0.6)', 0.4);
    for (let y = 3; y < 15; y += 2.6) { rect(5.0, y, 0.6, 0.3, '#fff8d0'); rect(10.4, y + 1.2, 0.6, 0.3, '#fff8d0'); }
    circ(8, 0.9, 1.0, '#ff5fa2'); circ(8, 0.9, 0.4, '#ffe066');
    return;
  }
  if (id === 'flower') {
    line([[8, 15], [8.4, 11], [8, 7]], '#3a8a2a', 0.9);
    ell(5.8, 11.6, 2.2, 0.9, 0.5, '#4fae3a'); ell(10.4, 12.4, 2.2, 0.9, -0.5, '#4fae3a');
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; ell(8 + Math.cos(a) * 2.6, 5.6 + Math.sin(a) * 2.6, 1.9, 1.3, a, i % 2 ? c : shade(c, 0.25)); }
    circ(8, 5.6, 1.5, rg(8, 5.6, 1.5, ['#fff4a0', '#f0a020']));
    return;
  }
  if (id === 'tallgrass') {
    const bl = (x0, x1, y1, col) => { cx.strokeStyle = col; cx.lineWidth = 1.1 * p; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(x0 * p, 15.4 * p); cx.quadraticCurveTo(x0 * p, ((15 + y1) / 2) * p, x1 * p, y1 * p); cx.stroke(); };
    bl(4, 1.6, 4, '#3d8a30'); bl(6, 6.4, 1.2, '#5cb048'); bl(8, 10.6, 2.6, '#4ea23a'); bl(10, 13.8, 5.6, '#3d8a30'); bl(7, 4.2, 7, '#7ed463'); bl(11, 11.2, 8, '#7ed463');
    return;
  }
  if (id === 'glowshroom') {
    glow(8, 7, 8, '#6af0c8', '88');
    rect(7, 8, 2, 7, lg(7, 0, 9, 0, ['#f0fff8', '#a8d8c8']));
    cx.fillStyle = rg(8, 8, 6.4, ['#c8fff0', '#26b58f', '#0e6a54'], 6.6, 5); cx.beginPath(); cx.ellipse(8 * p, 8.4 * p, 6.4 * p, 5.6 * p, 0, Math.PI, 0); cx.fill();
    circ(5.4, 6.2, 0.9, '#e0fff8'); circ(9.6, 4.6, 0.8, '#e0fff8'); circ(11.4, 7.2, 0.6, '#e0fff8');
    return;
  }
  if (id === 'vine') {
    cx.strokeStyle = '#1f5a22'; cx.lineWidth = 1.6 * p; cx.beginPath(); cx.moveTo(8 * p, 0.4 * p); cx.bezierCurveTo(2 * p, 5 * p, 14 * p, 9 * p, 7 * p, 14 * p); cx.stroke();
    cx.strokeStyle = '#58c24f'; cx.lineWidth = 0.7 * p; cx.stroke();
    for (const [x, y, r2] of [[5, 3.6, -0.6], [10.6, 6.6, 0.6], [6.2, 10, -0.5]]) ell(x, y, 2, 1, r2, '#3fae45');
    circ(7, 14.4, 1.4, '#ff6fb5'); circ(6.6, 14.0, 0.4, '#ffe6f2');
    return;
  }
  if (id === 'seed') {
    for (const [x, y, a] of [[4.6, 11.4, 0.4], [8, 12.6, -0.3], [11.2, 11.2, 0.8], [6.6, 9.0, -0.8], [9.8, 8.6, 0.2]]) { ell(x, y, 1.6, 1.0, a, '#b8864a'); ell(x - 0.4, y - 0.3, 0.7, 0.4, a, '#e8c890'); }
    line([[8, 8], [8, 3.6]], '#4ea23a', 0.6); ell(6.6, 3.6, 1.6, 0.8, 0.5, '#5cb048'); ell(9.4, 3.2, 1.6, 0.8, -0.5, '#7ed463');
    return;
  }
  if (id === 'wheat') {
    for (const [x0, x1] of [[6, 3.4], [7.4, 6.6], [8.6, 9.6], [10, 12.6]]) { line([[x0 + 1, 15.2], [x1, 4.6]], '#c8a040', 0.6); for (let k = 0; k < 4; k++) ell(x1 + (x1 - x0 - 1) * -0.06 * k, 2.4 + k * 1.3, 0.8, 0.55, 0.3, k % 2 ? '#f0d060' : '#e0b040'); }
    rect(5.6, 10.4, 5.4, 1.2, '#a0522d');
    return;
  }
  if (id === 'gel') {
    cx.fillStyle = rg(8, 10, 6.6, [shade(c, 0.6) + 'ee', c + 'dd', shade(c, -0.4) + 'ee'], 6.4, 8);
    cx.beginPath(); cx.moveTo(1.6 * p, 13.8 * p); cx.quadraticCurveTo(1.4 * p, 7.4 * p, 6 * p, 6.2 * p); cx.quadraticCurveTo(8 * p, 2.6 * p, 10.4 * p, 6.0 * p); cx.quadraticCurveTo(14.8 * p, 7.2 * p, 14.4 * p, 13.8 * p); cx.closePath(); cx.fill();
    ell(5.4, 8.4, 1.4, 0.9, -0.6, 'rgba(255,255,255,0.75)'); circ(9.8, 11.6, 0.6, 'rgba(255,255,255,0.4)');
    return;
  }
  if (id === 'bone') {
    line([[4.2, 11.8], [11.8, 4.2]], '#cfc8b0', 2.4); line([[4.2, 11.8], [11.8, 4.2]], '#f6f0dc', 1.6);
    for (const [x, y] of [[2.6, 12.2], [3.8, 13.4], [12.2, 2.6], [13.4, 3.8]]) { circ(x, y, 1.6, '#cfc8b0'); circ(x - 0.2, y - 0.2, 1.2, '#fffbea'); }
    return;
  }
  if (id === 'wolfPelt') {
    cx.fillStyle = lg(0, 3, 0, 14, [shade(c, 0.35), c, D]);
    path([[3, 4], [5.4, 2.6], [10.6, 2.6], [13, 4], [15, 3], [14, 7], [13, 9], [14.6, 13.6], [11, 12], [8, 14.4], [5, 12], [1.4, 13.6], [3, 9], [2, 7], [1, 3]]); cx.fill();
    for (let i = 0; i < 6; i++) line([[4 + i * 1.6, 5 + (i % 2)], [4.6 + i * 1.6, 9 + (i % 2)]], 'rgba(0,0,0,0.22)', 0.4);
    ell(8, 7, 3.4, 2.2, 0, 'rgba(255,255,255,0.15)');
    return;
  }
  if (id === 'magicDust') {
    glow(8, 10, 8, '#c080ff', '77');
    ell(8, 12.6, 6.2, 2.4, 0, lg(0, 10, 0, 15, ['#e8c8ff', '#9a50e0']));
    ell(8, 11.0, 4.2, 2.4, 0, '#c890ff'); ell(8, 9.6, 2.4, 1.6, 0, '#e8d0ff');
    spark(4.6, 4.4, 1.8); spark(11.6, 2.8, 1.3); spark(12.2, 7.4, 1.0);
    return;
  }
  if (id === 'golemCore') {
    glow(8, 8, 8, '#ff8800', '99');
    poly([[3, 6], [6, 2.4], [11, 2.6], [14, 6.6], [12.6, 12.4], [7.6, 14.2], [3, 11.6]], '#4a4a52');
    poly([[3, 6], [6, 2.4], [8, 6], [4.6, 8.4]], '#6a6a76'); poly([[11, 2.6], [14, 6.6], [10.4, 7]], '#5a5a66');
    circ(8.4, 8.4, 3.4, rg(8.4, 8.4, 3.4, ['#fffbe0', '#ffcc00', '#ff6a00'], 7.6, 7.6));
    line([[5, 10.6], [6.6, 9.4]], '#ffaa20', 0.5); line([[11.4, 5.4], [10.4, 6.8]], '#ffaa20', 0.5);
    return;
  }
  if (id === 'arrow') {
    line([[2.6, 13.4], [12.2, 3.8]], '#3a2414', 1.4); line([[2.6, 13.4], [12.2, 3.8]], '#c8925a', 0.7);
    poly([[15.2, 0.8], [11.2, 3.0], [13.0, 4.8]], '#d8dde4'); poly([[15.2, 0.8], [13.0, 4.8], [12.4, 4.2]], '#7a808a');
    poly([[1.2, 12.2], [3.6, 12.4], [3.4, 9.4]], '#e74c3c'); poly([[3.8, 14.8], [3.6, 12.4], [6.6, 12.6]], '#f5f5f5');
    return;
  }
  if (id === 'rope') {
    for (let i = 0; i < 4; i++) { cx.strokeStyle = i % 2 ? '#b8864a' : '#d4a574'; cx.lineWidth = 1.5 * p; cx.beginPath(); cx.ellipse(8 * p, (6 + i * 1.8) * p, 5.4 * p, 2.6 * p, 0, 0, Math.PI * 2); cx.stroke(); }
    line([[12.6, 12], [14.6, 15]], '#d4a574', 1.3);
    for (let i = 0; i < 8; i++) line([[3 + i * 1.3, 5], [3.6 + i * 1.3, 6.4]], 'rgba(90,50,20,0.4)', 0.3);
    return;
  }
  if (id === 'coin') {
    ell(9.6, 10.4, 5.4, 5.4, 0, '#8a6a10');
    circ(8, 8.4, 6, rg(8, 8.4, 6, ['#fff6b0', '#f4d03f', '#b8860b'], 6, 6));
    cx.strokeStyle = '#a8800a'; cx.lineWidth = 0.6 * p; cx.beginPath(); cx.arc(8 * p, 8.4 * p, 4.4 * p, 0, Math.PI * 2); cx.stroke();
    const st = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r2 = i % 2 ? 1.2 : 2.8; st.push([8 + Math.cos(a) * r2, 8.4 + Math.sin(a) * r2]); } poly(st, '#c89a10');
    spark(12.4, 3.6, 1.6);
    return;
  }
  if (id === 'heart') {
    glow(8, 8, 8, '#ff4060', '66');
    cx.fillStyle = rg(8, 8, 7, ['#ff9aa8', '#e74c3c', '#8a1020'], 5.6, 5.4);
    cx.beginPath(); cx.moveTo(8 * p, 14.6 * p); cx.bezierCurveTo(0.4 * p, 9 * p, 1 * p, 2.4 * p, 5 * p, 2.4 * p); cx.bezierCurveTo(6.8 * p, 2.4 * p, 8 * p, 3.6 * p, 8 * p, 5 * p); cx.bezierCurveTo(8 * p, 3.6 * p, 9.2 * p, 2.4 * p, 11 * p, 2.4 * p); cx.bezierCurveTo(15 * p, 2.4 * p, 15.6 * p, 9 * p, 8 * p, 14.6 * p); cx.fill();
    poly([[8, 5], [8, 14.6], [12.6, 8.8]], 'rgba(0,0,0,0.15)'); ell(4.8, 5.4, 1.4, 0.9, -0.7, 'rgba(255,255,255,0.75)');
    spark(12.6, 3.2, 1.4);
    return;
  }
  if (id === 'star') {
    glow(8, 8, 8, '#5ab0ff', '88');
    const st = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r2 = i % 2 ? 3.0 : 7.2; st.push([8 + Math.cos(a) * r2, 8.6 + Math.sin(a) * r2]); }
    cx.fillStyle = rg(8, 8.6, 7, ['#e8f6ff', '#5ab0ff', '#1a5ab0'], 6.6, 6.6); path(st); cx.fill();
    poly([[8, 1.4], [8, 8.6], [5.8, 5.8]], 'rgba(255,255,255,0.45)');
    return;
  }
  if (id === 'petfood') {
    cx.fillStyle = lg(0, 3, 0, 15, ['#e8c890', '#b8864a']); path([[3.4, 5], [12.6, 5], [14, 14.8], [2, 14.8]]); cx.fill();
    poly([[4.4, 5.2], [6, 1.6], [10, 1.6], [11.6, 5.2]], '#d4a574'); rect(4.2, 4.4, 7.6, 1.0, '#a0522d');
    line([[5.6, 10], [10.4, 10]], '#fff', 1.2); circ(5.4, 9.4, 0.8, '#fff'); circ(5.4, 10.6, 0.8, '#fff'); circ(10.6, 9.4, 0.8, '#fff'); circ(10.6, 10.6, 0.8, '#fff');
    return;
  }
  if (id === 'egg') {
    ell(8, 9, 5, 6.2, 0, rg(8, 9, 6.4, ['#fffff0', c, shade(c, -0.25)], 6, 6));
    for (const [x, y, r2] of [[6, 7, 1.1], [10, 10.6, 1.3], [7.4, 12.4, 0.8], [10.2, 5.6, 0.7]]) circ(x, y, r2, '#e8a030');
    ell(6, 5.6, 1, 1.6, 0.4, 'rgba(255,255,255,0.8)');
    return;
  }
  // запасной вариант
  cx.fillStyle = lg(2, 2, 14, 14, [L, c, D]); cx.beginPath(); cx.roundRect ? cx.roundRect(2 * p, 2 * p, 12 * p, 12 * p, 3 * p) : cx.rect(2 * p, 2 * p, 12 * p, 12 * p); cx.fill();
}
// ===== СПРАЙТЫ ОРУЖИЯ =====
function drawWeapon(cx, item, s) {
  const p = s / 16, [D, Mi, L] = item.pal || ['#555', '#999', '#ddd'];
  const P = (x, y, c) => { cx.fillStyle = c; cx.fillRect(Math.round(x * p), Math.round(y * p), Math.ceil(p), Math.ceil(p)); };
  const MAP = (rows, ox, oy, m) => rows.forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== '.') P(ox + i, oy + j, m[ch]); }));
  const wd = '#3e2410', wm = '#7a4a22', wl = '#a8703a', gold = '#d4af37';
  const shaft = (x0, y0, x1) => { for (let x = x0, y = y0; x <= x1; x++, y--) { P(x, y - 1, wl); P(x, y, wm); P(x + 1, y, wd); } };
  if (item.glow) { const g = cx.createRadialGradient(9 * p, 7 * p, 0, 9 * p, 7 * p, 9 * p); g.addColorStop(0, item.glow + '77'); g.addColorStop(1, item.glow + '00'); cx.fillStyle = g; cx.fillRect(0, 0, s, s); }
  const k = item.wk, ext = item.ext, gem = item.gem || gold;
  const cfg = { sword: [8, 3], dagger: [4, 2], katana: [9, 2], great: [10, 4] }[k];
  if (cfg) {
    const [Ln, B] = cfg;
    shaft(1, 14, 3); P(0, 15, gem); P(0, 14, wd);
    let bands = B === 2 ? [L, Mi] : B === 3 ? [L, Mi, D] : [L, Mi, Mi, D];
    if (ext === 'void') bands = B === 4 ? [Mi, '#1b0733', '#1b0733', '#5b1fa8'] : bands;
    if (k === 'katana') { P(3, 11, gold); P(4, 11, gold); P(5, 11, gold); P(4, 10, gold); P(4, 12, gold); P(4, 11, gem); }
    else { const w2 = k === 'dagger' ? 1 : 2; for (let t = -w2; t <= w2; t++) P(4 + t, 11 + t, t === 0 ? gem : (k === 'great' ? Mi : gold)); P(4 + w2 + 1, 11 + w2 + 1, wd); P(4 - w2 - 1, 11 - w2 - 1, wd); }
    for (let i = 1; i <= Ln; i++) {
      const x = 4 + i, y = 11 - i;
      bands.forEach((c, j) => P(x, y - 1 + j, c));
      if (ext === 'flame' && i % 2 === 0) P(x - 1, y - 2, i % 4 ? '#ffd23f' : '#ff3b00');
      if (ext === 'vine' && i % 2) { P(x + 1, y - 2, '#2e8b3a'); P(x + 2, y - 2, '#7cd96a'); P(x - 1, y + 1, '#2e8b3a'); }
      if (ext === 'crystal') { P(x, y - 1, i % 2 ? '#fff' : L); if (i % 3 === 0) P(x - 1, y - 2, '#ff9bf5'); }
      if (ext === 'frost' && i % 3 === 0) { P(x + 1, y - 2, '#fff'); P(x - 1, y + 1, '#fff'); }
      if (ext === 'void' && i % 3 === 1) P(x - 1, y - 2, '#ff4fd8');
    }
    P(4 + Ln + 1, 11 - Ln - 1, L); P(4 + Ln + 1, 11 - Ln - 2, L);
  } else if (k === 'axe') {
    // v8: топоры — широкое лезвие, обух и рукоять
    shaft(2, 14, 10);
    MAP(['..LLLL.',
         '.LLMMMD',
         'LLMMMMD',
         'LLMMMMD',
         'LMMMMMD',
         '.MMMMD.',
         '..MMD..',
         '...D...'], 7, 0, { L, M: Mi, D });
    P(7, 2, '#ffffffaa'); P(8, 2, L); P(7, 3, L);
    P(14, 5, gem); P(13, 6, gem); P(14, 6, D);
  } else if (k === 'hammer') {
    shaft(2, 14, 9); MAP(['.LLLL.', 'LMMMMD', 'LMMMMD', 'LMMMMD', '.DDDD.'], 7, 1, { L, M: Mi, D }); P(8, 4, '#222');
  } else if (k === 'spear') {
    shaft(1, 14, 10); MAP(['..L.', '.LM.', 'LMMD', '.MD.', '..D.'].reverse(), 10, 0, { L, M: Mi, D }); P(11, 4, '#c0392b'); P(10, 5, '#c0392b');
  } else if (k === 'scythe') {
    shaft(2, 14, 11); MAP(['..LLLLL.', '.LMMMMMD', 'LM....DD', 'L.....D.'], 4, 0, { L, M: Mi, D });
  } else if (k === 'trident') {
    shaft(2, 14, 9); MAP(['L.L.L', 'M.M.M', 'MMMMM', '.DMD.'], 8, 0, { L, M: Mi, D }); P(9, 4, gold); P(11, 4, gold);
  } else { P(4, 4, Mi); }
  if (item.glow) { for (let i = 0; i < 3; i++) P(10 + (i * 2) % 5, 2 + i * 3, '#ffffffaa'); }
}
function drawHeldWeapon(item, handX, handY) {
  const sp = item.speed || 0.35, cd = player.attackCooldown;
  const swing = cd > 0 ? Math.sin(Math.max(0, (sp - cd)) / sp * Math.PI) * 1.6 : 0;
  const S = 46 * (item.sc || 1), icon = getItemIcon(item.id || Object.keys(ITEMS).find(k => ITEMS[k] === item), 48);
  ctx.save();
  ctx.translate(handX + 2, handY + 9);
  if (player.facing < 0) ctx.scale(-1, 1);
  ctx.rotate(-0.4 + swing);
  if (swing > 0.3) { ctx.strokeStyle = (item.glow || item.pal[2]); ctx.globalAlpha = Math.min(0.55, swing * 0.35); ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, S * 0.85, -1.15, -0.3); ctx.stroke(); ctx.globalAlpha = 1; }
  if (item.glow) { ctx.shadowColor = item.glow; ctx.shadowBlur = 14; }
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(icon, -S * 0.12, -S * 0.82, S, S);
  ctx.restore();
  if (player.comboCount > 1) { ctx.fillStyle = '#ffcc00'; ctx.font = 'bold 12px monospace'; ctx.textAlign = 'center'; ctx.fillText('x' + player.comboCount, handX + 10, handY - 14); }
}
(function () { for (const id in ITEMS) ITEMS[id].id = id; })();

// ===== ЛИАНОВЫЕ ПЕЩЕРЫ =====
let jz = new Uint8Array(WORLD_W * WORLD_H);
let mz = new Uint8Array(WORLD_W * WORLD_H);   // зоны шахт (деревянная задняя стена)
const jcaves = [];
function genJungleCaves() {
  const sx = Math.floor(WORLD_W / 2);
  const list = [[sx + 30, heightmap[sx + 30] + 26, 19, 8, true]];
  for (let i = 0; i < 66; i++) list.push([Math.floor(45 + Math.random() * (WORLD_W - 90)), Math.floor(WORLD_H * 0.4 + Math.random() * WORLD_H * 0.42), 13 + Math.random() * 14, 6 + Math.random() * 5, false]);
  const solid = (x, y) => x >= 0 && x < WORLD_W && y >= 0 && y < WORLD_H && BLOCKS[world[x][y]]?.solid;
  const inb = (x, y) => x > 1 && x < WORLD_W - 2 && y > 3 && y < WORLD_H - 3;
  for (const [cx0, cy0, rx, ry, first] of list) {
    const cx = Math.floor(cx0), cy = Math.floor(cy0), ph1 = Math.random() * 10, ph2 = Math.random() * 10;
    jcaves.push({ cx, cy, rx, ry });
    for (let x = Math.floor(cx - rx - 3); x <= cx + rx + 3; x++) for (let y = Math.floor(cy - ry - 3); y <= cy + ry + 3; y++) {
      if (!inb(x, y) || world[x][y] === 18 || y < heightmap[x] + 7) continue;
      const nx = (x - cx) / rx, ny = (y - cy) / ry, n = Math.sin(x * 0.45 + ph1) * 0.12 + Math.sin(y * 0.7 + ph2) * 0.1 + Math.sin(x * 0.17 + y * 0.3) * 0.1;
      if (nx * nx + ny * ny < 1 + n) { world[x][y] = 0; jz[x * WORLD_H + y] = 1; }
    }
    for (const dir of [-1, 1]) { let ty = cy + Math.floor(ry * 0.4); for (let i = 0; i < 20; i++) { const x = cx + dir * (Math.floor(rx) + i); ty += Math.random() < 0.25 ? (Math.random() < 0.5 ? -1 : 1) : 0;
      for (let dy = -1; dy <= 1; dy++) if (inb(x, ty + dy) && world[x][ty + dy] !== 18 && ty + dy > heightmap[x] + 7) world[x][ty + dy] = 0; } }
    if (first) { const sxx = cx - Math.floor(rx * 0.5); for (let y = heightmap[sxx]; y < cy; y++) for (let dx = -1; dx <= 1; dx++) if (inb(sxx + dx, y)) world[sxx + dx][y] = 0; }
    const x0 = Math.floor(cx - rx - 4), x1 = Math.ceil(cx + rx + 4), y0 = Math.floor(cy - ry - 4), y1 = Math.ceil(cy + ry + 4);
    const nearAir = (x, y) => [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => inb(x + a, y + b) && world[x + a][y + b] === 0 && jz[(x + a) * WORLD_H + y + b]);
    for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) {
      if (!inb(x, y) || !(world[x][y] === 3 || world[x][y] === 1) || !nearAir(x, y)) continue;
      const r = Math.random(); if (r < 0.05) world[x][y] = 34; else if (r < 0.6) world[x][y] = 33;
    }
    for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) {
      if (!inb(x, y) || world[x][y] !== 0 || !jz[x * WORLD_H + y]) continue;
      if (solid(x, y - 1)) { const r = Math.random();
        if (r < 0.5) { const len = 2 + Math.floor(Math.random() * 9); for (let k = 0; k < len && world[x][y + k] === 0; k++) world[x][y + k] = 32; }
        else if (r < 0.62) world[x][y] = 36; }
      else if (solid(x, y + 1) && world[x][y - 1] !== 32) { const r = Math.random();
        if (r < 0.13) world[x][y] = 35; else if (r < 0.3) world[x][y] = 26; else if (r < 0.34) world[x][y] = 24; else if (r < 0.37) world[x][y] = 25; }
    }
    if (first || Math.random() < 0.6) {
      for (let tries = 0; tries < 40; tries++) { const x = Math.floor(cx + (Math.random() - 0.5) * rx), y = Math.floor(cy + (Math.random() - 0.3) * ry * 2);
        if (inb(x, y) && world[x][y] === 0 && solid(x, y + 1)) { world[x][y] = 21;
          const items = [{ id: 'coin', count: 15 + Math.floor(Math.random() * 40) }, { id: 'vine', count: 4 + Math.floor(Math.random() * 6) }, { id: 'crystal', count: 2 + Math.floor(Math.random() * 3) }];
          if (Math.random() < 0.4) items.push({ id: 'hpPot', count: 2 }); if (first) items.push({ id: 'iron', count: 6 }, { id: 'bone', count: 3 });
          chests.push({ x, y, items }); break; } }
    }
  }
}

// ===== ТЕКСТУРЫ ПЕЩЕРНЫХ БЛОКОВ =====
function hsh(x, y, k = 0) { let h = (x * 73856093) ^ (y * 19349663) ^ (k * 83492791); h = (h ^ (h >>> 13)) * 1274126177; return ((h ^ (h >>> 16)) >>> 0) / 4294967295; }
function glowAt(x, y, r, col, a) { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col + a); g.addColorStop(1, col + '00'); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.globalCompositeOperation = 'source-over'; }
function drawCaveBlock(b, x, y, px, py, time) {
  const T = TILE;
  if (b === 32) {
    let k = 0; while (k < 14 && world[x][y - 1 - k] === 32) k++;
    const f = t => Math.sin(time * 0.0017 + x * 0.9 + t * 0.4) * (0.8 + t * 0.45), x0 = px + T / 2 + f(k), x1 = px + T / 2 + f(k + 1);
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#1f5a22'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x0, py); ctx.quadraticCurveTo((x0 + x1) / 2 + 2, py + T / 2, x1, py + T + 1); ctx.stroke();
    ctx.strokeStyle = '#58c24f'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0 - 1, py); ctx.quadraticCurveTo((x0 + x1) / 2 + 1, py + T / 2, x1 - 1, py + T + 1); ctx.stroke();
    const mx = (x0 + x1) / 2, side = hsh(x, y) < 0.5 ? -1 : 1;
    ctx.fillStyle = '#3fae45'; ctx.fillRect(mx + side * 3, py + 8, side * 6, 3); ctx.fillRect(mx - side * 3 - (side > 0 ? 4 : -4) , py + 20, side * -5, 3);
    ctx.fillStyle = '#9be37a'; ctx.fillRect(mx + side * 4, py + 8, side * 3, 1);
    if (world[x][y + 1] !== 32) { const bx = x1, by = py + T - 2, pulse = 0.6 + Math.sin(time * 0.004 + x) * 0.3;
      ctx.fillStyle = '#ff6fb5'; ctx.beginPath(); ctx.arc(bx, by + 2, 4, 0, 6.3); ctx.fill(); ctx.fillStyle = '#ffe6f2'; ctx.fillRect(bx - 1, by, 2, 2);
      glowAt(bx, by + 2, 26, '#ff6fb5', Math.floor(pulse * 70).toString(16).padStart(2, '0')); }
  } else if (b === 33) {
    ctx.fillStyle = '#585f58'; ctx.fillRect(px, py, T, T);
    ctx.fillStyle = '#6b736b'; ctx.fillRect(px + 2, py + 3, 10, 5); ctx.fillRect(px + 16, py + 15, 12, 6);
    for (let i = 0; i < 6; i++) { ctx.fillStyle = hsh(x, y, i) < 0.5 ? '#3d8a3d' : '#58b052'; ctx.fillRect(px + Math.floor(hsh(x, y, i + 9) * 26), py + Math.floor(hsh(x, y, i + 3) * 26), 4 + (i % 3) * 2, 3); }
    if (world[x][y - 1] === 0 || BLOCKS[world[x][y - 1]]?.solid === false) { ctx.fillStyle = '#3d8a3d'; ctx.fillRect(px, py, T, 5); ctx.fillStyle = '#6fd069'; for (let i = 0; i < 5; i++) ctx.fillRect(px + 2 + i * 6, py + 4, 3, 2 + (i * 7 + x) % 3); }
    if (world[x][y + 1] === 0) { ctx.fillStyle = '#3d8a3d'; ctx.fillRect(px, py + T - 4, T, 4); for (let i = 0; i < 4; i++) ctx.fillRect(px + 3 + i * 8, py + T, 2, 2 + (x + i) % 4); }
    ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.fillRect(px, py + T - 2, T, 2);
  } else if (b === 34) {
    ctx.fillStyle = '#4c4f5c'; ctx.fillRect(px, py, T, T); ctx.fillStyle = '#5c6070'; ctx.fillRect(px + 2, py + 2, 12, 8);
    const pal = [['#c4fcff', '#4fd6f0', '#1c8eb0'], ['#ffd0fa', '#e070e8', '#9a38b0'], ['#d0ffd8', '#5ce08a', '#2a9a54']][Math.floor(hsh(x, y) * 3)];
    const sh = (bx, by, w, h) => { ctx.fillStyle = pal[2]; ctx.beginPath(); ctx.moveTo(bx, by + h); ctx.lineTo(bx + w / 2, by); ctx.lineTo(bx + w, by + h); ctx.fill(); ctx.fillStyle = pal[1]; ctx.beginPath(); ctx.moveTo(bx + 1, by + h); ctx.lineTo(bx + w / 2, by + 2); ctx.lineTo(bx + w / 2, by + h); ctx.fill(); ctx.fillStyle = pal[0]; ctx.fillRect(bx + w / 2 - 1, by + 4, 1, 5); };
    sh(px + 4, py + 6, 10, 22); sh(px + 15, py + 12, 9, 16); sh(px + 22, py + 4, 7, 14);
    const pu = 0.5 + Math.sin(time * 0.003 + x * 2 + y) * 0.25; glowAt(px + T / 2, py + T / 2, 44, pal[1], Math.floor(pu * 110).toString(16).padStart(2, '0'));
  } else if (b === 35) {
    const pu = 0.6 + Math.sin(time * 0.004 + x) * 0.3, cxm = px + T / 2;
    ctx.fillStyle = '#d8f4e8'; ctx.fillRect(cxm - 1, py + 16, 3, 16); ctx.fillStyle = '#26b58f'; ctx.beginPath(); ctx.ellipse(cxm, py + 15, 10, 8, 0, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#9bffe0'; ctx.fillRect(cxm - 5, py + 11, 3, 3); ctx.fillRect(cxm + 2, py + 9, 3, 3); ctx.fillRect(cxm - 1, py + 7, 2, 2);
    glowAt(cxm, py + 14, 38, '#6af0c8', Math.floor(pu * 100).toString(16).padStart(2, '0'));
  } else if (b === 36) {
    ctx.fillStyle = '#5d6360'; ctx.beginPath(); ctx.moveTo(px + 6, py); ctx.lineTo(px + 26, py); ctx.lineTo(px + 17, py + 26); ctx.lineTo(px + 15, py + 31); ctx.lineTo(px + 14, py + 26); ctx.fill();
    ctx.fillStyle = '#868d88'; ctx.beginPath(); ctx.moveTo(px + 6, py); ctx.lineTo(px + 14, py); ctx.lineTo(px + 15, py + 31); ctx.lineTo(px + 14, py + 26); ctx.fill();
    ctx.fillStyle = '#3d8a3d'; ctx.fillRect(px + 6, py, 20, 3);
  }
}

// ===== v7: ДЕКОР, ЖИДКОСТИ, ШАХТНЫЕ КОНСТРУКЦИИ =====
const FLOWER_COLS = ['#ff69b4', '#ffd23f', '#7aa8ff', '#ff4a4a', '#ffffff', '#c77dff'];
let frameLights = [];   // источники тёплого свечения за кадр
function woodBar(x, y, w, h, vertical) {
  const g = vertical ? ctx.createLinearGradient(x, 0, x + w, 0) : ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, '#b07a42'); g.addColorStop(0.45, '#8a5a2e'); g.addColorStop(1, '#4e2f14');
  ctx.fillStyle = '#2a170a'; ctx.fillRect(x - 1, y - 1, w + 2, h + 2); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  if (vertical) { for (let k = 6; k < h; k += 11) ctx.fillRect(x + 1, y + k, w - 2, 1); } else { for (let k = 5; k < w; k += 13) ctx.fillRect(x + k, y + 1, 1, h - 2); }
}
function drawRails(px, py) {
  ctx.fillStyle = '#3a2414'; for (const sx of [2, 13, 24]) { ctx.fillRect(px + sx, py + 27, 7, 4); ctx.fillStyle = '#5a3a1e'; ctx.fillRect(px + sx, py + 27, 7, 1); ctx.fillStyle = '#3a2414'; }
  ctx.fillStyle = '#5a5f68'; ctx.fillRect(px, py + 24, TILE, 3); ctx.fillStyle = '#c0c6d0'; ctx.fillRect(px, py + 24, TILE, 1);
}
function drawCounter(px, py) {
  const T = TILE;
  ctx.fillStyle = '#2c1a0e';
  ctx.fillRect(px, py + 8, T, T - 8);
  ctx.fillStyle = '#8a5a30';
  ctx.fillRect(px + 2, py + 16, T - 4, T - 18);
  ctx.fillStyle = '#6a401c';
  ctx.fillRect(px + 4, py + 18, T - 8, 5);
  ctx.fillRect(px + 4, py + 25, T - 8, 5);
  ctx.fillStyle = '#f0d060';
  ctx.fillRect(px + 14, py + 20, 4, 2);
  ctx.fillRect(px + 14, py + 27, 4, 2);
  ctx.fillStyle = '#c89458';
  ctx.fillRect(px - 1, py + 6, T + 2, 8);
  ctx.fillStyle = '#f0d0a0';
  ctx.fillRect(px - 1, py + 6, T + 2, 2);
  ctx.fillStyle = '#5a3014';
  ctx.fillRect(px + 1, py + 13, 4, T - 14);
  ctx.fillRect(px + T - 5, py + 13, 4, T - 14);
  ctx.fillStyle = '#e74c3c';
  ctx.beginPath(); ctx.arc(px + 8, py + 4, 3.2, 0, 7); ctx.fill();
  ctx.fillStyle = '#67c23a';
  ctx.fillRect(px + 7, py + 1, 2, 3);
  ctx.fillStyle = '#f4d03f';
  ctx.fillRect(px + 18, py + 2, 7, 4);
  ctx.fillStyle = '#fff6c0';
  ctx.fillRect(px + 19, py + 3, 2, 1);
}
function drawDoorTile(b, x, y, px, py) {
  const T = TILE, open = doorOpen.has(x + ',' + y), top = b === 61;
  if (open) {
    if (top) {
      ctx.fillStyle = '#3a2414';
      ctx.fillRect(px, py + T - 4, 7, 4);
      return;
    }
    ctx.fillStyle = '#3a2414';
    ctx.fillRect(px, py - T + 2, 8, T * 2 - 2);
    ctx.fillStyle = '#a87440';
    ctx.fillRect(px + 1, py - T + 6, 6, T * 2 - 12);
    ctx.fillStyle = '#e8c090';
    ctx.fillRect(px + 1, py - T + 6, 2, T * 2 - 12);
    ctx.fillStyle = '#f0d060';
    ctx.fillRect(px + 3, py + 4, 3, 5);
    return;
  }
  ctx.fillStyle = '#3a2414';
  ctx.fillRect(px + 1, py, T - 2, T);
  const g = ctx.createLinearGradient(px, 0, px + T, 0);
  g.addColorStop(0, '#d0a068'); g.addColorStop(0.55, '#a87440'); g.addColorStop(1, '#6e4424');
  ctx.fillStyle = g;
  ctx.fillRect(px + 3, py + (top ? 2 : 0), T - 6, T - (top ? 2 : 1));
  ctx.strokeStyle = '#4a2c14'; ctx.lineWidth = 2;
  ctx.strokeRect(px + 7, py + (top ? 6 : 4), T - 14, top ? T - 12 : T - 8);
  ctx.fillStyle = '#2a2a30';
  ctx.fillRect(px + 4, py + (top ? 8 : T - 10), 3, 5);
  if (!top) { ctx.fillStyle = '#f0d060'; ctx.fillRect(px + T - 11, py + 6, 4, 7); ctx.fillStyle = '#8a6a18'; ctx.fillRect(px + T - 10, py + 8, 2, 3); }
}
function drawDecor(b, x, y, px, py, time) {
  const T = TILE, sway = Math.sin(time * 0.0022 + x * 0.8) * 1.4 + (weather === 'storm' ? Math.sin(time * 0.009 + x) * 2.5 : 0);
  if (b === 24) {
    const col = FLOWER_COLS[Math.floor(hsh(x, y, 1) * FLOWER_COLS.length)], cx = px + 16 + (hsh(x, y, 2) - 0.5) * 8, top = py + 9 + hsh(x, y, 3) * 6;
    ctx.strokeStyle = '#3a8a2a'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(cx, py + T); ctx.quadraticCurveTo(cx + sway * 0.5, py + 22, cx + sway, top); ctx.stroke();
    ctx.fillStyle = '#4fae3a'; ctx.beginPath(); ctx.ellipse(cx - 4, py + 25, 4, 1.6, 0.5, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(cx + 4, py + 23, 4, 1.6, -0.5, 0, 7); ctx.fill();
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + time * 0.0003; ctx.fillStyle = i % 2 ? col : shade(col, 0.3); ctx.beginPath(); ctx.ellipse(cx + sway + Math.cos(a) * 3.6, top + Math.sin(a) * 3.6, 3, 2, a, 0, 7); ctx.fill(); }
    ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.arc(cx + sway, top, 2.2, 0, 7); ctx.fill(); ctx.fillStyle = '#e08a10'; ctx.fillRect(cx + sway - 0.5, top - 0.5, 1, 1);
  } else if (b === 25) {
    const cx = px + 16, brown = hsh(x, y, 5) < 0.3;
    ctx.fillStyle = '#efe2c4'; ctx.fillRect(cx - 2.5, py + 19, 5, 13); ctx.fillStyle = '#cdbd9a'; ctx.fillRect(cx + 1, py + 19, 1.5, 13);
    const cg = ctx.createRadialGradient(cx - 3, py + 13, 1, cx, py + 18, 11); cg.addColorStop(0, brown ? '#d8a070' : '#ff7a6a'); cg.addColorStop(1, brown ? '#6a3a1a' : '#9a1a1a');
    ctx.fillStyle = cg; ctx.beginPath(); ctx.ellipse(cx, py + 20, 10, 9, 0, Math.PI, 0); ctx.fill();
    if (!brown) { ctx.fillStyle = '#fff'; for (const [dx, dy, r] of [[-5, 16, 1.8], [2, 13, 1.5], [6, 17, 1.2], [-1, 18, 1]]) { ctx.beginPath(); ctx.arc(cx + dx, py + dy, r, 0, 7); ctx.fill(); } }
  } else if (b === 26) {
    const n = 6, base = py + T;
    for (let i = 0; i < n; i++) { const bx = px + 3 + i * 5 + hsh(x, i, 7) * 3, hgt = 12 + hsh(x, y, i) * 16, s2 = sway * (0.6 + hsh(i, x, 3) * 0.8);
      ctx.strokeStyle = ['#3d8a30', '#4ea23a', '#5cb048', '#7ed463'][(i + x) % 4]; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(bx, base); ctx.quadraticCurveTo(bx + s2 * 0.3, base - hgt * 0.5, bx + s2 + (i % 2 ? 3 : -3), base - hgt); ctx.stroke();
      if (hsh(x, i, 9) < 0.25) { ctx.fillStyle = '#d8c070'; ctx.beginPath(); ctx.ellipse(bx + s2 + (i % 2 ? 3 : -3), base - hgt, 1.6, 3, 0, 0, 7); ctx.fill(); } }
  } else if (b === 27) {
    const solidAt = (a, c) => BLOCKS[getBlock(a, c)]?.solid;
    const wall = !solidAt(x, y + 1) && (solidAt(x - 1, y) || solidAt(x + 1, y)) ? (solidAt(x - 1, y) ? -1 : 1) : 0;
    const fl = Math.sin(time * 0.018 + x * 3) * 0.8 + Math.sin(time * 0.041 + y) * 0.5;
    ctx.save(); ctx.translate(px + 16 + wall * 8, py + T - (wall ? 6 : 0)); if (wall) ctx.rotate(wall * 0.5);
    ctx.fillStyle = '#2a170a'; ctx.fillRect(-2.5, -19, 5, 19); ctx.fillStyle = '#8a5a2e'; ctx.fillRect(-1.5, -19, 3, 19); ctx.fillStyle = '#b07a42'; ctx.fillRect(-1.5, -19, 1, 19);
    ctx.fillStyle = '#4a4e58'; ctx.fillRect(-3, -20, 6, 3); ctx.fillStyle = '#9aa2ae'; ctx.fillRect(-3, -20, 6, 1);
    ctx.fillStyle = '#ff6a00'; ctx.beginPath(); ctx.moveTo(0, -33 - fl * 2); ctx.quadraticCurveTo(6 + fl, -24, 3.5, -19.5); ctx.lineTo(-3.5, -19.5); ctx.quadraticCurveTo(-6 + fl, -24, 0, -33 - fl * 2); ctx.fill();
    ctx.fillStyle = '#ffc020'; ctx.beginPath(); ctx.moveTo(0, -29 - fl * 1.5); ctx.quadraticCurveTo(4, -23, 2.4, -20); ctx.lineTo(-2.4, -20); ctx.quadraticCurveTo(-4, -23, 0, -29 - fl * 1.5); ctx.fill();
    ctx.fillStyle = '#fff6c0'; ctx.beginPath(); ctx.ellipse(0, -22.5, 1.6, 2.6, 0, 0, 7); ctx.fill();
    ctx.restore();
    frameLights.push([px + 16 + wall * 10, py + T - 24 - (wall ? 6 : 0), 78 + fl * 6, '#ff9a30', 0.42]);
    if (Math.random() < 0.025) particles.push({ x: px + 16 + wall * 10 + camXr, y: py + T - 30 + camYr, vx: (Math.random() - 0.5) * 0.5, vy: -0.6 - Math.random() * 0.6, g: -0.01, life: 40, color: Math.random() < 0.5 ? '#ffcc40' : '#ff7a20', size: 1.5, glow: true });
  } else if (b === 28) {
    ctx.fillStyle = '#5a3a1e'; ctx.beginPath(); ctx.ellipse(px + 16, py + T, 9, 3, 0, Math.PI, 0); ctx.fill();
    ctx.strokeStyle = '#4ea23a'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(px + 16, py + T - 2); ctx.lineTo(px + 16 + sway * 0.3, py + T - 10); ctx.stroke();
    ctx.fillStyle = '#7ed463'; ctx.beginPath(); ctx.ellipse(px + 13 + sway * 0.3, py + T - 10, 3.4, 1.5, 0.5, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(px + 19 + sway * 0.3, py + T - 11, 3.4, 1.5, -0.5, 0, 7); ctx.fill();
  } else if (b === 29) {
    for (let i = 0; i < 5; i++) { const bx = px + 4 + i * 6, s2 = sway * (0.7 + i * 0.1), topY = py + 2 + (i % 2) * 3;
      ctx.strokeStyle = '#c8a040'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(bx, py + T); ctx.quadraticCurveTo(bx, py + 16, bx + s2, topY + 6); ctx.stroke();
      for (let k = 0; k < 4; k++) { ctx.fillStyle = k % 2 ? '#f0d060' : '#e0b040'; ctx.beginPath(); ctx.ellipse(bx + s2 + (k % 2 ? 1.5 : -1.5), topY + k * 2.6, 1.6, 2.2, (k % 2 ? 0.4 : -0.4), 0, 7); ctx.fill(); } }
  } else if (b === 39) {
    const inMine = mz[x * WORLD_H + y], floor = BLOCKS[getBlock(x, y + 1)]?.solid;
    if (inMine && floor) drawRails(px, py);
    const pair = world[x + 1]?.[y] === 39 ? 'L' : world[x - 1]?.[y] === 39 ? 'R' : 'S';
    const r1 = pair === 'R' ? px - 2 : px + 4, r2 = pair === 'L' ? px + T + 1 : px + T - 8;
    if (pair !== 'R') woodBar(r1, py, 5, T, true);
    if (pair !== 'L') woodBar(r2, py, 5, T, true);
    for (const ry of [5, 21]) { const rx0 = pair === 'R' ? px : r1 + 5, rx1 = pair === 'L' ? px + T : r2; ctx.fillStyle = '#2a170a'; ctx.fillRect(rx0, py + ry - 1, rx1 - rx0, 5); const g = ctx.createLinearGradient(0, py + ry, 0, py + ry + 3); g.addColorStop(0, '#d6a468'); g.addColorStop(1, '#7a4a22'); ctx.fillStyle = g; ctx.fillRect(rx0, py + ry, rx1 - rx0, 3); }
  } else if (b === 40) {
    if (mz[x * WORLD_H + y] && BLOCKS[getBlock(x, y + 1)]?.solid) drawRails(px, py);
    woodBar(px + 11, py, 10, T, true);
    if (world[x][y - 1] === 41) { ctx.fillStyle = '#4e2f14'; ctx.save(); ctx.translate(px + 16, py); for (const s of [-1, 1]) { ctx.save(); ctx.rotate(s * 0.75); ctx.fillRect(-2, -2, 4, 16); ctx.restore(); } ctx.restore(); }
  } else if (b === 41) {
    woodBar(px - 1, py + 1, T + 2, 9, false);
    ctx.fillStyle = '#2a2a30'; ctx.fillRect(px + 14, py + 3, 4, 5); ctx.fillStyle = '#888'; ctx.fillRect(px + 15, py + 4, 1, 1);
  } else if (b === 42) {
    drawRails(px, py);
  } else if (b === 43) {
    drawRails(px, py);
    const ore = ['#26262c', '#e0823e', '#d8b090', '#ffd84a', '#ff2d55'][Math.floor(hsh(x, y, 3) * 5)];
    ctx.fillStyle = ore; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(px + 7 + i * 3.6, py + 9 + Math.sin(i * 2.3) * 1.5, 3.4, 0, 7); ctx.fill(); }
    ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.fillRect(px + 9, py + 7, 1.5, 1.5); ctx.fillRect(px + 18, py + 8, 1.5, 1.5);
    ctx.fillStyle = '#1e2026'; ctx.beginPath(); ctx.moveTo(px + 1, py + 10); ctx.lineTo(px + 31, py + 10); ctx.lineTo(px + 28, py + 23); ctx.lineTo(px + 4, py + 23); ctx.fill();
    const mg = ctx.createLinearGradient(0, py + 11, 0, py + 22); mg.addColorStop(0, '#8a909c'); mg.addColorStop(1, '#4a4e58'); ctx.fillStyle = mg; ctx.beginPath(); ctx.moveTo(px + 2.5, py + 11); ctx.lineTo(px + 29.5, py + 11); ctx.lineTo(px + 27, py + 22); ctx.lineTo(px + 5, py + 22); ctx.fill();
    ctx.fillStyle = '#b0b8c4'; ctx.fillRect(px + 2.5, py + 11, 27, 1.5); ctx.fillStyle = '#2e3038'; for (const rx of [6, 16, 26]) ctx.fillRect(px + rx - 1, py + 13, 2, 8); ctx.fillStyle = '#c8ced6'; for (const rx of [6, 16, 26]) { ctx.fillRect(px + rx - 0.5, py + 14, 1, 1); ctx.fillRect(px + rx - 0.5, py + 19, 1, 1); }
    for (const wx of [9, 23]) { ctx.fillStyle = '#16181c'; ctx.beginPath(); ctx.arc(px + wx, py + 24, 4, 0, 7); ctx.fill(); ctx.fillStyle = '#6a707a'; ctx.beginPath(); ctx.arc(px + wx, py + 24, 2, 0, 7); ctx.fill(); }
  } else if (b === 44) {
    const sw2 = Math.sin(time * 0.0016 + x) * 0.08, cx = px + 16;
    ctx.save(); ctx.translate(cx, py); ctx.rotate(sw2);
    ctx.strokeStyle = '#2e2e36'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 9); ctx.stroke();
    ctx.fillStyle = '#26262e'; ctx.beginPath(); ctx.moveTo(-7, 13); ctx.lineTo(-4, 9); ctx.lineTo(4, 9); ctx.lineTo(7, 13); ctx.fill();
    const lg2 = ctx.createRadialGradient(0, 19, 1, 0, 19, 8); lg2.addColorStop(0, '#fffbe0'); lg2.addColorStop(0.5, '#ffd25a'); lg2.addColorStop(1, '#d87a18');
    ctx.fillStyle = lg2; ctx.fillRect(-5.5, 13, 11, 12);
    ctx.fillStyle = '#26262e'; ctx.fillRect(-6.5, 13, 1.6, 12); ctx.fillRect(4.9, 13, 1.6, 12); ctx.fillRect(-0.6, 13, 1.2, 12); ctx.fillRect(-7, 24.5, 14, 3); ctx.fillStyle = '#6a6a76'; ctx.fillRect(-7, 24.5, 14, 1);
    ctx.restore();
    frameLights.push([cx, py + 19, 88, '#ffc860', 0.5]);
  } else if (b === 54) drawCounter(px, py);
  else if (b === 60 || b === 61) drawDoorTile(b, x, y, px, py);
}
function drawLiquid(b, x, y, px, py, time) {
  const T = TILE;
  const above = world[x][y - 1], surf = above !== b && !BLOCKS[above]?.solid;
  const x0 = snap(px), w = snap(px + T) - x0, y1 = snap(py + T);
  let d = 0; for (let k = 1; k < 14 && world[x][y - k] === b; k++) d++;
  const wave = xx => Math.sin(time * 0.0032 + xx * 0.11) * 1.6 + Math.sin(time * 0.0019 - xx * 0.05) * 1.2;
  if (b === 19) {
    const top = surf ? py + 7 : snap(py);
    const deep = Math.min(1, d / 7);
    const g = ctx.createLinearGradient(0, top - 10, 0, top + T * 1.6);
    g.addColorStop(0, `rgba(150,222,255,${0.6 - deep * 0.18})`);
    g.addColorStop(0.32, `rgba(56,140,232,${0.62 - deep * 0.1})`);
    g.addColorStop(1, `rgba(14,62,148,${0.68 - deep * 0.08})`);
    ctx.fillStyle = g;
    if (surf) {
      ctx.beginPath(); ctx.moveTo(x0, y1);
      for (let xx = 0; xx <= T; xx += 3) ctx.lineTo(px + xx, top + wave(x * T + xx));
      ctx.lineTo(x0 + w, y1); ctx.closePath(); ctx.fill();
      // блик на поверхности
      ctx.strokeStyle = 'rgba(230,250,255,0.85)'; ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (let xx = 0; xx <= T; xx += 3) { const yy = top + wave(x * T + xx); xx ? ctx.lineTo(px + xx, yy) : ctx.moveTo(px + xx, yy); }
      ctx.stroke();
      ctx.strokeStyle = 'rgba(160,220,255,0.35)'; ctx.lineWidth = 3.4; ctx.beginPath();
      for (let xx = 0; xx <= T; xx += 4) { const yy = top + wave(x * T + xx) + 2; xx ? ctx.lineTo(px + xx, yy) : ctx.moveTo(px + xx, yy); }
      ctx.stroke();
      // пена
      if (hsh(x, y, 7) < 0.5) { ctx.fillStyle = 'rgba(240,252,255,0.6)'; for (let i = 0; i < 3; i++) { const fxp = px + 3 + hsh(x, y, i) * 26 + Math.sin(time * 0.002 + i) * 3; ctx.fillRect(fxp, top + wave(x * T + fxp - px) - 1, 2.4, 1.4); } }
    } else ctx.fillRect(x0, top, w, y1 - top);
    // каустики — световые «сети» в глубине
    ctx.strokeStyle = `rgba(190,238,255,${0.16 + 0.05 * Math.sin(time * 0.001 + x)})`;
    ctx.lineWidth = 1;
    const ph = time * 0.0013 + x * 1.7 + y * 0.6;
    ctx.beginPath();
    ctx.moveTo(px + 2, py + 10 + Math.sin(ph) * 5);
    ctx.quadraticCurveTo(px + 16, py + 4 + Math.sin(ph + 1.3) * 4, px + T - 2, py + 12 + Math.sin(ph + 2.2) * 5);
    ctx.stroke();
    // пузырьки
    if (hsh(x, y, 5) < 0.22) {
      const bt = (time * 0.0006 + hsh(x, y, 6)) % 1;
      ctx.fillStyle = 'rgba(235,250,255,0.65)';
      ctx.beginPath(); ctx.arc(px + 6 + hsh(x, y, 8) * 20, py + T - bt * (T + 10), 1.4 + hsh(y, x, 2) * 1.2, 0, 7); ctx.fill();
    }
  } else {
    // лава
    const top = surf ? py + 5 : snap(py);
    const lg2 = ctx.createLinearGradient(0, top, 0, py + T);
    lg2.addColorStop(0, '#ffd23a'); lg2.addColorStop(0.28, '#ff8a10'); lg2.addColorStop(0.75, '#e8440a'); lg2.addColorStop(1, '#b82800');
    ctx.fillStyle = lg2;
    if (surf) {
      ctx.beginPath(); ctx.moveTo(x0, y1);
      for (let xx = 0; xx <= T; xx += 4) ctx.lineTo(px + xx, top + wave(x * T + xx) * 0.7);
      ctx.lineTo(x0 + w, y1); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(255,244,180,0.9)'; ctx.lineWidth = 1.4; ctx.beginPath();
      for (let xx = 0; xx <= T; xx += 4) { const yy = top + wave(x * T + xx) * 0.7; xx ? ctx.lineTo(px + xx, yy) : ctx.moveTo(px + xx, yy); }
      ctx.stroke();
    } else ctx.fillRect(x0, top, w, y1 - top);
    ctx.fillStyle = 'rgba(120,24,0,0.55)';
    for (let i = 0; i < 3; i++) { const cx2 = px + ((hsh(x, y, i) * T + time * 0.004 * (i + 1)) % T), cy2 = py + 8 + hsh(y, x, i) * 18; ctx.beginPath(); ctx.ellipse(cx2, cy2, 4 + i, 2, 0, 0, 7); ctx.fill(); }
    if (surf) { const bt = (time * 0.001 + hsh(x, y, 2) * 5) % 3; if (bt < 0.5) { ctx.fillStyle = '#ffdd66'; ctx.beginPath(); ctx.arc(px + 8 + hsh(x, y, 4) * 16, top - bt * 8, 2.5 - bt * 3, 0, 7); ctx.fill(); } }
  }
}

// ============ ледяная корка на воде в зимнем биоме ============
// 'x,y' -> { p: прочность 0..1, s: напряжение (0..1, растёт пока стоишь), t: время последнего шага }
const iceCrust = {};
function iceKey(x, y) { return x + ',' + y; }
function hasIceCrust(x, y) { const c = iceCrust[iceKey(x, y)]; return !!c && !c.dead && c.p > 0; }
function iceAt(x, y) { return iceCrust[iceKey(x, y)]; }
// v10: наступил на новый кусок — треск + мелкие осколки
function iceStep(x, y) {
  const c = iceAt(x, y); if (!c) return;
  if (c.t && performance.now() - c.t < 900) return;
  c.t = performance.now();
  c.p = Math.max(0, c.p - 0.12);
  SFX.ice && SFX.ice();
  for (let i = 0; i < 5; i++) addParticle(x * TILE + 6 + Math.random() * 20, y * TILE + 2, '#e8f7ff', 1, 2.2);
}
// v10: корка провалилась — игрок уходит под воду, слышен хруст
const ICE_REFREEZE_MS = 9000;   // лёд намерзает заново не раньше, чем через 9 c
function breakIceUnder(tx, ty) {
  const key = iceKey(tx, ty);
  const cell = iceCrust[key];
  if (!cell || cell.dead) return;
  cell.p = 0; cell.s = 0; cell.dead = performance.now();
  addParticle(tx * TILE + 16, ty * TILE + 6, '#eaf8ff', 22, 5);
  addParticle(tx * TILE + 16, ty * TILE + 6, '#9fd8f0', 14, 4);
  SFX.crack && SFX.crack();
  SFX.splash && SFX.splash();
  shakeCamera(2.6);
  player.underIceAt = { x: tx, y: ty, t: performance.now() };
  showMsg('🧊 Лёд проломился!');
  // сдвигаем вниз, чтобы точно нырнуть
  player.vy = 2.8; player.onGround = false; player.onCrust = false; player.iceDropping = performance.now();
}
// v10: каждый кадр — напряжение корки под ногами (учитываем обе клетки под ступнями)
function updateIceStress(dt) {
  const ty = Math.floor((player.y + player.h + 2) / TILE);
  const x1 = Math.floor((player.x + 3) / TILE), x2 = Math.floor((player.x + player.w - 3) / TILE);
  const cells = x1 === x2 ? [x1] : [x1, x2];
  const standing = player.onCrust && Math.abs(player.vx) < 2.6;
  let worst = null;
  for (const tx of cells) {
    const c = iceAt(tx, ty);
    if (!c || c.dead) continue;
    if (standing) {
      c.s = Math.min(1, (c.s || 0) + dt * 0.46);        // ~2.2 c спокойного стояния — и провал
      if (Math.random() < dt * 0.35) SFX.ice && SFX.ice();
      if (Math.random() < dt * 8) addParticle(tx * TILE + 4 + Math.random() * 24, ty * TILE + 3, '#dff2ff', 1, 1.6);
    } else {
      c.s = Math.max(0, (c.s || 0) - dt * 0.16);
    }
    if (!worst || (c.s || 0) > (worst[2] || 0)) worst = [tx, ty, c.s || 0];
  }
  if (worst && worst[2] >= 1) { breakIceUnder(worst[0], worst[1]); player.iceStressCell = null; return; }
  player.iceStressCell = worst;
}
function drawIceCrust(camX, camY, time) {
  const x0 = Math.max(0, Math.floor(camX / TILE) - 1), x1 = Math.min(WORLD_W - 1, Math.ceil((camX + VW) / TILE) + 1);
  const y0 = Math.max(0, Math.floor(camY / TILE) - 1), y1 = Math.min(WORLD_H - 1, Math.ceil((camY + VH) / TILE) + 1);
  for (let x = x0; x <= x1; x++) {
    if (biomes[x] !== 2) continue;
    for (let y = y0; y <= y1; y++) {
      if (world[x][y] !== 19) continue;
      const prev = world[x][y - 1];
      if (prev === 19) continue; // только верхний слой
      const key = iceKey(x, y);
      if (iceCrust[key] === undefined) iceCrust[key] = { p: 1, s: 0, t: 0 };
      const cIc = iceCrust[key];
      if (cIc.dead) {
        if (performance.now() - cIc.dead > ICE_REFREEZE_MS) { cIc.dead = 0; cIc.p = 1; cIc.s = 0; }
        else continue;    // пролом держится открытым — игрок реально падает в воду
      }
      // лёд не намерзает прямо под ныряющим героем

      const dmg = cIc.p;
      if (dmg <= 0) continue;
      const px = x * TILE - camX, py = y * TILE - camY;
      ctx.save();
      drawIceSlab(x, y, px, py, dmg, time);
      // ===== v10: трещины, растущие под весом героя =====
      const st = cIc.s || 0;
      if (st > 0.02) {
        ctx.save();
        ctx.strokeStyle = `rgba(70,130,180,${0.25 + st * 0.6})`;
        ctx.lineWidth = 0.9 + st * 1.4;
        ctx.beginPath();
        const cx0 = px + 16, cy0 = py + 9;
        const n = 2 + Math.round(st * 5);
        for (let i = 0; i < n; i++) {
          const a = hsh(x, y, i + 3) * 6.283, len = 4 + st * 13 * hsh(x, i, y);
          ctx.moveTo(cx0, cy0);
          ctx.lineTo(cx0 + Math.cos(a) * len, cy0 + Math.sin(a) * len * 0.55);
          if (st > 0.55) { ctx.lineTo(cx0 + Math.cos(a + 0.5) * len * 1.5, cy0 + Math.sin(a + 0.5) * len * 0.8); }
        }
        ctx.stroke();
        // прогиб/потрескивание: блик бежит по льду
        if (st > 0.35) {
          ctx.strokeStyle = `rgba(255,255,255,${0.10 + 0.25 * st * Math.abs(Math.sin(time * 0.006 + x))})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath(); ctx.moveTo(px + 1, py + 5); ctx.lineTo(px + 31, py + 7); ctx.stroke();
        }
        ctx.restore();
      }
      // блик
      const sh = 0.15 + 0.1 * Math.sin(time * 0.002 + x * 0.7 + y);
      ctx.fillStyle = `rgba(255,255,255,${sh})`;
      ctx.fillRect(px + 4, py + 5, TILE * 0.32, 2);
      ctx.restore();
    }
  }
}
function drawIceSlab(x, y, px, py, dmg, time) {
  const T = TILE, H = 21, L = hasIceCrust(x - 1, y), Rr = hasIceCrust(x + 1, y), a = 0.8 + 0.2 * dmg;
  ctx.fillStyle = 'rgba(14,50,100,0.42)'; ctx.fillRect(px, py + H - 3, T, T - H + 3);
  const l = L ? px - 0.5 : px + 2.5, r = Rr ? px + T + 0.5 : px + T - 2.5;
  ctx.save(); ctx.beginPath(); ctx.moveTo(l, py + 5); ctx.quadraticCurveTo(l, py, l + 4, py); ctx.lineTo(r - 4, py); ctx.quadraticCurveTo(r, py, r, py + 5); ctx.lineTo(r, py + H - 3);
  for (let k = 8; k >= 0; k--) ctx.lineTo(l + (r - l) * k / 8, py + H - 2 + hsh(x, k, 3) * 4);
  ctx.closePath();
  const g = ctx.createLinearGradient(0, py, 0, py + H + 3);
  g.addColorStop(0, 'rgba(248,253,255,' + a + ')'); g.addColorStop(0.2, 'rgba(208,238,253,' + a + ')'); g.addColorStop(0.62, 'rgba(140,196,234,' + a + ')'); g.addColorStop(1, 'rgba(78,142,204,' + a + ')');
  ctx.fillStyle = g; ctx.fill(); ctx.clip();
  const wx = x * 53 + 7;
  ctx.strokeStyle = 'rgba(255,255,255,0.3)'; ctx.lineWidth = 1;
  for (let i = 0; i < 5; i++) { const sx = px + hsh(wx, i, 1) * 30, sy = py + 4 + hsh(wx, i, 2) * 12; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + 5 + hsh(wx, i, 3) * 7, sy + 1 - hsh(wx, i, 4) * 3); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(255,255,255,0.4)';
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(px + 3 + hsh(wx, i, 5) * 26, py + 8 + hsh(wx, i, 6) * 9, 0.9 + hsh(wx, i, 7) * 1.5, 0, 7); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(70,128,186,0.45)';
  for (let i = 0; i < 2; i++) { const sx = px + 4 + hsh(wx, i, 8) * 22; ctx.beginPath(); ctx.moveTo(sx, py + 2); ctx.lineTo(sx + 5, py + 9); ctx.lineTo(sx + 1, py + 15); ctx.lineTo(sx + 7, py + 20); ctx.stroke(); }
  if (dmg < 0.99) { ctx.strokeStyle = 'rgba(40,100,160,' + (0.8 - dmg * 0.6) + ')'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(px + 2, py + 3); ctx.lineTo(px + 14, py + 11); ctx.lineTo(px + 30, py + 6); ctx.moveTo(px + 14, py + 11); ctx.lineTo(px + 20, py + 20); ctx.stroke(); }
  const gx = ((time * 0.05 + x * 32) % 150) - 40 + px - x * 32 % 1;
  const gl = ctx.createLinearGradient(gx, 0, gx + 26, 0); gl.addColorStop(0, 'rgba(255,255,255,0)'); gl.addColorStop(0.5, 'rgba(255,255,255,0.32)'); gl.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = gl; ctx.fillRect(px, py, T, H);
  ctx.fillStyle = 'rgba(30,80,140,0.35)'; ctx.fillRect(px, py + H - 4, T, 6);
  ctx.fillStyle = 'rgba(255,255,255,0.95)'; ctx.fillRect(px, py, T, 2.5);
  ctx.fillStyle = 'rgba(255,255,255,0.8)'; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.ellipse(px + 4 + i * 8 + hsh(x, i, 11) * 3, py + 1, 3.5 + hsh(x, i, 12) * 2, 2, 0, Math.PI, 0); ctx.fill(); }
  if (!L) { ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.fillRect(l, py + 3, 1.5, H - 8); }
  if (!Rr) { ctx.fillStyle = 'rgba(40,100,160,0.5)'; ctx.fillRect(r - 2, py + 3, 2, H - 8); }
  ctx.restore();
  ctx.fillStyle = 'rgba(214,240,252,0.9)';
  for (let i = 0; i < 4; i++) { if (hsh(x, i, 31) > (i === 0 && !L || i === 3 && !Rr ? 1 : 0.4)) continue; const ix = px + 3 + i * 8 + hsh(x, i, 32) * 3, il = 3 + hsh(x, i, 33) * 5; ctx.beginPath(); ctx.moveTo(ix - 1.8, py + H - 2); ctx.lineTo(ix + 1.8, py + H - 2); ctx.lineTo(ix, py + H - 2 + il); ctx.fill(); }
}
// ударить/сломать корку (вызывается при добыче)
function hitIceCrust(tx, ty) {
  const key = iceKey(tx, ty);
  const c = iceCrust[key];
  if (c === undefined || c.dead) return false;
  c.p -= 0.5;
  addParticle(tx * TILE + 16, ty * TILE + 6, '#cfeeff', 8, 3);
  SFX.mine();
  if (c.p <= 0) {
    c.dead = performance.now();
    spawnDrop('ice', 1, tx * TILE + 16, ty * TILE + 10);
    addParticle(tx * TILE + 16, ty * TILE + 8, '#e8f7ff', 12, 4);
    SFX.break();
  }
  return true;
}
// корка держит игрока: если стоишь на воде с коркой — не тонешь
function crustUnderPlayer() {
  const tx = Math.floor((player.x + player.w / 2) / TILE);
  const ty = Math.floor((player.y + player.h + 2) / TILE);
  const c = iceCrust[iceKey(tx, ty)];
  if (!c || c.dead) return false;
  if (c.p <= 0) return false;
  // v10: шаговый треск при движении по корке
  if (Math.abs(player.vx) > 0.6 && Math.random() < 0.14) iceStep(tx, ty);
  return true;
}

function drawMineFrames(camX, camY, time) {
  for (const m of mines) {
    for (const [mx, label] of [[m.x1, '⛏ ВХОД'], [m.x2, 'ВЫХОД ⛏']]) {
      const top = Math.min(heightmap[mx], heightmap[mx + 1]);
      const cx = (mx + 1) * TILE - camX, gy = top * TILE - camY;
      if (cx < -260 || cx > VW + 260 || gy < -400 || gy > VH + 300) continue;
      const H = TILE * 6.4, apexY = gy - H, spread = TILE * 2.6;
      // ноги копра
      ctx.lineCap = 'butt';
      const leg = (x0, y0, x1, y1, w) => { ctx.strokeStyle = '#2a170a'; ctx.lineWidth = w + 2; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.strokeStyle = '#7a4a22'; ctx.lineWidth = w; ctx.stroke(); ctx.strokeStyle = 'rgba(255,220,160,0.25)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x0 - w * 0.3, y0); ctx.lineTo(x1 - w * 0.3, y1); ctx.stroke(); };
      leg(cx - spread, gy + 4, cx - 7, apexY + 8, 7); leg(cx + spread, gy + 4, cx + 7, apexY + 8, 7);
      for (let k = 1; k <= 3; k++) { const t = k / 4, y = gy + (apexY - gy) * t, hw = spread * (1 - t) + 7 * t; leg(cx - hw, y, cx + hw, y, 4); if (k < 3) { const t2 = (k + 1) / 4, y2 = gy + (apexY - gy) * t2, hw2 = spread * (1 - t2) + 7 * t2; leg(cx - hw, y, cx + hw2, y2, 3); } }
      // площадка-крыша
      ctx.fillStyle = '#3a2414'; ctx.fillRect(cx - 26, apexY - 6, 52, 8); ctx.fillStyle = '#8a5a2e'; ctx.fillRect(cx - 25, apexY - 5, 50, 5);
      ctx.fillStyle = '#5a2a1a'; ctx.beginPath(); ctx.moveTo(cx - 30, apexY - 6); ctx.lineTo(cx, apexY - 26); ctx.lineTo(cx + 30, apexY - 6); ctx.fill(); ctx.fillStyle = '#7a3a24'; ctx.beginPath(); ctx.moveTo(cx - 30, apexY - 6); ctx.lineTo(cx, apexY - 26); ctx.lineTo(cx, apexY - 6); ctx.fill();
      // шкив
      const wr = 13, wy = apexY + 10, rot = time * 0.0012;
      ctx.strokeStyle = '#d8c8a0'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(cx + wr - 2, wy); ctx.lineTo(cx + wr - 2, gy + TILE * 2); ctx.stroke(); ctx.beginPath(); ctx.moveTo(cx - wr + 2, wy); ctx.lineTo(cx - wr + 2, gy - 6); ctx.stroke();
      ctx.fillStyle = '#2a2a30'; ctx.beginPath(); ctx.arc(cx, wy, wr + 2, 0, 7); ctx.fill(); ctx.strokeStyle = '#8a909a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, wy, wr - 1, 0, 7); ctx.stroke();
      ctx.lineWidth = 2; for (let i = 0; i < 6; i++) { const a = rot + i * Math.PI / 3; ctx.beginPath(); ctx.moveTo(cx, wy); ctx.lineTo(cx + Math.cos(a) * (wr - 1), wy + Math.sin(a) * (wr - 1)); ctx.stroke(); }
      ctx.fillStyle = '#c0c6d0'; ctx.beginPath(); ctx.arc(cx, wy, 3, 0, 7); ctx.fill();
      // бадья на тросе
      const by = gy - 4 + Math.sin(time * 0.0012) * 4;
      ctx.fillStyle = '#4a4e58'; ctx.beginPath(); ctx.moveTo(cx - wr - 4, by - 10); ctx.lineTo(cx - wr + 8, by - 10); ctx.lineTo(cx - wr + 6, by); ctx.lineTo(cx - wr - 2, by); ctx.fill(); ctx.fillStyle = '#8a909a'; ctx.fillRect(cx - wr - 4, by - 10, 12, 2);
      // вывеска
      const sy = apexY + 34, sw = 92;
      ctx.strokeStyle = '#3a3a40'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(cx - sw / 2 + 10, sy - 10); ctx.lineTo(cx - sw / 2 + 14, sy); ctx.moveTo(cx + sw / 2 - 10, sy - 10); ctx.lineTo(cx + sw / 2 - 14, sy); ctx.stroke();
      const bg = ctx.createLinearGradient(0, sy, 0, sy + 32); bg.addColorStop(0, '#b07a42'); bg.addColorStop(1, '#6b4423');
      ctx.fillStyle = '#2a170a'; ctx.fillRect(cx - sw / 2 - 2, sy - 2, sw + 4, 36); ctx.fillStyle = bg; ctx.fillRect(cx - sw / 2, sy, sw, 32);
      ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.fillRect(cx - sw / 2, sy + 15, sw, 1); ctx.fillStyle = 'rgba(255,255,255,0.15)'; ctx.fillRect(cx - sw / 2, sy, sw, 2);
      ctx.fillStyle = '#2a170a'; for (const nx of [-sw / 2 + 4, sw / 2 - 6]) { ctx.fillRect(cx + nx, sy + 4, 2, 2); ctx.fillRect(cx + nx, sy + 26, 2, 2); }
      ctx.textAlign = 'center'; ctx.font = 'bold 12px "Courier New", monospace'; ctx.fillStyle = '#1a0e04'; ctx.fillText(label, cx + 1, sy + 14); ctx.fillStyle = '#ffe9a0'; ctx.fillText(label, cx, sy + 13);
      ctx.font = 'bold 9px "Courier New", monospace'; ctx.fillStyle = '#f6dcb0'; ctx.fillText('«' + m.name + '»', cx, sy + 27); ctx.textAlign = 'left';
      // фонари на копре
      for (const s of [-1, 1]) { const lx = cx + s * spread * 0.62, ly = gy - H * 0.36; ctx.fillStyle = '#26262e'; ctx.fillRect(lx - 4, ly - 2, 8, 3); const lg2 = ctx.createRadialGradient(lx, ly + 6, 0, lx, ly + 6, 6); lg2.addColorStop(0, '#fffbe0'); lg2.addColorStop(1, '#f0a030'); ctx.fillStyle = lg2; ctx.fillRect(lx - 3.5, ly + 1, 7, 9); ctx.fillStyle = '#26262e'; ctx.fillRect(lx - 4, ly + 10, 8, 2);
        frameLights.push([lx, ly + 6, 70, '#ffc060', 0.45]); }
    }
  }
}

// ============ МИР ============
const world = [];
const biomes = [];
const chests = [];
const heightmap = [];

function initWorld() {
  for (const k in iceCrust) delete iceCrust[k]; // v9: новый мир — новая корка льда
  storyMap = null;
  if (gen2()) genBiomes2(); else for (let x = 0; x < WORLD_W; x++) biomes[x] = Math.floor(x / 170) % 3;
  const rawHeight = [];
  const h2 = gen2() ? heights2() : null;
  for (let x = 0; x < WORLD_W; x++) {
    const biome = biomes[x];
    let h = WORLD_H * 0.35;
    h += Math.sin(x * 0.01) * 8;
    h += Math.sin(x * 0.025) * 4;
    h += Math.sin(x * 0.005) * 12;
    if (biome === 0) h += Math.sin(x * 0.05) * 2;
    else if (biome === 1) h += Math.sin(x * 0.03) * 3;
    else h += Math.sin(x * 0.04) * 3;
    rawHeight[x] = h2 ? h2[x] : Math.floor(h);
  }
  for (let pass = 0; pass < 3; pass++) {
    for (let x = 1; x < WORLD_W - 1; x++) {
      heightmap[x] = Math.floor((rawHeight[x-1] + rawHeight[x] * 2 + rawHeight[x+1]) / 4);
    }
    for (let x = 1; x < WORLD_W - 1; x++) rawHeight[x] = heightmap[x];
  }
  for (let x = 0; x < WORLD_W; x++) heightmap[x] = rawHeight[x];
  
  for (let x = 0; x < WORLD_W; x++) {
    world[x] = [];
    const biome = biomes[x];
    const surface = heightmap[x];
    for (let y = 0; y < WORLD_H; y++) {
      if (y === WORLD_H - 1) world[x][y] = 18;
      else if (y < surface) world[x][y] = 0;
      else if (y === surface) {
        if (biome === 0) world[x][y] = 2;
        else if (biome === 1) world[x][y] = 14;
        else world[x][y] = 15;
      }
      else if (y < surface + 5) world[x][y] = 1;
      else world[x][y] = 3;
    }
  }
  
  for (let i = 0, blobs = gen2() ? 1500 : 4200; i < blobs; i++) {
    let cx = Math.floor(Math.random() * WORLD_W);
    let cy = Math.floor(WORLD_H * 0.45 + Math.random() * WORLD_H * 0.5);
    let r = 2 + Math.floor(Math.random() * 5);
    for (let dx = -r; dx <= r; dx++) {
      for (let dy = -r; dy <= r; dy++) {
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d <= r * (0.7 + Math.random() * 0.3)) {
          const x = cx + dx, y = cy + dy;
          if (x > 0 && x < WORLD_W - 1 && y > 5 && y < WORLD_H - 1) {
            if (world[x][y] !== 18) world[x][y] = 0;
          }
        }
      }
    }
  }
  if (gen2()) carveCaves2();
  for (let i = 0; i < 150; i++) {
    const cx = Math.floor(Math.random() * WORLD_W);
    const cy = Math.floor(WORLD_H * 0.5 + Math.random() * WORLD_H * 0.4);
    const r = 3 + Math.floor(Math.random() * 4);
    for (let dx = -r; dx <= r; dx++) {
      for (let dy = -r; dy <= r; dy++) {
        if (dx * dx + dy * dy <= r * r) {
          const x = cx + dx, y = cy + dy;
          if (x > 0 && x < WORLD_W - 1 && y > 5 && y < WORLD_H - 1) world[x][y] = 19;
        }
      }
    }
  }
  for (let i = 0; i < 58; i++) {
    const cx = Math.floor(Math.random() * WORLD_W);
    const cy = Math.floor(WORLD_H * 0.85 + Math.random() * WORLD_H * 0.1);
    const r = 2 + Math.floor(Math.random() * 3);
    for (let dx = -r; dx <= r; dx++) {
      for (let dy = -r; dy <= r; dy++) {
        if (dx * dx + dy * dy <= r * r) {
          const x = cx + dx, y = cy + dy;
          if (x > 0 && x < WORLD_W - 1 && y > 5 && y < WORLD_H - 1) world[x][y] = 20;
        }
      }
    }
  }
  // ===== ОЗЁРА ===== котловины с водой под плоским зеркалом
  const lakeRanges = [];
  for (let i = 0; i < 40; i++) {
    const cx = Math.floor(Math.random() * (WORLD_W - 70)) + 35;
    const halfW = 5 + Math.floor(Math.random() * 8);
    if (lakeRanges.some(([a, b]) => cx - halfW < b + 6 && cx + halfW > a - 6)) continue;   // не накладываем озёра друг на друга
    lakeRanges.push([cx - halfW, cx + halfW]);
    let waterTop = 0;
    for (let x = cx - halfW; x <= cx + halfW; x++) if (x >= 0 && x < WORLD_W) waterTop = Math.max(waterTop, heightmap[x]);
    for (let dx = -halfW; dx <= halfW; dx++) {
      const col = cx + dx;
      if (col < 1 || col >= WORLD_W - 1) continue;
      const depth = 1 + Math.round(Math.cos(dx / halfW * Math.PI / 2) * 3);   // 1..4 блока воды по центру
      const bottom = Math.min(waterTop + depth, WORLD_H - 3);
      const surf = heightmap[col];
      for (let y = surf; y <= bottom; y++) {
        if (y >= waterTop) world[col][y] = 19;   // вода (жидкость, проходимый блок)
        else world[col][y] = 0;                  // воздух над зеркалом
      }
    }
  }

  function placeOre(type, count, minY, maxY, size) {
    for (let i = 0; i < count; i++) {
      const cx = Math.floor(Math.random() * WORLD_W);
      const cy = Math.floor(minY + Math.random() * (maxY - minY));
      for (let j = 0; j < size; j++) {
        const x = cx + Math.floor(Math.random() * 3) - 1;
        const y = cy + Math.floor(Math.random() * 3) - 1;
        if (x > 0 && x < WORLD_W - 1 && y > 0 && y < WORLD_H - 1 && world[x][y] === 3) world[x][y] = type;
      }
    }
  }
  placeOre(6, 4200, Math.floor(WORLD_H * 0.4), WORLD_H - 5, 5);
  placeOre(7, 3400, Math.floor(WORLD_H * 0.4), WORLD_H - 10, 4);
  placeOre(8, 2700, Math.floor(WORLD_H * 0.5), WORLD_H - 5, 4);
  placeOre(9, 1750, Math.floor(WORLD_H * 0.6), WORLD_H - 5, 3);
  placeOre(10, 1400, Math.floor(WORLD_H * 0.7), WORLD_H - 5, 3);
  placeOre(11, 560, Math.floor(WORLD_H * 0.8), WORLD_H - 5, 2);
  placeOre(30, 720, Math.floor(WORLD_H * 0.9), WORLD_H - 5, 3);
  placeOre(37, 340, Math.floor(WORLD_H * 0.7), WORLD_H - 5, 3);
  placeOre(56, 2600, Math.floor(WORLD_H * 0.42), WORLD_H - 8, 4);   // олово
  placeOre(57, 1150, Math.floor(WORLD_H * 0.66), WORLD_H - 5, 3);   // платина
  placeOre(58, 700, Math.floor(WORLD_H * 0.76), WORLD_H - 5, 3);    // аметист
  placeOre(59, 380, Math.floor(WORLD_H * 0.86), WORLD_H - 5, 2);    // титан
  placeOre(46, 240, Math.floor(WORLD_H * 0.3), WORLD_H - 5, 5);     // мрамор
  
  for (let x = 5; x < WORLD_W - 5; x++) {
    const surface = heightmap[x];
    const noTree = world[x - 1][surface - 1] !== 4 && world[x - 2][surface - 1] !== 4 && world[x - 3][surface - 1] !== 4;
    if (biomes[x] === 0 && Math.random() < 0.08 && world[x][surface] === 2 && noTree) {
      // лиственное дерево с круглой кроной
      const h = 5 + Math.floor(Math.random() * 5), top = surface - h, R = 2.4 + Math.random() * 0.9, cy = top - 1;
      for (let i = 1; i <= h; i++) if (surface - i > 0) world[x][surface - i] = 4;
      for (let dx = -4; dx <= 4; dx++) for (let dy = -4; dy <= 3; dy++) {
        const tx = x + dx, ty = cy + dy;
        if (tx >= 0 && tx < WORLD_W && ty > 0 && world[tx][ty] === 0 && (dx * dx) / (R * R) + (dy * dy) / (R * R * 0.7) < 1) world[tx][ty] = 5;
      }
    }
    if (biomes[x] === 2 && Math.random() < 0.06 && world[x][surface] === 15 && noTree) {
      // заснеженная ель
      const h = 7 + Math.floor(Math.random() * 4);
      for (let i = 1; i <= h; i++) if (surface - i > 0) world[x][surface - i] = 4;
      for (let r = 0; r <= h - 2; r++) { const ty = surface - h - 1 + r, half = Math.min(3, Math.floor((r + 1) * 0.5)) - (r % 3 === 0 && r > 2 ? 1 : 0);
        for (let dx = -half; dx <= half; dx++) { const tx = x + dx; if (tx > 0 && tx < WORLD_W && ty > 0 && world[tx][ty] === 0) world[tx][ty] = 5; } }
    }
    if (biomes[x] === 1 && Math.random() < 0.025 && world[x][surface] === 14) {
      const h = 2 + Math.floor(Math.random() * 3);
      for (let i = 1; i <= h; i++) if (surface - i > 0) world[x][surface - i] = 17;
    }
    if (biomes[x] === 0 && world[x][surface] === 2 && Math.random() < 0.12) {
      if (surface - 1 > 0 && world[x][surface - 1] === 0) world[x][surface - 1] = Math.random() < 0.3 ? 24 : 26;
    }
    if (Math.random() < 0.004) {
      const y = Math.floor(WORLD_H * 0.5 + Math.random() * WORLD_H * 0.4);
      if (world[x][y] === 0 && y + 1 < WORLD_H && BLOCKS[world[x][y + 1]]?.solid) world[x][y] = 25;
    }
  }
  
  for (let i = 0; i < 210; i++) {
    const cx = Math.floor(Math.random() * WORLD_W);
    const cy = Math.floor(WORLD_H * 0.4 + Math.random() * WORLD_H * 0.4);
    if (world[cx][cy] === 0 && cy + 1 < WORLD_H && BLOCKS[world[cx][cy + 1]]?.solid) {
      world[cx][cy] = 21;
      const items = [];
      const loot = [['coin', 5 + Math.floor(Math.random() * 20)], ['torch', 3 + Math.floor(Math.random() * 5)], ['arrow', 5 + Math.floor(Math.random() * 15)]];
      if (Math.random() < 0.3) loot.push(['iron', 2 + Math.floor(Math.random() * 5)]);
      if (Math.random() < 0.2) loot.push(['gold', 1 + Math.floor(Math.random() * 3)]);
      if (Math.random() < 0.1) loot.push(['diamond', 1]);
      if (Math.random() < 0.15) loot.push(['heart', 1]);
      if (Math.random() < 0.1) loot.push(['egg', 1]);
      if (Math.random() < 0.1) loot.push(['magicDust', 3]);
      for (const [id, n] of loot) items.push({ id, count: n });
      chests.push({ x: cx, y: cy, items });
    }
  }
  genJungleCaves();
  for (let i = 0; i < 52; i++) {
    const cx = Math.floor(50 + Math.random() * (WORLD_W - 100));
    const cy = Math.floor(WORLD_H * 0.5 + Math.random() * WORLD_H * 0.3);
    buildDungeon(cx, cy);
  }
  genMines();
  genRuins();
  genStructures();
  genAgarthans();
  genAnimals();
  genClay();
  if (gen2()) genStory2();
}

// ============================================================
//  v8: СТРОЕНИЯ НА КАРТЕ (реже, но интереснее) — дома, руины, святилища
// ============================================================
const structures = [];
function structClear(x0, y0, x1, y1) {
  for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) {
    if (x < 1 || x >= WORLD_W - 1 || y < 1 || y >= WORLD_H - 1) continue;
    const b = world[x][y];
    if (b === 4 || b === 5 || b === 17 || b === 24 || b === 25 || b === 26 || b === 32 || b === 36) world[x][y] = 0;
  }
}
function structFloor(x0, x1, sy) { for (let x = x0; x <= x1; x++) { const s = heightmap[x]; for (let y = sy; y < s; y++) if (y > 0) world[x][y] = 1; for (let y = sy - 4; y < s; y++) if (y > 0 && world[x][y] === 0 && y >= s) world[x][y] = 1; } }

function buildHouse(x0, sy, w, h, wallB, roofB, winB, doorSide) {
  // фундамент
  for (let x = x0 - 1; x <= x0 + w; x++) for (let y = sy; y < sy + 2; y++) if (x > 0 && x < WORLD_W - 1 && y > 0 && y < WORLD_H - 1) world[x][y] = 46;
  structClear(x0 - 1, sy - h - 4, x0 + w + 1, sy - 1);
  // стены и пол
  for (let x = x0; x <= x0 + w; x++) {
    for (let y = sy - h; y <= sy - 1; y++) {
      const edge = x === x0 || x === x0 + w;
      const top = y === sy - h;
      if (edge || top) world[x][y] = edge && !top ? wallB : wallB;
      else world[x][y] = 0;
    }
    world[x][sy] = 45;                       // пол — дубовые доски
  }
  // дверь
  const dx = doorSide === 'L' ? x0 : x0 + w;
  world[dx][sy - 1] = 60; world[dx][sy - 2] = 61;
  // окна
  for (const wx of [x0 + Math.floor(w / 3), x0 + Math.floor(w * 2 / 3)]) if (wx !== dx) { world[wx][sy - 3] = winB; }
  // крыша
  for (let i = 0; i <= w + 2; i++) {
    const x = x0 - 1 + i;
    const k = Math.abs(i - (w + 2) / 2) / ((w + 2) / 2);
    for (let j = 0; j < Math.ceil((1 - k) * 3) + 1; j++) if (x > 0 && x < WORLD_W - 1 && sy - h - 1 - j > 0) world[x][sy - h - 1 - j] = roofB;
  }
  // внутренняя обстановка: стол, лавки, факел, сундук
  const tx0 = x0 + 2;
  if (world[tx0][sy - 1] === 0) world[tx0][sy - 1] = 13;               // верстак
  if (world[x0 + w - 2][sy - 1] === 0) world[x0 + w - 2][sy - 1] = 21;  // сундук
  chests.push({ x: x0 + w - 2, y: sy - 1, items: houseLoot() });
  if (world[x0 + Math.floor(w / 2)][sy - 1] === 0) world[x0 + Math.floor(w / 2)][sy - 1] = 54; // прилавок
  world[x0 + 1][sy - h + 1] = 27;                                       // факел на стене
  world[x0 + w - 1][sy - h + 1] = 51;                                   // лампа
}
function houseLoot() {
  const l = [{ id: 'coin', count: 8 + Math.floor(Math.random() * 30) }, { id: 'torch', count: 2 + Math.floor(Math.random() * 4) }, { id: 'bread', count: 1 + Math.floor(Math.random() * 3) }];
  const pool = ['iron', 'tin', 'copper', 'ladder', 'oakplank', 'rope', 'arrow', 'windowp', 'hpPot', 'marble'];
  for (let i = 0; i < 3; i++) { const id = pool[Math.floor(Math.random() * pool.length)]; l.push({ id, count: 1 + Math.floor(Math.random() * 4) }); }
  if (Math.random() < 0.55) l.push({ id: 'door', count: 1 + Math.floor(Math.random() * 2) });
  if (Math.random() < 0.22) l.push({ id: 'backpack', count: 1 });
  if (Math.random() < 0.25) l.push({ id: 'amethyst', count: 1 });
  if (Math.random() < 0.18) l.push({ id: 'platinum', count: 1 });
  if (Math.random() < 0.12) l.push({ id: 'heart', count: 1 });
  return l;
}
function buildWatchtower(x0, sy, h) {
  for (let y = sy - h; y <= sy - 1; y++) { world[x0 - 2][y] = 38; world[x0 + 2][y] = 38; if (y === sy - Math.floor(h / 2)) { world[x0 - 2][y] = 45; world[x0 + 2][y] = 45; } }
  for (let x = x0 - 2; x <= x0 + 2; x++) { world[x][sy - h] = 45; if (x !== x0) world[x][sy - h - 1] = 49; }
  world[x0][sy - 1] = 39; world[x0][sy - 2] = 39;
  world[x0 - 1][sy - h + 2] = 27; world[x0 + 1][sy - h + 2] = 27;
  if (Math.random() < 0.6) { world[x0][sy - h - 1] = 21; chests.push({ x: x0, y: sy - h - 1, items: houseLoot() }); }
}
function buildSacristy(x0, sy) {
  structClear(x0 - 5, sy - 7, x0 + 5, sy - 1);
  for (let x = -4; x <= 4; x++) for (let y = sy - 6; y <= sy - 1; y++) {
    const edge = Math.abs(x) === 4 || y === sy - 6;
    world[x0 + x][y] = edge ? 46 : 0;
  }
  for (let x = -1; x <= 1; x++) world[x0 + x][sy - 1] = 46;
  world[x0][sy - 1] = 48;               // кристальный алтарь
  world[x0 - 3][sy - 5] = 51; world[x0 + 3][sy - 5] = 51;
  world[x0 - 2][sy - 1] = 21; world[x0 + 2][sy - 1] = 21;
  chests.push({ x: x0 - 2, y: sy - 1, items: [{ id: 'amethyst', count: 2 + Math.floor(Math.random() * 2) }, { id: 'magicDust', count: 4 }, { id: 'coin', count: 40 }] });
  chests.push({ x: x0 + 2, y: sy - 1, items: [{ id: 'platinum', count: 2 }, { id: 'crystal', count: 3 }, { id: 'hpPot', count: 2 }, { id: 'star', count: 1 }] });
}
function genStructures() {
  const lastX = [-999];
  const spacing = () => { const d = 190 + Math.random() * 260; const nx = lastX[0] + d; lastX[0] = nx; return Math.floor(nx); };
  lastX[0] = 80;
  let placed = 0, tries = 0;
  while (placed < 13 && tries < 500) {
    tries++;
    const x0 = spacing();
    if (x0 > WORLD_W - 60) break;
    if (mines.some(m => Math.abs(x0 - m.x1) < 26 || Math.abs(x0 - m.x2) < 26)) continue;
    let ok = true;
    const sy = heightmap[x0];
    for (let dx = -12; dx <= 20; dx++) {
      const xx = x0 + dx; if (xx < 2 || xx >= WORLD_W - 2) continue;
      if (Math.abs(heightmap[xx] - sy) > 2) { ok = false; break; }
      const b = world[xx][heightmap[xx]];
      if (b === 19 || b === 20 || b === 17) { ok = false; break; }
    }
    if (!ok) continue;
    const w = 9 + Math.floor(Math.random() * 5), h = 5 + Math.floor(Math.random() * 3);
    structFloor(x0 - 2, x0 + w + 2, sy);
    const wallChoices = [12, 23, 45]; const wallB = wallChoices[Math.floor(Math.random() * wallChoices.length)];
    const roofB = Math.random() < 0.7 ? 49 : 23;
    buildHouse(x0, sy, w, h, wallB, roofB, Math.random() < 0.3 ? 50 : 22, Math.random() < 0.5 ? 'L' : 'R');
    if (Math.random() < 0.45) buildWatchtower(x0 + w + 6, heightmap[Math.min(WORLD_W - 3, x0 + w + 6)], 7 + Math.floor(Math.random() * 3));
    if (placed === 0) { // первый дом рядом со спавном — с торговцем
      structures.push({ type: 'village', x: x0 + Math.floor(w / 2), y: sy });
      npcs.push(new NPC((x0 + Math.floor(w / 2)) * TILE, (sy - 2) * TILE, 'merchant'));
    }
    // v9: в каждом доме живёт семья жителей (ищем свободные клетки, а не фикс. смещения)
    const famN = 1 + Math.floor(Math.random() * 2);
    const free = [];
    for (let fx = x0 + 1; fx <= x0 + w - 1; fx++) {
      if (world[fx] && world[fx][sy - 1] === 0 && world[fx][sy - 2] === 0 &&
          !npcs.some(n => Math.abs(n.x / TILE - fx) < 1.2)) free.push(fx);
    }
    for (let f = 0; f < famN && f < free.length; f++) {
      const hx = free[Math.floor(f * free.length / Math.max(1, famN))];
      npcs.push(new NPC(hx * TILE, (sy - 2) * TILE, 'villager'));
    }
    placed++;
  }
  // святилища
  for (let i = 0; i < 4; i++) {
    const x0 = Math.floor(120 + Math.random() * (WORLD_W - 240));
    const sy = heightmap[x0];
    if (sy < WORLD_H * 0.2 || sy > WORLD_H * 0.6) continue;
    if (world[x0][sy] === 19 || world[x0][sy] === 20) continue;
    structClear(x0 - 8, sy - 10, x0 + 8, sy - 1);
    for (let dx = -6; dx <= 6; dx++) for (let dy = sy - 2; dy < heightmap[x0 + dx] + 3; dy++) if (dy > 0 && dy < WORLD_H - 1) world[x0 + dx][dy] = 46;
    buildSacristy(x0, sy);
  }
}

// ============================================================
//  v8: ЖИВОТНЫЕ — мирные, красивые и полезные
// ============================================================
const animals = [];
function genClay() {
  for (let i = 0; i < 240; i++) {
    const cx = Math.floor(10 + Math.random() * (WORLD_W - 20));
    const sy = heightmap[cx];
    let nearWater = false;
    for (let dx = -9; dx <= 9; dx++) { const x = cx + dx; if (x < 1 || x >= WORLD_W - 1) continue; for (let dy = 0; dy < 5; dy++) if (world[x][sy + dy] === 19) { nearWater = true; break; } if (nearWater) break; }
    if (!nearWater) { // подземные линзы глины
      const cy2 = Math.floor(WORLD_H * 0.35 + Math.random() * WORLD_H * 0.45);
      const r = 1 + Math.floor(Math.random() * 3);
      for (let dx = -r; dx <= r; dx++) for (let dy = -r; dy <= r; dy++) {
        const x = cx + dx, y = cy2 + dy;
        if (x > 1 && x < WORLD_W - 2 && y > 1 && y < WORLD_H - 2 && Math.hypot(dx, dy) <= r && (world[x][y] === 3 || world[x][y] === 1)) world[x][y] = 52;
      }
      continue;
    }
    for (let dx = -4; dx <= 4; dx++) {
      const x = cx + dx; if (x < 1 || x >= WORLD_W - 1) continue;
      const s = heightmap[x];
      for (let dy = 0; dy < 3; dy++) if (world[x][s + dy] === 14 || world[x][s + dy] === 1) world[x][s + dy] = 52;
    }
  }
}

function genAnimals() {
  const TYPES = ['bunny', 'deer', 'boar', 'hen', 'fox', 'bunny', 'deer', 'hen'];
  for (let i = 0; i < 46; i++) {
    const x = Math.floor(60 + Math.random() * (WORLD_W - 120));
    const sy = heightmap[x];
    const top = world[x][sy];
    if (top === 19 || top === 20) continue;
    const type = TYPES[Math.floor(Math.random() * TYPES.length)];
    animals.push(new Animal(x * TILE, (sy - 1.5) * TILE, TYPES[Math.floor(Math.random() * TYPES.length)]));
  }
}

function buildDungeon(cx, cy) {
  const w = 8 + Math.floor(Math.random() * 6);
  const h = 5 + Math.floor(Math.random() * 3);
  for (let x = cx; x < cx + w; x++) {
    for (let y = cy; y < cy + h; y++) {
      if (x >= 0 && x < WORLD_W && y >= 0 && y < WORLD_H) {
        if (x === cx || x === cx + w - 1 || y === cy || y === cy + h - 1) world[x][y] = 23;
        else world[x][y] = 0;
      }
    }
  }
  if (cx + 2 < WORLD_W && cy + h - 2 >= 0 && cy + h - 2 < WORLD_H) {
    world[cx + 2][cy + h - 2] = 21;
    const items = [];
    const loot = [['coin', 20 + Math.floor(Math.random() * 50)]];
    if (Math.random() < 0.5) loot.push(['iron', 5]);
    if (Math.random() < 0.3) loot.push(['gold', 3]);
    if (Math.random() < 0.2) loot.push(['diamond', 2]);
    if (Math.random() < 0.3) loot.push(['hpPot', 2]);
    if (Math.random() < 0.2) loot.push(['heart', 1]);
    if (Math.random() < 0.15) loot.push(['golemCore', 1]);
    for (const [id, n] of loot) items.push({ id, count: n });
    chests.push({ x: cx + 2, y: cy + h - 2, items });
  }
  if (cx + 1 < WORLD_W && cy + 1 < WORLD_H) world[cx + 1][cy + 1] = 27;
  if (cx + w - 2 >= 0 && cy + 1 < WORLD_H) world[cx + w - 2][cy + 1] = 27;
}

// ===== ШАХТЫ v7: копёр над стволом, лестницы, крепь, рельсы, вагонетки, фонари =====
const mines = [];
const MINE_NAMES = ['Изумрудная', 'Тихая', 'Змеиная', 'Гномья', 'Каменная', 'Старая', 'Медная', 'Дальняя', 'Светлая', 'Глухая', 'Богатырская', 'Сонная', 'Ржавая', 'Золотая', 'Шепчущая', 'Северная', 'Кривая', 'Совиная', 'Угольная', 'Пропащая', 'Глубокая', 'Весёлая'];
const MINE_ORE_W = [[6, 0.2], [7, 0.15], [8, 0.13], [9, 0.06], [10, 0.06], [37, 0.04]];
function mineSet(x, y, b, keepChest = true) {
  if (x < 1 || x >= WORLD_W - 1 || y < 1 || y >= WORLD_H - 1) return;
  if (world[x][y] === 18 || (keepChest && world[x][y] === 21)) return;
  world[x][y] = b;
}
function mineOre(x, y) {
  if (world[x]?.[y] !== 3 && world[x]?.[y] !== 1) return;
  let r = Math.random(); for (const [b, w] of MINE_ORE_W) { if (r < w) { world[x][y] = b; return; } r -= w; }
}
function carveMineShaft(x, depth) {
  const top = Math.min(heightmap[x], heightmap[x + 1]);
  // ствол: две колонки лестниц от 2 блоков над землёй до самого дна штрека
  for (let y = Math.max(2, top - 2); y < depth; y++) for (let xx = x; xx <= x + 1; xx++) { mineSet(xx, y, 39, false); if (y >= top) mz[xx * WORLD_H + y] = 1; }
  // обшивка ствола досками и бревенчатые венцы каждые 6 блоков
  for (let y = top + 1; y < depth - 4; y++) for (const xx of [x - 1, x + 2]) { const cur = world[xx][y]; if (cur === 21 || cur === 18) continue; world[xx][y] = (y - top) % 6 === 0 ? 38 : 12; }
  // расчищаем деревья и траву над устьем
  for (let xx = x - 2; xx <= x + 3; xx++) for (let y = Math.max(1, top - 14); y < top; y++) { const b = world[xx][y]; if (b === 4 || b === 5 || b === 24 || b === 26 || b === 17) world[xx][y] = (xx === x || xx === x + 1) && y >= top - 2 ? 39 : 0; }
  // земля по краям устья не даёт упасть мимо лестницы
  for (const xx of [x - 1, x + 2]) { if (!BLOCKS[world[xx][top]]?.solid) world[xx][top] = 1; }
}
function carveMineDrift(lo, hi, depth, seed) {
  const x0 = lo - 1, x1 = hi + 2;
  for (let x = x0; x <= x1; x++) {
    const inner = x >= lo && x <= hi + 1;
    for (let y = depth - 4; y <= depth; y++) {
      if (y === depth) { if (!BLOCKS[world[x][y]]?.solid) mineSet(x, y, 3); continue; }          // пол
      if (y === depth - 4) { if (!BLOCKS[world[x][y]]?.solid) mineSet(x, y, 3); continue; }      // потолок
      if (!inner) { mineSet(x, y, 12); continue; }                                                // торцевые стенки из досок
      const shaftCol = x === lo || x === lo + 1 || x === hi || x === hi + 1;
      if (shaftCol) { world[x][y] = 39; mz[x * WORLD_H + y] = 1; continue; }
      mineSet(x, y, 0); mz[x * WORLD_H + y] = 1;
    }
    if (inner) for (let y = depth - 6; y <= depth - 4; y++) mz[x * WORLD_H + y] = mz[x * WORLD_H + y] || 0;
  }
  // руда в стенах штрека
  for (let x = lo; x <= hi + 1; x++) { if (Math.random() < 0.14) mineOre(x, depth - 4); if (Math.random() < 0.1) mineOre(x, depth); if (Math.random() < 0.08) mineOre(x, depth - 5); }
  // крепь: столб + балка с подкосами каждые 7 блоков
  const supports = [];
  for (let x = lo + 5; x <= hi - 4; x += 7) {
    supports.push(x);
    world[x][depth - 1] = 40; world[x][depth - 2] = 40;
    for (let dx = -1; dx <= 1; dx++) if (world[x + dx][depth - 3] === 0) world[x + dx][depth - 3] = 41;
  }
  // рудные ниши в потолке
  for (let x = lo + 9; x <= hi - 6; x += 16) {
    const ry = depth - 6;
    for (let dx = -2; dx <= 2; dx++) for (let dy = -1; dy <= 1; dy++) { mineSet(x + dx, ry + dy, 0); mz[(x + dx) * WORLD_H + ry + dy] = 1; }
    mineSet(x - 2, depth - 4, 0); mineSet(x - 1, depth - 4, 0); mineSet(x, depth - 4, 0); mineSet(x + 1, depth - 4, 0); mineSet(x + 2, depth - 4, 0);
    for (let dx = -3; dx <= 3; dx++) for (let dy = -2; dy <= 2; dy++) { if (Math.abs(dx) === 3 || Math.abs(dy) === 2) { if (Math.random() < 0.65) mineOre(x + dx, ry + dy); } }
    if (world[x][ry - 1] === 0) world[x][ry - 1] = 44;
  }
  // фонари под потолком между стойками
  for (const x of supports) { const lx = x + 3; if (lx < hi && world[lx][depth - 3] === 0 && BLOCKS[world[lx][depth - 4]]?.solid) world[lx][depth - 3] = 44; }
  // рельсы по всему полу
  for (let x = lo + 2; x <= hi - 1; x++) if (world[x][depth - 1] === 0) world[x][depth - 1] = 42;
  // вагонетки с рудой
  const carts = 1 + (Math.random() < 0.6 ? 1 : 0);
  for (let i = 0; i < carts; i++) { const x = lo + 4 + Math.floor(Math.random() * (hi - lo - 8)); if (world[x][depth - 1] === 42) world[x][depth - 1] = 43; }
  // сундук с припасами посередине
  const mid = Math.floor((lo + hi) / 2) + (supports.includes(Math.floor((lo + hi) / 2)) ? 1 : 0);
  world[mid][depth - 1] = 21;
  const items = [
    { id: 'coin', count: 30 + Math.floor(Math.random() * 50) },
    { id: 'torch', count: 4 + Math.floor(Math.random() * 4) },
    { id: 'iron', count: 3 + Math.floor(Math.random() * 4) },
    { id: 'ladder', count: 6 + Math.floor(Math.random() * 6) },
  ];
  if (Math.random() < 0.5) items.push({ id: 'gold', count: 1 + Math.floor(Math.random() * 3) });
  if (Math.random() < 0.35) items.push({ id: 'ruby', count: 1 + Math.floor(Math.random() * 2) });
  if (Math.random() < 0.4) items.push({ id: 'lantern', count: 1 + Math.floor(Math.random() * 2) });
  if (Math.random() < 0.3) items.push({ id: 'heart', count: 1 });
  if (Math.random() < 0.3) items.push({ id: 'star', count: 1 });
  chests.push({ x: mid, y: depth - 1, items });
}

function genMines() {
  let placed = 0, tries = 0;
  while (placed < 34 && tries < 1600) {
    tries++;
    const dir = Math.random() < 0.5 ? 1 : -1;
    let ex1 = Math.floor(70 + Math.random() * (WORLD_W - 140));
    let ex2 = ex1 + dir * (44 + Math.floor(Math.random() * 30));
    if (ex2 < 40 || ex2 > WORLD_W - 40) continue;
    if (mines.some(m => Math.abs(m.x1 - ex1) < 110 || Math.abs(m.x2 - ex1) < 110 || Math.abs(m.x1 - ex2) < 110 || Math.abs(m.x2 - ex2) < 110)) continue;
    const lo = Math.min(ex1, ex2), hi = Math.max(ex1, ex2);
    // устья не в озере и не на крутом склоне
    const bad = x => world[x][heightmap[x]] === 19 || world[x][heightmap[x] + 1] === 19 || Math.abs(heightmap[x] - heightmap[x + 1]) > 1 || Math.abs(heightmap[x - 1] - heightmap[x + 2]) > 2;
    if (bad(lo) || bad(hi)) continue;
    const depth = Math.floor(WORLD_H * (0.6 + Math.random() * 0.16));
    const top = Math.min(heightmap[lo], heightmap[hi]);
    if (depth <= top + 50) continue;
    carveMineShaft(lo, depth);
    carveMineShaft(hi, depth);
    carveMineDrift(lo, hi, depth, placed);
    mines.push({ x1: lo, x2: hi, depth, name: MINE_NAMES[placed % MINE_NAMES.length] });
    placed++;
  }
  // финальный проход: стволы непрерывны, даже если чужой штрек их пересёк
  for (const m of mines) for (const sx of [m.x1, m.x2]) {
    const top = Math.min(heightmap[sx], heightmap[sx + 1]);
    for (let y = Math.max(2, top - 2); y < m.depth; y++) for (let xx = sx; xx <= sx + 1; xx++) if (world[xx][y] !== 21) world[xx][y] = 39;
  }
}

// ===== РУИНЫ БАШЕН =====
const ruins = [];
function genRuins() {
  let placed = 0, tries = 0;
  while (placed < 22 && tries < 700) {
    tries++;
    const x = Math.floor(60 + Math.random() * (WORLD_W - 120));
    if (mines.some(m => Math.abs(x - m.x1) < 22 || Math.abs(x - m.x2) < 22)) continue;
    if (ruins.some(rx => Math.abs(rx - x) < 70)) continue;
    const sy = heightmap[x];
    const hgt = 6 + Math.floor(Math.random() * 4);
    for (let dy = 1; dy <= hgt; dy++) {
      const y = sy - dy; if (y <= 2) continue;
      world[x - 2][y] = 23; world[x + 2][y] = 23;                    // боковые стены
      for (let dx = -1; dx <= 1; dx++) {
        if (dy > 3 && Math.random() < 0.38) continue;              // щербатый верх
        if (world[x + dx][y] === 0) world[x + dx][y] = 23;         // задняя стена
      }
    }
    for (let dx = -2; dx <= 2; dx++) {                              // обломки крыши
      if (Math.random() < 0.55) { const y = sy - hgt - 1; if (y > 2) world[x + dx][y] = 23; }
    }
    for (let dy = 1; dy <= 2; dy++) { const y = sy - dy; if (world[x][y] === 23) world[x][y] = 0; } // дверь
    const chestY = sy - 1;
    let chestX = x + 1;
    if (world[chestX][chestY] !== 0) chestX = x - 1;
    world[chestX][chestY] = 21;
    const items = [
      { id: 'coin', count: 25 + Math.floor(Math.random() * 45) },
      { id: 'torch', count: 2 + Math.floor(Math.random() * 4) },
    ];
    if (Math.random() < 0.5) items.push({ id: 'iron', count: 2 + Math.floor(Math.random() * 4) });
    if (Math.random() < 0.3) items.push({ id: 'gold', count: 1 + Math.floor(Math.random() * 3) });
    if (Math.random() < 0.2) items.push({ id: 'hpPot', count: 1 });
    if (Math.random() < 0.18) items.push({ id: 'ruby', count: 1 + Math.floor(Math.random() * 2) });
    chests.push({ x: chestX, y: chestY, items });
    ruins.push(x);
    placed++;
  }
}

// ============ ИГРОК ============
const player = {
  x: WORLD_W / 2 * TILE,
  y: 0,
  w: TILE * 0.75,
  h: TILE * 1.85,
  vx: 0, vy: 0,
  onGround: false,
  hp: 100, maxHp: 100,
  mana: 50, maxMana: 50,
  food: 100, maxFood: 100,
  xp: 0, level: 1, xpToNext: 100,
  inv: new Array(40).fill(null),
  pack: new Array(12).fill(null),
  equipment: { head: null, body: null, legs: null, back: null },
  hotbar: 0,
  facing: 1,
  mineTarget: null,
  mineProgress: 0,
  attackCooldown: 0,
  hurtCooldown: 0,
  defense: 0,
  buffs: { speed: 0, strength: 0, night: 0, jump: 0, doublejump: 0 },
  achievements: new Set(),
  hook: null,
  walkFrame: 0,
  walkTimer: 0,
  jumpsLeft: 1,
  comboCount: 0,
  comboTimer: 0,
  inWater: false,
  wasGround: false,
  pose: 'idle',
  customize: { skin: 0, hair: 0, shirt: 0, pants: 0, style: 0 },
  name: 'Кай',
};

function findSpawnColumn() {
  for (let tries = 0; tries < 400; tries++) {
    const x = Math.floor(WORLD_W * (0.1 + Math.random() * 0.8));
    const sy = heightmap[x];
    if (!world[x]) continue;
    const top = world[x][sy];
    if (top === 19 || top === 20) continue; // вода/лава
    let waterBelow = false;                  // котловина озера под колонкой?
    for (let dy = 0; dy <= 8; dy++) { const b = world[x][sy + dy]; if (b === 19 || b === 20) { waterBelow = true; break; } }
    if (waterBelow) continue;
    let ok = true;
    for (let dy = 1; dy <= 4; dy++) {
      const b = world[x][sy - dy];
      if (b !== 0 && BLOCKS[b]?.solid) { ok = false; break; }
    }
    if (!ok) continue;
    if (mines.some(m => Math.abs(m.x1 - x) < 5 || Math.abs(m.x2 - x) < 5)) continue; // не на рамке рудника
    if (ruins.some(rx => Math.abs(rx - x) < 4)) continue;
    return x;
  }
  return Math.floor(WORLD_W / 2);
}
let sceneOrigin,sceneHero;
const sceneItems=options.editor||[];
const sceneImages=new Map(),sceneSolids=[];
for(const item of sceneItems){
  if(item.kind==='hero')sceneHero=item;
  if(item.url&&!sceneImages.has(item.url)){
    const image=new Image();image.src=item.url;sceneImages.set(item.url,image);
  }
}
function applyEditorMap(){
  if(!options.editor||network.session)return;
  const {sx,sy}=sceneOrigin;
  // Each pair of columns is represented by one surface and one rock object.
  for(let x=sx-48;x<=sx+49;x++){
    if(!world[x])continue;
    const top=heightmap[x];
    for(let y=top;y<top+2;y++)world[x][y]=0;
    COLTOP[x]=0;
  }
  for(const item of sceneItems){
    item.cx=sx+.5+item.x/.55;
    item.cy=sy+.5-item.y/.55;
    if(item.solid&&item.kind==='prop'&&Math.abs(item.z)<=item.scale[2]/2){
      sceneSolids.push({x:item.cx,y:item.cy,w:item.width/1.1,h:item.height/1.1});
    }
    if(item.kind!=='tile'&&item.kind!=='rock')continue;
    const width=Math.min(WORLD_W,Math.max(1,Math.round(item.width/.55)));
    const height=Math.min(WORLD_H,Math.max(1,Math.round(item.height/.55)));
    const left=Math.round(item.cx-width/2),top=Math.round(item.cy-height/2);
    item.cells=[];
    for(let x=Math.max(0,left);x<Math.min(WORLD_W,left+width);x++){
      for(let y=Math.max(0,top);y<Math.min(WORLD_H,top+height);y++){
        const block=item.kind==='tile'&&y===top?2:1;
        world[x][y]=block;item.cells.push([x,y,block]);
      }
      COLTOP[x]=0;
    }
  }
  if(sceneHero){
    player.x=sceneHero.cx*TILE-player.w/2;
    player.y=sceneHero.cy*TILE-player.h/2;
    camInit=false;
  }
}
function drawEditorMap(camX,camY){
  if(!options.editor||network.session)return;
  for(const item of sceneItems){
    if(item.kind==='hero')continue;
    const size=item.span*TILE/.55,x=item.cx*TILE-camX-size/2,y=item.cy*TILE-camY-size/2;
    if(x>VW||y>VH||x+size<0||y+size<0)continue;
    if(item.cells&&!item.cells.every(([u,v,b])=>world[u][v]===b))continue;
    const image=sceneImages.get(item.url);
    if(image?.naturalWidth)ctx.drawImage(image,x,y,size,size);
  }
}
function spawnPlayer() {
  let sx
  seededWorld(WORLD_SEED^0x59ef31,()=>{sx=findSpawnColumn()})
  if(network.session&&!network.host){
    for(const offset of [2,-2,3,-3,1,-1]){
      const x=sx+offset,y=heightmap[x]
      if(Math.abs(y-heightmap[sx])>2||!BLOCKS[world[x][y]]?.solid)continue
      if([1,2,3,4].some(d=>BLOCKS[world[x][y-d]]?.solid))continue
      sx=x;break
    }
  }
  const sy = heightmap[sx];
  sceneOrigin={sx,sy};
  player.x = sx * TILE;player.vx=player.vy=0;camInit=false;
  player.y = (sy - 4) * TILE;
  {
    for (let dy = -4; dy < 0; dy++) {
      const x = sx, y = sy + dy;
      if (x >= 0 && x < WORLD_W && y >= 0 && y < WORLD_H) {
        const b = world[x][y];
        if (BLOCKS[b]?.solid && !BLOCKS[b].playerPassable&&!network.session) world[x][y] = 0;
      }
    }
  }
}

function giveStarter() {
  if(network.session){
    addToInventory('wsword',1);addToInventory('wpick',1)
    addToInventory('torch',4);addToInventory('bread',2)
  }
}

// ===== v7: HD-ТЕКСТУРЫ ТАЙЛОВ, СВЕТ, ФОН =====
// блоки, которые рисуются готовой текстурой
const TEXB = new Set([1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 21, 22, 23, 30, 31, 37, 38, 45, 46, 47, 48, 49, 50, 51, 52, 56, 57, 58, 59]);
// спрайты с прозрачным фоном — за ними нужна задняя стена и без скругления углов
const SPRITEB = new Set([13, 17, 21, 22, 50]);
const tileCache = {};
function rng(seed) { let s = seed >>> 0 || 1; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }
function hexRgb(hex) { let h = hex.slice(1); if (h.length === 3) h = h.split('').map(c => c + c).join(''); const n = parseInt(h.slice(0, 6), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
function snap(v) { return Math.round(v * SCALE) / SCALE; }

function mkTile(b, v, mode) {
  const T = TILE, cv = document.createElement('canvas'); cv.width = cv.height = T;
  const g = cv.getContext('2d'); const r = rng(b * 977 + v * 131 + (mode === 'top' ? 17 : mode ? 7 : 0) + 3);
  const img = g.createImageData(T, T), D = img.data;
  const put = (x, y, c, a = 255) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= T || y >= T) return; const i = (y * T + x) * 4; D[i] = c[0]; D[i + 1] = c[1]; D[i + 2] = c[2]; D[i + 3] = a; };
  const mul = (c, k) => [Math.max(0, Math.min(255, Math.round(c[0] * k))), Math.max(0, Math.min(255, Math.round(c[1] * k))), Math.max(0, Math.min(255, Math.round(c[2] * k)))];
  const mix = (a, b2, k) => [0, 1, 2].map(i => Math.round(a[i] + (b2[i] - a[i]) * k));
  const grid = (n) => { const a = []; for (let i = 0; i < n * n; i++) a.push(r()); const sm = t => t * t * (3 - 2 * t); const A = (i, j) => a[((j % n + n) % n) * n + ((i % n + n) % n)];
    return (x, y) => { const fx = x / T * n, fy = y / T * n, x0 = Math.floor(fx), y0 = Math.floor(fy), tx = sm(fx - x0), ty = sm(fy - y0); const t1 = A(x0, y0) + (A(x0 + 1, y0) - A(x0, y0)) * tx, t2 = A(x0, y0 + 1) + (A(x0 + 1, y0 + 1) - A(x0, y0 + 1)) * tx; return t1 + (t2 - t1) * ty; }; };
  const n4 = grid(4), n8 = grid(8), n16 = grid(16);
  const fbm = (x, y) => n4(x, y) * 0.5 + n8(x, y) * 0.32 + n16(x, y) * 0.18;
  const P = (cols) => cols.map(hexRgb);
  const fillNoise = (cols, k = 1.4, y0 = 0, y1 = T, jit = 0.16) => { for (let y = y0; y < y1; y++) for (let x = 0; x < T; x++) { const n = Math.min(0.999, Math.max(0, (fbm(x, y) - 0.5) * k + 0.5 + (r() - 0.5) * jit)); put(x, y, cols[Math.floor(n * cols.length)]); } };
  const cells = (cnt) => { const pts = []; for (let i = 0; i < cnt; i++) pts.push([r() * T, r() * T, r()]);
    return (x, y) => { let d1 = 1e9, d2 = 1e9, tone = 0; for (const q of pts) for (let ox = -T; ox <= T; ox += T) for (let oy = -T; oy <= T; oy += T) { const dx = x - q[0] - ox, dy = y - q[1] - oy, d = dx * dx + dy * dy; if (d < d1) { d2 = d1; d1 = d; tone = q[2]; } else if (d < d2) d2 = d; } return [Math.sqrt(d2) - Math.sqrt(d1), tone]; }; };
  const stone = (base, cnt = 7, crack = 0.52) => { const B = hexRgb(base), V = cells(cnt);
    for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) { const [e, tone] = V(x, y), n = fbm(x, y); let c = mul(B, 0.8 + tone * 0.28 + (n - 0.5) * 0.36 + (r() - 0.5) * 0.07);
      if (e < 1.2) c = mul(B, crack); else if (e < 2.2) c = mul(c, 1.13); put(x, y, c); } };
  const dirt = () => { fillNoise(P(['#4a2c14', '#5a3518', '#68401f', '#764a25', '#85552c', '#956236']), 1.7);
    for (let i = 0; i < 7; i++) { const px = (r() * 29) | 0, py = (r() * 29) | 0, s = 1 + ((r() * 2) | 0), st = r() < 0.5 ? [128, 116, 104] : [146, 122, 96]; for (let a = 0; a <= s; a++) for (let b2 = 0; b2 <= s; b2++) put(px + a, py + b2, mul(st, (a === 0 && b2 === 0) ? 1.25 : (a === s || b2 === s) ? 0.62 : 0.95)); }
    for (let i = 0; i < 3; i++) { let x = (r() * 30) | 0, y = (r() * 26) | 0; for (let k = 0; k < 5; k++) { put(x, y, [52, 30, 14]); x += r() < 0.5 ? 1 : -1; y++; } } };
  const cap = (cols, edge, depthBase) => { const C = P(cols), E = hexRgb(edge);
    for (let x = 0; x < T; x++) { const d = depthBase + Math.floor(n8(x, 2) * 5 + r() * 2) + (r() < 0.12 ? 3 : 0);
      for (let y = 0; y < d; y++) { const k = y / d; put(x, y, C[Math.min(C.length - 1, Math.floor(k * (C.length - 1) + r() * 1.3))]); }
      put(x, d, E); if (r() < 0.3) put(x, d + 1, mul(E, 0.75)); } };
  const ore = (oc, gemmy) => { stone('#7a7a80'); const O = hexRgb(oc); const nb = 3 + ((r() * 2) | 0);
    for (let i = 0; i < nb; i++) { const cx = 5 + r() * 22, cy = 5 + r() * 22, rad = 2.3 + r() * 2.1;
      for (let y = Math.floor(cy - rad - 2); y <= cy + rad + 2; y++) for (let x = Math.floor(cx - rad - 2); x <= cx + rad + 2; x++) { const dx = x - cx, dy = y - cy, d = Math.sqrt(dx * dx + dy * dy) + (r() - 0.5) * 0.9;
        if (d < rad) { const lt = (-dx - dy) / rad; put(x, y, mul(O, 0.78 + lt * 0.32 + (gemmy && ((x + y) & 3) === 0 ? 0.22 : 0))); } else if (d < rad + 1.1) put(x, y, mul(O, 0.32)); }
      put(cx - rad * 0.45, cy - rad * 0.45, [255, 255, 255]); put(cx - rad * 0.45 + 1, cy - rad * 0.45, mix(O, [255, 255, 255], 0.6)); } };

  if (b === 1) dirt();
  else if (b === 2) { if (mode === 'top') { fillNoise(P(['#3d8a30', '#4ea23a', '#5cb048', '#6cc252', '#82d462']), 1.6, 0, T, 0.3); for (let i = 0; i < 40; i++) { const x = (r() * T) | 0, y = (r() * T) | 0; put(x, y, [160, 236, 120]); put(x, y + 1, [70, 150, 50]); } }
    else { dirt(); if (!mode) cap(['#a6ec74', '#86d85a', '#68c248', '#55aa3c', '#448f31'], '#2e6a22', 5); } }
  else if (b === 3) stone('#7c7c82');
  else if (b === 6) ore('#26262c', false);
  else if (b === 7) ore('#e0823e', false);
  else if (b === 8) ore('#d8b090', false);
  else if (b === 9) ore('#dfe2f0', true);
  else if (b === 10) ore('#ffd84a', true);
  else if (b === 11) ore('#5ee6f5', true);
  else if (b === 37) ore('#ff2d55', true);
  else if (b === 4) { const C = P(['#3a2410', '#4a2e16', '#5a381c', '#6a4322', '#7a4f2a', '#8a5a30']);
    for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) { const w = Math.sin((x + Math.sin(y * 0.33 + v) * 1.8) * 0.95); const n = (w * 0.5 + 0.5) * 0.55 + fbm(x, y) * 0.45; const cyl = 0.72 + 0.34 * Math.sin(Math.PI * (x + 0.5) / T); put(x, y, mul(C[Math.min(5, Math.floor(n * 6))], cyl)); }
    for (let i = 0; i < 4; i++) { const x0 = (r() * T) | 0; for (let y = 0; y < T; y++) if (r() < 0.85) put((x0 + Math.round(Math.sin(y * 0.3 + i) * 1.2) + T) % T, y, [34, 20, 8]); }
    if (v === 2) { const cx = 10 + ((r() * 12) | 0), cy = 8 + ((r() * 14) | 0); for (let y = -4; y <= 4; y++) for (let x = -3; x <= 3; x++) { const d = x * x / 9 + y * y / 16; if (d <= 1) put(cx + x, cy + y, d < 0.3 ? [30, 16, 6] : d < 0.6 ? [70, 44, 20] : [104, 68, 36]); } } }
  else if (b === 38) { for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) put(x, y, [36, 20, 8]);
    for (const [cx, cy] of [[8, 8], [24, 8], [8, 24], [24, 24]]) { const R = 7.6; for (let y = -8; y <= 8; y++) for (let x = -8; x <= 8; x++) { const d = Math.sqrt(x * x + y * y); if (d > R) continue;
      let c; if (d > R - 1.6) c = mul([86, 54, 26], 0.8 + r() * 0.3); else { const ring = (d + n8(cx + x, cy + y) * 1.6) % 2.4; c = ring < 1.1 ? [214, 168, 108] : [184, 134, 80]; if (d < 1.2) c = [150, 100, 56]; c = mul(c, 1.08 - (x + y) * 0.012); }
      put(cx + x, cy + y, c); } } }
  else if (b === 12) { const C = P(['#c8935a', '#b8834a', '#a8743e', '#d6a468']);
    for (let row = 0; row < 4; row++) { const tone = 0.86 + r() * 0.22, off = r() * 40, seam = (row % 2 ? 9 : 22) + ((r() * 5) | 0);
      for (let y = row * 8; y < row * 8 + 8; y++) for (let x = 0; x < T; x++) { const gr = Math.sin((x + off) * 0.32 + Math.sin(y * 1.7 + row) * 1.3); let c = mul(C[gr > 0.65 ? 2 : gr > -0.1 ? 0 : 1], tone + (r() - 0.5) * 0.05); const yy = y % 8;
        if (yy === 0) c = mul(c, 1.2); if (yy === 6) c = mul(c, 0.82); if (yy === 7) c = mul(c, 0.5); if (x === seam) c = mul(c, 0.5); if (x === seam + 1) c = mul(c, 1.15); put(x, y, c); }
      for (const nx of [(seam + 3) % T, (seam + T - 3) % T]) { put(nx, row * 8 + 3, [60, 54, 50]); put(nx, row * 8 + 2, [170, 160, 150]); } } }
  else if (b === 14) { fillNoise(P(['#d2b86c', '#dcc47a', '#e6d088', '#eedb96', '#f6e8b0']), 1.3, 0, T, 0.25);
    for (const y0 of [7, 17, 27]) { const ph = r() * 6; for (let x = 0; x < T; x++) { const yy = y0 + Math.round(Math.sin(x * 0.38 + ph) * 1.6); put(x, yy, [196, 168, 98]); put(x, yy - 1, [250, 238, 190]); } }
    for (let i = 0; i < 5; i++) put((r() * T) | 0, (r() * T) | 0, r() < 0.5 ? [150, 120, 80] : [255, 250, 230]); }
  else if (b === 15) { if (mode === 'top') { fillNoise(P(['#d8e6f6', '#e8f0fa', '#f4f8ff', '#ffffff']), 1.2, 0, T, 0.2); for (let i = 0; i < 12; i++) put((r() * T) | 0, (r() * T) | 0, [200, 230, 255]); }
    else { dirt(); if (!mode) cap(['#ffffff', '#f6faff', '#e8f0fb', '#d6e4f5', '#c2d6ee'], '#9db6d6', 6); } }
  else if (b === 16) { const A = hexRgb('#c6eefa'), B2 = hexRgb('#7cc4e4');
    for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) { let c = mix(A, B2, Math.min(1, (x + y) / 70 + fbm(x, y) * 0.45)); if (((x - y + 96 + v * 9) % 23) < 2) c = mix(c, [255, 255, 255], 0.55); if (((x - y + 96 + v * 9) % 23) === 3) c = mix(c, [255, 255, 255], 0.25); put(x, y, c, 235); }
    for (let i = 0; i < 2; i++) { let x = (r() * 28) | 0, y = (r() * 28) | 0; for (let k = 0; k < 9; k++) { put(x, y, [240, 252, 255]); x += r() < 0.6 ? 1 : 0; y += r() < 0.6 ? 1 : -1; } }
    for (let x = 0; x < T; x++) put(x, 0, [236, 250, 255]); }
  else if (b === 18) { stone('#2c2c32', 6, 0.35); for (let i = 0; i < 30; i++) put((r() * T) | 0, (r() * T) | 0, [10, 10, 12]); }
  else if (b === 23) { const M = [150, 136, 118];
    for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) put(x, y, mul(M, 0.9 + r() * 0.15));
    for (let row = 0; row < 4; row++) { const off = row % 2 ? 8 : 0; for (let bx = -1; bx < 3; bx++) { const x0 = bx * 16 + off, tone = 0.82 + r() * 0.3, base = mix(hexRgb('#a8432e'), hexRgb('#c05a3a'), r());
      for (let y = row * 8; y < row * 8 + 7; y++) for (let x = x0; x < x0 + 15; x++) { if (x < 0 || x >= T) continue; let c = mul(base, tone + (fbm(x, y) - 0.5) * 0.3); if (y === row * 8) c = mul(c, 1.22); if (y === row * 8 + 6) c = mul(c, 0.72); if (x === x0) c = mul(c, 1.12); if (x === x0 + 14) c = mul(c, 0.75); put(x, y, c); } } } }
  else if (b === 30) { stone('#4e1c18', 6, 0.45);
    for (let i = 0; i < 4; i++) { let x = (r() * 30) | 0, y = (r() * 30) | 0; for (let k = 0; k < 8; k++) { put(x, y, [255, 200, 70]); put(x + 1, y, [255, 110, 20]); put(x, y + 1, [180, 40, 10]); x += r() < 0.6 ? 1 : 0; y += r() < 0.5 ? 1 : 0; } } }
  else if (b === 31) { fillNoise(P(['#0e0614', '#160a20', '#1e0e2c', '#28123a', '#341848']), 1.6);
    for (let i = 0; i < 3; i++) { const x0 = (r() * 26) | 0, y0 = (r() * 26) | 0, len = 4 + ((r() * 5) | 0); for (let k = 0; k < len; k++) { put(x0 + k, y0 + k, [110, 60, 170]); put(x0 + k + 1, y0 + k, [70, 36, 120]); } put(x0, y0, [220, 190, 255]); } }
  else if (b === 5) { const C = P(['#163e12', '#1d5016', '#26631b', '#2f7621', '#3a8a28', '#4aa032', '#60b842']);
    for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) put(x, y, mul(C[1], 0.85 + fbm(x, y) * 0.3));
    for (let i = 0; i < 70; i++) { const cx = r() * T, cy = r() * T, s = 1.4 + r() * 1.6, ci = 2 + ((r() * 5) | 0);
      for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) if (x * x + y * y * 1.6 <= s * s) put((cx + x + T) % T, (cy + y + T) % T, (x < 0 && y < 0) ? C[Math.min(6, ci + 1)] : C[ci]); }
    for (let i = 0; i < 10; i++) put((r() * T) | 0, (r() * T) | 0, C[0]); }
  else if (b === 22) { for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) { const edge = x < 2 || y < 2 || x > T - 3 || y > T - 3; const glare = ((x + y + 64 - 10) % 40) < 3 || ((x + y + 64 - 18) % 40) < 1; put(x, y, edge ? [220, 245, 255] : glare ? [255, 255, 255] : [170, 220, 240], edge ? 230 : glare ? 150 : 60); }
    for (let x = 2; x < T - 2; x++) put(x, T - 3, [120, 170, 200], 180); }
  else if (b === 33) { stone('#5a645a'); for (let i = 0; i < 9; i++) { const cx = r() * T, cy = r() * T, s = 2 + r() * 3; for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) if (x * x + y * y <= s * s) put(cx + x, cy + y, (x + y < 0) ? [110, 200, 96] : [60, 140, 60]); } }
  else if (b === 45) { const C = P(['#d8a468', '#c8935a', '#b8834a', '#e0b078']);
    for (let row = 0; row < 4; row++) { const tone = 0.9 + r() * 0.2, seam = (row % 2 ? 9 : 22) + ((r() * 5) | 0);
      for (let y = row * 8; y < row * 8 + 8; y++) for (let x = 0; x < T; x++) { const gr = Math.sin((x + seam) * 0.3 + Math.sin(y * 1.5 + row)); let c = mul(C[gr > 0.5 ? 3 : gr > -0.2 ? 0 : 1], tone + (r() - 0.5) * 0.06); const yy = y % 8;
        if (yy === 0) c = mul(c, 1.18); if (yy === 7) c = mul(c, 0.62); if (x === seam) c = mul(c, 0.55); put(x, y, c); }
      put((seam + 3) % T, row * 8 + 3, [70, 60, 50]); } }
  else if (b === 46) { fillNoise(P(['#c8c4d4', '#d4d0de', '#dedae8', '#e8e4f0', '#f2eef8']), 1.1, 0, T, 0.12);
    for (let i = 0; i < 3; i++) { let x = (r() * T) | 0, y = (r() * T) | 0; for (let k = 0; k < 14; k++) { put(x, y, [160, 156, 180]); if (r() < 0.5) x += 1; else y += r() < 0.5 ? 1 : -1; } } }
  else if (b === 47) { const A = hexRgb('#ffd84a'), B2 = hexRgb('#a87a10');
    for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) { const e = Math.min(x, y, T - 1 - x, T - 1 - y); let c = mul(A, 0.86 + Math.sin((x - y) * 0.4) * 0.1 + (r() - 0.5) * 0.06); if (e < 2) c = mul(B2, 0.9); else if (e < 3) c = mul(A, 1.2); if (e === 0) c = mul(B2, 0.6); put(x, y, c); }
    for (let x = 4; x < 28; x++) for (let y = 4; y < 28; y++) if ((x === 4 || x === 27) && (y === 4 || y === 27)) put(x, y, [255, 250, 200]); }
  else if (b === 48) { const A = hexRgb('#bffcff'), B2 = hexRgb('#38b8d8');
    for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) { let c = mix(A, B2, Math.min(1, (x + y) / 52 + fbm(x, y) * 0.5)); if (((x + y + v * 7) % 17) < 2) c = mix(c, [255, 255, 255], 0.7); put(x, y, c, 240); }
    for (let i = 0; i < 3; i++) { const cx = 6 + r() * 20, cy = 6 + r() * 20; for (let k = 0; k < 5; k++) { put(cx + k, cy - k, [255, 255, 255]); put(cx + k + 1, cy - k, [220, 250, 255]); } } }
  else if (b === 49) { const A = hexRgb('#c85a3e'), B2 = hexRgb('#7a2a1a');
    for (let row = 0; row < 4; row++) { const off = row % 2 ? 8 : 0;
      for (let bx = -1; bx < 3; bx++) { const x0 = bx * 16 + off; for (let y = row * 8; y < row * 8 + 8; y++) for (let x = x0; x < x0 + 16; x++) { if (x < 0 || x >= T) continue; const k = Math.hypot(x - (x0 + 8), (y - row * 8) * 1.2); let c = mul(A, 0.95 - k * 0.045 + (r() - 0.5) * 0.05); if (y === row * 8) c = mul(c, 1.25); if (y === row * 8 + 7) c = mul(B2, 1.1); put(x, y, c); } } } }
  else if (b === 50) { for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) { const edge = x < 2 || y < 2 || x > T - 3 || y > T - 3; const bar = x === 15 || x === 16 || y === 15 || y === 16; const glare = ((x + y + 64) % 40) < 4; put(x, y, edge || bar ? [200, 226, 240] : glare ? [255, 255, 255] : [150, 200, 226], edge || bar ? 225 : glare ? 120 : 55); } }
  else if (b === 51) { for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) { const e = Math.min(x, y, T - 1 - x, T - 1 - y); let c = mix(hexRgb('#fff6c0'), hexRgb('#ffb030'), Math.min(1, Math.abs(x - 16) / 20 + Math.abs(y - 16) / 20)); if (e < 2) c = mul([90, 86, 96], 1); else if (e < 3) c = mul([160, 156, 168], 1); put(x, y, c); } }
  else if (b === 52) { fillNoise(P(['#8a4e30', '#a05a38', '#b06840', '#c07a52', '#cf8a60']), 1.5, 0, T, 0.2); }
  else if (b === 56) ore('#c8d2da', false);
  else if (b === 57) ore('#eef2ff', true);
  else if (b === 58) ore('#b56dff', true);
  else if (b === 59) ore('#9fd8c8', true);
  else if (b === 17) { const C = P(['#1e4e14', '#2a6a1c', '#3a8a28', '#4ea236', '#64b848']);
    for (let y = 0; y < T; y++) for (let x = 7; x < 25; x++) { const k = (x - 7) / 18, cyl = Math.sin(Math.PI * k); let c = C[Math.min(4, Math.floor(cyl * 4.6))]; if ((x - 7) % 6 === 3) c = mix(c, [190, 240, 150], 0.35); if (x === 7 || x === 24) c = C[0]; put(x, y, c); }
    for (let y = 2; y < T; y += 6) { put(5, y, [255, 248, 210]); put(6, y, [220, 210, 170]); put(26, y + 3, [255, 248, 210]); put(25, y + 3, [220, 210, 170]); put(15, y + 2, [255, 248, 210]); } }
  else if (b === 13) {
    const W = hexRgb('#a8703a'), WD = hexRgb('#5a3518');
    for (const lx of [3, 25]) for (let y = 12; y < T; y++) for (let x = lx; x < lx + 4; x++) put(x, y, mul(W, x === lx ? 0.75 : 0.9 - (y - 12) * 0.008));
    for (let x = 4; x < 28; x++) for (let y = 22; y < 25; y++) put(x, y, mul(WD, y === 22 ? 1.4 : 1));
    for (let y = 7; y < 13; y++) for (let x = 0; x < T; x++) { let c = mul(hexRgb('#c8925a'), 0.9 + Math.sin(x * 0.5 + y) * 0.06); if (y === 7) c = hexRgb('#f0c888'); if (y === 12) c = WD; if (y === 9 && (x === 10 || x === 22)) c = WD; put(x, y, c); }
    for (let k = 0; k < 9; k++) { put(4 + k, 5 - Math.floor(k / 3), [120, 74, 34]); put(4 + k, 6 - Math.floor(k / 3), [90, 54, 24]); }
    for (let y = 1; y < 4; y++) for (let x = 10; x < 15; x++) put(x, y, y === 1 ? [190, 196, 206] : [96, 100, 110]);
    for (let k = 0; k < 10; k++) { for (let y = 6 - Math.floor(k / 2.5); y < 7; y++) put(19 + k, y, k % 2 ? [200, 206, 214] : [160, 166, 176]); }
    for (let y = 4; y < 7; y++) for (let x = 16; x < 19; x++) put(x, y, [110, 68, 30]);
  }
  else if (b === 21) {
    const Wd = hexRgb('#9a6634'), Wl = hexRgb('#c08a4c'), Wk = hexRgb('#5a3518'), M = [80, 84, 94], ML = [170, 178, 190];
    for (let y = 8; y < T; y++) for (let x = 2; x < 30; x++) { let c = mix(Wl, Wd, (y - 8) / 24); c = mul(c, 0.92 + Math.sin(x * 0.7 + y * 0.15) * 0.05); if ((x - 2) % 7 === 0) c = mul(c, 0.7); if (y === 16) c = Wk; if (y === 17) c = mul(Wl, 1.1); if (y === T - 1) c = Wk; put(x, y, c); }
    for (let x = 2; x < 30; x++) { const top = 8 - Math.round(Math.sin(Math.PI * (x - 2) / 27) * 3); for (let y = top; y < 9; y++) put(x, y, mul(Wl, 1.1)); put(x, top, [220, 170, 110]); }
    for (const bx of [6, 23]) for (let y = 5; y < T; y++) for (let x = bx; x < bx + 3; x++) put(x, y, x === bx ? ML : M);
    for (let y = 14; y < 21; y++) for (let x = 13; x < 19; x++) put(x, y, y === 14 ? [255, 240, 160] : y === 20 ? [140, 110, 20] : [222, 180, 50]);
    put(15, 17, [40, 24, 8]); put(16, 17, [40, 24, 8]); put(15, 18, [40, 24, 8]);
  }
  else { stone('#888'); }
  g.putImageData(img, 0, 0);
  return cv;
}

// скругление углов и обводка у краёв, смотрящих в пустоту (как в Terraria)
function maskTile(base, mask, b) {
  const T = TILE, c = document.createElement('canvas'); c.width = c.height = T; const g = c.getContext('2d'); g.drawImage(base, 0, 0);
  if (!mask) return c;
  const im = g.getImageData(0, 0, T, T), d = im.data, leaf = b === 5, R = leaf ? 9 : 5;
  const oT = mask & 1, oR = mask & 2, oB = mask & 4, oL = mask & 8;
  const out = (x, y) => {
    if (leaf) { const bump = (k, s) => 1.6 + Math.sin(k * 0.9 + s) * 1.3 + Math.sin(k * 2.1 + s * 3) * 0.6; if (oT && y < bump(x, 1)) return true; if (oB && T - 1 - y < bump(x, 2)) return true; if (oL && x < bump(y, 3)) return true; if (oR && T - 1 - x < bump(y, 4)) return true; }
    const cx = oL && oT && x < R && y < R ? [R, R] : oR && oT && x >= T - R && y < R ? [T - R, R] : oL && oB && x < R && y >= T - R ? [R, T - R] : oR && oB && x >= T - R && y >= T - R ? [T - R, T - R] : null;
    if (!cx) return false; const dx = x + 0.5 - cx[0], dy = y + 0.5 - cx[1]; return dx * dx + dy * dy > R * R;
  };
  const A = new Uint8Array(T * T);
  for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) A[y * T + x] = out(x, y) ? 0 : 1;
  for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) {
    const i = (y * T + x) * 4;
    if (!A[y * T + x]) { d[i + 3] = 0; continue; }
    const edge = (x > 0 && !A[y * T + x - 1]) || (x < T - 1 && !A[y * T + x + 1]) || (y > 0 && !A[(y - 1) * T + x]) || (y < T - 1 && !A[(y + 1) * T + x]) || (oT && y === 0) || (oB && y === T - 1) || (oL && x === 0) || (oR && x === T - 1);
    if (edge) { d[i] *= 0.45; d[i + 1] *= 0.45; d[i + 2] *= 0.5; }
    else if ((oT && y <= 2) || (oL && x <= 1)) { d[i] = Math.min(255, d[i] * 1.14 + 6); d[i + 1] = Math.min(255, d[i + 1] * 1.14 + 6); d[i + 2] = Math.min(255, d[i + 2] * 1.14 + 6); }
    else if ((oB && y >= T - 4) || (oR && x >= T - 3)) { d[i] *= 0.78; d[i + 1] *= 0.78; d[i + 2] *= 0.8; }
  }
  g.putImageData(im, 0, 0);
  return c;
}
function tileTex(b, x, y, mask = 0) {
  const buried = (b === 2 || b === 15) && world[x][y - 1] !== 0 && BLOCKS[world[x][y - 1]]?.solid;
  const v = ((x * 7 + y * 13 + (x * y) % 5) & 3), k = b + '_' + v + (buried ? 'b' : '') + '_' + mask;
  if (tileCache[k]) return tileCache[k];
  const bk = b + '_' + v + (buried ? 'b' : '');
  const base = tileCache[bk] || (tileCache[bk] = mkTile(b, v, buried));
  return tileCache[k] = (mask && !SPRITEB.has(b)) ? maskTile(base, mask, b) : base;
}
function isOpenFor(b, t) {
  if (t === undefined) return false;
  if (b === 5) return t !== 5 && !(BLOCKS[t]?.solid && !BLOCKS[t].transparent && !SPRITEB.has(t));
  return t === 0 || !BLOCKS[t]?.solid || BLOCKS[t].transparent || SPRITEB.has(t);
}
function lampFx(x, y, px, py, time) {
  const fl = Math.sin(time * 0.018 + x * 3) * 0.8 + Math.sin(time * 0.041 + y) * 0.5 + Math.sin(time * 0.0077 + x) * 0.4;
  const g = ctx.createRadialGradient(px + 16, py + 16, 1, px + 16, py + 16, 18);
  g.addColorStop(0, 'rgba(255,236,160,' + (0.55 + fl * 0.12) + ')'); g.addColorStop(1, 'rgba(255,140,30,0)');
  ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fillRect(px - 3, py - 3, 38, 38); ctx.globalCompositeOperation = 'source-over';
  frameLights.push([px + 16, py + 16, 104 + fl * 8, '#ff9a30', 0.5], [px + 16, py + 16, 46, '#ffe3a0', 0.35]);
  if (Math.random() < 0.02) particles.push({ x: px + 16 + camXr + (Math.random() - 0.5) * 10, y: py + 4 + camYr, vx: (Math.random() - 0.5) * 0.5, vy: -0.6 - Math.random() * 0.6, g: -0.01, life: 40, color: Math.random() < 0.5 ? '#ffcc40' : '#ff7a20', size: 1.6 });
}
function drawTexTile(b, x, y, px, py, time) {
  const col = world[x], L = world[x - 1], Rr = world[x + 1];
  const mask = SPRITEB.has(b) ? 0 : (isOpenFor(b, col[y - 1]) ? 1 : 0) | (isOpenFor(b, Rr?.[y]) ? 2 : 0) | (isOpenFor(b, col[y + 1]) ? 4 : 0) | (isOpenFor(b, L?.[y]) ? 8 : 0);
  const x0 = snap(px), y0 = snap(py), w = snap(px + TILE) - x0, h = snap(py + TILE) - y0;
  ctx.drawImage(tileTex(b, x, y, mask), x0, y0, w, h);
  if (b === 51) lampFx(x, y, px, py, time);
  if ((mask & 1) && (b === 2 || b === 15) && col[y - 1] === 0) {
    if (b === 2) {
      for (let i = 0; i < 7; i++) { const hx = px + 2 + i * 4.3 + hsh(x, y, i) * 2, hh = 2 + hsh(x, i, 5) * 5, sw = Math.sin(time * 0.0025 + x * 0.7 + i) * 1.3;
        ctx.fillStyle = i % 2 ? '#6cc252' : '#8ee06a'; ctx.fillRect(hx, py - hh + 1, 1.4, hh); ctx.fillRect(hx + sw * 0.6, py - hh, 1.2, 1.5); }
    } else { ctx.fillStyle = '#ffffff'; for (let i = 0; i < 4; i++) { const hx = px + 3 + i * 8 + hsh(x, y, i) * 3; ctx.beginPath(); ctx.ellipse(hx, py + 1, 4 + hsh(x, i, 2) * 2, 2.4, 0, Math.PI, 0); ctx.fill(); } }
  }
  if (b === 17 && col[y - 1] !== 17 && hsh(x, y, 4) < 0.5) { ctx.fillStyle = '#ff5fa2'; for (let i = 0; i < 5; i++) { const a = i * 1.2566; ctx.beginPath(); ctx.arc(px + 16 + Math.cos(a) * 2.6, py + 1 + Math.sin(a) * 2.2, 2, 0, 6.3); ctx.fill(); } ctx.fillStyle = '#ffe066'; ctx.fillRect(px + 15, py, 2, 2); }
}

// ----- задние стены -----
const wallCache = {};
function wallKind(x, y) {
  const i = x * WORLD_H + y;
  if (mz[i]) return 'm'; if (jz[i]) return 'j'; if (y > WORLD_H * 0.88) return 'h'; if (y < (heightmap[x] || 0) + 16) return 'd'; return 's';
}
function wallTex(kind, x, y) {
  const v = (x * 5 + y * 11 + ((x * y) & 7)) & 3, k = kind + v; if (wallCache[k]) return wallCache[k];
  const base = { d: 1, s: 3, j: 33, m: 12, h: 30 }[kind];
  const c = document.createElement('canvas'); c.width = c.height = TILE; const g = c.getContext('2d');
  g.drawImage(mkTile(base, v + 4, kind === 'd' ? false : 0), 0, 0);
  g.fillStyle = { d: 'rgba(18,10,4,0.6)', s: 'rgba(10,10,18,0.6)', j: 'rgba(4,22,12,0.58)', m: 'rgba(26,12,4,0.5)', h: 'rgba(36,6,4,0.58)' }[kind]; g.fillRect(0, 0, TILE, TILE);
  if (kind === 'm') { g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(0, 0, 3, TILE); }
  return wallCache[k] = c;
}

// ----- свет (мягкий, с билинейным сглаживанием) -----
let LM = null, LW = 0, LH = 0;
const LALPHA = Array.from({ length: 16 }, (_, i) => Math.round(Math.pow(1 - i / 15, 0.85) * 0.94 * 255));
const lightCv = document.createElement('canvas'), lightCx = lightCv.getContext('2d'); let lightImg = null;
function emitOf(b, x, y) {
  if (b === 27 || b === 44 || b === 51) return 14; if (b === 20) return 13; if (b === 34) return 12; if (b === 35) return 11;
  if (b === 32) return world[x][y + 1] !== 32 ? 9 : 0; if (b === 11) return 5; if (b === 30) return 6; if (b === 37) return 4; return 0;
}
function drawLighting(sx, ex, sy, ey, camX, camY) {
  const M = 9, gx0 = Math.max(0, sx - M), gx1 = Math.min(WORLD_W - 1, ex + M), gy0 = Math.max(0, sy - M), gy1 = Math.min(WORLD_H - 1, ey + M);
  LW = gx1 - gx0 + 1; LH = gy1 - gy0 + 1; if (!LM || LM.length < LW * LH) LM = new Uint8Array(LW * LH * 2); LM.fill(0, 0, LW * LH);
  const day = Math.max(0, 1 - getDarkness() / 0.6), sky = Math.round(5 + 10 * day) + (player.buffs.night > 0 ? 4 : 0);
  const I = (x, y) => (y - gy0) * LW + (x - gx0), solid = (b) => b !== 0 && BLOCKS[b].solid && !BLOCKS[b].transparent;
  for (let x = gx0; x <= gx1; x++) {
    let open = true; const col = world[x];
    for (let y = 0; y <= gy1; y++) {
      const b = col[y];
      if (open && solid(b)) open = false;
      if (y < gy0) continue;
      // ИСПРАВЛЕНО: факел под открытым небом раньше не светил (свет неба перекрывал его)
      const cave = y > (heightmap[x] || 0) + 8;
      const l = Math.max(open && !cave ? sky : 0, b ? emitOf(b, x, y) : 0);
      if (l > LM[I(x, y)]) LM[I(x, y)] = l;
    }
  }
  const pcx = Math.floor((player.x + player.w / 2) / TILE), pcy = Math.floor((player.y + player.h / 2) / TILE);
  const heldId = player.inv[player.hotbar]?.id, pl = heldId === 'torch' || heldId === 'lantern' ? 14 : ITEMS[heldId]?.glow ? 12 : 10;
  if (pcx >= gx0 && pcx <= gx1 && pcy >= gy0 && pcy <= gy1) LM[I(pcx, pcy)] = Math.max(LM[I(pcx, pcy)], pl);
  for (const e of enemies) if (!e.dead && (e.type === 'glowbat' || e.type === 'crystalslime' || e.type === 'ghost' || e.type === 'demon')) { const ex2 = Math.floor((e.x + e.w / 2) / TILE), ey2 = Math.floor((e.y + e.h / 2) / TILE); if (ex2 >= gx0 && ex2 <= gx1 && ey2 >= gy0 && ey2 <= gy1) LM[I(ex2, ey2)] = Math.max(LM[I(ex2, ey2)], 9); }
  for (const p of projectiles) if (p.type !== 'arrow') { const ex2 = Math.floor(p.x / TILE), ey2 = Math.floor(p.y / TILE); if (ex2 >= gx0 && ex2 <= gx1 && ey2 >= gy0 && ey2 <= gy1) LM[I(ex2, ey2)] = Math.max(LM[I(ex2, ey2)], 10); }
  if (fishing.active) { const ex2 = Math.floor(fishing.x / TILE), ey2 = Math.floor(fishing.y / TILE); if (ex2 >= gx0 && ex2 <= gx1 && ey2 >= gy0 && ey2 <= gy1) LM[I(ex2, ey2)] = Math.max(LM[I(ex2, ey2)], 6); }
  for (let it = 0; it < 2; it++) {
    for (let y = gy0; y <= gy1; y++) for (let x = gx0; x <= gx1; x++) { const i = I(x, y), c = world[x][y] ? 3 : 1; let m = LM[i]; if (x > gx0) m = Math.max(m, LM[i - 1] - c); if (y > gy0) m = Math.max(m, LM[i - LW] - c); if (m > LM[i]) LM[i] = m; }
    for (let y = gy1; y >= gy0; y--) for (let x = gx1; x >= gx0; x--) { const i = I(x, y), c = solid(world[x][y]) ? 3 : 1; let m = LM[i]; if (x < gx1) m = Math.max(m, LM[i + 1] - c); if (y < gy1) m = Math.max(m, LM[i + LW] - c); if (m > LM[i]) LM[i] = m; }
  }
  if (lightCv.width !== LW || lightCv.height !== LH || !lightImg) { lightCv.width = LW; lightCv.height = LH; lightImg = lightCx.createImageData(LW, LH); }
  const d = lightImg.data;
  for (let i = 0; i < LW * LH; i++) { const l = LM[i], j = i * 4; d[j] = 3; d[j + 1] = 4; d[j + 2] = 14; d[j + 3] = l >= 15 ? 0 : LALPHA[l]; }
  lightCx.putImageData(lightImg, 0, 0);
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(lightCv, 0, 0, LW, LH, gx0 * TILE - camX - 1, gy0 * TILE - camY - 1, LW * TILE + 2, LH * TILE + 2);
  ctx.imageSmoothingEnabled = true;
}
function lightAt(x, y) { if (!LM) return 15; return 15; }

// ----- спрайты свечения (кэш) -----
const glowCache = {};
function glowSprite(col) {
  if (glowCache[col]) return glowCache[col];
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, col + 'ff'); gr.addColorStop(0.25, col + '88'); gr.addColorStop(0.6, col + '22'); gr.addColorStop(1, col + '00');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return glowCache[col] = c;
}
function drawGlow(x, y, r, col, a) { ctx.globalAlpha = a; ctx.drawImage(glowSprite(col), x - r, y - r, r * 2, r * 2); ctx.globalAlpha = 1; }

// ===== НЕБО =====
const SKY_KEYS = [
  [0.00, [5, 7, 26], [14, 18, 48], [30, 34, 74]],
  [0.20, [7, 9, 32], [20, 22, 60], [46, 42, 88]],
  [0.25, [44, 48, 116], [170, 104, 132], [255, 158, 108]],
  [0.31, [66, 128, 210], [138, 188, 236], [255, 216, 172]],
  [0.40, [44, 124, 222], [110, 182, 246], [196, 230, 255]],
  [0.62, [44, 124, 222], [110, 182, 246], [196, 230, 255]],
  [0.70, [62, 112, 200], [150, 172, 226], [255, 204, 150]],
  [0.75, [56, 52, 124], [204, 98, 108], [255, 134, 64]],
  [0.80, [18, 16, 56], [56, 36, 86], [116, 56, 86]],
  [1.00, [5, 7, 26], [14, 18, 48], [30, 34, 74]],
];
function skyColors() {
  const t = gameTime; let i = 0; while (i < SKY_KEYS.length - 2 && t > SKY_KEYS[i + 1][0]) i++;
  const a = SKY_KEYS[i], b = SKY_KEYS[i + 1], k = Math.max(0, Math.min(1, (t - a[0]) / ((b[0] - a[0]) || 1)));
  const m = (u, w) => u.map((q, j) => q + (w[j] - q) * k);
  let res = [m(a[1], b[1]), m(a[2], b[2]), m(a[3], b[3])];
  if (weather === 'rain' || weather === 'storm') { const gy = weather === 'storm' ? 0.55 : 0.72; res = res.map(c => { const l = (c[0] + c[1] + c[2]) / 3; return c.map(q => (q * 0.35 + l * 0.65) * gy); }); }
  else if (weather === 'fog') res = res.map(c => c.map(q => q * 0.55 + 140 * 0.45));
  else if (weather === 'snow') res = res.map(c => { const l = (c[0] + c[1] + c[2]) / 3; return c.map(q => q * 0.6 + l * 0.4); });
  return res.map(c => c.map(q => q * 0.56 + (c[0]+c[1]+c[2])/3 * 0.22));
}
const rgbS = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
function nightF() { const t = gameTime; return t < 0.2 || t > 0.8 ? 1 : t < 0.28 ? 1 - (t - 0.2) / 0.08 : t > 0.72 ? (t - 0.72) / 0.08 : 0; }
function duskF() { const t = gameTime; const d = Math.min(Math.abs(t - 0.255), Math.abs(t - 0.755)); return Math.max(0, 1 - d / 0.06); }
const STARS = Array.from({ length: 320 }, (_, i) => ({ x: hsh(i, 1, 9), y: Math.pow(hsh(i, 2, 9), 1.5), s: hsh(i, 3, 9) < 0.06 ? 2.2 : hsh(i, 3, 9) < 0.3 ? 1.5 : 1, ph: hsh(i, 4, 9) * 6.28, c: hsh(i, 5, 9) }));
let MILKY = null, CLOUDS = null;
function mkSkyAssets() {
  MILKY = document.createElement('canvas'); MILKY.width = 900; MILKY.height = 300; const g = MILKY.getContext('2d'); const r = rng(77);
  for (let i = 0; i < 260; i++) { const t = r(), x = t * 900, y = 150 + Math.sin(t * 5) * 40 + (r() - 0.5) * 90, rad = 20 + r() * 50; const gr = g.createRadialGradient(x, y, 0, x, y, rad); const col = r() < 0.3 ? '190,160,255' : r() < 0.5 ? '255,200,230' : '170,200,255'; gr.addColorStop(0, `rgba(${col},0.07)`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.fillRect(x - rad, y - rad, rad * 2, rad * 2); }
  for (let i = 0; i < 900; i++) { const t = r(); g.fillStyle = `rgba(255,255,255,${0.2 + r() * 0.5})`; g.fillRect(t * 900, 150 + Math.sin(t * 5) * 40 + (r() - 0.5) * 70, 1, 1); }
  CLOUDS = [];
  for (let i = 0; i < 8; i++) {
    const rr = rng(500 + i * 13), w = Math.round(240 + rr() * 220), h = Math.round(100 + rr() * 50);
    const blobs = []; const n = 10 + ((rr() * 7) | 0);
    for (let j = 0; j < n; j++) { const bx = w * 0.14 + rr() * w * 0.72, br = (18 + rr() * 34) * (1.15 - Math.abs(bx / w - 0.5) * 1.3); blobs.push([bx, h * 0.62 - rr() * h * 0.25, br]); }
    const vers = [['#ffffff', '#c6d4e8'], ['#ffd8b8', '#a86a8a'], ['#5a6488', '#22283e'], ['#9aa0ac', '#4e535e']].map(([top, bot]) => {
      const c = document.createElement('canvas'); c.width = w; c.height = h; const gg = c.getContext('2d');
      gg.filter = 'blur(1.5px)';
      const grd = gg.createLinearGradient(0, h * 0.1, 0, h * 0.85); grd.addColorStop(0, top); grd.addColorStop(1, bot); gg.fillStyle = grd;
      for (const [bx, by, br] of blobs) { gg.beginPath(); gg.arc(bx, Math.min(by, h * 0.78 - br * 0.5), br, 0, 7); gg.fill(); }
      gg.beginPath(); gg.ellipse(w / 2, h * 0.74, w * 0.38, h * 0.1, 0, 0, 7); gg.fill();
      gg.filter = 'none'; gg.globalCompositeOperation = 'source-atop';
      for (const [bx, by, br] of blobs) { const yy = Math.min(by, h * 0.78 - br * 0.5); const hg = gg.createRadialGradient(bx - br * 0.3, yy - br * 0.45, 0, bx - br * 0.3, yy - br * 0.45, br * 1.1); hg.addColorStop(0, 'rgba(255,255,255,0.4)'); hg.addColorStop(1, 'rgba(255,255,255,0)'); gg.fillStyle = hg; gg.fillRect(bx - br * 2, yy - br * 2, br * 4, br * 4); }
      return c; });
    CLOUDS.push({ w, h, vers });
  }
}
// фоновые слои по биомам: [цвет, высота, частота, острота, деревья]
const BG_BIOMES = [
  { name: 'forest', layers: [[[92, 112, 156], 170, 0.0035, 0.75, null, true], [[70, 112, 120], 115, 0.006, 0.4, null], [[48, 98, 66], 72, 0.009, 0.2, 'round'], [[26, 64, 40], 40, 0.014, 0.1, 'pine']] },
  { name: 'desert', layers: [[[196, 132, 104], 140, 0.003, 0.0, 'mesa'], [[214, 164, 108], 90, 0.005, 0.0, null], [[196, 146, 88], 58, 0.008, 0.0, 'cactus'], [[160, 112, 66], 32, 0.012, 0.0, null]] },
  { name: 'snow', layers: [[[200, 214, 240], 200, 0.004, 1.0, null, true], [[150, 174, 212], 130, 0.006, 0.8, null, true], [[104, 134, 176], 80, 0.009, 0.3, 'spine'], [[60, 86, 124], 44, 0.014, 0.1, 'spine']] },
];
let bgCur = 0, bgPrev = 0, bgFade = 1;
function ridgeH(wx, L, sharp, seed) {
  let h = 0.5 + Math.sin(wx * L + seed) * 0.28 + Math.sin(wx * L * 2.13 + seed * 1.7) * 0.14 + Math.sin(wx * L * 4.7 + seed * 2.9) * 0.06;
  if (sharp > 0) { const rdg = 1 - Math.abs(Math.sin(wx * L * 1.31 + seed * 0.7)); h = h * (1 - sharp * 0.6) + rdg * sharp * 0.6; }
  return h;
}
function drawBgLayers(bi, camX, hy, dayF, hor, alpha) {
  const B = BG_BIOMES[bi]; ctx.globalAlpha = alpha;
  B.layers.forEach(([col, amp, freq, sharp, deco, snowcap], L) => {
    const par = 0.08 + L * 0.11, base = hy - 8 - (3 - L) * 34, haze = 0.62 - L * 0.17, f = 0.3 + 0.7 * dayF;
    const cc = col.map((q, j) => (q * (1 - haze) + hor[j] * haze) * f);
    const step = 6, pts = [];
    for (let x = -step; x <= VW + step; x += step) { const wx = x + camX * par; let h = ridgeH(wx, freq, sharp, L * 3.1 + bi * 7);
      if (deco === 'mesa') h = h > 0.62 ? 0.62 + (h - 0.62) * 0.15 : h * 0.8; pts.push([x, base - h * amp]); }
    ctx.fillStyle = rgbS(cc); ctx.beginPath(); ctx.moveTo(-step, VH + 10); for (const [x, y] of pts) ctx.lineTo(x, y); ctx.lineTo(VW + step, VH + 10); ctx.closePath(); ctx.fill();
    if (snowcap) { ctx.save(); ctx.clip(); const capY = base - amp * 0.62; const sg = ctx.createLinearGradient(0, capY - amp * 0.4, 0, capY + 10); sg.addColorStop(0, rgbS([250, 252, 255].map(q => q * f), 0.95)); sg.addColorStop(1, rgbS([230, 240, 255].map(q => q * f), 0));
      ctx.fillStyle = sg; ctx.fillRect(0, capY - amp, VW, amp + 12); ctx.restore(); }
    // подсветка гребня
    ctx.strokeStyle = rgbS(cc.map(q => Math.min(255, q * 1.18 + 8)), 0.6); ctx.lineWidth = 1.5; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
    if (deco) {
      const sp = deco === 'mesa' ? 0 : deco === 'cactus' ? 90 : L === 3 ? 22 : 34; if (!sp) return;
      const dc = cc.map(q => q * 0.78);
      const off = camX * par; const first = Math.floor(off / sp) - 1;
      ctx.fillStyle = rgbS(dc);
      for (let k = first; k < first + VW / sp + 3; k++) {
        if (hsh(k, L, 31) < (deco === 'cactus' ? 0.45 : 0.25)) continue;
        const x = k * sp - off + hsh(k, L, 32) * sp * 0.6, wx = x + off;
        let h = ridgeH(wx, freq, sharp, L * 3.1 + bi * 7); const y = base - h * amp + 3, s = 0.7 + hsh(k, L, 33) * 0.6;
        if (deco === 'pine' || deco === 'spine') { const th = (L === 3 ? 34 : 22) * s, tw = th * 0.42; ctx.fillRect(x - 1.5, y - 4, 3, 6);
          for (let t = 0; t < 3; t++) { const ty = y - th * (0.25 + t * 0.26), ww = tw * (1 - t * 0.22); ctx.beginPath(); ctx.moveTo(x - ww, ty + th * 0.18); ctx.lineTo(x, ty - th * 0.3); ctx.lineTo(x + ww, ty + th * 0.18); ctx.fill(); }
          if (deco === 'spine') { ctx.fillStyle = rgbS([235, 242, 255].map(q => q * f), 0.85); for (let t = 0; t < 3; t++) { const ty = y - th * (0.25 + t * 0.26), ww = tw * (1 - t * 0.22) * 0.55; ctx.beginPath(); ctx.moveTo(x - ww, ty - th * 0.02); ctx.lineTo(x, ty - th * 0.3); ctx.lineTo(x + ww, ty - th * 0.02); ctx.fill(); } ctx.fillStyle = rgbS(dc); } }
        else if (deco === 'round') { const r0 = 9 * s; ctx.fillRect(x - 1.5, y - r0, 3, r0 + 3); ctx.beginPath(); ctx.arc(x, y - r0 * 1.5, r0, 0, 7); ctx.arc(x - r0 * 0.7, y - r0 * 1.1, r0 * 0.7, 0, 7); ctx.arc(x + r0 * 0.7, y - r0 * 1.1, r0 * 0.7, 0, 7); ctx.fill(); }
        else if (deco === 'cactus') { const ch = 20 * s; ctx.fillRect(x - 2.5, y - ch, 5, ch); ctx.fillRect(x - 8, y - ch * 0.7, 3, ch * 0.4); ctx.fillRect(x - 8, y - ch * 0.35, 8, 3); ctx.fillRect(x + 5, y - ch * 0.85, 3, ch * 0.4); ctx.fillRect(x, y - ch * 0.5, 8, 3); }
      }
    }
  });
  ctx.globalAlpha = 1;
}
let skyCacheCv = null, skyCacheKey = '', skyCacheH = 0, skyHaze = null;
function drawSky(camX, camY) {
  if (!CLOUDS) mkSkyAssets();
  const [top, mid, hor] = skyColors(), now = performance.now(), nf = nightF(), dk = duskF(), dayF = Math.max(0, 1 - getDarkness() / 0.6);
  const cxm = Math.floor((player.x + player.w / 2) / TILE), hy = (heightmap[Math.max(0, Math.min(WORLD_W - 1, cxm))] || 100) * TILE - camY;
  const skyH = Math.max(VH * 0.6, hy);
  const key = (top[0] >> 2) + ',' + (top[1] >> 2) + ',' + (top[2] >> 2) + '|' + (mid[0] >> 2) + ',' + (mid[1] >> 2) + ',' + (mid[2] >> 2) + '|' + (hor[0] >> 2) + ',' + (hor[1] >> 2) + ',' + (hor[2] >> 2) + '|' + Math.round(skyH / 24);
  if (skyCacheKey !== key) {
    skyCacheKey = key;
    if (!skyCacheCv) { skyCacheCv = document.createElement('canvas'); skyCacheCv.width = VW; skyCacheCv.height = VH; }
    const sc2 = skyCacheCv.getContext('2d');
    const g = sc2.createLinearGradient(0, 0, 0, skyH); g.addColorStop(0, rgbS(top)); g.addColorStop(0.55, rgbS(mid)); g.addColorStop(1, rgbS(hor));
    sc2.setTransform(1, 0, 0, 1, 0, 0); sc2.clearRect(0, 0, VW, VH);
    sc2.fillStyle = g; sc2.fillRect(0, 0, VW, VH);
    skyCacheH = skyH;
  }
  ctx.drawImage(skyCacheCv, 0, 0);
  if (hy < -200) return; // глубоко под землёй — небо не видно
  // звёзды и Млечный путь
  if (nf > 0.02 && weather !== 'storm' && weather !== 'rain') {
    ctx.globalAlpha = nf * 0.85; ctx.drawImage(MILKY, -((camX * 0.01) % 300) - 150, VH * 0.02, VW + 300, VH * 0.5); ctx.globalAlpha = 1;
    for (let si = 0; si < STARS.length; si += 2) { const s = STARS[si]; const a = nf * (0.45 + 0.55 * Math.sin(now * 0.0016 * (0.5 + s.c) + s.ph)); if (a <= 0.03) continue;
      const x = ((s.x * (VW + 400) - camX * 0.02) % (VW + 400) + VW + 400) % (VW + 400) - 200, y = s.y * VH * 0.62;
      ctx.globalAlpha = a; ctx.fillStyle = s.c < 0.15 ? '#ffd8b0' : s.c > 0.85 ? '#b8d0ff' : '#ffffff'; ctx.fillRect(x, y, s.s, s.s); }
    ctx.globalAlpha = 1;
    // северное сияние в снегах
    if (biomes[cxm] === 2 && nf > 0.3) { ctx.globalCompositeOperation = 'lighter';
      for (let band = 0; band < 3; band++) { ctx.beginPath(); const yb = VH * (0.12 + band * 0.07);
        for (let x = 0; x <= VW; x += 12) { const y = yb + Math.sin(x * 0.006 + now * 0.0004 + band) * 26 + Math.sin(x * 0.017 + now * 0.0009) * 10; x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
        for (let x = VW; x >= 0; x -= 12) { const y = yb + 70 + Math.sin(x * 0.006 + now * 0.0004 + band) * 26 + Math.sin(x * 0.011 + band) * 18; ctx.lineTo(x, y); }
        const ag = ctx.createLinearGradient(0, yb - 30, 0, yb + 100); ag.addColorStop(0, 'rgba(120,255,180,0)'); ag.addColorStop(0.5, `rgba(${band === 1 ? '150,120,255' : '90,255,170'},${0.16 * nf})`); ag.addColorStop(1, 'rgba(120,255,180,0)'); ctx.fillStyle = ag; ctx.fill(); }
      ctx.globalCompositeOperation = 'source-over'; }
  }
  // солнце
  const horizonY = Math.min(VH * 0.85, hy + 40);
  // луна
  if (nf > 0) {
    const t2 = (gameTime + 0.5) % 1, k = (t2 - 0.22) / 0.56, mx = VW * (0.08 + 0.84 * k), my = horizonY - Math.sin(Math.PI * Math.max(0, Math.min(1, k))) * VH * 0.6;
    ctx.globalAlpha = nf; ctx.globalCompositeOperation = 'lighter'; drawGlow(mx, my, 160, '#9ab8ff', 0.35); ctx.globalCompositeOperation = 'source-over';
    const mg = ctx.createRadialGradient(mx - 8, my - 8, 2, mx, my, 24); mg.addColorStop(0, '#fffef4'); mg.addColorStop(1, '#c8c6b4'); ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(mx, my, 24, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(120,118,100,0.35)'; for (const [dx, dy, rr] of [[-8, -5, 5], [6, 4, 6], [-3, 10, 3.5], [9, -9, 3], [-11, 6, 2.5]]) { ctx.beginPath(); ctx.arc(mx + dx, my + dy, rr, 0, 7); ctx.fill(); }
    const ph = (dayCount % 8) / 8; if (ph > 0.05) { ctx.fillStyle = rgbS(mid, 0.88); ctx.beginPath(); ctx.arc(mx + (ph < 0.5 ? 1 : -1) * (48 - ph * 2 * 48 % 48), my - 2, 23, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
  }
  // облака (3 слоя)
  const over = weather === 'rain' || weather === 'storm' ? 1 : weather === 'fog' ? 0.6 : weather === 'snow' ? 0.7 : 0;
  const cnt = 9 + Math.round(over * 8);
  for (let layer = 0; layer < 2; layer++) {
    const par = layer ? 0.16 : 0.06, sc = layer ? 1 : 0.6, drift = now * (layer ? 0.009 : 0.004), span = VW + 700;
    for (let i = 0; i < cnt; i++) {
      if (hsh(i, layer, 61) < 0.35 - over * 0.35) continue;
      const cl = CLOUDS[(i + layer * 3) % CLOUDS.length], w = cl.w * sc * (0.8 + hsh(i, layer, 62) * 0.5), h = cl.h * sc * (0.8 + hsh(i, layer, 62) * 0.5);
      const x = (((i * 397 + hsh(i, layer, 63) * 300 - camX * par - drift) % span) + span) % span - 350;
      const y = VH * (layer ? 0.1 : 0.04) + hsh(i, layer, 64) * VH * 0.22 - camY * 0.02 * (layer + 1) + (hy - VH * 0.6) * 0.15;
      const dayA = Math.max(0, 1 - nf - dk), nightA = nf, duskA = dk;
      ctx.globalAlpha = (layer ? 0.95 : 0.75) * (1 - over * 0.2);
      if (over > 0.5) { ctx.drawImage(cl.vers[3], x, y, w, h); continue; }
      if (dayA > 0.01) { ctx.globalAlpha *= 1; ctx.globalAlpha = (layer ? 0.95 : 0.75) * dayA; ctx.drawImage(cl.vers[0], x, y, w, h); }
      if (duskA > 0.01) { ctx.globalAlpha = (layer ? 0.95 : 0.75) * duskA; ctx.drawImage(cl.vers[1], x, y, w, h); }
      if (nightA > 0.01) { ctx.globalAlpha = (layer ? 0.9 : 0.7) * nightA; ctx.drawImage(cl.vers[2], x, y, w, h); }
    }
  }
  ctx.globalAlpha = 1;
  // птицы днём
  if (dayF > 0.7 && weather === 'clear') { ctx.strokeStyle = 'rgba(30,40,60,0.7)'; ctx.lineWidth = 1.3;
    for (let i = 0; i < 6; i++) { const bx = ((now * 0.03 * (0.8 + hsh(i, 1, 71) * 0.4) + i * 260 - camX * 0.1) % (VW + 300) + VW + 300) % (VW + 300) - 150, by = VH * 0.18 + hsh(i, 2, 71) * 80 + Math.sin(now * 0.001 + i) * 10, fl = Math.sin(now * 0.012 + i * 2) * 3;
      ctx.beginPath(); ctx.moveTo(bx - 6, by - fl); ctx.quadraticCurveTo(bx - 3, by - 2, bx, by); ctx.quadraticCurveTo(bx + 3, by - 2, bx + 6, by - fl); ctx.stroke(); } }
  // горы, холмы, леса — с плавной сменой биома
  const bi = biomes[cxm] || 0; if (bi !== bgCur) { bgPrev = bgCur; bgCur = bi; bgFade = 0; } bgFade = Math.min(1, bgFade + 0.02);
  if (bgFade < 1) drawBgLayers(bgPrev, camX, hy, dayF, hor, 1);
  drawBgLayers(bgCur, camX, hy, dayF, hor, bgFade);
  // дымка у горизонта
  if (!skyHaze || skyHaze.key !== ((hor[0] | 0) + ',' + (hor[1] | 0) + ',' + weather)) {
    skyHaze = document.createElement('canvas'); skyHaze.width = 8; skyHaze.height = 160; skyHaze.key = (hor[0] | 0) + ',' + (hor[1] | 0) + ',' + weather;
    const hg = skyHaze.getContext('2d'), hz = hg.createLinearGradient(0, 0, 0, 160);
    hz.addColorStop(0, rgbS(hor, 0)); hz.addColorStop(1, rgbS(hor, weather === 'fog' ? 0.6 : 0.25)); hg.fillStyle = hz; hg.fillRect(0, 0, 8, 160);
  }
  ctx.drawImage(skyHaze, 0, hy - 140, VW, 160);
}

// ----- cohesive canopies: connected leaf cells merge into one crown -----
const CANOPY_CACHE = new Map();
function canopyPalette(pine, autumn) {
  if (pine) return { deep: '#12382e', mid: '#246650', lit: '#4f9a7c', hi: '#c5efdc', speck: '#8fd4b4' };
  if (autumn === 1) return { deep: '#6a3410', mid: '#b86418', lit: '#e09830', hi: '#ffe08a', speck: '#f0c060' };
  if (autumn === 2) return { deep: '#5c2014', mid: '#a83822', lit: '#dc6840', hi: '#ffc8a0', speck: '#f0a070' };
  return { deep: '#164820', mid: '#2c7c30', lit: '#5cb040', hi: '#c8f08a', speck: '#8ed45a' };
}
function paintCanopy(cells, pine, autumn, snow) {
  let minX = cells[0][0], maxX = minX, minY = cells[0][1], maxY = minY;
  for (const [x, y] of cells) {
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
  }
  const pad = 22, R = pine ? 23 : 25;
  const cv = document.createElement('canvas');
  cv.width = (maxX - minX + 1) * TILE + pad * 2;
  cv.height = (maxY - minY + 1) * TILE + pad * 2;
  const g = cv.getContext('2d');
  const pal = canopyPalette(pine, autumn);
  const cx = (x) => (x - minX) * TILE + TILE / 2 + pad;
  const cy = (y) => (y - minY) * TILE + TILE / 2 + pad;

  g.fillStyle = 'rgba(8,18,10,0.28)';
  for (const [x, y] of cells) {
    g.beginPath(); g.ellipse(cx(x) + 3, cy(y) + 6, R + 2, R - 1, 0, 0, 7); g.fill();
  }

  g.fillStyle = pal.deep;
  for (const [x, y] of cells) {
    g.beginPath(); g.arc(cx(x), cy(y) + 1, R + 1.5, 0, Math.PI * 2); g.fill();
  }
  g.fillStyle = pal.mid;
  for (const [x, y] of cells) {
    g.beginPath(); g.arc(cx(x) - 1, cy(y) - 1, R - 1, 0, Math.PI * 2); g.fill();
    if (world[x + 1] && world[x + 1][y] === 5) { g.beginPath(); g.arc(cx(x) + TILE / 2, cy(y), R * 0.72, 0, Math.PI * 2); g.fill(); }
    if (world[x][y + 1] === 5) { g.beginPath(); g.arc(cx(x), cy(y) + TILE / 2, R * 0.72, 0, Math.PI * 2); g.fill(); }
  }
  g.save();
  g.beginPath();
  for (const [x, y] of cells) {
    g.moveTo(cx(x) + R, cy(y));
    g.arc(cx(x), cy(y), R, 0, Math.PI * 2);
  }
  g.clip();
  for (const [x, y] of cells) {
    const px = cx(x), py = cy(y);
    g.fillStyle = pal.lit;
    g.globalAlpha = 0.55;
    g.beginPath(); g.ellipse(px - 5, py - 6, R * 0.7, R * 0.42, -0.35, 0, 7); g.fill();
    g.globalAlpha = 1;
    for (let i = 0; i < 5; i++) {
      const sx = px + (hsh(x, y, 30 + i) - 0.5) * 22;
      const sy = py + (hsh(x, y, 50 + i) - 0.5) * 20;
      g.fillStyle = i % 2 ? pal.speck : pal.deep;
      g.globalAlpha = 0.4;
      g.beginPath(); g.ellipse(sx, sy, 2.2 + hsh(x, i, y) * 1.4, 1.2, hsh(x, y, i) * 2, 0, 7); g.fill();
    }
    g.globalAlpha = 1;
    if (!pine && hsh(x, y, 21) < 0.16) {
      g.fillStyle = '#d23a32';
      g.beginPath(); g.arc(px + 4, py + 3, 2.3, 0, 7); g.fill();
    }
  }
  if (snow) {
    g.fillStyle = 'rgba(244,250,255,0.9)';
    for (const [x, y] of cells) {
      if (world[x] && world[x][y - 1] === 5) continue;
      g.beginPath();
      g.ellipse(cx(x), cy(y) - 11, 14, 5.4, 0, 0, 7);
      g.fill();
    }
  }
  g.restore();
  return { cv, minX, minY, pad };
}
function canopyFor(cells) {
  cells.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  let key = cells.length + '|';
  let pineVotes = 0, snow = false;
  for (const [x, y] of cells) {
    key += x + ',' + y + ';';
    if ((biomes[x] || 0) === 2) pineVotes++;
    if ((biomes[x] || 0) === 2 || (world[x] && world[x][(heightmap[x] || 0)] === 15)) snow = true;
  }
  const pine = pineVotes > cells.length * 0.45;
  const autumnRoll = hsh(cells[0][0] >> 2, 3, 77);
  const autumn = pine ? 0 : autumnRoll > 0.9 ? 1 : autumnRoll > 0.82 ? 2 : 0;
  key += (pine ? 'p' : 'd') + autumn + (snow ? 's' : 'n');
  let hit = CANOPY_CACHE.get(key);
  if (!hit) {
    hit = paintCanopy(cells, pine, autumn, snow && pine);
    if (CANOPY_CACHE.size > 80) CANOPY_CACHE.clear();
    CANOPY_CACHE.set(key, hit);
  }
  return hit;
}
function drawLeaves(list, time) {
  const seen = new Set();
  const wind = Math.sin(time * 0.0011) * (weather === 'storm' ? 2.2 : 1.1);
  for (const [sx, sy] of list) {
    if (!world[sx] || world[sx][sy] !== 5) continue;
    const start = sx + ',' + sy;
    if (seen.has(start)) continue;
    const cells = [];
    const q = [[sx, sy]];
    seen.add(start);
    while (q.length) {
      const [x, y] = q.pop();
      cells.push([x, y]);
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + dx, ny = y + dy, k = nx + ',' + ny;
        if (seen.has(k) || !world[nx] || world[nx][ny] !== 5) continue;
        seen.add(k);
        q.push([nx, ny]);
      }
    }
    const crown = canopyFor(cells);
    const dx = crown.minX * TILE - camXr - crown.pad + wind;
    const dy = crown.minY * TILE - camYr - crown.pad;
    if (dx > VW + 40 || dy > VH + 40 || dx + crown.cv.width < -40 || dy + crown.cv.height < -40) continue;
    ctx.drawImage(crown.cv, dx, dy);
  }
}

// ----- монстры пещер -----
const NEWMON = { mossling: 1, glowbat: 1, crystalslime: 1 };
function drawBoss(e, ex, ey) {
  const t = performance.now() * 0.001, hit = e.hurtTimer > 0, W = e.w, H = e.h, f = e.facing || 1;
  const fl = v => hit ? '#ffffff' : v;
  const R = (x, y, w, h, c) => { ctx.fillStyle = fl(c); ctx.fillRect(ex + x, ey + y, w, h); };
  const wave = Math.sin(e.animTimer * 3);
  if (e.type === 'golem' || e.type === 'golemking' || e.type === 'heartofthedepths' && false) {
    const king = e.type === 'golemking';
    const stone = king ? '#8a7a5a' : '#6f6f78', stoneD = king ? '#5a4c34' : '#4c4c56', stoneL = king ? '#c8b890' : '#9c9ca8';
    // свечение ядра
    const coreGlow = ctx.createRadialGradient(ex + W / 2, ey + H * 0.42, 2, ex + W / 2, ey + H * 0.42, W * 0.55);
    coreGlow.addColorStop(0, 'rgba(255,170,60,0.55)'); coreGlow.addColorStop(1, 'rgba(255,140,30,0)');
    ctx.fillStyle = coreGlow; ctx.fillRect(ex - W * 0.3, ey - W * 0.2, W * 1.6, H * 1.2);
    // ноги
    R(W * 0.13, H * 0.66, W * 0.24, H * 0.32, stoneD); R(W * 0.63, H * 0.66, W * 0.24, H * 0.32, stoneD);
    R(W * 0.11, H * 0.94, W * 0.28, H * 0.06, '#2a2a30'); R(W * 0.61, H * 0.94, W * 0.28, H * 0.06, '#2a2a30');
    // корпус — массивная глыба
    R(W * 0.1, H * 0.3, W * 0.8, H * 0.38, stone);
    R(W * 0.12, H * 0.32, W * 0.76, H * 0.06, stoneL);
    R(W * 0.1, H * 0.62, W * 0.8, H * 0.07, stoneD);
    // трещины
    ctx.strokeStyle = fl(king ? '#ffcf6a' : '#ff9a30'); ctx.lineWidth = 1.6; ctx.globalAlpha = 0.55 + 0.35 * Math.sin(t * 4);
    ctx.beginPath();
    ctx.moveTo(ex + W * 0.24, ey + H * 0.36); ctx.lineTo(ex + W * 0.32, ey + H * 0.47); ctx.lineTo(ex + W * 0.26, ey + H * 0.58);
    ctx.moveTo(ex + W * 0.74, ey + H * 0.34); ctx.lineTo(ex + W * 0.66, ey + H * 0.46); ctx.lineTo(ex + W * 0.72, ey + H * 0.6);
    ctx.stroke(); ctx.globalAlpha = 1;
    // руки-молоты
    const arm = Math.sin(e.animTimer * (e.charge > 0 ? 10 : 2.4)) * (e.charge > 0 ? 8 : 4);
    R(-W * 0.05, H * 0.34 + arm, W * 0.17, H * 0.34, stone); R(-W * 0.07, H * 0.6 + arm, W * 0.22, H * 0.18, stoneD);
    R(W * 0.88, H * 0.34 - arm, W * 0.17, H * 0.34, stone); R(W * 0.86, H * 0.6 - arm, W * 0.22, H * 0.18, stoneD);
    // голова-валун
    R(W * 0.3, H * 0.06, W * 0.4, H * 0.26, stone);
    R(W * 0.32, H * 0.08, W * 0.36, H * 0.05, stoneL);
    R(W * 0.3, H * 0.28, W * 0.4, H * 0.04, stoneD);
    // глаза
    const eyeCol = e.type === 'heartofthedepths' ? '#ff3a5a' : king ? '#ffd75a' : '#ff7a1a';
    ctx.fillStyle = eyeCol; ctx.shadowColor = eyeCol; ctx.shadowBlur = 12;
    ctx.fillRect(ex + W * 0.37, ey + H * 0.15, W * 0.1, H * 0.045);
    ctx.fillRect(ex + W * 0.55, ey + H * 0.15, W * 0.1, H * 0.045);
    ctx.shadowBlur = 0;
    // корона у короля
    if (king) {
      ctx.fillStyle = '#ffd75a';
      ctx.beginPath();
      const cy0 = ey + H * 0.06, cx0 = ex + W / 2;
      ctx.moveTo(cx0 - W * 0.17, cy0); ctx.lineTo(cx0 - W * 0.17, cy0 - H * 0.07); ctx.lineTo(cx0 - W * 0.09, cy0 - H * 0.02); ctx.lineTo(cx0, cy0 - H * 0.09); ctx.lineTo(cx0 + W * 0.09, cy0 - H * 0.02); ctx.lineTo(cx0 + W * 0.17, cy0 - H * 0.07); ctx.lineTo(cx0 + W * 0.17, cy0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ff3a5a'; ctx.beginPath(); ctx.arc(cx0, cy0 - H * 0.03, W * 0.022, 0, 7); ctx.fill();
    }
    // пылающее ядро
    const cg = ctx.createRadialGradient(ex + W / 2 - 3, ey + H * 0.42 - 3, 1, ex + W / 2, ey + H * 0.42, W * 0.12);
    cg.addColorStop(0, '#fffbe0'); cg.addColorStop(0.45, king ? '#ffd75a' : '#ff9a30'); cg.addColorStop(1, '#b04a10');
    ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(ex + W / 2, ey + H * 0.42, W * 0.1 + Math.sin(t * 6) * 1.6, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(60,30,10,0.7)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(ex + W / 2, ey + H * 0.42, W * 0.11, 0, 7); ctx.stroke();
  } else if (e.type === 'treant') {
    const bark = '#5a4428', barkD = '#3e2e18', moss = '#4a8a3a', leaf = '#3a8a30';
    R(W * 0.2, H * 0.7, W * 0.18, H * 0.3, barkD); R(W * 0.62, H * 0.7, W * 0.18, H * 0.3, barkD);
    R(W * 0.28, H * 0.3, W * 0.44, H * 0.44, bark);
    for (let k = 0; k < 4; k++) R(W * 0.3, H * (0.36 + k * 0.09), W * 0.4, 2, barkD);
    R(W * 0.3, H * 0.32, W * 0.4, 3, moss);
    // руки-ветви
    ctx.strokeStyle = fl(bark); ctx.lineWidth = 7; ctx.lineCap = 'round';
    const armA = Math.sin(e.animTimer * 2) * 0.35;
    ctx.beginPath(); ctx.moveTo(ex + W * 0.3, ey + H * 0.42); ctx.quadraticCurveTo(ex + W * 0.06, ey + H * (0.38 + armA * 0.2), ex + W * 0.02, ey + H * (0.3 - armA * 0.3)); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(ex + W * 0.7, ey + H * 0.42); ctx.quadraticCurveTo(ex + W * 0.94, ey + H * (0.38 - armA * 0.2), ex + W * 0.98, ey + H * (0.3 + armA * 0.3)); ctx.stroke();
    // крона
    for (const [cx2, cy2, r2] of [[0.5, 0.1, 0.24], [0.3, 0.18, 0.17], [0.7, 0.18, 0.17], [0.5, 0.22, 0.2]]) {
      ctx.fillStyle = fl(leaf); ctx.beginPath(); ctx.arc(ex + W * cx2, ey + H * cy2 + Math.sin(t * 1.6 + cx2 * 9) * 2, W * r2, 0, 7); ctx.fill();
    }
    ctx.fillStyle = fl('#6ac258'); for (const [cx2, cy2] of [[0.42, 0.06], [0.58, 0.1], [0.36, 0.16]]) { ctx.beginPath(); ctx.arc(ex + W * cx2, ey + H * cy2, W * 0.045, 0, 7); ctx.fill(); }
    // глаза-дупла
    ctx.fillStyle = '#1a0e04'; ctx.beginPath(); ctx.ellipse(ex + W * 0.42, ey + H * 0.4, W * 0.05, H * 0.035, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(ex + W * 0.58, ey + H * 0.4, W * 0.05, H * 0.035, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#ffd75a'; ctx.beginPath(); ctx.arc(ex + W * 0.42 + Math.sin(t * 2) * 2, ey + H * 0.4, W * 0.018, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(ex + W * 0.58 + Math.sin(t * 2) * 2, ey + H * 0.4, W * 0.018, 0, 7); ctx.fill();
    // свисающий мох
    ctx.strokeStyle = fl('#5aa840'); ctx.lineWidth = 2;
    for (let k = 0; k < 5; k++) { const bx = 0.34 + k * 0.08; ctx.beginPath(); ctx.moveTo(ex + W * bx, ey + H * 0.3); ctx.quadraticCurveTo(ex + W * (bx + 0.01), ey + H * 0.38, ex + W * bx + Math.sin(t * 2 + k) * 2, ey + H * 0.42); ctx.stroke(); }
  } else if (e.type === 'frostlord') {
    // ледяной элементаль
    const g = ctx.createLinearGradient(0, ey, 0, ey + H);
    g.addColorStop(0, hit ? '#fff' : '#d8f6ff'); g.addColorStop(0.55, hit ? '#fff' : '#7fd0ec'); g.addColorStop(1, hit ? '#fff' : '#3a8ab0');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(ex + W * 0.5, ey);
    ctx.lineTo(ex + W * 0.82, ey + H * 0.32);
    ctx.lineTo(ex + W * 0.9, ey + H * 0.75);
    ctx.lineTo(ex + W * 0.68, ey + H);
    ctx.lineTo(ex + W * 0.32, ey + H);
    ctx.lineTo(ex + W * 0.1, ey + H * 0.75);
    ctx.lineTo(ex + W * 0.18, ey + H * 0.32);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 2; ctx.stroke();
    // внутренние грани
    ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(ex + W * 0.5, ey + H * 0.08); ctx.lineTo(ex + W * 0.44, ey + H * 0.55); ctx.lineTo(ex + W * 0.5, ey + H * 0.92); ctx.moveTo(ex + W * 0.44, ey + H * 0.55); ctx.lineTo(ex + W * 0.22, ey + H * 0.7); ctx.moveTo(ex + W * 0.44, ey + H * 0.55); ctx.lineTo(ex + W * 0.7, ey + H * 0.66); ctx.stroke();
    // шипы на плечах
    for (const [sx2, s] of [[0.16, -1], [0.84, 1]]) {
      ctx.fillStyle = fl('#eafcff'); ctx.beginPath(); ctx.moveTo(ex + W * sx2, ey + H * 0.36); ctx.lineTo(ex + W * (sx2 + s * 0.16), ey + H * 0.18); ctx.lineTo(ex + W * (sx2 + s * 0.04), ey + H * 0.34); ctx.closePath(); ctx.fill();
    }
    // глаза
    ctx.fillStyle = '#0a2a4a'; ctx.fillRect(ex + W * 0.38, ey + H * 0.3, W * 0.09, H * 0.03); ctx.fillRect(ex + W * 0.55, ey + H * 0.3, W * 0.09, H * 0.03);
    ctx.fillStyle = '#aef4ff'; ctx.shadowColor = '#aef4ff'; ctx.shadowBlur = 10;
    ctx.fillRect(ex + W * 0.4, ey + H * 0.305, W * 0.04, H * 0.02); ctx.fillRect(ex + W * 0.57, ey + H * 0.305, W * 0.04, H * 0.02);
    ctx.shadowBlur = 0;
    // снежинки вокруг
    for (let k = 0; k < 6; k++) { const a = t * 1.4 + k * 1.05, rr = W * (0.55 + 0.03 * Math.sin(t * 3 + k)); ctx.fillStyle = 'rgba(220,248,255,0.8)'; ctx.fillRect(ex + W / 2 + Math.cos(a) * rr, ey + H * 0.45 + Math.sin(a) * rr * 0.6, 2.4, 2.4); }
  } else if (e.type === 'heartofthedepths') {
    // сердце глубин — пульсирующая сфера
    const pulse = 1 + Math.sin(t * 3.2) * 0.05;
    const rX = W * 0.42 * pulse, rY = H * 0.34 * pulse;
    const g = ctx.createRadialGradient(ex + W / 2 - W * 0.08, ey + H * 0.52 - H * 0.08, 2, ex + W / 2, ey + H * 0.52, rX * 1.2);
    g.addColorStop(0, hit ? '#fff' : '#ff9a9a'); g.addColorStop(0.5, hit ? '#fff' : '#c02040'); g.addColorStop(1, hit ? '#fff' : '#4a0818');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(ex + W / 2, ey + H * 0.52, rX, rY, 0, 0, 7); ctx.fill();
    // щупальца
    ctx.strokeStyle = fl('#8a1030'); ctx.lineWidth = W * 0.05; ctx.lineCap = 'round';
    for (let k = 0; k < 6; k++) {
      const a = Math.PI * (0.15 + k * 0.14), len = H * (0.3 + 0.06 * Math.sin(t * 2 + k));
      ctx.beginPath(); ctx.moveTo(ex + W / 2 + Math.cos(a) * rX * 0.8, ey + H * 0.52 + Math.sin(a) * rY);
      ctx.quadraticCurveTo(ex + W / 2 + Math.cos(a) * (rX + len * 0.5), ey + H * 0.52 + rY + len * 0.7, ex + W / 2 + Math.cos(a) * (rX + len * 0.3) + Math.sin(t * 3 + k) * 8, ey + H * 0.52 + rY + len);
      ctx.stroke();
    }
    // прожилки
    ctx.strokeStyle = 'rgba(255,170,190,0.6)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(ex + W * 0.36, ey + H * 0.44); ctx.quadraticCurveTo(ex + W * 0.5, ey + H * 0.5, ex + W * 0.64, ey + H * 0.44); ctx.moveTo(ex + W * 0.38, ey + H * 0.56); ctx.quadraticCurveTo(ex + W * 0.5, ey + H * 0.6, ex + W * 0.62, ey + H * 0.56); ctx.stroke();
    // глаз
    ctx.fillStyle = '#ffe9a0'; ctx.beginPath(); ctx.ellipse(ex + W / 2, ey + H * 0.5, W * 0.09, H * 0.09, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#20060a'; ctx.beginPath(); ctx.ellipse(ex + W / 2 + f * 2, ey + H * 0.5, W * 0.035, H * 0.07, 0, 0, 7); ctx.fill();
  } else if (e.type === 'queenworm') {
    const tt = performance.now() * 0.004;
    for (let i = 5; i >= 0; i--) {
      const sx = ex + W / 2 + Math.sin(tt + i * 0.6) * (4 + i * 2), sy = ey + H * 0.5 - i * 7 + Math.cos(tt * 0.8 + i) * 2;
      const r = 17 - i * 2.2;
      ctx.fillStyle = fl(i === 0 ? '#d9b04a' : i % 2 ? '#b8902e' : '#c9a03a');
      ctx.beginPath(); ctx.arc(sx, sy, r, 0, 7); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.18)';
      ctx.beginPath(); ctx.arc(sx - r * 0.3, sy - r * 0.35, r * 0.45, 0, 7); ctx.fill();
      if (i > 0) { ctx.fillStyle = '#8a6a1e'; ctx.beginPath(); ctx.arc(sx, sy - r * 0.4, 2.2, 0, 7); ctx.fill(); }
    }
    const hx = ex + W / 2 + Math.sin(tt) * 4, hy = ey + H * 0.5;
    ctx.fillStyle = '#ffe14d';
    ctx.beginPath(); ctx.arc(hx - 5, hy - 6, 3.4, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(hx + 5, hy - 6, 3.4, 0, 7); ctx.fill();
    ctx.fillStyle = '#2a1a05';
    ctx.beginPath(); ctx.arc(hx - 5, hy - 6, 1.5, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(hx + 5, hy - 6, 1.5, 0, 7); ctx.fill();
    ctx.strokeStyle = '#8a6a1e'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(hx - 9, hy - 12); ctx.lineTo(hx - 3, hy - 22); ctx.moveTo(hx + 9, hy - 12); ctx.lineTo(hx + 3, hy - 22); ctx.stroke();
    ctx.fillStyle = '#ff6a3a';
    ctx.beginPath(); ctx.moveTo(hx - 12, hy + 2); ctx.quadraticCurveTo(hx, hy + 12, hx + 12, hy + 2); ctx.quadraticCurveTo(hx, hy + 6, hx - 12, hy + 2); ctx.fill();
  } else if (e.type === 'necrolord') {
    const grd = ctx.createLinearGradient(ex + W * 0.2, ey, ex + W * 0.8, ey + H);
    grd.addColorStop(0, '#4a2a6a'); grd.addColorStop(1, '#1a0a2a');
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.moveTo(ex + W / 2, ey + H * 0.1); ctx.lineTo(ex + W * 1.05, ey + H * 0.95);
    ctx.quadraticCurveTo(ex + W / 2, ey + H * 1.08, ex - W * 0.05, ey + H * 0.95); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#2a1a4a';
    for (let i = -1; i <= 1; i++) {
      const cx3 = ex + W / 2 + i * W * 0.26;
      ctx.beginPath(); ctx.moveTo(cx3 - W * 0.06, ey + H * 0.2); ctx.lineTo(cx3, ey + H * 0.02); ctx.lineTo(cx3 + W * 0.06, ey + H * 0.2); ctx.fill();
    }
    ctx.fillStyle = fl('#e8e0d0');
    ctx.beginPath(); ctx.ellipse(ex + W / 2, ey + H * 0.2, W * 0.22, H * 0.13, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#12060a';
    ctx.beginPath(); ctx.ellipse(ex + W * 0.42, ey + H * 0.19, W * 0.05, H * 0.035, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(ex + W * 0.58, ey + H * 0.19, W * 0.05, H * 0.035, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#8affc8';
    ctx.beginPath(); ctx.arc(ex + W * 0.42, ey + H * 0.19, W * 0.024, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(ex + W * 0.58, ey + H * 0.19, W * 0.024, 0, 7); ctx.fill();
    ctx.strokeStyle = '#e8e0d0'; ctx.lineWidth = 1.5;
    for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(ex + W / 2 + i * W * 0.07, ey + H * 0.29); ctx.lineTo(ex + W / 2 + i * W * 0.07, ey + H * 0.32); ctx.stroke(); }
    ctx.strokeStyle = '#6a4a2a'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(ex + W * 1.2, ey - H * 0.05); ctx.lineTo(ex + W * 1.06, ey + H * 0.85); ctx.stroke();
    const glow = 4 + Math.sin(performance.now() * 0.005) * 1.5;
    ctx.fillStyle = 'rgba(138,255,200,.25)'; ctx.beginPath(); ctx.arc(ex + W * 1.21, ey - H * 0.07, glow * 3, 0, 7); ctx.fill();
    ctx.fillStyle = '#8affc8'; ctx.beginPath(); ctx.arc(ex + W * 1.21, ey - H * 0.07, glow, 0, 7); ctx.fill();
  } else if (e.type === 'abysslord') {
    const tt = performance.now() * 0.003, cxx2 = ex + W / 2, cyy2 = ey + H * 0.55;
    const grd2 = ctx.createRadialGradient(cxx2, cyy2 - 10, 4, cxx2, cyy2 - 10, W * 1.15);
    grd2.addColorStop(0, 'rgba(120,60,220,.35)'); grd2.addColorStop(1, 'rgba(20,6,50,0)');
    ctx.fillStyle = grd2; ctx.fillRect(ex - W * 0.6, ey - H * 0.5, W * 2.2, H * 2);
    ctx.fillStyle = fl('#2a1a4a');
    ctx.beginPath(); ctx.ellipse(cxx2, cyy2, W * 0.36, H * 0.3, 0, 0, 7); ctx.fill();
    ctx.fillStyle = fl('#3a2566');
    ctx.beginPath(); ctx.ellipse(cxx2, cyy2 - H * 0.04, W * 0.25, H * 0.2, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = '#1a0e33'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cxx2 - W * 0.2, ey + H * 0.22); ctx.quadraticCurveTo(cxx2 - W * 0.44, ey + H * 0.08, cxx2 - W * 0.3, ey - H * 0.12); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cxx2 + W * 0.2, ey + H * 0.22); ctx.quadraticCurveTo(cxx2 + W * 0.44, ey + H * 0.08, cxx2 + W * 0.3, ey - H * 0.12); ctx.stroke();
    ctx.lineCap = 'butt';
    const ey3 = ey + H * 0.32 + Math.sin(tt) * 1.5;
    for (const [ox3, r3] of [[-W * 0.12, 3.6], [W * 0.12, 3.6], [0, 4.6]]) {
      ctx.fillStyle = '#ff3a5a'; ctx.beginPath(); ctx.arc(cxx2 + ox3, ey3, r3 + 1.5, 0, 7); ctx.fill();
      ctx.fillStyle = '#ffd0d8'; ctx.beginPath(); ctx.arc(cxx2 + ox3, ey3, r3 * 0.5, 0, 7); ctx.fill();
    }
    ctx.strokeStyle = '#3a2566'; ctx.lineWidth = 3;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath(); ctx.moveTo(cxx2 + i * W * 0.11, cyy2 + H * 0.24);
      ctx.quadraticCurveTo(cxx2 + i * W * 0.16 + Math.sin(tt * 2 + i) * 8, cyy2 + H * 0.36, cxx2 + i * W * 0.18 + Math.sin(tt * 2 + i) * 4, cyy2 + H * 0.46); ctx.stroke();
    }
  } else if (e.type === 'bigslime') {
    const sq = Math.sin(e.animTimer * 5) * 3, col = hit ? '#fff' : e.color;
    const g = ctx.createRadialGradient(ex + W * 0.4, ey + H * 0.3 + sq, 3, ex + W / 2, ey + H * 0.6, W * 0.8);
    g.addColorStop(0, shade(col, 0.55)); g.addColorStop(0.6, col); g.addColorStop(1, shade(col, -0.5));
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(ex + W / 2, ey + H - sq, W / 2, H - sq * 0.5, 0, Math.PI, 0); ctx.fill();
    ctx.fillRect(ex + 1, ey + H - 8, W - 2, 8);
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.ellipse(ex + W * 0.3, ey + H * 0.4, W * 0.09, H * 0.05, -0.6, 0, 7); ctx.fill();
    for (const ex2 of [0.34, 0.66]) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(ex + W * ex2, ey + H * 0.48 + sq * 0.5, W * 0.07, H * 0.09, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(ex + W * ex2 + f * 2, ey + H * 0.5 + sq * 0.5, W * 0.032, 0, 7); ctx.fill(); }
    ctx.fillStyle = '#ffd75a'; ctx.beginPath();
    const cx2 = ex + W / 2, cy2 = ey + sq - 4;
    ctx.moveTo(cx2 - 16, cy2); ctx.lineTo(cx2 - 16, cy2 - 14); ctx.lineTo(cx2 - 8, cy2 - 7); ctx.lineTo(cx2, cy2 - 17); ctx.lineTo(cx2 + 8, cy2 - 7); ctx.lineTo(cx2 + 16, cy2 - 14); ctx.lineTo(cx2 + 16, cy2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#e74c3c'; ctx.beginPath(); ctx.arc(cx2, cy2 - 5, 2.6, 0, 7); ctx.fill();
  } else if (e.type === 'crab') {
    const legW = Math.sin(e.animTimer * 10) * 3;
    const col = hit ? '#fff' : '#d86a3a';
    ctx.strokeStyle = fl(shade('#d86a3a', -0.25)); ctx.lineWidth = 3; ctx.lineCap = 'round';
    for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(ex + W / 2 + s * W * 0.16, ey + H * 0.62); ctx.lineTo(ex + W / 2 + s * (W * 0.34 + k * 3), ey + H * 0.86 + (k % 2 ? legW : -legW)); ctx.stroke(); }
    ctx.fillStyle = fl(col); ctx.beginPath(); ctx.ellipse(ex + W / 2, ey + H * 0.58, W * 0.3, H * 0.3, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = fl(shade('#d86a3a', -0.35)); ctx.lineWidth = 2.4;
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(ex + W / 2 + s * W * 0.3, ey + H * 0.52); ctx.quadraticCurveTo(ex + W / 2 + s * W * 0.56, ey + H * 0.28, ex + W / 2 + s * W * 0.48, ey + H * 0.5); ctx.stroke(); ctx.fillStyle = fl(col); ctx.beginPath(); ctx.arc(ex + W / 2 + s * W * 0.5, ey + H * 0.46, W * 0.1, 0, 7); ctx.fill(); }
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(ex + W * 0.42, ey + H * 0.5, W * 0.055, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(ex + W * 0.6, ey + H * 0.5, W * 0.055, 0, 7); ctx.fill();
    ctx.fillStyle = '#1a0e04'; ctx.beginPath(); ctx.arc(ex + W * 0.43, ey + H * 0.5, W * 0.026, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(ex + W * 0.61, ey + H * 0.5, W * 0.026, 0, 7); ctx.fill();
  } else {
    ctx.fillStyle = hit ? '#fff' : (e.color || '#888'); ctx.fillRect(ex, ey, W, H);
  }
}

function drawNewMonster(e, ex, ey) {
  const t = performance.now() * 0.004 + e.x * 0.01, hit = e.hurtTimer > 0, W = e.w, H = e.h, F = hit ? '#fff' : null, face = e.facing || 1;
  const col = (a) => F || a, R = (x, y, w, h, c) => { ctx.fillStyle = col(c); ctx.fillRect(ex + x, ey + y, w, h); };
  if (e.type === 'mossling') {
    const w = Math.sin(e.animTimer * 6) * 3;
    R(W * 0.15, H * 0.7 + w, 6, H * 0.3 - w, '#3a2a1a'); R(W * 0.55, H * 0.7 - w, 6, H * 0.3 + w, '#3a2a1a');
    R(2, H * 0.3, W - 4, H * 0.45, '#4a7a3a'); R(4, H * 0.32, 8, 6, '#6fc258'); R(W * 0.55, H * 0.5, 9, 7, '#2e5a2a'); R(W * 0.3, H * 0.6, 7, 4, '#7bd468');
    R(1, H * 0.05, W - 2, H * 0.32, '#5a8a48'); R(0, 0, W, 6, '#3d8a35'); for (let i = 0; i < 4; i++) R(2 + i * (W / 4), 5, 3, 8 + ((i * 5 + (t | 0)) % 4), '#58c24f');
    R(W * 0.22, H * 0.15, 5, 5, '#ffe066'); R(W * 0.6, H * 0.15, 5, 5, '#ffe066'); R(W * 0.25, H * 0.17, 2, 3, '#222'); R(W * 0.63, H * 0.17, 2, 3, '#222');
    R(-4, H * 0.38, 6, 4, '#2e8b3a'); R(W - 2, H * 0.38, 6, 4, '#2e8b3a');
  } else if (e.type === 'glowbat') {
    const fl = Math.sin(e.animTimer * 14) * 8, cx = ex + W / 2, cy = ey + H / 2;
    glowAt(cx, cy, 36, '#6af0c8', '66');
    ctx.fillStyle = col('#1f6f68'); ctx.beginPath(); ctx.moveTo(cx - 3, cy); ctx.lineTo(cx - 20, cy - 8 + fl); ctx.lineTo(cx - 14, cy + 6); ctx.lineTo(cx - 8, cy + 2); ctx.fill(); ctx.beginPath(); ctx.moveTo(cx + 3, cy); ctx.lineTo(cx + 20, cy - 8 + fl); ctx.lineTo(cx + 14, cy + 6); ctx.lineTo(cx + 8, cy + 2); ctx.fill();
    ctx.fillStyle = col('#9bffe0'); ctx.fillRect(cx - 18, cy - 4 + fl * 0.6, 10, 1); ctx.fillRect(cx + 8, cy - 4 + fl * 0.6, 10, 1);
    R(W * 0.25, H * 0.2, W * 0.5, H * 0.6, '#2a8f80'); R(W * 0.3, H * 0.05, 3, 5, '#2a8f80'); R(W * 0.6, H * 0.05, 3, 5, '#2a8f80'); R(W * 0.33, H * 0.38, 3, 3, '#ff5fa2'); R(W * 0.56, H * 0.38, 3, 3, '#ff5fa2');
  } else {
    const sq = Math.sin(e.animTimer * 5) * 2, cx = ex + W / 2;
    glowAt(cx, ey + H / 2, 46, '#7df9ff', '55');
    ctx.fillStyle = col('rgba(80,200,230,0.85)'); ctx.beginPath(); ctx.ellipse(cx, ey + H - 1, W / 2, H - sq, 0, Math.PI, 0); ctx.fill();
    R(0, H - 3, W, 3, 'rgba(40,140,180,0.9)');
    ctx.fillStyle = col('#c4fcff'); for (const [dx, dh] of [[-8, 14], [0, 20], [8, 12]]) { ctx.beginPath(); ctx.moveTo(cx + dx - 4, ey + H * 0.4); ctx.lineTo(cx + dx, ey + H * 0.4 - dh); ctx.lineTo(cx + dx + 4, ey + H * 0.4); ctx.fill(); }
    ctx.fillStyle = col('#ff9bf5'); ctx.beginPath(); ctx.moveTo(cx + 10, ey + H * 0.45); ctx.lineTo(cx + 13, ey + H * 0.45 - 12); ctx.lineTo(cx + 16, ey + H * 0.45); ctx.fill();
    R(W * 0.25, H * 0.5 + sq, 5, 5, '#fff'); R(W * 0.62, H * 0.5 + sq, 5, 5, '#fff'); R(W * 0.28, H * 0.55 + sq, 2, 3, '#123'); R(W * 0.65, H * 0.55 + sq, 2, 3, '#123'); R(W * 0.2, H * 0.3, 4, 2, 'rgba(255,255,255,0.8)');
  }
}

// ============ ВРАГИ ============
const enemies = [];
const projectiles = [];
const npcs = [];
const pets = [];

const FLANKERS = { wolf: 1, zombie: 1, skeleton: 1, spider: 1 };
function eGround(ax, fy, e) { for (let d = 0; d < 7; d++) { if (isSolidFor(ax, fy + d, e)) return d; if (world[ax]?.[fy + d] === 20) return 99; } return 99; }
// куда идти: обходят пропасти и лаву, фланкируют стаями, лучники держат дистанцию, раненые отступают
function enemyDir(e, dx, dy, dist, dt) {
  let dir = Math.sign(dx) || 1;
  if (e.flee > 0) { e.flee -= dt; return -dir; }
  if (e.hp < e.maxHp * 0.25 && dist < 300 && Math.random() < dt * 1.2) e.flee = 2.5;
  if (e.ranged && dist < 140) return -dir;
  if (!e.flank) e.flank = Math.random() < 0.5 ? -1 : 1;
  if (FLANKERS[e.type] && dist > 150 && dist < 460) dir = Math.sign(player.x + e.flank * 120 - e.x) || dir;
  e.edge = false;
  if (e.onGround && !e.inWater) {
    const fy = Math.floor((e.y + e.h) / TILE), ax = Math.floor((e.x + e.w / 2) / TILE) + dir;
    if (eGround(ax, fy, e) >= 4) {
      let land = false; for (let k = 2; k <= 4; k++) if (eGround(ax + dir * k, fy - 1, e) < 4) land = true;
      if (land) e.edge = true; else if (dy < 60) return 0;
    }
  }
  return dir;
}
// прыжки: уступы 1–3 блока, ямы, игрок выше, уклонение от снарядов
function enemyJump(e, dir, dx, dy, dist, dt) {
  if (e.inWater) return;
  e.jumpTimer -= dt;
  if (!e.onGround || e.jumpTimer > 0) return;
  const fy = Math.floor((e.y + e.h - 1) / TILE), ax = Math.floor((e.x + (dir > 0 ? e.w + 3 : -3)) / TILE);
  let h = 0; if (isSolidFor(ax, fy, e)) { h = 1; while (h < 4 && isSolidFor(ax, fy - h, e)) h++; }
  if (h && h <= 3) { e.vy = -(3.6 + h * 1.25); e.jumpTimer = 0.35; return; }
  if (e.edge) { e.vy = -7.2; e.vx = dir * 3.4; e.jumpTimer = 0.6; return; }
  if (dy < -TILE * 1.5 && Math.abs(dx) < 120) { e.vy = -8.4; e.jumpTimer = 0.9; return; }
  for (const p of projectiles) if (p.owner === 'player' && Math.abs(p.x - e.x) < 110 && Math.abs(p.y - e.y) < 60 && Math.random() < 0.3) { e.vy = -7.4; e.jumpTimer = 0.7; return; }
  if (Math.random() < (e.fast ? 0.05 : 0.03) || (dist < 80 && Math.abs(dy) > TILE)) { e.vy = -8; e.jumpTimer = 1 + Math.random(); }
}
// физика: плавают, всплывают, выбираются на берег
function enemyPhysics(e) {
  const wc = waterCoverage(e), was = e.inWater;
  e.inWater = wc.sub > 0.3 && !wc.lava;
  e.vy += GRAVITY;
  if (e.inWater) {
    e.vy -= GRAVITY * (1.2 + wc.sub * 0.5); e.vy *= 0.9; e.vx *= 0.94;
    const want = (player.y + player.h / 2) - (e.y + e.h / 2);
    if (wc.head || want < -12) e.vy -= 0.45; else if (want > 50) e.vy += 0.1;
    e.vy = Math.max(-4, Math.min(3, e.vy));
    if (!was) addParticle(e.x + e.w / 2, e.y + e.h / 2, '#d7f3ff', 8, 2.5);
  } else if (e.vy > 15) e.vy = 15;
  const x0 = e.x, vx0 = e.vx;
  collide(e, e.vx, 0);
  e.hitWall = Math.abs(vx0) > 0.3 && Math.abs(e.x - x0 - vx0) > 0.2;
  if (e.hitWall && e.inWater) e.vy = -6.3;
  e.onGround = collide(e, 0, e.vy);
}
class Enemy {
  constructor(x, y, type) {
    this.x = x; this.y = y;
    this.type = type;
    this.vx = 0; this.vy = 0;
    this.onGround = false;
    this.hurtTimer = 0;
    this.dead = false;
    this.jumpTimer = 0;
    this.shootTimer = 0;
    this.slowTimer = 0;
    this.animTimer = 0;
    this.facing = 1;
    if (type === 'mossling') {
      this.w = TILE * 0.9; this.h = TILE * 1.3; this.hp = 45; this.maxHp = 45; this.dmg = 11; this.color = '#4a7a3a';
      this.loot = [['vine', 1 + Math.floor(Math.random() * 2)], ['moss', 1]]; this.xp = 14;
    } else if (type === 'glowbat') {
      this.w = TILE * 0.8; this.h = TILE * 0.6; this.hp = 22; this.maxHp = 22; this.dmg = 7; this.color = '#2a8f80';
      this.loot = [['glowshroom', 1]]; this.xp = 9; this.flying = true;
    } else if (type === 'crystalslime') {
      this.w = TILE * 1.1; this.h = TILE * 1.0; this.hp = 70; this.maxHp = 70; this.dmg = 12; this.color = '#4fd6f0';
      this.loot = [['crystal', 1 + Math.floor(Math.random() * 2)], ['gel', 2]]; this.xp = 26;
    } else if (type === 'slime') {
      this.w = TILE * 1.2; this.h = TILE * 1.0;
      this.hp = 20; this.maxHp = 20; this.dmg = 6;
      this.color = '#4a8f3a'; this.loot = [['gel', 1 + Math.floor(Math.random() * 2)]];
      this.xp = 5;
    } else if (type === 'bigslime') {
      this.w = TILE * 2; this.h = TILE * 1.8;
      this.hp = 150; this.maxHp = 150; this.dmg = 15;
      this.color = '#7a4ac9'; this.loot = [['gel', 10], ['heart', 1], ['coin', 20]];
      this.xp = 50; this.boss = true;
    } else if (type === 'zombie') {
      this.w = TILE * 0.9; this.h = TILE * 1.8;
      this.hp = 40; this.maxHp = 40; this.dmg = 10;
      this.color = '#5a7a3a'; this.loot = [['bone', 1], ['coin', 1 + Math.floor(Math.random() * 3)]];
      this.xp = 10;
    } else if (type === 'skeleton') {
      this.w = TILE * 0.9; this.h = TILE * 1.8;
      this.hp = 30; this.maxHp = 30; this.dmg = 8;
      this.color = '#e0e0d0'; this.loot = [['bone', 2], ['arrow', 3]];
      this.xp = 12; this.ranged = true;
    } else if (type === 'demon') {
      this.w = TILE * 1.2; this.h = TILE * 1.8;
      this.hp = 80; this.maxHp = 80; this.dmg = 18;
      this.color = '#8b0000'; this.loot = [['hellstone', 2], ['coin', 10]];
      this.xp = 25; this.flying = true;
    } else if (type === 'ghost') {
      this.w = TILE * 1.0; this.h = TILE * 1.5;
      this.hp = 25; this.maxHp = 25; this.dmg = 8;
      this.color = 'rgba(200,200,255,0.7)'; this.loot = [['gel', 2], ['star', 1]];
      this.xp = 15; this.flying = true;
    } else if (type === 'spider') {
      this.w = TILE * 1.3; this.h = TILE * 0.8;
      this.hp = 35; this.maxHp = 35; this.dmg = 9;
      this.color = '#2a2a2a'; this.loot = [['gel', 2], ['rope', 2]];
      this.xp = 12;
    } else if (type === 'wolf') {
      this.w = TILE * 1.4; this.h = TILE * 0.9;
      this.hp = 50; this.maxHp = 50; this.dmg = 12;
      this.color = '#6a5a4a'; this.loot = [['wolfPelt', 1], ['meat', 1 + Math.floor(Math.random() * 2)]];
      this.xp = 18; this.fast = true;
    } else if (type === 'mage') {
      this.w = TILE * 0.9; this.h = TILE * 1.8;
      this.hp = 45; this.maxHp = 45; this.dmg = 14;
      this.color = '#6a1a8a'; this.loot = [['magicDust', 2 + Math.floor(Math.random() * 3)], ['coin', 5]];
      this.xp = 22; this.ranged = true; this.magic = true;
    } else if (type === 'golem') {
      // каменный голем — босс
      this.w = TILE * 2.4; this.h = TILE * 2.7;
      this.hp = 520; this.maxHp = 520; this.dmg = 26;
      this.color = '#6a6a72'; this.loot = [['golemCore', 2], ['obsidian', 6], ['coin', 70], ['heart', 1]];
      this.xp = 160; this.boss = true; this.slow = true;
      this.bossName = 'КАМЕННЫЙ ГОЛЕМ'; this.charge = 0; this.chargeCd = 4;
    } else if (type === 'golemking') {
      // голем-король — усиленный босс
      this.w = TILE * 3.1; this.h = TILE * 3.3;
      this.hp = 1100; this.maxHp = 1100; this.dmg = 34;
      this.color = '#7a6a52'; this.loot = [['golemCore', 3], ['goldblock', 2], ['coin', 160], ['heart', 2]];
      this.xp = 320; this.boss = true; this.slow = true;
      this.bossName = 'ГОЛЕМ-КОРОЛЬ'; this.charge = 0; this.chargeCd = 3.5;
    } else if (type === 'treant') {
      // древень — лесной босс
      this.w = TILE * 2.5; this.h = TILE * 2.9;
      this.hp = 460; this.maxHp = 460; this.dmg = 22;
      this.color = '#4a6a34'; this.loot = [['wood', 20], ['sprig', 6], ['heart', 1], ['coin', 60], ['cordwood', 1]];
      this.xp = 150; this.boss = true;
      this.bossName = 'ДРЕВЕНЬ'; this.charge = 0; this.chargeCd = 5;
      this.healer = true;
    } else if (type === 'frostlord') {
      this.w = TILE * 2.3; this.h = TILE * 2.6;
      this.hp = 620; this.maxHp = 620; this.dmg = 28;
      this.color = '#8fd8ec'; this.loot = [['ice', 25], ['diamond', 3], ['coin', 90], ['star', 1]];
      this.xp = 190; this.boss = true;
      this.bossName = 'ВЛАДЫКА СТУЖИ'; this.charge = 0; this.chargeCd = 4;
      this.frost = true;
    } else if (type === 'heartofthedepths') {
      // сердце глубин — финальный босс
      this.w = TILE * 3.4; this.h = TILE * 3.2;
      this.hp = 1500; this.maxHp = 1500; this.dmg = 40;
      this.color = '#a0243c'; this.loot = [['golemCore', 4], ['heart', 3], ['coin', 300], ['diamond', 6], ['obsidian', 10]];
      this.xp = 500; this.boss = true;
      this.bossName = 'СЕРДЦЕ ГЛУБИН'; this.charge = 0; this.chargeCd = 2.6;
      this.flying = true;
    } else if (type === 'queenworm') {
      this.w = TILE * 2.6; this.h = TILE * 2.2;
      this.hp = 700; this.maxHp = 700; this.dmg = 20;
      this.color = '#c9a03a'; this.loot = [['iron', 6], ['gold', 4], ['gem', 2], ['coin', 90]];
      this.xp = 120; this.boss = true; this.bossName = 'Гусеница-Королева';
      this.burrow = 0; this.spitCd = 2;
    } else if (type === 'necrolord') {
      this.w = TILE * 1.5; this.h = TILE * 2.4;
      this.hp = 900; this.maxHp = 900; this.dmg = 22;
      this.color = '#5a3a7a'; this.loot = [['bone', 8], ['magicDust', 5], ['star', 2], ['coin', 120]];
      this.xp = 150; this.boss = true; this.bossName = 'Повелитель Нежити';
      this.summonCd = 3.5;
    } else if (type === 'abysslord') {
      this.w = TILE * 2.2; this.h = TILE * 2.6;
      this.hp = 1350; this.maxHp = 1350; this.dmg = 26;
      this.color = '#2a1a4a'; this.loot = [['star', 3], ['heart', 2], ['golemCore', 1], ['coin', 200]];
      this.xp = 220; this.boss = true; this.bossName = 'Владыка Бездны';
      this.charge = 0; this.chargeCd = 2.5;
    } else if (type === 'crab') {
      this.w = TILE * 1.1; this.h = TILE * 0.7;
      this.hp = 34; this.maxHp = 34; this.dmg = 8;
      this.color = '#d86a3a'; this.loot = [['meat', 1], ['gel', 1]];
      this.xp = 14;
    } else setupMob(this, type);
    if (this.boss) {
      if (this.charge == null) this.charge = 0;
      if (this.chargeCd == null) this.chargeCd = 3.2;
      this.hp = Math.round(this.hp * 1.65); this.maxHp = this.hp;
      this.aggro = false;
      this.slamCd = 1.4;
      this.stuck = 0;
    }
  }
}

class NPC {
  constructor(x, y, type) {
    this.x = x; this.y = y;
    this.w = TILE * 0.9; this.h = TILE * 1.8;
    this.vx = 0; this.vy = 0;
    this.onGround = false;
    this.type = type;
    this.dead = false;
    this.hp = 200;
    this.facing = 1;
    this.homeX = x; this.homeY = y;
    this.wanderTimer = Math.random() * 3;
    this.attackCd = 0;
    this.angry = false;
    this.hurtPlayer = 0;
    if (type === 'villager') {
      this.hp = 60; this.maxHp = 60;
      this.color = ['#3a6fb0', '#2e8a5a', '#8a3a5a', '#7a6a2a'][Math.floor(Math.random() * 4)];
      this.name = ['Мира', 'Торн', 'Лея', 'Бран', 'Ода', 'Кит', 'Сага', 'Вил'][Math.floor(Math.random() * 8)];
      this.dmg = 6;
      this.job = ['пекарь', 'кузнец', 'охотник', 'рыбак', 'сторож'][Math.floor(Math.random() * 5)];
    }
    if (type === 'agarthan') {
      this.w = TILE * 1.05;
      this.h = TILE * 3.45;
      this.hp = 90; this.maxHp = 90;
      this.dmg = 4;
      this.name = ['Житель Агарты', 'Страж Агарты', 'Бледный из Агарты', 'Ходок глубин'][Math.floor(Math.random() * 4)];
      this.color = '#d9e4ee';
      this.angry = false;
    }
    if (type === 'merchant') {
      this.color = '#8b4513';
      this.name = 'Готрик, торговец';
      // [id, количество, цена]
      this.stock = [
        ['hpPot', 5, 8], ['speedPot', 3, 14], ['doublePot', 2, 22], ['nightPot', 2, 16],
        ['arrow', 20, 4], ['torch', 10, 2], ['seed', 5, 3], ['rope', 5, 4], ['ladder', 8, 3],
        ['oakplank', 10, 2], ['bread', 3, 6], ['cookedmeat', 3, 12],
        ['iron', 5, 10], ['tin', 6, 8], ['copper', 8, 6], ['clay', 8, 2],
        ['waxe2', 1, 15], ['wsword', 1, 12], ['wpick', 1, 12],
        ['door', 2, 7], ['backpack', 1, 26], ['counter', 1, 9],
        ['petfood', 3, 9], ['egg', 1, 60], ['heart', 1, 45], ['star', 1, 40],
      ];
    }
  }
}

const ANIMAL_NAMES = { bunny: 'Заяц', deer: 'Олень', boar: 'Кабан', hen: 'Курица', fox: 'Лиса' };
class Animal {
  constructor(x, y, type) {
    this.name = ANIMAL_NAMES[type] || type;
    this.type = type; this.x = x; this.y = y;
    this.vx = 0; this.vy = 0; this.onGround = false;
    this.dir = Math.random() < 0.5 ? -1 : 1;
    this.timer = 1 + Math.random() * 3;
    this.anim = Math.random() * 6;
    this.hurtTimer = 0; this.flee = 0; this.dead = false;
    this.grazing = Math.random() < 0.4;
    const C = {
      bunny: { w: 0.62, h: 0.56, hp: 16, spd: 1.5, loot: [['meat', 1], ['fiber', 1]] },
      deer:  { w: 1.35, h: 1.15, hp: 42, spd: 2.2, loot: [['meat', 2], ['bone', 1]] },
      boar:  { w: 1.25, h: 0.85, hp: 55, spd: 1.3, loot: [['meat', 2], ['bone', 1]] },
      hen:   { w: 0.6, h: 0.62, hp: 14, spd: 1.1, loot: [['meat', 1], ['feather', 2]] },
      fox:   { w: 0.95, h: 0.66, hp: 30, spd: 1.9, loot: [['wolfPelt', 1], ['meat', 1]] },
    }[type];
    this.w = C.w * TILE; this.h = C.h * TILE; this.hp = C.hp; this.maxHp = C.hp; this.spd = C.spd; this.loot = C.loot;
  }
}

let ambientTime = 0;
function updateAmbient(dt) {
  if (typeof inventoryOpen !== 'undefined' && inventoryOpen) return;
  ambientTime += dt;
  if (ambientTime < 3.5) return;
  ambientTime = 0;
  // мягкий спавн животных у краёв экрана на поверхности
  if ((!network.session||network.host)&&animals.length < 26 && Math.random() < 0.5) {
    const side = Math.random() < 0.5 ? -1 : 1;
    const wx = player.x + side * (VW * 0.62 + 60);
    const tx = Math.floor(wx / TILE);
    if (tx > 4 && tx < WORLD_W - 4) {
      const ty = heightmap[tx];
      let surfaceOk = true;
      for (let dy = ty - 6; dy < ty; dy++) if (world[tx][dy] !== 0 && !BLOCKS[world[tx][dy]].leaves && world[tx][dy] !== 4 && world[tx][dy] !== 5) { surfaceOk = false; break; }
      const biome = biomes[tx] || 0;
      if (surfaceOk && world[tx][ty] !== 19 && world[tx][ty] !== 20) {
        const pool = biome === 0 ? ['bunny', 'deer', 'hen', 'fox'] : biome === 1 ? ['boar', 'hen', 'bunny'] : biome === 2 ? ['deer', 'boar', 'bunny'] : ['boar', 'hen', 'fox'];
        const t = pool[Math.floor(Math.random() * pool.length)];
        animals.push(new Animal((tx + 0.5) * TILE, (ty - 1.4) * TILE, t));
      }
    }
  }
  // бабочки/мотыльки днём на поверхности
  if (SETTINGS.part && gameTime > 0.28 && gameTime < 0.72 && Math.random() < 0.6) {
    const bx = player.x + (Math.random() - 0.5) * VW * 1.1, by = player.y - 20 - Math.random() * 70;
    addParticle(bx, by, ['#ffe680', '#ffb8e0', '#b8e0ff'][Math.floor(Math.random() * 3)], 1, 1.5);
  }
}

function updateAnimals(dt) {
  for (let i = animals.length - 1; i >= 0; i--) {
    const a = animals[i];
    if(network.session&&!network.host){interpolateActor(a,dt);a.anim+=dt*(2+Math.abs(a.vx)*3);continue}
    if (a.dead) {
      addParticle(a.x + a.w / 2, a.y + a.h / 2, '#d8c8a8', 8, 3);
      if(!a.claimed)for (const [lid, n] of a.loot) spawnDrop(lid, n, a.x + a.w / 2, a.y + a.h / 2);
      animals.splice(i, 1);
      continue;
    }
    if (a.hurtTimer > 0) a.hurtTimer -= dt;
    a.anim += dt * (2 + Math.abs(a.vx) * 3);
    const hunter=nearestHero(a),dx = a.x - hunter.x, dist = Math.abs(dx);
    if (dist < 150 && Math.abs(a.y - hunter.y) < 120) a.flee = 1.6;
    if (a.flee > 0) a.flee -= dt;
    a.timer -= dt;
    if (a.timer <= 0) { a.timer = 1.6 + Math.random() * 3.2; if (Math.random() < 0.5) { a.dir = Math.random() < 0.5 ? -1 : 1; a.grazing = false; } else a.grazing = true; }
    let targetVx = 0;
    if (a.flee > 0) { a.dir = dx > 0 ? 1 : -1; targetVx = a.dir * a.spd * 2.1; a.grazing = false; }
    else if (!a.grazing) targetVx = a.dir * a.spd;
    a.vx += (targetVx - a.vx) * 0.18;
    a.vy += GRAVITY; if (a.vy > 12) a.vy = 12;
    const beforeX = a.x;
    if (a.hopT > 0) a.hopT -= dt;
    if (Math.abs(a.vx) > 0.2) hopAhead(a, Math.sign(a.vx));
    collide(a, a.vx, 0);
    a.onGround = collide(a, 0, a.vy);
    if (Math.abs(a.x - beforeX) < 0.05 && Math.abs(a.vx) > 0.2 && !(a.hopT > 0)) { a.dir *= -1; a.vx = 0; }
    if (a.onGround && a.flee < 0 && Math.random() < 0.01) a.vy = -5.5;
    if (a.y > WORLD_H * TILE) { animals.splice(i, 1); continue; }
    // животное можно погладить: подходишь — оно радуется
    if (dist < 40 && Math.random() < 0.06) addParticle(a.x + a.w / 2, a.y - 6, '#ffd8ee', 1, 2);
  }
}

class Pet {
  constructor(x, y, type) {
    this.x = x; this.y = y;
    this.w = TILE * 0.7; this.h = TILE * 0.7;
    this.vx = 0; this.vy = 0;
    this.onGround = false;
    this.type = type;
    this.hp = 50;
    this.dmg = 5;
    this.attackCd = 0;
    this.animTimer = 0;
    if (type === 'cat') this.color = '#d4a574';
    else if (type === 'dog') this.color = '#8b5a2b';
    else if (type === 'bird') { this.color = '#4a8f3a'; this.flying = true; }
  }
}

// ============ ЧАСТИЦЫ ============
const particles = [];
const itemDrops = [];
// ===== РЫБАЛКА =====
const fishing = { active: false, x: 0, y: 0, vx: 0, vy: 0, inWater: false, wait: 0, bite: 0, bob: 0, nibble: 0, flight: 0 };
let catchFx = null;
const weatherParticles = [];
const fireflies = [];
const shootingStars = [];
const damageNumbers = [];

function addParticle(x, y, color, count = 5, spread = 4) {
  for (let i = 0; i < count; i++) {
    if (particles.length > 600) break;
    particles.push({
      x, y,
      vx: (Math.random() - 0.5) * spread,
      vy: (Math.random() - 0.5) * spread - 2,
      life: 30 + Math.random() * 20,
      color,
      size: 2 + Math.random() * 2,
    });
  }
}

function addDamageNumber(x, y, dmg, color = '#fff') {
  damageNumbers.push({ x, y, text: Math.floor(dmg).toString(), color, life: 50, vy: -2 });
}

// ============ ВВОД ============
const keys = {};
const heldKeys = new Map();
function releaseControls() {
  heldKeys.clear();
  for (const k in keys) delete keys[k];
  mouse.left = mouse.right = mouse.lp = mouse.rp = false;
}
addEventListener('blur', releaseControls);
document.addEventListener('visibilitychange', () => { if (document.hidden) releaseControls(); });
const mouse = { x: 0, y: 0, left: false, right: false, lp: false, rp: false };
let showMinimap = true;

const RU_MAP = { ф: 'a', ы: 's', в: 'd', ц: 'w', й: 'q', у: 'e', а: 'f', п: 'g', ь: 'm', р: 'h' };
let escGuard = 0;
addEventListener('keydown', e => {
  if (cutsceneActive||network.catching) return;
  if ((e.key || '').toLowerCase() === 'escape') { if (performance.now() < escGuard) return; escGuard = performance.now() + 220; }
  initAudio();
  let k = (e.key || '').toLowerCase();
  if (e.target.closest?.('input,textarea,select,[contenteditable=true]') && k !== 'escape') return;
  if (document.getElementById('menu').style.display !== 'none' || e.repeat) return;
  if (RU_MAP[k]) {
    if (!SETTINGS.ruKeys) return;
    k = RU_MAP[k];
  }
  if (!(creatorOpen || settingsOpen || shopOpen || chestOpen || benchOpen || invOpen)) {
    keys[k] = true;
    heldKeys.set(e.code || k, k);
    if ([' ', 'arrowup', 'arrowdown','arrowleft','arrowright'].includes(k)) e.preventDefault();
  }
  if (creatorOpen) { if (k === 'escape') finishCreator(); return; }
  if (settingsOpen) { if (k === 'escape'||e.code==='KeyP') closeSettings(); return; }
  if (shopOpen) { if (k === 'escape' || k === 'e' || RU_MAP[k] === 'e') closeMerchant(); return; }
  if (k === 'escape'||e.code==='KeyP') {
    if (chestOpen) closeChest();
    else if (benchOpen) closeBench();
    else if (invOpen) toggleInventory();
    else openSettings();
    return;
  }
  if(chestOpen||benchOpen||invOpen){
    if(k==='e'){if(chestOpen)closeChest();else if(benchOpen)closeBench();else toggleInventory()}
    return
  }
  if (k >= '1' && k <= '9') { player.hotbar = parseInt(k) - 1; player.mineTarget = null; player.mineProgress = 0; }
  if (k === 'e' || k === 'у') { if (chestOpen) closeChest(); else if (benchOpen) closeBench(); else if (!creatorOpen) toggleInventory(); }
  if (k === 'q' || k === 'й') dropItem();
  if (k === 'f' || k === 'а') useItem();
  if (k === 'g' || k === 'п') useHook();
  if (k === 'm' || k === 'ь') { showMinimap = !showMinimap; document.getElementById('minimapWrap').style.display = showMinimap ? 'block' : 'none'; }
  if (k === 'h' || k === 'р') { SETTINGS.showHint = !SETTINGS.showHint; saveSettings(); applySettings(); }
  if (k === '+' || k === '=') { const i = ZOOMS.indexOf(ZOOM); if (i < ZOOMS.length - 1) setZoom(ZOOMS[i + 1]); }
  if (k === '-' || k === '_') { const i = ZOOMS.indexOf(ZOOM); if (i > 0) setZoom(ZOOMS[i - 1]); }
  updateHotbar();
});
addEventListener('keyup', e => { const id = e.code || e.key.toLowerCase();
  const k = heldKeys.get(id) || RU_MAP[e.key.toLowerCase()] || e.key.toLowerCase();
  heldKeys.delete(id);
  keys[k] = [...heldKeys.values()].includes(k); });
canvas.addEventListener('mousemove', e => {
  const r = canvas.getBoundingClientRect();
  mouse.x = (e.clientX - r.left) / ZOOM;
  mouse.y = (e.clientY - r.top) / ZOOM;
});
canvas.addEventListener('mousedown', e => {
  if(cutsceneActive||settingsOpen||creatorOpen||shopOpen||chestOpen||benchOpen||invOpen||!$el('exChat').hidden)return
  canvas.focus({preventScroll:true});
  initAudio();
  e.preventDefault();
  if (e.button === 0) { mouse.left = true; mouse.lp = true; }
  if (e.button === 2) { mouse.right = true; mouse.rp = true; }
});
// ИСПРАВЛЕНО: отпускание кнопки за пределами холста больше не «залипает»
addEventListener('mouseup', e => {
  // v9: отпустили перетаскиваемую броню над слотом экипировки — надеваем
  if (e.button === 0 && dragItem && ITEMS[dragItem.id]?.armor) {
    const el = document.elementFromPoint(e.clientX, e.clientY)?.closest('.eq-slot');
    if (el) {
      const wantSlot = el.dataset.slot;
      const it = ITEMS[dragItem.id];
      if (it.armor === wantSlot) {
        const old = player.equipment[wantSlot];
        player.equipment[wantSlot] = { id: dragItem.id, count: 1, ...(dragItem.dura !== undefined ? { dura: dragItem.dura } : {}) };
        if (old) addToInventory(old.id, 1);
        dragItem = null; hideDragGhost();
        updateEquipmentUI(); updateInventoryUI(); updateHotbar();
        showMsg('🛡️ ' + it.name + ' надет');
        SFX.craft();
      } else { showMsg('Это не для этого слота'); }
      mouse.left = false; return;
    }
  }
  if (e.button === 0) { mouse.left = false; player.mineTarget = null; player.mineProgress = 0; }
  if (e.button === 2) mouse.right = false;
});
canvas.addEventListener('contextmenu', e => e.preventDefault());
canvas.addEventListener('wheel', e => {
  player.hotbar = (player.hotbar + (e.deltaY > 0 ? 1 : -1) + 9) % 9;
  player.mineTarget = null; player.mineProgress = 0;
  updateHotbar();
});

// ===== РЫБАЛКА: заброс, подсечка =====
function castRod(tx, ty) {
  const t = rodTipWorld();
  const dx = tx - t.x, dy = ty - t.y, dist = Math.min(Math.max(Math.hypot(dx, dy), TILE), 11 * TILE);
  const ang = Math.atan2(dy, dx), ex = t.x + Math.cos(ang) * dist, ey = t.y + Math.sin(ang) * dist;
  const G = 0.25, T = Math.max(16, Math.min(44, dist / 7));
  if (Math.abs(dx) > 4) player.facing = dx > 0 ? 1 : -1;
  const t2 = rodTipWorld();
  fishing.x = t2.x; fishing.y = t2.y;
  fishing.vx = (ex - t2.x) / T; fishing.vy = (ey - t2.y - 0.5 * G * T * T) / T;
  fishing.active = true; fishing.inWater = false; fishing.bite = 0; fishing.nibble = 0; fishing.bob = 0; fishing.flight = 0;
  fishing.wait = 3 + Math.random() * 5;
  SFX.cast();
}
function reelIn(caught, quiet) {
  if (caught) {
    const r = Math.random(), deep = fishing.y / TILE > WORLD_H * 0.5;
    let id = 'fish', n = 1, label = '🐟 Рыба на крючке!';
    if (r < 0.03) { id = 'goldfish'; n = 1; label = '✨ ЛЕГЕНДАРНЫЙ УЛОВ — ЗОЛОТАЯ РЫБА!'; }
    else if (r < (deep ? 0.1 : 0.07)) { id = 'diamond'; n = 1; label = '💎 НЕВЕРОЯТНО… Алмаз со дна!'; }
    else if (r < 0.13) { id = 'coin'; n = 3 + Math.floor(Math.random() * 6); label = '🪙 На крючке — чужие монеты!'; }
    else if (r < 0.22) { id = 'gel'; n = 2; label = '🟢 Вытащил какую-то липкую гадость'; }
    else if (r < (deep ? 0.32 : 0.28)) { id = 'ruby'; n = 1; label = '🔴 Глубинный рубин на крючке!'; }
    else if (r < 0.44) { id = 'fish'; n = 2; label = '🐟🐟 Поймал сразу две!'; }
    addToInventory(id, n);
    showMsg(label);
    SFX.splash(); setTimeout(() => SFX.pickup(), 120);
    damageHeldItem(1);
    addParticle(fishing.x, fishing.y, '#9fd4ff', 16, 5);
    catchFx = { id, x: fishing.x, y: fishing.y, t: 0 };
  } else if (!quiet) {
    showMsg(fishing.inWater ? '🎣 Пусто… Подсекай, когда над поплавком появится «!»' : '🎣 Леска смотана');
  }
  fishing.active = false;
  fishing.bite = 0;
  fishing.nibble = 0;
  fishing.inWater = false;
}
function canPlace(b, x, y) {
  const S = (a, c) => { const t = getBlock(a, c); return t !== 0 && BLOCKS[t]?.solid && !BLOCKS[t].liquid; };
  const sup = (a, c) => S(a, c) || [5, 39, 40, 41].includes(getBlock(a, c));
  const below = S(x, y + 1);
  if ([24, 25, 26, 35].includes(b)) return below;
  if (b === 28) return [1, 2].includes(getBlock(x, y + 1));
  if (b === 17) return below || getBlock(x, y + 1) === 17;
  if (b === 32 || b === 36) return S(x, y - 1) || getBlock(x, y - 1) === 32;
  if (b === 42 || b === 43) return below;
  if (b === 44) return S(x, y - 1) || [40, 41].includes(getBlock(x, y - 1)) || below || S(x - 1, y) || S(x + 1, y);
  if (b === 27) return below || S(x - 1, y) || S(x + 1, y) || S(x, y - 1) || [4, 40].includes(getBlock(x - 1, y)) || [4, 40].includes(getBlock(x + 1, y));
  if (b === 39) return sup(x, y + 1) || sup(x - 1, y) || sup(x + 1, y) || sup(x, y - 1);
  if (b === 60) return sup(x, y + 1) || sup(x - 1, y) || sup(x + 1, y);
  return sup(x, y + 1) || sup(x - 1, y) || sup(x + 1, y) || sup(x, y - 1);
}
function needsSupport(b, x, y) {
  const S = (a, c) => { const t = getBlock(a, c); return t !== 0 && BLOCKS[t]?.solid && !BLOCKS[t].liquid; };
  if ([24, 25, 26, 28, 29, 35, 42, 43].includes(b)) return !S(x, y + 1);
  if (b === 17) return !S(x, y + 1) && getBlock(x, y + 1) !== 17;
  if (b === 32) return !S(x, y - 1) && getBlock(x, y - 1) !== 32;
  if (b === 36) return !S(x, y - 1);
  if (b === 27) return !S(x, y + 1) && !S(x - 1, y) && !S(x + 1, y) && !S(x, y - 1) && ![4, 40].includes(getBlock(x - 1, y)) && ![4, 40].includes(getBlock(x + 1, y));
  if (b === 44) return !S(x, y - 1) && ![40, 41].includes(getBlock(x, y - 1)) && !S(x, y + 1) && !S(x - 1, y) && !S(x + 1, y);
  return false;
}
function spawnDrop(id, count, x, y, dura) {
  if (itemDrops.length < 150) {
    itemDrops.push({
      x: x - 8, y: y - 8,
      vx: (Math.random() - 0.5) * 2.6, vy: -2.6 - Math.random() * 2.2,
      w: 16, h: 16, id, count, age: 0.3, seed: Math.random() * 6.28, pop: 1, dura,
    });
    SFX.pop ? SFX.pop() : 0;
  } else addToInventory(id, count, dura);
}
// ИСПРАВЛЕНО: факелы, цветы, трава, лианы и т.п. больше не висят в воздухе, когда убрали опору
function breakUnsupported(x, y, depth = 0) {
  if (depth > 40) return;
  for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) {
    const nx = x + dx, ny = y + dy, b = getBlock(nx, ny);
    if (!b || b === 18 || !needsSupport(b, nx, ny)) continue;
    world[nx][ny] = 0; recordCell(nx,ny);
    for (const [id, n] of getBlockDrops(b)) spawnDrop(id, n, nx * TILE + TILE / 2, ny * TILE + TILE / 2);
    addParticle(nx * TILE + TILE / 2, ny * TILE + TILE / 2, BLOCKS[b].color || '#8a8', 5);
    breakUnsupported(nx, ny, depth + 1);
  }
}

// ============ ФИЗИКА ============
// КЛЮЧЕВАЯ ФИКСАЦИЯ: isSolid проверяет, является ли блок entity игроком
const TREEPASS = new Set([4, 5, 17, 24, 25, 26, 32, 36]);
// прыжок через препятствие 1–3 блока для животных и жителей
function hopAhead(e, dir) {
  if (!e.onGround || !dir || e.hopT > 0) return false;
  const fy = Math.floor((e.y + e.h - 1) / TILE), ax = Math.floor((e.x + (dir > 0 ? e.w + 2 : -2)) / TILE);
  let h = 0;
  if (isSolidFor(ax, fy, e)) { h = 1; while (h < 4 && isSolidFor(ax, fy - h, e)) h++; }
  if (!h || h > 3) return false;
  const rows = Math.ceil(e.h / TILE);
  for (let k = 1; k <= rows; k++) if (isSolidFor(ax, fy - h - k + 1, e)) return false;
  e.vy = -(3.6 + h * 1.25); e.hopT = 0.4;
  return true;
}
function isSolidFor(x, y, entity) {
  for(const box of sceneSolids){
    if(Math.abs(x+.5-box.x)<=box.w&&Math.abs(y+.5-box.y)<=box.h)return true;
  }
  if (x < 0 || x >= WORLD_W || y < 0 || y >= WORLD_H) return true;
  const b = world[x][y];
  const block = BLOCKS[b];
  if (!block) return false;
  if (block.door && doorOpen.has(x + ',' + y)) return false;
  if (!block.solid) return false;
  if (entity === player && block.playerPassable) return false;
  if (entity && entity !== player && TREEPASS.has(b)) return false;   // все существа проходят сквозь деревья
  return true;
}
function toggleDoor(x, y) {
  const b = world[x]?.[y];
  if (!BLOCKS[b]?.door) return;
  const cells = [[x, y]];
  const oy = b === 60 ? y - 1 : y + 1;
  if (BLOCKS[world[x]?.[oy]]?.door) cells.push([x, oy]);
  const willOpen = !doorOpen.has(x + ',' + y);
  for (const [cx, cy] of cells) {
    const k = cx + ',' + cy;
    if (willOpen) doorOpen.add(k); else doorOpen.delete(k);
    journal(['door',cx,cy,willOpen])
  }
  SFX.place();
  showMsg(willOpen ? '🚪 Дверь открыта' : '🚪 Дверь закрыта');
}
function waterCoverage(ent) {
  const x0 = Math.max(0, Math.floor(ent.x / TILE)), x1 = Math.min(WORLD_W - 1, Math.floor((ent.x + ent.w - 1) / TILE));
  const y0 = Math.max(0, Math.floor(ent.y / TILE)), y1 = Math.min(WORLD_H - 1, Math.floor((ent.y + ent.h - 1) / TILE));
  let n = 0, w = 0, lava = 0;
  for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) {
    n++;
    const b = world[x][y];
    if (b === 19) w++;
    else if (b === 20) lava++;
  }
  const hx = Math.floor((ent.x + ent.w / 2) / TILE);
  return { sub: n ? (w + lava) / n : 0, lava: lava > 0, head: world[hx]?.[y0] === 19 };
}
function losMostlyClear(x1, y1, x2, y2) {
  let blocked = 0;
  for (let i = 1; i <= 7; i++) {
    const x = Math.floor((x1 + (x2 - x1) * i / 8) / TILE);
    const y = Math.floor((y1 + (y2 - y1) * i / 8) / TILE);
    const b = getBlock(x, y);
    if (BLOCKS[b]?.solid && !BLOCKS[b].transparent && !BLOCKS[b].door) blocked++;
  }
  return blocked < 3;
}
function findClearSpawn(minDist, maxDist, tall) {
  const px = Math.floor((player.x + player.w / 2) / TILE);
  const py = Math.floor((player.y + player.h) / TILE);
  const need = tall || 3;
  for (let ttry = 0; ttry < 48; ttry++) {
    const dir = Math.random() < 0.5 ? -1 : 1;
    const x = px + dir * (minDist + Math.floor(Math.random() * Math.max(1, maxDist - minDist + 1)));
    if (x < 3 || x >= WORLD_W - 3) continue;
    for (let y = Math.min(WORLD_H - 2, py + 8); y >= Math.max(need + 1, py - 12); y--) {
      let open = true;
      for (let dy = 1; dy <= need; dy++) {
        const b = world[x][y - dy];
        if (b !== 0 && BLOCKS[b]?.solid && !BLOCKS[b].playerPassable) open = false;
      }
      const floor = world[x][y];
      if (open && BLOCKS[floor]?.solid && !BLOCKS[floor].liquid) return { x: x * TILE, y: (y - need) * TILE };
    }
  }
  return null;
}
function genAgarthans() {
  let n = 0, tries = 0;
  while (n < 16 && tries < 900) {
    tries++;
    const x = 30 + Math.floor(Math.random() * (WORLD_W - 60));
    const y = Math.floor(WORLD_H * 0.50 + Math.random() * WORLD_H * 0.38);
    if (y < 6 || y >= WORLD_H - 2) continue;
    if (!BLOCKS[world[x][y]]?.solid || BLOCKS[world[x][y]].liquid) continue;
    let air = true;
    for (let k = 1; k <= 4; k++) if (world[x][y - k] !== 0) air = false;
    if (!air) continue;
    npcs.push(new NPC(x * TILE + 4, y * TILE - TILE * 3.45, 'agarthan'));
    n++;
  }
}
function updateAgarthan(n, dt) {
  const dxv = player.x + player.w / 2 - (n.x + n.w / 2);
  const dyv = player.y + player.h * 0.45 - (n.y + n.h * 0.35);
  const dist = Math.hypot(dxv, dyv);
  if (n.attackCd > 0) n.attackCd -= dt;
  const see = dist < 540 && Math.abs(dyv) < 240 && losMostlyClear(n.x + n.w / 2, n.y + n.h * 0.22, player.x + player.w / 2, player.y + player.h * 0.35);
  if (see) {
    n.angry = true;
    if (!n.roar) { n.roar = true; showMsg('👁 Житель Агарты увидел тебя'); }
  }
  if (n.angry && dist > 900) n.angry = false;
  if (n.angry) {
    n.facing = dxv >= 0 ? 1 : -1;
    n.vx = Math.abs(dxv) > 26 ? n.facing * 4.35 : n.facing * 1.4;
    const aheadX = Math.floor((n.x + n.w / 2 + n.facing * 20) / TILE);
    const feetY = Math.floor((n.y + n.h - 6) / TILE);
    if (n.onGround && isSolidFor(aheadX, feetY, n)) n.vy = -6.4;
    if (n.attackCd <= 0 && Math.abs(dxv) < 46 && Math.abs(dyv) < 70) {
      n.attackCd = 0.7;
      damagePlayer(4);
      addParticle(player.x + player.w / 2, player.y + 12, '#9fdfff', 5, 2);
    }
  } else {
    n.wanderTimer -= dt;
    if (n.wanderTimer <= 0) { n.wanderTimer = 1.3 + Math.random() * 2.4; n.wanderDir = Math.random() < 0.5 ? -1 : 1; }
    n.vx = (n.wanderDir || 1) * 1.45;
    n.facing = n.vx >= 0 ? 1 : -1;
  }
  n.onGround = collide(n, n.vx, 0) || false;
  n.onGround = collide(n, 0, n.vy);
}
function getBlock(x, y) {
  if (x < 0 || x >= WORLD_W || y < 0 || y >= WORLD_H) return 18;
  return world[x][y];
}
function collide(entity, dx, dy) {
  entity.x += dx;
  const left = Math.floor((entity.x+1e-5) / TILE);
  const right = Math.floor((entity.x + entity.w - 1e-5) / TILE);
  const top = Math.floor(entity.y / TILE);
  const bottom = Math.floor((entity.y + entity.h - 1e-5) / TILE);
  for (let x = left; x <= right; x++) {
    for (let y = top; y <= bottom; y++) {
      if (isSolidFor(x, y, entity)) {
        if (dx > 0) entity.x = x * TILE - entity.w;
        else if (dx < 0) entity.x = (x + 1) * TILE;
      }
    }
  }
  entity.y += dy;
  const left2 = Math.floor(entity.x / TILE);
  const right2 = Math.floor((entity.x + entity.w - 1e-5) / TILE);
  const top2 = Math.floor(entity.y / TILE);
  const bottom2 = Math.floor((entity.y + entity.h - 0.00001) / TILE);
  let onGround = false;
  for (let x = left2; x <= right2; x++) {
    for (let y = top2; y <= bottom2; y++) {
      if (isSolidFor(x, y, entity)) {
        if (dy > 0) { entity.y = y * TILE - entity.h; onGround = true; entity.vy = 0; }
        else if (dy < 0) { entity.y = (y + 1) * TILE; entity.vy = 0; }
      }
    }
  }
  return onGround;
}

// ============ ОБНОВЛЕНИЕ ============
let gameTime = 0.3;
let dayCount = 1;
let lastTime = performance.now();
let invOpen = false;
// ===== ПОГОДА ===== (clear · rain · storm · snow · fog · leaves)
const WEATHER_DEFS = {
  clear:  { name: 'Ясно',     icon: '☀️' },
  rain:   { name: 'Дождь',    icon: '🌧️' },
  storm:  { name: 'Гроза',    icon: '⛈️' },
  snow:   { name: 'Снегопад', icon: '❄️' },
  fog:    { name: 'Туман',    icon: '🌫️' },
  leaves: { name: 'Листопад', icon: '🍂' },
};
let weather = 'clear';
let weatherTimer = 180;
let lightningFlash = 0;
let bossSpawnCooldown = 420;
let merchantSpawnCooldown = 30;
let shopOpen = false, shopNpc = null, shopTab = 'buy';
let settingsOpen = false, creatorOpen = false, cutsceneActive = false;

function toggleInventory() {
  releaseControls();
  invOpen = !invOpen;
  document.getElementById('inventory').style.display = invOpen ? 'block' : 'none';
  if (invOpen) updateInventoryUI(); else returnDragItem();
}

function useHook() {
  const held = player.inv[player.hotbar];
  if (!held || ITEMS[held.id]?.tool !== 'hook') return;
  if (player.hook && player.hook.active) {
    player.hook.active = false;
    player.hook = null;
    return;
  }
  const camX = player.x + player.w / 2 - VW / 2;
  const camY = player.y + player.h / 2 - VH / 2;
  const dx = mouse.x + camX - (player.x + player.w / 2);
  const dy = mouse.y + camY - (player.y + player.h / 2);
  const len = Math.hypot(dx, dy);
  if (len === 0) return;
  player.hook = {
    x: player.x + player.w / 2,
    y: player.y + player.h / 2,
    vx: dx / len * 15,
    vy: dy / len * 15,
    active: true,
    attached: false,
    life: 60,
  };
}

function useItem() {
  const slot = player.inv[player.hotbar];
  if (!slot) return;
  const item = ITEMS[slot.id];
  if (!item) return;
  const consume = () => {
    slot.count--;
    if (slot.count <= 0) player.inv[player.hotbar] = null;
    updateHotbar();
  };
  if (item.use === 'fullheal') {
    player.hp = player.maxHp; player.food = player.maxFood;
    consume(); showMsg('✨ Золотая рыба! Вы как новенький — полностью исцелены!'); SFX.levelup(); addParticle(player.x + player.w / 2, player.y, '#f5d76e', 14, 6);
  } else if (item.food) {
    player.food = Math.min(player.maxFood, player.food + item.food);
    consume(); showMsg('🍖 +' + item.food + ' еды'); SFX.pickup();
  } else if (item.use === 'heal') {
    player.hp = Math.min(player.maxHp, player.hp + item.value);
    consume(); showMsg('❤️ +' + item.value + ' HP'); SFX.pickup();
  } else if (item.use === 'speed') {
    player.buffs.speed = item.value; consume(); showMsg('⚡ Скорость!'); SFX.pickup();
  } else if (item.use === 'strength') {
    player.buffs.strength = item.value; consume(); showMsg('💪 Сила!'); SFX.pickup();
  } else if (item.use === 'night') {
    player.buffs.night = item.value; consume(); showMsg('🌙 Ночное зрение!'); SFX.pickup();
  } else if (item.use === 'jump') {
    player.buffs.jump = item.value; consume(); showMsg('🦘 Супер-прыжок!'); SFX.pickup();
  } else if (item.use === 'doublejump') {
    player.buffs.doublejump = item.value; consume(); showMsg('🦘🦘 Двойной прыжок!'); SFX.pickup();
  } else if (item.use === 'maxhp') {
    player.maxHp += item.value; player.hp += item.value;
    consume(); showMsg('❤️ Макс. HP +' + item.value); SFX.levelup();
  } else if (item.use === 'maxmana') {
    player.maxMana += item.value; player.mana += item.value;
    consume(); showMsg('✨ Макс. маны +' + item.value); SFX.levelup();
  } else if (item.use === 'pet') {
    for (const p of pets) {
      if (Math.hypot(p.x - player.x, p.y - player.y) < 100) {
        p.hp = Math.min(50, p.hp + 20);
        consume(); showMsg('🐾 Питомец накормлен!'); return;
      }
    }
    showMsg('Нет питомца рядом');
  } else if (item.use === 'summon') {
    if (pets.length < 3) {
      const types = ['cat', 'dog', 'bird'];
      const t = types[Math.floor(Math.random() * types.length)];
      pets.push(new Pet(player.x + 30, player.y, t));
      consume(); showMsg('🐾 Призван питомец: ' + t); unlock('pet');
    } else showMsg('Максимум 3 питомца');
  } else if (item.armor) {
    const slotName = item.armor;
    const old = player.equipment[slotName];
    player.equipment[slotName] = { id: slot.id, count: 1 };
    slot.count = 0; player.inv[player.hotbar] = null;
    if (old) addToInventory(old.id, old.count);
    updateHotbar(); updateEquipmentUI();
    showMsg('🛡️ ' + item.name + ' экипирован'); SFX.craft();
  }
}

// ============================================================
//  v8: ТЕЧЕНИЕ ВОДЫ — разливается за блоки, но без «бесконечного источника»
// ============================================================
let wlz = null;
function initWaterLevels() {
  wlz = new Uint8Array(WORLD_W * WORLD_H);
  for (let x = 0; x < WORLD_W; x++) for (let y = 0; y < WORLD_H; y++) if (world[x][y] === 19) wlz[x * WORLD_H + y] = 8;
}
function setWater(x, y, lv) { if (world[x][y] !== 19) { world[x][y] = 19; mmChange(x,y); } wlz[x * WORLD_H + y] = lv; }
function clearWater(x, y) { world[x][y] = 0; mmChange(x,y); wlz[x * WORLD_H + y] = 0; }
const flowPairs = [];
function updateWater(dt) {
  if (!wlz) return;
  const ptx = Math.floor((player.x + player.w / 2) / TILE), pty = Math.floor((player.y + player.h / 2) / TILE);
  const RX = 30, RY = 22;
  const x0 = Math.max(1, ptx - RX), x1 = Math.min(WORLD_W - 2, ptx + RX);
  const y0 = Math.max(1, pty - RY), y1 = Math.min(WORLD_H - 2, pty + RY);
  // наполняем океан по краям карты (он бесконечный по задумке)
  for (let k = 0; k < 6; k++) {
    const ox = Math.random() < 0.5 ? 1 + Math.floor(Math.random() * 44) : WORLD_W - 2 - Math.floor(Math.random() * 44);
    const oy = Math.floor(WORLD_H * 0.24 + Math.random() * WORLD_H * 0.74);
    const b = world[ox][oy];
    if ((b === 0 || (BLOCKS[b] && !BLOCKS[b].solid && !BLOCKS[b].liquid)) && world[ox][oy + 1] === 19) setWater(ox, oy, 8);
  }
  let budget = 300;
  while (budget-- > 0) {
    const x = x0 + Math.floor(Math.random() * (x1 - x0 + 1));
    const y = y0 + Math.floor(Math.random() * (y1 - y0 + 1));
    if (world[x][y] !== 19) continue;
    const L = wlz[x * WORLD_H + y] || 8;
    const below = world[x][y + 1];
    const bBlock = BLOCKS[below];
    const canEnter = (t) => t === 0 || (BLOCKS[t] && !BLOCKS[t].solid && !BLOCKS[t].liquid && !BLOCKS[t].decor && t !== 32 && t !== 39 && t !== 44 && t !== 42);
    if (canEnter(below)) {
      if (!BLOCKS[below]?.decor) { world[x][y] = 0; wlz[x * WORLD_H + y] = 0; }
      setWater(x, y + 1, L);
      if (Math.random() < 0.25) addParticle(x * TILE + 16, (y + 1) * TILE + 4, '#9fd4ff', 1, 1.5);
      continue;
    }
    if (L <= 1) continue;                    // ручеёк иссяк — дальше не течёт (нет бесконечного разлива)
    for (const dx of [-1, 1]) {
      const nx = x + dx;
      if (nx < 1 || nx >= WORLD_W - 1) continue;
      const t = world[nx][y];
      if (canvas && t === 0 && Math.random() < 0.5) setWater(nx, y, L - 1);
    }
  }
}

// ============================================================
//  v8: ПАДАЮЩИЕ ДЕРЕВЬЯ — при срубании ствол валится, остаётся пень
// ============================================================
const fallingTrees = [];
function startTreeFall(x, y, dir) {
  // ищем основание ствола
  let baseY = y; while (baseY + 1 < WORLD_H - 2 && world[x][baseY + 1] === 4) baseY++;
  let topY = y; while (topY - 1 > 1 && world[x][topY - 1] === 4) topY--;
  const cells = [];
  for (let yy = topY; yy <= baseY; yy++) { if (world[x][yy] === 4) { cells.push({ x, y: yy, b: 4 }); world[x][yy] = 0; recordCell(x,yy); } }
  // v9: листва ИМЕННО этого дерева (связная от ствола), а не соседнего
  {
    const seen = new Set(); const queue = [];
    for (let yy = topY; yy <= baseY; yy++) {
      for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
        const lx = x + dx, ly = yy + dy;
        if (lx < 1 || lx >= WORLD_W - 1 || ly < 1 || ly >= WORLD_H - 1) continue;
        if (world[lx][ly] === 5 && !seen.has(lx + ',' + ly)) { seen.add(lx + ',' + ly); queue.push([lx, ly]); }
      }
    }
    // листва, «висящая» над стволом (крона)
    for (let dy = -8; dy <= 0; dy++) for (let dx = -1; dx <= 1; dx++) {
      const lx = x + dx, ly = topY + dy;
      if (lx < 1 || lx >= WORLD_W - 1 || ly < 1 || ly >= WORLD_H - 1) continue;
      if (world[lx][ly] === 5 && !seen.has(lx + ',' + ly)) { seen.add(lx + ',' + ly); queue.push([lx, ly]); }
    }
    let guard = 0;
    while (queue.length && guard++ < 220) {
      const [lx, ly] = queue.shift();
      if (Math.abs(lx - x) > 7 || ly < topY - 9 || ly > baseY) continue;
      cells.push({ x: lx, y: ly, b: 5 });
      world[lx][ly] = 0; recordCell(lx,ly);
      for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
        const nx2 = lx + dx, ny2 = ly + dy, k = nx2 + ',' + ny2;
        if (nx2 < 1 || nx2 >= WORLD_W - 1 || ny2 < 1 || ny2 >= WORLD_H - 1) continue;
        if (world[nx2][ny2] === 5 && !seen.has(k)) { seen.add(k); queue.push([nx2, ny2]); }
      }
    }
  }
  if (cells.length === 0) return;
  fallingTrees.push({ cells, bx: x, by: baseY, dir: dir || (Math.random() < 0.5 ? -1 : 1), t: 0, dur: 1.15 });
  // пенёк (если место не занято другой постройкой)
  if (world[x][baseY] === 0) {world[x][baseY] = 55; recordCell(x,baseY);}
  SFX.break(); SFX.break();
  shakeCamera(2.4);
  for (let i = 0; i < 12; i++) addParticle(x * TILE + 16, baseY * TILE + 20 - i * 24, '#7a5028', 2, 4);
}
function updateFallingTrees(dt) {
  for (let i = fallingTrees.length - 1; i >= 0; i--) {
    const tf = fallingTrees[i];
    tf.t = Math.min(1, tf.t + dt / tf.dur);
    if (tf.t < 1) continue;
    // дерево упало: щепки, листья и дроп
    const cx0 = tf.cells.reduce((s, c) => s + c.x, 0) / tf.cells.length;
    for (const c of tf.cells) {
      if (c.b === 4 && Math.random() < 0.55) spawnDrop('wood', 1, c.x * TILE + 16, c.y * TILE + 16);
      else if (c.b === 5 && Math.random() < 0.16) spawnDrop(Math.random() < 0.45 ? 'apple' : Math.random() < 0.5 ? 'seed' : 'fiber', 1, c.x * TILE + 16, c.y * TILE + 16);
      if (Math.random() < 0.4) addParticle(c.x * TILE + 16, c.y * TILE + 16, c.b === 5 ? '#4aa032' : '#8a5a2e', 2, 3);
    }
    shakeCamera(1.6);
    fallingTrees.splice(i, 1);
  }
}
function drawFallingTrees(camX, camY) {
  for (const tf of fallingTrees) {
    const a = (tf.dir > 0 ? 1 : -1) * tf.t * tf.t * (Math.PI / 2) * 0.96;
    const ox = tf.bx * TILE + TILE / 2 - camX, oy = tf.by * TILE + TILE - camY;
    ctx.save(); ctx.translate(ox, oy); ctx.rotate(a); ctx.translate(-ox, -oy);
    const fallenLeaves = [];
    for (const c of tf.cells) {
      const px = c.x * TILE - camX, py = c.y * TILE - camY;
      if (px < -60 || px > VW + 60 || py < -60 || py > VH + 60) continue;
      if (c.b === 4) ctx.drawImage(tileTex(4, c.x, c.y, 0), px, py);
      else fallenLeaves.push([c.x, c.y]);
    }
    if (fallenLeaves.length) {
      const crown = canopyFor(fallenLeaves);
      ctx.globalAlpha = 0.96;
      ctx.drawImage(crown.cv, crown.minX * TILE - camX - crown.pad, crown.minY * TILE - camY - crown.pad);
      ctx.globalAlpha = 1;
    }
    ctx.restore();
  }
}

// ============================================================
//  v8: СБОР РЕСУРСОВ НА ЗЕМЛЕ (веточки, волокно, кремень...)
// ============================================================
// Находки больше не появляются сами на земле: волокно, лепестки, веточки и яблоки
// добываются рубкой, сбором травы и цветов и сразу попадают в инвентарь при подборе.
function trySpawnGather() {}

let physicsAcc = 0, physSteps = 0, waterTick = 0;
const FIST = { dmg: 4, reach: 66, speed: 0.26, fist: true };
function combatStats(heldItem) {
  if (heldItem?.tool === 'sword' || heldItem?.tool === 'axe') {
    return { dmg: heldItem.dmg || 6, reach: Math.max(heldItem.reach || 48, 52), speed: heldItem.speed || 0.35, ls: heldItem.ls, glow: heldItem.glow, wear: true, fist: false };
  }
  if (heldItem?.tool === 'pick') {
    return { dmg: heldItem.dmg || 3, reach: 52, speed: 0.38, wear: true, fist: false };
  }
  if (heldItem && ['bow', 'staff', 'gun', 'rod', 'hook'].includes(heldItem.tool)) return null;
  return FIST;
}
function cursorHitsEntity(ent, mx, my, reach) {
  if (!ent || ent.dead) return false;
  const pad = 14;
  if (mx >= ent.x - pad && mx <= ent.x + ent.w + pad && my >= ent.y - pad && my <= ent.y + ent.h + pad) return true;
  const cx = ent.x + ent.w / 2, cy = ent.y + ent.h / 2;
  if (Math.hypot(cx - mx, cy - my) < reach) return true;
  const px = player.x + player.w / 2, py = player.y + player.h * 0.45;
  if (Math.hypot(cx - px, cy - py) > reach + Math.max(ent.w, ent.h) * 0.6 + 12) return false;
  const aim = Math.atan2(my - py, mx - px), to = Math.atan2(cy - py, cx - px);
  let dAng = Math.abs(aim - to); if (dAng > Math.PI) dAng = Math.PI * 2 - dAng;
  return dAng < 1.02;
}
function meleeTargetNear(mx, my, reach) {
  for (const e of enemies) if (cursorHitsEntity(e, mx, my, reach)) return true;
  for (const n of npcs) if (!n.dead && (n.type === 'villager' || n.type === 'agarthan') && cursorHitsEntity(n, mx, my, reach + (n.type === 'agarthan' ? 20 : 0))) return true;
  for (const a of animals) if (cursorHitsEntity(a, mx, my, reach)) return true;
  return false;
}
function resolveMineTile(mx, my) {
  let tx = Math.floor(mx / TILE), ty = Math.floor(my / TILE);
  const here = world[tx]?.[ty] || 0;
  if (here && !BLOCKS[here]?.liquid && here !== 18) return { tx, ty, block: here };
  let best = null, bestD = 12;
  for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
    const x = tx + dx, y = ty + dy;
    if (x < 0 || y < 0 || x >= WORLD_W || y >= WORLD_H) continue;
    const b = world[x][y];
    if (!b || BLOCKS[b]?.liquid || b === 18) continue;
    const rx = Math.max(x * TILE, Math.min(mx, x * TILE + TILE));
    const ry = Math.max(y * TILE, Math.min(my, y * TILE + TILE));
    const edge = Math.hypot(mx - rx, my - ry);
    if (edge < bestD) { bestD = edge; best = { tx: x, ty: y, block: b }; }
  }
  return best || { tx, ty, block: here };
}
function minePowerFor(heldItem, block) {
  const isPick = heldItem?.tool === 'pick', isAxe = heldItem?.tool === 'axe';
  const woody = block === 4 || block === 5 || block === 12 || block === 38 || block === 45;
  const rocky = block === 3 || BLOCKS[block].ore || [6, 7, 8, 9, 10, 11, 30, 31, 37, 56, 57, 58, 59, 46, 47, 48].includes(block);
  if (isPick) return rocky ? heldItem.power : Math.max(1.4, heldItem.power * 0.85);
  if (isAxe) {
    if (woody) return (heldItem.axe || 4) * 1.6;
    if (rocky) return Math.max(1, (heldItem.axe || 4) * 0.3);
    return Math.max(1.6, (heldItem.axe || 4) * 0.55);
  }
  if (heldItem?.tool === 'sword') return woody ? 1.2 : rocky ? 0.92 : 1.08;
  return woody ? 1.82 : rocky ? 0.98 : 1.48;
}
function performMelee(stats, worldMX, worldMY) {
  player.comboCount++;
  player.comboTimer = 0.8;
  const comboMult = 1 + Math.min(player.comboCount * 0.15, 0.6);
  player.attackCooldown = stats.speed;
  player.punchAt = performance.now();
  const reach2 = stats.reach;
  const str = player.buffs.strength > 0 ? player.buffs.strength : 0;
  let hit = false;
  for (const e of enemies) {
    if (!cursorHitsEntity(e, worldMX, worldMY, reach2)) continue;
    const dmg = (stats.dmg + str) * comboMult;
    damageEnemy(e, dmg);
    if (stats.ls) player.hp = Math.min(player.maxHp, player.hp + dmg * stats.ls);
    if (stats.glow) addParticle(e.x + e.w / 2, e.y + e.h / 2, stats.glow, 6, 5);
    if (stats.fist) { e.vx *= 1.18; addParticle(e.x + e.w / 2, e.y + e.h / 2, '#ffe7c2', 8, 5); }
    hit = true;
  }
  for (const n of npcs) {
    if (n.dead || (n.type !== 'villager' && n.type !== 'agarthan')) continue;
    if (!cursorHitsEntity(n, worldMX, worldMY, reach2 + (n.type === 'agarthan' ? 20 : 0))) continue;
    const hitD = (stats.dmg + str) * comboMult;
    const nx3 = n.x + n.w / 2, ny3 = n.y + n.h / 2;
    if (network.session && !network.host) { if (n.netId) enqueue(['hit', n.netId, hitD, 'npc']); hit = true; continue; }
    n.hp -= hitD;
    n.hurtTimer = 0.3; n.angry = true;
    n.vx = Math.sign(n.x - player.x || 1) * (stats.fist ? 4.2 : 3.2);
    addDamageNumber(nx3, n.y, Math.round(hitD), '#ffe9a0');
    addParticle(nx3, ny3, n.type === 'agarthan' ? '#cfefff' : '#ffc0a0', 7, 4);
    if (n.type === 'agarthan') {
      if (n.hp <= 0) {
        n.dead = true;
        spawnDrop('coin', 8 + Math.floor(Math.random() * 10), nx3, ny3);
        spawnDrop('magicDust', 1 + Math.floor(Math.random() * 2), nx3, ny3 - 8);
        if (Math.random() < 0.35) spawnDrop('backpack', 1, nx3, ny3 - 12);
        gainXP(24);
        showMsg('Житель Агарты пал');
      }
    } else {
      showMsg('🚨 ' + n.name + ' (' + n.job + ') в ярости!');
      if (n.hp <= 0) { n.dead = true; for (const [lid, cnt] of [['coin', 2 + Math.floor(Math.random() * 6)], ['bread', 1]]) spawnDrop(lid, cnt, nx3, ny3); gainXP(8); }
    }
    hit = true;
  }
  for (const a of animals) {
    if (!cursorHitsEntity(a, worldMX, worldMY, reach2)) continue;
    const ax2 = a.x + a.w / 2, ay2 = a.y + a.h / 2;
    const hitD = (stats.dmg + str) * comboMult;
    if (network.session && !network.host) { if (a.netId) enqueue(['hit', a.netId, hitD, 'animal']); hit = true; continue; }
    a.hp -= hitD;
    a.hurtTimer = 0.25; a.flee = 2.5; a.vx = Math.sign(a.x - player.x) * (stats.fist ? 3.6 : 3); a.vy = -3;
    addDamageNumber(ax2, a.y, Math.round(hitD), '#ffe9a0');
    addParticle(ax2, ay2, '#ffd8c8', 6, 4);
    if (a.hp <= 0) { a.dead = true; gainXP(4); }
    hit = true;
  }
  if (hit) {
    (stats.fist ? SFX.punch : SFX.sword)();
    if (stats.wear) damageHeldItem(1);
    shakeCamera(stats.fist ? 1.5 : 1.1);
  } else if (stats.fist) {
    SFX.punch();
    addParticle(worldMX, worldMY, '#f0d2b0', 3, 2);
  }
  if (player.comboCount > 1) addDamageNumber(player.x + player.w / 2, player.y - 10, player.comboCount, '#ffcc00');
  return hit;
}
function update(dt) {
  // ===== v10: фиксированный шаг 60 Гц — скорость одинакова на 60/144/240 Гц =====
  physicsAcc += dt;
  const MAX_STEPS = 4;
  let steps = 0;
  while (physicsAcc >= 1 / STEP_HZ && steps < MAX_STEPS) {
    physicsStep(1 / STEP_HZ);
    physicsAcc -= 1 / STEP_HZ;
    steps++;
  }
  if (steps === MAX_STEPS) physicsAcc = 0;
  physSteps = steps;
  updateAfterPhysics(dt);
}

// v10: величины, которые завязаны на «кадр» (частицы, снаряды, анимации) — перевод в реальное время
let FR_ACC = 0, FR_DT = 1 / 60;
function physicsStep(sdt) {
  const dt = sdt * FRAME_CAL;
  FR_ACC += sdt;
  FR_DT = FR_ACC; FR_ACC = 0;                 // реальный dt шага (1/60)
  const FRAMES = dt * 120;                    // сколько «эталонных 120Гц-кадров» в этом шаге

  gameTime += dt / DAY_LENGTH;
  if (gameTime >= 1) { gameTime -= 1; dayCount++; showMsg('🌅 Наступил день ' + dayCount + '!'); }

  weatherTimer -= dt;
  if (weatherTimer <= 0 && (!network.session||network.host)) {
    const r = Math.random();
    if (r < 0.53) weather = 'clear';
    else if (r < 0.67) weather = 'rain';
    else if (r < 0.74) weather = 'storm';
    else if (r < 0.82) weather = 'snow';
    else if (r < 0.92) weather = 'fog';
    else weather = 'leaves';
    weatherTimer = 160 + Math.random() * 180;
    if (weather !== 'clear') showMsg(WEATHER_DEFS[weather].icon + ' Погода меняется: ' + WEATHER_DEFS[weather].name);
  }
  const wSpan = VW * 1.5;
  if (weather === 'rain' || weather === 'storm') {
    const heavy = weather === 'storm';
    const rainCap = heavy ? 96 : 56;
    const rainN = weatherParticles.length < rainCap ? (heavy ? 3 : 1) : 0;
    for (let i = 0; i < rainN; i++) {
      weatherParticles.push({
        kind: 'rain',
        x: player.x + (Math.random() - 0.5) * wSpan,
        y: player.y - VH / 2,
        vx: heavy ? -2.6 : -1, vy: heavy ? 11 + Math.random() * 5 : 8 + Math.random() * 4, life: 110,
      });
    }
    if (heavy && Math.random() < 0.012) lightningFlash = 0.35;
    else if (!heavy && Math.random() < 0.001) lightningFlash = 0.3;
  } else if (weather === 'snow') {
    if (weatherParticles.length < 72) for (let i = 0; i < 1; i++) {
      weatherParticles.push({
        kind: 'snow',
        x: player.x + (Math.random() - 0.5) * wSpan,
        y: player.y - VH / 2,
        vx: (Math.random() - 0.5) * 1.2, vy: 1.1 + Math.random() * 1.1, life: 340, phase: Math.random() * 6.28,
      });
    }
  } else if (weather === 'leaves' && player.y / TILE < (heightmap[Math.floor(player.x / TILE)] || 0) + 5) {
    if (weatherParticles.length < 36) weatherParticles.push({
      kind: 'leaf',
      x: player.x + (Math.random() - 0.5) * wSpan,
      y: player.y - VH / 2 - 30,
      vx: (Math.random() - 0.5) * 1.8, vy: 0.9 + Math.random() * 0.9, life: 280, phase: Math.random() * 6.28, hue: Math.random(),
    });
  }
  if (lightningFlash > 0) lightningFlash -= dt;

  if ((gameTime < 0.25 || gameTime > 0.75) && fireflies.length < 20 && Math.random() < 0.05) {
    fireflies.push({
      x: player.x + (Math.random() - 0.5) * VW,
      y: player.y + (Math.random() - 0.5) * VH,
      vx: (Math.random() - 0.5) * 0.5, vy: (Math.random() - 0.5) * 0.5,
      life: 300 + Math.random() * 200, phase: Math.random() * Math.PI * 2,
    });
  }
  if ((gameTime < 0.25 || gameTime > 0.75) && Math.random() < 0.003) {
    shootingStars.push({
      x: player.x + (Math.random() - 0.5) * VW,
      y: player.y - VH / 2,
      vx: 8 + Math.random() * 4, vy: 4 + Math.random() * 2, life: 60,
    });
  }

  for (const k in player.buffs) if (player.buffs[k] > 0) player.buffs[k] -= dt;
  player.mana = Math.min(player.maxMana, player.mana + dt * 2);
  if (player.comboTimer > 0) player.comboTimer -= dt;
  else player.comboCount = 0;

  // ===== v10: ДВИЖЕНИЕ КАК В MINECRAFT =====
  const tx = Math.floor((player.x + player.w / 2) / TILE);
  const ty = Math.floor((player.y + player.h) / TILE);
  const tMid = getBlock(tx, Math.floor((player.y + player.h / 2) / TILE)), tTop = getBlock(tx, Math.floor((player.y + player.h * 0.2) / TILE)), tFeet = getBlock(tx, Math.floor((player.y + player.h - 3) / TILE));
  const cov = waterCoverage(player);
  const inWater = cov.sub >= 0.38;
  const inLava = cov.lava || tMid === 20 || tFeet === 20;
  const onLadder = tMid === 39 || tTop === 39 || tFeet === 39;
  const inVineNow = tMid === 32 || tTop === 32 || onLadder;
  const kUp = !player.dead && (keys['w'] || keys['arrowup'] || keys[' '] || keys['ц']);
  const kDown = !player.dead && (keys['s'] || keys['arrowdown'] || keys['ы']);
  const kSprint = !!keys['shift'] && kUp !== undefined;
  const kLeft = !player.dead && (keys['a'] || keys['arrowleft'] || keys['ф']);
  const kRight = !player.dead && (keys['d'] || keys['arrowright'] || keys['в']);
  // скорость: ходьба MC, в воде режется, зелье скорости бонус, снег чуть тормозит
  let speed = MOVE_SPEED * (player.buffs.speed > 0 ? 1.35 : 1) * (weather === 'snow' ? 0.96 : 1);
  if (keys['shift'] && (kLeft || kRight)) speed *= SPRINT_MULT;
  const onIce = getBlock(tx, ty) === 16;
  // в воде/лаве — плавно, без «дёрганья»
  if (inWater || inLava) speed *= SWIM_HORIZ;
  // ----- корка льда: стоим на воде с коркой = твёрдая поверхность -----
  // флаг «только что провалился» живёт 1.1 c
  if (player.iceDropping && performance.now() - player.iceDropping > 1100) player.iceDropping = 0;
  const onCrust = player.iceDropping ? false : crustUnderPlayer();      // пересчёт каждый шаг
  player.onCrust = onCrust;
  player.inWater = inWater && !onCrust;
  // ускорение: на земле резкое (как в MC), в воздухе мягче, на льду инерция
  let accel;
  if (player.onGround) accel = onIce ? 0.09 : 0.34;
  else accel = inWater ? 0.16 : 0.2;
  let mx = 0;
  if (kLeft) { mx = -speed; player.facing = -1; }
  if (kRight) { mx = speed; player.facing = 1; }
  if (mx && player.vx * mx < 0 && player.onGround && !onIce) accel = 0.6;      // быстрый разворот без «скольжения»
  if (mx && Math.abs(player.vx) < 1.1 && player.onGround) accel = Math.max(accel, 0.5);   // чёткий старт с места
  player.vx += (mx - player.vx) * Math.min(1, accel * (inWater ? 0.9 : 1));
  if (Math.abs(player.vx) < 0.05) player.vx = 0;
  if (!kLeft && !kRight && player.onGround && !onIce) player.vx *= 0.62;       // остановка без проскальзывания
  const dirx = kRight ? 1 : kLeft ? -1 : 0;
  player.coyote = player.onGround ? 0.11 : Math.max(0, (player.coyote || 0) - dt);
  player.waterLock = Math.max(0, (player.waterLock || 0) - dt);
  // бег в воздухе сохраняется, но чуть глушится
  if (!player.onGround && !inWater) player.vx *= 0.995;

  // шаг привязан к пройденному пути, иначе ноги скользят
  const movingGround = Math.abs(player.vx) > 0.16 && player.onGround && !inWater;
  if (movingGround) player.gait = (player.gait || 0) + Math.abs(player.vx) * 0.105;   // шаг привязан к пройденному пути
  else if (player.climbing && (kUp || kDown)) player.gait = (player.gait || 0) + dt * 8;
  else {
    const g = player.gait || 0;
    player.gait = g + Math.sin(-g) * 0.45;
  }
  if (inWater) player.swimPhase = (player.swimPhase || 0) + dt * (6 + Math.hypot(player.vx, player.vy) * 2.4);
  player.walkFrame = 0;
  player.climbing = inVineNow && !player.onGround;
  player.sprinting = !!(kSprint && (kLeft || kRight) && player.onGround);
  if (onCrust && player.vy >= 0) {
    const tyc = Math.floor((player.y + player.h + 2) / TILE);
    player.y = tyc * TILE - player.h;   // встаём ровно на поверхность корки
    player.vy = 0; player.onGround = true;
  }
  if (onCrust && (kLeft || kRight)) player.vx *= 0.985;

  // ----- гравитация и плавание -----
  if (inWater && !onCrust) {
    const lift = 0.20 + cov.sub * 0.14;
    player.vy += GRAVITY - lift;
    player.vy *= 0.84;
    if (kUp) player.vy -= 0.36;
    if (kDown) player.vy += 0.40;
    player.vy = Math.max(-3.5, Math.min(3.05, player.vy));
    // выпрыгивание: у поверхности — полноценный прыжок, у берега — запрыгивание на уступ
    let hop = 0;
    if (!player.waterLock) {
      if (kUp && !cov.head) hop = JUMP_VEL * 1.1;
      else if (dirx && player.hitWall && !isSolidFor(tx + dirx, Math.floor(player.y / TILE), player) && !isSolidFor(tx + dirx, Math.floor(player.y / TILE) - 1, player)) hop = JUMP_VEL * 1.18;
    }
    if (hop) {
      player.vy = hop; player.waterLock = 0.35; player.jumpHold = 0.12; player.vx += dirx * 0.9;
      SFX.jump(); addParticle(player.x + player.w / 2, player.y + player.h * 0.6, '#d7f3ff', 14, 3.2);
    }
    player.jumpsLeft = 1;
  } else {
    player.vy += player.climbing ? GRAVITY * 0.4 : GRAVITY;
    if (player.vy > MAX_FALL) player.vy = MAX_FALL;
  }

  // ----- прыжок -----
  const jumpPower = player.buffs.jump > 0 ? JUMP_VEL * 1.12 : JUMP_VEL;
  player.jumpHold = Math.max(0, (player.jumpHold || 0) - dt);
  if (inWater && !onCrust) {
    // вертикаль задаёт плавучесть выше
  } else if (player.climbing) {
    if (kUp) player.vy = -3.1; else if (kDown) player.vy = 3; else player.vy = onLadder ? 0 : Math.min(player.vy, 1.1);
    player.jumpsLeft = player.buffs.doublejump > 0 ? 1 : 0;
  } else if (kUp) {
    if (player.onGround || player.coyote > 0) {
      player.coyote = 0;
      player.vy = jumpPower;
      player.jumpHold = 0.13;
      player.jumpsLeft = player.buffs.doublejump > 0 ? 1 : 0;
      SFX.jump();
      addParticle(player.x + player.w / 2, player.y + player.h, '#b8a890', 4, 2);
    } else if (player.jumpsLeft > 0 && player.vy > -4 && !player.jumpUsed) {
      player.vy = jumpPower * 0.92;
      player.jumpsLeft--;
      player.jumpUsed = true;
      SFX.jump();
      addParticle(player.x + player.w / 2, player.y + player.h, '#c080ff', 8, 3);
    }
  }
  // переменная высота прыжка (как в MC): отпустил W — полёт короче
  // прыжок всегда полный: так герой стабильно забирается на уступ в 2 блока
  if (player.onGround) { player.jumpsLeft = player.buffs.doublejump > 0 ? 1 : 0; player.jumpUsed = false; }
  
  if (player.hook && player.hook.active) {
    if (!player.hook.attached) {
      player.hook.x += player.hook.vx;
      player.hook.y += player.hook.vy;
      player.hook.vy += 0.3;
      player.hook.life--;
      const htx = Math.floor(player.hook.x / TILE);
      const hty = Math.floor(player.hook.y / TILE);
      if (isSolidFor(htx, hty, player) || player.hook.life <= 0) {
        if (isSolidFor(htx, hty, player)) {
          player.hook.attached = true;
          player.hook.x = htx * TILE + TILE / 2;
          player.hook.y = hty * TILE + TILE / 2;
        } else {
          player.hook = null;
        }
      }
    } else {
      const dx = player.hook.x - (player.x + player.w / 2);
      const dy = player.hook.y - (player.y + player.h / 2);
      const dist = Math.hypot(dx, dy);
      if (dist < 20) player.hook = null;
      else {
        player.vx += dx / dist * 0.8;
        player.vy += dy / dist * 0.8;
        if (Math.abs(player.vx) > 15) player.vx = Math.sign(player.vx) * 15;
        if (Math.abs(player.vy) > 15) player.vy = Math.sign(player.vy) * 15;
      }
    }
  }
  
  const fallVy = player.vy;
  const px0 = player.x, pvx0 = player.vx;
  collide(player, player.vx, 0);
  player.hitWall = !!dirx && Math.abs(pvx0) > 0.25 && Math.abs(player.x - px0 - pvx0) > 0.2;
  // автоподъём на уступ в 1 блок (как автопрыжок в Minecraft)
  if (player.hitWall && player.onGround && !kUp && !inWater) {
    const fr = Math.floor((player.y + player.h - 1) / TILE), ax = Math.floor((player.x + (dirx > 0 ? player.w + 2 : -2)) / TILE);
    if (isSolidFor(ax, fr, player) && !isSolidFor(ax, fr - 1, player) && !isSolidFor(ax, fr - 2, player)) player.vy = -5.1;
  }
  player.onGround = collide(player, 0, player.vy);
  // v10: лёд держит как твёрдый пол (вода — нет)
  if (!player.onCrust) player.onCrust = crustUnderPlayer();
  if (player.onCrust && player.vy >= 0 && !player.iceDropping) {
    const tyc2 = Math.floor((player.y + player.h + 2) / TILE);
    player.y = tyc2 * TILE - player.h; player.vy = 0; player.onGround = true;
  }
  if (!player.onGround && !inWater && !onLadder && !player.wasGround) player.fallDistance = (player.fallDistance || 0) + Math.max(0, player.vy);
  if (!player.wasGround && player.onGround && !inWater) {
    if ((player.fallDistance || 0) >= 7 * TILE) damagePlayer(Math.ceil(((player.fallDistance || 0) / TILE - 6) * 3));
    player.fallDistance = 0;
  }
  if (inWater || onLadder) player.fallDistance = 0;
  if (!player.wasGround && player.onGround && fallVy > 2.5) { player.landAt = performance.now(); player.landK = Math.min(1, fallVy / 9); }
  if (!player.wasGround && player.onGround && fallVy > 5.2) {
    addParticle(player.x + player.w / 2, player.y + player.h, '#b8a890', Math.min(10, Math.round(fallVy * 1.1)), 3.5);
    shakeCamera(Math.min(2.6, fallVy * 0.22));
  }
  player.wasGround = player.onGround;

  // Урон от лавы (какту больше нет!)
  const midY = Math.floor((player.y + player.h / 2) / TILE);
  if (getBlock(tx, midY) === 20) {
    if (player.hurtCooldown <= 0) {
      player.hp -= 2;
      player.hurtCooldown = 0.5;
      addParticle(player.x + player.w / 2, player.y + player.h / 2, '#ff4400', 3);
      SFX.hurt();
    }
  }

  if(currentWorld?.diff!=='peace')player.food -= dt * (player.sprinting ? 0.16 : 0.085);
  if (player.food <= 0) {
    player.food = 0;
    player.hp -= dt * 2;
  } else if (player.food > 80 && player.hp < player.maxHp) {
    player.hp += dt * 2;
    if (player.hp > player.maxHp) player.hp = player.maxHp;
  }

  if (player.attackCooldown > 0) player.attackCooldown -= dt;
  if (player.hurtCooldown > 0) player.hurtCooldown -= dt;
  if (player.minePulse > 0) player.minePulse -= dt;

  // ===== v10: ледяная корка — треск и провал =====
  if (player.onCrust || player.inWater) updateIceStress(dt);

  // ===== v8: вода течёт, деревья падают, на земле появляются находки =====
  waterTick += sdt;
  if (waterTick >= 1 / 30) { updateWater(waterTick); waterTick = 0; }
  updateFallingTrees(sdt);
  for (let i = itemDrops.length - 1; i >= 0; i--) if (itemDrops[i].gather) itemDrops.splice(i, 1);

  player.defense = 0;
  for (const k of ['head', 'body', 'legs']) {
    const eq = player.equipment[k];
    if (eq) {
      const it = ITEMS[eq.id];
      if (it) player.defense += it.defense || 0;
    }
  }

  const camX = camXr, camY = camYr;
  const worldMX = mouse.x + camX;
  const worldMY = mouse.y + camY;
  const tileX = Math.floor(worldMX / TILE);
  const tileY = Math.floor(worldMY / TILE);
  const distToPlayer = Math.hypot(worldMX - (player.x + player.w / 2), worldMY - (player.y + player.h / 2));
  const reach = 5 * TILE;

  // ----- рыбалка: клик = заброс / подсечка (ИСПРАВЛЕНО: раньше рыба ловилась сама, без клика) -----
  const heldNow = player.inv[player.hotbar], rodHeld = ITEMS[heldNow?.id]?.tool === 'rod';
  let fishClick = false;
  if (!invOpen && !player.dead && fishing.active && (mouse.lp || mouse.rp)) { reelIn(fishing.bite > 0); fishClick = true; mouse.right = false; }
  else if (!invOpen && !player.dead && rodHeld && (mouse.lp || mouse.rp)) {
    const tb = (tileX >= 0 && tileX < WORLD_W && tileY >= 0 && tileY < WORLD_H) ? world[tileX][tileY] : 0;
    if (!(mouse.rp && (tb === 13 || tb === 21) && distToPlayer < reach)) { castRod(worldMX, worldMY); fishClick = true; mouse.right = false; }
  }
  if (mouse.left && !fishClick && !fishing.active && !rodHeld && !invOpen && !player.dead && distToPlayer < reach && tileX >= 0 && tileX < WORLD_W && tileY >= 0 && tileY < WORLD_H) {
    const held = player.inv[player.hotbar];
    const heldItem = held ? ITEMS[held.id] : null;
    const isPick = heldItem?.tool === 'pick';
    const isSword = heldItem?.tool === 'sword';
    const isBow = heldItem?.tool === 'bow';
    const isStaff = heldItem?.tool === 'staff';
    const block = world[tileX][tileY];

    if (isBow && player.attackCooldown <= 0) {
      const arrowSlot = player.inv.find(s => s && s.id === 'arrow');
      if (arrowSlot) {
        player.attackCooldown = 0.5;
        const dx = worldMX - (player.x + player.w / 2);
        const dy = worldMY - (player.y + player.h / 2);
        const len = Math.hypot(dx, dy) || 1;
        projectiles.push({
          x: player.x + player.w / 2, y: player.y + player.h / 2,
          vx: dx / len * 12, vy: dy / len * 12,
          dmg: heldItem.dmg + (player.buffs.strength > 0 ? player.buffs.strength : 0),
          life: 120, owner: 'player', type: 'arrow',
        });
        arrowSlot.count--;
        if (arrowSlot.count <= 0) {
          const idx = player.inv.indexOf(arrowSlot);
          player.inv[idx] = null;
        }
        damageHeldItem(1);
        updateHotbar();
        SFX.sword();
      }
    }
    
    // ===== v9: огнестрельное оружие =====
    if (heldItem?.tool === 'gun' && player.attackCooldown <= 0) {
      const ammoSlot = player.inv.find(s => s && s.id === heldItem.ammo);
      if (!ammoSlot) { addDamageNumber(player.x + player.w / 2, player.y - 6, 'НЕТ ПУЛЬ', '#ff9a9a'); player.attackCooldown = 0.4; }
      else {
        player.attackCooldown = heldItem.speed || 0.8;
        const dx0 = worldMX - (player.x + player.w / 2);
        const dy0 = worldMY - (player.y + player.h / 2);
        const baseAng = Math.atan2(dy0, dx0);
        const pellets = heldItem.pellets || 1;
        for (let k = 0; k < pellets; k++) {
          const ang = baseAng + (Math.random() - 0.5) * 2 * (heldItem.spread || 0.03);
          const sp = 17;
          projectiles.push({
            x: player.x + player.w / 2 + Math.cos(baseAng) * 18,
            y: player.y + player.h * 0.45 + Math.sin(baseAng) * 18,
            vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp,
            dmg: heldItem.dmg, life: Math.round((heldItem.reach || 460) / sp),
            owner: 'player', type: 'bullet', pierce: true,
          });
        }
        ammoSlot.count--;
        if (ammoSlot.count <= 0) player.inv[player.inv.indexOf(ammoSlot)] = null;
        damageHeldItem(1);
        updateHotbar();
        // дульная вспышка и дым
        const mx0 = player.x + player.w / 2 + Math.cos(baseAng) * 24, my0 = player.y + player.h * 0.45 + Math.sin(baseAng) * 24;
        addParticle(mx0, my0, '#ffe08a', 7, 3);
        addParticle(mx0, my0, '#b8b8c0', 5, 2);
        SFX.shot(heldItem.noise || 1);
        // отдача: камеру чуть трясёт, игрока ведёт назад
        shakeCamera(heldItem.gun === 'musket' ? 2.6 : 1.2);
        player.vx -= Math.cos(baseAng) * (heldItem.gun === 'musket' ? 1.5 : 0.6);
        // шум будит жителей/зверей
        for (const a of animals) if (Math.hypot(a.x - player.x, a.y - player.y) < 360) { a.flee = 3; a.dir = Math.sign(a.x - player.x) || 1; }
      }
    }

    if (isStaff && player.attackCooldown <= 0 && player.mana >= heldItem.mana) {
      player.attackCooldown = 0.4;
      player.mana -= heldItem.mana;
      const dx = worldMX - (player.x + player.w / 2);
      const dy = worldMY - (player.y + player.h / 2);
      const len = Math.hypot(dx, dy) || 1;
      projectiles.push({
        x: player.x + player.w / 2, y: player.y + player.h / 2,
        vx: dx / len * 10, vy: dy / len * 10,
        dmg: heldItem.dmg + (player.buffs.strength > 0 ? player.buffs.strength : 0),
        life: 80, owner: 'player', type: heldItem.projType,
        slow: heldItem.slow, chain: heldItem.chain, pierce: heldItem.pierce,
      });
      damageHeldItem(1);
      SFX.magic();
      unlock('magic');
    }

    // Кулаки, кирка, меч и топор бьют цель даже если за ней стоит блок
    const stats = combatStats(heldItem);
    const meleeHeld = !!stats;
    let meleeNear = false;
    if (meleeHeld && player.attackCooldown <= 0) meleeNear = meleeTargetNear(worldMX, worldMY, stats.reach);
    const aim = resolveMineTile(worldMX, worldMY);
    const mineX = aim.tx, mineY = aim.ty, mineBlock = aim.block;
    const mineDist = Math.hypot(mineX * TILE + TILE / 2 - (player.x + player.w / 2), mineY * TILE + TILE / 2 - (player.y + player.h / 2));
    if (hasIceCrust(tileX, tileY) && mouse.left && distToPlayer < 5 * TILE && !meleeNear) {
      player.mineProgress = (player.mineProgress || 0) + dt * 3;
      if (player.mineProgress > 1) { player.mineProgress = 0; hitIceCrust(tileX, tileY); }
    } else if (mineBlock !== 0 && !BLOCKS[mineBlock].liquid && mineBlock !== 18 && !isBow && !isStaff && heldItem?.tool !== 'rod' && !meleeNear && mineDist < 5.4 * TILE) {
      const key = mineX + ',' + mineY;
      if (player.mineTarget !== key) {
        player.mineTarget = key;
        player.mineProgress = 0;
      }
      const power = minePowerFor(heldItem, mineBlock);
      player.mineProgress += dt * power * 2.1;
      const needed = BLOCKS[mineBlock].hardness;
      player.punchAt = performance.now();
      if (Math.floor(player.mineProgress * 5) !== Math.floor((player.mineProgress - dt * power * 2.1) * 5)) {
        SFX.mine();
        addParticle(mineX * TILE + 4 + Math.random() * 24, mineY * TILE + 4 + Math.random() * 24, BLOCKS[mineBlock].color || '#888', stats?.fist ? 2 : 1, 3);
        player.minePulse = 0.12;
      }
      if (player.mineProgress >= needed) {
        if(mineBlock===21&&network.session&&(leases.has(mineX*WORLD_H+mineY)||network.peers.some(p=>p.box===mineX*WORLD_H+mineY)||chests.some(c=>c.x===mineX&&c.y===mineY&&c.items.length))){
          player.mineProgress=0;mouse.left=false;showMsg('Закрой и опустоши сундук перед разбором');
        } else {
        const drops = getBlockDrops(mineBlock);
        if (mineBlock === 4) {
          // ствол срублен: дерево заваливается, остаётся пенёк
          startTreeFall(mineX, mineY, player.facing === 1 ? 1 : -1);
          for (const [id, n] of drops) spawnDrop(id, n, mineX * TILE + TILE / 2, mineY * TILE + TILE / 2);
          spawnDrop('sprig', 1 + (Math.random() < 0.5 ? 1 : 0), mineX * TILE + 10, mineY * TILE + 10);
          spawnDrop('fiber', 1 + (Math.random() < 0.35 ? 1 : 0), mineX * TILE + 22, mineY * TILE + 10);
          if (Math.random() < 0.28) spawnDrop('apple', 1, mineX * TILE + 16, mineY * TILE - 8);
        } else {
          const px0 = mineX * TILE + TILE / 2, py0 = mineY * TILE + TILE / 2;
          addParticle(px0, py0, BLOCKS[mineBlock].color || '#888', stats?.fist ? 16 : 12);
          addParticle(px0, py0, '#fff4d8', stats?.fist ? 6 : 3, 4);
          if (BLOCKS[mineBlock]?.door) {
            const oy = mineBlock === 60 ? mineY - 1 : mineY + 1;
            if (world[mineX] && BLOCKS[world[mineX][oy]]?.door) {
              world[mineX][oy] = 0; recordCell(mineX,oy);
              doorOpen.delete(mineX + ',' + oy);
            }
            doorOpen.delete(mineX + ',' + mineY);
          }
          world[mineX][mineY] = 0; recordCell(mineX,mineY);
          for (const [id, n] of drops) spawnDrop(id, n, px0, py0);
        }
        const chestIdx = chests.findIndex(c => c.x === mineX && c.y === mineY);
        if (chestIdx >= 0) {
          for (const it of chests[chestIdx].items) spawnDrop(it.id, it.count, mineX * TILE + 16, mineY * TILE + 6, it.dura);
          chests.splice(chestIdx, 1);
        }
        breakUnsupported(mineX, mineY);
        player.mineTarget = null;
        player.mineProgress = 0;
        damageHeldItem(1);
        updateHotbar();
        checkAchievements();
        shakeCamera(stats?.fist ? 1.55 : 1.2);
        SFX.break();
        }
      }
    } else if (meleeHeld && player.attackCooldown <= 0) {
      performMelee(stats, worldMX, worldMY);
    }
  }

  // Постановка блока
  if (mouse.right && !invOpen && !player.dead && distToPlayer < reach && tileX >= 0 && tileX < WORLD_W && tileY >= 0 && tileY < WORLD_H) {
    const tb = world[tileX][tileY];
    if (BLOCKS[tb]?.door) {
      toggleDoor(tileX, tileY); mouse.right = false;
    } else if (tb === 13) {
      openBench(); mouse.right = false;
    } else if (tb === 21) {
      let entry = chests.find(c => c.x === tileX && c.y === tileY);
      if (!entry) { entry = { x: tileX, y: tileY, items: [] }; chests.push(entry); } // поставленный игроком сундук
      if (chestOpen && openChestRef === entry) closeChest(); else openChestUI(entry);
      mouse.right = false;
    } else {
      const held = player.inv[player.hotbar];
      const item = held ? ITEMS[held.id] : null;
      // ИСПРАВЛЕНО: ставить можно и рядом со стволом дерева, лестницей, крепью; высокая трава заменяется
      if (item?.id === 'door') {
        const yb = tileY, yt = tileY - 1;
        const free = yy => yy > 1 && yy < WORLD_H - 1 && (world[tileX][yy] === 0 || world[tileX][yy] === 26);
        if (free(yb) && free(yt) && canPlace(60, tileX, yb)) {
          let overlap = false;
          for (const yy of [yb, yt]) {
            const bx = tileX * TILE, by = yy * TILE;
            if (!(bx + TILE <= player.x || bx >= player.x + player.w || by + TILE <= player.y || by >= player.y + player.h)) overlap = true;
          }
          if (!overlap) {
            world[tileX][yb] = 60; recordCell(tileX,yb); world[tileX][yt] = 61; recordCell(tileX,yt);
            doorOpen.delete(tileX + ',' + yb); doorOpen.delete(tileX + ',' + yt);
            held.count--;
            if (held.count <= 0) player.inv[player.hotbar] = null;
            updateHotbar();
            SFX.place();
          }
        }
        mouse.right = false;
      } else if (item?.block !== undefined && (tb === 0 || tb === 26) && canPlace(item.block, tileX, tileY)) {
        const bx = tileX * TILE, by = tileY * TILE;
        const overlap = !(bx + TILE <= player.x || bx >= player.x + player.w || by + TILE <= player.y || by >= player.y + player.h);
        if (!BLOCKS[item.block].solid || !overlap || BLOCKS[item.block].playerPassable) {
          world[tileX][tileY] = item.block; recordCell(tileX,tileY);
          held.count--;
          if (held.count <= 0) player.inv[player.hotbar] = null;
          updateHotbar();
          mouse.right = false;
          SFX.place();
          addParticle(bx + TILE / 2, by + TILE - 2, '#c8b090', 4, 2);
        }
      }
    }
  }

  const sx0 = Math.max(1, Math.floor((player.x - 480) / TILE));
  const sx1 = Math.min(WORLD_W - 2, Math.floor((player.x + player.w + 480) / TILE));
  const sy0 = Math.max(0, Math.floor((player.y - 360) / TILE));
  const sy1 = Math.min(WORLD_H - 2, Math.floor((player.y + player.h + 420) / TILE));
  for (let x = sx0; x <= sx1; x++) {
    const col = world[x];
    for (let y = sy1; y >= sy0; y--) {
      if (col[y] === 14 && col[y + 1] === 0) { col[y] = 0; col[y + 1] = 14; }
    }
  }

  // ===== v8: доп. поведение новых боссов =====
function updateBossExtras(e, dt, pdx, pdy, dist) {
  const cxx = e.x + e.w / 2, cyy = e.y + e.h / 2;
  if (e.type === 'queenworm') {
    e.spitCd -= dt;
    if (e.spitCd <= 0 && dist < 430) {
      e.spitCd = 2.2 + Math.random();
      const len = Math.hypot(pdx, pdy) || 1;
      for (let k = -1; k <= 1; k++) {
        const ang = Math.atan2(pdy / len, pdx / len) + k * 0.22;
        projectiles.push({ x: cxx, y: cyy, vx: Math.cos(ang) * 6.5, vy: Math.sin(ang) * 6.5, dmg: 14, life: 150, owner: 'enemy', type: 'poison' });
      }
      SFX.magic();
    }
  } else if (e.type === 'necrolord') {
    e.summonCd -= dt;
    if (e.summonCd <= 0 && enemies.filter(en => !en.dead && en.type === 'skeleton').length < 4) {
      e.summonCd = 7;
      for (let k = 0; k < 2; k++) {
        const sx = cxx + (k ? 60 : -60), sy = cyy - 40;
        enemies.push(new Enemy(sx, sy, 'skeleton'));
        addParticle(sx, sy, '#8affc8', 12, 3);
      }
      SFX.roar ? SFX.roar() : SFX.boss();
    }
    e.shootTimer -= dt;
    if (e.shootTimer <= 0 && dist < 380) {
      e.shootTimer = 1.8;
      const len = Math.hypot(pdx, pdy) || 1;
      projectiles.push({ x: cxx, y: cyy, vx: pdx / len * 7, vy: pdy / len * 7, dmg: 12, life: 160, owner: 'enemy', type: 'dark' });
      SFX.magic();
    }
  } else if (e.type === 'abysslord') {
    e.chargeCd -= dt;
    if (e.charge <= 0 && e.chargeCd <= 0 && dist < 420) {
      e.charge = 0.6; e.chargeCd = 3.4;
      const len = Math.hypot(pdx, pdy) || 1;
      e.vx = pdx / len * 14; e.vy = pdy / len * 8 - 3;
      SFX.roar ? SFX.roar() : SFX.boss();
    }
  }
}

// Враги
  for (const e of enemies) {
    if (e.dead) continue;
    if (e.hurtTimer > 0) e.hurtTimer -= dt;
    if (e.slowTimer > 0) e.slowTimer -= dt;
    e.animTimer += dt;
    const prey=nearestHero(e)
    const dx = prey.x - e.x;
    const dy = prey.y - e.y;
    const dist = Math.hypot(dx, dy);
    const speedMult = e.slowTimer > 0 ? 0.4 : 1;
    if(!network.session||network.host)e.facing = dx > 0 ? 1 : -1;
    if (network.session && !network.host) {
      e.x+=(e.goalX-e.x)*(1-Math.exp(-dt*13));e.y+=(e.goalY-e.y)*(1-Math.exp(-dt*13))
    } else {
    if (e.boss) updateBossExtras(e, dt, dx, dy, dist);
    MOB_AI[e.type]?.(e, dt, dx, dy, dist);
    if (e.dead) continue;
    const prevEX = e.x;
    if (!e.boss) {
      e.seeT = (e.seeT || 0) - dt;
      if (e.seeT <= 0) { e.seeT = 0.25; e.sees = dist < 640 && losMostlyClear(e.x + e.w / 2, e.y + e.h / 2, prey.x + player.w / 2, prey.y + player.h / 2); }
      if (e.sees || dist < 260) e.memory = 5; else if (e.memory > 0) e.memory -= dt;
    }
    const chase = e.boss ? (e.aggro || dist < 1500) : (dist < 520 && e.memory > 0);
    if (e.boss && dist < 1500) e.aggro = true;
    if (chase) {
      if (e.flying) {
        const en = e.boss && e.hp < e.maxHp * 0.5 ? 1.4 : 1;
        const spd = (e.boss ? 0.18 : 0.1) * speedMult * en;
        e.vx += Math.sign(dx) * spd;
        e.vy += Math.sign(dy - (e.boss ? 0 : 30) + (e.boss ? 0 : Math.sin(e.animTimer * 3 + e.x * 0.01) * 50)) * spd;
        const mxv = (e.boss ? 2.9 : 2) * en;
        if (Math.abs(e.vx) > mxv) e.vx = Math.sign(e.vx) * mxv;
        if (Math.abs(e.vy) > mxv) e.vy = Math.sign(e.vy) * mxv;
        if (e.type === 'ghost' || e.boss) { e.x += e.vx; e.y += e.vy; }
        else { const fx0 = e.x; collide(e, e.vx, 0); if (Math.abs(e.x - fx0) < 0.2 && Math.abs(e.vx) > 0.3) { e.vy += (dy < 0 ? -0.5 : 0.5); e.vx *= -0.3; } collide(e, 0, e.vy); }
        if (e.boss && Math.random() < dt * 1.35 * en) {
          const a = Math.atan2(dy, dx) + (Math.random() - 0.5) * 0.5;
          projectiles.push({ x: e.x + e.w / 2, y: e.y + e.h / 2, vx: Math.cos(a) * 4.5, vy: Math.sin(a) * 4.5, dmg: e.dmg * 0.4, life: 170, owner: 'enemy', type: 'dark' });
        }
      } else {
        if (e.ranged && dist < 300 && dist > 100) {
          e.shootTimer -= dt;
          if (e.shootTimer <= 0) {
            e.shootTimer = e.magic ? 1.5 : 2;
            const len = Math.hypot(dx, dy) || 1;
            projectiles.push({
              x: e.x + e.w / 2, y: e.y + e.h / 2,
              vx: dx / len * 6, vy: dy / len * 6,
              dmg: e.dmg, life: 120, owner: 'enemy',
              type: e.magic ? 'dark' : 'arrow',
            });
          }
        } else {
          const enr = e.boss && e.hp < e.maxHp * 0.5 ? 1.28 : 1;
          const moveSpeed = e.boss ? 0.24 * enr : e.fast ? 0.25 : e.slow ? 0.08 : 0.15;
          const maxSpeed = e.boss ? 2.7 * enr : e.fast ? 3.5 : e.slow ? 1.2 : 2;
          const dir = e.boss ? Math.sign(dx) : enemyDir(e, dx, dy, dist, dt);
          e.vx += dir * moveSpeed * speedMult;
          if (Math.abs(e.vx) > maxSpeed) e.vx = Math.sign(e.vx) * maxSpeed;
          e.jumpTimer -= dt;
          if (e.boss) {
            // ===== v8: боевые повадки боссов =====
            e.chargeCd -= dt;
            if (e.charge > 0) {
              e.charge -= dt;
              e.vx = Math.sign(dx) * (e.type === 'vlastelin' ? 6 : 5.2);
              if (e.onGround && Math.random() < 0.2) shakeCamera(0.9);
            } else if (e.chargeCd <= 0 && e.onGround && Math.abs(dx) < 300) {
              e.charge = 0.9; e.chargeCd = 4.5 + Math.random() * 2;
              SFX.roar();
              if (e.type === 'golemking') { for (let k = 0; k < 8; k++) addParticle(e.x + e.w / 2, e.y + e.h, '#9a8a6a', 2, 5); }
            }
            if (e.type === 'treant' && Math.random() < dt * 1.4) {
              // древень лечится и призывает саженцы
              e.hp = Math.min(e.maxHp, e.hp + 2);
              if (enemies.filter(q => q.type === 'mossling').length < 4) enemies.push(new Enemy(e.x + (Math.random() - 0.5) * 160, e.y, 'mossling'));
            }
            if (e.type === 'frostlord' && Math.random() < dt * 1.8) {
              projectiles.push({ x: e.x + e.w / 2, y: e.y + e.h * 0.4, vx: Math.sign(dx) * 4 + (Math.random() - 0.5) * 2, vy: -1.5, dmg: e.dmg * 0.55, life: 160, owner: 'enemy', type: 'ice', slow: true });
            }
            if (e.type === 'heartofthedepths' && Math.random() < dt * 2.2) {
              for (let k = 0; k < 3; k++) { const a = Math.atan2(dy, dx) + (k - 1) * 0.5; projectiles.push({ x: e.x + e.w / 2, y: e.y + e.h / 2, vx: Math.cos(a) * 4.4, vy: Math.sin(a) * 4.4, dmg: e.dmg * 0.5, life: 200, owner: 'enemy', type: 'dark' }); }
            }
            if (e.type === 'golem' || e.type === 'golemking') {
              e.slamCd = (e.slamCd || 0) - dt;
              if (e.slamCd <= 0 && e.onGround && dist < 220) { e.vy = -6.2; e.slamCd = 2.4; shakeCamera(1.1); }
              if (e.attackCd == null) e.attackCd = 1.2;
              e.attackCd -= dt;
              if (e.attackCd <= 0 && dist < 420) {
                e.attackCd = e.hp < e.maxHp * 0.5 ? 1.15 : 1.7;
                projectiles.push({ x: e.x + e.w / 2, y: e.y + e.h * 0.35, vx: Math.sign(dx) * 3.6, vy: -2.2, dmg: e.dmg * 0.55, life: 200, owner: 'enemy', type: 'stone', boulder: true });
              }
            }
          } else enemyJump(e, dir, dx, dy, dist, dt);
        }
        enemyPhysics(e);
        if (e.boss && e.onGround && Math.abs(dx) > 28 && Math.abs(e.x - prevEX) < 0.25) {
          e.stuck = (e.stuck || 0) + dt;
          if (e.stuck > 0.35) { e.vy = -6.8; e.stuck = 0; }
        } else if (e.boss) e.stuck = 0;
      }
    } else {
      e.vx *= 0.9;
    }
    }
    if (player.hurtCooldown <= 0 && !player.dead) {
      if (e.x < player.x + player.w && e.x + e.w > player.x && e.y < player.y + player.h && e.y + e.h > player.y) {
        const dmg = Math.max(1, e.dmg - player.defense);
        player.hp -= currentWorld?.diff==='hard'?dmg*1.5:dmg;
        player.hurtCooldown = 1;
        player.vy = -5;
        player.vx = Math.sign(player.x - e.x) * 5;
        addDamageNumber(player.x + player.w / 2, player.y, dmg, '#ff4444');
        addParticle(player.x + player.w / 2, player.y + player.h / 2, '#ff0000', 8);
        SFX.hurt();
      }
    }
  }
  for (let i = enemies.length - 1; i >= 0; i--) if (enemies[i].dead) enemies.splice(i, 1);
  updateAnimals(dt);

  for (let i = projectiles.length - 1; i >= 0; i--) {
    const p = projectiles[i];
    p.x += p.vx * FRAMES;
    p.y += p.vy * FRAMES;
    if (p.type === 'arrow') p.vy += 0.1 * FRAMES;
    p.life -= FRAMES;
    const ptx = Math.floor(p.x / TILE);
    const pty = Math.floor(p.y / TILE);
    if (isSolidFor(ptx, pty, p.owner === 'player' ? player : null) || p.life <= 0) {
      if (p.type === 'fire') addParticle(p.x, p.y, '#ff4400', 10, 6);
      else if (p.type === 'ice') addParticle(p.x, p.y, '#4dd0e1', 8, 5);
      else if (p.type === 'lightning') addParticle(p.x, p.y, '#f4d03f', 12, 8);
      else if (p.type === 'dark') addParticle(p.x, p.y, '#6a1a8a', 10, 6);
      projectiles.splice(i, 1);
      continue;
    }
    if(p.replica)continue
    if(network.host&&p.owner==='enemy'){
      const hitPeer=network.peers.find(a=>!a.dead&&p.x>a.x&&p.x<a.x+player.w&&p.y>a.y&&p.y<a.y+player.h)
      if(hitPeer){journal(['wound',hitPeer.id,p.dmg]);projectiles.splice(i,1);continue}
    }
    if (p.owner === 'player') {
      let hit = false;
      for (const e of enemies) {
        if (e.dead) continue;
        if (p.x > e.x && p.x < e.x + e.w && p.y > e.y && p.y < e.y + e.h) {
          damageEnemy(e, p.dmg);
          if (p.slow) e.slowTimer = 3;
          if (p.chain && p.chain > 0) {
            for (const e2 of enemies) {
              if (e2 === e || e2.dead) continue;
              if (Math.hypot(e2.x - e.x, e2.y - e.y) < 100) {
                damageEnemy(e2, p.dmg * 0.5);
                addParticle((e.x + e2.x) / 2, (e.y + e2.y) / 2, '#f4d03f', 5);
                break;
              }
            }
          }
          hit = true;
          if (!p.pierce) break;
        }
      }
      // v9: пули и магия задевают жителей — они злятся
      if (!hit) for (const n of npcs) {
        if (n.dead || (n.type !== 'villager' && n.type !== 'agarthan')) continue;
        if (p.x > n.x && p.x < n.x + n.w && p.y > n.y && p.y < n.y + n.h) {
          if(network.session&&!network.host){if(n.netId)enqueue(['hit',n.netId,p.dmg,'npc']);hit=true;break}
          n.hp -= p.dmg; n.hurtTimer = 0.3; n.angry = true;
          addDamageNumber(n.x + n.w / 2, n.y, p.dmg, '#ffe9a0');
          if (n.type === 'agarthan') {
            if (n.hp <= 0) { n.dead = true; spawnDrop('coin', 8, n.x + n.w / 2, n.y); spawnDrop('magicDust', 1, n.x, n.y); gainXP(24); showMsg('Житель Агарты пал'); }
          } else showMsg('🚨 ' + n.name + ' в ярости!');
          hit = true;
          if (n.type !== 'agarthan' && n.hp <= 0) { n.dead = true; spawnDrop('coin', 3, n.x + n.w / 2, n.y); gainXP(8); }
          if (!p.pierce) break;
        }
      }
      if (hit && !p.pierce) {
        if (p.type === 'fire') addParticle(p.x, p.y, '#ff4400', 10, 6);
        else if (p.type === 'ice') addParticle(p.x, p.y, '#4dd0e1', 8, 5);
        else if (p.type === 'lightning') addParticle(p.x, p.y, '#f4d03f', 12, 8);
        else if (p.type === 'dark') addParticle(p.x, p.y, '#6a1a8a', 10, 6);
        projectiles.splice(i, 1);
      }
    } else {
      if (p.x > player.x && p.x < player.x + player.w && p.y > player.y && p.y < player.y + player.h && player.hurtCooldown <= 0 && !player.dead) {
        const dmg = Math.max(1, p.dmg - player.defense);
        player.hp -= currentWorld?.diff==='hard'?dmg*1.5:dmg;
        player.hurtCooldown = 1;
        addDamageNumber(player.x + player.w / 2, player.y, dmg, '#ff4444');
        addParticle(player.x + player.w / 2, player.y + player.h / 2, '#ff0000', 6);
        SFX.hurt();
        projectiles.splice(i, 1);
      }
    }
  }

  for (const n of npcs) {
    if (n.dead) continue;
    if(network.session&&!network.host){interpolateActor(n,dt);continue}
    n.vy += GRAVITY;
    if (n.vy > 14) n.vy = 14;
    if (n.hurtTimer > 0) n.hurtTimer -= dt * 2;
    if (n.type === 'agarthan') { updateAgarthan(n, dt); continue; }
    if (n.type !== 'villager') n.onGround = collide(n, 0, n.vy);
    // ===== v9: жизнь жителя =====
    if (n.type === 'villager') {
      if (n.attackCd > 0) n.attackCd -= dt;
      const threat = enemies.find(e => !e.dead && !e.boss && Math.abs(e.x - n.x) < 170 && Math.abs(e.y - n.y) < 65);
      if (threat && n.attackCd <= 0) {
        n.attackCd = 0.85;
        damageEnemy(threat, 8);
        n.facing = threat.x > n.x ? 1 : -1;
      }
      const dHome = Math.abs(n.x - n.homeX);
      if (n.angry) {
        // житель мстит: догоняет и бьёт
        const victim=nearestHero(n),dxv = victim.x - n.x;
        n.facing = dxv > 0 ? 1 : -1;
        if (Math.abs(dxv) > 26) n.vx = Math.sign(dxv) * 1.9;
        else {
          n.vx *= 0.7;
          if (n.attackCd <= 0 && Math.abs(victim.y - n.y) < 60) {
            n.attackCd = 1.1;
            if(victim===player)damagePlayer(n.dmg || 6);else journal(["wound",victim.id,n.dmg||6]);
            addParticle(player.x + player.w / 2, player.y + player.h * 0.4, '#ffd0a0', 6, 3);
            SFX.sword();
          }
        }
        if (Math.abs(n.x - victim.x) > 700) n.angry = false;
      } else {
        // бродяжничество вокруг дома
        n.wanderTimer -= dt;
        if (n.wanderTimer <= 0) { n.wanderTimer = 1.5 + Math.random() * 3.5; n.wanderDir = Math.random() < 0.33 ? 0 : (Math.random() < 0.5 ? -1 : 1); }
        if ((nightF() > 0.55 || weather === 'storm') && !n.angry) n.wanderDir = dHome > TILE ? Math.sign(n.homeX - n.x) : 0;
        if (dHome > 150) n.wanderDir = Math.sign(n.homeX - n.x);
        n.vx = (n.wanderDir || 0) * 0.85;
        if (n.wanderDir) n.facing = n.wanderDir;
        if (Math.abs(player.x - n.x) < 120) n.facing = player.x > n.x ? 1 : -1;
      }
      if (n.onGround && n.vx) {
        const ahead = Math.floor((n.x + (n.vx > 0 ? n.w + 3 : -3)) / TILE);
        const foot = Math.floor((n.y + n.h + 1) / TILE);
        if (![0, 1, 2].some(depth => isSolidFor(ahead, foot + depth, n)) || BLOCKS[world[ahead]?.[foot]]?.liquid) {
          n.wanderDir = -Math.sign(n.vx);
          n.vx = 0;
        }
      }
      if (n.hopT > 0) n.hopT -= dt;
      if (Math.abs(n.vx) > 0.2) hopAhead(n, Math.sign(n.vx));
      collide(n, n.vx, 0);
      n.onGround = collide(n, 0, n.vy);
      continue;
    }
    if (Math.abs(player.x - n.x) < 200) n.facing = player.x > n.x ? 1 : -1;
    if (mouse.right && !invOpen) {
      const ntx = Math.floor((mouse.x + camX) / TILE);
      const nty = Math.floor((mouse.y + camY) / TILE);
      const nx1 = Math.floor(n.x / TILE), nx2 = Math.floor((n.x + n.w) / TILE);
      const ny1 = Math.floor(n.y / TILE), ny2 = Math.floor((n.y + n.h) / TILE);
      if (ntx >= nx1 && ntx <= nx2 && nty >= ny1 && nty <= ny2) {
        if (Math.hypot(player.x - n.x, player.y - n.y) < 100) {
          openMerchant(n);
          mouse.right = false;
        }
      }
    }
  }

  for (const p of pets) {
    if (p.attackCd > 0) p.attackCd -= dt;
    p.animTimer += dt;
    const dx = player.x - p.x;
    const dy = player.y - p.y;
    const dist = Math.hypot(dx, dy);
    if (dist > 80) {
      if (p.flying) {
        p.vx += Math.sign(dx) * 0.2;
        p.vy += Math.sign(dy) * 0.2;
        if (Math.abs(p.vx) > 3) p.vx = Math.sign(p.vx) * 3;
        if (Math.abs(p.vy) > 3) p.vy = Math.sign(p.vy) * 3;
        p.x += p.vx;
        p.y += p.vy;
      } else {
        p.vx += Math.sign(dx) * 0.2;
        if (Math.abs(p.vx) > 3) p.vx = Math.sign(p.vx) * 3;
        p.vy += GRAVITY;
        p.onGround = collide(p, p.vx, 0) || false;
        p.onGround = collide(p, 0, p.vy);
        if (p.onGround && Math.abs(dx) > 50 && Math.random() < 0.05) p.vy = -8;
      }
    } else {
      p.vx *= 0.8;
    }
    if (p.attackCd <= 0) {
      let closest = null, cd = 100;
      for (const e of enemies) {
        if (e.dead) continue;
        const d = Math.hypot(e.x - p.x, e.y - p.y);
        if (d < cd) { cd = d; closest = e; }
      }
      if (closest && cd < 50) {
        damageEnemy(closest, p.dmg);
        p.attackCd = 1;
      }
    }
  }

  // ===== РЫБАЛКА =====
  if (fishing.active) {
    const heldF = player.inv[player.hotbar];
    if (!heldF || ITEMS[heldF.id]?.tool !== 'rod') { reelIn(false, true); }
    else {
      const tip = rodTipWorld();
      const fdist = Math.hypot(fishing.x - tip.x, fishing.y - tip.y);
      if (fdist > 13 * TILE) { reelIn(false, true); showMsg('🎣 Леска натянулась — пришлось смотать'); }
      else if (!fishing.inWater) {
        fishing.vy = Math.min(fishing.vy + 0.25 * FRAMES, 9);
        fishing.x += fishing.vx * FRAMES; fishing.y += fishing.vy * FRAMES; fishing.flight += sdt;
        const btx = Math.floor(fishing.x / TILE), bty = Math.floor(fishing.y / TILE);
        const b = btx >= 0 && btx < WORLD_W && bty >= 0 && bty < WORLD_H ? world[btx][bty] : 1;
        if (b === 19) {
          let sy = bty; while (sy > 0 && world[btx][sy - 1] === 19) sy--;   // всплываем к поверхности
          fishing.inWater = true; fishing.y = sy * TILE + 7; fishing.vx = 0; fishing.vy = 0;
          fishing.wait = 2.5 + Math.random() * 5;
          SFX.splash();
          addParticle(fishing.x, fishing.y, '#bfe4ff', 10, 4);
        } else if (b === 20) {
          showMsg('🔥 Поплавок сгорел в лаве!');
          damageHeldItem(3);
          reelIn(false, true);
        } else if (BLOCKS[b]?.solid) {
          showMsg('🪝 Поплавок упал на землю. Целься в воду!');
          reelIn(false, true);
        } else if (fishing.flight > 4) reelIn(false, true);
      } else {
        fishing.bob += dt;
        if (getBlock(Math.floor(fishing.x / TILE), Math.floor(fishing.y / TILE)) !== 19) { reelIn(false, true); }
        else if (fishing.bite > 0) {
          fishing.bite -= dt;
          if (fishing.bite <= 0) {
            fishing.bite = 0;
            fishing.wait = 2 + Math.random() * 4;
            showMsg('🐟 Сорвалась… Ждём новой поклёвки.');
          }
        } else {
          fishing.wait -= dt;
          if (fishing.nibble > 0) fishing.nibble -= dt;
          else if (Math.random() < dt * 0.5) { fishing.nibble = 0.22; playSound(300, 0.05, 'sine', 0.03); }
          if (fishing.wait <= 0) { fishing.bite = 1.15; SFX.pickup(); playSound(880, 0.14, 'sine', 0.07); addParticle(fishing.x, fishing.y, '#ffffff', 8, 3); }
        }
      }
    }
  }
}

// ===== v10: «живой мир» — частицы, погода, снаряды, враги, жители, питомцы — раз за кадр =====
let worldLifeAcc = 0;
function updateWorldTick(dt) {
  const isNight = gameTime < 0.25 || gameTime > 0.75;
  const ptx = Math.floor(player.x / TILE),pty = Math.floor(player.y / TILE);
  storyTick(dt);
  if ((!network.session || network.host)&&currentWorld?.diff!=='peace') {
  spawnMobsTick(dt, isNight, ptx, pty);
  if (enemies.length < (isNight ? 4 : 2) && Math.random() < dt * 0.72) {
    const side = Math.random() < 0.5 ? -1 : 1;
    const party=[player,...network.peers].filter(p=>!p.dead)
    const anchor=party[Math.floor(Math.random()*party.length)]||player
    const sx = anchor.x + side * (VW / 2 + 100);
    const txx = Math.floor(sx / TILE);
    if (txx > 0 && txx < WORLD_W) {
      const sy = heightmap[txx];
      if (sy > 2 && world[txx][sy] !== 0 && !BLOCKS[world[txx][sy]]?.liquid) {
        let type = 'slime';
        if (isNight) {
          const r = Math.random();
          if (r < 0.20) type = 'zombie';
          else if (r < 0.38) type = 'skeleton';
          else if (r < 0.52) type = 'spider';
          else if (r < 0.66) type = 'ghost';
          else if (r < 0.82) type = 'wolf';
          else type = 'mage';
        } else {
          if (Math.random() < 0.15) type = 'wolf';
        }
        enemies.push(new Enemy(txx * TILE, (sy - 2) * TILE, type));
      }
    }
  }
  if (jz[ptx * WORLD_H + pty] && enemies.filter(e => NEWMON[e.type]).length < 3 && Math.random() < 0.011) {
    for (let k = 0; k < 8; k++) { const tx2 = ptx + Math.floor((Math.random() - 0.5) * 40), ty2 = pty + Math.floor((Math.random() - 0.5) * 10);
      if (tx2 > 1 && tx2 < WORLD_W - 2 && ty2 > 1 && ty2 < WORLD_H - 3 && world[tx2][ty2] === 0 && world[tx2][ty2 - 1] === 0 && Math.hypot(tx2 - ptx, ty2 - pty) > 17) {
        const r = Math.random(); enemies.push(new Enemy(tx2 * TILE, ty2 * TILE, r < 0.4 ? 'mossling' : r < 0.7 ? 'glowbat' : 'crystalslime')); break; } }
  }
  // Днём в глубине тоже небезопасно: шахтёрские монстры выходят при любой погоде и солнечном свете
  if (pty > WORLD_H * 0.55 && enemies.filter(e => NEWMON[e.type]).length < 3 && Math.random() < 0.007) {
    for (let k = 0; k < 10; k++) { const tx2 = ptx + Math.floor((Math.random() - 0.5) * 34), ty2 = pty + Math.floor((Math.random() - 0.5) * 10);
      if (tx2 > 1 && tx2 < WORLD_W - 2 && ty2 > 1 && ty2 < WORLD_H - 3 && world[tx2][ty2] === 0 && world[tx2][ty2 - 1] === 0 && Math.hypot(tx2 - ptx, ty2 - pty) > 16) {
        const r = Math.random(); enemies.push(new Enemy(tx2 * TILE, ty2 * TILE, r < 0.45 ? 'mossling' : r < 0.75 ? 'crystalslime' : 'glowbat')); break; } }
  }
  if (pty > WORLD_H * 0.4) {
    if (pty > WORLD_H * 0.55 && enemies.filter(e => e.type === 'queenworm').length < 1 && Math.random() < 0.00016) {
      const spot = findClearSpawn(19, 30, 4);
      if (spot) { const be = new Enemy(spot.x, spot.y, 'queenworm'); be.aggro = true; enemies.push(be); SFX.boss(); showMsg('⚠️ Гусеница-Королева'); }
    }
    if (pty > WORLD_H * 0.7 && enemies.filter(e => e.type === 'necrolord').length < 1 && Math.random() < 0.00012) {
      const spot = findClearSpawn(19, 30, 4);
      if (spot) { const be = new Enemy(spot.x, spot.y, 'necrolord'); be.aggro = true; enemies.push(be); SFX.boss(); showMsg('⚠️ Повелитель Нежити'); }
    }
    if (pty > WORLD_H * 0.9 && enemies.filter(e => e.type === 'abysslord').length < 1 && Math.random() < 0.0001) {
      const spot = findClearSpawn(19, 30, 4);
      if (spot) { const be = new Enemy(spot.x, spot.y, 'abysslord'); be.aggro = true; enemies.push(be); SFX.boss(); showMsg('⚠️ Владыка Бездны'); }
    }
    if (pty < WORLD_H * 0.35 && enemies.filter(e => e.type === 'crab').length < 3 && Math.random() < 0.004) {
      const side = Math.random() < 0.5 ? -1 : 1;
      enemies.push(new Enemy(player.x + side * (VW / 2 + 60), player.y + 20, 'crab'));
    }
    if (pty > WORLD_H * 0.8 && enemies.filter(e => e.type === 'demon').length < 1 && Math.random() < 0.0025) {
      enemies.push(new Enemy(player.x + (Math.random() < 0.5 ? -1 : 1) * (VW / 2 + 120), player.y - 80, 'demon'));
    }
  }
  bossSpawnCooldown -= dt;
  if (bossSpawnCooldown <= 0 && !enemies.some(e => e.boss)) {
    // ===== v8: разные боссы в разных местах и в разное время =====
    const pbiome = biomes[Math.floor((player.x + player.w / 2) / TILE)] || 0;
    const ptyB = Math.floor((player.y + player.h / 2) / TILE);
    let bossType = null, chance = 0;
    if (ptyB > WORLD_H * 0.86) { bossType = 'heartofthedepths'; chance = 0.00018; }
    else if (ptyB > WORLD_H * 0.62) { bossType = Math.random() < 0.5 ? 'golemking' : 'golem'; chance = 0.00015; }
    else if (isNight) {
      chance = 0.00018;
      bossType = pbiome === 2 ? 'frostlord' : pbiome === 0 ? (Math.random() < 0.5 ? 'treant' : 'bigslime') : (Math.random() < 0.5 ? 'golem' : 'bigslime');
    }
    if (bossType && Math.random() < chance) {
      const side = Math.random() < 0.5 ? -1 : 1;
      const sx = player.x + side * (VW / 2 + 100);
      const txx = Math.floor(sx / TILE);
      if (txx > 0 && txx < WORLD_W) {
        const sy = heightmap[txx];
        const spot = findClearSpawn(19, 30, 4);
        if (spot) {
          const be = new Enemy(spot.x, spot.y, bossType);
          be.aggro = true;
          enemies.push(be);
          showMsg('⚠️ Босс: ' + (be.bossName || 'СЛИЗЕНЬ-КОРОЛЬ'));
          SFX.boss();
          shakeCamera(4);
          bossSpawnCooldown = 540;
        }
      }
    }
  }
  merchantSpawnCooldown -= dt;
  if (npcs.length < 1 && merchantSpawnCooldown <= 0 && Math.random() < 0.001) {
    const side = Math.random() < 0.5 ? -1 : 1;
    const sx = player.x + side * (VW / 2 + 50);
    const txx = Math.floor(sx / TILE);
    if (txx > 0 && txx < WORLD_W) {
      const sy = heightmap[txx];
      if (world[txx][sy] !== 0 && !BLOCKS[world[txx][sy]]?.liquid) { npcs.push(new NPC(txx * TILE, (sy - 2) * TILE, 'merchant')); showMsg('🧙 Появился Торговец!'); }
      merchantSpawnCooldown = 60;
    }
  }
  if (pty > WORLD_H * 0.48 && Math.random() < 0.012) {
    let nearA = 0;
    for (const n of npcs) if (!n.dead && n.type === 'agarthan' && Math.abs(n.x - player.x) < 1200) nearA++;
    if (nearA < 1) {
      const spot = findClearSpawn(11, 20, 4);
      if (spot) npcs.push(new NPC(spot.x, spot.y, 'agarthan'));
  }
    }
  }

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx; p.y += p.vy;
    p.vy += (p.g ?? 0.3);
    p.life--;
    if (p.life <= 0) particles.splice(i, 1);
  }
  let weatherKeep = 0;
  for (let i = 0; i < weatherParticles.length; i++) {
    const p = weatherParticles[i];
    const surface = heightmap[Math.max(0, Math.min(WORLD_W - 1, Math.floor(p.x / TILE)))];
    if (surface && p.y / TILE > surface + 4) continue;
    if (p.kind === 'snow' || p.kind === 'leaf') {
      p.phase += 0.045;
      p.vx += Math.sin(p.phase) * 0.03;
      if (p.kind === 'snow') p.vy = Math.min(p.vy + 0.006, 2.2);
    }
    p.x += p.vx; p.y += p.vy;
    p.life--;
    if (p.life <= 0) continue;
    weatherParticles[weatherKeep++] = p;
  }
  weatherParticles.length = weatherKeep;
  for (let i = fireflies.length - 1; i >= 0; i--) {
    const f = fireflies[i];
    f.x += f.vx + Math.sin(f.phase) * 0.2;
    f.y += f.vy + Math.cos(f.phase) * 0.2;
    f.phase += 0.05;
    f.life--;
    if (f.life <= 0) fireflies.splice(i, 1);
  }
  for (let i = shootingStars.length - 1; i >= 0; i--) {
    const s = shootingStars[i];
    s.x += s.vx; s.y += s.vy;
    s.life--;
    if (s.life <= 0) shootingStars.splice(i, 1);
  }
  updateItemsPhysics(dt);
  for (let i = damageNumbers.length - 1; i >= 0; i--) {
    const d = damageNumbers[i];
    d.y += d.vy;
    d.vy += 0.1;
    d.life--;
    if (d.life <= 0) damageNumbers.splice(i, 1);
  }
  // рост пшеницы (ИСПРАВЛЕНО: семена раньше никогда не прорастали)
  for (let k = 0; k < 40; k++) {
    const gx = Math.floor(player.x / TILE) + Math.floor((Math.random() - 0.5) * 120), gy = Math.floor(player.y / TILE) + Math.floor((Math.random() - 0.5) * 60);
    if (gx > 0 && gx < WORLD_W && gy > 0 && gy < WORLD_H && world[gx][gy] === 28 && Math.random() < 0.03) { world[gx][gy] = 29; addParticle(gx * TILE + 16, gy * TILE + 20, '#e8c872', 4, 2); }
  }
  updateAmbient(dt);
}
function updateAfterPhysics(rdt) {
  const FRAMES = Math.min(6, rdt * 120);   // сколько эталонных 120Гц-кадров прошло
  const dt = Math.min(0.05, rdt);          // реальные секунды для логики/вероятностей
  // ИСПРАВЛЕНО: смерть от лавы и голода тоже срабатывает
  if (player.hp <= 0 && !player.dead) {
    if(chestOpen)closeChest()
    if(benchOpen)closeBench()
    if(invOpen)toggleInventory()
    releaseControls()
    player.dead = true; player.hp = 0; fishing.active = false; player.hook = null;
    showMsg('💀 Вы погибли!');
    addParticle(player.x + player.w / 2, player.y + player.h / 2, '#ff3030', 30, 7);
    setTimeout(() => { player.dead = false; respawn(); }, 1800);
  }
  worldLifeAcc += rdt;
  if (worldLifeAcc >= 1 / 30) { updateWorldTick(Math.min(0.05, worldLifeAcc)); worldLifeAcc = 0; }
}

function damagePlayer(dmg) {
  if (player.dead || player.hurtCooldown > 0) return;
  const d = Math.max(1, Math.round(dmg - player.defense * 0.5));
  player.hp -= currentWorld?.diff==='hard'?d*1.5:d;
  player.hurtCooldown = 0.85;
  player.vy = -4.2; player.vx = (player.facing > 0 ? -1 : 1) * 3.2;
  addDamageNumber(player.x + player.w / 2, player.y, d, '#ff4444');
  addParticle(player.x + player.w / 2, player.y + player.h / 2, '#ff3030', 9, 4);
  shakeCamera(1.6);
  SFX.hurt();
  if (player.hp <= 0) player.hp = 0; // the physics tick schedules respawn
}
function damageEnemy(e, dmg,attacker=null) {
  if(e.dead)return
  if(network.session&&!network.host){
    if(e.netId)network.pending.push([++network.seq,['hit',e.netId,dmg]])
    e.hurtTimer=.16
    return
  }
  dmg = shieldDamage(e, dmg, attacker || player);
  e.hp -= dmg;
  e.hurtTimer = 0.2;
  for (const o of enemies) if (!o.dead && o !== e && Math.hypot(o.x - e.x, o.y - e.y) < 420) { o.memory = 6; o.sees = true; }   // сородичи слышат бой
  e.memory = 6;
  e.vx = (e.x > (attacker||player).x ? 1 : -1) * 5;
  e.vy = -4;
  addParticle(e.x + e.w / 2, e.y + e.h / 2, '#ff0000', 6);
  addDamageNumber(e.x + e.w / 2, e.y, dmg, '#ffcc00');
  if (e.hp <= 0) {
    e.dead = true;
    storyKill(e);
    addParticle(e.x + e.w / 2, e.y + e.h / 2, e.color, 15);
    if(attacker){
      const bonus=e.boss?(/КОРОЛЬ|СЕРДЦЕ/.test(e.bossName)?3:1):0
      journal(['loot',attacker.id,e.loot,e.xp+Math.round(e.xp*bonus*.4),!!e.boss])
      return
    }
    for (const [lid, n] of e.loot) {
      if (freeSpaceFor(lid) >= n) addToInventory(lid, n);
      else spawnDrop(lid, n, e.x + e.w / 2, e.y + e.h / 2);
    }
    gainXP(e.xp);
    if (e.boss) {
      showMsg('🏆 Босс повержен: ' + (e.bossName || 'БОСС') + '!');
      unlock('boss_slayer');
      shakeCamera(5);
      for (let k = 0; k < 40; k++) addParticle(e.x + e.w / 2, e.y + e.h / 2, ['#ffd75a', '#ff7a3a', '#fff1a0'][k % 3], 1, 9);
      const bonus = (e.bossName || '').includes('КОРОЛЬ') || (e.bossName || '').includes('СЕРДЦЕ') ? 3 : 1;
      gainXP(Math.round(e.xp * bonus * 0.4));
    }
  }
}

function gainXP(amount) {
  player.xp += amount;
  while (player.xp >= player.xpToNext) {
    player.xp -= player.xpToNext;
    player.level++;
    player.xpToNext = Math.floor(player.xpToNext * 1.5);
    player.maxHp += 10;
    player.hp = player.maxHp;
    player.maxMana += 5;
    player.mana = player.maxMana;
    showMsg('⭐ Уровень ' + player.level + '!');
    addParticle(player.x + player.w / 2, player.y + player.h / 2, '#ffcc00', 30, 8);
    SFX.levelup();
  }
}

function respawn() {
  player.hp = player.maxHp;
  player.fallDistance=0;player.wasGround=false;player.onGround=false;player.hurtCooldown=2.5
  player.hook=null;player.onCrust=false;player.mineTarget=null;player.mineProgress=0
  player.food = player.maxFood;
  player.mana = player.maxMana;
  spawnPlayer();
}

function showMsg(text) {
  const el = document.getElementById('msg');
  el.textContent = text;
  el.style.opacity = '1';
  clearTimeout(el._t);
  el._t = setTimeout(() => el.style.opacity = '0', 2500);
}

function unlock(id) {
  if (player.achievements.has(id)) return;
  player.achievements.add(id);
  const names = {
    first_wood: '🌲 Первое дерево', first_ore: '⛏️ Шахтёр', diamond: '💎 Алмазная лихорадка',
    boss_slayer: '👑 Убийца боссов', full_iron: '🛡️ Железный человек', deep: '🕳️ Глубоко внизу',
    hell: '🔥 Врата ада', merchant: 'Покупатель', pet: '🐾 Друг животных', magic: '✨ Маг',
    golem: '🗿 Покоритель големов', combo: '⚡ Комбо-мастер',
    ruby: '🔴 Рубиновый магнат', mine: '⛏️ Владыка шахт', ruins: '🏚️ Лазутчик руин',
  };
  const el = document.getElementById('achievement');
  el.textContent = '🏆 ' + (names[id] || id);
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 3000);
  SFX.levelup();
}

function checkAchievements() {
  if (countItem('wood') >= 1 && !player.achievements.has('first_wood')) unlock('first_wood');
  if ((countItem('copper') + countItem('iron') + countItem('gold')) >= 1 && !player.achievements.has('first_ore')) unlock('first_ore');
  if (countItem('diamond') >= 1 && !player.achievements.has('diamond')) unlock('diamond');
  if (player.y / TILE > WORLD_H * 0.7 && !player.achievements.has('deep')) unlock('deep');
  if (player.y / TILE > WORLD_H * 0.9 && !player.achievements.has('hell')) unlock('hell');
  let ironArmor = 0;
  for (const k of ['head', 'body', 'legs']) if (player.equipment[k]?.id?.startsWith('ib')) ironArmor++;
  if (ironArmor >= 3 && !player.achievements.has('full_iron')) unlock('full_iron');
  if (pets.length > 0 && !player.achievements.has('pet')) unlock('pet');
  if (player.comboCount >= 5 && !player.achievements.has('combo')) unlock('combo');
  if (!player.achievements.has('ruins') && ruins.some(rx => Math.abs(Math.floor(player.x / TILE) - rx) <= 3)) unlock('ruins');
  if (countItem('ruby') >= 1 && !player.achievements.has('ruby')) unlock('ruby');
  { const ptx3 = Math.floor(player.x / TILE), pty3 = Math.floor(player.y / TILE);
    if (pty3 > 20 && mines.some(m => (Math.abs(ptx3 - m.x1) <= 1 || Math.abs(ptx3 - m.x2) <= 1)) && !player.achievements.has('mine')) unlock('mine'); }
}

function getBlockDrops(block) {
  if (block === 39) return [['ladder', 1]];
  if (block === 40 || block === 41) return [['plank', 2]];
  if (block === 42) return Math.random() < 0.5 ? [['iron', 1]] : [];
  if (block === 43) { const ores = ['coal', 'copper', 'iron', 'gold']; return [['iron', 2], [ores[Math.floor(Math.random() * 4)], 3 + Math.floor(Math.random() * 4)]]; }
  if (block === 44) return [['lantern', 1]];
  if (block === 28) return [['seed', 1]];
  if (block === 29) return [['wheat', 1], ['seed', 1 + Math.floor(Math.random() * 2)]];
  if (block === 32) return [['vine', 1]];
  if (block === 33) return [['moss', 1]];
  if (block === 34) return [['crystal', 1 + (Math.random() < 0.4 ? 1 : 0)]];
  if (block === 35) return [['glowshroom', 1]];
  if (block === 36) return [['stone', 1]];
  if (block === 2) return [['dirt', 1]];
  if (block === 1) return [['dirt', 1]];
  if (block === 3) return Math.random() < 0.22 ? [['stone', 1], ['flint', 1]] : [['stone', 1]];
  if (block === 4) return [['wood', 1]];
  if (block === 38) return [['wood', 1]];
  if (block === 5) {
    const r = Math.random();
    if (r < 0.2) return [['seed', 1]];
    if (r < 0.4) return [['leaves', 1]];
    if (r < 0.45) return [['apple', 1]];
    if (r < 0.62) return [['fiber', 1]];
    if (r < 0.72) return [['petal', 1]];
    return [];
  }
  if (block === 6) return [['coal', 1]];
  if (block === 7) return [['copper', 1]];
  if (block === 8) return [['iron', 1]];
  if (block === 9) return [['silver', 1]];
  if (block === 10) return [['gold', 1]];
  if (block === 11) return [['diamond', 1]];
  if (block === 12) return [['plank', 1]];
  if (block === 13) return [['bench', 1]];
  if (block === 14) return [['sand', 1]];
  if (block === 15) return [['snow', 1]];
  if (block === 16) return [['ice', 1]];
  if (block === 17) return [['cactus', 1]];
  if (block === 21) return [['chest', 1]];
  if (block === 22) return [['glass', 1]];
  if (block === 23) return [['brick', 1]];
  if (block === 24) return Math.random() < 0.7 ? [['flower', 1], ['petal', 1]] : [['flower', 1]];
  if (block === 25) return [['mushroom', 1]];
  if (block === 26) {
    const grass = Math.random() < 0.3 ? [['seed', 1]] : [['tallgrass', 1]];
    if (Math.random() < 0.55) grass.push(['fiber', 1]);
    return grass;
  }
  if (block === 27) return [['torch', 1]];
  if (block === 29) return [['wheat', 1]];
  if (block === 30) return [['hellstone', 1]];
  if (block === 31) return [['obsidian', 1]];
  if (block === 37) return [['ruby', 1]];
  if (block === 45) return [['oakplank', 1]];
  if (block === 46) return [['marble', 1]];
  if (block === 47) return [['goldblock', 1]];
  if (block === 48) return [['crystalblock', 1]];
  if (block === 49) return [['roof', 1]];
  if (block === 50) return [['windowp', 1]];
  if (block === 51) return [['lampblock', 1]];
  if (block === 52) return [['clay', 1]];
  if (block === 54) return [['counter', 1]];
  if (block === 60 || block === 61) return [['door', 1]];
  if (block === 55) return [['wood', 1 + (Math.random() < 0.5 ? 1 : 0)]];
  if (block === 56) return [['tin', 1]];
  if (block === 57) return [['platinum', 1]];
  if (block === 58) return [['amethyst', 1]];
  if (block === 59) return [['titanium', 1]];
  return [];
}

// ============ ПЕРЕТАСКИВАНИЕ ПРЕДМЕТОВ (хотбар, инвентарь, сундук) ============
let chestOpen = false;
let openChestRef = null;
const CHEST_CAP = 27;
let chestSlots = new Array(CHEST_CAP).fill(null);
let dragItem = null;
let dragMoved = false, dragDownTime = 0, downStartX = 0, downStartY = 0;
let lastMouseX = 0, lastMouseY = 0;

function fillSlot(el, item, size = 30) {
  if (!item) return;
  el.appendChild(ico(item.id, size));
  const it = ITEMS[item.id];
  if (item.count > 1) {
    const c = document.createElement('div');
    c.className = 'count';
    c.textContent = item.count;
    el.appendChild(c);
  }
  if (it?.maxDura) {
    const max = it.maxDura, cur = Math.max(0, item.dura !== undefined ? item.dura : max);
    const r = Math.max(0, Math.min(1, cur / max));
    const bar = document.createElement('div'); bar.className = 'dura-bar';
    const fill = document.createElement('div'); fill.className = 'dura-fill';
    fill.style.width = (r * 100).toFixed(1) + '%';
    fill.style.background = r > 0.5 ? '#4f4' : r > 0.2 ? '#fc4' : '#f44';
    bar.appendChild(fill); el.appendChild(bar);
  }
}
function areaArr(area) { return area === 'chest' ? chestSlots : area === 'pack' ? player.pack : player.inv; }
function packActive() { return !!player.equipment.back; }
function slotItem(area, index) { return areaArr(area)[index]; }
function refreshPanels() {
  updateHotbar();
  if (invOpen) updateInventoryUI();
  if (chestOpen) renderChestUI();
}
function showDragGhost(item, x, y) {
  const g = document.getElementById('drag-ghost');
  g.innerHTML = '';
  g.appendChild(ico(item.id, 40));
  g.style.display = 'block';
  g.style.left = (x - 20) + 'px';
  g.style.top = (y - 20) + 'px';
}
function moveDragGhost(x, y) {
  const g = document.getElementById('drag-ghost');
  if (g.style.display !== 'none') { g.style.left = (x - 20) + 'px'; g.style.top = (y - 20) + 'px'; }
}
function hideDragGhost() { document.getElementById('drag-ghost').style.display = 'none'; }

function onSlotMouseDown(e, area, index) {
  e.preventDefault();
  hideTooltip();
  if (e.button !== 0) return;
  const arr = areaArr(area);
  if (e.shiftKey) { quickTransfer(area, index); return; }
  if (dragItem) { tryPlace(area, index); return; }
  const slot = arr[index];
  if (!slot) return;
  dragItem = { id: slot.id, count: slot.count };
  if (slot.dura !== undefined) dragItem.dura = slot.dura;
  arr[index] = null;
  dragMoved = false; dragDownTime = performance.now(); downStartX = e.clientX; downStartY = e.clientY;
  showDragGhost(dragItem, e.clientX, e.clientY);
  refreshPanels();
}
function tryPlace(area, index) {
  if (!dragItem) return;
  const arr = areaArr(area);
  const s = arr[index];
  if (!s) { arr[index] = dragItem; dragItem = null; hideDragGhost(); refreshPanels(); return; }
  if (s.id === dragItem.id && s.dura === undefined && dragItem.dura === undefined && !ITEMS[s.id]?.maxDura && s.count < ITEMS[s.id].stack) {
    const add = Math.min(dragItem.count, ITEMS[s.id].stack - s.count);
    s.count += add;
    dragItem.count -= add;
    if (dragItem.count <= 0) { dragItem = null; hideDragGhost(); }
    refreshPanels();
    return;
  }
  arr[index] = dragItem;
  dragItem = s;
  showDragGhost(dragItem, lastMouseX, lastMouseY);
  refreshPanels();
}
function equipArmorFromSlot(index) {
  const item = player.inv[index];
  if (!item) return;
  const it = ITEMS[item.id];
  if (!it?.armor) return;
  const slotName = it.armor;
  const old = player.equipment[slotName];
  player.equipment[slotName] = { id: item.id, count: 1 };
  item.count--;
  if (item.count <= 0) player.inv[index] = null;
  if (old) addToInventory(old.id, old.count);
  updateEquipmentUI();
  refreshPanels();
  showMsg('🛡️ ' + it.name + ' экипирован');
  SFX.craft();
}
function quickTransfer(area, index) {
  if (area === 'pack') {
    const s = player.pack[index];
    if (!s) return;
    let left = s.count;
    const tool = !!ITEMS[s.id]?.maxDura || s.dura !== undefined;
    if (!tool) {
      for (const slot of player.inv) {
        if (slot && slot.id === s.id && slot.count < ITEMS[s.id].stack) {
          const add = Math.min(left, ITEMS[s.id].stack - slot.count);
          slot.count += add; left -= add;
        }
      }
    }
    for (let i = 0; i < player.inv.length && left > 0; i++) {
      if (player.inv[i]) continue;
      if (tool) { player.inv[i] = { id: s.id, count: 1, ...(s.dura != null ? { dura: s.dura } : {}) }; left -= 1; break; }
      const add = Math.min(left, ITEMS[s.id].stack);
      player.inv[i] = { id: s.id, count: add }; left -= add;
    }
    if (left <= 0) player.pack[index] = null; else s.count = left;
    refreshPanels();
    return;
  }
  if (area === 'inv' && !chestOpen) {
    const s = player.inv[index];
    if (s && ITEMS[s.id]?.armor) { equipArmorFromSlot(index); return; }
    if (s && packActive()) {
      for (let i = 0; i < player.pack.length; i++) if (!player.pack[i]) { player.pack[i] = s; player.inv[index] = null; refreshPanels(); return; }
    }
    return;
  }
  const srcArr = areaArr(area);
  const s = srcArr[index];
  if (!s) return;
  const dstArr = area === 'chest' ? player.inv : chestSlots;
  if (s.dura === undefined && !ITEMS[s.id]?.maxDura) {
    for (const d of dstArr) {
      if (d && d.id === s.id && d.dura === undefined && !ITEMS[d.id]?.maxDura && d.count < ITEMS[d.id].stack) {
        const add = Math.min(s.count, ITEMS[d.id].stack - d.count);
        d.count += add; s.count -= add;
        if (s.count <= 0) { srcArr[index] = null; refreshPanels(); return; }
      }
    }
  }
  for (let i = 0; i < dstArr.length; i++) {
    if (!dstArr[i]) { dstArr[i] = s; srcArr[index] = null; refreshPanels(); return; }
  }
}
function onSlotMouseUp(e, area, index) {
  if (e.button !== 0 || !dragItem) return;
  if (dragMoved) tryPlace(area, index);
}
function onSlotRightClick(e, area, index) {
  e.preventDefault();
  hideTooltip();
  const arr = areaArr(area);
  const s = arr[index];
  if (!dragItem) {
    if (s && s.count > 1) {
      const half = Math.ceil(s.count / 2);
      dragItem = { id: s.id, count: half };
      s.count -= half;
      showDragGhost(dragItem, e.clientX, e.clientY);
      refreshPanels();
    } else if (s) {
      dragItem = { id: s.id, count: s.count };
      if (s.dura !== undefined) dragItem.dura = s.dura;
      arr[index] = null;
      showDragGhost(dragItem, e.clientX, e.clientY);
      refreshPanels();
    }
    return;
  }
  const it = ITEMS[dragItem.id];
  if (!s) {
    arr[index] = (dragItem.dura !== undefined)
      ? { id: dragItem.id, count: 1, dura: dragItem.dura }
      : { id: dragItem.id, count: 1 };
    dragItem.count -= 1;
  } else if (s.id === dragItem.id && dragItem.dura === undefined && s.dura === undefined && !it?.maxDura && s.count < it.stack) {
    s.count += 1;
    dragItem.count -= 1;
  }
  if (dragItem.count <= 0) { dragItem = null; hideDragGhost(); }
  refreshPanels();
}
function bindSlot(el, area, index) {
  el.onmousedown = e => onSlotMouseDown(e, area, index);
  el.onmouseup = e => { e._slot = true; onSlotMouseUp(e, area, index); };
  el.oncontextmenu = e => onSlotRightClick(e, area, index);
  el.ondblclick = () => quickTransfer(area, index);
  el.onmouseenter = () => { if (!dragItem) showTooltip(slotItem(area, index), el); };
  el.className = (el.className || '');
  el.onmouseleave = hideTooltip;
}
function returnDragItem() {
  if (!dragItem) return;
  const ok = addToInventory(dragItem.id, dragItem.count, dragItem.dura);
  if (!ok) {
    itemDrops.push({
      x: player.x + player.w / 2 - 8, y: player.y + 10,
      vx: (Math.random() - 0.5) * 2, vy: -2.5,
      w: 16, h: 16, id: dragItem.id, count: dragItem.count, dura: dragItem.dura,
      age: 0, seed: Math.random() * 6.28,
    });
  }
  dragItem = null;
  hideDragGhost();
}
document.addEventListener('mousemove', e => {
  lastMouseX = e.clientX; lastMouseY = e.clientY;
  if (dragItem) {
    moveDragGhost(e.clientX, e.clientY);
    if (Math.hypot(e.clientX - downStartX, e.clientY - downStartY) > 6) dragMoved = true;
  }
});

// ===== Сундук: открытие, рендер, синхронизация =====
function renderChestUI() {
  const g = document.getElementById('chest-grid');
  g.innerHTML = '';
  for (let i = 0; i < CHEST_CAP; i++) {
    const s = document.createElement('div');
    s.className = 'mini-slot cslot';
    fillSlot(s, chestSlots[i]);
    bindSlot(s, 'chest', i);
    g.appendChild(s);
  }
  const gi = document.getElementById('chest-inv-grid');
  gi.innerHTML = '';
  for (let i = 0; i < player.inv.length; i++) {
    const s = document.createElement('div');
    s.className = 'mini-slot cslot';
    fillSlot(s, player.inv[i]);
    bindSlot(s, 'inv', i);
    gi.appendChild(s);
  }
  syncChest();
  updateHotbar();
}
function syncChest() {
  if (!openChestRef) return;
  const before=JSON.stringify(openChestRef.items)
  openChestRef.items = [];
  for (const s of chestSlots) {
    if (!s) continue;
    openChestRef.items.push(s.dura !== undefined
      ? { id: s.id, count: s.count, dura: s.dura }
      : { id: s.id, count: s.count });
  }
  if(network.session&&JSON.stringify(openChestRef.items)!==before){
    journal(['store',openChestRef.x,openChestRef.y,structuredClone(openChestRef.items)])
  }
}
function openChestUI(entry,confirmed=false) {
  if(network.session&&!confirmed){
    if(leases.has(entry.x*WORLD_H+entry.y))return showMsg('Сундук уже открыт другим игроком')
    if(!network.host){
      if(!network.claim)network.claim=enqueue(['claim',entry.x,entry.y])
      return
    }
  }
  releaseControls();
  openChestRef = entry;
  chestSlots = new Array(CHEST_CAP).fill(null);
  const spill = [];
  for (const src of entry.items) {
    const item = { ...src };
    if (item.dura === undefined && !ITEMS[item.id]?.maxDura) {
      for (let i = 0; i < CHEST_CAP && item.count > 0; i++) {
        const s = chestSlots[i];
        if (s && s.id === item.id && s.dura === undefined && !ITEMS[s.id]?.maxDura && s.count < ITEMS[s.id].stack) {
          const add = Math.min(item.count, ITEMS[s.id].stack - s.count);
          s.count += add; item.count -= add;
        }
      }
    }
    while (item.count > 0) {
      const i = chestSlots.findIndex(s => !s);
      if (i < 0) { spill.push(item); break; }
      const isTool = !!ITEMS[item.id]?.maxDura || item.dura !== undefined;
      const put = isTool ? 1 : Math.min(item.count, ITEMS[item.id].stack);
      chestSlots[i] = { id: item.id, count: put };
      if (item.dura !== undefined) chestSlots[i].dura = item.dura;
      item.count -= put;
    }
  }
  // переполнение не теряем — выбрасываем перед сундуком
  for (const s of spill) {
    itemDrops.push({
      x: entry.x * TILE + Math.random() * TILE, y: entry.y * TILE,
      vx: (Math.random() - 0.5) * 2.4, vy: -2.5 - Math.random() * 2,
      w: 16, h: 16, id: s.id, count: s.count, dura: s.dura,
      age: 0, seed: Math.random() * 6.28,
    });
  }
  chestOpen = true;
  document.getElementById('chestui').style.display = 'block';
  SFX.pickup();
  renderChestUI();
}
function closeChest() {
  if (!chestOpen) return;
  syncChest();
  if (network.session&&openChestRef) {
    const row=['box',openChestRef.x,openChestRef.y,structuredClone(openChestRef.items)]
    if(network.host)network.log.push(row)
    else network.pending.push([++network.seq,row])
  }
  chestOpen = false;
  openChestRef = null;
  document.getElementById('chestui').style.display = 'none';
  returnDragItem();
  updateHotbar();
}

// ============ ИНВЕНТАРЬ ============
function addToInventory(id, count, dura) {
  const isTool = !!ITEMS[id]?.maxDura;
  if (!isTool) {
    for (const slot of player.inv) {
      if (slot && slot.id === id && slot.count < ITEMS[id].stack) {
        const add = Math.min(count, ITEMS[id].stack - slot.count);
        slot.count += add;
        count -= add;
        if (count <= 0) { updateHotbar(); return true; }
      }
    }
  }
  for (let i = 0; i < player.inv.length; i++) {
    if (!player.inv[i]) {
      if (isTool) {
        player.inv[i] = { id, count: 1, dura: dura !== undefined ? dura : ITEMS[id].maxDura };
        count -= 1;
        updateHotbar();
        if (count <= 0) return true;
      } else {
        const add = Math.min(count, ITEMS[id].stack);
        player.inv[i] = { id, count: add };
        count -= add;
        updateHotbar();
        if (count <= 0) return true;
      }
    }
  }
  if (packActive()) {
    for (let i = 0; i < player.pack.length && count > 0; i++) {
      const slot = player.pack[i];
      if (slot && !isTool && slot.id === id && slot.count < ITEMS[id].stack) {
        const add = Math.min(count, ITEMS[id].stack - slot.count);
        slot.count += add; count -= add;
      }
    }
    for (let i = 0; i < player.pack.length && count > 0; i++) {
      if (!player.pack[i]) {
        if (isTool) { player.pack[i] = { id, count: 1, dura: dura !== undefined ? dura : ITEMS[id].maxDura }; count -= 1; }
        else { const add = Math.min(count, ITEMS[id].stack); player.pack[i] = { id, count: add }; count -= add; }
      }
    }
  }
  updateHotbar();
  return count <= 0;
}

function freeSpaceFor(id) {
  if (ITEMS[id]?.maxDura) { let n = 0; for (const s of player.inv) if (!s) n++; return n; }
  let room = 0;
  for (const s of player.inv) {
    if (!s) room += ITEMS[id].stack;
    else if (s.id === id) room += Math.max(0, ITEMS[id].stack - s.count);
  }
  return room;
}

function dropItem() {
  const slot = player.inv[player.hotbar];
  if (!slot) return;
  const n = (keys['shift'] ? slot.count : 1);
  const dropped = { id: slot.id, count: n };
  if (slot.dura !== undefined) dropped.dura = slot.dura;
  if(itemDrops.length>=120)return showMsg('Подбери предметы с земли')
  slot.count -= n;
  if (slot.count <= 0) player.inv[player.hotbar] = null;
  updateHotbar();
  if(network.session){
    if(network.host)tossStack(player,dropped);else enqueue(['toss',dropped])
  }else{
    itemDrops.push({
      x: player.x + player.w / 2 + player.facing * 18 - 8,
      y: player.y + player.h * 0.35,
      vx: player.facing * (1.4 + Math.random() * 0.8),
      vy: -3.6 - Math.random() * 1.4,
      w: 16, h: 16,
      id: dropped.id, count: dropped.count, dura: dropped.dura,
      age: 0, seed: Math.random() * 6.28,
    });
  }
  playSound(520, 0.07, 'square', 0.05);
}

function updateHotbar() {
  const hb = document.getElementById('hotbar');
  hb.innerHTML = '';
  for (let i = 0; i < 9; i++) {
    const slot = document.createElement('div');
    slot.className = 'slot rar' + rarityOf(player.inv[i]) + (i === player.hotbar ? ' active' : '');
    const key = document.createElement('div');
    key.className = 'key';
    key.textContent = i + 1;
    slot.appendChild(key);
    fillSlot(slot, player.inv[i], 36);
    bindSlot(slot, 'inv', i);
    hb.appendChild(slot);
  }
  const nm = document.getElementById('itemname');
  const heldNow = player.inv[player.hotbar];
  if (heldNow) { nm.textContent = ITEMS[heldNow.id]?.name || ''; nm.style.display = 'block'; }
  else { nm.textContent = 'Кулаки'; nm.style.display = 'block'; }
}

const EQ_SVG = {
  head: '<svg viewBox="0 0 24 24" fill="none" stroke="#9ab0ff" stroke-width="1.6"><path d="M5 15V11a7 7 0 0 1 14 0v4l-2.5.8v-2.4h-9v2.4z"/><path d="M9 17v3M15 17v3"/></svg>',
  body: '<svg viewBox="0 0 24 24" fill="none" stroke="#9ab0ff" stroke-width="1.6"><path d="M9 3 5 5v6h2v10h10V11h2V5l-4-2-3 2z"/><path d="M12 5v16M9 12h6"/></svg>',
  legs: '<svg viewBox="0 0 24 24" fill="none" stroke="#9ab0ff" stroke-width="1.6"><path d="M7 3h10l1 18h-4l-2-9-2 9H6z"/><path d="M7 7h10"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="#9ab0ff" stroke-width="1.6"><path d="M7 7h10v12H7z"/><path d="M9 7V5h6v2M12 11v5"/></svg>',
};
function updateEquipmentUI() {
  for (const k of ['head', 'body', 'legs', 'back']) {
    const el = document.querySelector(`.eq-slot[data-slot="${k}"]`);
    if (!el) continue;
    const eqName = { head: 'Шлем', body: 'Нагрудник', legs: 'Поножи', back: 'Рюкзак' }[k];
    el.innerHTML = `<div class="eq-ph" data-ph="${k}">${EQ_SVG[k] || ''}</div><div class="label">${eqName}</div>`;
    const eq = player.equipment[k];
    if (eq) {
      const ic = ico(eq.id, 44); ic.style.position = 'relative'; ic.style.zIndex = '2';
      el.appendChild(ic);
    }
    // снять броню кликом
    el.onclick = () => {
      const cur = player.equipment[k];
      if (!cur) return;
      if (addToInventory(cur.id, 1)) {
        player.equipment[k] = null;
        updateEquipmentUI(); updateInventoryUI();
        SFX.pickup();
      }
    };
    // ===== v9: перетаскивание брони в слот =====
    el.ondragover = e => {
      if (!dragItem || !ITEMS[dragItem.id]?.armor) return;
      const it = ITEMS[dragItem.id];
      e.preventDefault();
      el.classList.toggle('drop-ok', it.armor === k);
      el.classList.toggle('drop-no', it.armor !== k);
    };
    el.ondragleave = () => { el.classList.remove('drop-ok', 'drop-no'); };
    el.ondrop = e => {
      e.preventDefault();
      el.classList.remove('drop-ok', 'drop-no');
      if (!dragItem) return;
      const it = ITEMS[dragItem.id];
      if (!it?.armor) return;
      if (it.armor !== k) { showMsg('Это не для этого слота'); return; }
      const old = player.equipment[k];
      player.equipment[k] = { id: dragItem.id, count: 1, ...(dragItem.dura !== undefined ? { dura: dragItem.dura } : {}) };
      if (old) addToInventory(old.id, 1);
      dragItem = null; hideDragGhost();
      updateEquipmentUI(); updateInventoryUI(); updateHotbar();
      showMsg('🛡️ ' + it.name + ' надет');
      SFX.craft();
    };
    // поддержка HTML5 drag из инвентаря
    el.onmousedown = e => {
      if (!dragItem) return;
      const it = ITEMS[dragItem.id];
      if (!it?.armor || it.armor !== k) return;
      e.preventDefault();
      const old = player.equipment[k];
      player.equipment[k] = { id: dragItem.id, count: 1, ...(dragItem.dura !== undefined ? { dura: dragItem.dura } : {}) };
      if (old) addToInventory(old.id, 1);
      dragItem = null; hideDragGhost();
      updateEquipmentUI(); updateInventoryUI(); updateHotbar();
      showMsg('🛡️ ' + it.name + ' надет');
      SFX.craft();
    };
  }
}
// слот брони должен принимать «клик отпусканием» из инвентаря
function tryEquipFromDrop(index) {
  const item = player.inv[index];
  if (!item) return false;
  const it = ITEMS[item.id];
  if (!it?.armor) return false;
  const k = it.armor;
  const old = player.equipment[k];
  player.equipment[k] = { id: item.id, count: 1, ...(item.dura !== undefined ? { dura: item.dura } : {}) };
  player.inv[index] = null;
  if (old) addToInventory(old.id, 1);
  updateEquipmentUI(); updateInventoryUI(); updateHotbar();
  showMsg('🛡️ ' + it.name + ' надет');
  SFX.craft();
  return true;
}

let invTab = 'all';
const TAB_CATS = { all: null, block: ['block'], tool: ['tool'], weapon: ['weapon'], armor: ['armor'], food: ['food', 'potion'], material: ['material', 'ore', 'currency', 'special', 'seed', 'station', 'decor', 'ammo'] };
function tabMatch(it) { const cats = TAB_CATS[invTab]; if (!cats) return true; if (!it) return true; return cats.includes(it.cat); }
function updateCharStats() {
  const el = document.getElementById('charstats');
  if (!el) return;
  const held = player.inv[player.hotbar]; const hi = held && ITEMS[held.id];
  let dps = 0;
  if (hi?.dmg) dps = Math.round(hi.dmg / (hi.speed || 0.35));
  const pct = (a, b) => Math.max(0, Math.min(100, a / (b || 1) * 100));
  el.innerHTML = `
    <div class="cs-title">Характеристики</div>
    <div class="cs-num"><span class="k">Здоровье</span><span class="v">${Math.ceil(player.hp)}<span class="mx"> / ${player.maxHp}</span></span></div>
    <div class="cs-bar"><i style="width:${pct(player.hp, player.maxHp)}%;background:linear-gradient(90deg,#d92b47,#ff8a9c)"></i></div>
    <div class="cs-num"><span class="k">Сытость</span><span class="v">${Math.ceil(player.food)}<span class="mx"> / ${player.maxFood}</span></span></div>
    <div class="cs-bar"><i style="width:${pct(player.food, player.maxFood)}%;background:linear-gradient(90deg,#e08a2a,#ffce7a)"></i></div>
    <div class="cs-num"><span class="k">Мана</span><span class="v">${Math.floor(player.mana)}<span class="mx"> / ${player.maxMana}</span></span></div>
    <div class="cs-bar"><i style="width:${pct(player.mana, player.maxMana)}%;background:linear-gradient(90deg,#3a72e8,#8ec2ff)"></i></div>
    <div class="cs-grid">
      <div class="cs-cell"><div class="k">Уровень</div><div class="v">${player.level}<small>${player.xp}/${player.xpToNext}</small></div></div>
      <div class="cs-cell"><div class="k">Защита</div><div class="v">${player.defense}</div></div>
      <div class="cs-cell"><div class="k">Урон</div><div class="v">${hi?.dmg ? hi.dmg : '—'}${hi?.dmg ? `<small>DPS ${dps}</small>` : ''}</div></div>
      <div class="cs-cell"><div class="k">Инструм.</div><div class="v">${hi?.power ? hi.power : hi?.axe ? hi.axe : '—'}${hi?.axe ? '<small>топор</small>' : ''}</div></div>
      <div class="cs-cell"><div class="k">Монеты</div><div class="v">${countItem('coin')}</div></div>
      <div class="cs-cell"><div class="k">Достижения</div><div class="v">${player.achievements.size}</div></div>
    </div>`;
}
function updateInventoryUI() {
  const grid = document.getElementById('inv-grid');
  grid.innerHTML = '';
  for (let i = 0; i < 40; i++) {
    const slot = document.createElement('div');
    slot.className = 'mini-slot';
    const item = player.inv[i];
    const it = item && ITEMS[item.id];
    slot.classList.add('rar' + rarityOf(item));
    if (item && invTab !== 'all' && !tabMatch(it)) slot.style.opacity = '0.22';
    fillSlot(slot, item, 34);
    bindSlot(slot, 'inv', i);
    grid.appendChild(slot);
  }
  const pg = document.getElementById('pack-grid');
  const plab = document.getElementById('pack-label');
  if (pg && plab) {
    const on = packActive();
    plab.textContent = on ? 'Рюкзак · 12 ячеек' : 'Рюкзак не надет — скрафти или купи у торговца';
    pg.innerHTML = '';
    pg.style.opacity = on ? '1' : '0.45';
    if (on) {
      for (let i = 0; i < player.pack.length; i++) {
        const slot = document.createElement('div');
        slot.className = 'mini-slot rar' + rarityOf(player.pack[i]);
        fillSlot(slot, player.pack[i], 34);
        bindSlot(slot, 'pack', i);
        pg.appendChild(slot);
      }
    }
  }
  updateEquipmentUI();
  updateCharStats();
  const rec = document.getElementById('recipes');
  rec.innerHTML = '';
  const shown = RECIPES.filter(r => invTab === 'all' || tabMatch(ITEMS[r.out[0]]) || (invTab === 'material'));
  for (const r of shown) {
    const row = document.createElement('div');
    row.className = 'recipe';
    let canCraft = true;
    for (const [id, n] of r.in) if (countItem(id) < n) canCraft = false;
    if (r.need === 'bench' && !nearWorkbench()) canCraft = false;
    if (!canCraft) row.classList.add('disabled');
    const outIt = ITEMS[r.out[0]];
    const outIc = document.createElement('div'); outIc.className = 'mini-slot rar' + rarityOf({ id: r.out[0] }); outIc.appendChild(ico(r.out[0], 26));
    const cnt2 = document.createElement('div'); cnt2.className = 'count'; cnt2.textContent = r.out[1]; outIc.appendChild(cnt2);
    row.appendChild(outIc);
    for (const [id, n] of r.in) {
      const s = document.createElement('div');
      s.className = 'mini-slot';
      s.style.width = s.style.height = '28px';
      s.appendChild(ico(id, 20));
      const c = document.createElement('div');
      c.className = 'count';
      c.textContent = countItem(id) + '/' + n;
      c.style.fontSize = '9px';
      s.appendChild(c);
      row.appendChild(s);
    }
    const name = document.createElement('div');
    name.className = 'rname';
    name.textContent = outIt.name;
    row.appendChild(name);
    const stat = document.createElement('div');
    stat.className = 'rstat';
    stat.textContent = [outIt.dmg ? '⚔' + outIt.dmg : '', outIt.power ? '⛏' + outIt.power : '', outIt.axe ? '🪓' + outIt.axe : '', outIt.defense ? '🛡' + outIt.defense : '', outIt.food ? '🍖+' + outIt.food : ''].filter(Boolean).join(' ');
    row.appendChild(stat);
    if (canCraft) {
      row.onclick = () => {
        for (const [id, n] of r.in) removeFromInventory(id, n);
        addToInventory(r.out[0], r.out[1]);
        updateInventoryUI();
        updateHotbar();
        showMsg('✨ ' + ITEMS[r.out[0]].name);
        checkAchievements();
        SFX.craft();
      };
    }
    rec.appendChild(row);
  }
}
function rarityOf(item) {
  if (!item) return 0;
  const it = ITEMS[item.id]; if (!it) return 0;
  const t = it.tier ?? (it.defense ? Math.min(6, Math.floor(it.defense / 2)) : null);
  if (it.cat === 'currency') return 3;
  if (t === null || t === undefined) return ['ore', 'special'].includes(it.cat) ? 2 : (it.cat === 'material' ? 1 : 0);
  return Math.max(0, Math.min(5, t));
}
function countItem(id) {
  let c = 0;
  for (const s of player.inv) if (s && s.id === id) c += s.count;
  if (packActive()) for (const s of player.pack) if (s && s.id === id) c += s.count;
  return c;
}
function removeFromInventory(id, n) {
  const piles = [player.inv];
  if (packActive()) piles.push(player.pack);
  for (const arr of piles) {
    for (const s of arr) {
      if (s && s.id === id) {
        const take = Math.min(n, s.count);
        s.count -= take;
        n -= take;
        if (n <= 0) break;
      }
    }
    if (n <= 0) break;
  }
  for (const arr of piles) for (let i = 0; i < arr.length; i++) if (arr[i] && arr[i].count <= 0) arr[i] = null;
}
function nearWorkbench() {
  const px = Math.floor((player.x + player.w / 2) / TILE);
  const py = Math.floor((player.y + player.h / 2) / TILE);
  for (let dx = -4; dx <= 4; dx++) {
    for (let dy = -4; dy <= 4; dy++) {
      const x = px + dx, y = py + dy;
      if (x >= 0 && x < WORLD_W && y >= 0 && y < WORLD_H && world[x][y] === 13) return true;
    }
  }
  return false;
}

function openMerchant(n) {
  releaseControls();
  unlock('merchant');
  shopOpen = true;
  shopNpc = n;
  shopTab = 'buy';
  document.getElementById('shop').style.display = 'block';
  renderShop();
  SFX.pickup();
}
const SELL_PRICES = {
  coin: 1, wood: 1, plank: 1, oakplank: 1, dirt: 1, stone: 1, sand: 1, snow: 1, ice: 1, clay: 1, moss: 1,
  coal: 3, copper: 4, tin: 4, iron: 7, silver: 10, gold: 16, bronze: 9, platinum: 24, titanium: 40,
  diamond: 38, ruby: 28, amethyst: 32, crystal: 9, hellstone: 11, obsidian: 8, golemCore: 60,
  gel: 1, bone: 2, feather: 2, sprig: 1, fiber: 1, flint: 2, petal: 2, wolfPelt: 6, magicDust: 7,
  apple: 2, bread: 4, meat: 3, cookedmeat: 8, fish: 4, cookedfish: 7, goldfish: 30, mushroom: 2,
  arrow: 1, torch: 1, rope: 1, ladder: 1, seed: 1, wheat: 2, heart: 22, star: 20, petfood: 5,
  brick: 2, glass: 2, marble: 3, roof: 2, windowp: 3, lampblock: 9, goldblock: 145, crystalblock: 36,
  leather: 4, counter: 6,
};
function sellPrice(id) {
  if (SELL_PRICES[id] !== undefined) return SELL_PRICES[id];
  const it = ITEMS[id] || {};
  if (it.dmg) return Math.max(3, Math.round(it.dmg * 0.8));
  if (it.power) return Math.max(3, Math.round(it.power * 1.2));
  if (it.defense) return Math.max(2, Math.round(it.defense * 1.5));
  return 2;
}
function shopRow(html) { return html; }
function renderShop() {
  const body = document.getElementById('shopbody');
  document.getElementById('shopcoins').textContent = countItem('coin');
  for (const t of document.querySelectorAll('#shop .sp-tab')) t.classList.toggle('on', t.dataset.sptab === shopTab);
  let html = '';
  if (shopTab === 'buy') {
    for (const [id, count, basePrice] of shopNpc.stock) {
      const it = ITEMS[id]; if (!it) continue;
      const owned = countItem(id);
      const canAfford = countItem('coin') >= basePrice;
      const desc = it.desc || ([it.dmg ? '⚔ ' + it.dmg : '', it.power ? '⛏ ' + it.power : '', it.defense ? '🛡 ' + it.defense : '', it.food ? '🍖 +' + it.food : ''].filter(Boolean).join(' · ') || 'Товар');
      html += `<div class="sp-item" data-buy="${id}">
        <div class="sic" id="shop-ic-${id}"></div>
        <div><div class="snm">${it.name} ×${count}${owned ? ` <span style="color:#9b8a6a;font-weight:normal;font-size:11px">(у тебя: ${owned})</span>` : ''}</div>
        <div class="sds">${desc}</div></div>
        <div class="sprice">${basePrice} ⛁</div>
        <button data-buybtn="${id}" ${canAfford ? '' : 'disabled'}>Купить</button>
      </div>`;
    }
  } else {
    const seen = {};
    for (const s of player.inv) if (s && s.id !== 'coin') seen[s.id] = (seen[s.id] || 0) + s.count;
    const ids = Object.keys(seen);
    if (!ids.length) html = '<div class="sp-empty">В рюкзаке пусто — ничего не продать.</div>';
    for (const id of ids) {
      const it = ITEMS[id]; if (!it) continue;
      const price = sellPrice(id);
      html += `<div class="sp-item" data-sell="${id}">
        <div class="sic" id="shop-ic-${id}"></div>
        <div><div class="snm">${it.name} ×${seen[id]}</div><div class="sds">Цена за штуку</div></div>
        <div class="sprice">${price} ⛁</div>
        <button class="sell" data-sellbtn="${id}">Продать 1</button>
        <button class="sell" data-sellallbtn="${id}">Продать всё</button>
      </div>`;
    }
  }
  body.innerHTML = html;
  // вставляем иконки (canvas)
  for (const el of body.querySelectorAll('.sic')) {
    const id = el.id.replace('shop-ic-', '');
    el.appendChild(ico(id, 38));
  }
  body.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    const bid = b.dataset.buybtn, sid = b.dataset.sellbtn, sidA = b.dataset.sellallbtn;
    if (bid) {
      const rec = shopNpc.stock.find(s => s[0] === bid); if (!rec) return;
      if (countItem('coin') < rec[2]) { showMsg('Не хватает монет!'); return; }
      removeFromInventory('coin', rec[2]); addToInventory(bid, rec[1]);
      SFX.coin(); renderShop(); updateHotbar(); if (invOpen) updateInventoryUI();
    } else if (sid) {
      if (countItem(sid) < 1) return;
      removeFromInventory(sid, 1); addToInventory('coin', sellPrice(sid));
      SFX.coin(); renderShop(); updateHotbar(); if (invOpen) updateInventoryUI();
    } else if (sidA) {
      const n = countItem(sidA); if (n < 1) return;
      removeFromInventory(sidA, n); addToInventory('coin', sellPrice(sidA) * n);
      SFX.coin(); renderShop(); updateHotbar(); if (invOpen) updateInventoryUI();
    }
  };
}
function closeMerchant() {
  shopOpen = false; document.getElementById('shop').style.display = 'none';
}

function showTooltip(item, el) {
  if (!item) return;
  const tt = document.getElementById('tooltip');
  const it = ITEMS[item.id];
  const rarNames = ['', 'Необычное', 'Редкое', 'Эпическое', 'Легендарное', 'Мифическое'];
  const rar = rarityOf(item);
  let html = `<div class="tname" style="color:${['#ffd75a','#7ee68a','#6ec4ff','#c990ff','#ffb340','#ff6a8a'][rar]}">${it.name}</div>`;
  if (rar) html += `<div class="ttype" style="color:${['','#5aa86a','#4a86c4','#8a5ac4','#b07a20','#b04a5a'][rar]}">${rarNames[rar]}</div>`;
  if (it.desc) html += `<div class="tdesc">${it.desc}</div>`;
  if (it.dmg) html += `<div class="tstat">⚔️ Урон: ${it.dmg}${it.speed ? ' · ⏱ ' + Math.round(it.speed * 100) / 100 + 'с' : ''}</div>`;
  if (it.defense) html += `<div class="tstat">🛡️ Защита: ${it.defense}</div>`;
  if (it.food) html += `<div class="tstat">🍖 Сытость: +${it.food}</div>`;
  if (it.power) html += `<div class="tstat">⛏️ Сила кирки: ${it.power}</div>`;
  if (it.axe) html += `<div class="tstat">🪓 Сила топора: ${it.axe}</div>`;
  if (it.mana) html += `<div class="tstat">✨ Мана: ${it.mana}</div>`;
  if (it.use) html += `<div class="tstat">⌨️ F — использовать</div>`;
  if (it.armor) html += `<div class="tstat">Двойной клик — экипировать</div>`;
  if (it.maxDura) {
    const cur = Math.ceil(item.dura !== undefined ? item.dura : it.maxDura);
    const r = Math.max(0, Math.min(1, cur / it.maxDura));
    html += `<div class="tstat">🔧 Прочность: ${cur}/${it.maxDura}</div>
    <div style="height:5px;background:#2a0a10;border-radius:3px;margin-top:3px;overflow:hidden"><div style="height:100%;width:${(r * 100).toFixed(0)}%;background:${r > 0.5 ? 'linear-gradient(90deg,#3a9a4a,#6ad86a)' : r > 0.2 ? 'linear-gradient(90deg,#b8861a,#ffd75a)' : 'linear-gradient(90deg,#a02a2a,#ff6a6a)'}"></div></div>`;
  }
  if (item.count > 1) html += `<div class="tstat">Количество: ${item.count}</div>`;
  tt.innerHTML = html;
  tt.style.display = 'block';
  const r = el.getBoundingClientRect();
  let lx = r.right + 8, ly = r.top;
  if (lx + 270 > innerWidth) lx = r.left - 278;
  if (ly + 180 > innerHeight) ly = Math.max(8, innerHeight - 190);
  tt.style.left = lx + 'px';
  tt.style.top = ly + 'px';
}
function hideTooltip() {
  document.getElementById('tooltip').style.display = 'none';
}

// ============ РЕНДЕР ============

// ===== ВЫБРОШЕННЫЕ ПРЕДМЕТЫ =====
function drawItemDrops(camX, camY) {
  for (const d of itemDrops) {
    const dx = d.x - camX, dy = d.y - camY;
    if (dx < -40 || dx > VW + 40 || dy < -40 || dy > VH + 40) continue;
    const bob = Math.sin(d.age * 4 + d.seed) * 2.5;
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.beginPath(); ctx.ellipse(dx + 8, dy + 13, 8, 2.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.drawImage(getItemIcon(d.id, 20), dx, dy + bob, 20, 20);
    if (d.count > 1) {
      ctx.fillStyle = '#fff'; ctx.font = 'bold 10px Courier New';
      ctx.textAlign = 'right';
      ctx.fillText(d.count, dx + 20, dy + 19 + bob);
      ctx.textAlign = 'left';
    }
    if (d.dura !== undefined && ITEMS[d.id]?.maxDura) {
      const r = d.dura / ITEMS[d.id].maxDura;
      ctx.fillStyle = '#000'; ctx.fillRect(dx, dy + 18 + bob, 20, 3);
      ctx.fillStyle = r > 0.5 ? '#4f4' : r > 0.2 ? '#fc4' : '#f44';
      ctx.fillRect(dx, dy + 18 + bob, Math.max(1, Math.round(20 * r)), 3);
    }
  }
}

function getSkyColor() {
  const t = gameTime;
  let r, g, b;
  if (t < 0.2) { r = 10; g = 10; b = 40; }
  else if (t < 0.3) { const k = (t - 0.2) / 0.1; r = 10 + k * 240; g = 10 + k * 140; b = 40 + k * 100; }
  else if (t < 0.7) { r = 135; g = 200; b = 235; }
  else if (t < 0.8) { const k = (t - 0.7) / 0.1; r = 135 + k * 100; g = 200 - k * 100; b = 235 - k * 100; }
  else { const k = (t - 0.8) / 0.2; r = 235 - k * 225; g = 100 - k * 90; b = 135 - k * 95; }
  if (weather === 'rain') { r *= 0.7; g *= 0.7; b *= 0.8; }
  return `rgb(${Math.floor(r)},${Math.floor(g)},${Math.floor(b)})`;
}

function getDarkness() {
  const t = gameTime;
  let d = 0;
  if (t < 0.2 || t > 0.8) d = 0.6;
  else if (t < 0.3) d = 0.6 * (1 - (t - 0.2) / 0.1);
  else if (t > 0.7) d = 0.6 * ((t - 0.7) / 0.1);
  if (player.buffs.night > 0) d *= 0.3;
  return d;
}

// ===== v8: палитры внешности =====
const SKINS = ['#f2c79c', '#e8b07a', '#c98a56', '#9a6236', '#6a4022', '#ffd9b8', '#d8a878', '#b87840'];
const SKIN_SH = ['#d39a6a', '#c89058', '#a86a3a', '#7a4826', '#4e2c14', '#e8bf9c', '#b88858', '#965e30'];
const HAIRS = ['#3a2412', '#5a3216', '#8a5428', '#c8912e', '#e8e0d0', '#a03a2a', '#2a2a3a', '#d87a3a', '#7a3a8a', '#40a0c0'];
const SHIRTS = ['#3d78c4', '#c04a3a', '#3a9a5a', '#8a4ac0', '#c07a2a', '#2a8a9a', '#c04878', '#4a4e60', '#e0d8c8', '#2a3a6a'];
const PANTS = ['#34405e', '#4a3a24', '#2a4a3a', '#3a2a4a', '#5a4a3a', '#242a3a', '#6a3a2a', '#2a5a6a', '#4a2a2a', '#8a8a96'];
const HAIR_STYLES = ['Короткая', 'Длинная', 'Хвост', 'Ёжик', 'Лысый', 'Косички'];

function drawPlayer(px, py) {
  if (player.dead) return;
  const w = player.w, h = player.h, f = player.facing, now = performance.now();
  const cz = player.customize;
  const hurt = player.hurtCooldown > 0 && Math.floor(now / 90) % 2 === 0;
  const swimming = player.inWater && !player.climbing;
  const air = !player.onGround && !player.climbing && !swimming;
  const climbing = player.climbing;
  const moving = Math.abs(player.vx) > 0.25 && player.onGround && !swimming;
  const ph = player.gait || 0;
  const sw = moving ? Math.sin(ph) : 0;
  const cx = px + w / 2;

  // тень
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.beginPath(); ctx.ellipse(cx, py + h - 0.5, w * (swimming ? 0.7 : 0.6), 3.2, 0, 0, Math.PI * 2); ctx.fill();

  const O = '#160c18';
  const skin = hurt ? '#ffb4a8' : SKINS[cz.skin % SKINS.length];
  const skinD = hurt ? '#e08880' : SKIN_SH[cz.skin % SKIN_SH.length];
  const hair = hurt ? '#e8a0a0' : HAIRS[cz.hair % HAIRS.length];
  const hairL = shade(hair, 0.3);
  const shirt = hurt ? '#e06060' : SHIRTS[cz.shirt % SHIRTS.length];
  const shirtD = hurt ? '#a03030' : shade(shirt, -0.35);
  const shirtL = shade(shirt, 0.32);
  const pants = hurt ? '#c05050' : PANTS[cz.pants % PANTS.length];
  const pantsD = shade(pants, -0.32);
  const eq = player.equipment, aCol = slot => eq[slot] ? ITEMS[eq[slot].id]?.color : null;
  const head = aCol('head'), body = aCol('body'), legs = aCol('legs');
  const loc = aCol('legs'), boots = legs ? shade(legs, -0.5) : '#3a2212';
  const box = (x, y, ww, hh, col) => { ctx.fillStyle = col; ctx.fillRect(x, y, ww, hh); };
  const limb = (x, y, len, ang, wd, col, colD, foot) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    box(-wd / 2 - 1, -1, wd + 2, len + 2, O); box(-wd / 2, 0, wd, len, col); box(wd / 2 - 1.5, 0, 1.5, len, colD);
    if (foot) { box(-wd / 2 - 1, len - 5, wd + 4, 7, O); box(-wd / 2, len - 4, wd + 2, 5, foot); box(-wd / 2, len - 4, wd + 2, 1, shade(foot, 0.25)); }
    else { box(-wd / 2, len - 3, wd, 3, skin); }
    ctx.restore();
  };

  const held = player.inv[player.hotbar];
  const hitting = (player.mineTarget && mouse.left) || player.attackCooldown > 0;

  ctx.save();
  // плавание: герой остаётся в рост, слегка наклоняется и гребёт руками и ногами
  if (swimming) {
    const speedK = Math.min(1, Math.hypot(player.vx, player.vy) / 2.8);
    const cycle = player.swimPhase || 0;
    const kick = Math.sin(cycle);
    const armK = Math.sin(cycle + Math.PI);
    const lean = 0.06 + speedK * 0.4;
    ctx.translate(Math.round(cx), py + 2 + Math.sin(cycle * 0.5) * 1.2);
    ctx.rotate(lean);
    if (f < 0) ctx.scale(-1, 1);
    limb(-2, 40, 16, 0.25 + kick * 0.85, 6, shade(loc || pants, -0.25), shade(pantsD, -0.1), boots);
    limb(-4, 24, 13, 0.55 + armK * 0.95, 5, shade(body || shirt, -0.32), shirtD);
    box(-8, 20, 16, 20, O);
    box(-7, 21, 14, 18, body ? shade(body, -0.05) : shirt);
    box(3, 21, 4, 18, body ? shade(body, -0.35) : shirtD);
    box(-7, 21, 3, 18, body ? shade(body, 0.28) : shirtL);
    limb(2, 40, 16, 0.15 - kick * 0.85, 6, loc || pants, pantsD, boots);
    box(-9, -1, 18, 21, O);
    box(-8, 0, 16, 19, skin);
    box(-8, 14, 16, 4, skinD);
    box(4, 8, 3, 4, '#ffffff');
    box(5, 9, 2, 3, '#1a2744');
    box(5, 9, 1, 1, '#ffffff');
    if (!head) {
      box(-9, -3, 18, 6, O);
      box(-8, -2, 16, 5, hair);
      box(-8, -2, 16, 2, hairL);
    } else {
      box(-10, -4, 20, 9, head);
    }
    limb(3, 24, 13, -0.85 + armK * 0.9, 5, body ? shade(body, 0.08) : shirt, shirtD);
    if (player.equipment.back) { box(-15, 24, 7, 11, '#3a2414'); box(-14, 25, 5, 9, '#8a5a32'); }
    ctx.fillStyle = 'rgba(80,160,230,0.20)';
    ctx.fillRect(-18, 48, 36, 14);
    ctx.restore();
    if (Math.hypot(player.vx, player.vy) > 0.8 && Math.random() < 0.16) addParticle(player.x + player.w / 2 + f * 8, player.y + player.h * 0.62, '#d5efff', 1, 1.6);
    return;
  }
  ctx.translate(Math.round(cx), py);
  if (f < 0) ctx.scale(-1, 1);

  // ---- v11: скелетная анимация: бедро+голень, плечо+предплечье, наклон корпуса, покачивание, приземление ----
  const gp = player.gait || 0, sA = Math.sin(gp), spd = Math.min(1, Math.abs(player.vx) / 4.2), run = player.sprinting ? 1 : 0;
  const kneeOf = (p) => Math.max(0, Math.sin(p - 1.1)), breath = Math.sin(now / 520);
  let tA = 0.02, kA = 0.05, tB = -0.02, kB = 0.05, aA = 0.06 + breath * 0.03, eA = -0.15, aB = -0.06 - breath * 0.03, eB = -0.15, by = breath * 0.55;
  let leanT = 0;
  if (moving) {
    const amp = 0.5 + spd * 0.25 + run * 0.2, as = 0.45 + spd * 0.25 + run * 0.3;
    tA = sA * amp + 0.04; tB = -sA * amp + 0.04;
    kA = kneeOf(gp) * (0.95 + run * 0.4) + 0.1; kB = kneeOf(gp + Math.PI) * (0.95 + run * 0.4) + 0.1;
    aA = -sA * as; aB = sA * as;
    eA = -(0.2 + run * 0.75 + Math.max(0, sA) * 0.45); eB = -(0.2 + run * 0.75 + Math.max(0, -sA) * 0.45);
    by = Math.abs(sA) * (1.3 + run * 0.9);
    leanT = Math.sign(player.vx * f) * (0.05 + spd * 0.05 + run * 0.1);
  }
  if (air) {
    const rising = player.vy < -0.35;
    tA = rising ? -0.75 : 0.28; kA = rising ? 1.0 : 0.25; tB = rising ? 0.35 : -0.3; kB = rising ? 0.55 : 0.75;
    aA = rising ? -1.15 : -0.5; eA = -0.35; aB = rising ? 0.7 : 0.45; eB = -0.3; by = 0;
    leanT = rising ? 0.04 : -0.03;
  }
  if (climbing) { const c = Math.sin(gp || ph); tA = c * 0.6; kA = 0.5 + Math.max(0, c) * 0.5; tB = -c * 0.6; kB = 0.5 + Math.max(0, -c) * 0.5; aA = -2.35 + c * 0.4; aB = -2.35 - c * 0.4; eA = eB = -0.3; by = 0; }
  if (!climbing && (held || hitting)) {
    aA = held ? -0.62 : -0.28; eA = held ? -0.45 : -0.22;
    if (hitting) {
      const punch = player.attackCooldown > 0 ? Math.sin(Math.max(0, 0.28 - player.attackCooldown) / 0.28 * Math.PI) : Math.abs(Math.sin(now * 0.018));
      aA = -1.28 + punch * (held ? 0.85 : 1.05); eA = -0.18;
    }
  }
  player.leanS = (player.leanS || 0) + (leanT - (player.leanS || 0)) * 0.2;
  const land = Math.max(0, 1 - (now - (player.landAt || 0)) / 190) * (player.landK || 0);
  ctx.translate(0, h); ctx.scale(1 + land * 0.1, 1 - land * 0.13); ctx.translate(0, -h);
  const lean = player.leanS + land * 0.07;
  const UP = () => { ctx.save(); ctx.translate(0, 40 + by); ctx.rotate(lean); ctx.translate(0, -40 - by); };
  const seg = (len, wd, col, colD) => { box(-wd / 2 - 1, -1, wd + 2, len + 2, O); box(-wd / 2, 0, wd, len, col); box(wd / 2 - 1.5, 0, 1.5, len, colD); };
  const leg2 = (x, y, a, k, col, colD, boot) => { ctx.save(); ctx.translate(x, y); ctx.rotate(a); seg(10, 6, col, colD); ctx.translate(0, 9); ctx.rotate(k); seg(10.5, 6, col, colD); box(-4, 9, 10, 5, O); box(-3, 9, 9, 4, boot); box(-3, 9, 9, 1, shade(boot, 0.25)); ctx.restore(); };
  const arm2 = (x, y, a, k, col, colD) => { ctx.save(); ctx.translate(x, y); ctx.rotate(a); seg(8, 5, col, colD); ctx.translate(0, 7); ctx.rotate(k); seg(8, 5, col, colD); box(-2.5, 7, 5, 3, skin); ctx.restore(); };
  const legCol = legs || pants, legColD = legs ? shade(legs, -0.4) : pantsD;
  // дальние конечности
  leg2(-2.5, h - 23 + (moving ? by * 0.15 : 0), tB, kB, shade(legCol, -0.25), shade(legColD, -0.2), boots);
  UP();
  arm2(-4, 23 + by, aB, eB, shade(body || shirt, -0.3), shade(body || shirtD, -0.35));
  // туловище
  box(-8, 20 + by, 16, 21, O); box(-7, 21 + by, 14, 19, body ? shade(body, -0.05) : shirt);
  box(3, 21 + by, 4, 19, body ? shade(body, -0.35) : shirtD); box(-7, 21 + by, 3, 19, body ? shade(body, 0.35) : shirtL);
  if (!body) { box(-3, 21 + by, 6, 3, skin); box(-2, 24 + by, 1, 6, shirtD); box(-0.5, 27 + by, 1, 1, '#ffd86a'); box(-0.5, 31 + by, 1, 1, '#ffd86a'); }
  else { box(-7, 26 + by, 14, 1.5, shade(body, -0.45)); box(-5, 23 + by, 3, 6, 'rgba(255,255,255,0.35)'); box(-8.5, 21 + by, 5, 4, shade(body, 0.2)); }
  box(-7, 36 + by, 14, 3, '#4a2e18'); box(-1.5, 36 + by, 3, 3, '#e8c050');
  ctx.restore();
  // ближняя нога
  leg2(1.5, h - 23 + (moving ? by * 0.15 : 0), tA, kA, legCol, legColD, boots);
  UP();
  // голова
  const hy0 = 1 + by;
  box(-9, hy0 - 1, 18, 21, O); box(-8, hy0, 16, 19, skin); box(-8, hy0 + 15, 16, 4, skinD);
  box(4, hy0 + 8, 3, 4, '#ffffff'); box(5, hy0 + 9, 2, 3, '#2a1a10'); box(5, hy0 + 9, 1, 1, '#ffffff');
  box(3, hy0 + 6, 4, 1.4, hair); box(5, hy0 + 15, 3, 1, '#a05040');
  box(-3, hy0 + 9, 3, 4, skinD); box(7, hy0 + 11, 1.5, 2, skinD);
  if (!head) {
    const st = cz.style % HAIR_STYLES.length;
    box(-9, hy0 - 2, 18, 7, O);
    if (st !== 4) { box(-8, hy0 - 1, 16, 6, hair); box(-8, hy0 - 1, 16, 2, hairL); }
    if (st === 1) { box(-9, hy0 + 4, 6, 12, O); box(-8, hy0 + 4, 5, 11, hair); box(3, hy0 + 4, 5, 9, hair); }
    else if (st === 2) { box(-9, hy0 + 3, 6, 7, O); box(-8, hy0 + 3, 5, 6, hair); box(-12, hy0 + 6, 6, 10, O); box(-11, hy0 + 7, 4, 8, hair); }
    else if (st === 3) { for (let k = 0; k < 5; k++) box(-7 + k * 3.4, hy0 - 6, 2.2, 5, hair); }
    else if (st !== 4) { box(2, hy0 + 4, 6, 2, hair); box(5, hy0 + 5, 3, 2, hair); }
    if (st === 5) { box(-10, hy0 + 2, 4, 9, hair); box(-8, hy0 + 2, 4, 6, hair); }
  } else {
    const hd = shade(head, -0.45), hl = shade(head, 0.45);
    box(-10, hy0 - 4, 20, 11, O); box(-9, hy0 - 3, 18, 9, head); box(-9, hy0 - 3, 18, 2, hl); box(-9, hy0 + 4, 18, 2, hd);
    box(-10, hy0 + 4, 5, 9, O); box(-9, hy0 + 5, 4, 7, head); box(-2, hy0 - 3, 2, 7, hl);
    const tier = ITEMS[eq.head.id]?.tier || 0; if (tier >= 4) { box(-1.5, hy0 - 9, 3, 6, tier >= 6 ? '#b060ff' : '#e74c3c'); box(-1.5, hy0 - 9, 3, 1, '#fff'); }
  }
  if (player.equipment.back) {
    box(-15, 23 + by, 8, 13, '#2a180e');
    box(-14, 24 + by, 6, 11, '#8a5a32');
    box(-14, 24 + by, 6, 3, '#c89458');
    box(-13, 22 + by, 4, 3, '#6b4420');
  }
  // ближняя рука
  arm2(2.5, 23 + by, aA, eA, body ? shade(body, 0.1) : shirt, body ? shade(body, -0.3) : shirtD);
  ctx.restore();
  ctx.restore();
}

function drawBareHands(px, py) {
  const punching = (player.mineTarget && mouse.left) || player.attackCooldown > 0;
  if (!punching) return;
  const handX = player.facing > 0 ? px + player.w : px - 10, handY = py + player.h * 0.55;
  const now = performance.now();
  const swing = player.attackCooldown > 0
    ? Math.sin(Math.max(0, 0.28 - player.attackCooldown) / 0.28 * Math.PI) * 1.45
    : Math.abs(Math.sin(now * 0.018)) * 1.35;
  ctx.save(); ctx.translate(handX + 2, handY + 9); if (player.facing < 0) ctx.scale(-1, 1);
  ctx.rotate(-0.55 + swing);
  ctx.fillStyle = '#1a120c'; ctx.fillRect(-3, -11, 9, 13);
  ctx.fillStyle = '#f0c7a0'; ctx.fillRect(-2, -10, 7, 11);
  ctx.fillStyle = '#e0a882'; ctx.fillRect(3, -10, 2, 11);
  ctx.fillStyle = '#f6d7b6'; ctx.fillRect(-1, -12, 5, 3);
  if (swing > 0.35) {
    ctx.strokeStyle = 'rgba(255,236,196,0.55)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(0, 0, 16, -1.2, -0.15); ctx.stroke();
  }
  ctx.restore();
}
// ===== ПРЕДМЕТ В РУКЕ =====
function drawHeldItem(held, px, py) {
  const item = ITEMS[held.id]; if (!item) return;
  const handX = player.facing > 0 ? px + player.w : px - 10, handY = py + player.h * 0.55;
  if (item.wk) { drawHeldWeapon(item, handX, handY); return; }
  if (item.tool === 'rod') { drawHeldRod(px, py); return; }
  const now = performance.now();
  let swing = 0;
  if (player.mineTarget && mouse.left) swing = Math.abs(Math.sin(now * 0.016)) * 1.5;
  else if (player.attackCooldown > 0) swing = Math.sin(Math.max(0, 0.4 - player.attackCooldown) / 0.4 * Math.PI) * 1.2;
  ctx.save(); ctx.translate(handX + 2, handY + 9); if (player.facing < 0) ctx.scale(-1, 1);
  if (item.tool === 'bow' || item.tool === 'staff') {
    const wx = mouse.x + camXr - (player.x + player.w / 2), wy = mouse.y + camYr - (player.y + player.h * 0.5);
    const ang = Math.atan2(wy, Math.abs(wx) * (Math.sign(wx) === player.facing || wx === 0 ? 1 : -1));
    if (item.tool === 'bow') { ctx.rotate(ang - 0.78); const S = 34, ic = getItemIcon(held.id, 48); ctx.drawImage(ic, -S * 0.25, -S * 0.6, S, S); }
    else { ctx.rotate(ang + 0.6); const S = 40, ic = getItemIcon(held.id, 48); ctx.drawImage(ic, -S * 0.12, -S * 0.82, S, S); }
    ctx.restore(); return;
  }
  if (!item.tool) {
    const S = held.id === 'torch' ? 26 : 18; ctx.rotate(-0.2 + swing * 0.5);
    ctx.drawImage(getItemIcon(held.id, 32), -S * 0.3, -S + 4, S, S);
    ctx.restore();
    if (held.id === 'torch' || held.id === 'lantern') { const tf = Math.sin(performance.now() * 0.018) * 0.8 + Math.sin(performance.now() * 0.041) * 0.5; frameLights.push([handX + 4 + player.facing * 2, handY - 4, 92 + tf * 7, '#ff9a30', 0.46], [handX + 4 + player.facing * 2, handY - 4, 40, '#ffe3a0', 0.3]); }
    return;
  }
  const S = item.tool === 'axe' ? 40 : 34, icon = getItemIcon(held.id, 48);
  if (item.tool === 'axe' && swing < 0.05) swing = 0.12;
  ctx.rotate(-0.45 + swing);
  ctx.drawImage(icon, -S * 0.12, -S * 0.82, S, S);
  ctx.restore();
}
// удочка: рисуется отдельно, чтобы леска шла из кончика
function rodTipWorld() {
  const f = player.facing, hx = player.x + player.w / 2 + f * 9, hy = player.y + player.h * 0.6;
  const cast = fishing.active ? -0.25 : 0, ang = -1.05 + cast;
  return { hx, hy, x: hx + f * Math.cos(ang) * 40, y: hy + Math.sin(ang) * 40 };
}
function drawHeldRod(px, py) {
  const t = rodTipWorld(), hx = t.hx - camXr, hy = t.hy - camYr, tx = t.x - camXr, ty = t.y - camYr;
  const bend = fishing.active && fishing.bite > 0 ? 6 : fishing.active ? 2 : 0;
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#2a170a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.quadraticCurveTo((hx + tx) / 2, (hy + ty) / 2 + bend, tx, ty); ctx.stroke();
  ctx.strokeStyle = '#b07a40'; ctx.lineWidth = 2.2; ctx.stroke();
  ctx.strokeStyle = '#3a2414'; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx + (tx - hx) * 0.22, hy + (ty - hy) * 0.22); ctx.stroke();
  ctx.fillStyle = '#5a5f68'; ctx.beginPath(); ctx.arc(hx + (tx - hx) * 0.15, hy + (ty - hy) * 0.15 + 3, 3.5, 0, 7); ctx.fill(); ctx.fillStyle = '#b0b8c4'; ctx.beginPath(); ctx.arc(hx + (tx - hx) * 0.15, hy + (ty - hy) * 0.15 + 3, 1.6, 0, 7); ctx.fill();
  if (!fishing.active) { ctx.strokeStyle = 'rgba(235,235,225,0.8)'; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx + Math.sin(performance.now() * 0.002) * 1.5, ty + 16); ctx.stroke();
    ctx.fillStyle = '#e53935'; ctx.beginPath(); ctx.arc(tx, ty + 18, 2.6, Math.PI, 0); ctx.fill(); ctx.fillStyle = '#f5f5f5'; ctx.beginPath(); ctx.arc(tx, ty + 18, 2.6, 0, Math.PI); ctx.fill(); }
}
function drawBobber(camX, camY) {
  if (!fishing.active) return;
  const t = rodTipWorld(), tx = t.x - camX, ty = t.y - camY, now = performance.now();
  const dip = fishing.bite > 0 ? 5 + Math.sin(now * 0.04) * 2 : fishing.nibble > 0 ? 2.5 : 0;
  const bx = fishing.x - camX, by = fishing.y - camY + (fishing.inWater ? Math.sin(fishing.bob * 3) * 1.4 + dip : 0);
  const dist = Math.hypot(bx - tx, by - ty), sag = fishing.inWater ? Math.max(4, 40 - dist * 0.12) : 6;
  ctx.strokeStyle = 'rgba(240,240,230,0.85)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.quadraticCurveTo((tx + bx) / 2, (ty + by) / 2 + sag, bx, by - 5); ctx.stroke();
  ctx.fillStyle = '#1a1020'; ctx.beginPath(); ctx.ellipse(bx, by, 4.6, 5.6, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#f5f5f5'; ctx.beginPath(); ctx.ellipse(bx, by, 3.6, 4.6, 0, 0, Math.PI); ctx.fill();
  ctx.fillStyle = '#e53935'; ctx.beginPath(); ctx.ellipse(bx, by, 3.6, 4.6, 0, Math.PI, 0); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.fillRect(bx - 2, by - 3, 1.2, 1.6);
  ctx.fillStyle = '#222'; ctx.fillRect(bx - 0.5, by - 9, 1, 4); ctx.fillStyle = '#ffdd33'; ctx.fillRect(bx - 1, by - 10, 2, 2);
  if (fishing.inWater) {
    const sy = fishing.y - camY + 3;
    ctx.strokeStyle = 'rgba(230,248,255,0.6)'; ctx.lineWidth = 1;
    const rr = (now * 0.02) % 16; ctx.globalAlpha = 1 - rr / 16; ctx.beginPath(); ctx.ellipse(bx, sy, 5 + rr, (5 + rr) * 0.3, 0, 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
  }
  if (fishing.bite > 0) {
    const tr = now * 0.012;
    ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 1.5;
    for (let r0 = 0; r0 < 3; r0++) { const rr = (tr * 8 + r0 * 9) % 26; ctx.globalAlpha = Math.max(0, 1 - rr / 26); ctx.beginPath(); ctx.ellipse(bx, fishing.y - camY + 3, rr, rr * 0.32, 0, 0, Math.PI * 2); ctx.stroke(); }
    ctx.globalAlpha = 1;
    const wy = by - 26 + Math.sin(tr * 1.7) * 3;
    ctx.fillStyle = 'rgba(20,10,0,0.75)'; ctx.beginPath(); ctx.arc(bx, wy - 6, 11, 0, 7); ctx.fill();
    ctx.fillStyle = '#ffdd33'; ctx.font = 'bold 18px monospace'; ctx.textAlign = 'center'; ctx.fillText('!', bx, wy);
    ctx.font = 'bold 10px monospace'; ctx.lineWidth = 3; ctx.strokeStyle = '#1a0e04'; ctx.strokeText('КЛИК!', bx, wy + 20); ctx.fillStyle = '#fff'; ctx.fillText('КЛИК!', bx, wy + 20); ctx.textAlign = 'left';
  }
}

let camXr = 0, camYr = 0;
function updateCamera(dt) {
  const lookX = Math.max(-110, Math.min(110, player.vx * 22));
  const tgX = player.x + player.w / 2 - VW / 2 + lookX;
  const tgY = player.y + player.h / 2 - VH / 2 - (player.inWater ? 0 : 0);
  if (!camInit) { camX = tgX; camY = tgY; camInit = true; }
  const k = Math.min(1, dt * 7.5);
  camX += (tgX - camX) * k;
  camY += (tgY - camY) * k;
  let sx = 0, sy = 0;
  if (camShake > 0) {
    camShake = Math.max(0, camShake - dt * 9);
    sx = (Math.random() - 0.5) * camShake * 2;
    sy = (Math.random() - 0.5) * camShake * 2;
  }
  camXr = Math.round((camX + sx) * SCALE) / SCALE;
  camYr = Math.round((camY + sy) * SCALE) / SCALE;
}
let hpbarW = -1, vignetteCv = null;
const COLTOP = new Int16Array(WORLD_W);
COLTOP.fill(-1);
function drawAgarthan(n, nx, ny) {
  const W = n.w, H = n.h, f = n.facing || 1;
  const tm = performance.now() * 0.001;
  const walk = Math.sin(tm * 8 + n.x * 0.02) * Math.min(1, Math.abs(n.vx) / 1.6);
  const hurt = n.hurtTimer > 0;
  ctx.fillStyle = 'rgba(0,0,0,0.38)';
  ctx.beginPath(); ctx.ellipse(nx + W / 2, ny + H - 1, W * 0.72, 4.5, 0, 0, 7); ctx.fill();
  ctx.save();
  ctx.translate(Math.round(nx + W / 2), ny);
  if (f < 0) ctx.scale(-1, 1);
  const skin = hurt ? '#ffe0e0' : '#d5e2ee';
  const robe = hurt ? '#5a2840' : '#141c2e';
  const robeD = '#070b14';
  const leg = (x, ang) => { ctx.save(); ctx.translate(x, H * 0.62); ctx.rotate(ang); ctx.fillStyle = robeD; ctx.fillRect(-3.5, 0, 7, H * 0.36); ctx.fillStyle = '#10141c'; ctx.fillRect(-5, H * 0.31, 11, 5); ctx.restore(); };
  leg(-4, walk * 0.55); leg(5, -walk * 0.55);
  ctx.fillStyle = robeD;
  ctx.beginPath(); ctx.moveTo(-14, H * 0.2); ctx.lineTo(-18, H * 0.72); ctx.lineTo(16, H * 0.7); ctx.lineTo(11, H * 0.2); ctx.closePath(); ctx.fill();
  ctx.fillStyle = robe;
  ctx.fillRect(-11, H * 0.22, 22, H * 0.42);
  ctx.fillStyle = robeD;
  for (let i = 0; i < 5; i++) ctx.fillRect(-16 + i * 7, H * 0.6, 4, 7 + (i % 2) * 8);
  const arm = (x, ang) => {
    ctx.save(); ctx.translate(x, H * 0.26); ctx.rotate(ang);
    ctx.fillStyle = robe; ctx.fillRect(-3, 0, 6, H * 0.34);
    ctx.fillStyle = skin; ctx.fillRect(-3.5, H * 0.32, 8, 8);
    ctx.fillStyle = '#12141c';
    ctx.fillRect(-4, H * 0.39, 2, 7); ctx.fillRect(0, H * 0.39, 2, 8); ctx.fillRect(3, H * 0.39, 2, 6);
    ctx.restore();
  };
  arm(-13, 0.42 + walk * 0.35); arm(11, -0.2 - walk * 0.4);
  ctx.fillStyle = '#b7c6d6'; ctx.fillRect(-3, H * 0.15, 6, H * 0.09);
  ctx.fillStyle = '#0c1018'; ctx.fillRect(-12, H * 0.012, 24, H * 0.16);
  ctx.fillStyle = skin;
  ctx.beginPath(); ctx.moveTo(-8, H * 0.05); ctx.lineTo(-6, H * 0.15); ctx.lineTo(1, H * 0.17); ctx.lineTo(8, H * 0.14); ctx.lineTo(9, H * 0.045); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(30,40,60,0.55)';
  ctx.fillRect(-6, H * 0.1, 3, H * 0.04); ctx.fillRect(3, H * 0.1, 3, H * 0.04);
  ctx.fillStyle = '#f7f9ff';
  ctx.fillRect(-12, 0, 24, 8);
  ctx.fillRect(-13, 5, 5, H * 0.2);
  ctx.fillRect(8, 5, 5, H * 0.16);
  ctx.fillStyle = '#ffffff'; ctx.fillRect(-10, 0, 18, 3);
  const pulse = 0.75 + Math.sin(tm * 5) * 0.25;
  ctx.shadowColor = '#3ecbff'; ctx.shadowBlur = 14;
  ctx.fillStyle = `rgba(70,200,255,${pulse})`;
  ctx.fillRect(-8, H * 0.078, 6, 3.2);
  ctx.fillRect(2, H * 0.078, 6, 3.2);
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#021018';
  ctx.fillRect(-6, H * 0.084, 2, 2); ctx.fillRect(4, H * 0.084, 2, 2);
  ctx.fillStyle = '#3a1820'; ctx.fillRect(-3, H * 0.128, 7, 2);
  ctx.restore();
  if (Math.abs(player.x - n.x) < 260) {
    ctx.fillStyle = '#b7ecff'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(n.angry ? n.name : n.name, nx + W / 2, ny - 10);
    ctx.textAlign = 'left';
  }
  if (n.hp < n.maxHp) {
    ctx.fillStyle = '#200810'; ctx.fillRect(nx, ny - 5, W, 3);
    ctx.fillStyle = '#3ecbff'; ctx.fillRect(nx, ny - 5, W * Math.max(0, n.hp / n.maxHp), 3);
  }
}
const hudCache = { hp: -1, food: -1, mana: -1, xp: -1, lvl: -1 };
function render_orig() {
  const camX = camXr, camY = camYr;
  ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0);
  ctx.imageSmoothingEnabled = false;
  frameLights = [];
  drawSky(camX, camY);

  const startX = Math.max(0, Math.floor(camX / TILE) - 1);
  const endX = Math.min(WORLD_W - 1, Math.ceil((camX + VW) / TILE) + 1);
  const startY = Math.max(0, Math.floor(camY / TILE) - 1);
  const endY = Math.min(WORLD_H - 1, Math.ceil((camY + VH) / TILE) + 1);
  const time = performance.now();

  // задние стены пещер, шахт и подземелий
  const fullSolid = t => t && BLOCKS[t] && !BLOCKS[t].door && BLOCKS[t].solid && !BLOCKS[t].transparent && !SPRITEB.has(t);
  for (let x = startX; x <= endX; x++) {
    const col = world[x];
    const hm = heightmap[x] || 0;
    const scanFrom = Math.max(0, hm - 36);
    let firstSolid = COLTOP[x];
    if (firstSolid < scanFrom || firstSolid >= WORLD_H || !fullSolid(col[firstSolid]) || (firstSolid > scanFrom && fullSolid(col[firstSolid - 1]))) {
      firstSolid = scanFrom;
      while (firstSolid < WORLD_H - 1 && !fullSolid(col[firstSolid])) firstSolid++;
      COLTOP[x] = firstSolid;
    }
    const surfLine = mz[x * WORLD_H + hm + 1] ? hm : Math.min(firstSolid, hm + 3);
    for (let y = Math.max(startY, surfLine + 1); y <= endY; y++) {
      const b = col[y];
      if (fullSolid(b)) continue;
      const px = x * TILE - camX, py = y * TILE - camY, x0 = snap(px), y0 = snap(py);
      ctx.drawImage(wallTex(wallKind(x, y), x, y), x0, y0, snap(px + TILE) - x0, snap(py + TILE) - y0);
      ctx.fillStyle = 'rgba(0,0,0,0.32)';
      if (fullSolid(col[y - 1])) { ctx.fillRect(px, py, TILE, 7); ctx.fillRect(px, py, TILE, 3); }
      if (fullSolid(world[x - 1]?.[y])) ctx.fillRect(px, py, 6, TILE);
      if (fullSolid(world[x + 1]?.[y])) ctx.fillRect(px + TILE - 6, py, 6, TILE);
      if (fullSolid(col[y + 1])) ctx.fillRect(px, py + TILE - 4, TILE, 4);
    }
  }
  drawMineFrames(camX, camY, time);

  const leafList = [];
  for (let x = startX; x <= endX; x++) {
    for (let y = startY; y <= endY; y++) {
      const b = world[x][y];
      if (b === 0) continue;
      if (b === 5) { leafList.push([x, y, x * TILE - camX, y * TILE - camY]); continue; }
      const block = BLOCKS[b];
      const px = x * TILE - camX;
      const py = y * TILE - camY;
      if (block.liquid) { drawLiquid(b, x, y, px, py, time); continue; }
      // (ледяная корка рисуется поверх воды в drawIceCrust)
      if (b >= 32 && b <= 36) { drawCaveBlock(b, x, y, px, py, time); continue; }
      if (b === 55) {
        // пенёк: срез с годичными кольцами
        const g2 = ctx.createLinearGradient(px, py + 14, px, py + 32);
        g2.addColorStop(0, '#5a3518'); g2.addColorStop(1, '#3a2210');
        ctx.fillStyle = g2; ctx.fillRect(px + 2, py + 13, 28, 19);
        ctx.fillStyle = '#8a5a30'; ctx.fillRect(px, py + 10, 32, 6);
        ctx.fillStyle = '#c88a52'; ctx.beginPath(); ctx.ellipse(px + 16, py + 12, 14, 5, 0, 0, 7); ctx.fill();
        ctx.strokeStyle = '#a06a38'; ctx.lineWidth = 1;
        for (let r2 = 4; r2 <= 13; r2 += 4.5) { ctx.beginPath(); ctx.ellipse(px + 16, py + 12, r2, r2 * 0.36, 0, 0, 7); ctx.stroke(); }
        ctx.fillStyle = '#e0a868'; ctx.beginPath(); ctx.arc(px + 16, py + 12, 1.6, 0, 7); ctx.fill();
        if (world[x][y - 1] === 0) { ctx.fillStyle = 'rgba(120,220,120,0.5)'; ctx.beginPath(); ctx.ellipse(px + 8, py + 20, 3, 1.6, 0.4, 0, 7); ctx.fill(); }
        continue;
      }
      if (TEXB.has(b)) { drawTexTile(b, x, y, px, py, time); continue; }
      drawDecor(b, x, y, px, py, time);
    }
  }
  drawLeaves(leafList, time);
  drawIceCrust(camX, camY, time);
  drawFallingTrees(camX, camY);

  { const zx = Math.floor((player.x + player.w / 2) / TILE), zy = Math.floor((player.y + player.h / 2) / TILE);
    if (zx >= 0 && zx < WORLD_W && zy >= 0 && zy < WORLD_H && jz[zx * WORLD_H + zy]) {
      const vg = ctx.createRadialGradient(VW / 2, VH / 2, VH * 0.25, VW / 2, VH / 2, VH * 0.85);
      vg.addColorStop(0, 'rgba(20,70,40,0.10)'); vg.addColorStop(1, 'rgba(0,18,8,0.55)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, VW, VH);
      for (let i = 0; i < 36; i++) { const a = 0.25 + 0.5 * Math.abs(Math.sin(time * 0.0007 + i)); ctx.fillStyle = `rgba(170,255,190,${a})`;
        ctx.fillRect(((i * 211 + time * 0.012 * (1 + (i % 3) * 0.3)) % VW), ((i * 97 + Math.sin(time * 0.001 + i) * 30 + time * 0.004) % VH), 2, 2); }
    } }
  if (player.mineTarget) {
    const [tx, ty] = player.mineTarget.split(',').map(Number);
    const block = world[tx]?.[ty];
    if (block) {
      const needed = BLOCKS[block].hardness;
      const prog = player.mineProgress / needed;
      const px = tx * TILE - camX;
      const py = ty * TILE - camY;
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.strokeRect(px, py, TILE, TILE);
      ctx.strokeStyle = 'rgba(0,0,0,0.8)';
      ctx.lineWidth = 1;
      const cracks = Math.floor(prog * 6);
      for (let i = 0; i < cracks; i++) {
        ctx.beginPath();
        ctx.moveTo(px + TILE / 2, py + TILE / 2);
        const ang = (i / 6) * Math.PI * 2 + i * 0.3;
        ctx.lineTo(px + TILE / 2 + Math.cos(ang) * TILE / 2, py + TILE / 2 + Math.sin(ang) * TILE / 2);
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(0,0,0,0.7)';
      ctx.fillRect(px, py - 7, TILE, 5);
      ctx.fillStyle = '#ffcc00';
      ctx.fillRect(px + 1, py - 6, (TILE - 2) * prog, 3);
      if (player.minePulse > 0) {
        ctx.fillStyle = 'rgba(255,244,210,' + Math.min(0.38, player.minePulse * 2.4) + ')';
        ctx.fillRect(px, py, TILE, TILE);
      }
    }
  }

  for (const n of npcs) {
    if (n.dead) continue;
    const nx = n.x - camX, ny = n.y - camY;
    if (nx < -100 || nx > VW + 100) continue;
    if (n.type === 'agarthan') { drawAgarthan(n, nx, ny); continue; }
    if (n.type === 'villager') {
      const wob = Math.sin(performance.now() * 0.006 + n.homeX) * (Math.abs(n.vx) > 0.1 ? 1.6 : 0);
      const hurt = n.hurtTimer > 0;
      const shirt = hurt ? '#ff8a8a' : n.color, skin = '#f2c9a0', hair = '#5a3a1e';
      // тень
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      ctx.beginPath(); ctx.ellipse(nx + n.w / 2, ny + n.h - 1, n.w * 0.5, 3, 0, 0, 7); ctx.fill();
      const bw = n.w, bh = n.h;
      // ноги
      ctx.fillStyle = '#3b3b55'; ctx.fillRect(nx + bw * 0.18, ny + bh * 0.62 + wob, bw * 0.24, bh * 0.36);
      ctx.fillStyle = '#2e2e46'; ctx.fillRect(nx + bw * 0.58, ny + bh * 0.62 - wob, bw * 0.24, bh * 0.36);
      // туловище
      ctx.fillStyle = shirt; ctx.fillRect(nx + bw * 0.1, ny + bh * 0.32, bw * 0.8, bh * 0.34);
      ctx.fillStyle = shade(shirt, -0.3); ctx.fillRect(nx + bw * 0.1, ny + bh * 0.58, bw * 0.8, bh * 0.08);
      // руки
      ctx.fillStyle = shade(shirt, 0.2); ctx.fillRect(nx + bw * 0.02, ny + bh * 0.34 - wob, bw * 0.14, bh * 0.26);
      ctx.fillStyle = shade(shirt, -0.1); ctx.fillRect(nx + bw * 0.84, ny + bh * 0.34 + wob, bw * 0.14, bh * 0.26);
      // голова
      ctx.fillStyle = skin; ctx.fillRect(nx + bw * 0.16, ny + bh * 0.06, bw * 0.68, bh * 0.28);
      ctx.fillStyle = hair; ctx.fillRect(nx + bw * 0.14, ny + bh * 0.04, bw * 0.72, bh * 0.1);
      // глаза
      const ex = n.facing > 0 ? nx + bw * 0.62 : nx + bw * 0.26;
      ctx.fillStyle = n.angry ? '#ff3a3a' : '#2a1a10';
      ctx.fillRect(ex, ny + bh * 0.17, 2.2, 2.2);
      if (n.angry) { ctx.strokeStyle = '#ff3a3a'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(nx + bw * 0.2, ny + bh * 0.008); ctx.lineTo(nx + bw * 0.3, ny + bh * 0.05); ctx.stroke(); }
      // подпись
      if (Math.abs(player.x - n.x) < 140) {
        ctx.fillStyle = n.angry ? '#ff8a8a' : '#a8c8ff';
        ctx.font = 'bold 10px monospace'; ctx.textAlign = 'center';
        ctx.fillText((n.angry ? '😠 ' : '') + n.name, nx + n.w / 2, ny - 6);
        ctx.textAlign = 'left';
      }
      if (n.hp < n.maxHp) { ctx.fillStyle = '#400'; ctx.fillRect(nx, ny - 3, bw, 2); ctx.fillStyle = n.angry ? '#f66' : '#6f6'; ctx.fillRect(nx, ny - 3, bw * (n.hp / n.maxHp), 2); }
      continue;
    }
    if (n.type === 'merchant') {
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      ctx.beginPath();
      ctx.ellipse(nx + n.w / 2, ny + n.h - 1, n.w / 2, 3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#4a2a13';
      ctx.fillRect(nx + 2, ny + n.h * 0.7, n.w / 2 - 3, n.h * 0.3);
      ctx.fillRect(nx + n.w / 2 + 1, ny + n.h * 0.7, n.w / 2 - 3, n.h * 0.3);
      ctx.fillStyle = '#8b4513';
      ctx.fillRect(nx, ny + n.h * 0.4, n.w, n.h * 0.35);
      ctx.fillStyle = '#6b3410';
      ctx.fillRect(nx - 2, ny + n.h * 0.4, n.w + 4, n.h * 0.4);
      ctx.fillStyle = '#f4c99a';
      ctx.fillRect(nx + 2, ny + 4, n.w - 4, n.h * 0.35);
      ctx.fillStyle = '#4a2a13';
      ctx.fillRect(nx - 2, ny, n.w + 4, 6);
      ctx.fillRect(nx + 2, ny - 6, n.w - 4, 8);
      ctx.fillStyle = '#aaa';
      ctx.fillRect(nx + 4, ny + n.h * 0.25, n.w - 8, 6);
      ctx.fillStyle = '#000';
      const eyeX = n.facing > 0 ? nx + n.w - 8 : nx + 4;
      ctx.fillRect(eyeX, ny + n.h * 0.15, 2, 2);
      ctx.fillStyle = '#6b4423';
      ctx.fillRect(nx - 8, ny + n.h * 0.5, 8, 10);
      ctx.fillStyle = '#ffcc00';
      ctx.font = 'bold 11px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('🧙 Торговец [ПКМ]', nx + n.w / 2, ny - 12);
    }
  }

  for (const a of animals) {
    const ax = a.x - camX, ay = a.y - camY;
    if (ax < -80 || ax > VW + 80 || ay < -80 || ay > VH + 80) continue;
    const hit = a.hurtTimer > 0, f = a.dir >= 0 ? 1 : -1, walk = Math.sin(a.anim * 2.4) * Math.min(2.4, Math.abs(a.vx) * 1.4);
    const bob = a.grazing ? Math.sin(a.anim * 0.9) * 1.2 : 0;
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.beginPath(); ctx.ellipse(ax + a.w / 2, ay + a.h - 1, a.w * 0.5, 3, 0, 0, Math.PI * 2); ctx.fill();
    ctx.save(); ctx.translate(ax + a.w / 2, ay); if (f < 0) ctx.scale(-1, 1);
    const W = a.w, H = a.h;
    if (a.type === 'bunny') {
      const fur = hit ? '#fff' : '#f0eef4', furD = hit ? '#eee' : '#d2ccd8', pink = '#f0b0c8';
      ctx.fillStyle = furD; ctx.beginPath(); ctx.ellipse(W * 0.28, H * 0.72, W * 0.26, H * 0.19, 0, 0, 7); ctx.fill();
      ctx.fillStyle = fur; ctx.beginPath(); ctx.ellipse(W * 0.3, H * 0.62 + bob, W * 0.3, H * 0.32, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#cfc8d6'; ctx.fillRect(W * 0.2, H * 0.8 + walk * 0.4, W * 0.12, H * 0.18); ctx.fillRect(W * 0.44, H * 0.8 - walk * 0.4, W * 0.12, H * 0.18);
      ctx.fillStyle = fur; ctx.beginPath(); ctx.ellipse(W * 0.72, H * 0.42 + bob, W * 0.21, H * 0.2, 0, 0, 7); ctx.fill();
      ctx.fillStyle = fur; ctx.save(); ctx.translate(W * 0.66, H * 0.3 + bob); ctx.rotate(-0.16);
      ctx.beginPath(); ctx.ellipse(0, -H * 0.24, W * 0.075, H * 0.3, 0, 0, 7); ctx.fill(); ctx.fillStyle = pink; ctx.beginPath(); ctx.ellipse(0, -H * 0.24, W * 0.035, H * 0.21, 0, 0, 7); ctx.fill(); ctx.restore();
      ctx.fillStyle = fur; ctx.save(); ctx.translate(W * 0.8, H * 0.3 + bob); ctx.rotate(0.1); ctx.beginPath(); ctx.ellipse(0, -H * 0.2, W * 0.07, H * 0.26, 0, 0, 7); ctx.fill(); ctx.restore();
      ctx.fillStyle = '#2a2230'; ctx.beginPath(); ctx.arc(W * 0.8, H * 0.42 + bob, W * 0.04, 0, 7); ctx.fill();
      ctx.fillStyle = pink; ctx.beginPath(); ctx.arc(W * 0.88, H * 0.5 + bob, W * 0.035, 0, 7); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(W * 0.18, H * 0.56, W * 0.09, 0, 7); ctx.fill();
    } else if (a.type === 'deer') {
      const fur = hit ? '#fff' : '#b07848', furD = hit ? '#eee' : '#8a5a34', furL = hit ? '#fff' : '#d8a878';
      ctx.fillStyle = fur; ctx.beginPath(); ctx.ellipse(W * 0.46, H * 0.5, W * 0.34, H * 0.22, 0, 0, 7); ctx.fill();
      ctx.fillStyle = furL; ctx.beginPath(); ctx.ellipse(W * 0.5, H * 0.42, W * 0.26, H * 0.12, 0, 0, 7); ctx.fill();
      for (const [lx, ph] of [[0.25, 1], [0.36, -1], [0.6, 1], [0.72, -1]]) { ctx.fillStyle = furD; ctx.fillRect(W * lx, H * 0.64, W * 0.065, H * 0.34 + walk * ph * 0.1); }
      ctx.fillStyle = fur; ctx.beginPath(); ctx.ellipse(W * 0.14, H * 0.34 + bob, W * 0.1, H * 0.16, 0, 0, 7); ctx.fill();
      ctx.save(); ctx.translate(W * 0.72, H * 0.3 + bob); ctx.rotate(0.5);
      ctx.fillStyle = fur; ctx.fillRect(0, 0, W * 0.1, H * 0.1); ctx.restore();
      ctx.fillStyle = fur; ctx.beginPath(); ctx.ellipse(W * 0.8, H * 0.24 + bob, W * 0.12, H * 0.14, 0, 0, 7); ctx.fill();
      ctx.fillStyle = furD; ctx.beginPath(); ctx.ellipse(W * 0.92, H * 0.3 + bob, W * 0.07, H * 0.06, 0, 0, 7); ctx.fill();
      ctx.strokeStyle = '#e8dcc0'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
      for (const [bx, s] of [[0.76, -1], [0.84, 1]]) { ctx.beginPath(); ctx.moveTo(W * bx, H * 0.16 + bob); ctx.quadraticCurveTo(W * (bx + s * 0.05), H * 0.04 + bob, W * (bx + s * 0.11), H * 0.0 + bob); ctx.moveTo(W * (bx + s * 0.02), H * 0.1 + bob); ctx.lineTo(W * (bx + s * 0.09), H * 0.08 + bob); ctx.stroke(); }
      ctx.fillStyle = '#221018'; ctx.beginPath(); ctx.arc(W * 0.87, H * 0.22 + bob, W * 0.026, 0, 7); ctx.fill();
      ctx.fillStyle = '#f4f0e4'; ctx.beginPath(); ctx.ellipse(W * 0.85, H * 0.6, W * 0.03, H * 0.05, 0, 0, 7); ctx.fill();
    } else if (a.type === 'boar') {
      const fur = hit ? '#fff' : '#6a5040', furD = hit ? '#eee' : '#4a3628', tusk = '#f0e8d8';
      ctx.fillStyle = fur; ctx.beginPath(); ctx.ellipse(W * 0.48, H * 0.52, W * 0.36, H * 0.3, 0, 0, 7); ctx.fill();
      for (let k = 0; k < 6; k++) { ctx.fillStyle = furD; ctx.beginPath(); ctx.moveTo(W * (0.24 + k * 0.1), H * 0.32); ctx.lineTo(W * (0.28 + k * 0.1), H * 0.16); ctx.lineTo(W * (0.32 + k * 0.1), H * 0.32); ctx.fill(); }
      for (const [lx, ph] of [[0.26, 1], [0.38, -1], [0.6, 1], [0.7, -1]]) { ctx.fillStyle = furD; ctx.fillRect(W * lx, H * 0.72, W * 0.075, H * 0.26 + walk * ph * 0.08); }
      ctx.fillStyle = fur; ctx.beginPath(); ctx.ellipse(W * 0.82, H * 0.5 + bob, W * 0.15, H * 0.2, 0, 0, 7); ctx.fill();
      ctx.fillStyle = furD; ctx.beginPath(); ctx.ellipse(W * 0.95, H * 0.56 + bob, W * 0.06, H * 0.09, 0, 0, 7); ctx.fill();
      ctx.fillStyle = tusk; ctx.beginPath(); ctx.moveTo(W * 0.92, H * 0.62 + bob); ctx.quadraticCurveTo(W * 1.0, H * 0.6 + bob, W * 0.98, H * 0.48 + bob); ctx.lineTo(W * 0.94, H * 0.55 + bob); ctx.fill();
      ctx.fillStyle = '#ff5a3a'; ctx.beginPath(); ctx.arc(W * 0.86, H * 0.38 + bob, W * 0.028, 0, 7); ctx.fill();
      ctx.fillStyle = furD; ctx.beginPath(); ctx.arc(W * 0.16, H * 0.46, W * 0.05, 0, 7); ctx.fill();
    } else if (a.type === 'hen') {
      const body = hit ? '#fff' : '#f4f0e8', wing = hit ? '#eee' : '#dcd4c4';
      ctx.fillStyle = '#e8a030'; ctx.fillRect(W * 0.32, H * 0.82 + walk * 0.5, W * 0.08, H * 0.16); ctx.fillRect(W * 0.52, H * 0.82 - walk * 0.5, W * 0.08, H * 0.16);
      ctx.fillStyle = body; ctx.beginPath(); ctx.ellipse(W * 0.44, H * 0.58 + bob, W * 0.3, H * 0.3, 0, 0, 7); ctx.fill();
      ctx.fillStyle = wing; ctx.beginPath(); ctx.ellipse(W * 0.46, H * 0.6 + bob, W * 0.18, H * 0.18, 0.3, 0, 7); ctx.fill();
      ctx.fillStyle = body; ctx.beginPath(); ctx.arc(W * 0.76, H * 0.32 + bob, W * 0.17, 0, 7); ctx.fill();
      ctx.fillStyle = '#e84a3a'; ctx.beginPath(); ctx.arc(W * 0.76, H * 0.14 + bob, W * 0.07, 0, 7); ctx.fill();
      ctx.fillStyle = '#e8a030'; ctx.beginPath(); ctx.moveTo(W * 0.92, H * 0.3 + bob); ctx.lineTo(W * 1.04, H * 0.34 + bob); ctx.lineTo(W * 0.92, H * 0.4 + bob); ctx.fill();
      ctx.fillStyle = '#2a2230'; ctx.beginPath(); ctx.arc(W * 0.82, H * 0.3 + bob, W * 0.03, 0, 7); ctx.fill();
      ctx.fillStyle = '#e84a3a'; ctx.beginPath(); ctx.ellipse(W * 0.7, H * 0.4 + bob, W * 0.03, H * 0.05, 0, 0, 7); ctx.fill();
    } else {
      const fur = hit ? '#fff' : '#e08a3a', furD = hit ? '#eee' : '#b0602a', white = '#f8f4ec';
      ctx.fillStyle = fur; ctx.beginPath(); ctx.ellipse(W * 0.46, H * 0.54, W * 0.34, H * 0.24, 0, 0, 7); ctx.fill();
      for (const [lx, ph] of [[0.28, 1], [0.4, -1], [0.6, 1], [0.68, -1]]) { ctx.fillStyle = furD; ctx.fillRect(W * lx, H * 0.7, W * 0.075, H * 0.28 + walk * ph * 0.1); }
      ctx.fillStyle = fur; ctx.save(); ctx.translate(W * 0.24, H * 0.5); ctx.rotate(-0.5);
      ctx.beginPath(); ctx.ellipse(0, 0, W * 0.13, H * 0.11, 0, 0, 7); ctx.fill(); ctx.fillStyle = white; ctx.beginPath(); ctx.ellipse(-W * 0.1, 0, W * 0.07, H * 0.08, 0, 0, 7); ctx.fill(); ctx.restore();
      ctx.fillStyle = fur; ctx.beginPath(); ctx.ellipse(W * 0.8, H * 0.36 + bob, W * 0.14, H * 0.15, 0, 0, 7); ctx.fill();
      ctx.fillStyle = fur; ctx.beginPath(); ctx.moveTo(W * 0.72, H * 0.26 + bob); ctx.lineTo(W * 0.74, H * 0.08 + bob); ctx.lineTo(W * 0.82, H * 0.22 + bob); ctx.fill();
      ctx.beginPath(); ctx.moveTo(W * 0.84, H * 0.22 + bob); ctx.lineTo(W * 0.92, H * 0.08 + bob); ctx.lineTo(W * 0.92, H * 0.26 + bob); ctx.fill();
      ctx.fillStyle = white; ctx.beginPath(); ctx.ellipse(W * 0.94, H * 0.42 + bob, W * 0.07, H * 0.06, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#2a2230'; ctx.beginPath(); ctx.arc(W * 0.86, H * 0.34 + bob, W * 0.026, 0, 7); ctx.fill();
    }
    ctx.restore();
    if (a.hp < a.maxHp) {
      ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.fillRect(ax, ay - 8, a.w, 4);
      ctx.fillStyle = '#5ad06a'; ctx.fillRect(ax + 1, ay - 7, (a.w - 2) * (a.hp / a.maxHp), 2);
    }
  }

  drawStoryWorld(camX, camY);
  for (const e of enemies) {
    if (e.dead) continue;
    const ex = e.x - camX, ey = e.y - camY;
    if (ex < -100 || ex > VW + 100 || ey < -100 || ey > VH + 100) continue;
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.beginPath();
    ctx.ellipse(ex + e.w / 2, ey + e.h, e.w * 0.55, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    if (MOB_DRAW[e.type]) MOB_DRAW[e.type](e, ex, ey);
    else if (NEWMON[e.type]) { drawNewMonster(e, ex, ey); }
    else if (e.type === 'slime' || e.type === 'bigslime') {
      const sq = Math.sin(e.animTimer * 5) * 2.5, hit = e.hurtTimer > 0, W = e.w, H = e.h;
      const col = hit ? '#ffffff' : e.color;
      const g = ctx.createRadialGradient(ex + W * 0.35, ey + H * 0.35 + sq, 2, ex + W / 2, ey + H * 0.62, W * 0.75);
      g.addColorStop(0, shade(col, 0.6)); g.addColorStop(0.55, col); g.addColorStop(1, shade(col, -0.5));
      ctx.fillStyle = '#140c18'; ctx.beginPath(); ctx.moveTo(ex - 1.5, ey + H + 0.5); ctx.quadraticCurveTo(ex - 3.5, ey + sq + H * 0.12, ex + W / 2, ey + sq - 1.5); ctx.quadraticCurveTo(ex + W + 3.5, ey + sq + H * 0.12, ex + W + 1.5, ey + H + 0.5); ctx.closePath(); ctx.fill();
      ctx.globalAlpha = 0.9; ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(ex, ey + H); ctx.quadraticCurveTo(ex - 2, ey + sq + H * 0.14, ex + W / 2, ey + sq); ctx.quadraticCurveTo(ex + W + 2, ey + sq + H * 0.14, ex + W, ey + H); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
      ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.beginPath(); ctx.ellipse(ex + W * 0.55, ey + H * 0.72, W * 0.16, H * 0.12, 0.4, 0, 7); ctx.fill();
      const lk = e.facing * 2;
      for (const ex2 of [0.33, 0.67]) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(ex + W * ex2, ey + H * 0.45 + sq * 0.6, W * 0.09, H * 0.12, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(ex + W * ex2 + lk, ey + H * 0.47 + sq * 0.6, Math.max(1.6, W * 0.045), 0, 7); ctx.fill(); }
      ctx.fillStyle = 'rgba(255,255,255,0.65)'; ctx.beginPath(); ctx.ellipse(ex + W * 0.27, ey + H * 0.24 + sq, W * 0.1, H * 0.06, -0.6, 0, 7); ctx.fill();
      if (e.type === 'bigslime') { ctx.fillStyle = '#ffd23f'; ctx.beginPath(); const cx = ex + W / 2, cy = ey + sq - 2; ctx.moveTo(cx - 14, cy); ctx.lineTo(cx - 14, cy - 12); ctx.lineTo(cx - 7, cy - 6); ctx.lineTo(cx, cy - 15); ctx.lineTo(cx + 7, cy - 6); ctx.lineTo(cx + 14, cy - 12); ctx.lineTo(cx + 14, cy); ctx.fill(); ctx.fillStyle = '#e74c3c'; ctx.beginPath(); ctx.arc(cx, cy - 5, 2.5, 0, 7); ctx.fill(); }
    } else if (e.type === 'zombie' || e.type === 'skeleton') {
      const hit = e.hurtTimer > 0, W = e.w, H = e.h, f = e.facing || 1, wk = Math.sin(e.animTimer * 6), skel = e.type === 'skeleton';
      const skin = hit ? '#ffffff' : skel ? '#ece8d4' : '#6fa04c', skinD = hit ? '#dddddd' : skel ? '#a8a490' : '#4a7a32';
      const cloth = hit ? '#ffffff' : '#4a5a8a', clothD = hit ? '#dddddd' : '#2e3a62', pants = hit ? '#ffffff' : '#3e3428';
      const O = '#140c10';
      ctx.save(); ctx.translate(Math.round(ex + W / 2), ey); if (f < 0) ctx.scale(-1, 1);
      const limb = (x, y, len, ang, wd, col, colD) => { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.fillStyle = O; ctx.fillRect(-wd / 2 - 1, -1, wd + 2, len + 2); ctx.fillStyle = col; ctx.fillRect(-wd / 2, 0, wd, len); if (colD) { ctx.fillStyle = colD; ctx.fillRect(wd / 2 - 1.5, 0, 1.5, len); } ctx.restore(); };
      const hip = H * 0.64, legLen = H * 0.35, sh = H * 0.38, armLen = H * 0.27;
      limb(-2.5, hip, legLen, -wk * 0.5, skel ? 3 : 6, skel ? skinD : shade(pants, -0.25));
      limb(-4, sh, armLen, skel ? 0.25 - wk * 0.3 : -1.45 + wk * 0.12, skel ? 3 : 5, skinD);
      if (skel) {
        ctx.fillStyle = O; ctx.fillRect(-7, sh - 2, 14, H * 0.28); ctx.fillStyle = skin;
        for (let k = 0; k < 4; k++) ctx.fillRect(-6, sh + k * 4, 12, 2); ctx.fillRect(-1, sh - 1, 2, H * 0.27); ctx.fillRect(-6, hip - 3, 12, 3);
      } else {
        ctx.fillStyle = O; ctx.fillRect(-8, sh - 3, 16, H * 0.3); ctx.fillStyle = cloth; ctx.fillRect(-7, sh - 2, 14, H * 0.28); ctx.fillStyle = clothD; ctx.fillRect(3, sh - 2, 4, H * 0.28);
        ctx.fillStyle = skin; ctx.fillRect(-4, sh + 6, 4, 5); ctx.fillStyle = clothD; ctx.beginPath(); ctx.moveTo(-7, hip - 1); ctx.lineTo(-4, hip - 5); ctx.lineTo(-1, hip - 1); ctx.lineTo(3, hip - 4); ctx.lineTo(7, hip - 1); ctx.fill();
      }
      limb(2.5, hip, legLen, wk * 0.5, skel ? 3 : 6, skel ? skin : pants, skel ? null : shade(pants, -0.3));
      ctx.fillStyle = O; ctx.fillRect(-8, -1, 16, H * 0.37); ctx.fillStyle = skin; ctx.fillRect(-7, 0, 14, H * 0.35);
      if (skel) { ctx.fillStyle = '#1a1010'; ctx.fillRect(1, H * 0.11, 5, 5); ctx.fillRect(-5, H * 0.11, 4, 5); ctx.fillStyle = '#ff5030'; ctx.fillRect(3, H * 0.13, 2, 2); ctx.fillStyle = '#1a1010'; ctx.fillRect(0, H * 0.21, 2, 2); for (let k = -4; k < 6; k += 2) ctx.fillRect(k, H * 0.28, 1, 3); ctx.fillStyle = skinD; ctx.fillRect(-7, H * 0.27, 14, 1); }
      else { ctx.fillStyle = '#2a3a1a'; ctx.fillRect(-7, 0, 14, 4); ctx.fillRect(-7, 0, 4, 9); ctx.fillStyle = skinD; ctx.fillRect(-7, H * 0.3, 14, 3); ctx.fillStyle = '#ff3020'; ctx.fillRect(2, H * 0.13, 3, 3); ctx.fillStyle = '#ffd0a0'; ctx.fillRect(3, H * 0.13, 1, 1); ctx.fillStyle = '#1a0a08'; ctx.fillRect(1, H * 0.24, 5, 2); }
      limb(3, sh, armLen, skel ? -1.25 + wk * 0.15 : -1.5 - wk * 0.12, skel ? 3 : 5, skin, skel ? null : skinD);
      if (skel) { ctx.save(); ctx.translate(3 + Math.cos(-1.25 + Math.PI / 2) * armLen, sh + Math.sin(-1.25 + Math.PI / 2) * armLen); ctx.strokeStyle = '#6b4423'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(-4, 0, 11, -1.1, 1.1); ctx.stroke(); ctx.strokeStyle = 'rgba(230,220,200,0.8)'; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(-4 + Math.cos(-1.1) * 11, Math.sin(-1.1) * 11); ctx.lineTo(-4 + Math.cos(1.1) * 11, Math.sin(1.1) * 11); ctx.stroke(); ctx.restore(); }
      ctx.restore();
    } else if (e.type === 'demon') {
      ctx.fillStyle = e.hurtTimer > 0 ? '#fff' : e.color;
      ctx.fillRect(ex, ey + e.h * 0.3, e.w, e.h * 0.7);
      ctx.fillRect(ex + 2, ey, e.w - 4, e.h * 0.4);
      ctx.fillStyle = '#4a0000';
      ctx.fillRect(ex - 2, ey - 5, 4, 6);
      ctx.fillRect(ex + e.w - 2, ey - 5, 4, 6);
      ctx.fillStyle = e.hurtTimer > 0 ? '#fff' : '#5a0000';
      ctx.fillRect(ex - 8, ey + e.h * 0.3, 8, 12);
      ctx.fillRect(ex + e.w, ey + e.h * 0.3, 8, 12);
      ctx.fillStyle = '#ffcc00';
      ctx.fillRect(ex + e.w * 0.3, ey + e.h * 0.15, 3, 3);
      ctx.fillRect(ex + e.w * 0.6, ey + e.h * 0.15, 3, 3);
    } else if (e.type === 'ghost') {
      ctx.globalAlpha = 0.6;
      ctx.fillStyle = e.hurtTimer > 0 ? '#fff' : e.color;
      ctx.fillRect(ex, ey, e.w, e.h);
      for (let i = 0; i < 4; i++) {
        const wave = Math.sin(e.animTimer * 3 + i) * 2;
        ctx.fillRect(ex + i * e.w / 4, ey + e.h - 2 + wave, e.w / 4, 3);
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#000';
      ctx.fillRect(ex + e.w * 0.3, ey + e.h * 0.3, 3, 4);
      ctx.fillRect(ex + e.w * 0.6, ey + e.h * 0.3, 3, 4);
    } else if (e.type === 'spider') {
      ctx.fillStyle = e.hurtTimer > 0 ? '#fff' : e.color;
      ctx.fillRect(ex, ey, e.w, e.h);
      const legMove = Math.sin(e.animTimer * 8) * 2;
      for (let i = 0; i < 4; i++) {
        ctx.fillRect(ex - 4, ey + i * 3 + (i % 2 ? legMove : -legMove), 4, 1);
        ctx.fillRect(ex + e.w, ey + i * 3 + (i % 2 ? -legMove : legMove), 4, 1);
      }
      ctx.fillStyle = '#ff0000';
      for (let i = 0; i < 4; i++) ctx.fillRect(ex + 3 + i * 3, ey + 2, 1, 1);
    } else if (e.type === 'wolf') {
      // ВОЛК — детализированный
      const walk = Math.sin(e.animTimer * 10) * 2;
      ctx.fillStyle = e.hurtTimer > 0 ? '#fff' : e.color;
      // Тело
      ctx.fillRect(ex + 4, ey + e.h * 0.3, e.w - 8, e.h * 0.5);
      // Лапы
      ctx.fillRect(ex + 6, ey + e.h * 0.7 + walk, 4, e.h * 0.3 - walk);
      ctx.fillRect(ex + e.w - 14, ey + e.h * 0.7 - walk, 4, e.h * 0.3 + walk);
      ctx.fillRect(ex + 14, ey + e.h * 0.7 - walk, 4, e.h * 0.3 + walk);
      ctx.fillRect(ex + e.w - 22, ey + e.h * 0.7 + walk, 4, e.h * 0.3 - walk);
      // Голова
      const headX = e.facing > 0 ? ex + e.w - 12 : ex;
      ctx.fillRect(headX, ey + e.h * 0.2, 12, e.h * 0.4);
      // Уши
      ctx.fillRect(headX + 2, ey + e.h * 0.1, 3, 4);
      ctx.fillRect(headX + 7, ey + e.h * 0.1, 3, 4);
      // Морда
      ctx.fillStyle = e.hurtTimer > 0 ? '#fff' : '#4a3a2a';
      const snoutX = e.facing > 0 ? headX + 8 : headX;
      ctx.fillRect(snoutX, ey + e.h * 0.4, 4, 3);
      // Глаза
      ctx.fillStyle = '#ffcc00';
      const eyeX = e.facing > 0 ? headX + 8 : headX + 2;
      ctx.fillRect(eyeX, ey + e.h * 0.28, 2, 2);
      // Хвост
      ctx.fillStyle = e.hurtTimer > 0 ? '#fff' : e.color;
      const tailX = e.facing > 0 ? ex : ex + e.w - 6;
      ctx.fillRect(tailX, ey + e.h * 0.25 + Math.sin(e.animTimer * 5) * 2, 6, 3);
    } else if (e.type === 'mage') {
      // МАГ — детализированный
      const walk = Math.sin(e.animTimer * 4) * 1;
      // Мантия
      ctx.fillStyle = e.hurtTimer > 0 ? '#fff' : '#4a1a6a';
      ctx.fillRect(ex, ey + e.h * 0.4, e.w, e.h * 0.6);
      ctx.fillRect(ex - 2, ey + e.h * 0.6, e.w + 4, e.h * 0.4);
      // Тело
      ctx.fillStyle = e.hurtTimer > 0 ? '#fff' : '#6a1a8a';
      ctx.fillRect(ex + 2, ey + e.h * 0.3, e.w - 4, e.h * 0.3);
      // Голова
      ctx.fillStyle = e.hurtTimer > 0 ? '#fff' : '#f4c99a';
      ctx.fillRect(ex + 4, ey + e.h * 0.15, e.w - 8, e.h * 0.2);
      // Капюшон
      ctx.fillStyle = e.hurtTimer > 0 ? '#fff' : '#4a1a6a';
      ctx.fillRect(ex + 2, ey, e.w - 4, e.h * 0.2);
      ctx.fillRect(ex, ey + e.h * 0.1, 3, e.h * 0.15);
      ctx.fillRect(ex + e.w - 3, ey + e.h * 0.1, 3, e.h * 0.15);
      // Глаза (светятся)
      ctx.fillStyle = '#c080ff';
      ctx.fillRect(ex + e.w * 0.35, ey + e.h * 0.2, 2, 2);
      ctx.fillRect(ex + e.w * 0.6, ey + e.h * 0.2, 2, 2);
      // Посох
      ctx.fillStyle = '#6b4423';
      const staffX = e.facing > 0 ? ex + e.w : ex - 3;
      ctx.fillRect(staffX, ey + e.h * 0.2, 2, e.h * 0.7);
      ctx.fillStyle = '#c080ff';
      ctx.beginPath();
      ctx.arc(staffX + 1, ey + e.h * 0.15, 4, 0, Math.PI * 2);
      ctx.fill();
      // Свечение
      ctx.fillStyle = 'rgba(192,128,255,0.3)';
      ctx.beginPath();
      ctx.arc(staffX + 1, ey + e.h * 0.15, 8, 0, Math.PI * 2);
      ctx.fill();
    } else {
      drawBoss(e, ex, ey);
    }
    if (e.hp < e.maxHp) {
      ctx.fillStyle = '#400';
      ctx.fillRect(ex, ey - 7, e.w, 3);
      ctx.fillStyle = e.boss ? '#ff00ff' : '#f44';
      ctx.fillRect(ex, ey - 7, e.w * (e.hp / e.maxHp), 3);
    }
    if (e.boss && e.bossName) {
      ctx.fillStyle = e.hp < e.maxHp * 0.5 ? '#ffb0b0' : '#ffe1e1';
      ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(e.bossName, ex + e.w / 2, ey - (e.hp < e.maxHp ? 16 : 10));
      ctx.textAlign = 'left';
    }
  }

  for (const p of pets) {
    const px = p.x - camX, py = p.y - camY;
    const walk = Math.sin(p.animTimer * 8) * 1;
    ctx.fillStyle = p.color;
    if (p.type === 'cat') {
      ctx.fillRect(px, py + p.h * 0.3, p.w, p.h * 0.7);
      ctx.fillRect(px + 2, py, p.w - 4, p.h * 0.4);
      ctx.fillRect(px + 2, py - 3, 3, 3);
      ctx.fillRect(px + p.w - 5, py - 3, 3, 3);
      ctx.fillRect(px - 3, py + p.h * 0.4 + walk, 3, 2);
      ctx.fillStyle = '#000';
      ctx.fillRect(px + p.w * 0.3, py + p.h * 0.15, 1, 1);
      ctx.fillRect(px + p.w * 0.6, py + p.h * 0.15, 1, 1);
    } else if (p.type === 'dog') {
      ctx.fillRect(px, py + p.h * 0.3, p.w, p.h * 0.7);
      ctx.fillRect(px + 2, py, p.w - 4, p.h * 0.4);
      ctx.fillRect(px, py - 2, 3, 4);
      ctx.fillRect(px + p.w - 3, py - 2, 3, 4);
      ctx.fillRect(px + p.w, py + p.h * 0.3 + walk, 3, 2);
      ctx.fillStyle = '#000';
      ctx.fillRect(px + p.w * 0.3, py + p.h * 0.15, 1, 1);
      ctx.fillRect(px + p.w * 0.6, py + p.h * 0.15, 1, 1);
    } else if (p.type === 'bird') {
      const wing = Math.sin(p.animTimer * 15) * 3;
      ctx.fillRect(px, py, p.w, p.h);
      ctx.fillRect(px - 3, py + wing, 3, 3);
      ctx.fillRect(px + p.w, py + wing, 3, 3);
      ctx.fillStyle = '#ffcc00';
      ctx.fillRect(px + p.w - 2, py + p.h / 2, 2, 1);
    }
    if (p.hp < 50) {
      ctx.fillStyle = '#400';
      ctx.fillRect(px, py - 5, p.w, 2);
      ctx.fillStyle = '#4f4';
      ctx.fillRect(px, py - 5, p.w * (p.hp / 50), 2);
    }
  }

  for (const p of projectiles) {
    const px = p.x - camX, py = p.y - camY;
    if (p.type === 'arrow') {
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(Math.atan2(p.vy, p.vx));
      ctx.fillStyle = '#8b4513';
      ctx.fillRect(-10, -1, 20, 2);
      ctx.fillStyle = '#aaa';
      ctx.beginPath();
      ctx.moveTo(10, 0);
      ctx.lineTo(14, -2);
      ctx.lineTo(14, 2);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    } else if (p.type === 'Stone' || p.boulder) {
      ctx.fillStyle = '#6a6a72'; ctx.beginPath(); ctx.arc(px, py, 7, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#9a9aa4'; ctx.beginPath(); ctx.arc(px - 2, py - 2, 3.4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.arc(px + 2.5, py + 2.5, 2.6, 0, Math.PI * 2); ctx.fill();
    } else if (p.type === 'fire') {
      ctx.fillStyle = '#ff4400';
      ctx.beginPath();
      ctx.arc(px, py, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffcc00';
      ctx.beginPath();
      ctx.arc(px, py, 4, 0, Math.PI * 2);
      ctx.fill();
      addParticle(px + camX, py + camY, '#ff6600', 1, 2);
    } else if (p.type === 'ice') {
      ctx.fillStyle = '#4dd0e1';
      ctx.beginPath();
      ctx.arc(px, py, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(px, py, 3, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.type === 'lightning') {
      ctx.strokeStyle = '#f4d03f';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(px - p.vx * 3, py - p.vy * 3);
      ctx.lineTo(px, py);
      ctx.stroke();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.stroke();
    } else if (p.type === 'bullet') {
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(Math.atan2(p.vy, p.vx));
      // трассер
      const tg = ctx.createLinearGradient(-22, 0, 6, 0);
      tg.addColorStop(0, 'rgba(255,220,120,0)');
      tg.addColorStop(1, 'rgba(255,240,170,0.85)');
      ctx.strokeStyle = tg; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(-22, 0); ctx.lineTo(6, 0); ctx.stroke();
      ctx.fillStyle = '#fff6c8';
      ctx.beginPath(); ctx.arc(4, 0, 2.2, 0, 7); ctx.fill();
      ctx.restore();
    } else if (p.type === 'Stone' || p.type === 'boulder') {
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(performance.now() * 0.006);
      ctx.fillStyle = '#6f6f78';
      ctx.beginPath();
      ctx.moveTo(-9, -4); ctx.lineTo(-3, -9); ctx.lineTo(6, -7); ctx.lineTo(9, 1); ctx.lineTo(4, 8); ctx.lineTo(-6, 7); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#9c9ca8';
      ctx.fillRect(-4, -6, 5, 3);
      ctx.fillStyle = '#4c4c56';
      ctx.fillRect(2, 2, 4, 3);
      ctx.restore();
      if (Math.random() < 0.28) addParticle(px + camX, py + camY, '#8a8a94', 1, 2);
    } else if (p.type === 'poison') {
      ctx.fillStyle = 'rgba(110,220,80,.35)';
      ctx.beginPath(); ctx.arc(px, py, 13, 0, 7); ctx.fill();
      ctx.fillStyle = '#7ad94a';
      ctx.beginPath(); ctx.arc(px, py, 7, 0, 7); ctx.fill();
      ctx.fillStyle = '#d8ffb0';
      ctx.beginPath(); ctx.arc(px - 2, py - 2, 2.6, 0, 7); ctx.fill();
      if (Math.random() < 0.4) addParticle(px + camX, py + camY, '#7ad94a', 1, 1.6);
    } else if (p.type === 'dark') {
      ctx.fillStyle = '#6a1a8a';
      ctx.beginPath();
      ctx.arc(px, py, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#c080ff';
      ctx.beginPath();
      ctx.arc(px, py, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(px, py, 2, 0, Math.PI * 2);
      ctx.fill();
      addParticle(px + camX, py + camY, '#c080ff', 1, 2);
    }
  }

  const px = player.x - camX;
  const py = player.y - camY;
  drawItemDrops(camX, camY);
  drawEditorMap(camX,camY);
  drawCrew(camX,camY);
  if(!options.editor||network.session)drawPlayer(px,py);
  else if(sceneHero){
    ctx.save();ctx.translate(px+player.w/2,py+player.h/2);
    if(sceneHero.url){
      const size=sceneHero.span*TILE/.55,image=sceneImages.get(sceneHero.url);
      if(image?.naturalWidth)ctx.drawImage(image,-size/2,-size/2,size,size);
    }else{
      ctx.rotate(-sceneHero.angles[2]);
      ctx.scale(sceneHero.scale[0]/.7*Math.cos(sceneHero.angles[1]),sceneHero.scale[1]/1.7*Math.cos(sceneHero.angles[0]));
      drawPlayer(-player.w/2,-player.h/2);
    }
    ctx.restore();
  }
  const held = player.inv[player.hotbar];
  if(!options.editor||network.session||sceneHero&&!sceneHero.url){
    if (held && !player.dead) drawHeldItem(held, px, py);
    else if (!player.dead) drawBareHands(px, py);
  }

  if (player.hook && player.hook.active) {
    const hx = player.hook.x - camX;
    const hy = player.hook.y - camY;
    ctx.strokeStyle = '#d4a574';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(px + player.w / 2, py + player.h / 2);
    ctx.lineTo(hx, hy);
    ctx.stroke();
    ctx.fillStyle = '#aaa';
    ctx.beginPath();
    ctx.arc(hx, hy, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  for (const p of particles) {
    ctx.globalAlpha = Math.min(1, p.life / 30);
    if (p.glow) { ctx.fillStyle = p.color; ctx.fillRect(p.x - camX, p.y - camY, p.size, p.size); continue; }
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(p.x - camX + 1, p.y - camY + 1, p.size, p.size);
    ctx.fillStyle = p.color; ctx.fillRect(p.x - camX, p.y - camY, p.size, p.size);
  }
  ctx.globalAlpha = 1;
  if (catchFx) {
    catchFx.t += 1 / 60; const k = Math.min(1, catchFx.t / 0.55);
    const sx = catchFx.x + (player.x + player.w / 2 - catchFx.x) * k, sy = catchFx.y + (player.y + 14 - catchFx.y) * k - Math.sin(k * Math.PI) * 70;
    ctx.save(); ctx.translate(sx - camX, sy - camY); ctx.rotate(k * 8); ctx.drawImage(getItemIcon(catchFx.id, 32), -13, -13, 26, 26); ctx.restore();
    if (k >= 1) catchFx = null;
  }

  // атмосфера по погоде (рисуется до частиц, чтобы они оставались читаемыми)
  if (weather === 'storm') { ctx.fillStyle = 'rgba(14,18,42,0.30)'; ctx.fillRect(0, 0, VW, VH); }
  else if (weather === 'fog') { ctx.fillStyle = 'rgba(188,198,208,0.30)'; ctx.fillRect(0, 0, VW, VH); }
  else if (weather === 'snow') { ctx.fillStyle = 'rgba(215,228,245,0.07)'; ctx.fillRect(0, 0, VW, VH); }
  drawBobber(camX, camY);
  if (weather !== 'clear' && weather !== 'fog') {
    for (const p of weatherParticles) {
      const px = p.x - camX, py = p.y - camY;
      if (p.kind === 'rain') {
        ctx.strokeStyle = weather === 'storm' ? 'rgba(170,195,235,0.75)' : 'rgba(150,180,220,0.6)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px + 2, py + 10);
        ctx.stroke();
      } else if (p.kind === 'snow') {
        ctx.fillStyle = 'rgba(255,255,255,0.92)';
        ctx.beginPath();
        ctx.arc(px, py, 2.1, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === 'leaf') {
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(p.phase * 1.7);
        ctx.fillStyle = p.hue < 0.4 ? '#c9852a' : p.hue < 0.75 ? '#a8542a' : '#7a9a3a';
        ctx.fillRect(-3, -1.5, 6, 3);
        ctx.restore();
      }
    }
  }

  for (const f of fireflies) {
    const fx = f.x - camX, fy = f.y - camY;
    const glow = Math.sin(performance.now() * 0.005 + f.phase) * 0.5 + 0.5;
    ctx.fillStyle = `rgba(200,255,100,${glow})`;
    ctx.beginPath();
    ctx.arc(fx, fy, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = `rgba(200,255,100,${glow * 0.3})`;
    ctx.beginPath();
    ctx.arc(fx, fy, 10, 0, Math.PI * 2);
    ctx.fill();
  }

  for (const s of shootingStars) {
    const sx = s.x - camX, sy = s.y - camY;
    ctx.strokeStyle = 'rgba(255,255,200,0.9)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx - s.vx * 3, sy - s.vy * 3);
    ctx.stroke();
  }

  drawLighting(startX, endX, startY, endY, camX, camY);
  // тёплое свечение факелов, фонарей, лавы, магии и светлячков
  ctx.globalCompositeOperation = 'lighter';
  for (const [lx, ly, r, col, a] of frameLights) drawGlow(lx, ly, r, col, a);
  for (const p of projectiles) if (p.type !== 'arrow') drawGlow(p.x - camX, p.y - camY, 34, p.type === 'fire' ? '#ff6a10' : p.type === 'ice' ? '#60d8ff' : p.type === 'lightning' ? '#ffe060' : '#b060ff', 0.5);
  if (frameLights.length + fireflies.length < 90) for (const f of fireflies) drawGlow(f.x - camX, f.y - camY, 14, '#c8ff64', 0.5 * (Math.sin(time * 0.005 + f.phase) * 0.5 + 0.5));
  for (const p of particles) if (p.glow) drawGlow(p.x - camX, p.y - camY, 5, '#ffa030', 0.5 * Math.min(1, p.life / 30));
  ctx.globalCompositeOperation = 'source-over';
  // числа урона поверх темноты, чтобы их было видно
  for (const d of damageNumbers) {
    ctx.fillStyle = d.color;
    ctx.globalAlpha = Math.min(1, d.life / 30);
    ctx.font = 'bold 16px monospace';
    ctx.textAlign = 'center';
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 3;
    ctx.strokeText(d.text, d.x - camX, d.y - camY);
    ctx.fillText(d.text, d.x - camX, d.y - camY);
  }
  ctx.globalAlpha = 1; ctx.textAlign = 'left';
  // v8: подводный эффект — синий фильтр, каустики и пузыри, когда герой в воде
  if (player.inWater && !player.dead) {
    ctx.fillStyle = 'rgba(40,120,210,0.20)'; ctx.fillRect(0, 0, VW, VH);
    ctx.strokeStyle = 'rgba(180,230,255,0.10)'; ctx.lineWidth = 2;
    for (let i = 0; i < 6; i++) { const yy = (time * 0.03 + i * VH / 6) % VH; ctx.beginPath(); ctx.moveTo(0, yy); ctx.bezierCurveTo(VW * 0.3, yy + 12, VW * 0.6, yy - 12, VW, yy + 6); ctx.stroke(); }
    for (let i = 0; i < 12; i++) { const bx = (i * 137 + time * 0.02) % VW, by = (i * 89 + time * 0.05) % VH; ctx.fillStyle = `rgba(220,245,255,${0.25 + 0.2 * Math.sin(time * 0.003 + i)})`; ctx.beginPath(); ctx.arc(bx, by, 1.6 + (i % 3), 0, 7); ctx.fill(); }
  }
  // мягкая виньетка
  if (!vignetteCv) {
    vignetteCv = document.createElement('canvas'); vignetteCv.width = VW; vignetteCv.height = VH;
    const vc = vignetteCv.getContext('2d');
    const vgn = vc.createRadialGradient(VW / 2, VH / 2, VH * 0.42, VW / 2, VH / 2, VH * 1.0);
    vgn.addColorStop(0, 'rgba(0,0,0,0)'); vgn.addColorStop(1, 'rgba(0,0,12,0.42)'); vc.fillStyle = vgn; vc.fillRect(0, 0, VW, VH);
  }
  ctx.drawImage(vignetteCv, 0, 0);
  if (player.dead) { ctx.fillStyle = 'rgba(90,0,0,0.35)'; ctx.fillRect(0, 0, VW, VH); ctx.textAlign = 'center'; ctx.font = 'bold 42px "Courier New", monospace'; ctx.fillStyle = '#200'; ctx.fillText('ВЫ ПОГИБЛИ', VW / 2 + 3, VH / 2 + 3); ctx.fillStyle = '#ff5050'; ctx.fillText('ВЫ ПОГИБЛИ', VW / 2, VH / 2); ctx.textAlign = 'left'; }

  if (lightningFlash > 0) {
    ctx.fillStyle = `rgba(255,255,255,${lightningFlash})`;
    ctx.fillRect(0, 0, VW, VH);
  }

  const tileX2 = Math.floor((mouse.x + camX) / TILE);
  const tileY2 = Math.floor((mouse.y + camY) / TILE);
  const distToPlayer2 = Math.hypot(mouse.x + camX - (player.x + player.w / 2), mouse.y + camY - (player.y + player.h / 2));
  if (!player.dead && distToPlayer2 < 5 * TILE && tileX2 >= 0 && tileX2 < WORLD_W && tileY2 >= 0 && tileY2 < WORLD_H) {
    const hx = tileX2 * TILE - camX, hy = tileY2 * TILE - camY;
    const held2 = player.inv[player.hotbar], it2 = held2 && ITEMS[held2.id];
    const tb2 = world[tileX2][tileY2];
    if (it2?.block !== undefined && (tb2 === 0 || tb2 === 26) && canPlace(it2.block, tileX2, tileY2)) {
      ctx.globalAlpha = 0.45;
      if (TEXB.has(it2.block)) ctx.drawImage(tileTex(it2.block, tileX2, tileY2, 0), hx, hy); else ctx.drawImage(getItemIcon(held2.id, 32), hx + 4, hy + 4, 24, 24);
      ctx.globalAlpha = 1;
    }
    const pulse = 0.6 + Math.sin(time * 0.006) * 0.25, Lc = 9;
    ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = 3.5;
    const brackets = () => { ctx.beginPath(); for (const [x, y, sx, sy] of [[hx, hy, 1, 1], [hx + TILE, hy, -1, 1], [hx, hy + TILE, 1, -1], [hx + TILE, hy + TILE, -1, -1]]) { ctx.moveTo(x + sx * Lc, y); ctx.lineTo(x, y); ctx.lineTo(x, y + sy * Lc); } ctx.stroke(); };
    brackets(); ctx.strokeStyle = `rgba(255,240,200,${pulse})`; ctx.lineWidth = 1.6; brackets();
  }

  // ===== v8: полоса здоровья босса =====
  { const boss = enemies.find(e => e.boss && !e.dead);
    const bh = document.getElementById('bosshud');
    if (boss && Math.hypot(boss.x - player.x, boss.y - player.y) < VW) {
      bh.style.display = 'block';
      document.getElementById('bossname').textContent = boss.bossName || 'БОСС';
      document.getElementById('bossfill').style.width = Math.max(0, boss.hp / boss.maxHp * 100) + '%';
      document.getElementById('bosshp').textContent = Math.max(0, Math.floor(boss.hp)) + ' / ' + boss.maxHp;
    } else bh.style.display = 'none'; }

  if (showMinimap && ((mmFrame = (mmFrame + 1) & 1) === 0)) renderMinimap();

  if (hpbarW !== (player.hp / player.maxHp * 100)) { hpbarW = player.hp / player.maxHp * 100; document.getElementById('hpbar').style.width = hpbarW + '%'; }
  { const hn = document.getElementById('heroname'); if (hn && hn.textContent !== (player.name || 'Кай')) hn.textContent = player.name || 'Кай'; }
  if (hudCache.hp !== Math.floor(player.hp)) { hudCache.hp = Math.floor(player.hp); document.getElementById('hptext').textContent = `${Math.max(0, hudCache.hp)} / ${player.maxHp}`; }
  if (hudCache.food !== Math.floor(player.food)) { hudCache.food = Math.floor(player.food); document.getElementById('foodbar').style.width = (player.food / player.maxFood * 100) + '%'; document.getElementById('foodtext').textContent = `${Math.max(0, hudCache.food)} / ${player.maxFood}`; }
  if (hudCache.mana !== Math.floor(player.mana)) { hudCache.mana = Math.floor(player.mana); document.getElementById('manabar').style.width = (player.mana / player.maxMana * 100) + '%'; document.getElementById('manatext').textContent = `${hudCache.mana} / ${player.maxMana}`; }
  if (hudCache.xp !== player.xp || hudCache.lvl !== player.level) { hudCache.xp = player.xp; hudCache.lvl = player.level; document.getElementById('xpbar').style.width = (player.xp / player.xpToNext * 100) + '%'; document.getElementById('xptext').textContent = `Ур.${player.level} · ${player.xp}/${player.xpToNext}`; }
  const heldHud = player.inv[player.hotbar];
  const fistHud = combatStats(heldHud ? ITEMS[heldHud.id] : null);
  const dmgHud = (fistHud?.dmg || ITEMS[heldHud?.id]?.dmg || 0) + (player.buffs.strength > 0 ? player.buffs.strength : 0);
  const coinsHud = countItem('coin');
  if (hudCache.def !== player.defense) { hudCache.def = player.defense; document.getElementById('chipdef').textContent = player.defense; }
  if (hudCache.dmg !== dmgHud) { hudCache.dmg = dmgHud; document.getElementById('chipdmg').textContent = dmgHud; }
  if (hudCache.coin !== coinsHud) { hudCache.coin = coinsHud; document.getElementById('chipcoin').textContent = coinsHud; }
  const hour = Math.floor(gameTime * 24);
  const min = Math.floor((gameTime * 24 - hour) * 60);
  const wdNow = WEATHER_DEFS[weather] || WEATHER_DEFS.clear;
  const timeStr = `${hour.toString().padStart(2, '0')}:${min.toString().padStart(2, '0')}${weather === 'clear' ? '' : ' ' + wdNow.icon + ' ' + wdNow.name}`;
  if (hudCache.time !== timeStr) {
    hudCache.time = timeStr;
    document.getElementById('time').textContent = timeStr;
    document.getElementById('chiptime').textContent = `${gameTime > 0.25 && gameTime < 0.75 ? '☀' : '☾'} День ${dayCount} · ${timeStr}`;
  }
  const posStr = `X ${Math.floor(player.x / TILE)} · Y ${Math.floor(player.y / TILE)}   ЗАЩ ${player.defense}   МОН ${coinsHud}`;
  if (hudCache.pos !== posStr) { hudCache.pos = posStr; document.getElementById('pos').textContent = posStr; }
  const pbiome = biomes[Math.floor((player.x + player.w / 2) / TILE)] || 0;
  const biomeNames = ['Лес', 'Пустыня', 'Снежные земли'];
  { const zx = Math.floor((player.x + player.w / 2) / TILE), zy = Math.floor((player.y + player.h / 2) / TILE);
    let label = (zx >= 0 && zx < WORLD_W && zy >= 0 && zy < WORLD_H && jz[zx * WORLD_H + zy]) ? '🌿 Лиановая пещера' : biomeNames[pbiome];
    for (const m of mines) {
      const inX = zx >= Math.min(m.x1, m.x2) - 1 && zx <= Math.max(m.x1, m.x2) + 1;
      if (!inX) continue;
      const nearDrift = Math.abs(zy - m.depth) <= 5;
      const inShaft = (Math.abs(zx - m.x1) <= 1 || Math.abs(zx - m.x1 - 1) <= 0) && zy <= m.depth + 1 && zy > 2;
      const inShaft2 = (Math.abs(zx - m.x2) <= 1 || Math.abs(zx - m.x2 - 1) <= 0) && zy <= m.depth + 1 && zy > 2;
      if (nearDrift || inShaft || inShaft2) { label = '⛏️ Шахта «' + m.name + '»'; break; }
    }
    if (hudCache.biome !== label) { hudCache.biome = label; document.getElementById('biome').textContent = label; }
    const mmb = document.getElementById('mmBiome');
    if (mmb) { const pure = label.replace(/^[^\p{L}]+/u, '').replace('Лиановая пещера', 'Пещера').replace('Шахта «', 'шахта ').replace('»', ''); mmb.textContent = pure.toUpperCase(); } }
}

// ================= v8: БЫСТРАЯ МИНИКАРТА =================
// базовый слой 1px/тайл строится один раз, кадр = один drawImage + маркеры
let mmZoom = 2, mmFrame = 0;
var mmBase; // World generation can run before the first render.
const MM_INK = 0x33261c;
function mmColor(b, wx, wy) {
  if (b === 0) {
    if (wy > (heightmap[wx] ?? 0) + 2) return jz[wx * WORLD_H + wy] ? '#1c3a20' : mz[wx * WORLD_H + wy] ? '#2c2014' : '#141018';
    return null;
  }
  if (b === 19) return '#3a78d8';
  if (b === 20) return '#e84a10';
  if (b === 2) return '#57b048';
  if (b === 15) return '#eef4ff';
  if (b === 14) return '#e2cc82';
  if (b === 16) return '#a8dcf0';
  if (BLOCKS[b] && BLOCKS[b].ore) return BLOCKS[b].ore;
  if (b === 4) return '#6a4423';
  if (b === 5) return '#2c6a20';
  if (b === 21) return '#f0b030';
  if (b === 13) return '#d8a050';
  if (b === 23) return '#a04030';
  if (b === 45 || b === 12) return '#c8935a';
  if (b === 46) return '#d8d4e0';
  if (b === 48) return '#7df9ff';
  if (b === 51 || b === 27 || b === 44) return '#ffd75a';
  if (BLOCKS[b] && BLOCKS[b].solid) return '#6a6a74';
  return null;
}
// Keep a padded window around the player. A block edit touches at most one pixel.
function mmChange(x, y) {
  const c = mmBase;
  if (!c || x < c.x || y < c.y || x >= c.x + c.width || y >= c.y + c.height) return;
  c.ctx.fillStyle = mmColor(world[x][y], x, y) || '#33261c';
  c.ctx.fillRect(x - c.x, y - c.y, 1, 1);
}
function mmWindow(left, top, w, h) {
  const c = mmBase;
  if (c && left >= c.x && top >= c.y && left + w <= c.x + c.width && top + h <= c.y + c.height) return c;
  const canvas = c?.canvas || document.createElement('canvas');
  const width = Math.ceil(w) + 96, height = Math.ceil(h) + 96;
  if (canvas.width !== width) canvas.width = width;
  if (canvas.height !== height) canvas.height = height;
  const ctx = canvas.getContext('2d');
  const x = Math.floor(left) - 48, y = Math.floor(top) - 48;
  const img = ctx.createImageData(width, height), d = img.data;
  for (let j = 0, i = 0; j < height; j++) {
    const wy = y + j;
    for (let k = 0; k < width; k++, i += 4) {
      const wx = x + k;
      const col = wx >= 0 && wx < WORLD_W && wy >= 0 && wy < WORLD_H ? mmColor(world[wx][wy], wx, wy) : null;
      const v = col ? parseInt(col.slice(1), 16) : MM_INK;
      d[i] = v >> 16; d[i+1] = (v >> 8) & 255; d[i+2] = v & 255; d[i+3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return mmBase = {canvas, ctx, x, y, width, height};
}
// ===== ГРАФИКА+: свет, лучи, свечение, виньетка, пылинки =====
let _bl1 = null, _bl2 = null, _fxVig = null, _fxKey = '';
function postFX() {
  const W = canvas.width, H = canvas.height;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (SETTINGS.bloom) {
    if (!_bl1) { _bl1 = document.createElement('canvas'); _bl2 = document.createElement('canvas'); }
    const w1 = Math.max(1, W >> 3), h1 = Math.max(1, H >> 3), w2 = Math.max(1, W >> 5), h2 = Math.max(1, H >> 5);
    if (_bl1.width !== w1 || _bl1.height !== h1) { _bl1.width = w1; _bl1.height = h1; _bl2.width = w2; _bl2.height = h2; }
    const c1 = _bl1.getContext('2d'), c2 = _bl2.getContext('2d');
    c1.globalCompositeOperation = 'copy'; c1.drawImage(canvas, 0, 0, w1, h1);
    c2.globalCompositeOperation = 'copy'; c2.drawImage(_bl1, 0, 0, w2, h2);
    ctx.imageSmoothingEnabled = true; ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = 0.04; ctx.drawImage(_bl2, 0, 0, W, H);
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  }
  const key = W + 'x' + H;
  if (!_fxVig || _fxKey !== key) {
    _fxKey = key;
    _fxVig = document.createElement('canvas'); _fxVig.width = W; _fxVig.height = H;
    const vg = _fxVig.getContext('2d');
    const v = vg.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.38, W / 2, H / 2, Math.max(W, H) * 0.8);
    v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(4,6,22,0.55)');
    vg.fillStyle = v; vg.fillRect(0, 0, W, H);
  }
  ctx.drawImage(_fxVig, 0, 0);
  ctx.restore();
}
function render() { render_orig(); try { postFX(); } catch (e) {} }
function renderMinimap() {
  const mc = document.getElementById('minimap');
  const mctx = mc.getContext('2d');
  const mw = mc.width, mh = mc.height;
  const ptx = (player.x + player.w / 2) / TILE, pty = (player.y + player.h / 2) / TILE;
  const srcW = mw / mmZoom, srcH = mh / mmZoom;
  mctx.imageSmoothingEnabled = true;
  mctx.fillStyle = '#33261c'; mctx.fillRect(0, 0, mw, mh);
  const left = ptx - srcW / 2, top = pty - srcH / 2;
  const cache = mmWindow(left, top, srcW, srcH);
  mctx.drawImage(cache.canvas, left - cache.x, top - cache.y, srcW, srcH, 0, 0, mw, mh);
  const toM = (wx, wy) => [(wx - (ptx - srcW / 2)) * (mw / srcW), (wy - (pty - srcH / 2)) * (mh / srcH)];
  // сундуки
  mctx.fillStyle = '#ffd75a';
  for (const ch of chests) {
    const [mx, my] = toM(ch.x, ch.y);
    if (mx < 2 || my < 2 || mx > mw - 2 || my > mh - 2) continue;
    mctx.fillRect(mx - 1.5, my - 1.5, 3, 3);
  }
  // торговец
  for (const n of npcs) {
    if (n.dead) continue;
    const [mx, my] = toM(n.x / TILE, n.y / TILE);
    mctx.fillStyle = '#6aff9a'; mctx.beginPath(); mctx.arc(mx, my, 3, 0, 7); mctx.fill();
    mctx.strokeStyle = '#0a2a14'; mctx.lineWidth = 1; mctx.stroke();
  }
  // животные
  mctx.fillStyle = '#8affc8';
  for (const a of animals) {
    const [mx, my] = toM(a.x / TILE, a.y / TILE);
    if (mx < 1 || my < 1 || mx > mw - 1 || my > mh - 1) continue;
    mctx.fillRect(mx - 1, my - 1, 2, 2);
  }
  // враги и боссы
  for (const e of enemies) {
    if (e.dead) continue;
    const [mx, my] = toM((e.x + e.w / 2) / TILE, (e.y + e.h / 2) / TILE);
    if (mx < 2 || my < 2 || mx > mw - 2 || my > mh - 2) continue;
    if (e.boss) {
      mctx.fillStyle = '#ff3a6a';
      mctx.beginPath(); mctx.arc(mx, my, 3.4, 0, 7); mctx.fill();
      mctx.strokeStyle = '#fff'; mctx.lineWidth = 1; mctx.stroke();
    } else {
      mctx.fillStyle = '#ff6a6a';
      mctx.fillRect(mx - 1, my - 1, 2, 2);
    }
  }
  // питомцы
  for (const p of pets) {
    const [mx, my] = toM(p.x / TILE, p.y / TILE);
    mctx.fillStyle = '#7adfff'; mctx.fillRect(mx - 1, my - 1, 2, 2);
  }
  // игрок — стрелка по направлению взгляда
  const [pmx, pmy] = toM(ptx, pty);
  const ang = player.facing >= 0 ? 0 : Math.PI;
  mctx.save();
  mctx.translate(pmx, pmy);
  mctx.rotate(ang);
  mctx.fillStyle = '#ffe14d'; mctx.strokeStyle = '#3a2a00'; mctx.lineWidth = 1.2;
  mctx.beginPath(); mctx.moveTo(6, 0); mctx.lineTo(-4, -4.2); mctx.lineTo(-2, 0); mctx.lineTo(-4, 4.2); mctx.closePath();
  mctx.fill(); mctx.stroke();
  mctx.restore();
  // мягкая виньетка + рамка
  const grd = mctx.createLinearGradient(0, 0, 0, mh);
  grd.addColorStop(0, 'rgba(255,255,255,0.06)'); grd.addColorStop(1, 'rgba(0,0,0,0.22)');
  mctx.fillStyle = grd; mctx.fillRect(0, 0, mw, mh);
  mctx.strokeStyle = 'rgba(150,172,240,0.25)'; mctx.lineWidth = 2;
  mctx.strokeRect(1, 1, mw - 2, mh - 2);
}

function loop(now) {
  const dt = Math.max(0, Math.min(0.05, (now - lastTime) / 1000));
  lastTime = now;
  const paused = invOpen || benchOpen || chestOpen || shopOpen || settingsOpen || creatorOpen;
  if (!network.catching&&(!paused || network.session)) { update(dt); }
  updateCamera(dt);
  mouse.lp = mouse.rp = false;
  render();
  requestAnimationFrame(loop);
}

// ===== ВЕРСТАК =====
let benchOpen = false, benchSel = null;
const benchGrid = new Array(9).fill(null);
function ico(id, size) { const c = document.createElement('canvas'); c.width = c.height = size; const x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(getItemIcon(id, size), 0, 0); return c; }
function openBench() {
  releaseControls(); benchOpen = true; document.getElementById('bench').style.display = 'flex'; renderBench(); SFX.pickup(); }
function closeBench() {
  for (let i = 0; i < 9; i++) if (benchGrid[i]) { addToInventory(benchGrid[i], 1); benchGrid[i] = null; }
  returnDragItem();
  benchOpen = false; benchSel = null; document.getElementById('bench').style.display = 'none'; updateHotbar();
}
function matchBench() {
  let r0 = 9, r1 = -1, c0 = 9, c1 = -1;
  for (let i = 0; i < 9; i++) if (benchGrid[i]) { const r = Math.floor(i / 3), c = i % 3; r0 = Math.min(r0, r); r1 = Math.max(r1, r); c0 = Math.min(c0, c); c1 = Math.max(c1, c); }
  if (r1 < 0) return null;
  const g = []; for (let r = r0; r <= r1; r++) { const row = []; for (let c = c0; c <= c1; c++) row.push(benchGrid[r * 3 + c]); g.push(row); }
  const eq = (a, b) => a.length === b.length && a.every((row, i) => row.length === b[i].length && row.every((v, j) => v === b[i][j]));
  for (const r of WR) if (eq(g, r.p2) || eq(g, r.p2.map(row => [...row].reverse()))) return r;
  return null;
}
function renderBench() {
  const grid = document.getElementById('bgrid'); grid.innerHTML = '';
  for (let i = 0; i < 9; i++) {
    const cell = document.createElement('div'); cell.className = 'bcell';
    if (benchGrid[i]) cell.appendChild(ico(benchGrid[i], 48));
    cell.onclick = () => {
      if (benchGrid[i]) { addToInventory(benchGrid[i], 1); benchGrid[i] = null; }
      else if (benchSel && countItem(benchSel) > 0) { removeFromInventory(benchSel, 1); benchGrid[i] = benchSel; }
      renderBench();
    };
    cell.oncontextmenu = e => { e.preventDefault(); if (benchGrid[i]) { addToInventory(benchGrid[i], 1); benchGrid[i] = null; renderBench(); } };
    grid.appendChild(cell);
  }
  const m = matchBench(), out = document.getElementById('bout'); out.innerHTML = ''; out.classList.toggle('ready', !!m);
  const statLine = (it) => {
    const parts = [];
    if (it.dmg) parts.push('Урон: ' + it.dmg);
    if (it.power) parts.push('Сила: ' + it.power);
    if (it.defense) parts.push('Защита: ' + it.defense);
    if (it.mana) parts.push('Мана: ' + it.mana);
    if (it.maxDura) parts.push('Прочность: ' + it.maxDura);
    return parts.join(' · ');
  };
  document.getElementById('bhint').innerHTML = m
    ? '✨ Готово: <b>' + ITEMS[m.out[0]].name + '</b><br><span style="color:#8cf">' + (statLine(ITEMS[m.out[0]]) || 'предмет') + '</span><br><span style="color:#aaa;font-size:11px">Нажми на результат, чтобы выковать</span>'
    : 'Выбери предмет справа и кликай по ячейкам. Или нажми рецепт в книге.';
  if (m) { out.appendChild(ico(m.out[0], 56)); out.onclick = () => {
      for (let i = 0; i < 9; i++) benchGrid[i] = null;
      addToInventory(m.out[0], m.out[1]); showMsg('⚒ Выковано: ' + ITEMS[m.out[0]].name); SFX.craft(); checkAchievements(); updateHotbar(); renderBench(); }; }
  else out.onclick = null;
  const inv = document.getElementById('binv'); inv.innerHTML = '';
  const seen = {}; for (const s of player.inv) if (s) seen[s.id] = (seen[s.id] || 0) + s.count;
  for (const id in seen) {
    const d = document.createElement('div'); d.className = 'bchip' + (benchSel === id ? ' sel' : ''); d.appendChild(ico(id, 32));
    const n = document.createElement('span'); n.textContent = seen[id]; d.appendChild(n); d.title = ITEMS[id].name;
    d.onclick = () => { benchSel = id; renderBench(); }; inv.appendChild(d);
  }
  const book = document.getElementById('bbook'); book.innerHTML = '';
  for (const r of WR) {
    const need = {}; for (const row of r.p2) for (const v of row) if (v) need[v] = (need[v] || 0) + 1;
    const ok = Object.keys(need).every(k => countItem(k) >= need[k]);
    const row = document.createElement('div'); row.className = 'brec' + (ok ? '' : ' dis');
    row.appendChild(ico(r.out[0], 32));
    const outIt = ITEMS[r.out[0]];
    const st = [outIt.dmg ? 'DMG ' + outIt.dmg : '', outIt.power ? 'PWR ' + outIt.power : '', outIt.maxDura ? 'DUR ' + outIt.maxDura : ''].filter(Boolean).join('  ');
    const nm = document.createElement('div'); nm.className = 'bn'; nm.innerHTML = '<b>' + outIt.name + '</b>' + (st ? ' <small style="color:#8cf">' + st + '</small>' : '') + '<br><small>' + Object.keys(need).map(k => need[k] + '× ' + ITEMS[k].name).join(', ') + '</small>'; row.appendChild(nm);
    row.onclick = () => {
      for (let i = 0; i < 9; i++) if (benchGrid[i]) { addToInventory(benchGrid[i], 1); benchGrid[i] = null; }
      if (!Object.keys(need).every(k => countItem(k) >= need[k])) { showMsg('Не хватает материалов'); renderBench(); return; }
      const h = r.p2.length, w = r.p2[0].length;
      for (let a = 0; a < h; a++) for (let c = 0; c < w; c++) { const v = r.p2[a][c]; if (v) { removeFromInventory(v, 1); benchGrid[a * 3 + c] = v; } }
      renderBench();
    };
    book.appendChild(row);
  }
}
document.getElementById('bclose').onclick = closeBench;
document.getElementById('chestclose').onclick = closeChest;
document.getElementById('bclear').onclick = () => { for (let i = 0; i < 9; i++) if (benchGrid[i]) { addToInventory(benchGrid[i], 1); benchGrid[i] = null; } renderBench(); };

// ===== ВСТУПИТЕЛЬНАЯ СЦЕНА =====
let creatorResolve = null;
function playIntro2() {
  cutsceneActive = true;
  return new Promise(resolve => {
    const cv = document.getElementById('cut'), c = cv.getContext('2d'), skipBtn = document.getElementById('cutskip');
    cv.style.display = 'block'; skipBtn.style.display = 'block';
    skipBtn.textContent = 'Пропустить ▸ (Esc)';
    let W = 0, H = 0, t = 0, last = performance.now(), finished = false;
    const fit = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; c.imageSmoothingEnabled = false; };
    fit(); addEventListener('resize', fit);
    const finish = () => {
      if (finished) return; finished = true; cutsceneActive = false;
      cv.style.display = 'none'; skipBtn.style.display = 'none';
      removeEventListener('keydown', onKey); removeEventListener('resize', fit);
      resolve();
    };
    const onKey = e => { if (['Escape', ' ', 'Enter', 'e', 'E', 'у', 'У'].includes(e.key)) { e.preventDefault(); e.stopPropagation(); finish(); } };
    addEventListener('keydown', onKey); skipBtn.onclick = finish;

    // ---------- утилиты ----------
    const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
    const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
    const ease = v => v * v * (3 - 2 * v);
    const lerp = (a, b, k) => a + (b - a) * k;
    const R = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x | 0, y | 0, Math.ceil(w), Math.ceil(h)); };
    const LAYER = (draw) => { c.save(); draw(); c.restore(); };

    // ---------- палитра/градиенты ----------
    const skyGrad = (stops) => { const g = c.createLinearGradient(0, 0, 0, H); stops.forEach(([k, col]) => g.addColorStop(k, col)); c.fillStyle = g; c.fillRect(0, 0, W, H); };

    // ---------- частицы ----------
    let embers = [], fireflies = [], rain = [], leaves = [];
    const mkEmbers = () => { embers = []; for (let i = 0; i < 140; i++) embers.push({ x: Math.random(), y: Math.random(), s: 1 + Math.random() * 2.6, v: 0.02 + Math.random() * 0.05, ph: Math.random() * 6.28 }); };
    const mkFireflies = () => { fireflies = []; for (let i = 0; i < 70; i++) fireflies.push({ x: Math.random(), y: 0.35 + Math.random() * 0.5, ph: Math.random() * 6.28, sp: 0.3 + Math.random() }); };
    const mkRain = () => { rain = []; for (let i = 0; i < 220; i++) rain.push({ x: Math.random(), y: Math.random(), l: 0.4 + Math.random() * 1.2, v: 0.6 + Math.random() * 0.8 }); };
    const mkLeaves = () => { leaves = []; for (let i = 0; i < 60; i++) leaves.push({ x: Math.random(), y: Math.random(), s: 2 + Math.random() * 4, v: 0.02 + Math.random() * 0.06, ph: Math.random() * 6.28 }); };
    mkEmbers(); mkFireflies(); mkRain(); mkLeaves();

    const drawEmbers = (time, k = 1) => {
      for (const e of embers) {
        const y = ((1 - ((e.y + time * e.v) % 1)) * H) * 1.05;
        const x = (e.x * W + Math.sin(time * 0.9 + e.ph) * 30);
        const a = k * (0.35 + 0.65 * Math.abs(Math.sin(time * 2 + e.ph)));
        const g = c.createRadialGradient(x, y, 0, x, y, e.s * 5);
        g.addColorStop(0, `rgba(255,210,120,${a})`); g.addColorStop(0.4, `rgba(255,130,40,${a * 0.75})`); g.addColorStop(1, 'rgba(255,80,20,0)');
        c.fillStyle = g; c.fillRect(x - e.s * 5, y - e.s * 5, e.s * 10, e.s * 10);
        R(x - e.s * 0.6, y - e.s * 0.6, e.s * 1.2, e.s * 1.2, `rgba(255,240,180,${a})`);
      }
    };
    const drawFireflies = (time, k = 1) => {
      for (const f of fireflies) {
        const x = (f.x * W + Math.sin(time * f.sp + f.ph) * 42);
        const y = (f.y * H + Math.cos(time * f.sp * 0.7 + f.ph) * 26);
        const a = k * (0.2 + 0.8 * Math.abs(Math.sin(time * 1.6 + f.ph)));
        const g = c.createRadialGradient(x, y, 0, x, y, 10);
        g.addColorStop(0, `rgba(220,255,150,${a})`); g.addColorStop(1, 'rgba(150,255,90,0)');
        c.fillStyle = g; c.fillRect(x - 10, y - 10, 20, 20);
      }
    };
    const drawRain = (time, k = 0.5) => {
      c.strokeStyle = `rgba(180,210,255,${0.22 * k})`; c.lineWidth = 1;
      for (const r of rain) {
        const x = ((r.x * W + time * 120 * r.v) % (W + 60)) - 30;
        const y = ((r.y * H + time * 520 * r.v) % (H + 40)) - 20;
        c.beginPath(); c.moveTo(x, y); c.lineTo(x - 6 * r.l, y + 18 * r.l); c.stroke();
      }
    };
    const drawLeaves = (time, k = 1) => {
      for (const l of leaves) {
        const x = ((l.x * W + Math.sin(time * 0.6 + l.ph) * 60 + time * 30 * l.v) % (W + 80)) - 40;
        const y = ((l.y * H + time * 90 * l.v) % (H + 40)) - 20;
        c.save(); c.translate(x, y); c.rotate(time + l.ph);
        c.fillStyle = `rgba(90,150,60,${0.65 * k})`; c.fillRect(-l.s / 2, -l.s / 4, l.s, l.s / 2);
        c.restore();
      }
    };

    // ---------- слои ----------
    const hillsLayer = (colors, baseY, amp, speed, time, seed, sharp = false) => {
      const g = c.createLinearGradient(0, baseY - amp * 1.2, 0, H);
      colors.forEach((col, i) => g.addColorStop(i / (colors.length - 1), col));
      c.fillStyle = g;
      c.beginPath(); c.moveTo(0, H);
      for (let x = 0; x <= W; x += 6) {
        const k = x + time * speed;
        const y = baseY + Math.sin(k * 0.0032 + seed) * amp + Math.sin(k * 0.0091 + seed * 2) * amp * 0.42 + (sharp ? Math.sin(k * 0.023 + seed) * amp * 0.16 : 0);
        c.lineTo(x, y);
      }
      c.lineTo(W, H); c.closePath(); c.fill();
    };

    const pineTree = (x, yBase, s, col, dark, snow = false) => {
      R(x - 1.5 * s, yBase - 6 * s, 3 * s, 6 * s, dark);
      const tiers = 3;
      for (let i = 0; i < tiers; i++) {
        const ty = yBase - 6 * s - i * 7 * s;
        const tw = (10 - i * 2.4) * s;
        c.fillStyle = col;
        c.beginPath(); c.moveTo(x, ty - 9 * s); c.lineTo(x - tw / 2, ty); c.lineTo(x + tw / 2, ty); c.closePath(); c.fill();
        if (snow) {
          c.fillStyle = 'rgba(240,248,255,0.9)';
          c.beginPath(); c.moveTo(x, ty - 9 * s); c.lineTo(x - tw * 0.22, ty - 5 * s); c.lineTo(x + tw * 0.22, ty - 5 * s); c.closePath(); c.fill();
        }
      }
    };
    const broadTree = (x, yBase, s, col, dark, light) => {
      R(x - 2 * s, yBase - 16 * s, 4 * s, 16 * s, dark);
      R(x - 3 * s, yBase - 16 * s, 1.4 * s, 16 * s, light);
      const blobs = [[0, -26, 13], [-10, -20, 10], [10, -20, 10], [-7, -32, 9], [7, -32, 9], [0, -38, 7]];
      c.fillStyle = col;
      for (const [bx, by, br] of blobs) { c.beginPath(); c.arc(x + bx * s, yBase + by * s, br * s, 0, 7); c.fill(); }
      c.fillStyle = light;
      for (const [bx, by, br] of blobs) { c.beginPath(); c.arc(x + bx * s - br * 0.25 * s, yBase + by * s - br * 0.3 * s, br * 0.52 * s, 0, 7); c.fill(); }
    };

    const houseHD = (x, w, h, roofCol, glow, a = 1) => {
      c.globalAlpha = a;
      const y0 = H * 0.72 - h;
      // стены
      const wg = c.createLinearGradient(x, y0, x + w, y0 + h);
      wg.addColorStop(0, '#b08858'); wg.addColorStop(0.5, '#8a6238'); wg.addColorStop(1, '#5a3a1e');
      R(x, y0, w, h, wg);
      // брёвна
      for (let i = 0; i < h / 7; i++) R(x, y0 + i * 7, w, 1.4, 'rgba(30,16,6,0.35)');
      // крыша
      c.fillStyle = roofCol;
      c.beginPath(); c.moveTo(x - w * 0.1, y0); c.lineTo(x + w / 2, y0 - h * 0.6); c.lineTo(x + w * 1.1, y0); c.closePath(); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.14)';
      c.beginPath(); c.moveTo(x - w * 0.1, y0); c.lineTo(x + w / 2, y0 - h * 0.6); c.lineTo(x + w * 0.2, y0); c.closePath(); c.fill();
      // дверь и окно со светом
      const dx = x + w * 0.44, dw = w * 0.18, dh = h * 0.5;
      R(dx, y0 + h - dh, dw, dh, '#2a1608');
      R(dx + 2, y0 + h - dh + 2, dw - 4, dh * 0.45, 'rgba(255,210,120,0.35)');
      const winW = w * 0.2, winH = h * 0.24;
      const wx = x + w * 0.12, wy = y0 + h * 0.24;
      R(wx, wy, winW, winH, '#1a0f06');
      if (glow) {
        const gg = c.createRadialGradient(wx + winW / 2, wy + winH / 2, 1, wx + winW / 2, wy + winH / 2, winW * 3.4);
        gg.addColorStop(0, 'rgba(255,220,130,0.9)'); gg.addColorStop(0.4, 'rgba(255,170,60,0.45)'); gg.addColorStop(1, 'rgba(255,120,20,0)');
        c.fillStyle = gg; c.fillRect(wx - winW * 3, wy - winW * 3, winW * 8, winH + winW * 6);
        R(wx + 1, wy + 1, winW - 2, winH - 2, '#ffcf6a');
        R(wx + winW / 2 - 0.6, wy, 1.2, winH, 'rgba(90,50,10,0.7)');
        R(wx, wy + winH / 2 - 0.6, winW, 1.2, 'rgba(90,50,10,0.7)');
      }
      c.globalAlpha = 1;
    };

    const heroSprite = (x, groundY, s, opts = {}) => {
      const walk = opts.walk || 0, f = opts.dir || 1;
      c.save(); c.translate(x, groundY); c.scale(f * s, s);
      const sw = Math.sin(walk) * 2.4;
      // тень
      c.fillStyle = 'rgba(0,0,0,0.35)'; c.beginPath(); c.ellipse(0, 0.5, 7, 2.2, 0, 0, 7); c.fill();
      // ноги
      R(-3 + sw * 0.5, -6, 2.8, 6, '#3b3b55'); R(0.6 - sw * 0.5, -6, 2.8, 6, '#33334c');
      R(-3.4 + sw * 0.5, -0.6, 3.4, 1, '#20160e'); R(0.4 - sw * 0.5, -0.6, 3.4, 1, '#20160e');
      // корпус
      R(-3.8, -14, 7.6, 8.4, '#3a6fb0');
      R(-3.8, -7.2, 7.6, 1.2, '#6b4423');
      R(-3.8, -14, 2, 8.4, '#5c8fd0');
      // рука с мечом
      R(3.2, -13, 2, 6, '#3a6fb0');
      if (opts.holding) {
        c.save(); c.translate(4.6, -9); c.rotate(opts.swordAng || 0.8);
        R(-0.7, -9, 1.4, 10, '#b8bcc4'); R(-1.8, 0.4, 3.6, 1.2, '#d4af37'); R(-0.7, 0, 1.4, 2.4, '#6b4423');
        c.restore();
      }
      // голова
      R(-3.4, -21, 6.8, 7, '#f2c9a0');
      R(-3.4, -17, 6.8, 1.4, '#e0b088');
      R(-3.8, -22.4, 7.6, 3, opts.hair || '#5a3a1e');
      R(-3.8, -22.4, 2.4, 5.4, opts.hair || '#5a3a1e');
      // глаз
      R(0.8, -18.6, 1.4, 1.4, '#241a12');
      if (opts.hood) { R(-4.4, -23.4, 8.8, 5, '#2a2038'); R(-4.4, -19.6, 8.8, 1.4, '#1c1428'); }
      c.restore();
    };

    const deer = (x, y, s, dir = 1) => {
      c.save(); c.translate(x, y); c.scale(dir * s, s);
      R(-3, -7, 12, 5, '#8a5a34');
      R(-3, -8.6, 9, 2, '#a06a3a');
      R(8, -11, 3.6, 6, '#96612f');
      R(10.4, -12.6, 2.6, 3, '#8a5a34');
      R(10.8, -14.6, 1.8, 2.4, '#7a4a26');
      // рога
      c.strokeStyle = '#e8d8b0'; c.lineWidth = 0.7;
      c.beginPath(); c.moveTo(10.2, -14.4); c.lineTo(9.2, -17.4); c.moveTo(10.2, -15.6); c.lineTo(11.6, -17.6); c.stroke();
      // ноги
      for (const lx of [-2.4, 0.6, 8.6, 10.6]) R(lx, -2.4, 1.3, 2.6, '#5a3a20');
      // уши/глаз
      R(9.4, -12.8, 1.4, 1, '#8a5a34');
      R(12, -11.8, 0.9, 0.9, '#1a1208');
      // светлый хвост
      R(-3.4, -8, 1.4, 2, '#e8d8c0');
      c.restore();
    };

    // ---------- кинематика ----------
    const letterbox = () => {
      const bh = H * 0.085;
      const g1 = c.createLinearGradient(0, 0, 0, bh); g1.addColorStop(0, '#000'); g1.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = g1; c.fillRect(0, 0, W, bh);
      const g2 = c.createLinearGradient(0, H - bh, 0, H); g2.addColorStop(0, 'rgba(0,0,0,0)'); g2.addColorStop(1, '#000');
      c.fillStyle = g2; c.fillRect(0, H - bh, W, bh);
    };
    const grain = (time) => {
      c.globalAlpha = 0.045;
      for (let i = 0; i < 60; i++) {
        const x = rnd(i + Math.floor(time * 24) * 3) * W, y = rnd(i * 3.3 + Math.floor(time * 24) * 7) * H;
        c.fillStyle = i % 3 ? '#000' : '#fff';
        c.fillRect(x, y, 2, 2);
      }
      c.globalAlpha = 1;
    };
    const vignette = (dark = 0.5) => {
      const g = c.createRadialGradient(W / 2, H / 2, H * 0.26, W / 2, H / 2, H * 0.92);
      g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${dark})`);
      c.fillStyle = g; c.fillRect(0, 0, W, H);
    };
    const caption = (who, text, t0, t1) => {
      if (t < t0 || t > t1) return;
      const a = clamp(Math.min(t - t0, t1 - t) * 2.4);
      const n = Math.floor(clamp((t - t0) / 1.6) * text.length);
      const bw = Math.min(W * 0.86, 980), bx = (W - bw) / 2, by = H - H * 0.085 - 112;
      c.globalAlpha = a;
      const g = c.createLinearGradient(bx, by, bx, by + 96);
      g.addColorStop(0, 'rgba(8,8,18,0.86)'); g.addColorStop(1, 'rgba(4,4,10,0.94)');
      c.fillStyle = g;
      c.beginPath();
      c.roundRect ? c.roundRect(bx, by, bw, 96, 14) : c.rect(bx, by, bw, 96);
      c.fill();
      c.strokeStyle = 'rgba(255,215,90,0.55)'; c.lineWidth = 1.5; c.stroke();
      // значок «героя»
      if (who) {
        c.fillStyle = '#ffd75a'; c.font = 'bold 15px "Trebuchet MS", sans-serif'; c.textAlign = 'left';
        c.fillText(who, bx + 20, by + 30);
      }
      c.fillStyle = '#f2f5ff'; c.font = '18px "Trebuchet MS", sans-serif';
      const words = text.slice(0, n).split(' ');
      let line = '', ly = by + (who ? 58 : 46);
      const maxw = bw - 40;
      for (const w of words) {
        const test = line + w + ' ';
        if (c.measureText(test).width > maxw) { c.fillText(line, bx + 20, ly); line = w + ' '; ly += 24; }
        else line = test;
      }
      c.fillText(line, bx + 20, ly);
      c.globalAlpha = 1;
    };

    // ---------- сцены ----------
    const SCENES = [
      { dur: 9.5 }, // деревня в огне
      { dur: 9.0 }, // зимний лес, побег
      { dur: 9.5 }, // рассвет, титул
    ];
    const total = SCENES.reduce((s, x) => s + x.dur, 0);

    function sceneVillage(tt, local) {
      const dusk = clamp(local / 9.5);
      skyGrad([[0, `rgb(${lerp(16, 6, dusk) | 0},${lerp(12, 6, dusk) | 0},${lerp(38, 14, dusk) | 0})`],
               [0.5, `rgb(${lerp(120, 60, dusk) | 0},${lerp(50, 18, dusk) | 0},${lerp(80, 24, dusk) | 0})`],
               [1, `rgb(${lerp(230, 90, dusk) | 0},${lerp(110, 34, dusk) | 0},${lerp(60, 20, dusk) | 0})`]]);
      // луна
      c.fillStyle = 'rgba(240,238,220,0.95)'; c.beginPath(); c.arc(W * 0.78, H * 0.16, 26, 0, 7); c.fill();
      c.fillStyle = 'rgba(240,238,220,0.12)'; c.beginPath(); c.arc(W * 0.78, H * 0.16, 54, 0, 7); c.fill();
      // дымка
      const fog = c.createLinearGradient(0, H * 0.35, 0, H * 0.75);
      fog.addColorStop(0, 'rgba(180,120,90,0)'); fog.addColorStop(0.6, 'rgba(190,110,80,0.16)'); fog.addColorStop(1, 'rgba(120,60,50,0.05)');
      c.fillStyle = fog; c.fillRect(0, H * 0.35, W, H * 0.4);
      // холмы
      hillsLayer(['#2e2040', '#241832'], H * 0.60, 26, 12, tt, 1.4);
      hillsLayer(['#22182a', '#120c18'], H * 0.68, 18, 26, tt, 4.2);
      // земля
      const gy = H * 0.72;
      const gg = c.createLinearGradient(0, gy, 0, H); gg.addColorStop(0, '#3a2a1c'); gg.addColorStop(1, '#160e08');
      c.fillStyle = gg; c.fillRect(0, gy, W, H - gy);
      // трава
      for (let i = 0; i < W; i += 7) {
        const hgt = 4 + rnd(i) * 8;
        R(i, gy - hgt * 0.5, 1.4, hgt, `rgba(${60 + rnd(i + 1) * 60 | 0},${90 + rnd(i + 2) * 70 | 0},40,0.75)`);
      }
      // дома
      const camX = tt * 10;
      houseHD(W * 0.06 - camX % (W * 2), W * 0.17, H * 0.14, '#7a2a22', true);
      houseHD(W * 0.3 - camX % (W * 2), W * 0.2, H * 0.17, '#5a2a20', true);
      // горящий дом
      const hx = W * 0.62 - camX % (W * 2), hw = W * 0.22, hh = H * 0.18;
      houseHD(hx, hw, hh, '#4a1e16', false, 0.95);
      // огонь на крыше
      const y0 = gy - hh;
      for (let i = 0; i < 26; i++) {
        const fx = hx + hw * 0.1 + rnd(i) * hw * 0.9;
        const fh = (10 + rnd(i + 5) * 34) * (0.8 + 0.4 * Math.sin(tt * 7 + i));
        const grd = c.createLinearGradient(fx, y0 - fh, fx, y0 + 6);
        grd.addColorStop(0, 'rgba(255,230,140,0.85)'); grd.addColorStop(0.5, 'rgba(255,140,40,0.8)'); grd.addColorStop(1, 'rgba(180,40,10,0)');
        c.fillStyle = grd;
        c.beginPath(); c.moveTo(fx - 5, y0 + 4); c.quadraticCurveTo(fx - 2, y0 - fh, fx + rnd(i) * 2, y0 - fh - 8); c.quadraticCurveTo(fx + 4, y0 - fh * 0.5, fx + 5, y0 + 4); c.fill();
      }
      // свет от огня
      const fg = c.createRadialGradient(hx + hw / 2, y0, 10, hx + hw / 2, y0, W * 0.42);
      fg.addColorStop(0, 'rgba(255,150,60,0.30)'); fg.addColorStop(0.5, 'rgba(220,80,30,0.12)'); fg.addColorStop(1, 'rgba(120,30,10,0)');
      c.fillStyle = fg; c.fillRect(0, 0, W, H);
      // герой
      const heroX = W * 0.44, heroY = gy + 2;
      heroSprite(heroX, heroY, Math.max(1.2, H / 380), { walk: tt * 5, holding: true, swordAng: 1.1, hair: '#5a3a1e' });
      // дым и искры
      drawEmbers(tt, 0.9);
      // вспышки молний далеко
      if ((tt % 6) > 5.6) { c.fillStyle = `rgba(255,255,255,${0.12 * Math.sin((tt % 6 - 5.6) / 0.4 * Math.PI)})`; c.fillRect(0, 0, W, H); }
    }

    function sceneWinter(tt, local) {
      skyGrad([[0, '#0a1430'], [0.45, '#1a2a52'], [0.75, '#3a4a78'], [1, '#6a7898']]);
      // месяц и звёзды
      for (let i = 0; i < 110; i++) {
        const x = rnd(i) * W, y = rnd(i + 90) * H * 0.5;
        const a = 0.25 + 0.55 * Math.abs(Math.sin(tt * 1.6 + i));
        R(x, y, 1.6, 1.6, `rgba(255,255,255,${a})`);
      }
      c.fillStyle = 'rgba(230,240,255,0.92)'; c.beginPath(); c.arc(W * 0.2, H * 0.16, 22, 0, 7); c.fill();
      c.fillStyle = 'rgba(230,240,255,0.1)'; c.beginPath(); c.arc(W * 0.2, H * 0.16, 46, 0, 7); c.fill();
      // дальние горы
      hillsLayer(['#26304e', '#1a2238'], H * 0.5, 40, 4, tt, 2.1, true);
      hillsLayer(['#33405e', '#202a44'], H * 0.58, 28, 8, tt, 5.4, true);
      // снежная земля
      const gy = H * 0.74;
      const sg = c.createLinearGradient(0, gy, 0, H); sg.addColorStop(0, '#dce8f8'); sg.addColorStop(0.35, '#b8cce8'); sg.addColorStop(1, '#6a80a8');
      c.fillStyle = sg;
      c.beginPath(); c.moveTo(0, H);
      for (let x = 0; x <= W; x += 8) c.lineTo(x, gy + Math.sin(x * 0.004 + tt * 0.12) * 8);
      c.lineTo(W, H); c.fill();
      // деревья с снегом
      const treeXs = [0.08, 0.2, 0.34, 0.52, 0.68, 0.84, 0.94];
      treeXs.forEach((tx, i) => {
        const scale = 1.4 + rnd(i) * 0.9;
        pineTree(W * tx + Math.sin(tt * 0.3 + i) * 2, gy + 4 - i % 2 * 6, scale * (H / 400), '#1c3a30', '#3a2410', true);
      });
      // тропа с отпечатками
      c.fillStyle = 'rgba(120,140,180,0.25)';
      c.beginPath(); c.moveTo(0, gy + 26); c.quadraticCurveTo(W * 0.5, gy + 10, W, gy + 30); c.lineTo(W, gy + 40); c.quadraticCurveTo(W * 0.5, gy + 22, 0, gy + 36); c.closePath(); c.fill();
      for (let i = 0; i < 16; i++) {
        const fx = W * (0.05 + i * 0.06), fy = gy + 26 + Math.sin(i * 1.4) * 6;
        R(fx, fy, 5, 2.6, 'rgba(90,110,150,0.35)');
      }
      // олень
      deer(W * 0.74, gy + 8, Math.max(1.1, H / 420), -1);
      // герой идёт
      heroSprite(W * 0.3 + Math.sin(tt * 0.4) * 6, gy + 10, Math.max(1.2, H / 380), { walk: tt * 4.4, holding: true, swordAng: 1.5, hood: true });
      drawLeaves(tt, 0.5);
      // снег
      for (let i = 0; i < 160; i++) {
        const x = ((rnd(i) * W + tt * (20 + rnd(i + 4) * 40)) % (W + 40)) - 20;
        const y = ((rnd(i + 80) * H + tt * (26 + rnd(i + 9) * 50)) % (H + 20)) - 10;
        R(x, y, 1.8 + rnd(i + 11) * 1.8, 1.8 + rnd(i + 12) * 1.8, `rgba(255,255,255,${0.35 + rnd(i + 13) * 0.55})`);
      }
      drawFireflies(tt, 0.25);
    }

    function sceneDawn(tt, local) {
      // рассвет
      skyGrad([[0, '#1a2a5a'], [0.35, '#7a4a7a'], [0.62, '#e08a5a'], [0.82, '#ffc06a'], [1, '#ffe0a0']]);
      // солнце
      // облака
      for (let i = 0; i < 7; i++) {
        const cx2 = ((i * 260 + tt * (8 + i * 2)) % (W + 300)) - 150, cy2 = H * (0.18 + rnd(i) * 0.2);
        const cw = 120 + rnd(i + 3) * 160, ch = 12 + rnd(i + 5) * 10;
        c.fillStyle = `rgba(255,235,210,${0.20 + rnd(i + 8) * 0.16})`;
        c.beginPath(); c.ellipse(cx2, cy2, cw * 0.5, ch, 0, 0, 7); c.fill();
        c.beginPath(); c.ellipse(cx2 - cw * 0.2, cy2 + ch * 0.2, cw * 0.3, ch * 0.7, 0, 0, 7); c.fill();
        c.beginPath(); c.ellipse(cx2 + cw * 0.22, cy2 - ch * 0.15, cw * 0.26, ch * 0.62, 0, 0, 7); c.fill();
      }
      // горы
      hillsLayer(['#7a5a7a', '#5a4060'], H * 0.52, 52, 5, tt, 1.8, true);
      hillsLayer(['#4a3a58', '#332a44'], H * 0.6, 34, 9, tt, 3.9, true);
      // земля
      const gy = H * 0.76;
      const gg = c.createLinearGradient(0, gy, 0, H); gg.addColorStop(0, '#4a6a3a'); gg.addColorStop(0.4, '#3a5228'); gg.addColorStop(1, '#1e2a16');
      c.fillStyle = gg;
      c.beginPath(); c.moveTo(0, H); c.lineTo(0, gy + 6);
      for (let x = 0; x <= W; x += 8) c.lineTo(x, gy + Math.sin(x * 0.0035 + tt * 0.1) * 6);
      c.lineTo(W, H); c.fill();
      // деревья с рассветным светом
      [[0.06, 1.6], [0.16, 2.0], [0.3, 1.4], [0.78, 1.9], [0.9, 1.5], [0.97, 1.2]].forEach(([tx, s], i) => {
        broadTree(W * tx, gy + 8, s * (H / 400), '#3a5a2a', '#2a1a0c', '#6a8a3a');
      });
      // птицы
      for (let i = 0; i < 8; i++) {
        const bx = ((i * 190 + tt * 60) % (W + 200)) - 100;
        const by = H * 0.2 + Math.sin(tt * 1.2 + i) * 18 + i * 12;
        const wing = Math.sin(tt * 8 + i) * 5;
        c.strokeStyle = 'rgba(30,20,30,0.65)'; c.lineWidth = 1.6;
        c.beginPath(); c.moveTo(bx - 7, by + wing); c.quadraticCurveTo(bx - 3, by - 3, bx, by); c.quadraticCurveTo(bx + 3, by - 3, bx + 7, by + wing); c.stroke();
      }
      // герой на холме, силуэт со спины
      const hx = W * 0.5, hy = gy + 2;
      c.save();
      c.translate(hx, hy); c.scale(Math.max(1.6, H / 320), Math.max(1.6, H / 320));
      c.fillStyle = 'rgba(20,12,24,0.92)';
      c.fillRect(-3.4, -6, 2.6, 6); c.fillRect(0.8, -6, 2.6, 6);
      c.fillRect(-3.8, -14, 7.6, 8.4);
      c.fillRect(2.6, -13, 2, 6);
      c.fillRect(-3.4, -21, 6.8, 7);
      // плащ развевается
      c.fillStyle = 'rgba(20,12,24,0.85)';
      c.beginPath();
      c.moveTo(-3.8, -14);
      c.quadraticCurveTo(-9 - Math.sin(tt * 2) * 3, -8, -7 - Math.sin(tt * 2) * 4, 0);
      c.lineTo(-3.2, 0); c.closePath(); c.fill();
      // меч на спине
      c.strokeStyle = '#b8bcc4'; c.lineWidth = 0.9;
      c.beginPath(); c.moveTo(2.6, -18); c.lineTo(-2, -8); c.stroke();
      c.restore();
      drawLeaves(tt, 0.8);
      drawFireflies(tt, 0.5);
      // титул
      const titleIn = clamp((local - 2.2) / 1.6);
      if (titleIn > 0) {
        c.save(); c.globalAlpha = titleIn;
        c.textAlign = 'center';
        c.fillStyle = '#fff8e0';
        c.shadowColor = 'rgba(255,190,80,0.9)'; c.shadowBlur = 40;
        c.font = `bold ${Math.floor(H / 9)}px "Trebuchet MS", sans-serif`;
        c.fillText('ORBIZ', W / 2, H * 0.30);
        c.shadowBlur = 0;
        c.fillStyle = 'rgba(255,225,140,0.95)';
        c.font = `${Math.floor(H / 26)}px "Trebuchet MS", sans-serif`;
        c.letterSpacing = '10px';
        c.fillText('И З Г Н А Н Н И К', W / 2, H * 0.30 + H * 0.09);
        // линия
        c.strokeStyle = 'rgba(255,215,90,0.6)'; c.lineWidth = 1.5;
        c.beginPath(); c.moveTo(W * 0.36, H * 0.30 + H * 0.045); c.lineTo(W * 0.64, H * 0.30 + H * 0.045); c.stroke();
        c.restore();
      }
    }

    // ---------- цикл ----------
    const tick = (now) => {
      if (finished) return;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      t += dt;
      let acc = 0, idx = 0, local = 0;
      for (let i = 0; i < SCENES.length; i++) { if (t < acc + SCENES[i].dur) { idx = i; local = t - acc; break; } acc += SCENES[i].dur; idx = i + 1; }
      if (t >= total) { drawEnd(); requestAnimationFrame(tick); return; }

      c.save();
      if (idx === 0) sceneVillage(t, local);
      else if (idx === 1) sceneWinter(t, local);
      else sceneDawn(t, local);
      c.restore();
      // переходы (затемнение)
      const fadeIn = clamp(local / 0.9), fadeOut = clamp((SCENES[idx].dur - local) / 0.9);
      const fade = Math.min(fadeIn, fadeOut, 1);
      if (fade < 1) { c.fillStyle = `rgba(0,0,0,${1 - fade})`; c.fillRect(0, 0, W, H); }

      letterbox();
      grain(t);
      vignette(0.55);

      // субтитры
      if (idx === 0) {
        caption('ГЛАВА I · ПОЖАР', 'Деревня горела три ночи. Никто не знал, откуда пришёл огонь.', 1.2, 5.0);
        caption('', 'Тебя обвинили первым. Изгнание — единственное, что тебе оставили.', 5.2, 9.2);
      } else if (idx === 1) {
        caption('ГЛАВА II · ДОРОГА', 'Ты ушёл на север, где ветер стирает имена и следы.', 1.0, 4.6);
        caption('', 'Здесь начинается твоя история. И никто не расскажет её за тебя.', 4.8, 8.8);
      } else {
        caption('ГЛАВА III · РАССВЕТ', 'Каждый рассвет — это второй шанс. Построй свой мир.', 1.0, 4.4);
        caption('', 'И помни: даже изгнанник может стать легендой.', 4.6, 8.6);
      }
      requestAnimationFrame(tick);
    };
    const drawEnd = () => {
      c.fillStyle = '#000';
      c.fillRect(0, 0, W, H);
      c.fillStyle = '#ffd75a'; c.textAlign = 'center';
      c.font = `bold ${Math.floor(H / 14)}px "Trebuchet MS", sans-serif`;
      c.fillText('ORBIZ', W / 2, H * 0.46);
      c.fillStyle = 'rgba(255,255,255,0.85)';
      c.font = `${Math.floor(H / 30)}px "Trebuchet MS", sans-serif`;
      c.fillText('И З Г Н А Н Н И К', W / 2, H * 0.53);
      c.fillStyle = 'rgba(180,200,255,0.7)';
      c.font = `${Math.floor(H / 48)}px "Trebuchet MS", sans-serif`;
      c.fillText('нажми любую клавишу…', W / 2, H * 0.68);
    };
    requestAnimationFrame(tick);
  });
}

function playIntro() {
  cutsceneActive = true;
  return new Promise(resolve => {
    const cv = document.getElementById('cut'), c = cv.getContext('2d'), skipBtn = document.getElementById('cutskip');
    cv.style.display = 'block'; skipBtn.style.display = 'block';
    let W = 0, H = 0, u = 1, t = 0, last = performance.now(), finished = false, GY = 0;
    const fit = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; u = H / 360; GY = H * 0.74; c.imageSmoothingEnabled = false; };
    fit(); addEventListener('resize', fit);
    const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ease = v => v * v * (3 - 2 * v), rnd = (i) => hsh(i, 7, 3);
    const finish = () => { if (finished) return; finished = true; cutsceneActive = false; cv.style.display = 'none'; skipBtn.style.display = 'none'; removeEventListener('keydown', onKey); removeEventListener('resize', fit); resolve(); };
    const onKey = e => { if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter' || e.key === 'KeyE') { e.preventDefault(); e.stopPropagation(); finish(); } };
    addEventListener('keydown', onKey); skipBtn.onclick = finish;
    const R = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.ceil(w), Math.ceil(h)); };
    const grad = (c1, c2) => { const g = c.createLinearGradient(0, 0, 0, GY); g.addColorStop(0, c1); g.addColorStop(1, c2); c.fillStyle = g; c.fillRect(0, 0, W, H); };
    const mix = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
    const rgb = a => `rgb(${a[0]},${a[1]},${a[2]})`;
    const stars = a => { c.fillStyle = '#fff'; for (let i = 0; i < 90; i++) { c.globalAlpha = a * (0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i))); c.fillRect((i * 137.5) % W, (i * 71.3) % (GY * 0.7), 2, 2); } c.globalAlpha = 1; };
    const hills = (col, base, amp, cam, par, seed) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 8) c.lineTo(x, base + Math.sin((x + cam * par) * 0.008 + seed) * amp + Math.sin((x + cam * par) * 0.021 + seed * 2) * amp * 0.4); c.lineTo(W, H); c.fill(); };
    const ground = (col, top, cam) => { R(0, GY, W, H - GY, col); R(0, GY, W, 5 * u, top); for (let i = 0; i < W / 14; i++) R(i * 14 - (cam % 14), GY - 2 * u, 2, 3 * u, top); };
    const tree = (x, s, a = 1) => { c.globalAlpha = a; R(x - 3 * s * u, GY - 34 * s * u, 6 * s * u, 34 * s * u, '#4a2e17'); c.fillStyle = '#1f5a2a'; c.beginPath(); c.arc(x, GY - 42 * s * u, 18 * s * u, 0, 7); c.arc(x - 12 * s * u, GY - 32 * s * u, 13 * s * u, 0, 7); c.arc(x + 12 * s * u, GY - 32 * s * u, 13 * s * u, 0, 7); c.fill(); c.globalAlpha = 1; };
    const house = (x, w, h, roof, a) => { c.globalAlpha = a; R(x, GY - h * u, w * u, h * u, '#8a6238'); R(x, GY - h * u, w * u, 4 * u, '#6b4423');
      for (let i = 0; i < w / 8; i++) R(x + i * 8 * u, GY - h * u, 1, h * u, 'rgba(0,0,0,0.25)');
      c.fillStyle = roof; c.beginPath(); c.moveTo(x - 6 * u, GY - h * u); c.lineTo(x + w * u / 2, GY - (h + 26) * u); c.lineTo(x + w * u + 6 * u, GY - h * u); c.fill();
      const fl = 0.8 + Math.sin(t * 9 + x) * 0.15; R(x + w * u * 0.15, GY - h * u * 0.7, 12 * u, 12 * u, `rgba(255,${190 + fl * 40},80,${fl})`); R(x + w * u * 0.62, GY - h * u * 0.7, 12 * u, 12 * u, `rgba(255,${190 + fl * 40},80,${fl})`);
      R(x + w * u * 0.4, GY - 20 * u, 10 * u, 20 * u, '#3b2412'); c.globalAlpha = 1; };
    const torchF = (x, a) => { c.globalAlpha = a; R(x - 1.5 * u, GY - 22 * u, 3 * u, 22 * u, '#5a3a1a'); const f = Math.sin(t * 14 + x) * 1.5; R(x - 3 * u, GY - 29 * u + f, 6 * u, 7 * u, '#ffb300'); R(x - 1.5 * u, GY - 27 * u + f, 3 * u, 4 * u, '#fff1a0'); glowAt(x, GY - 26 * u, 60 * u, '#ff9a20', '66'); c.globalAlpha = 1; };
    // человечек
    const person = (x, y, s, o) => { c.save(); c.translate(x, y); c.scale((o.dir || 1), 1); const w = o.walk ? Math.sin(o.walk) * 2.2 : 0;
      const q = (a, b, w_, h, col) => R(a * s, b * s, w_ * s, h * s, col);
      q(-3 + w * 0.5, -5, 2.6, 5, o.pants || '#3b3b55'); q(0.4 - w * 0.5, -5, 2.6, 5, o.pants || '#3b3b55'); q(-3.2 + w * 0.5, -0.8, 3, 0.8, '#222'); q(0.2 - w * 0.5, -0.8, 3, 0.8, '#222');
      q(-3.6, -12, 7.2, 7.4, o.shirt || '#3a6fb0'); q(-3.6, -6.2, 7.2, 1, o.belt || '#6b4423');
      if (o.armor) { q(-4.6, -12.6, 2.6, 2.6, o.armor); q(2, -12.6, 2.6, 2.6, o.armor); q(-2.4, -11.4, 4.8, 3, o.armor); }
      if (o.cape) { q(-5, -11.5, 2, 9 + Math.sin(t * 5) , o.cape); }
      q(-3.2, -18.8, 6.4, 6.8, o.skin || '#f2c9a0'); q(-3.6, -19.4, 7.2, 2.8, o.hair || '#5a3a1e'); q(-3.6, -19.4, 2, 5, o.hair || '#5a3a1e');
      q(1, -16, 1.2, 1.2, '#222'); if (o.beard) { q(-2.6, -14.4, 5.2, 3.4, '#eee'); q(-3.4, -19.4, 7, 3, '#ddd'); } if (o.hat) q(-4.4, -20.8, 8.8, 2.2, o.hat);
      c.save(); c.translate(0.5 * s, -11 * s); c.rotate(o.arm || 0.2); q(-1, 0, 2.4, 6, o.shirt || '#3a6fb0'); q(-1, 5.4, 2.4, 1.6, o.skin || '#f2c9a0');
      if (o.hold) { c.translate(0, 6.4 * s); c.rotate(o.holdRot || 0); o.hold(s); } c.restore(); c.restore(); };
    const icon = (id, sz, ox, oy, rot, flip) => { c.save(); c.translate(ox, oy); if (flip) c.scale(-1, 1); c.rotate(rot); if (ITEMS[id].glow) { c.shadowColor = ITEMS[id].glow; c.shadowBlur = 16; } c.drawImage(getItemIcon(id, 48), -sz * 0.12, -sz * 0.82, sz, sz); c.restore(); };
    const caption = (who, text, t0, t1) => { if (t < t0 || t > t1) return; const a = clamp(Math.min(t - t0, t1 - t) * 3); const n = Math.floor(clamp((t - t0) / 1.4) * text.length);
      c.globalAlpha = a; const bw = Math.min(W * 0.84, 900), bx = (W - bw) / 2, by = H - 120; R(bx, by, bw, 92, 'rgba(8,6,18,0.82)'); c.strokeStyle = '#ffcc00'; c.lineWidth = 2; c.strokeRect(bx + 1, by + 1, bw - 2, 90);
      c.fillStyle = '#ffcc00'; c.font = 'bold 16px Courier New'; c.textAlign = 'left'; if (who) c.fillText(who, bx + 18, by + 28);
      c.fillStyle = '#fff'; c.font = '19px Courier New'; const words = text.slice(0, n).split(' '); let line = '', ly = by + (who ? 56 : 44); const maxw = bw - 36;
      for (const w of words) { const test = line + w + ' '; if (c.measureText(test).width > maxw) { c.fillText(line, bx + 18, ly); line = w + ' '; ly += 24; } else line = test; } c.fillText(line, bx + 18, ly); c.globalAlpha = 1; };
    const vig = (a) => { const g = c.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.9); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${a})`); c.fillStyle = g; c.fillRect(0, 0, W, H); };
    const spark = (x, y, n, col, k) => { for (let i = 0; i < n; i++) { const a = rnd(i + 1) * 6.28, d = ((t * 40 + i * 13) % 90) * u * k; c.fillStyle = col; c.globalAlpha = 0.8 * (1 - (d / (90 * u * k))); c.fillRect(x + Math.cos(a) * d * 0.6 + rnd(i) * 40 * u, y - d + Math.sin(t * 3 + i) * 4, 3, 3); } c.globalAlpha = 1; };
    const HERO = { shirt: '#3a6fb0', pants: '#3b3b55', hair: '#6b3d1a' };
    const swordHold = id => s => icon(id, 14 * s, 0, 0, 2.2, false);

    // ----- сцены -----
    function sceneVillage(cam, vis, tt) {
      const dusk = clamp(tt / 24);
      const top = mix([70, 40, 110], [8, 8, 34], dusk), bot = mix([255, 150, 90], [40, 30, 80], dusk);
      const g = c.createLinearGradient(0, 0, 0, GY); g.addColorStop(0, rgb(top)); g.addColorStop(1, rgb(bot)); c.fillStyle = g; c.fillRect(0, 0, W, H);
      stars(dusk); c.fillStyle = '#f4efd0'; c.beginPath(); c.arc(W * 0.8, H * 0.18, 26 * u, 0, 7); c.fill(); R(W * 0.8 - 6 * u, H * 0.18 - 26 * u, 14 * u, 52 * u, 'rgba(0,0,0,0)');
      hills('#2a2450', GY - 70 * u, 26 * u, cam, 0.2, 1); hills('#1d2e3a', GY - 30 * u, 18 * u, cam, 0.5, 4);
      ground('#2d3b22', '#4e7a35', cam);
      const ox = -cam;
      for (let i = 0; i < 6; i++) tree(ox + W * (0.04 + i * 0.19) + (i % 2) * 30, 1 + (i % 3) * 0.2, 1);
      house(ox + W * 0.06, 90, 56, '#a8442f', vis); house(ox + W * 0.2, 110, 66, '#7d3a6b', vis); house(ox + W * 0.66, 100, 60, '#a8442f', vis);
      torchF(ox + W * 0.33, vis); torchF(ox + W * 0.58, vis);
      // ворота
      const gx = ox + W * 0.9, close = ease(clamp((tt - 12) / 1.2)); c.globalAlpha = vis;
      R(gx - 30 * u, GY - 70 * u, 10 * u, 70 * u, '#5a3a1a'); R(gx + 30 * u, GY - 70 * u, 10 * u, 70 * u, '#5a3a1a'); R(gx - 30 * u, GY - 76 * u, 70 * u, 9 * u, '#6b4423');
      R(gx - 20 * u, GY - 62 * u, 50 * u * close, 62 * u, '#7a5028'); for (let i = 0; i < 5 * close; i++) R(gx - 20 * u + i * 10 * u, GY - 62 * u, 2, 62 * u, 'rgba(0,0,0,0.4)'); c.globalAlpha = 1;
      return ox;
    }
    function draw() {
      c.clearRect(0, 0, W, H);
      if (t < 22.5) {
        const tt = t, heroT = clamp((tt - 9) / 3.5), walk = tt > 9 ? tt * 8 : 0;
        const heroX = tt < 9 ? W * 0.5 : W * 0.5 + (tt < 12.5 ? ease(heroT) * W * 0.2 : W * 0.2 + (Math.min(tt, 16.5) - 12.5) * 70 * u);
        const cam = tt < 12.5 ? 0 : Math.max(0, heroX - W * 0.5 + 0) ; // камера идёт за героем
        const vis = tt < 16.5 ? 1 : 1 - clamp((tt - 16.5) / 4.2);
        const cam2 = tt < 12.5 ? 0 : (heroX - W * 0.5 - W * 0.2) + 0;
        const ox = sceneVillage(tt < 12.5 ? 0 : cam2 + 0, vis, tt);
        const sx = x => ox + x;
        const stop = tt > 16.5, hx = tt < 12.5 ? heroX : W * 0.5 + W * 0.2 - 0 + 0;
        const hscreen = tt < 12.5 ? heroX : W * 0.7;
        const elder = { shirt: '#6a3a8a', beard: true, hat: '#4a2a6a', hair: '#ddd', dir: 1, hold: s => { R(-1 * s, -8 * s, 1.4 * s, 16 * s, '#6b4423'); R(-2.2 * s, -9 * s, 4 * s, 2 * s, '#4dd0e1'); } };
        const crowd = [[0.3, '#a04a30'], [0.26, '#4a8a4a'], [0.62, '#a08030'], [0.66, '#3a8aa0'], [0.7, '#8a4a8a'], [0.74, '#6a6a6a']];
        c.globalAlpha = vis;
        const shake = tt > 3.4 && tt < 9 ? 1 : 0;
        for (const [px, col] of crowd) person(sx(W * px) + Math.sin(t * 3 + px * 9) * shake, GY + 4, 2.4 * u, { shirt: col, pants: '#333', dir: px < 0.5 ? 1 : -1, hair: '#' + ['3a2a1a', '8a6a3a', '222'][Math.floor(px * 10) % 3], arm: tt > 3.4 && tt < 9 && px > 0.5 ? -2.4 + Math.sin(t * 5 + px) * 0.4 : 0.2 });
        person(sx(W * 0.4), GY + 4, 2.7 * u, Object.assign({}, elder, { arm: tt > 2 && tt < 9 ? -1.9 : 0.2 }));
        c.globalAlpha = 1;
        const hx2 = tt < 12.5 ? heroX : hscreen + 0;
        const faceBack = tt > 16.8;
        person(hx2, GY + 4, 2.5 * u, Object.assign({}, HERO, { dir: faceBack ? -1 : 1, walk: (faceBack || tt > 16.5) ? 0 : walk, arm: 0.25, cape: null }));
        if (vis < 0.95 && vis > 0) spark(sx(W * 0.2) , GY - 40 * u, 28, '#c8a8ff', 1.4), spark(sx(W * 0.06) + 40 * u, GY - 30 * u, 18, '#ffd9a0', 1.2), spark(sx(W * 0.66) + 40 * u, GY - 30 * u, 18, '#a8d8ff', 1.2);
        caption('Старейшина', 'Ты принёс несчастье в наш Эльдрин, Кай! Посевы гибнут с тех пор, как ты пришёл в этот мир.', 0.8, 5.2);
        caption('Жители', '«Прочь отсюда! Нам не нужен проклятый чужак!»', 5.4, 8.6);
        caption('Старейшина', 'Довольно. Уходи за ворота. И не возвращайся.', 8.8, 12.2);
        caption('', 'Кай шёл не оборачиваясь, пока ворота не захлопнулись за его спиной…', 12.6, 16.2);
        caption('', 'Он оглянулся — и деревня растаяла в сумерках, будто её никогда и не было…', 16.8, 22);
        vig(0.55);
      } else {
        const tt = t - 22.5, seg = Math.floor(tt / 5.2), lt = tt - seg * 5.2;
        const heroDay = [
          { sky: [[8, 8, 34], [60, 40, 90]], g: ['#1c2a1a', '#2f5a2a'], armor: null, tool: 'wpick', text: 'Дни шли. Кай учился выживать: рубить деревья, добывать камень, разводить костёр…' },
          { sky: [[110, 190, 240], [210, 240, 255]], g: ['#3a5a2a', '#5cb048'], armor: '#b0b8c4', tool: 'isword', text: '…строить убежище, плавить руду и ковать оружие у верстака…' },
          { sky: [[10, 28, 24], [20, 60, 44]], g: ['#14281c', '#2a6a3a'], armor: '#b0b8c4', tool: 'crystalblade', text: '…спускаться в лиановые пещеры и сражаться с чудовищами…' },
          { sky: [[255, 120, 80], [255, 220, 150]], g: ['#2a3a22', '#6ab048'], armor: '#4dd0e1', tool: 'voidblade', text: 'Теперь этот мир — его дом. А его путь только начинается…' },
        ][Math.min(3, seg)];
        const top = heroDay.sky[0], bot = heroDay.sky[1]; const g = c.createLinearGradient(0, 0, 0, GY); g.addColorStop(0, rgb(top)); g.addColorStop(1, rgb(bot)); c.fillStyle = g; c.fillRect(0, 0, W, H);
        if (seg === 0) stars(1);
        const cave = seg === 2;
        if (!cave) { hills(seg === 3 ? '#8a4a5a' : '#4a7a5a', GY - 60 * u, 24 * u, tt * 20, 0.3, seg); hills(seg === 3 ? '#4a3a4a' : '#2f6a3a', GY - 24 * u, 14 * u, tt * 40, 0.6, seg + 3); }
        ground(heroDay.g[0], heroDay.g[1], 0);
        const hx = W * 0.42;
        if (seg === 0) { tree(W * 0.62, 1.4); tree(W * 0.15, 1.2); const f = Math.sin(t * 15) * 2; R(W * 0.3 - 10 * u, GY - 4 * u, 20 * u, 4 * u, '#5a3a1a'); R(W * 0.3 - 5 * u, GY - 16 * u + f, 10 * u, 12 * u, '#ff8a00'); R(W * 0.3 - 2.5 * u, GY - 12 * u + f, 5 * u, 8 * u, '#ffe066'); glowAt(W * 0.3, GY - 10 * u, 130 * u, '#ff9a20', '88'); }
        if (seg === 1) { house(W * 0.62, 120, 70, '#a8442f', 1); R(W * 0.5, GY - 14 * u, 22 * u, 14 * u, '#8b5a2b'); R(W * 0.5 + 4, GY - 18 * u, 14 * u, 5 * u, '#444'); torchF(W * 0.56, 1); R(W * 0.82, GY - 28 * u, 26 * u, 28 * u, '#7a7a7a'); R(W * 0.82 + 6 * u, GY - 20 * u, 8 * u, 8 * u, '#d4a574'); R(W * 0.82 + 14 * u, GY - 12 * u, 8 * u, 8 * u, '#f4d03f'); }
        if (cave) {
          R(0, 0, W, GY * 0.18, '#1a1f1c');
          for (let i = 0; i < 22; i++) { const vx = (i + 0.5) * W / 22, len = (40 + rnd(i) * 130) * u; c.strokeStyle = '#2a8a3a'; c.lineWidth = 3 * u; c.beginPath(); c.moveTo(vx, 0); c.quadraticCurveTo(vx + Math.sin(t * 1.5 + i) * 7 * u, len * 0.5, vx + Math.sin(t * 1.5 + i * 0.7) * 11 * u, len); c.stroke(); c.fillStyle = '#ff6fb5'; c.beginPath(); c.arc(vx + Math.sin(t * 1.5 + i * 0.7) * 11 * u, len + 3, 4 * u, 0, 7); c.fill(); glowAt(vx + Math.sin(t * 1.5 + i * 0.7) * 11 * u, len, 28 * u, '#ff6fb5', '55'); }
          for (let i = 0; i < 6; i++) { const cx = W * (0.1 + i * 0.16), col = ['#7df9ff', '#ff9bf5', '#9dffb0'][i % 3]; c.fillStyle = col; c.beginPath(); c.moveTo(cx, GY); c.lineTo(cx + 6 * u, GY - (16 + rnd(i + 5) * 14) * u); c.lineTo(cx + 12 * u, GY); c.fill(); glowAt(cx + 6 * u, GY - 12 * u, 60 * u, col, '66'); }
          for (let i = 0; i < 30; i++) { c.fillStyle = 'rgba(190,255,200,0.6)'; c.fillRect((i * 97 + t * 14) % W, (i * 53 + Math.sin(t + i) * 20) % GY, 2, 2); }
          const sl = Math.sin(t * 3) * 6 * u, slx = W * 0.66 - clamp(lt / 4) * 50 * u; c.fillStyle = '#4ad66a'; c.beginPath(); c.ellipse(slx, GY - 8 * u + sl * 0.3, 14 * u, 11 * u, 0, Math.PI, 0); c.fill(); R(slx - 14 * u, GY - 8 * u, 28 * u, 8 * u, '#3ab058'); R(slx - 6 * u, GY - 16 * u, 3 * u, 3 * u, '#111'); R(slx + 3 * u, GY - 16 * u, 3 * u, 3 * u, '#111');
        }
        if (seg === 3) { c.fillStyle = '#ffe9a0'; c.beginPath(); c.arc(W * 0.7, GY - 30 * u, 36 * u, 0, 7); c.fill(); glowAt(W * 0.7, GY - 30 * u, 200 * u, '#ffb060', '99'); }
        const act = seg < 3 ? Math.sin(t * 7) : 0;
        const o = Object.assign({}, HERO, { armor: heroDay.armor, cape: seg === 3 ? '#8a2be2' : null, hold: swordHold(heroDay.tool), holdRot: 0, arm: seg === 3 ? -2.5 : (seg === 0 ? -1.1 + act * 0.7 : -1.0 + act * 0.9) });
        if (seg === 1 || seg === 3) o.shirt = seg === 3 ? '#1a8aa0' : '#5a6a7a';
        person(hx, GY + 4, 3 * u, o);
        if (seg === 3) { spark(hx, GY - 50 * u, 24, '#d8a8ff', 1.2); }
        caption('', heroDay.text, 22.5 + seg * 5.2 + 0.2, 22.5 + seg * 5.2 + 5.0);
        vig(seg === 2 ? 0.6 : 0.4);
        const fade = Math.min(clamp(lt / 0.5), clamp((5.2 - lt) / 0.5)); if (seg < 4) { c.fillStyle = `rgba(0,0,0,${1 - fade})`; c.fillRect(0, 0, W, H); }
      }
    }
    function frame(now) {
      if (finished) return;
      const dt = Math.min(0.05, (now - last) / 1000); last = now; t += dt;
      draw();
      if (t > 22.5 + 20.8) { const a = clamp((t - 22.5 - 20.8) / 1.0); const ta = Math.min(1, a * 2); c.fillStyle = `rgba(0,0,0,${Math.min(1, a * 1.2)})`; c.fillRect(0, 0, W, H); }
      if (t > 22.5 + 20.8 - 0.1) { const a = clamp((t - 43.3) / 0.8); c.globalAlpha = a; c.textAlign = 'center'; c.fillStyle = '#ffcc00'; c.shadowColor = '#ff9a00'; c.shadowBlur = 24; c.font = `bold ${Math.floor(H / 9)}px Courier New`; c.fillText('ORBIZ', W / 2, H * 0.46); c.shadowBlur = 0; c.fillStyle = '#fff'; c.font = `${Math.floor(H / 20)}px Courier New`; c.fillText('И З Г Н А Н Н И К', W / 2, H * 0.56); c.globalAlpha = 1; }
      if (t > 46.5) { finish(); return; }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  });
}

// ===== v8: вкладки инвентаря и кнопки =====
document.addEventListener('click', e => {
  const tab = e.target.closest('.tabbtn'); if (!tab) return;
  if (tab.id === 'btnCustomize') { openCreator(true); return; }
  if (!tab.dataset.tab) return;
  invTab = tab.dataset.tab;
  for (const t of document.querySelectorAll('#inv-tabs .tabbtn')) t.classList.toggle('on', t === tab);
  updateInventoryUI();
});
document.getElementById('shopclose').onclick = closeMerchant;
for (const t of document.querySelectorAll('#shop .sp-tab')) t.onclick = () => { shopTab = t.dataset.sptab; renderShop(); };
document.getElementById('mmIn').onclick = () => { mmZoom = Math.min(5, mmZoom + 1); };
document.getElementById('mmOut').onclick = () => { mmZoom = Math.max(1, mmZoom - 1); };


// ============================================================
//  v8: НАСТРОЙКИ + СОХРАНЕНИЕ
// ============================================================
const SETTINGS = {
  shake: true, part: true, bloom: false, autosave: true, saveInv: true,
  ruKeys: true, autopickup: 'auto', showHint: false, musicSfx: true,
};
const SAVE_KEYS = ['rubup_slots', 'rubup_settings', 'rubup_run'];
function loadSettings() {
  try { const s = JSON.parse(worldStorage.getItem('rubup_settings') || '{}'); Object.assign(SETTINGS, s); } catch (e) {}
}
function saveSettings() { try { worldStorage.setItem('rubup_settings', JSON.stringify(SETTINGS)); } catch (e) {} }

function serializeInv() {
  return player.inv.map(s => s ? { id: s.id, count: s.count, dura: s.dura } : null);
}
function deserializeInv(arr) {
  player.inv = new Array(40).fill(null);
  if (!Array.isArray(arr)) return;
  for (let i = 0; i < Math.min(40, arr.length); i++) {
    const s = arr[i];
    if (s && s.id && ITEMS[s.id]) {
      const o = { id: s.id, count: Math.max(1, s.count | 0) };
      if (s.dura !== undefined) o.dura = s.dura;
      player.inv[i] = o;
    }
  }
}
function autosaveSlots() {
  if (network.session||!SETTINGS.autosave) return;
  try {
    worldStorage.setItem('rubup_slots', JSON.stringify({ inv: player.inv.slice(9).map(s => s ? { id: s.id, count: s.count, dura: s.dura } : null), hotbar: player.inv.slice(0, 9).map(s => s ? { id: s.id, count: s.count, dura: s.dura } : null) }));
  } catch (e) {}
}
function saveRun() {
  if (network.session) return;
  if (currentWorld) {
    try {
      worldStorage.setItem(worldKey(currentWorld.id, 'save'), JSON.stringify({
        doors:[...doorOpen],changes:Array.from(changes.values()),hp:player.hp,food:player.food,time:gameTime,
        x: player.x, y: player.y, level: player.level, xp: player.xp, day: dayCount,
        custom: player.customize, inv: SETTINGS.saveInv ? serializeInv() : null,
        equip: { head: player.equipment.head, body: player.equipment.body, legs: player.equipment.legs, back: player.equipment.back },
        pack: player.pack.map(s => s ? { id: s.id, count: s.count, dura: s.dura } : null),
        chests: chests.filter(c => c.items).map(c => ({ x: c.x, y: c.y, items: c.items })),
        story: storyState,
        ts: Date.now(),
      }));
      const list = worldList(); const w = list.find(x => x.id === currentWorld.id);
      if (w) { w.saved = Date.now(); saveWorldList(list); }
    } catch (e) {}
  }
  try {
    worldStorage.setItem((currentWorld?worldKey(currentWorld.id,'run'):'rubup_run'), JSON.stringify({
      x: player.x, y: player.y, hp: player.maxHp, mana: player.maxMana, food: player.maxFood,
      level: player.level, xp: player.xp, coins: countItem('coin'),
      custom: player.customize, day: dayCount, time: gameTime,
      equip: { head: player.equipment.head, body: player.equipment.body, legs: player.equipment.legs, back: player.equipment.back },
      pack: player.pack.map(s => s ? { id: s.id, count: s.count, dura: s.dura } : null),
      inv: SETTINGS.saveInv ? serializeInv() : null,
      ts: Date.now(),
    }));
  } catch (e) {}
}
function loadRun() {
  if(network.session)return false;
  try {
    const r = JSON.parse(worldStorage.getItem((currentWorld?worldKey(currentWorld.id,'run'):'rubup_run')) || 'null');
    if (!r) return false;
    player.maxHp = r.hp || player.maxHp; player.hp = player.maxHp;
    player.maxMana = r.mana || player.maxMana; player.mana = player.maxMana;
    player.maxFood = r.food || player.maxFood; player.food = player.maxFood;
    player.level = r.level || 1; player.xp = r.xp || 0;
    player.xpToNext = Math.floor(100 * Math.pow(1.5, player.level - 1));
    player.x = r.x || player.x; player.y = r.y || player.y;
    if (r.custom) player.customize = Object.assign(player.customize, r.custom);
    if (r.day) dayCount = r.day;
    if (typeof r.time === 'number') gameTime = r.time;
    if (r.equip) for (const k of ['head', 'body', 'legs', 'back']) if (r.equip[k]) player.equipment[k] = r.equip[k];
    if (Array.isArray(r.pack)) {
      player.pack = new Array(12).fill(null);
      for (let i = 0; i < Math.min(12, r.pack.length); i++) {
        const s = r.pack[i];
        if (s && s.id && ITEMS[s.id]) player.pack[i] = { id: s.id, count: Math.max(1, s.count | 0), ...(s.dura != null ? { dura: s.dura } : {}) };
      }
    }
    if (SETTINGS.saveInv && r.inv) deserializeInv(r.inv);
    else {
      // без сохранения инвентаря предметы восстанавливаются после подбора заново
      if (!SETTINGS.saveInv) giveStarter();
    }
    return true;
  } catch (e) { return false; }
}
let autosaveTimer = 25;
function tickAutosave(dt) {
  autosaveTimer -= dt;
  if (autosaveTimer <= 0) {
    autosaveTimer = 25;
    autosaveSlots();
    saveRun();
  }
}
window.addEventListener('beforeunload', () => { autosaveSlots(); saveRun(); saveSettings(); });

// ============================================================
//  v8: МЕНЮ НАСТРОЕК
// ============================================================
function buildSettingsUI() {
  const rows = [
    { k: 'shake', t: 'Тряска камеры', d: 'Лёгкие толчки при приземлении и боях', type: 'bool' },
    { k: 'part', t: 'Частицы и эффекты', d: 'Брызги, искры, листья', type: 'bool' },
    { k: 'bloom', t: 'Свечение (bloom)', d: 'Мягкий свет от факелов и магии', type: 'bool' },
    { k: 'autosave', t: 'Автосохранение', d: 'Позиция и прогресс сохраняются каждые 25 секунд', type: 'bool' },
    { k: 'saveInv', t: 'Сохранять инвентарь', d: 'ВКЛ — предметы остаются на месте при выходе. ВЫКЛ — при заходе выдаётся стартовый набор', type: 'bool' },
    { k: 'ruKeys', t: 'Русская раскладка WASD', d: 'ЦФЫВ/YJIO тоже управляют героем', type: 'bool' },
    { k: 'showHint', t: 'Подсказки управления', d: 'Панель справа сверху', type: 'bool' },
    { k: 'musicSfx', t: 'Звуки', d: 'Синтезированные эффекты', type: 'bool' },
    { k: 'autopickup', t: 'Автоподбор предметов', d: 'auto — подбирать при подходе, off — только по кнопке E', type: 'sel', opts: [['auto', 'Авто'], ['off', 'Выкл']] },
  ];
  const w = document.getElementById('setrows');
  w.innerHTML = rows.map(r => {
    if (r.type === 'bool') return `<div class="set-row"><div class="sl"><span>${r.t}</span><span class="sd">${r.d}</span></div>
      <label class="sw"><input type="checkbox" data-set="${r.k}" ${SETTINGS[r.k] ? 'checked' : ''}><span class="tr"></span></label></div>`;
    return `<div class="set-row"><div class="sl"><span>${r.t}</span><span class="sd">${r.d}</span></div>
      <select class="btn ghost" style="padding:6px 10px;font-family:inherit" data-set="${r.k}">${r.opts.map(([v, l]) => `<option value="${v}" ${SETTINGS[r.k] === v ? 'selected' : ''}>${l}</option>`).join('')}</select></div>`;
  }).join('');
  w.onchange = e => {
    const el = e.target.closest('[data-set]'); if (!el) return;
    const k = el.dataset.set;
    SETTINGS[k] = el.type === 'checkbox' ? el.checked : el.value;
    saveSettings();
    applySettings();
  };
}
function applySettings() {
  document.getElementById('help').style.display = SETTINGS.showHint ? 'block' : 'none';
  if (!SETTINGS.musicSfx && audioCtx) { try { audioCtx.suspend(); } catch (e) {} }
  else if (SETTINGS.musicSfx && audioCtx) { try { audioCtx.resume(); } catch (e) {} }
}
function openSettings() {
  releaseControls();
  settingsOpen = true;
  buildSettingsUI();
  document.getElementById('settings').style.display = 'flex';
}
function closeSettings() {
  settingsOpen = false;
  document.getElementById('settings').style.display = 'none';
}
document.getElementById('menubtn').onclick = openSettings;
document.getElementById('setResume').onclick = closeSettings;
document.getElementById('btnSaveNow').onclick = () => { autosaveSlots(); saveRun(); saveSettings(); showMsg('💾 Игра сохранена!'); SFX.craft(); };
document.getElementById('btnLoadNow').onclick = () => {
  if (loadRun()) { showMsg('📂 Сохранение загружено'); updateHotbar(); updateInventoryUI(); camInit = false; closeSettings(); }
  else showMsg('Сохранений нет');
};
document.getElementById('btnNewGame').onclick = () => {
  if (!confirm('Начать новую игру? Текущий прогресс в этом забеге будет потерян.')) return;
  for (const k of ['rubup_slots', (currentWorld?worldKey(currentWorld.id,'run'):'rubup_run')]) try { worldStorage.removeItem(k); } catch (e) {}
  bridge('restart');
};

// ============================================================
//  v8: КАСТОМИЗАЦИЯ ПЕРСОНАЖА
// ============================================================
function mkSwatches(container, palette, key) {
  container.innerHTML = palette.map((c, i) => `<div class="swatch ${player.customize[key] === i ? 'on' : ''}" data-key="${key}" data-i="${i}" style="background:${c}"></div>`).join('');
}
function renderCreator() {
  mkSwatches(document.getElementById('crskin'), SKINS, 'skin');
  mkSwatches(document.getElementById('crhair'), HAIRS, 'hair');
  mkSwatches(document.getElementById('crshirt'), SHIRTS, 'shirt');
  mkSwatches(document.getElementById('crpants'), PANTS, 'pants');
  document.getElementById('crhairstyle').innerHTML = HAIR_STYLES.map((s, i) => `<button class="${player.customize.style === i ? 'on' : ''}" data-style="${i}">${s}</button>`).join('');
  drawCreatorPreview();
}
function drawCreatorPreview() {
  const cv = document.getElementById('crpreview');
  const c = cv.getContext('2d');
  c.clearRect(0, 0, cv.width, cv.height);
  c.imageSmoothingEnabled = false;
  const cz = player.customize;
  const s = 3.25, ox = cv.width / 2, oy = 52;
  c.save(); c.translate(ox, oy); c.scale(s, s);
  const skin = SKINS[cz.skin % SKINS.length], skinD = SKIN_SH[cz.skin % SKIN_SH.length], hair = HAIRS[cz.hair % HAIRS.length], hairL = shade(hair, 0.3);
  const shirt = SHIRTS[cz.shirt % SHIRTS.length], shirtD = shade(shirt, -0.35), shirtL = shade(shirt, 0.32);
  const pants = PANTS[cz.pants % PANTS.length], pantsD = shade(pants, -0.32);
  const box = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
  const O = '#160c18';
  const t = performance.now() * 0.003, bob = Math.sin(t) * 0.6;
  const by = bob;
  box(-2.5 * 1, 39, 6, 19, O);
  box(-4, 23 + by, 5, 15, O);
  box(-8, 20 + by, 16, 21, O); box(-7, 21 + by, 14, 19, shirt); box(3, 21 + by, 4, 19, shirtD); box(-7, 21 + by, 3, 19, shirtL);
  box(-3, 21 + by, 6, 3, skin); box(-2, 24 + by, 1, 6, shirtD); box(-0.5, 27 + by, 1, 1, '#ffd86a'); box(-0.5, 31 + by, 1, 1, '#ffd86a');
  box(-7, 36 + by, 14, 3, '#4a2e18'); box(-1.5, 36 + by, 3, 3, '#e8c050');
  // ноги
  box(-5.5, 39, 6, 19, O); box(-4.5, 39, 4, 19, pants); box(1.5, 39, 6, 19, O); box(2.5, 39, 4, 19, pants); box(2.5, 39, 1.5, 19, pantsD);
  box(-5, 55, 7, 4, '#3a2212'); box(1.5, 55, 7, 4, '#3a2212');
  // голова
  const hy0 = 1 + by;
  box(-9, hy0 - 1, 18, 21, O); box(-8, hy0, 16, 19, skin); box(-8, hy0 + 15, 16, 4, skinD);
  box(4, hy0 + 8, 3, 4, '#ffffff'); box(5, hy0 + 9, 2, 3, '#2a1a10'); box(5, hy0 + 9, 1, 1, '#fff');
  box(3, hy0 + 6, 4, 1.4, hair); box(5, hy0 + 15, 3, 1, '#a05040');
  box(-3, hy0 + 9, 3, 4, skinD);
  const st = cz.style % HAIR_STYLES.length;
  box(-9, hy0 - 2, 18, 7, O);
  if (st !== 4) { box(-8, hy0 - 1, 16, 6, hair); box(-8, hy0 - 1, 16, 2, hairL); }
  if (st === 1) { box(-9, hy0 + 4, 6, 12, O); box(-8, hy0 + 4, 5, 11, hair); box(3, hy0 + 4, 5, 9, hair); }
  else if (st === 2) { box(-9, hy0 + 3, 6, 7, O); box(-8, hy0 + 3, 5, 6, hair); box(-12, hy0 + 6, 6, 10, O); box(-11, hy0 + 7, 4, 8, hair); }
  else if (st === 3) { for (let k = 0; k < 5; k++) box(-7 + k * 3.4, hy0 - 6, 2.2, 5, hair); }
  else if (st !== 4) { box(2, hy0 + 4, 6, 2, hair); box(5, hy0 + 5, 3, 2, hair); }
  if (st === 5) { box(-10, hy0 + 2, 4, 9, hair); box(-8, hy0 + 2, 4, 6, hair); }
  // рука
  box(2.5, 23 + by, 5, 15, O); box(3.5, 23 + by, 3, 15, shirt); box(3.5, 35 + by, 3, 3, skin);
  c.restore();
  // круговой «подиум» со свечением
  c.strokeStyle = 'rgba(255,215,90,0.35)'; c.lineWidth = 2;
  c.beginPath(); c.ellipse(ox, oy + 59 * s + 4, 64, 12, 0, 0, 7); c.stroke();
  c.strokeStyle = 'rgba(120,150,255,0.25)'; c.beginPath(); c.ellipse(ox, oy + 59 * s + 4, 48, 9, 0, 0, 7); c.stroke();
}
let creatorBackup = null;
function openCreator(initial) {
  releaseControls();
  creatorOpen = true;
  creatorBackup = JSON.parse(JSON.stringify(player.customize));
  document.getElementById('creator').style.display = 'flex';
  renderCreator();
}
function finishCreator() {
  creatorOpen = false;
  document.getElementById('creator').style.display = 'none';
  try { worldStorage.setItem('rubup_custom', '1'); } catch (e) {}
  saveRun();
  SFX.craft();
  if (creatorResolve) { const r = creatorResolve; creatorResolve = null; r(); }
}
document.addEventListener('click', e => {
  const sw = e.target.closest('.swatch'); if (sw) { player.customize[sw.dataset.key] = +sw.dataset.i; renderCreator(); return; }
  const stb = e.target.closest('#crhairstyle button'); if (stb) { player.customize.style = +stb.dataset.style; renderCreator(); return; }
});
document.getElementById('crDone').onclick = finishCreator;
document.getElementById('crRandom').onclick = () => {
  player.customize = { skin: Math.floor(Math.random() * SKINS.length), hair: Math.floor(Math.random() * HAIRS.length), shirt: Math.floor(Math.random() * SHIRTS.length), pants: Math.floor(Math.random() * PANTS.length), style: Math.floor(Math.random() * HAIR_STYLES.length) };
  renderCreator();
};
(function creatorAnim() {
  if (creatorOpen) drawCreatorPreview();
  requestAnimationFrame(creatorAnim);
})();

// ============================================================
//  v8: ФИЗИКА ПРЕДМЕТОВ + ВОДА/ЛАВА ДЛЯ ИГРОКА
// ============================================================
function updateItemsPhysics(dt) {
  for (let i = itemDrops.length - 1; i >= 0; i--) {
    const d = itemDrops[i];
    if(d.sharedId&&!network.host){
      if(!player.dead&&d.age>.45&&Math.abs(d.x-player.x)<34&&Math.abs(d.y-player.y-20)<44&&
          (SETTINGS.autopickup!=='off'||d.gather)&&freeSpaceFor(d.id)>=d.count&&performance.now()>(d.retryAt||0)){
        enqueue(['pickup',d.sharedId]);d.retryAt=performance.now()+800
      }
      continue
    }
    d.age += dt;
    d.vy += 0.35;
    if (d.vy > 14) d.vy = 14;
    // вода/лава замедляет и поднимает предметы
    const tbx = Math.floor((d.x + 8) / TILE), tby = Math.floor((d.y + 8) / TILE);
    const fb = getBlock(tbx, tby);
    if (fb === 19) { d.vy = Math.min(d.vy, 0.6); d.vx *= 0.9; d.inWater = true; }
    else if (fb === 20) { d.vy = -0.35; d.vx *= 0.9; d.inLava = true; if (Math.random() < dt * 3) d.age += 6; }
    else d.inWater = d.inLava = false;
    d.onGround = collide(d, d.vx, d.vy);
    if (d.onGround) d.vx *= 0.82; else d.vx *= 0.985;
    if (d.age > 240 || d.y > WORLD_H * TILE + 200) { itemDrops.splice(i, 1); continue; }
    const autoOk = SETTINGS.autopickup !== 'off';
    const near = Math.abs(d.x + d.w / 2 - (player.x + player.w / 2)) < TILE * 1.55 && Math.abs(d.y + d.h / 2 - (player.y + player.h / 2)) < TILE * 1.85;
    if (!player.dead&&d.age > 0.45 && near && (autoOk || d.gather)) {
      if (freeSpaceFor(d.id) >= d.count && addToInventory(d.id, d.count, d.dura)) {
        addParticle(d.x + 8, d.y + 8, '#ffffff', 4, 2);
        SFX.pickup();
        itemDrops.splice(i, 1);
      }
    }
  }
}

// ============================================================
//  v9: ГЛАВНОЕ МЕНЮ — создание миров и ник
// ============================================================
let currentWorld = null; // { id, name, seed, nick, created, playtime, diff }
let nickname = 'Кай';
function worldList() { try { return JSON.parse(worldStorage.getItem('rubup_worlds') || '[]'); } catch (e) { return []; } }
function saveWorldList(list) { try { worldStorage.setItem('rubup_worlds', JSON.stringify(list)); } catch (e) {} }
function worldKey(id, k) { return 'rubup_w_' + id + '_' + k; }
function loadWorldMeta(id) { try { return JSON.parse(worldStorage.getItem(worldKey(id, 'meta')) || 'null'); } catch (e) { return null; } }
function loadWorldSave(id) { try { return JSON.parse(worldStorage.getItem(worldKey(id, 'save')) || 'null'); } catch (e) { return null; } }
function deleteWorld(id) {
  const list = worldList().filter(w => w.id !== id);
  saveWorldList(list);
  for (const k of ['meta', 'save', 'run']) try { worldStorage.removeItem(worldKey(id, k)); } catch (e) {}
  renderMenuWorlds();
}
function fmtDate(ts) {
  if (!ts) return '—';
  const d = new Date(ts);
  return d.toLocaleDateString('ru-RU', { day: '2-digit', month: 'short' }) + ' ' + d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
}
function renderMenuWorlds() {
  const list = worldList();
  const box = document.getElementById('menuWorlds');
  if (!list.length) { box.innerHTML = '<div class="mw-empty"><div class="big"><svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="rgba(140,220,150,.55)" stroke-width="2.4" stroke-linecap="round"><path d="M24 40V24"/><path d="M24 28c0-6 5-10 11-10 0 6-5 10-11 10z" fill="rgba(120,220,140,.14)"/><path d="M24 22c0-5-4-9-10-9 0 5 4 9 10 9z" fill="rgba(120,220,140,.1)"/></svg></div><div>Здесь пока пусто.<br>Создай первый мир слева — и он появится в этом списке.</div></div>'; return; }
  const diffName = d => d === 'hard' ? 'Сложный' : d === 'peace' ? 'Мирный' : 'Обычный';
  box.innerHTML = list.map(w => `
    <div class="mw" data-id="${w.id}">
      <div class="mw-ico ${w.diff === 'hard' ? 'hard' : w.diff === 'peace' ? 'peace' : ''}">${w.diff === 'hard' ? '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#ffb9c6" stroke-width="1.6"><path d="M7 9a5 5 0 0 1 10 0v4a4 4 0 0 1-4 4h-2a4 4 0 0 1-4-4z"/><circle cx="10" cy="11" r="1.4" fill="#ffb9c6"/><circle cx="14" cy="11" r="1.4" fill="#ffb9c6"/><path d="M10 17v3M14 17v3"/></svg>' : w.diff === 'peace' ? '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#aef0d0" stroke-width="1.6"><path d="M12 21c0-7 4-11 9-12-1 8-4 11-9 12z"/><path d="M12 21C12 13 8 9 3 8c1 8 4 11 9 13z"/></svg>' : '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#bce89a" stroke-width="1.6"><path d="M12 21v-6"/><path d="M12 15 6.5 9.5M12 15l5.5-5.5M12 12 9 6.5M12 12l3-5"/><path d="M12 15c-3 0-5-2-5-5 3 0 5 2 5 5zM12 15c3 0 5-2 5-5-3 0-5 2-5 5z" fill="rgba(150,230,150,.16)"/></svg>'}</div>
      <div class="mw-info">
        <div class="mw-name">${escapeLabel(w.name)}</div>
        <div class="mw-sub"><span class="mw-tag ${w.diff}">${diffName(w.diff)}</span><span>${escapeLabel(w.hero || 'Герой')}</span><span style="opacity:.5">·</span><span>${fmtDate(w.created)}</span></div>
      </div>
      <button class="mw-play" data-play="${w.id}">Играть</button>
      <button class="mw-del" data-del="${w.id}" title="Удалить мир">✕</button>
    </div>`).join('');
  box.onclick = e => {
    const pl = e.target.closest('[data-play]');
    const del = e.target.closest('[data-del]');
    if (del) {
      const id = del.dataset.del;
      if (confirm('Удалить этот мир навсегда?')) deleteWorld(id);
      return;
    }
    if (pl) {
      const id = pl.dataset.play;
      const w = worldList().find(x => x.id === id);
      if (w) startWorld(w);
    }
  };
}
function createWorld() {
  const nameIn = document.getElementById('wName');
  const nickIn = document.getElementById('wNick');
  const nick = (nickIn.value || '').trim().slice(0, 16) || 'Кай';
  const wname = (nameIn.value || '').trim().slice(0, 24) || ('Мир ' + nick);
  const diff = document.querySelector('#menuDiff .md.on')?.dataset.md || 'normal';
  const seed = options.seed || Math.floor(Math.random() * 9000000) + 1000;
  const id = 'w' + Date.now().toString(36);
  const w = { id, name: wname, hero: nick, seed, diff, gen: 2, created: Date.now() };
  nickname = nick;
  const list = worldList(); list.unshift(w); saveWorldList(list);
  currentWorld = w;
  document.getElementById('menu').style.display = 'none';
  beginGame(w, true);
}
function startWorld(w) {
  nickname = w.hero || 'Кай';
  currentWorld = w;
  document.getElementById('menu').style.display = 'none';
  beginGame(w, false);
}
function openMenu() {
  releaseControls();
  document.getElementById('menu').style.display = 'flex';
  if (currentWorld) document.getElementById('menuBadge').textContent = 'Мир: ' + currentWorld.name;
  renderMenuWorlds();
}
document.addEventListener('DOMContentLoaded', () => {
  const diffBox = document.getElementById('menuDiff');
  if (diffBox) diffBox.onclick = e => {
    const b = e.target.closest('.md'); if (!b) return;
    for (const x of diffBox.querySelectorAll('.md')) x.classList.toggle('on', x === b);
  };
  const btn = document.getElementById('btnCreateWorld');
  if (btn) btn.onclick = createWorld;
  const menuBtn = document.getElementById('menubtn');
  if (menuBtn) menuBtn.onclick = openSettings;
  const toMenu = document.getElementById('setToMenu');
  if (toMenu) toMenu.onclick = () => { closeSettings(); autosaveSlots(); saveRun(); bridge('restart'); };
});

async function beginGame(w, isNew) {
  if(network.started)return;network.started=true;
  currentWorld = w;
  document.getElementById('loading').style.display = 'flex';
  await start(isNew);
}

async function start(freshWorld) {
  loadSettings();
  const loadbar = document.getElementById('loadbar');
  const loadtext = document.getElementById('loadtext');
  loadbar.style.width = '20%';
  loadtext.textContent = 'Генерация мира...';
  await new Promise(r => setTimeout(r, 50));
  if (currentWorld && currentWorld.seed) WORLD_SEED = currentWorld.seed;
  seededWorld(WORLD_SEED,initWorld);
  initWaterLevels();
  loadbar.style.width = '60%';
  loadtext.textContent = 'Подготовка персонажа...';
  await new Promise(r => setTimeout(r, 50));
  spawnPlayer();
  player.hp=player.maxHp=options.health;
  player.name = nickname || currentWorld?.hero || 'Кай';
  giveStarter();restoreBag();
  if (currentWorld && !freshWorld) {
    // восстановление прогресса мира
    try {
      const sv = loadWorldSave(currentWorld.id);
      if (sv) {
        storyState = sv.story || null;
        player.x = sv.x; player.y = sv.y;
        for(const row of sv.changes||[])applyCell(row);
        if(Number.isFinite(sv.time))gameTime=sv.time;
        if(sv.hp>0)player.hp=sv.hp;
        if(Number.isFinite(sv.food))player.food=sv.food;
        player.level = sv.level || 1; player.xp = sv.xp || 0;
        player.xpToNext = Math.floor(100 * Math.pow(1.5, player.level - 1));
        if (sv.custom) player.customize = Object.assign(player.customize, sv.custom);
        if (sv.equip) for (const k of ['head', 'body', 'legs', 'back']) if (sv.equip[k]) player.equipment[k] = sv.equip[k];
        if (Array.isArray(sv.pack)) {
          player.pack = new Array(12).fill(null);
          sv.pack.forEach((s, i) => { if (i < 12 && s && ITEMS[s.id]) player.pack[i] = { id: s.id, count: Math.max(1, s.count | 0), ...(s.dura != null ? { dura: s.dura } : {}) }; });
        }
        dayCount = sv.day || 1;
        if (SETTINGS.saveInv && sv.inv) deserializeInv(sv.inv);
        if(Array.isArray(sv.doors))for(const k of sv.doors)doorOpen.add(k)
        if (sv.chests) for (const c of sv.chests) { const ex = chests.find(ch => ch.x === c.x && ch.y === c.y); if (ex) ex.items = c.items; else chests.push(c); }
        camInit = false;
      }
    } catch (e) {}
  }
  if (!currentWorld && SETTINGS.autosave && SETTINGS.saveInv) {
    try {
      const sl = JSON.parse(worldStorage.getItem('rubup_slots') || 'null');
      if (sl && (sl.inv || sl.hotbar)) {
        player.inv = new Array(40).fill(null);
        const put = (arr, start) => { (arr || []).forEach((s, i) => { if (s && ITEMS[s.id]) { const o = { id: s.id, count: Math.max(1, s.count | 0) }; if (s.dura !== undefined) o.dura = s.dura; player.inv[start + i] = o; } }); };
        put(sl.hotbar, 0); put(sl.inv, 9);
      }
    } catch (e) {}
  }
  initStory();
  applyEditorMap();
  loadbar.style.width = '90%';
  loadtext.textContent = 'Загрузка иконок...';
  await new Promise(r => setTimeout(r, 50));
  for (const id in ITEMS) getItemIcon(id, 32);
  loadbar.style.width = '100%';
  loadtext.textContent = 'Готово!';
  await new Promise(r => setTimeout(r, 300));
  document.getElementById('loading').style.display = 'none';
  applySettings();
  updateHotbar();
  updateEquipmentUI();
  if (freshWorld && options.intro && !network.session) { await playIntro3(); }
  network.ready=true;document.getElementById('exGuide').style.right=network.session?'176px':'100px'
  lastTime = performance.now();
  // ===== v8: кастомизация персонажа сразу после касс-сцены =====
  if (!network.session && !worldStorage.getItem('rubup_custom'))
    await new Promise(res => { creatorResolve = res; openCreator(true); });
  showMsg((player.name||'Кай') + ', твой путь начинается!');
  document.body.classList.add('playing')
  if(network.session)showMsg('Экспедиция началась · вы в одной команде')
  requestAnimationFrame(loop);
}

// v9: игру запускаем после создания/выбора мира
(function initMenu() {
  renderMenuWorlds();
  const btn = document.getElementById('btnCreateWorld');
  if (btn) btn.onclick = createWorld;
  const toMenu = document.getElementById('setToMenu');
  if (toMenu) toMenu.onclick = () => {
    try { saveRun(); saveSettings(); autosaveSlots(); } catch (e) {}
    setTimeout(() => bridge('restart'), 150);
  };
  const diffBox = document.getElementById('menuDiff');
  if (diffBox) diffBox.onclick = e => {
    const b = e.target.closest('.md'); if (!b) return;
    for (const x of diffBox.querySelectorAll('.md')) x.classList.toggle('on', x === b);
  };
})();
window.exileDebug = {
  player, get world() { return world; }, get enemies() { return enemies; }, get animals() { return animals; },
  get npcs() { return npcs; }, get itemDrops() { return itemDrops; }, get cam() { return { x: camXr, y: camYr, zoom: ZOOM }; },
  TILE, WORLD_W, WORLD_H, BLOCKS, ITEMS, mouse,
  countItem: id => countItem(id),
};
