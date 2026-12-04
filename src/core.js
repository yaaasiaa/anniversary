// ===== С ГОДОВЩИНОЙ, ЛЮБИМАЯ =====
// Пиксельная история Яси и Адели.

const W = 480, H = 270;          // внутреннее разрешение (пиксельный буфер)
const cv = document.getElementById('game');
const ctx = cv.getContext('2d', { alpha: false });
ctx.imageSmoothingEnabled = false;

let scale = 1, ox = 0, oy = 0;

function resize() {
  const vw = window.innerWidth, vh = window.innerHeight;
  scale = Math.max(1, Math.floor(Math.min(vw / W, vh / H)));
  if (Math.min(vw / W, vh / H) >= 1) scale = Math.min(vw / W, vh / H);
  cv.width = W; cv.height = H;
  cv.style.width = Math.floor(W * scale) + 'px';
  cv.style.height = Math.floor(H * scale) + 'px';
  ctx.imageSmoothingEnabled = false;
}
window.addEventListener('resize', resize);

// ---- утилиты рисования ----
const rnd = (a, b) => a + Math.random() * (b - a);
const rndi = (a, b) => Math.floor(rnd(a, b + 1));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;

function rect(x, y, w, h, c) { ctx.fillStyle = c; ctx.fillRect(x | 0, y | 0, w | 0, h | 0); }

const PAL = {
  night: { sky0: '#0a0c1a', sky1: '#141b33', sky2: '#1d2847' },
  win: ['#ffd27a', '#ffb85c', '#ffe6a8', '#f7a94a'],
  snow: '#eef4ff'
};

// ---- состояние ----
const G = {
  scene: null,
  t: 0,
  dt: 0,
  chars: [],
  particles: [],
  keys: {},
  mode: 'title',
  fade: 1,
  fadeDir: -1,
  onFadeEnd: null,
  camX: 0,
  targetCamX: 0,
  ui: null,
  fadeTarget: 0,
};

// ---- частицы ----
function Snow(x0, x1) { return { type: 'snow', x: rnd(x0, x1), y: rnd(-H, H), vy: rnd(8, 22), vx: rnd(-6, 6), s: rndi(1, 2), ph: rnd(0, 6.28) }; }
function Rain(x0, x1) { return { type: 'rain', x: rnd(x0, x1), y: rnd(-H, 0), vy: rnd(180, 260), vx: -40, len: rndi(4, 9) }; }
function updateParticles(dt) {
  for (const p of G.particles) {
    if (p.type === 'snow') {
      p.ph += dt * 2;
      p.y += p.vy * dt;
      p.x += (p.vx + Math.sin(p.ph) * 8) * dt;
      if (p.y > H + 4) { p.y = -4; p.x = rnd(-10, W + 10); }
      if (p.x < -10) p.x = W + 10; if (p.x > W + 10) p.x = -10;
    } else {
      p.y += p.vy * dt; p.x += p.vx * dt;
      if (p.y > H + 6) { p.y = rnd(-30, -5); p.x = rnd(0, W + 60); }
    }
  }
}
function drawParticles() {
  for (const p of G.particles) {
    if (p.type === 'snow') {
      ctx.fillStyle = p.s > 1 ? 'rgba(240,246,255,.95)' : 'rgba(210,222,244,.7)';
      ctx.fillRect(p.x | 0, p.y | 0, p.s, p.s);
    } else {
      ctx.strokeStyle = 'rgba(180,200,230,.35)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(p.x | 0, p.y | 0);
      ctx.lineTo((p.x + p.vx * 0.03 * p.len) | 0, (p.y + p.len) | 0);
      ctx.stroke();
    }
  }
}

// ---- персонаж ----
const sprites = {};
function loadImg(src) { return new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; }); }

const CHAR_DEF = {
  y: { key: 'y', w: 62, h: 118, name: 'Яся' },
  a: { key: 'a', w: 62, h: 118, name: 'Аделя' },
};

function makeChar(id, x, y, o = {}) {
  const d = CHAR_DEF[id];
  return Object.assign({
    id, x, y, baseY: y, h: o.h || 118, flip: false,
    breathe: rnd(0, 6.28), dir: 0, speed: 40, walking: false,
    targetX: null, alpha: 1, bob: 0,
  }, o);
}

