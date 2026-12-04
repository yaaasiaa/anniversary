// ===== ПЕРСОНАЖИ: пиксель-арт v2 (40x64) =====

const SPR_W = 40, SPR_H = 64;

const C = {
  out: '#1a1116',
  skinY: '#eebd94', skinYs: '#cd9970', skinYl: '#f7d3b0',
  skinA: '#f2c9a4', skinAs: '#d3a37e', skinAl: '#fbe0c6',
  hairY: '#c68d43', hairYd: '#96662c', hairYl: '#e2b469',
  hairA: '#3b2419', hairAd: '#25150e', hairAl: '#5a3a27',
  white: '#f4f2ec', whiteD: '#d3d0c7', whiteL: '#fbfaf6',
  red: '#c33a3a', redD: '#8f2626',
  navy: '#22335f', navyD: '#16233f',
  jeans: '#252a35', jeansD: '#171a22', jeansL: '#353c4c',
  shoe: '#f6f5f0', shoeD: '#c6c3b9',
  hood: '#2a2a30', hoodD: '#1a1a1f', hoodL: '#3d3d46',
  cargo: '#e6d6b6', cargoD: '#c4b190', cargoL: '#f4e9d4',
  sneaker: '#f2e9d6', sneakerD: '#c9bda4',
  eyeY: '#4a3524', eyeA: '#2c211a',
  mouth: '#b06a62',
  blush: '#e8a08c',
};

function newSprite() {
  const c = document.createElement('canvas');
  c.width = SPR_W; c.height = SPR_H;
  const g = c.getContext('2d');
  g.imageSmoothingEnabled = false;
  return { c, g };
}

function P(g, x, y, col) { g.fillStyle = col; g.fillRect(x, y, 1, 1); }
function R(g, x, y, w, h, col) { g.fillStyle = col; g.fillRect(x, y, w, h); }

