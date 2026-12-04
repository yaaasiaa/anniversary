// ===== МИНИ-ИГРЫ =====

const mgLayer = document.getElementById('mg');

function mgClear() {
  mgLayer.innerHTML = '';
  G.minigame = null;
  G.mgPaused = false;
}

function mgShell(title, hint) {
  mgClear();
  const wrap = document.createElement('div');
  wrap.className = 'mg-wrap';
  wrap.innerHTML = `
    <div class="mg-title">${title}</div>
    <div class="mg-hint">${hint}</div>
    <canvas class="mg-canvas"></canvas>
  `;
  mgLayer.appendChild(wrap);
  return wrap.querySelector('canvas');
}

// ---------- 1. ПРОВОДИТЬ ДОМОЙ ----------
// Три квартала прямо и один направо. Управление: стрелки / кнопки.
function startWalkGame(onWin) {
  const canvas = mgShell('Проводить домой', '← → или тап по стрелкам — доведи её до подъезда');
  const g = canvas.getContext('2d');
  canvas.width = 480; canvas.height = 270;
  g.imageSmoothingEnabled = false;

  const MG = {
    x: 60,            // позиция Яси на улице
    aX: 96,           // позиция Адели (идёт рядом)
    block: 0,         // 0..3 — сколько кварталов пройдено
    maxBlocks: 3,
    needTurn: false,
    turnDone: false,
    speed: 96,
    keys: {},
    snow: [],
    done: false,
    t: 0,
    progress: 0,
  };
  for (let i = 0; i < 90; i++) MG.snow.push({ x: Math.random() * 480, y: Math.random() * 270, v: 12 + Math.random() * 20, s: Math.random() < 0.3 ? 2 : 1 });

  const onKey = (e, down) => {
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') MG.keys.r = down;
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') MG.keys.l = down;
    if (down && (e.key === ' ' || e.key === 'Enter')) onKey2advance();
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') e.preventDefault();
  };
  const kd = e => onKey(e, true), ku = e => onKey(e, false);
  document.addEventListener('keydown', kd);
  document.addEventListener('keyup', ku);

  // кнопки для тача
  const btns = document.createElement('div');
  btns.className = 'mg-btns';
  btns.innerHTML = `<button class="mg-btn" id="mgL">←</button><button class="mg-btn" id="mgR">→</button>`;
  mgLayer.appendChild(btns);
  const hold = (el, key) => {
    el.addEventListener('pointerdown', e => { e.preventDefault(); MG.keys[key] = true; });
    el.addEventListener('pointerup', e => { e.preventDefault(); MG.keys[key] = false; });
    el.addEventListener('pointerleave', () => { MG.keys[key] = false; });
    el.addEventListener('pointercancel', () => { MG.keys[key] = false; });
  };
  hold(btns.querySelector('#mgL'), 'l');
  hold(btns.querySelector('#mgR'), 'r');

  function onKey2advance() {
    // финиш обрабатывается в update(); здесь ничего не нужно
  }

  // улица
  function drawStreet() {
    // небо
    const sky = g.createLinearGradient(0, 0, 0, 160);
    sky.addColorStop(0, '#0b1020'); sky.addColorStop(1, '#232c4a');
    g.fillStyle = sky; g.fillRect(0, 0, 480, 160);
    // звёзды
    for (let i = 0; i < 40; i++) {
      const sx = (i * 113) % 480, sy = (i * 47) % 100;
      g.fillStyle = `rgba(210,225,255,${0.3 + 0.3 * Math.sin(MG.t * 1.6 + i)})`;
      g.fillRect(sx, sy, 1, 1);
    }
    // дома — прокручиваются по мере ходьбы
    const scroll = MG.progress;
    // дальний ряд — плотнее и медленнее, чтобы фон не пустовал
    for (let i = 0; i < 7; i++) {
      const dx = ((i * 92 - scroll * 0.45) % 520) - 60;
      const dh = 58 + ((i * 23) % 26);
      g.fillStyle = '#161d31';
      g.fillRect(dx, 160 - dh, 74, dh);
      for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
        if ((i + r * 2 + c) % 4 === 0) {
          g.fillStyle = 'rgba(255,205,130,.5)';
          g.fillRect(dx + 9 + c * 20, 160 - dh + 10 + r * 15, 7, 8);
        }
      }
    }
    for (let i = 0; i < 9; i++) {
      const bx = ((i * 140 - scroll * 0.8) % 560) - 60;
      const bh = 78 + ((i * 37) % 42);
      const by = 160 - bh;
      g.fillStyle = ['#1b2238', '#232b44', '#1a2134'][i % 3];
      g.fillRect(bx, by, 118, bh);
      g.fillStyle = '#e6eefc'; g.fillRect(bx, by, 118, 3);
      for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
        const lit = ((i + r + c) % 3) !== 0;
        const wx = bx + 12 + c * 26, wy = by + 12 + r * 24;
        if (lit) {
          g.fillStyle = ['#ffd27a', '#ffb85c', '#ffe6a8'][(r + c + i) % 3];
          g.fillRect(wx, wy, 12, 14);
          g.fillStyle = 'rgba(255,190,110,.12)';
          g.fillRect(wx - 8, wy - 8, 28, 30);
        } else {
          g.fillStyle = '#121828';
          g.fillRect(wx, wy, 12, 14);
        }
      }
    }
    // тротуар
    g.fillStyle = '#39415c'; g.fillRect(0, 160, 480, 110);
    g.fillStyle = '#ccd9ed'; g.fillRect(0, 160, 480, 2);
    g.fillStyle = 'rgba(255,255,255,.05)';
    for (let y = 168; y < 270; y += 11) g.fillRect(0, y, 480, 1);
    for (let x = (scroll * 0.5) % 22; x < 480; x += 22) g.fillRect(x, 162, 1, 108);
    // снег на краю
    g.fillStyle = '#eaf1fd';
    for (let i = 0; i < 10; i++) {
      const sx = i * 52 + ((scroll * 0.3) % 52);
      g.beginPath(); g.ellipse(sx, 158, 30, 4, 0, 0, 6.283); g.fill();
    }
    // фонари
    for (let i = 0; i < 4; i++) {
      const lx = ((i * 150 - scroll * 0.8) % 600) - 60;
      if (lx < -20 || lx > 500) continue;
      g.fillStyle = '#0d1220'; g.fillRect(lx, 96, 2, 66);
      g.fillRect(lx - 4, 94, 9, 3);
      const rg = g.createRadialGradient(lx, 98, 2, lx, 98, 44);
      rg.addColorStop(0, 'rgba(255,205,120,.30)');
      rg.addColorStop(1, 'rgba(255,180,90,0)');
      g.fillStyle = rg; g.beginPath(); g.arc(lx, 98, 44, 0, 6.283); g.fill();
      g.fillStyle = '#ffe3a1'; g.fillRect(lx - 2, 92, 6, 3);
    }
  }

  function drawGoal() {
    // её подъезд — приближается по мере ходьбы
    const total = MG.maxBlocks * 150;
    const remain = total - MG.progress;
    const gx = 480 - remain * 2.4;
    if (gx < 480 && gx > -80) {
      const dx = gx, dy = 74;
      g.fillStyle = '#3c4059'; g.fillRect(dx, dy, 76, 86);
      g.fillStyle = 'rgba(0,0,0,.10)';
      for (let y = dy + 4; y < dy + 86; y += 8) g.fillRect(dx, y, 76, 1);
      g.fillStyle = '#4e5369'; g.fillRect(dx - 4, dy - 6, 84, 7);
      g.fillStyle = '#e8f0fd'; g.fillRect(dx - 4, dy - 10, 84, 5);
      // окна
      for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) {
        const wx2 = dx + 10 + c * 34, wy2 = dy + 10 + r * 26;
        g.fillStyle = (r + c) % 3 ? '#ffce7e' : '#1e2538';
        g.fillRect(wx2, wy2, 20, 16);
        if ((r + c) % 3) {
          const wg = g.createRadialGradient(wx2 + 10, wy2 + 8, 2, wx2 + 10, wy2 + 8, 26);
          wg.addColorStop(0, 'rgba(255,200,120,.24)');
          wg.addColorStop(1, 'rgba(255,180,90,0)');
          g.fillStyle = wg; g.fillRect(wx2 - 16, wy2 - 14, 52, 46);
        }
      }
      // дверь
      const ddx = dx + 50, ddy = dy + 46;
      g.fillStyle = '#2b2f46'; g.fillRect(ddx - 3, ddy - 3, 24, 40);
      g.fillStyle = '#c7a257'; g.fillRect(ddx, ddy, 18, 37);
      g.fillStyle = '#e8f0fd'; g.fillRect(ddx - 6, ddy - 7, 30, 4);
      const lg = g.createRadialGradient(ddx + 9, 160, 2, ddx + 9, 160, 54);
      lg.addColorStop(0, 'rgba(255,210,140,.32)');
      lg.addColorStop(1, 'rgba(255,190,110,0)');
      g.fillStyle = lg; g.beginPath(); g.ellipse(ddx + 9, 164, 60, 22, 0, 0, 6.283); g.fill();
    }
  }

  function drawChars() {
    const bob = (MG.keys.r || MG.keys.l) ? Math.abs(Math.sin(MG.t * 11)) * -2 : Math.sin(MG.t * 2) * 0.7;
    // Аделя — чуть впереди и справа
    const ax = 258, ay = 244;
    const hw = 96, ww = hw * (sprites.a.width / sprites.a.height);
    g.fillStyle = 'rgba(0,0,0,.32)';
    g.beginPath(); g.ellipse(ax + ww / 2, ay + 1, ww * 0.34, 3.5, 0, 0, 6.283); g.fill();
    g.drawImage(sprites.a, ax, ay - hw + bob, ww, hw);
    // Яся
    const wy = 176, yy = 250;
    const hw2 = 100, ww2 = hw2 * (sprites.y.width / sprites.y.height);
    g.fillStyle = 'rgba(0,0,0,.32)';
    g.beginPath(); g.ellipse(wy + ww2 / 2, yy + 1, ww2 * 0.34, 3.5, 0, 0, 6.283); g.fill();
    g.drawImage(sprites.y, wy, yy - hw2 + bob, ww2, hw2);
  }

  function drawProgress() {
    // затемнение под индикатор, чтобы читался на фоне домов
    const pg = g.createLinearGradient(0, 0, 0, 56);
    pg.addColorStop(0, 'rgba(6,9,20,.82)');
    pg.addColorStop(1, 'rgba(6,9,20,0)');
    g.fillStyle = pg; g.fillRect(0, 0, 480, 56);
    g.font = 'bold 10px monospace';
    g.textAlign = 'left';
    g.fillStyle = 'rgba(255,214,140,.9)';
    g.fillText('КВАРТАЛЫ', 14, 18);
    for (let i = 0; i < MG.maxBlocks; i++) {
      const px = 14 + i * 30, py = 24;
      g.fillStyle = 'rgba(0,0,0,.45)';
      g.fillRect(px, py, 24, 6);
      g.fillStyle = i < MG.block ? '#ffd27a' : 'rgba(255,214,140,.20)';
      g.fillRect(px + 1, py + 1, 22, 4);
    }
    // поворот
    if (MG.block >= MG.maxBlocks) {
      g.fillStyle = 'rgba(255,214,140,.95)';
      g.font = 'bold 11px monospace';
      g.fillText('→ ДОМ ВПЕРЕДИ', 14, 46);
    }
    // подсказка внизу
    g.fillStyle = 'rgba(8,12,24,.55)';
    g.fillRect(158, 252, 164, 14);
    g.fillStyle = 'rgba(230,238,255,.75)';
    g.font = '10px monospace';
    g.textAlign = 'center';
    g.fillText('← →  ·  иди вперёд', 240, 262.5);
    g.textAlign = 'left';
  }

  function update(dt) {
    if (MG.done) return;
    MG.t += dt;
    let move = 0;
    if (MG.keys.r) move += 1;
    if (MG.keys.l) move -= 1;

    if (move !== 0) {
      MG.progress = Math.max(0, MG.progress + move * MG.speed * dt);
      MG.aX = Math.max(30, Math.min(360, MG.aX + move * MG.speed * dt * 0.9));
    }

    const blocksPassed = Math.floor(MG.progress / 150);
    if (blocksPassed > MG.block) MG.block = Math.min(MG.maxBlocks, blocksPassed);

    // снег
    for (const s of MG.snow) {
      s.y += s.v * dt; s.x += Math.sin(MG.t + s.y * 0.05) * 6 * dt;
      if (s.y > 272) { s.y = -4; s.x = Math.random() * 480; }
    }

    // финиш
    if (MG.block >= MG.maxBlocks && MG.progress >= MG.maxBlocks * 150) {
      MG.done = true;
      setTimeout(() => {
        mgClear();
        document.removeEventListener('keydown', kd);
        document.removeEventListener('keyup', ku);
        showText('', 'Три квартала прямо — и один направо. Вот и её дом.', () => {
          onWin && onWin();
        });
      }, 400);
    }
  }

  function draw() {
    g.clearRect(0, 0, 480, 270);
    drawStreet();
    drawGoal();
    drawChars();
    drawProgress();
    // снег
    for (const s of MG.snow) {
      g.fillStyle = s.s > 1 ? 'rgba(240,246,255,.95)' : 'rgba(210,222,244,.7)';
      g.fillRect(s.x | 0, s.y | 0, s.s, s.s);
    }
    // виньетка
    const vg = g.createRadialGradient(240, 135, 90, 240, 135, 300);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.5)');
    g.fillStyle = vg; g.fillRect(0, 0, 480, 270);
  }

  MG.draw = draw; MG.update = update;
  G.minigame = MG;
  G.mgPaused = true;  // основной цикл сцены не рисует поверх
}

