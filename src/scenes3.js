// ===== СЦЕНЫ: ГЛАВЫ VI–XI =====

// --- ночной город: 7 декабря, её дом, тортик ---
defScene('nightcity', {
  enter(o) {
    for (let i = 0; i < 110; i++) G.particles.push(Snow(-20, W + 20));
    G.chars.push(makeChar('y', 96, 258, { h: 108 }));
  },
  draw(dt) {
    vgrad(0, 224, '#080c1c', '#1d2544');
    // звёзды
    for (let i = 0; i < 56; i++) {
      const sx = (i * 89) % W, sy = (i * 37) % 118;
      const a = 0.3 + 0.35 * Math.sin(G.t * 1.5 + i * 0.7);
      ctx.fillStyle = `rgba(212,226,255,${a})`;
      ctx.fillRect(sx, sy, 1, 1);
    }
    // луна
    ctx.fillStyle = 'rgba(222,232,252,.92)';
    ctx.beginPath(); ctx.arc(70, 32, 10, 0, 6.283); ctx.fill();
    const mg = ctx.createRadialGradient(70, 32, 4, 70, 32, 46);
    mg.addColorStop(0, 'rgba(200,218,250,.20)');
    mg.addColorStop(1, 'rgba(160,190,240,0)');
    ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(70, 32, 46, 0, 6.283); ctx.fill();

    // дальние дома
    for (let i = 0; i < 5; i++) {
      const bx = i * 100 - 10, bh = 96 + ((i * 41) % 46);
      rect(bx, 224 - bh, 96, bh, ['#141b2f', '#181f36', '#121930'][i % 3]);
      windowsGrid(bx + 10, 224 - bh + 14, 3, Math.floor((bh - 24) / 22), 6, 8, 18, 14, PAL.win, 0.32, true);
      rect(bx, 224 - bh - 3, 96, 3, 'rgba(220,232,250,.5)');
    }
    // дымка
    ctx.fillStyle = 'rgba(24,32,58,.30)'; ctx.fillRect(0, 90, W, 140);

    // её дом — большой, тёплый
    const fx = 190, fy = 56, fw = 200, fh = 168;
    rect(fx, fy, fw, fh, '#3d4159');
    ctx.fillStyle = 'rgba(0,0,0,.09)';
    for (let y = fy + 4; y < fy + fh; y += 8) {
      ctx.fillRect(fx, y, fw, 1);
      const off = (((y - fy) / 8) | 0) % 2 ? 5 : 0;
      for (let x = fx + 4 + off; x < fx + fw - 2; x += 11) ctx.fillRect(x, y, 1, 8);
    }
    rect(fx - 5, fy - 6, fw + 10, 7, '#4e5369');
    rect(fx - 5, fy - 10, fw + 10, 5, '#e8f0fd');

    // окна
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
      const wx = fx + 22 + c * 62, wy = fy + 16 + r * 36;
      const lit = (r + c) % 3 !== 0;
      if (lit) {
        rect(wx, wy, 26, 28, PAL.win[(r * 2 + c) % PAL.win.length]);
        ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fillRect(wx, wy, 26, 2);
        rect(wx + 12, wy, 1, 28, 'rgba(60,40,20,.45)');
        rect(wx, wy + 13, 26, 1, 'rgba(60,40,20,.45)');
        rect(wx, wy, 5, 28, 'rgba(130,75,45,.4)');
        rect(wx + 21, wy, 5, 28, 'rgba(130,75,45,.4)');
        const gl = ctx.createRadialGradient(wx + 13, wy + 14, 2, wx + 13, wy + 14, 48);
        gl.addColorStop(0, 'rgba(255,200,120,.22)');
        gl.addColorStop(1, 'rgba(255,180,90,0)');
        ctx.fillStyle = gl; ctx.fillRect(wx - 34, wy - 30, 94, 92);
      } else {
        rect(wx, wy, 26, 28, '#1e2538');
      }
      rect(wx - 3, wy + 28, 32, 2, '#525769');
      rect(wx - 3, wy + 26, 32, 2, '#e8f0fd');
    }
    // подъезд
    const dx = fx + 84, dy = fy + 106, dw = 34, dh = 62;
    rect(dx - 6, dy - 6, dw + 12, dh + 6, '#2b2f46');
    rect(dx, dy, dw, dh, '#c7a257');
    ctx.fillStyle = 'rgba(90,60,20,.3)';
    ctx.fillRect(dx + 2, dy + 2, dw / 2 - 3, dh - 4);
    ctx.fillRect(dx + dw / 2 + 1, dy + 2, dw / 2 - 3, dh - 4);
    rect(dx + dw / 2 - 4, dy + 30, 1, 7, '#6a5124');
    rect(dx + dw / 2 + 3, dy + 30, 1, 7, '#6a5124');
    rect(dx - 12, dy - 12, dw + 24, 7, '#525769');
    rect(dx - 12, dy - 15, dw + 24, 4, '#e8f0fd');

    // снег
    rect(0, 224, W, H - 224, '#2d3550');
    rect(0, 224, W, 2, '#cbd8ec');
    ctx.fillStyle = 'rgba(255,255,255,.045)';
    for (let y = 230; y < H; y += 12) ctx.fillRect(0, y, W, 1);
    ctx.fillStyle = '#eaf1fd';
    for (let i = 0; i < 10; i++) {
      ctx.beginPath(); ctx.ellipse(i * 54 + 6, 222 + (i % 3), 30, 4, 0, 0, 6.283); ctx.fill();
    }
    // свет из подъезда
    const dg = ctx.createRadialGradient(dx + dw / 2, 224, 4, dx + dw / 2, 224, 66);
    dg.addColorStop(0, 'rgba(255,210,140,.30)');
    dg.addColorStop(1, 'rgba(255,190,110,0)');
    ctx.fillStyle = dg;
    ctx.beginPath(); ctx.ellipse(dx + dw / 2, 224, 74, 22, 0, 0, 6.283); ctx.fill();

    streetlamp(160, 228, 104);

    // тортик в руках у Яси
    const tx = 96 + 52, ty = 258 - 108 + 52;
    rect(tx - 13, ty, 26, 16, '#f3e2c8');
    rect(tx - 13, ty, 26, 4, '#ffffff');
    rect(tx - 13, ty + 9, 26, 3, '#d9556e');
    rect(tx - 13, ty + 16, 26, 2, '#d8c8ae');
    rect(tx - 11, ty - 5, 22, 5, '#7a4a2a');
    rect(tx - 11, ty - 6, 22, 2, '#f5c76a');
    rect(tx - 1, ty - 13, 2, 8, '#e8e0d0');
    const fl = 0.7 + 0.3 * Math.sin(G.t * 13);
    ctx.fillStyle = `rgba(255,220,140,${fl})`;
    ctx.beginPath(); ctx.ellipse(tx, ty - 16, 2, 3.5, 0, 0, 6.283); ctx.fill();
    const fg = ctx.createRadialGradient(tx, ty - 16, 1, tx, ty - 16, 34);
    fg.addColorStop(0, 'rgba(255,210,130,.35)');
    fg.addColorStop(1, 'rgba(255,190,100,0)');
    ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(tx, ty - 16, 34, 0, 6.283); ctx.fill();

    vignette();
  }
});

