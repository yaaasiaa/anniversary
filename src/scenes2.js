// ===== ДОПОЛНИТЕЛЬНЫЕ СЦЕНЫ =====

// --- квартира: диван, светильник-закат, ватман на стене ---
defScene('flat', {
  enter(o) {
    G.chars.push(makeChar('y', 150, 232, { h: 104 }));
    G.chars.push(makeChar('a', 250, 232, { h: 100, flip: true }));
    // тёплые пылинки
    for (let i = 0; i < 26; i++) {
      G.particles.push({
        type: 'snow', x: rnd(0, W), y: rnd(0, H),
        vy: rnd(-6, -1), vx: rnd(-4, 4), s: 1, ph: rnd(0, 6.28), dust: true
      });
    }
  },
  draw(dt) {
    // стена с обоями
    vgrad(0, 200, '#4b3a2c', '#3a2b20');
    // пол
    rect(0, 200, W, H - 200, '#2a1d14');
    ctx.fillStyle = 'rgba(0,0,0,.25)';
    for (let y = 204; y < H; y += 9) ctx.fillRect(0, y, W, 1);

    // обои — газетный узор (как на фото)
    ctx.fillStyle = 'rgba(200,170,130,.05)';
    for (let y = 8; y < 200; y += 22) {
      for (let x = (y % 44 === 8 ? 0 : 40); x < W; x += 80) {
        ctx.fillRect(x, y, 34, 1);
        ctx.fillRect(x, y + 3, 26, 1);
        ctx.fillRect(x + 4, y + 6, 30, 1);
        ctx.fillRect(x, y + 9, 20, 1);
      }
    }

    // светильник-закат: тёплое пятно на стене
    const sx = 300, sy = 90;
    const glow = ctx.createRadialGradient(sx, sy, 8, sx, sy, 140);
    glow.addColorStop(0, 'rgba(255,150,60,.30)');
    glow.addColorStop(0.45, 'rgba(255,120,50,.13)');
    glow.addColorStop(1, 'rgba(255,110,40,0)');
    ctx.fillStyle = glow; ctx.fillRect(0, 0, W, 210);

    // ватман на стене
    const px = 296, py = 40, pw = 78, ph = 92;
    ctx.save();
    ctx.translate(px + pw / 2, py + ph / 2);
    ctx.rotate(0.02);
    rect(-pw / 2, -ph / 2, pw, ph, '#f5efdd');
    rect(-pw / 2, -ph / 2, pw, ph, 'rgba(255,200,120,.20)');
    // кнопки
    rect(-pw / 2 + 3, -ph / 2 + 3, 3, 3, '#c9c2b2');
    rect(pw / 2 - 6, -ph / 2 + 3, 3, 3, '#c9c2b2');
    // мелкие рисунки гостей
    ctx.strokeStyle = 'rgba(90,80,70,.45)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.arc(-pw / 2 + 12 + i * 13, -ph / 2 + 16 + (i % 2) * 8, 4, 0, 6.283);
      ctx.stroke();
    }
    // и большой котёнок, нарисованный ею
    const cx0 = 0, cy0 = 10;
    ctx.strokeStyle = 'rgba(120,105,90,.8)';
    ctx.lineWidth = 2;
    // тело
    ctx.beginPath(); ctx.ellipse(cx0, cy0 + 12, 16, 12, 0, 0, 6.283); ctx.stroke();
    // голова
    ctx.beginPath(); ctx.arc(cx0 + 13, cy0 - 2, 9, 0, 6.283); ctx.stroke();
    // уши
    ctx.beginPath(); ctx.moveTo(cx0 + 7, cy0 - 8); ctx.lineTo(cx0 + 9, cy0 - 16); ctx.lineTo(cx0 + 13, cy0 - 9); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx0 + 16, cy0 - 9); ctx.lineTo(cx0 + 21, cy0 - 15); ctx.lineTo(cx0 + 22, cy0 - 7); ctx.stroke();
    // хвост
    ctx.beginPath(); ctx.moveTo(cx0 - 15, cy0 + 10); ctx.quadraticCurveTo(cx0 - 26, cy0 + 4, cx0 - 22, cy0 - 4); ctx.stroke();
    // глаза
    ctx.fillStyle = 'rgba(90,75,60,.9)';
    ctx.fillRect(cx0 + 11, cy0 - 3, 2, 2);
    ctx.fillRect(cx0 + 17, cy0 - 3, 2, 2);
    ctx.restore();

    // комод слева
    rect(20, 130, 92, 72, '#3a2a1e');
    rect(20, 130, 92, 3, '#4d3928');
    for (let i = 0; i < 3; i++) {
      rect(24, 138 + i * 22, 84, 18, '#43301f');
      rect(24, 138 + i * 22, 84, 1, '#553d29');
      rect(60, 146 + i * 22, 12, 2, '#c8a86a');
    }
    // на комоде — светильник
    rect(70, 112, 4, 18, '#241a12');
    rect(62, 104, 20, 10, '#5a4230');
    rect(64, 106, 16, 7, '#ffd28a');
    ctx.fillStyle = 'rgba(255,200,120,.5)';
    ctx.beginPath(); ctx.ellipse(72, 108, 26, 20, 0, 0, 6.283); ctx.fill();

    // диван
    const dx = 120, dy = 176, dw = 220, dh = 52;
    rect(dx, dy, dw, dh, '#5b4a6b');
    rect(dx, dy, dw, 10, '#6b587d');
    rect(dx - 8, dy + 6, 16, dh - 6, '#4d3e5c');
    rect(dx + dw - 8, dy + 6, 16, dh - 6, '#4d3e5c');
    // подушки
    rect(dx + 12, dy + 12, 40, 26, '#4a3d58');
    rect(dx + dw - 52, dy + 12, 40, 26, '#4a3d58');
    // тень под диваном
    rect(dx - 4, dy + dh, dw + 8, 4, 'rgba(0,0,0,.4)');

    // окно с улицей
    rect(386, 52, 70, 76, '#141a2c');
    rect(386, 52, 70, 76, 'rgba(40,60,110,.5)');
    rect(388, 54, 66, 72, '#1b2338');
    // окна напротив
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
      if ((r + c) % 2 === 0) rect(392 + c * 22, 58 + r * 17, 10, 9, '#ffce7e');
    }
    // снег за окном
    ctx.fillStyle = 'rgba(230,240,255,.7)';
    for (let i = 0; i < 14; i++) {
      const sx2 = 388 + ((i * 37 + G.t * 12) % 64);
      const sy2 = 56 + ((i * 53 + G.t * 26) % 68);
      ctx.fillRect(sx2 | 0, sy2 | 0, 1, 1);
    }
    // рама
    rect(384, 50, 74, 3, '#3a2b20');
    rect(384, 50, 3, 80, '#3a2b20');
    rect(455, 50, 3, 80, '#3a2b20');
    rect(384, 127, 74, 3, '#3a2b20');
    rect(420, 52, 2, 74, '#3a2b20');
    rect(386, 88, 70, 2, '#3a2b20');

    vignette();
  }
});