// ---------- 2. КОНФЕТЫ И МАНДАРИНКИ ----------
function startGiftGame(onWin) {
  const canvas = mgShell('Сюрприз в ящике', 'Собери конфеты и мандаринки · пропусти носки и тетрадки');
  canvas.width = 480; canvas.height = 270;
  const g = canvas.getContext('2d');

  const MG = {
    items: [], caught: 0, needed: 8, t: 0, x: 240, speed: 300, done: false,
    keys: {}, score: 0, misses: 0,
  };

  const kinds = [
    { type: 'candy', col: '#e8465a', pts: 1, label: 'конфета' },
    { type: 'candy', col: '#f0a83c', pts: 1, label: 'конфета' },
    { type: 'mand', col: '#f08a2a', pts: 1, label: 'мандарин' },
    { type: 'junk', col: '#5a6a8a', pts: 0, label: 'хлам' },
  ];

  let spawn = 0;
  const kd = e => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') MG.keys.l = true;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') MG.keys.r = true;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') e.preventDefault();
  };
  const ku = e => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') MG.keys.l = false;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') MG.keys.r = false;
  };
  document.addEventListener('keydown', kd);
  document.addEventListener('keyup', ku);

  const btns = document.createElement('div');
  btns.className = 'mg-btns';
  btns.innerHTML = `<button class="mg-btn" id="mgL">←</button><button class="mg-btn" id="mgR">→</button>`;
  mgLayer.appendChild(btns);
  const hold = (el, key) => {
    el.addEventListener('pointerdown', e => { e.preventDefault(); MG.keys[key] = true; });
    el.addEventListener('pointerup', e => { e.preventDefault(); MG.keys[key] = false; });
    el.addEventListener('pointerleave', () => MG.keys[key] = false);
  };
  hold(btns.querySelector('#mgL'), 'l');
  hold(btns.querySelector('#mgR'), 'r');

  // мышь/тач по полю
  canvas.addEventListener('pointermove', e => {
    const r = canvas.getBoundingClientRect();
    MG.x = ((e.clientX - r.left) / r.width) * 480;
  });

  function draw() {
    g.clearRect(0, 0, 480, 270);
    // комната
    const bg = g.createLinearGradient(0, 0, 0, 270);
    bg.addColorStop(0, '#3e2f24'); bg.addColorStop(1, '#241a13');
    g.fillStyle = bg; g.fillRect(0, 0, 480, 270);
    // обои
    g.fillStyle = 'rgba(200,170,130,.05)';
    for (let y = 10; y < 190; y += 22) for (let x = 0; x < 480; x += 80) {
      g.fillRect(x, y, 34, 1); g.fillRect(x, y + 3, 26, 1);
    }
    // стол
    g.fillStyle = '#5a4030'; g.fillRect(0, 214, 480, 56);
    g.fillStyle = '#6b4c38'; g.fillRect(0, 214, 480, 4);
    // вещи на столе
    g.fillStyle = '#3a4a6a'; g.fillRect(24, 194, 46, 22);
    g.fillStyle = '#4a5c80'; g.fillRect(24, 194, 46, 3);
    g.fillStyle = '#2c3350'; g.fillRect(40, 188, 12, 8);
    g.fillStyle = '#8a6a44'; g.fillRect(420, 190, 40, 26);
    g.fillStyle = '#a07d52'; g.fillRect(420, 186, 40, 5);
    // полка на стене
    g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(326, 60, 130, 5);
    g.fillStyle = '#6b4c38'; g.fillRect(326, 58, 130, 5);
    const books = ['#8a4a5a', '#3f6b8a', '#a8925a', '#4a7a5a', '#6a4a8a'];
    let bxx = 332;
    for (const c of books) {
      const h = 16 + (bxx % 7);
      g.fillStyle = c; g.fillRect(bxx, 58 - h, 7, h);
      g.fillStyle = 'rgba(255,255,255,.14)'; g.fillRect(bxx, 58 - h + 2, 7, 1);
      bxx += 9;
    }

    // коробка-ящик
    const bx = MG.x - 58, by = 178;
    g.fillStyle = '#4a3222'; g.fillRect(bx, by, 116, 40);
    g.fillStyle = '#5e4230'; g.fillRect(bx, by, 116, 5);
    g.fillStyle = '#2b1c12'; g.fillRect(bx + 6, by + 8, 104, 26);
    // конфеты внутри
    g.fillStyle = 'rgba(0,0,0,.35)';
    for (let i = 0; i < 10; i++) g.fillRect(bx + 12 + i * 9, by + 14 + (i % 3) * 5, 6, 6);

    // падающие предметы
    for (const it of MG.items) {
      if (it.type === 'candy') {
        g.fillStyle = '#f6e9c8';
        g.fillRect(it.x - 3, it.y - 2, 6, 5);
        g.fillStyle = it.col;
        g.fillRect(it.x - 7, it.y - 3, 4, 7);
        g.fillRect(it.x + 3, it.y - 3, 4, 7);
        g.fillStyle = 'rgba(255,255,255,.5)';
        g.fillRect(it.x - 2, it.y - 2, 2, 1);
      } else if (it.type === 'mand') {
        g.fillStyle = '#e07a1e';
        g.beginPath(); g.arc(it.x, it.y, 6, 0, 6.283); g.fill();
        g.fillStyle = '#f5a04a';
        g.beginPath(); g.arc(it.x - 1, it.y - 1, 3, 0, 6.283); g.fill();
        g.fillStyle = '#3f6b28';
        g.fillRect(it.x - 1, it.y - 8, 3, 2);
      } else {
        g.fillStyle = '#5a6a8a';
        g.fillRect(it.x - 6, it.y - 5, 12, 10);
        g.fillStyle = '#3f4c66';
        g.fillRect(it.x - 6, it.y - 5, 12, 2);
      }
    }

    // худ (руки) — просто указатель-корзинка
    g.fillStyle = '#8a6142';
    g.fillRect(MG.x - 20, 200, 40, 6);
    g.fillStyle = '#a8794f';
    g.fillRect(MG.x - 20, 200, 40, 2);

    // счётчик
    g.font = 'bold 12px monospace';
    g.fillStyle = '#ffd98a';
    g.textAlign = 'left';
    g.fillText(`СОБРАНО: ${MG.caught} / ${MG.needed}`, 14, 22);
    g.fillStyle = 'rgba(255,214,140,.35)';
    g.fillRect(14, 28, 150, 4);
    g.fillStyle = '#ffd27a';
    g.fillRect(14, 28, 150 * Math.min(1, MG.caught / MG.needed), 4);
  }

  function update(dt) {
    if (MG.done) return;
    MG.t += dt;
    if (MG.keys.l) MG.x -= MG.speed * dt;
    if (MG.keys.r) MG.x += MG.speed * dt;
    MG.x = Math.max(60, Math.min(420, MG.x));

    spawn -= dt;
    if (spawn <= 0) {
      spawn = 0.42 + Math.random() * 0.35;
      const k = kinds[Math.floor(Math.random() * kinds.length)];
      MG.items.push({ ...k, x: 60 + Math.random() * 360, y: -10, vy: 85 + Math.random() * 55 });
    }

    const catchY = 198;
    for (let i = MG.items.length - 1; i >= 0; i--) {
      const it = MG.items[i];
      it.y += it.vy * dt;
      if (it.y > catchY - 6 && it.y < catchY + 12 && Math.abs(it.x - MG.x) < 26) {
        if (it.type !== 'junk') { MG.caught++; audio.blip(880); }
        else { MG.caught = Math.max(0, MG.caught - 1); audio.blip(180); }
        MG.items.splice(i, 1);
      } else if (it.y > 230) {
        MG.items.splice(i, 1);
      }
    }

    if (MG.caught >= MG.needed && !MG.done) {
      MG.done = true;
      setTimeout(() => {
        mgClear();
        document.removeEventListener('keydown', kd);
        document.removeEventListener('keyup', ku);
        onWin && onWin();
      }, 350);
    }
  }

  MG.draw = draw; MG.update = update;
  G.minigame = MG;
  G.mgPaused = true;
}