// --- январский город: магазины, огни ---
defScene('citywinter', {
  enter(o) {
    for (let i = 0; i < 100; i++) G.particles.push(Snow(-20, W + 20));
    G.chars.push(makeChar('y', 176, 264, { h: 112 }));
    G.chars.push(makeChar('a', 250, 264, { h: 108, flip: true }));
  },
  draw(dt) {
    vgrad(0, 226, '#111830', '#33406b');
    // гирлянды-огоньки поперёк неба
    ctx.strokeStyle = 'rgba(120,140,200,.35)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, 40); ctx.quadraticCurveTo(240, 76, 480, 34);
    ctx.stroke();
    for (let i = 0; i < 22; i++) {
      const t01 = i / 21;
      const x = t01 * W;
      const y = 40 + Math.sin(t01 * Math.PI) * 34 + Math.sin(t01 * Math.PI) * 2;
      const a = 0.5 + 0.45 * Math.sin(G.t * 3 + i);
      ctx.fillStyle = `rgba(255,${190 + (i % 3) * 20},${120 + (i % 2) * 60},${a})`;
      ctx.fillRect(x | 0, y | 0, 2, 2);
    }

    // витрины магазинов
    const shops = [
      { x: -6, w: 150, c: '#2a3350', name: 'ЗОЛОТОЕ ЯБЛОКО', wc: '#ffe0a0' },
      { x: 152, w: 140, c: '#25304c', name: 'ЛЕОНАРДО', wc: '#ffd080' },
      { x: 300, w: 190, c: '#2c3452', name: 'КОФЕЙНЯ', wc: '#ffcf85' },
    ];
    for (const s of shops) {
      rect(s.x, 92, s.w, 138, s.c);
      rect(s.x, 92, s.w, 4, '#e8f0fd');
      // витрина
      const vx = s.x + 12, vy = 118, vw = s.w - 24, vh = 68;
      const vg = ctx.createLinearGradient(vx, vy, vx, vy + vh);
      vg.addColorStop(0, s.wc);
      vg.addColorStop(1, 'rgba(255,190,110,.55)');
      ctx.fillStyle = vg; ctx.fillRect(vx, vy, vw, vh);
      // силуэты внутри витрины
      ctx.fillStyle = 'rgba(80,50,25,.25)';
      for (let i = 0; i < 4; i++) ctx.fillRect(vx + 10 + i * (vw / 4), vy + vh - 26, 10, 26);
      // рама витрины
      ctx.strokeStyle = 'rgba(40,25,15,.55)';
      ctx.lineWidth = 2;
      ctx.strokeRect(vx, vy, vw, vh);
      // отражения
      ctx.fillStyle = 'rgba(255,255,255,.18)';
      ctx.beginPath();
      ctx.moveTo(vx + 6, vy + vh); ctx.lineTo(vx + 32, vy); ctx.lineTo(vx + 46, vy); ctx.lineTo(vx + 20, vy + vh);
      ctx.closePath(); ctx.fill();
      // свет на снег
      const lg = ctx.createRadialGradient(s.x + s.w / 2, 232, 6, s.x + s.w / 2, 232, 96);
      lg.addColorStop(0, 'rgba(255,205,130,.26)');
      lg.addColorStop(1, 'rgba(255,185,100,0)');
      ctx.fillStyle = lg; ctx.fillRect(s.x - 20, 190, s.w + 40, 66);
      // вывеска
      rect(s.x + 10, 100, s.w - 20, 14, '#1a1f30');
      ctx.fillStyle = '#ffd98a';
      ctx.font = 'bold 9px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(s.name, s.x + s.w / 2, 110);
      ctx.textAlign = 'left';
    }
    // козырёк-снег
    for (const s of shops) rect(s.x + 6, 114, s.w - 12, 3, '#eaf1fd');

    // тротуар
    rect(0, 230, W, H - 230, '#333c58');
    rect(0, 230, W, 2, '#ccd9ed');
    ctx.fillStyle = 'rgba(255,255,255,.05)';
    for (let y = 236; y < H; y += 11) ctx.fillRect(0, y, W, 1);
    for (let x = 0; x < W; x += 24) ctx.fillRect(x, 232, 1, H - 232);
    ctx.fillStyle = '#eaf1fd';
    for (let i = 0; i < 10; i++) {
      ctx.beginPath(); ctx.ellipse(i * 52 + 6, 228 + (i % 3), 28, 4, 0, 0, 6.283); ctx.fill();
    }
    // отражения огней на снегу
    ctx.fillStyle = 'rgba(255,200,120,.08)';
    for (let i = 0; i < 14; i++) {
      const x = i * 34 + 8;
      ctx.fillRect(x, 236, 10, 2 + (i % 3) * 2);
    }

    // ёлочные гирлянды на фонаре
    streetlamp(240, 234, 96);
    vignette();
  }
});

