// ===== ФОНЫ СЦЕН =====
const y0Floor = 208;   // линия тротуара в сцене двора

// --- зимний двор: палатка КОФЕ, подъезд, фонарь, припаркованная машина ---
defScene('courtyard', {
  enter(o) {
    for (let i = 0; i < 120; i++) G.particles.push(Snow(-20, W + 20));
    G.chars.push(makeChar('y', 148, 262, { h: 108, flip: false }));
    G.chars.push(makeChar('a', 330, 262, { h: 104, flip: true }));
  },
  draw(dt) {
    // небо с градиентом и звёздами
    vgrad(0, 210, '#0b1020', '#2b3557');
    // звёзды
    for (let i = 0; i < 46; i++) {
      const sx = (i * 97) % W, sy = (i * 53) % 120;
      const tw = 0.35 + 0.35 * Math.sin(G.t * 1.7 + i);
      ctx.fillStyle = `rgba(210,225,255,${tw})`;
      ctx.fillRect(sx, sy, 1, 1);
    }
    // луна
    ctx.fillStyle = 'rgba(220,230,250,.9)';
    ctx.beginPath(); ctx.arc(392, 34, 9, 0, 6.283); ctx.fill();
    ctx.fillStyle = 'rgba(200,215,245,.16)';
    ctx.beginPath(); ctx.arc(392, 34, 24, 0, 6.283); ctx.fill();

    // зарево города
    const gg = ctx.createRadialGradient(W * 0.45, 190, 10, W * 0.45, 190, 230);
    gg.addColorStop(0, 'rgba(110,125,180,.22)');
    gg.addColorStop(1, 'rgba(40,50,90,0)');
    ctx.fillStyle = gg; ctx.fillRect(0, 60, W, 170);

    // дальние дома (в дымке)
    rect(-8, 96, 96, 115, '#161d31');
    rect(88, 78, 96, 133, '#131a2c');
    rect(184, 104, 96, 107, '#171e33');
    rect(280, 86, 100, 125, '#141b2e');
    rect(380, 100, 110, 111, '#161d31');
    // окна дальних домов
    windowsGrid(4, 106, 4, 7, 5, 7, 11, 9, PAL.win, 0.34, true);
    windowsGrid(96, 88, 4, 9, 5, 7, 11, 9, PAL.win, 0.30, true);
    windowsGrid(192, 114, 4, 6, 5, 7, 11, 9, PAL.win, 0.28, true);
    windowsGrid(288, 96, 4, 8, 5, 7, 11, 9, PAL.win, 0.32, true);
    windowsGrid(388, 110, 4, 6, 5, 7, 11, 9, PAL.win, 0.26, true);
    // дымка поверх дальних домов
    ctx.fillStyle = 'rgba(35,45,80,.35)';
    ctx.fillRect(0, 60, W, 150);

    // ближний дом справа — фасад с подъездом
    const fx = 264, fy = 78, fw = 216, fh = 148;
    rect(fx, fy, fw, fh, '#3c4059');
    rect(fx, fy, fw, fh, 'rgba(20,24,40,.15)');
    // кладка
    ctx.fillStyle = 'rgba(0,0,0,.09)';
    for (let y = fy + 4; y < fy + fh; y += 8) {
      ctx.fillRect(fx, y, fw, 1);
      const off = (((y - fy) / 8) | 0) % 2 ? 5 : 0;
      for (let x = fx + 4 + off; x < fx + fw - 2; x += 11) ctx.fillRect(x, y, 1, 8);
    }
    // карниз + снег
    rect(fx - 4, fy - 5, fw + 8, 6, '#4d5269');
    rect(fx - 4, fy - 8, fw + 8, 4, '#e6eefc');

    // окна фасада
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
      const wx = fx + 18 + c * 62, wy = fy + 14 + r * 30;
      const lit = (r * 2 + c) % 3 !== 0;
      if (lit) {
        rect(wx, wy, 22, 24, PAL.win[(r * 3 + c * 5) % PAL.win.length]);
        ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fillRect(wx, wy, 22, 2);
        rect(wx + 10, wy, 1, 24, 'rgba(60,40,20,.5)');
        rect(wx, wy + 11, 22, 1, 'rgba(60,40,20,.5)');
        rect(wx, wy, 5, 24, 'rgba(130,75,45,.42)');
        rect(wx + 17, wy, 5, 24, 'rgba(130,75,45,.42)');
        const gl = ctx.createRadialGradient(wx + 11, wy + 12, 2, wx + 11, wy + 12, 44);
        gl.addColorStop(0, 'rgba(255,200,120,.20)');
        gl.addColorStop(1, 'rgba(255,180,90,0)');
        ctx.fillStyle = gl; ctx.fillRect(wx - 32, wy - 28, 86, 86);
        if ((r + c) % 4 === 0) rect(wx + 8, wy + 13, 6, 11, 'rgba(40,25,15,.45)');
      } else {
        rect(wx, wy, 22, 24, '#20263b');
        ctx.fillStyle = 'rgba(150,180,220,.07)'; ctx.fillRect(wx, wy, 22, 2);
      }
      rect(wx - 2, wy + 24, 26, 2, '#4f5468');
      rect(wx - 2, wy + 22, 26, 2, '#e6eefc');
    }

    // дверь подъезда
    const dx = fx + 82, dy = fy + 78, dw = 32, dh = 70;
    rect(dx - 5, dy - 5, dw + 10, dh + 5, '#2c3048');
    rect(dx, dy, dw, dh, '#c9a458');
    ctx.fillStyle = 'rgba(90,60,20,.32)';
    ctx.fillRect(dx + 2, dy + 2, dw / 2 - 3, dh - 4);
    ctx.fillRect(dx + dw / 2 + 1, dy + 2, dw / 2 - 3, dh - 4);
    ctx.fillStyle = 'rgba(255,235,180,.35)';
    ctx.fillRect(dx + 2, dy + 2, dw - 4, 3);
    rect(dx + dw / 2 - 4, dy + 30, 1, 6, '#6a5124');
    rect(dx + dw / 2 + 3, dy + 30, 1, 6, '#6a5124');
    // козырёк
    rect(dx - 11, dy - 12, dw + 22, 7, '#4f5468');
    rect(dx - 11, dy - 15, dw + 22, 4, '#e6eefc');
    // свет на снег
    const dg = ctx.createRadialGradient(dx + dw / 2, y0Floor, 4, dx + dw / 2, y0Floor, 60);
    dg.addColorStop(0, 'rgba(255,210,140,.26)');
    dg.addColorStop(1, 'rgba(255,190,110,0)');
    ctx.fillStyle = dg; ctx.beginPath();
    ctx.moveTo(dx - 8, dy + dh); ctx.lineTo(dx + dw + 8, dy + dh);
    ctx.lineTo(dx + dw + 40, y0Floor); ctx.lineTo(dx - 40, y0Floor);
    ctx.closePath(); ctx.fill();

    // тротуар
    rect(0, 226, W, H - 226, '#2e3752');
    rect(0, 226, W, 2, '#ccd9ed');
    ctx.fillStyle = 'rgba(255,255,255,.045)';
    for (let y = 232; y < H; y += 12) ctx.fillRect(0, y, W, 1);
    for (let x = 0; x < W; x += 26) ctx.fillRect(x, 228, 1, H - 228);
    // снежные наносы по краю
    ctx.fillStyle = '#e8effb';
    for (let i = 0; i < 10; i++) {
      ctx.beginPath(); ctx.ellipse(i * 54 + 8, 224 + (i % 3), 30, 4, 0, 0, 6.283); ctx.fill();
    }

    // палатка КОФЕ
    drawCoffeeStall(40, 224);

    // фонарь
    streetlamp(112, 226, 104);

    // дерево
    drawBareTree(474, 226, 68);

    // машина (легковая)
    drawCar(236, 268, 0.9);

    // столб с проводами
    rect(218, 120, 2, 106, '#1a2030');

    vignette();
  }
});