// ---------- 3. РИСУНОК КОТЁНКА ----------
function startDrawGame(onWin) {
  const canvas = mgShell('Нарисовать котёнка', 'Проведи пальцем или мышкой по ватману');
  canvas.width = 480; canvas.height = 270;
  const g = canvas.getContext('2d');

  const MG = { drawing: false, last: null, strokes: 0, t: 0, paths: [], ready: false, finished: false };
  canvas.addEventListener('pointerdown', e => {
    MG.drawing = true;
    MG.last = mgPos(e);
    MG.paths.push([MG.last]);
    canvas.setPointerCapture?.(e.pointerId);
  });
  const endStroke = () => { MG.drawing = false; MG.last = null; };
  canvas.addEventListener('pointerup', endStroke);
  canvas.addEventListener('pointerleave', endStroke);
  canvas.addEventListener('pointercancel', endStroke);
  canvas.addEventListener('pointermove', e => {
    if (!MG.drawing) return;
    const p = mgPos(e);
    if (MG.last) {
      const dx = p.x - MG.last.x, dy = p.y - MG.last.y;
      const d = Math.hypot(dx, dy);
      if (d < 1.2) return;
      MG.strokes += d / 18;
    }
    MG.paths[MG.paths.length - 1].push(p);
    MG.last = p;
  });

  function mgPos(e) {
    const r = canvas.getBoundingClientRect();
    return { x: (e.clientX - r.left) / r.width * 480, y: (e.clientY - r.top) / r.height * 270 };
  }

  // подсказка-контур
  function guide() {
    g.strokeStyle = 'rgba(120,105,90,.15)';
    g.lineWidth = 3;
    g.setLineDash([6, 6]);
    const cx = 240, cy = 140;
    g.beginPath(); g.ellipse(cx, cy + 30, 62, 46, 0, 0, 6.283); g.stroke();     // тело
    g.beginPath(); g.arc(cx + 52, cy - 12, 34, 0, 6.283); g.stroke();            // голова
    g.beginPath(); g.moveTo(cx + 30, cy - 38); g.lineTo(cx + 38, cy - 66); g.lineTo(cx + 52, cy - 40); g.stroke();
    g.beginPath(); g.moveTo(cx + 60, cy - 40); g.lineTo(cx + 76, cy - 64); g.lineTo(cx + 84, cy - 36); g.stroke();
    g.beginPath(); g.moveTo(cx - 60, cy + 26); g.quadraticCurveTo(cx - 100, cy + 6, cx - 86, cy - 26); g.stroke();
    g.setLineDash([]);
  }

  function draw() {
    // ватман
    g.fillStyle = '#f7f2e2'; g.fillRect(0, 0, 480, 270);
    g.fillStyle = 'rgba(220,210,190,.5)'; g.fillRect(0, 0, 480, 4);
    guide();
    // то, что игрок уже нарисовал
    g.strokeStyle = '#2b2b33';
    g.lineWidth = 2.4;
    g.lineCap = 'round';
    g.lineJoin = 'round';
    for (const path of MG.paths) {
      if (path.length < 2) continue;
      g.beginPath();
      g.moveTo(path[0].x, path[0].y);
      for (let i = 1; i < path.length; i++) g.lineTo(path[i].x, path[i].y);
      g.stroke();
    }
    g.fillStyle = 'rgba(150,140,120,.6)';
    g.font = '13px monospace'; g.textAlign = 'center';
    if (!MG.paths.length) g.fillText('нарисуй здесь котёнка', 240, 258);
    g.textAlign = 'left';
    // прогресс
    if (!MG.ready) {
      g.fillStyle = 'rgba(120,110,95,.7)';
      g.font = '11px monospace';
      g.fillText(`нарисовано: ${Math.min(100, Math.round(MG.strokes / 40 * 100))}%`, 20, 26);
    } else {
      g.fillStyle = '#4a7a3a';
      g.font = 'bold 13px monospace';
      g.fillText('✓ котёнок готов! отпусти палец', 20, 26);
    }
  }

  function update(dt) {
    MG.t += dt;
    if (MG.strokes > 40) MG.ready = true;
  }
  MG.draw = draw; MG.update = update;
  G.minigame = MG;
  G.mgPaused = true;

  canvas.addEventListener('pointerup', () => {
    if (MG.ready && !MG.finished) {
      MG.finished = true;
      setTimeout(() => {
        mgClear();
        onWin && onWin();
      }, 500);
    }
  });
}