// ---------- ЯСЯ ----------
function drawYaroslav() {
  const { c, g } = newSprite();

  // === БОТИНКИ === (y 58-63)
  R(g, 10, 58, 8, 5, C.white);
  R(g, 22, 58, 8, 5, C.white);
  R(g, 10, 62, 8, 1, C.shoeD);
  R(g, 22, 62, 8, 1, C.shoeD);
  R(g, 10, 58, 8, 1, C.whiteL);
  R(g, 22, 58, 8, 1, C.whiteL);
  R(g, 9, 62, 10, 1, '#b9b6ac');
  R(g, 21, 62, 10, 1, '#b9b6ac');

  // === НОГИ: джинсы === (y 42-58)
  R(g, 11, 42, 8, 17, C.jeans);
  R(g, 21, 42, 8, 17, C.jeans);
  R(g, 11, 42, 1, 17, C.jeansD);
  R(g, 28, 42, 1, 17, C.jeansD);
  R(g, 13, 43, 1, 14, C.jeansL);
  R(g, 23, 43, 1, 14, C.jeansL);
  R(g, 19, 42, 2, 17, C.jeansD);
  R(g, 11, 56, 8, 2, C.jeansD);
  R(g, 21, 56, 8, 2, C.jeansD);

  // === КОРПУС: олимпийка === (y 24-43)
  // белый верх
  R(g, 10, 24, 20, 19, C.white);
  // красная грудь
  R(g, 10, 30, 20, 8, C.red);
  R(g, 10, 37, 20, 1, C.redD);
  // синий низ
  R(g, 10, 38, 20, 5, C.navy);
  // синие рукава-вставки по бокам верха
  R(g, 10, 24, 2, 6, C.navy);
  R(g, 28, 24, 2, 6, C.navy);
  // молния
  R(g, 19, 24, 2, 19, C.navyD);
  R(g, 19, 24, 1, 19, '#334a7d');
  // воротник-стойка
  R(g, 14, 22, 12, 3, C.navy);
  R(g, 14, 22, 12, 1, '#334a7d');
  // тени по краям
  R(g, 10, 24, 1, 19, C.whiteD);
  R(g, 29, 24, 1, 19, C.whiteD);

  // === РУКИ ===
  // левый рукав
  R(g, 6, 25, 4, 14, C.navy);
  R(g, 6, 25, 1, 14, C.navyD);
  R(g, 6, 25, 4, 2, C.navy);
  // манжеты
  R(g, 6, 37, 4, 2, C.white);
  // кисти
  R(g, 7, 39, 3, 4, C.skinY);
  R(g, 7, 42, 3, 1, C.skinYs);
  // правый рукав
  R(g, 30, 25, 4, 14, C.navy);
  R(g, 33, 25, 1, 14, C.navyD);
  R(g, 30, 37, 4, 2, C.white);
  R(g, 30, 39, 3, 4, C.skinY);
  R(g, 30, 42, 3, 1, C.skinYs);
  // плечи
  R(g, 8, 24, 2, 3, C.white);
  R(g, 30, 24, 2, 3, C.white);

  // === ГОЛОВА === (y 8-23)
  // шея
  R(g, 17, 20, 6, 3, C.skinYs);
  // лицо
  R(g, 12, 9, 16, 14, C.skinY);
  // скругление
  R(g, 12, 9, 2, 1, C.skinYs);
  R(g, 26, 9, 2, 1, C.skinYs);
  R(g, 12, 22, 2, 1, C.skinYs);
  R(g, 26, 22, 2, 1, C.skinYs);
  // блик на щеке
  R(g, 13, 15, 2, 3, C.skinYl);

  // === ВОЛОСЫ: волнистые светлые === (y 3-13)
  R(g, 11, 4, 18, 7, C.hairY);
  R(g, 10, 7, 2, 6, C.hairY);
  R(g, 28, 7, 2, 6, C.hairY);
  // объём сверху
  R(g, 13, 2, 5, 3, C.hairY);
  R(g, 18, 1, 4, 3, C.hairY);
  R(g, 22, 2, 5, 3, C.hairY);
  // кудри-локоны
  R(g, 10, 4, 3, 2, C.hairY);
  R(g, 27, 4, 3, 2, C.hairY);
  R(g, 12, 1, 2, 2, C.hairYd);
  R(g, 24, 1, 2, 2, C.hairYl);
  // блики
  R(g, 14, 3, 3, 1, C.hairYl);
  R(g, 20, 2, 3, 1, C.hairYl);
  R(g, 25, 4, 2, 1, C.hairYl);
  // тени
  R(g, 10, 11, 1, 2, C.hairYd);
  R(g, 29, 11, 1, 2, C.hairYd);
  R(g, 11, 12, 1, 1, C.hairYd);
  R(g, 28, 12, 1, 1, C.hairYd);
  // чёлка — пряди
  R(g, 13, 10, 3, 2, C.hairY);
  R(g, 17, 10, 3, 2, C.hairY);
  R(g, 22, 10, 3, 2, C.hairY);
  R(g, 13, 11, 1, 1, C.hairYd);
  R(g, 21, 11, 1, 1, C.hairYd);

  // === ОЧКИ ===
  const gx1 = 13, gx2 = 22, gy = 13;
  // оправа
  R(g, gx1, gy, 6, 1, '#8a7256');
  R(g, gx1, gy + 4, 6, 1, '#8a7256');
  R(g, gx1, gy, 1, 5, '#8a7256');
  R(g, gx1 + 5, gy, 1, 5, '#8a7256');
  R(g, gx2, gy, 6, 1, '#8a7256');
  R(g, gx2, gy + 4, 6, 1, '#8a7256');
  R(g, gx2, gy, 1, 5, '#8a7256');
  R(g, gx2 + 5, gy, 1, 5, '#8a7256');
  // переносица
  R(g, gx1 + 6, gy + 1, gx2 - gx1 - 6, 1, '#8a7256');
  // дужки
  R(g, gx1 - 1, gy + 1, 1, 1, '#8a7256');
  R(g, gx2 + 6, gy + 1, 1, 1, '#8a7256');
  // линзы
  R(g, gx1 + 1, gy + 1, 4, 3, '#f4efe4');
  R(g, gx2 + 1, gy + 1, 4, 3, '#f4efe4');
  // зрачки
  R(g, gx1 + 2, gy + 1, 2, 2, C.eyeY);
  R(g, gx2 + 2, gy + 1, 2, 2, C.eyeY);
  R(g, gx1 + 2, gy + 1, 1, 1, '#1a1210');
  R(g, gx2 + 2, gy + 1, 1, 1, '#1a1210');
  // блики на линзах
  P(g, gx1 + 1, gy + 1, '#ffffff');
  P(g, gx2 + 1, gy + 1, '#ffffff');

  // брови над оправой
  R(g, gx1 + 1, gy - 2, 4, 1, C.hairYd);
  R(g, gx2 + 1, gy - 2, 4, 1, C.hairYd);
  // нос
  P(g, 19, 17, C.skinYs);
  P(g, 20, 17, C.skinYs);
  // рот — лёгкая улыбка
  R(g, 17, 19, 6, 1, C.mouth);
  P(g, 17, 19, C.skinYs);
  P(g, 22, 19, C.skinYs);
  // румянец
  R(g, 13, 18, 2, 1, 'rgba(230,150,130,.5)');
  R(g, 25, 18, 2, 1, 'rgba(230,150,130,.5)');
  // уши
  R(g, 11, 15, 1, 3, C.skinYs);
  R(g, 28, 15, 1, 3, C.skinYs);

  outlineSprite(c, C.out, 1);
  return c;
}