// --- море, закат, лето ---
defScene('sea', {
  enter(o) {
    G.chars.push(makeChar('y', 186, 208, { h: 92 }));
    G.chars.push(makeChar('a', 246, 208, { h: 88, flip: true }));
    // чайки
    for (let i = 0; i < 3; i++) G.particles.push({ type: 'bird', x: rnd(0, W), y: rnd(30, 90), ph: rnd(0, 6.28), sp: rnd(10, 20) });
  },
  draw(dt) {
    // небо — закат
    const g = ctx.createLinearGradient(0, 0, 0, 150);
    g.addColorStop(0, '#2b2350');
    g.addColorStop(0.35, '#7a3d63');
    g.addColorStop(0.68, '#d9744f');
    g.addColorStop(1, '#f6bb72');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, 150);

    // солнце
    const sunY = 126, sunX = 300;
    const sg = ctx.createRadialGradient(sunX, sunY, 6, sunX, sunY, 70);
    sg.addColorStop(0, 'rgba(255,238,190,.95)');
    sg.addColorStop(0.35, 'rgba(255,205,120,.55)');
    sg.addColorStop(1, 'rgba(255,170,90,0)');
    ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(sunX, sunY, 70, 0, 6.283); ctx.fill();
    ctx.fillStyle = 'rgba(255,244,214,.96)';
    ctx.beginPath(); ctx.arc(sunX, sunY, 16, 0, 6.283); ctx.fill();

    // облака-полосы
    for (let i = 0; i < 6; i++) {
      const cy = 34 + i * 17;
      const a = 0.10 + (i % 3) * 0.05;
      ctx.fillStyle = `rgba(255,190,150,${a})`;
      const ox = Math.sin(G.t * 0.14 + i) * 12;
      ctx.beginPath();
      ctx.ellipse(((i * 130 + ox) % (W + 200)) - 100, cy, 90, 5, 0, 0, 6.283);
      ctx.fill();
    }

    // море
    const sea = ctx.createLinearGradient(0, 150, 0, H);
    sea.addColorStop(0, '#c9765c');
    sea.addColorStop(0.25, '#7a5a7e');
    sea.addColorStop(1, '#27355c');
    ctx.fillStyle = sea; ctx.fillRect(0, 150, W, H - 150);

    // блик солнца на воде
    for (let i = 0; i < 26; i++) {
      const y = 152 + i * 4.6;
      const w = 30 - i * 0.9 + Math.sin(G.t * 1.6 + i * 0.7) * 6;
      if (w <= 0) continue;
      ctx.fillStyle = `rgba(255,226,170,${0.35 - i * 0.011})`;
      ctx.fillRect(sunX - w / 2 + Math.sin(G.t + i) * 3, y, w, 2);
    }
    // волны
    ctx.strokeStyle = 'rgba(255,220,200,.16)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 12; i++) {
      const y = 160 + i * 9;
      ctx.beginPath();
      for (let x = 0; x <= W; x += 8) {
        const yy = y + Math.sin(x * 0.06 + G.t * 1.2 + i) * 1.6;
        x === 0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy);
      }
      ctx.stroke();
    }

    // берег
    ctx.fillStyle = '#e8cfa4';
    ctx.beginPath();
    ctx.moveTo(0, 232);
    ctx.lineTo(W, 222);
    ctx.lineTo(W, H); ctx.lineTo(0, H);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#d6b98a';
    ctx.beginPath();
    ctx.moveTo(0, 240);
    ctx.lineTo(W, 230);
    ctx.lineTo(W, H); ctx.lineTo(0, H);
    ctx.closePath(); ctx.fill();
    // крупинки песка
    ctx.fillStyle = 'rgba(150,120,80,.25)';
    for (let i = 0; i < 120; i++) {
      const px = (i * 61) % W, py = 236 + (i * 23) % (H - 236);
      ctx.fillRect(px, py, 1, 1);
    }
    // пенка у кромки
    ctx.fillStyle = 'rgba(255,248,235,.55)';
    for (let i = 0; i < 16; i++) {
      const x = i * 32 + Math.sin(G.t * 1.1 + i) * 8;
      ctx.beginPath();
      ctx.ellipse(x, 231 + Math.sin(G.t + i) * 1.5, 16, 2, 0, 0, 6.283);
      ctx.fill();
    }

    // чайки
    for (const b of G.particles) {
      if (b.type !== 'bird') continue;
      const flap = Math.sin(G.t * 6 + b.ph) * 2;
      ctx.strokeStyle = 'rgba(60,45,55,.7)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(b.x - 4, b.y + flap);
      ctx.quadraticCurveTo(b.x - 2, b.y - 2, b.x, b.y);
      ctx.quadraticCurveTo(b.x + 2, b.y - 2, b.x + 4, b.y + flap);
      ctx.stroke();
    }

    // виньетка тёплая
    const vg = ctx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 1.0);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, 'rgba(30,10,40,.45)');
    ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  }
});