// ---------- 4. ТОРТИК В 00:00 ----------
function startCakeGame(onWin) {
  const canvas = mgShell('7 декабря, 23:59', 'Жми в нужный момент — тортик ровно в полночь');
  canvas.width = 480; canvas.height = 270;
  const g = canvas.getContext('2d');

  const MG = { t: 0, angle: 0, speed: 1.6, target: 0, done: false, hit: false, tries: 0 };
  MG.target = Math.random() * 6.283;

  const judge = () => {
    if (MG.done) return;
    const diff = Math.abs(((MG.angle - MG.target + Math.PI * 3) % (Math.PI * 2)) - Math.PI);
    const err = Math.PI - diff;
    if (err < 0.18) {
      MG.done = true; MG.hit = true;
      audio.blip(1046);
      setTimeout(() => {
        mgClear();
        document.removeEventListener('keydown', kh);
        onWin && onWin();
      }, 700);
    } else {
      MG.tries++;
      audio.blip(220);
      MG.speed += 0.22;
      if (MG.tries >= 4) {
        MG.done = true;
        setTimeout(() => {
          mgClear();
          document.removeEventListener('keydown', kh);
          onWin && onWin();
        }, 900);
      }
    }
  };
  const kh = e => { if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); judge(); } };
  document.addEventListener('keydown', kh);
  canvas.addEventListener('pointerdown', judge);

  function draw() {
    // ночное небо + её дом
    const sky = g.createLinearGradient(0, 0, 0, 200);
    sky.addColorStop(0, '#080c1a'); sky.addColorStop(1, '#1c2440');
    g.fillStyle = sky; g.fillRect(0, 0, 480, 270);
    for (let i = 0; i < 50; i++) {
      g.fillStyle = `rgba(210,225,255,${0.3 + 0.3 * Math.sin(MG.t * 1.5 + i)})`;
      g.fillRect((i * 97) % 480, (i * 41) % 140, 1, 1);
    }
    // дом
    g.fillStyle = '#2a2f45'; g.fillRect(150, 80, 180, 140);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
      const wx = 168 + c * 54, wy = 94 + r * 32;
      const lit = (r + c) % 2 === 0;
      g.fillStyle = lit ? '#ffce7e' : '#1a2030';
      g.fillRect(wx, wy, 20, 22);
      if (lit) {
        const gl = g.createRadialGradient(wx + 10, wy + 11, 2, wx + 10, wy + 11, 34);
        gl.addColorStop(0, 'rgba(255,200,120,.22)'); gl.addColorStop(1, 'rgba(255,180,90,0)');
        g.fillStyle = gl; g.fillRect(wx - 20, wy - 18, 60, 60);
      }
    }
    // земля
    g.fillStyle = '#2b3348'; g.fillRect(0, 220, 480, 50);
    g.fillStyle = '#e8effb'; g.fillRect(0, 218, 480, 4);
    // снег
    for (let i = 0; i < 40; i++) {
      const sx = (i * 61 + MG.t * 20) % 480, sy = (i * 37 + MG.t * 30) % 240;
      g.fillStyle = 'rgba(235,242,255,.8)';
      g.fillRect(sx | 0, sy | 0, 1, 1);
    }
    // Яся с тортиком
    const img = sprites.y;
    const h = 96, w = h * (img.width / img.height);
    g.drawImage(img, 110, 224 - h, w, h);
    // тортик
    const tx = 110 + w - 4, ty = 224 - 44;
    g.fillStyle = '#f3e2c8'; g.fillRect(tx - 12, ty, 24, 16);
    g.fillStyle = '#e8c9a0'; g.fillRect(tx - 12, ty, 24, 4);
    g.fillStyle = '#d9556e'; g.fillRect(tx - 12, ty + 8, 24, 3);
    g.fillStyle = '#7a4a2a'; g.fillRect(tx - 10, ty - 5, 20, 5);
    g.fillStyle = '#f5c76a'; g.fillRect(tx - 10, ty - 6, 20, 2);
    // свечка
    g.fillStyle = '#e8e0d0'; g.fillRect(tx - 1, ty - 12, 2, 7);
    const flick = 0.7 + 0.3 * Math.sin(MG.t * 14);
    g.fillStyle = `rgba(255,220,140,${flick})`;
    g.beginPath(); g.ellipse(tx, ty - 15, 2, 3.5, 0, 0, 6.283); g.fill();
    const fg = g.createRadialGradient(tx, ty - 15, 1, tx, ty - 15, 30);
    fg.addColorStop(0, 'rgba(255,210,130,.35)'); fg.addColorStop(1, 'rgba(255,190,100,0)');
    g.fillStyle = fg; g.beginPath(); g.arc(tx, ty - 15, 30, 0, 6.283); g.fill();

    // циферблат
    const cx = 330, cy = 130, r = 56;
    g.fillStyle = 'rgba(12,16,30,.9)';
    g.beginPath(); g.arc(cx, cy, r, 0, 6.283); g.fill();
    g.strokeStyle = '#ffd98a'; g.lineWidth = 2;
    g.beginPath(); g.arc(cx, cy, r, 0, 6.283); g.stroke();
    // метки
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * 6.283 - Math.PI / 2;
      g.fillStyle = 'rgba(255,214,140,.5)';
      g.fillRect(cx + Math.cos(a) * (r - 8) - 1, cy + Math.sin(a) * (r - 8) - 1, 2, 2);
    }
    // целевая зона — 12 часов
    g.strokeStyle = 'rgba(120,220,140,.85)'; g.lineWidth = 6;
    g.beginPath(); g.arc(cx, cy, r - 10, -Math.PI / 2 - 0.22, -Math.PI / 2 + 0.22); g.stroke();
    // стрелка
    g.strokeStyle = '#ffd98a'; g.lineWidth = 3;
    g.beginPath(); g.moveTo(cx, cy);
    g.lineTo(cx + Math.cos(MG.angle - Math.PI / 2) * (r - 16), cy + Math.sin(MG.angle - Math.PI / 2) * (r - 16));
    g.stroke();
    g.fillStyle = '#ffd98a';
    g.beginPath(); g.arc(cx, cy, 4, 0, 6.283); g.fill();
    // цифра
    g.fillStyle = MG.done && MG.hit ? '#9ae6a0' : '#ffe0a8';
    g.font = 'bold 15px monospace'; g.textAlign = 'center';
    g.fillText('00:00', cx, cy + r + 22);
    g.textAlign = 'left';

    if (MG.done && MG.hit) {
      g.fillStyle = 'rgba(10,14,28,.85)'; g.fillRect(120, 236, 240, 26);
      g.fillStyle = '#ffe6a8'; g.font = 'bold 14px monospace'; g.textAlign = 'center';
      g.fillText('С днём рождения, любимая!', 240, 254);
      g.textAlign = 'left';
    }
  }

  function update(dt) {
    MG.t += dt;
    if (!MG.done) {
      MG.angle += MG.speed * dt;
      if (MG.angle > 6.283) MG.angle -= 6.283;
    }
  }
  MG.draw = draw; MG.update = update;
  G.minigame = MG;
  G.mgPaused = true;
}