function drawCoffeeStall(x, yBase) {
  const w = 92, h = 70;
  const x0 = x, y0 = yBase - h;
  // основа палатки
  rect(x0 + 6, y0 + 22, w - 12, h - 22, '#4a3427');
  rect(x0 + 6, y0 + 22, w - 12, h - 22, '#3b2a20');
  // стойка
  rect(x0 + 8, y0 + 48, w - 16, h - 50, '#6b4a33');
  rect(x0 + 8, y0 + 48, w - 16, 3, '#8a6142');
  // окно-витрина с тёплым светом
  const wx = x0 + 12, wy = y0 + 26, ww = w - 24, wh = 22;
  rect(wx, wy, ww, wh, '#ffce7a');
  const g = ctx.createLinearGradient(wx, wy, wx, wy + wh);
  g.addColorStop(0, '#fff0c8'); g.addColorStop(1, '#f0a94e');
  ctx.fillStyle = g; ctx.fillRect(wx, wy, ww, wh);
  // пар
  ctx.fillStyle = 'rgba(255,255,255,.35)';
  for (let i = 0; i < 4; i++) {
    const px = wx + 10 + i * 15;
    const ph = Math.sin(G.t * 1.5 + i) * 4;
    ctx.beginPath(); ctx.arc(px, wy + 6 + ph, 3, 0, 6.283); ctx.fill();
  }
  // кофемашина и кружки в витрине
  rect(wx + 4, wy + 13, 10, 9, '#8a5a34');
  rect(wx + 6, wy + 15, 6, 4, '#3a2a20');
  for (let i = 0; i < 3; i++) rect(wx + 22 + i * 8, wy + 16, 4, 4, '#f6f0e0');
  rect(wx + ww - 14, wy + 14, 8, 8, '#c2643a');

  // навес полосатый
  const ay = y0 + 8;
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 ? '#e8dfd0' : '#b4523a';
    ctx.beginPath();
    ctx.moveTo(x0 + 4 + i * 10.5, ay);
    ctx.lineTo(x0 + 4 + (i + 1) * 10.5, ay);
    ctx.lineTo(x0 + 4 + (i + 1) * 10.5, ay + 10);
    ctx.lineTo(x0 + 4 + i * 10.5 + 5, ay + 14);
    ctx.lineTo(x0 + 4 + i * 10.5, ay + 10);
    ctx.closePath(); ctx.fill();
  }
  // вывеска КОФЕ
  rect(x0 + 16, y0 - 4, w - 32, 14, '#2e2018');
  rect(x0 + 18, y0 - 2, w - 36, 10, '#5a3b28');
  ctx.fillStyle = '#ffd98a';
  ctx.font = 'bold 10px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('КОФЕ', x0 + w / 2, y0 + 7);
  ctx.textAlign = 'left';
  // снег на навесе
  ctx.fillStyle = '#eef4ff';
  ctx.beginPath(); ctx.ellipse(x0 + w / 2, ay - 1, w / 2 - 1, 3, 0, 0, 6.283); ctx.fill();
  // сугроб у палатки
  ctx.beginPath(); ctx.ellipse(x0 + w / 2, yBase, w / 2 + 4, 5, 0, 0, 6.283); ctx.fill();
  // свет из палатки на снег
  const lg = ctx.createRadialGradient(x0 + w / 2, yBase, 4, x0 + w / 2, yBase, 70);
  lg.addColorStop(0, 'rgba(255,200,120,.34)');
  lg.addColorStop(1, 'rgba(255,190,100,0)');
  ctx.fillStyle = lg;
  ctx.beginPath(); ctx.ellipse(x0 + w / 2, yBase + 2, 70, 22, 0, 0, 6.283); ctx.fill();
}