function drawChar(c) {
  const img = sprites[c.id];
  const h = c.h;
  const w = img ? h * (img.width / img.height) : h * 0.5;
  const bob = Math.sin(c.breathe * 2) * 0.8;
  const lift = c.walking ? Math.abs(Math.sin(c.breathe * 9)) * -2 : bob;

  // тень
  ctx.save();
  ctx.globalAlpha = c.alpha * 0.35;
  ctx.fillStyle = '#000';
  ctx.beginPath();
  ctx.ellipse(c.x + w / 2, c.baseY + 1, w * 0.32, 3.5, 0, 0, 6.283);
  ctx.fill();
  ctx.restore();

  if (!img) return;
  ctx.save();
  ctx.globalAlpha = c.alpha;
  const dy = c.baseY - h + lift;
  if (c.flip) {
    ctx.translate(c.x + w, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(img, 0, dy, w, h);
  } else {
    ctx.drawImage(img, c.x, dy, w, h);
  }
  ctx.restore();
}

function updateChars(dt) {
  for (const c of G.chars) {
    c.breathe += dt;
    if (c.targetX !== null) {
      const dx = c.targetX - c.x;
      if (Math.abs(dx) > 1) {
        const step = Math.sign(dx) * c.speed * dt;
        c.x += Math.abs(step) > Math.abs(dx) ? dx : step;
        c.walking = true;
        c.flip = dx < 0;
        c.dir = Math.sign(dx);
      } else { c.walking = false; c.targetX = null; }
    } else c.walking = false;
    if (c.onUpdate) c.onUpdate(c, dt);
  }
}

// ---- сцены ----
const scenes = {};
function defScene(name, fn) { scenes[name] = fn; }

let current = null;
function goScene(name, opts = {}) {
  const s = scenes[name];
  if (!s) { console.warn('no scene', name); return; }
  current = { name, opts };
  G.chars = [];
  G.particles = [];
  G.t = 0;
  G.camX = opts.camX ?? 0;
  if (s.enter) s.enter(opts);
}

// ---- общий цикл ----
let last = 0;
function loop(ts) {
  if (!last) last = ts;
  const dt = Math.min(0.05, (ts - last) / 1000);
  last = ts;
  G.dt = dt; G.t += dt;

  const mg = G.minigame;
  if (mg && !G.mgPaused) {
    // пока идёт мини-игра — рисуем только её, фон сцены не трогаем
    if (mg.update) mg.update(dt);
    if (mg.draw) mg.draw(dt);
  } else {
    ctx.save();
    if (scenes[current?.name]) scenes[current.name].draw(dt);
    updateChars(dt);
    for (const c of G.chars) drawChar(c);
    drawParticles();
    ctx.restore();
    updateParticles(dt);
  }

  if (window.updateUI) updateUI(dt);

  drawFade();

  requestAnimationFrame(loop);
}

function drawFade() {
  if (G.fade > 0.001) {
    ctx.fillStyle = `rgba(0,0,0,${G.fade})`;
    ctx.fillRect(0, 0, W, H);
  }
}

function fadeTo(fn, outDur = 0.45, inDur = 0.55) {
  G.onFadeEnd = fn;
  G.fadeTarget = 1;
}

const ease = t => t * t * (3 - 2 * t);

// ---- фоны: помощники ----
function vgrad(y0, y1, c0, c1) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, c0); g.addColorStop(1, c1);
  ctx.fillStyle = g; ctx.fillRect(0, y0, W, y1 - y0);
}

function windowsGrid(x, y, cols, rows, cw, ch, gx, gy, palette, litChance, twinkle) {
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const wx = x + c * (cw + gx), wy = y + r * (ch + gy);
    const lit = ((r * 31 + c * 17) % 100) / 100 < litChance;
    if (lit) {
      const col = palette[(r * 7 + c * 13) % palette.length];
      rect(wx, wy, cw, ch, col);
      ctx.fillStyle = 'rgba(255,255,255,.25)';
      ctx.fillRect(wx, wy, cw, 1);
      if (twinkle) {
        const a = 0.06 + 0.06 * Math.sin(G.t * 2 + r + c);
        ctx.fillStyle = `rgba(255,220,150,${a})`;
        ctx.fillRect(wx - 3, wy - 3, cw + 6, ch + 6);
      }
      // силуэт в окне
      if ((r * 3 + c * 5) % 11 === 0) rect(wx + cw * 0.4, wy + ch * 0.45, cw * 0.25, ch * 0.55, 'rgba(0,0,0,.45)');
    } else {
      rect(wx, wy, cw, ch, '#10151f');
      ctx.fillStyle = 'rgba(120,150,200,.10)';
      ctx.fillRect(wx, wy, cw, 1);
    }
  }
}

function building(x, y, w, h, col, colDark, winCols, winRows) {
  rect(x, y, w, h, col);
  rect(x, y, 2, h, colDark);
  rect(x + w - 2, y, 2, h, colDark);
  rect(x, y, w, 2, colDark);
  const cw = 6, chh = 8;
  const gx = Math.floor((w - winCols * cw) / (winCols + 1));
  const gy = Math.floor((h - winRows * chh) / (winRows + 1));
  windowsGrid(x + gx, y + gy, winCols, winRows, cw, chh, gx, gy, PAL.win, 0.45, true);
}

function streetlamp(x, yBase, h) {
  rect(x - 1, yBase - h, 2, h, '#0b0e16');
  rect(x - 4, yBase - h - 2, 8, 3, '#0b0e16');
  // свет
  const g = ctx.createRadialGradient(x, yBase - h + 4, 2, x, yBase - h + 4, 46);
  g.addColorStop(0, 'rgba(255,205,120,.33)');
  g.addColorStop(0.5, 'rgba(255,180,90,.12)');
  g.addColorStop(1, 'rgba(255,170,80,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.ellipse(x, yBase - h + 4, 46, 46, 0, 0, 6.283); ctx.fill();
  rect(x - 3, yBase - h - 4, 6, 3, '#ffe3a1');
}