// ---------- 5. КАРТЫ В ПОЕЗДЕ ----------
function startCardsGame(onWin) {
  const canvas = mgShell('Карты с вахтовиками', 'Набери 21 или ближе к 21, чем сосед');
  canvas.width = 480; canvas.height = 270;
  const g = canvas.getContext('2d');

  const MG = {
    t: 0, done: false, phase: 'player', playerScore: 0, dealerScore: 0,
    playerCards: [], dealerCards: [], msg: 'Твой ход', round: 0, keys: {},
  };
  const deck = [];
  for (let i = 0; i < 52; i++) deck.push(i % 13 + 2);
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  const drawCard = () => {
    const v = deck.pop();
    return v > 10 ? 10 : v;
  };

  const hit = () => {
    if (MG.done || MG.phase !== 'player') return;
    const v = drawCard();
    MG.playerCards.push(v);
    MG.playerScore += v;
    audio.blip(560);
    if (MG.playerScore > 21) {
      MG.msg = 'Перебор! Ваxтовик смеётся.';
      setTimeout(finish, 1100);
    } else if (MG.playerScore === 21) {
      stand();
    }
  };
  const stand = () => {
    if (MG.done || MG.phase !== 'player') return;
    MG.phase = 'dealer';
    let guard = 0;
    const step = () => {
      if (MG.dealerScore < 17 && guard++ < 10) {
        MG.dealerScore += drawCard();
        setTimeout(step, 420);
      } else {
        MG.msg = MG.dealerScore > 21 || MG.playerScore > MG.dealerScore
          ? 'Ты выиграл! Вaxтовик угощает самогоном.' : 'Сосед выиграл. Ну ничего.';
        setTimeout(finish, 1400);
      }
    };
    step();
  };
  function finish() {
    if (MG.done) return;
    MG.done = true;
    setTimeout(() => {
      mgClear();
      document.removeEventListener('keydown', kh);
      onWin && onWin();
    }, 900);
  }
  const kh = e => {
    if (e.key === 'ArrowRight' || e.code === 'Space') { e.preventDefault(); hit(); }
    if (e.key === 'ArrowLeft' || e.key === 'Enter') { e.preventDefault(); stand(); }
  };
  document.addEventListener('keydown', kh);

  const btns = document.createElement('div');
  btns.className = 'mg-btns mg-btns-center';
  btns.innerHTML = `<button class="mg-btn mg-btn-wide" id="mgHit">ЕЩЁ</button><button class="mg-btn mg-btn-wide" id="mgStand">ХВАТИТ</button>`;
  mgLayer.appendChild(btns);
  btns.querySelector('#mgHit').onclick = hit;
  btns.querySelector('#mgStand').onclick = stand;

  function card(x, y, v, back) {
    g.fillStyle = back ? '#2a3a6a' : '#f4f0e2';
    g.fillRect(x, y, 30, 42);
    g.strokeStyle = back ? '#4a5a8a' : '#c4bca8';
    g.lineWidth = 1;
    g.strokeRect(x + .5, y + .5, 29, 41);
    if (!back) {
      const red = v >= 10;
      g.fillStyle = red ? '#c0392b' : '#22242e';
      g.font = 'bold 13px monospace';
      g.textAlign = 'center';
      g.fillText(String(v), x + 15, y + 18);
      g.font = 'bold 9px monospace';
      g.fillText(red ? '♥' : '♠', x + 15, y + 33);
      g.textAlign = 'left';
    } else {
      g.fillStyle = '#3a4a7a';
      for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) g.fillRect(x + 6 + i * 8, y + 6 + j * 9, 4, 4);
    }
  }

  function draw() {
    // вагон поезда
    const bg = g.createLinearGradient(0, 0, 0, 270);
    bg.addColorStop(0, '#5a4632'); bg.addColorStop(1, '#31251a');
    g.fillStyle = bg; g.fillRect(0, 0, 480, 270);
    // верхние полки
    g.fillStyle = '#4a3a28'; g.fillRect(0, 0, 480, 70);
    g.fillStyle = '#6b5438'; g.fillRect(0, 66, 480, 5);
    // бельё
    g.fillStyle = '#d8d0bc'; g.fillRect(10, 40, 110, 26);
    g.fillStyle = '#e8e0cc'; g.fillRect(14, 44, 100, 6);
    g.fillStyle = '#d8d0bc'; g.fillRect(360, 40, 110, 26);
    // окно
    g.fillStyle = '#101828'; g.fillRect(180, 18, 120, 46);
    g.fillStyle = 'rgba(40,60,110,.5)'; g.fillRect(182, 20, 116, 42);
    // пейзаж за окном
    for (let i = 0; i < 6; i++) {
      const tx = 182 + ((i * 40 - MG.t * 40) % 120 + 120) % 120;
      g.fillStyle = '#1c2a40'; g.fillRect(tx, 34, 12, 28);
    }
    g.fillStyle = 'rgba(230,240,255,.5)';
    for (let i = 0; i < 10; i++) g.fillRect(182 + ((i * 19 + MG.t * 60) % 116), 22 + (i * 11) % 38, 1, 1);
    // стол
    g.fillStyle = '#6b5038'; g.fillRect(0, 186, 480, 84);
    g.fillStyle = '#7d6044'; g.fillRect(0, 186, 480, 5);

    // карты игрока
    g.font = 'bold 12px monospace';
    g.fillStyle = '#ffe0a8';
    g.fillText(`ТЫ: ${MG.playerScore}`, 20, 100);
    MG.playerCards.forEach((v, i) => card(20 + i * 36, 108, v, false));

    // карты соседа
    g.fillStyle = '#ffe0a8';
    g.fillText(`ВАХТОВИК: ${MG.phase === 'dealer' ? MG.dealerScore : '?'}`, 300, 100);
    MG.dealerCards.forEach((v, i) => card(300 + i * 36, 108, v, MG.phase !== 'dealer' && i > 0 && MG.dealerScore < 17));

    // сообщение
    g.fillStyle = 'rgba(10,14,28,.7)'; g.fillRect(60, 240, 360, 24);
    g.fillStyle = '#ffe6a8'; g.font = 'bold 13px monospace'; g.textAlign = 'center';
    g.fillText(MG.msg, 240, 257);
    g.textAlign = 'left';
  }

  function update(dt) { MG.t += dt; }
  MG.draw = draw; MG.update = update;
  G.minigame = MG;
  G.mgPaused = true;

  // первая раздача
  const first = drawCard();
  MG.playerCards.push(first); MG.playerScore += first;
  const d1 = drawCard();
  MG.dealerCards.push(d1); MG.dealerScore += d1;
  MG.dealerCards.push(drawCard());   // вторая карта — рубашкой вниз, сумма станет известна позже
  MG.dealerScore = MG.dealerCards.reduce((a, b) => a + b, 0);
}