// --- зимняя улица: три квартала ---
defScene('winterstreet', {
  enter(o) {
    G.chars.push(makeChar('y', 150, 250, { h: 100 }));
    G.chars.push(makeChar('a', 200, 250, { h: 96, flip: true }));
    for (let i = 0; i < 90; i++) G.particles.push(Snow(-20, W + 20));
  },
  draw(dt) {
    vgrad(0, 190, '#0d1226', '#222b4a');
    // дома в перспективе
    const houses = [
      { x: -10, y: 80, w: 90, h: 120, c: '#1c2338' },
      { x: 80, y: 60, w: 110, h: 140, c: '#232b44' },
      { x: 190, y: 90, w: 100, h: 110, c: '#1a2134' },
      { x: 290, y: 55, w: 120, h: 145, c: '#262f4a' },
      { x: 410, y: 85, w: 90, h: 115, c: '#1d2437' },
    ];
    for (const h of houses) {
      rect(h.x, h.y, h.w, h.h, h.c);
      rect(h.x, h.y, h.w, 3, '#dde7f7');
      const cols = Math.floor(h.w / 26), rows = Math.floor(h.h / 28);
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const wx = h.x + 12 + c * 24, wy = h.y + 14 + r * 26;
        const lit = (r * 7 + c * 11 + h.x) % 3 !== 0;
        if (lit) {
          rect(wx, wy, 14, 16, PAL.win[(r + c) % 4]);
          ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(wx, wy, 14, 2);
          const g2 = ctx.createRadialGradient(wx + 7, wy + 8, 2, wx + 7, wy + 8, 26);
          g2.addColorStop(0, 'rgba(255,190,110,.20)');
          g2.addColorStop(1, 'rgba(255,180,90,0)');
          ctx.fillStyle = g2; ctx.fillRect(wx - 20, wy - 18, 54, 54);
        } else {
          rect(wx, wy, 14, 16, '#111726');
        }
      }
    }
    // дорога
    rect(0, 190, W, H - 190, '#39415c');
    rect(0, 190, W, 2, '#cdd9ec');
    // тротуар плитка
    ctx.fillStyle = 'rgba(255,255,255,.05)';
    for (let y = 196; y < H; y += 11) ctx.fillRect(0, y, W, 1);
    for (let x = 0; x < W; x += 22) ctx.fillRect(x, 192, 1, H - 192);
    // снег
    ctx.fillStyle = '#e9f0fc';
    ctx.beginPath(); ctx.ellipse(240, 189, 260, 5, 0, 0, 6.283); ctx.fill();

    // фонари
    streetlamp(70, 200, 84);
    streetlamp(250, 200, 84);
    streetlamp(420, 200, 84);

    // поворот направо (указатель)
    rect(300, 176, 3, 24, '#1a1f2e');
    rect(303, 178, 34, 3, '#1a1f2e');

    vignette();
  }
});