// --- поезд: купе, окно, вахтовики ---
defScene('train', {
  enter(o) {
    G.chars.push(makeChar('y', 66, 254, { h: 104 }));
    for (let i = 0; i < 30; i++) {
      G.particles.push({ type: 'snow', x: rnd(0, W), y: rnd(0, H), vy: rnd(6, 16), vx: rnd(-4, 4), s: 1, ph: rnd(0, 6.28) });
    }
  },
  draw(dt) {
    // купе
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#5b4632'); bg.addColorStop(0.55, '#3f3022'); bg.addColorStop(1, '#2a1e15');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    // обшивка
    ctx.fillStyle = 'rgba(0,0,0,.14)';
    for (let y = 10; y < H; y += 26) ctx.fillRect(0, y, W, 1);
    for (let x = 0; x < W; x += 34) ctx.fillRect(x, 0, 1, H);

    // окно
    const wx = 250, wy = 34, ww = 150, wh = 92;
    rect(wx - 5, wy - 5, ww + 10, wh + 10, '#3a2c1e');
    rect(wx, wy, ww, wh, '#0d1524');
    // пейзаж за окном — прокрутка
    const scroll = G.t * 46;
    // небо
    const sg = ctx.createLinearGradient(0, wy, 0, wy + wh);
    sg.addColorStop(0, '#16223a'); sg.addColorStop(1, '#3d4a6b');
    ctx.fillStyle = sg; ctx.fillRect(wx, wy, ww, wh);
    // горы/сосны
    for (let i = 0; i < 20; i++) {
      const tx = wx + ((i * 26 - scroll) % (ww + 30) + ww + 30) % (ww + 30) - 15;
      const th = 22 + ((i * 17) % 20);
      ctx.fillStyle = '#0f1d26';
      ctx.beginPath();
      ctx.moveTo(tx, wy + wh - 12);
      ctx.lineTo(tx + 9, wy + wh - 12 - th);
      ctx.lineTo(tx + 18, wy + wh - 12);
      ctx.closePath(); ctx.fill();
    }
    // земля
    ctx.fillStyle = '#e8eefb'; ctx.fillRect(wx, wy + wh - 12, ww, 12);
    // снег за окном
    ctx.fillStyle = 'rgba(235,242,255,.8)';
    for (let i = 0; i < 26; i++) {
      const sx = wx + ((i * 31 + scroll * 1.6) % ww);
      const sy = wy + ((i * 47 + G.t * 60) % wh);
      ctx.fillRect(sx | 0, sy | 0, 1, 1);
    }
    // рама
    rect(wx + ww / 2 - 1, wy, 2, wh, '#3a2c1e');
    rect(wx, wy + wh / 2 - 1, ww, 2, '#3a2c1e');
    // шторка
    ctx.fillStyle = 'rgba(150,120,80,.55)';
    ctx.beginPath();
    ctx.moveTo(wx, wy); ctx.lineTo(wx + 20, wy);
    ctx.quadraticCurveTo(wx + 8, wy + wh / 2, wx + 26, wy + wh);
    ctx.lineTo(wx, wy + wh); ctx.closePath(); ctx.fill();

    // верхняя полка
    rect(0, 0, W, 26, '#4a3a28');
    rect(0, 24, W, 4, '#6b5438');
    rect(16, 8, 130, 18, '#d8d0bc');
    rect(20, 11, 120, 4, '#eee6d2');
    rect(340, 8, 130, 18, '#d8d0bc');
    rect(344, 11, 120, 4, '#eee6d2');

    // нижние полки-диваны
    rect(0, 176, W, 94, '#4a3826');
    rect(0, 176, W, 4, '#6b5438');
    // бельё
    rect(14, 186, 140, 30, '#d8d0bc');
    rect(20, 190, 128, 8, '#eee6d2');
    rect(326, 186, 140, 30, '#d8d0bc');
    rect(332, 190, 128, 8, '#eee6d2');

    // стол у окна
    rect(228, 148, 194, 10, '#7d6044');
    rect(228, 158, 194, 4, '#5c4630');
    // бутылка самогона и стаканчики
    rect(300, 128, 9, 20, 'rgba(210,220,210,.7)');
    rect(302, 124, 5, 5, '#8a9a8a');
    rect(310, 136, 12, 3, '#c8c0a8');
    rect(324, 136, 12, 3, '#c8c0a8');
    // карты на столе
    for (let i = 0; i < 3; i++) {
      ctx.save();
      ctx.translate(340 + i * 14, 142);
      ctx.rotate((i - 1) * 0.14);
      rect(-6, -9, 12, 17, '#f4f0e2');
      ctx.restore();
    }
    // кружки
    rect(246, 136, 8, 9, '#d8d0bc');
    rect(254, 139, 3, 4, '#d8d0bc');

    // вахтовики (силуэты)
    drawBlob(60, 244, 74, '#3a4a5a', '#2c3a48');
    drawBlob(150, 244, 70, '#4a4038', '#382f28');

    vignette();
  }
});