function drawCar(x, yBase, s = 1) {
  const w = 128 * s, h = 46 * s;
  const x0 = x, y0 = yBase - h;

  // тень
  ctx.fillStyle = 'rgba(0,0,0,.4)';
  ctx.beginPath(); ctx.ellipse(x0 + w / 2, yBase, w * 0.46, 5, 0, 0, 6.283); ctx.fill();

  // нижняя часть кузова
  rect(x0 + 6, y0 + h * 0.42, w - 12, h * 0.40, '#cdd3db');
  rect(x0 + 6, y0 + h * 0.42, w - 12, 2, '#e2e7ee');
  // верх (кабина) — трапеция
  ctx.fillStyle = '#d7dce4';
  ctx.beginPath();
  ctx.moveTo(x0 + 22, y0 + h * 0.42);
  ctx.lineTo(x0 + 38, y0 + h * 0.10);
  ctx.lineTo(x0 + w - 44, y0 + h * 0.10);
  ctx.lineTo(x0 + w - 18, y0 + h * 0.42);
  ctx.closePath(); ctx.fill();
  // крыша - снег
  ctx.fillStyle = '#eef4ff';
  ctx.fillRect(x0 + 36, y0 + h * 0.06, w - 78, 3);
  // стёкла
  ctx.fillStyle = '#28324a';
  ctx.beginPath();
  ctx.moveTo(x0 + 26, y0 + h * 0.40);
  ctx.lineTo(x0 + 40, y0 + h * 0.14);
  ctx.lineTo(x0 + 60, y0 + h * 0.14);
  ctx.lineTo(x0 + 60, y0 + h * 0.40);
  ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x0 + 64, y0 + h * 0.14);
  ctx.lineTo(x0 + w - 46, y0 + h * 0.14);
  ctx.lineTo(x0 + w - 22, y0 + h * 0.40);
  ctx.lineTo(x0 + 64, y0 + h * 0.40);
  ctx.closePath(); ctx.fill();
  // блик на стекле
  ctx.fillStyle = 'rgba(150,180,225,.22)';
  ctx.fillRect(x0 + 66, y0 + h * 0.16, 18, 3);

  // бампер
  rect(x0 + 2, y0 + h * 0.66, w - 4, h * 0.16, '#b3b9c4');
  rect(x0 + 2, y0 + h * 0.78, w - 4, 2, '#8f96a3');
  // задний фонарь (машина стоит боком-сзади)
  rect(x0 + w - 12, y0 + h * 0.40, 8, h * 0.20, '#d9503c');
  ctx.fillStyle = 'rgba(217,80,60,.4)';
  ctx.fillRect(x0 + w - 10, y0 + h * 0.42, 5, h * 0.16);
  // фары спереди
  rect(x0 + 4, y0 + h * 0.42, 5, h * 0.14, '#ffe7b0');

  // колёса
  for (const wx of [x0 + w * 0.22, x0 + w * 0.80]) {
    ctx.fillStyle = '#151a24';
    ctx.beginPath(); ctx.arc(wx, yBase - 3, 9 * s, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#3f4653';
    ctx.beginPath(); ctx.arc(wx, yBase - 3, 5 * s, 0, 6.283); ctx.fill();
    ctx.fillStyle = '#828a99';
    ctx.beginPath(); ctx.arc(wx, yBase - 3, 2 * s, 0, 6.283); ctx.fill();
    // снег на колесе
    ctx.fillStyle = 'rgba(235,242,255,.75)';
    ctx.fillRect(wx - 7 * s, yBase - 10 * s, 5 * s, 2);
  }
  // снег на бампере
  ctx.fillStyle = '#eef4ff';
  ctx.fillRect(x0 + 4, y0 + h * 0.64, w - 12, 2);
}

function drawBareTree(x, yBase, h) {
  const g = ctx.strokeStyle = '#20263a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x, yBase); ctx.lineTo(x, yBase - h);
  ctx.stroke();
  ctx.lineWidth = 2;
  const branches = (bx, by, ang, len, depth) => {
    if (depth <= 0) return;
    const ex = bx + Math.cos(ang) * len, ey = by + Math.sin(ang) * len;
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(ex, ey); ctx.stroke();
    branches(ex, ey, ang - 0.5, len * 0.7, depth - 1);
    branches(ex, ey, ang + 0.45, len * 0.7, depth - 1);
  };
  for (let i = 0; i < 5; i++) {
    const by = yBase - h + 8 + i * (h / 6);
    branches(x, by, -0.9 - i * 0.12, 22 - i * 2, 3);
    branches(x, by, -2.2 + i * 0.12, 22 - i * 2, 3);
  }
}

function vignette() {
  const g = ctx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 0.95);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(0,0,0,.55)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