// ---------- 6. ЗВОНОК ПО КНОПОЧНОМУ ----------
function startCallGame(onWin) {
  const canvas = mgShell('Звонок по кнопочному', 'Набери её номер · ★ — сброс');
  canvas.width = 480; canvas.height = 270;
  const g = canvas.getContext('2d');

  const TARGET = '8 938 000 08 12';
  const digits = TARGET.replace(/\s/g, '');
  let input = '';
  const MG = { t: 0, done: false, wrong: 0, keys: {} };
  const layout = ['1','2','3','4','5','6','7','8','9','★','0','#'];
  const pressed = {};
  let pressFlash = 0;

  const addDigit = (d) => {
    if (MG.done) return;
    if (d === '★') { input = ''; audio.blip(200); return; }
    if (!/^[0-9]$/.test(d)) return;
    audio.blip(620 + Math.random() * 120);
    input += d;
    if (input.length >= digits.length) {
      if (input === digits) {
        MG.done = true; MG.success = true;
        setTimeout(() => {
          mgClear();
          document.removeEventListener('keydown', kh);
          document.removeEventListener('keyup', ku);
          onWin && onWin();
        }, 900);
      } else {
        MG.wrong++; input = '';
        setTimeout(() => {}, 100);
      }
    }
  };
  const kh = e => {
    if (/^[0-9]$/.test(e.key)) addDigit(e.key);
    if (e.key === 'Backspace' || e.key === '*') addDigit('★');
  };
  const ku = () => {};

  // клик по кнопкам
  canvas.addEventListener('pointerdown', e => {
    const r = canvas.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width * 480;
    const y = (e.clientY - r.top) / r.height * 270;
    const bx = 220, by = 106, bw = 26, bh = 24, gap = 5;
    for (let i = 0; i < layout.length; i++) {
      const col = i % 3, row = Math.floor(i / 3);
      const kx = bx + col * (bw + gap), ky = by + row * (bh + gap);
      if (x >= kx - 2 && x <= kx + bw + 2 && y >= ky - 2 && y <= ky + bh + 2) {
        pressed[layout[i]] = 0.15;
        addDigit(layout[i]);
      }
    }
  });

  function draw() {
    // армия: казарма, ночь
    const bg = g.createLinearGradient(0, 0, 0, 270);
    bg.addColorStop(0, '#121a1a'); bg.addColorStop(1, '#24302c');
    g.fillStyle = bg; g.fillRect(0, 0, 480, 270);
    // окно
    g.fillStyle = '#1a2634'; g.fillRect(30, 30, 130, 90);
    g.fillStyle = 'rgba(80,120,160,.3)'; g.fillRect(33, 33, 124, 84);
    for (let i = 0; i < 30; i++) {
      g.fillStyle = 'rgba(235,242,255,.75)';
      g.fillRect(34 + ((i * 47 + MG.t * 14) % 122), 34 + ((i * 31 + MG.t * 26) % 82), 1, 1);
    }
    g.fillStyle = '#3c4a44'; g.fillRect(28, 28, 134, 3);
    g.fillRect(28, 28, 3, 94); g.fillRect(159, 28, 3, 94); g.fillRect(28, 119, 134, 3);

    // койка
    g.fillStyle = '#4a4038'; g.fillRect(30, 170, 170, 16);
    g.fillStyle = '#d8d0bc'; g.fillRect(34, 158, 160, 14);
    g.fillStyle = '#e8e0cc'; g.fillRect(38, 160, 60, 6);

    // телефон
    const px = 214, py = 44;
    g.fillStyle = '#22282f'; g.fillRect(px - 10, py - 8, 104, 216);
    g.fillStyle = '#2e353d'; g.fillRect(px - 8, py - 6, 100, 212);
    // экран
    g.fillStyle = '#0d1a12'; g.fillRect(px, py, 84, 54);
    g.strokeStyle = '#3c4a40'; g.lineWidth = 2;
    g.strokeRect(px, py, 84, 54);
    g.fillStyle = '#9ae6a0'; g.font = 'bold 11px monospace'; g.textAlign = 'center';
    const shown = input.padEnd(11, '·').slice(0, 11);
    g.fillText(shown.slice(0, 6), px + 42, py + 22);
    g.fillText(shown.slice(6), px + 42, py + 36);
    g.font = '8px monospace';
    g.fillStyle = 'rgba(154,230,160,.6)';
    g.fillText(MG.done ? 'СОЕДИНЕНИЕ...' : 'ВЫЗОВ  ××  ××', px + 42, py + 48);
    g.textAlign = 'left';

    // клавиши
    const bx = 220, by = 106, bw = 26, bh = 24, gap = 5;
    for (let i = 0; i < layout.length; i++) {
      const col = i % 3, row = Math.floor(i / 3);
      const kx = bx + col * (bw + gap), ky = by + row * (bh + gap);
      const fl = pressed[layout[i]] ? 0.12 : 0;
      g.fillStyle = fl ? '#5a6a5a' : '#39423d';
      g.fillRect(kx, ky, bw, bh);
      g.fillStyle = '#22292a'; g.fillRect(kx, ky + bh - 2, bw, 2);
      g.fillStyle = '#d8e0d8'; g.font = 'bold 12px monospace'; g.textAlign = 'center';
      g.fillText(layout[i], kx + bw / 2, ky + 16);
      g.textAlign = 'left';
      pressed[layout[i]] = false;
    }

    // подсказка с номером
    g.fillStyle = 'rgba(8,12,20,.7)'; g.fillRect(200, 232, 132, 32);
    g.fillStyle = '#ffe6a8'; g.font = '10px monospace'; g.textAlign = 'center';
    g.fillText('номер: 8938', 266, 246);
    g.fillText('0000812', 266, 258);
    g.textAlign = 'left';

    // Яся у койки
    const img = sprites.y;
    const h = 100, w = h * (img.width / img.height);
    g.save();
    g.globalAlpha = 1;
    g.fillStyle = 'rgba(0,0,0,.3)';
    g.beginPath(); g.ellipse(120, 172, w * 0.3, 4, 0, 0, 6.283); g.fill();
    g.drawImage(img, 100, 170 - h, w, h);
    g.restore();
    // трубка у уха
    g.fillStyle = '#2a3038';
    g.fillRect(150, 96, 6, 14);
    g.fillStyle = '#4a525c';
    g.fillRect(150, 96, 2, 14);

    if (MG.done) {
      g.fillStyle = 'rgba(10,14,28,.8)'; g.fillRect(90, 246, 300, 20);
      g.fillStyle = '#9ae6a0'; g.font = 'bold 12px monospace'; g.textAlign = 'center';
      g.fillText('«Привет... я так скучал»', 240, 260);
      g.textAlign = 'left';
    }
  }

  function update(dt) { MG.t += dt; }
  MG.draw = draw; MG.update = update;
  G.minigame = MG;
  G.mgPaused = true;
  document.addEventListener('keydown', kh);
  document.addEventListener('keyup', ku);
}

// ---- запуск мини-игр из сюжета ----
function startWalkGameWrapped() {
  startWalkGame(() => {});
}