function drawBlob(x, yBase, h, c0, c1) {
  const w = h * 0.5;
  rect(x - w / 2, yBase - h * 0.62, w, h * 0.62, c0);
  rect(x - w / 2, yBase - h * 0.62, w, 3, c1);
  ctx.fillStyle = '#d6a37f';
  ctx.beginPath(); ctx.arc(x, yBase - h * 0.74, w * 0.36, 0, 6.283); ctx.fill();
  ctx.fillStyle = '#2a2018';
  ctx.beginPath(); ctx.arc(x, yBase - h * 0.80, w * 0.36, Math.PI, 6.283); ctx.fill();
}

// --- армия: казарма ночью ---
defScene('army', {
  enter(o) {
    G.chars.push(makeChar('y', 82, 252, { h: 108 }));
    for (let i = 0; i < 40; i++) {
      G.particles.push({ type: 'dust', x: rnd(0, W), y: rnd(20, H), ph: rnd(0, 6.28), sp: rnd(2, 8) });
    }
  },
  draw(dt) {
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#101a1a'); bg.addColorStop(1, '#26302c');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    // стены
    rect(0, 0, W, 196, 'rgba(60,80,70,.18)');
    ctx.fillStyle = 'rgba(0,0,0,.12)';
    for (let y = 0; y < 196; y += 24) ctx.fillRect(0, y, W, 1);

    // окно с лунным светом
    const wx = 306, wy = 34, ww = 120, wh = 86;
    rect(wx - 5, wy - 5, ww + 10, wh + 10, '#1c2624');
    rect(wx, wy, ww, wh, '#16233a');
    // снег и луна
    ctx.fillStyle = 'rgba(224,234,252,.9)';
    ctx.beginPath(); ctx.arc(wx + 88, wy + 22, 8, 0, 6.283); ctx.fill();
    ctx.fillStyle = 'rgba(235,242,255,.7)';
    for (let i = 0; i < 30; i++) {
      const sx = wx + ((i * 37 + G.t * 20) % ww);
      const sy = wy + ((i * 29 + G.t * 38) % wh);
      ctx.fillRect(sx | 0, sy | 0, 1, 1);
    }
    // рама
    rect(wx + ww / 2 - 1, wy, 2, wh, '#1c2624');
    rect(wx, wy + wh / 2 - 1, ww, 2, '#1c2624');
    // свет на пол
    const lg = ctx.createRadialGradient(wx + ww / 2, 196, 8, wx + ww / 2, 196, 150);
    lg.addColorStop(0, 'rgba(160,190,230,.16)');
    lg.addColorStop(1, 'rgba(140,170,220,0)');
    ctx.fillStyle = lg; ctx.fillRect(wx - 90, 150, ww + 180, 110);

    // койка слева
    rect(14, 168, 190, 12, '#4a4038');
    rect(18, 150, 178, 20, '#d8d0bc');
    rect(24, 154, 80, 8, '#eee6d2');
    rect(16, 126, 6, 44, '#3c342c');
    rect(196, 126, 6, 44, '#3c342c');
    rect(16, 126, 186, 4, '#4a4038');

    // тумбочка
    rect(216, 156, 52, 50, '#3a322a');
    rect(216, 156, 52, 3, '#4e4438');
    rect(220, 162, 44, 18, '#423830');

    // пол
    rect(0, 196, W, H - 196, '#2b3230');
    rect(0, 196, W, 2, 'rgba(150,180,170,.20)');
    ctx.fillStyle = 'rgba(0,0,0,.14)';
    for (let y = 204; y < H; y += 12) ctx.fillRect(0, y, W, 1);

    // пылинки в луче
    for (const p of G.particles) {
      if (p.type !== 'dust') continue;
      const a = 0.12 + 0.12 * Math.sin(G.t * 1.6 + p.ph);
      ctx.fillStyle = `rgba(220,235,255,${a})`;
      ctx.fillRect(p.x | 0, p.y | 0, 1, 1);
    }

    vignette();
  }
});