// ---------- АДЕЛЯ ----------
function drawAdelya() {
  const { c, g } = newSprite();

  // === КРОССОВКИ === (y 57-63)
  R(g, 10, 57, 8, 5, C.sneaker);
  R(g, 22, 57, 8, 5, C.sneaker);
  R(g, 10, 61, 8, 1, C.sneakerD);
  R(g, 22, 61, 8, 1, C.sneakerD);
  R(g, 9, 61, 10, 1, '#b5a88f');
  R(g, 21, 61, 10, 1, '#b5a88f');
  // шнурки / полоски
  R(g, 11, 58, 3, 1, '#d8ccb4');
  R(g, 23, 58, 3, 1, '#d8ccb4');
  R(g, 11, 59, 2, 1, '#c4b79c');
  R(g, 23, 59, 2, 1, '#c4b79c');

  // === КАРГО-ШТАНЫ (широкие) === (y 38-57)
  R(g, 9, 38, 10, 19, C.cargo);
  R(g, 21, 38, 10, 19, C.cargo);
  // тени по бокам
  R(g, 9, 38, 1, 19, C.cargoD);
  R(g, 30, 38, 1, 19, C.cargoD);
  // блики
  R(g, 11, 39, 1, 16, C.cargoL);
  R(g, 23, 39, 1, 16, C.cargoL);
  // центральный шов
  R(g, 19, 38, 2, 19, C.cargoD);
  // боковые карманы
  R(g, 9, 46, 3, 4, C.cargoD);
  R(g, 28, 46, 3, 4, C.cargoD);
  R(g, 9, 46, 3, 1, C.cargoL);
  R(g, 28, 46, 3, 1, C.cargoL);
  // пояс-резинка
  R(g, 9, 38, 22, 2, C.cargoD);
  R(g, 9, 38, 22, 1, '#b8a685');
  // манжеты внизу
  R(g, 10, 55, 8, 2, C.cargoD);
  R(g, 22, 55, 8, 2, C.cargoD);

  // === ХУДИ === (y 22-40)
  R(g, 9, 23, 22, 17, C.hood);
  // тени
  R(g, 9, 23, 1, 17, C.hoodD);
  R(g, 30, 23, 1, 17, C.hoodD);
  // блик
  R(g, 12, 25, 5, 1, C.hoodL);
  // капюшон (за головой, виден сверху и по бокам)
  R(g, 11, 17, 18, 7, C.hoodD);
  R(g, 9, 20, 3, 4, C.hoodD);
  R(g, 28, 20, 3, 4, C.hoodD);
  // шнурки
  R(g, 17, 27, 1, 6, C.hoodL);
  R(g, 22, 27, 1, 6, C.hoodL);
  P(g, 17, 33, '#d8d8de');
  P(g, 22, 33, '#d8d8de');
  // карман-кенгуру
  R(g, 13, 33, 14, 6, C.hoodD);
  R(g, 13, 33, 14, 1, C.hoodL);
  R(g, 13, 38, 14, 1, '#111114');

  // === РУКАВА ===
  R(g, 5, 24, 4, 15, C.hood);
  R(g, 5, 24, 1, 15, C.hoodD);
  R(g, 5, 37, 4, 2, C.hoodD);
  // кисти
  R(g, 6, 39, 3, 4, C.skinA);
  R(g, 6, 42, 3, 1, C.skinAs);
  R(g, 31, 24, 4, 15, C.hood);
  R(g, 34, 24, 1, 15, C.hoodD);
  R(g, 31, 37, 4, 2, C.hoodD);
  R(g, 31, 39, 3, 4, C.skinA);
  R(g, 31, 42, 3, 1, C.skinAs);

  // === ГОЛОВА === (y 8-22)
  R(g, 17, 19, 6, 3, C.skinAs);   // шея
  R(g, 12, 8, 16, 14, C.skinA);
  R(g, 12, 8, 2, 1, C.skinAs);
  R(g, 26, 8, 2, 1, C.skinAs);
  R(g, 13, 14, 2, 3, C.skinAl);   // блик
  // уши
  R(g, 11, 14, 1, 3, C.skinAs);
  R(g, 28, 14, 1, 3, C.skinAs);

  // === ВОЛОСЫ: каре с чёлкой === (y 2-20)
  // основная масса
  R(g, 10, 3, 20, 9, C.hairA);
  // верхняя округлость
  R(g, 12, 1, 16, 3, C.hairA);
  R(g, 14, 0, 12, 2, C.hairA);
  // блики
  R(g, 13, 2, 4, 1, C.hairAl);
  R(g, 21, 1, 3, 1, C.hairAl);
  R(g, 24, 3, 2, 1, C.hairAl);
  // боковые пряди до щёк (каре)
  R(g, 9, 6, 2, 12, C.hairA);
  R(g, 29, 6, 2, 12, C.hairA);
  R(g, 9, 16, 2, 2, C.hairAd);
  R(g, 29, 16, 2, 2, C.hairAd);
  // чёлка — густая, до бровей
  R(g, 11, 8, 18, 4, C.hairA);
  R(g, 11, 11, 18, 1, C.hairAd);
  // пряди чёлки (разной длины)
  R(g, 13, 12, 1, 2, C.hairA);
  R(g, 16, 12, 1, 1, C.hairA);
  R(g, 21, 12, 1, 2, C.hairA);
  R(g, 25, 12, 1, 1, C.hairA);
  // тени в волосах
  R(g, 10, 4, 1, 2, C.hairAd);
  R(g, 28, 4, 1, 2, C.hairAd);

  // === ОЧКИ ===
  const gx1 = 13, gx2 = 22, gy = 13;
  R(g, gx1, gy, 6, 1, C.hairAd);
  R(g, gx1, gy + 4, 6, 1, C.hairAd);
  R(g, gx1, gy, 1, 5, C.hairAd);
  R(g, gx1 + 5, gy, 1, 5, C.hairAd);
  R(g, gx2, gy, 6, 1, C.hairAd);
  R(g, gx2, gy + 4, 6, 1, C.hairAd);
  R(g, gx2, gy, 1, 5, C.hairAd);
  R(g, gx2 + 5, gy, 1, 5, C.hairAd);
  R(g, gx1 + 6, gy + 1, gx2 - gx1 - 6, 1, C.hairAd);
  R(g, gx1 - 1, gy + 1, 1, 1, C.hairAd);
  R(g, gx2 + 6, gy + 1, 1, 1, C.hairAd);
  // линзы
  R(g, gx1 + 1, gy + 1, 4, 3, '#f7f1e6');
  R(g, gx2 + 1, gy + 1, 4, 3, '#f7f1e6');
  // глаза
  R(g, gx1 + 2, gy + 1, 2, 2, C.eyeA);
  R(g, gx2 + 2, gy + 1, 2, 2, C.eyeA);
  P(g, gx1 + 2, gy + 1, '#120c08');
  P(g, gx2 + 2, gy + 1, '#120c08');
  P(g, gx1 + 1, gy + 1, '#ffffff');
  P(g, gx2 + 1, gy + 1, '#ffffff');

  // нос и рот
  P(g, 19, 17, C.skinAs);
  P(g, 20, 17, C.skinAs);
  R(g, 17, 19, 6, 1, C.mouth);
  P(g, 17, 19, C.skinAs);
  P(g, 22, 19, C.skinAs);
  // румянец
  R(g, 13, 18, 2, 1, 'rgba(235,150,130,.45)');
  R(g, 25, 18, 2, 1, 'rgba(235,150,130,.45)');

  outlineSprite(c, C.out, 1);
  return c;
}

// обводка
function outlineSprite(c, col, thickness = 1) {
  const w = c.width, h = c.height;
  const g = c.getContext('2d');
  const src = g.getImageData(0, 0, w, h);
  const d = src.data;
  const solid = (x, y) => x >= 0 && y >= 0 && x < w && y < h && d[(y * w + x) * 4 + 3] > 0;
  const out = g.createImageData(w, h);
  const o = out.data;
  const rgb = hexToRgb(col);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = (y * w + x) * 4;
    if (d[i + 3] > 0) {
      o[i] = d[i]; o[i + 1] = d[i + 1]; o[i + 2] = d[i + 2]; o[i + 3] = 255;
    } else {
      let near = false;
      for (let dy = -thickness; dy <= thickness && !near; dy++)
        for (let dx = -thickness; dx <= thickness && !near; dx++)
          if (solid(x + dx, y + dy)) near = true;
      if (near) { o[i] = rgb[0]; o[i + 1] = rgb[1]; o[i + 2] = rgb[2]; o[i + 3] = 255; }
    }
  }
  g.putImageData(out, 0, 0);
}

function hexToRgb(h) {
  return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
}
