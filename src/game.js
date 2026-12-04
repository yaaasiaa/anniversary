// ===== ИГРОВОЙ ХОД, ДИАЛОГИ, ГЛАВЫ =====

const ui = document.getElementById('ui');
const hudCh = document.getElementById('chapter-label');

// спрайты из кода
sprites.y = drawYaroslav();
sprites.a = drawAdelya();

// ---- UI ----
function clearUI() { ui.innerHTML = ''; window._uiTick = null; }

function showText(speaker, text, onDone) {
  clearUI();
  const box = document.createElement('div');
  box.className = 'box';
  box.innerHTML = `<div id="speaker">${speaker || ''}</div><div id="text"></div>
    <div id="next">▾</div>`;
  ui.appendChild(box);
  const el = box.querySelector('#text');
  const sx = box.querySelector('#speaker');
  if (!speaker) sx.style.display = 'none';
  box.querySelector('#next').style.display = 'block';

  let i = 0, acc = 0, typing = true;
  const speed = 21;
  const full = text;
  // пауза после появления всей строки — чтобы успеть прочитать,
  // иначе быстрый клик пролистывает реплику, не дав её увидеть
  let readyAt = 0;

  function finish() {
    typing = false; el.textContent = full;
    readyAt = performance.now() + 700;
  }
  window._uiTick = (dt) => {
    if (!typing) return;
    acc += dt * speed;
    const n = Math.min(full.length, Math.floor(acc));
    if (n !== i) { i = n; el.textContent = full.slice(0, i); }
    if (i >= full.length) finish();
  };

  let locked = true;   // защита от двойного клика в одном и том же «кадре»
  setTimeout(() => { locked = false; }, 220);

  const advance = () => {
    if (locked) return;
    if (typing) {
      // первый клик дописывает строку, но не перескакивает дальше
      finish();
      return;
    }
    if (performance.now() < readyAt) return;   // строка только что дописалась    locked = true;
    window._uiTick = null;
    box.removeEventListener('click', advance);
    document.removeEventListener('keydown', keyHandler);
    onDone && onDone();
  };
  const keyHandler = (e) => {
    if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); advance(); }
  };
  box.addEventListener('click', advance);
  document.addEventListener('keydown', keyHandler);
}

function showChoices(prompt, options, onPick) {
  clearUI();
  const box = document.createElement('div');
  box.className = 'box';
  const p = document.createElement('div');
  p.id = 'text'; p.textContent = prompt;
  box.appendChild(p);
  const wrap = document.createElement('div');
  wrap.className = 'choices';
  options.forEach((opt, idx) => {
    const b = document.createElement('button');
    b.className = 'choice';
    b.textContent = opt;
    b.onclick = () => { clearUI(); onPick(idx); };
    wrap.appendChild(b);
  });
  box.appendChild(wrap);
  ui.appendChild(box);
}

// последовательность: массив шагов
// {t:'text', who, s} | {t:'wait', d} | {t:'fn'} | {t:'choice', q, opts, then:fn}
function runSeq(steps, onEnd) {
  let i = 0;
  const next = () => {
    if (i >= steps.length) { onEnd && onEnd(); return; }
    const st = steps[i++];
    if (st.t === 'text') {
      showText(st.who, st.s, next);
    } else if (st.t === 'wait') {
      clearUI();
      setTimeout(next, st.d || 800);
    } else if (st.t === 'fn') {
      st.f();
      next();
    } else if (st.t === 'choice') {
      showChoices(st.q, st.opts, (idx) => {
        st.then(idx, next);
      });
    } else if (st.t === 'mg') {
      // пауза сюжета до окончания мини-игры
      clearUI();
      st.f(() => next());
      // мини-игра могла сама выставить паузу — снимаем её последней
      if (G.minigame) G.mgPaused = false;
    }
  };
  next();
}

function titleScreen() {
  clearUI();
  // живой зимний фон за заголовком
  goScene('courtyard', {});
  G.fade = 0;
  for (let i = 0; i < 70; i++) G.particles.push(Snow(-20, W + 20));
  const sc = document.createElement('div');
  sc.className = 'center-screen title-screen';
  sc.innerHTML = `
    <div class="title">С годовщиной,<br>любимая</div>
    <div class="subtitle">Яся &amp; Аделя</div>
    <button class="btn" id="startBtn">Начать</button>
    <div class="hint">клик / пробел — дальше</div>
  `;
  ui.appendChild(sc);
  sc.querySelector('#startBtn').onclick = () => {
    audio.start();
    sc.remove();
    startStory();
  };
}

// ---- аудио ----
const audio = {
  ctx: null, master: null, on: true, started: false,
  start() {
    if (this.started) return;
    this.started = true;
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.2;
      this.master.connect(this.ctx.destination);
      this.playAmbient();
    } catch (e) { console.warn('audio', e); }
  },
  playAmbient() {
    if (!this.ctx) return;
    const c = this.ctx;
    const chords = [
      [220.00, 261.63, 329.63],
      [174.61, 220.00, 261.63],
      [196.00, 246.94, 293.66],
      [164.81, 196.00, 246.94],
    ];
    let step = 0;
    const playChord = () => {
      if (!this.ctx) return;
      const now = c.currentTime;
      if (this.on) {
        const notes = chords[step % chords.length];
        step++;
        notes.forEach((f, i) => {
          const o = c.createOscillator(), g = c.createGain();
          o.type = i === 0 ? 'sine' : 'triangle';
          o.frequency.value = f;
          o.detune.value = (Math.random() - 0.5) * 7;
          g.gain.value = 0;
          g.gain.linearRampToValueAtTime(0.045 / (i + 1), now + 1.0);
          g.gain.linearRampToValueAtTime(0, now + 4.6);
          o.connect(g); g.connect(this.master);
          o.start(now); o.stop(now + 4.8);
        });
        if (Math.random() < 0.7) {
          const mf = [523.25, 587.33, 659.25, 783.99][Math.floor(Math.random() * 4)];
          const o2 = c.createOscillator(), g2 = c.createGain();
          o2.type = 'sine'; o2.frequency.value = mf;
          const t0 = now + Math.random() * 2;
          g2.gain.value = 0;
          g2.gain.linearRampToValueAtTime(0.028, t0 + 0.06);
          g2.gain.exponentialRampToValueAtTime(0.001, t0 + 1.6);
          o2.connect(g2); g2.connect(this.master);
          o2.start(t0); o2.stop(t0 + 1.7);
        }
      }
      setTimeout(playChord, 4400);
    };
    playChord();
  },
  blip(f = 440) {
    if (!this.ctx || !this.on) return;
    const c = this.ctx, now = c.currentTime;
    const o = c.createOscillator(), g = c.createGain();
    o.type = 'square'; o.frequency.value = f;
    g.gain.value = 0;
    g.gain.linearRampToValueAtTime(0.04, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
    o.connect(g); g.connect(this.master);
    o.start(now); o.stop(now + 0.15);
  }
};

document.getElementById('mute').onclick = (e) => {
  audio.on = !audio.on;
  e.target.textContent = audio.on ? '♪' : '✕';
  if (audio.master) audio.master.gain.value = audio.on ? 0.2 : 0;
};

// ---- сюжет ----
let chapterIdx = 0;

function setChapterLabel(s) { hudCh.textContent = s; }

function startStory() {
  chapterIdx = 0;
  playChapter(0);
}

function playChapter(idx) {
  if (idx >= CHAPTERS.length) { playFinale(); return; }
  chapterIdx = idx;
  const ch = CHAPTERS[idx];
  setChapterLabel(ch.label);
  goScene(ch.scene, ch.opts || {});
  // ждём появления сцены
  setTimeout(() => {
    runSeq(ch.steps, () => {
      if (ch.onEnd) ch.onEnd(() => playChapter(idx + 1));
      else playChapter(idx + 1);
    });
  }, 650);
}

// ---- запуск ----
resize();
titleScreen();
requestAnimationFrame(loop);

function updateUI(dt) {
  if (window._uiTick) window._uiTick(dt);
  // плавное затухание экрана
  const target = G.fadeTarget ?? 0;
  if (Math.abs(G.fade - target) > 0.001) {
    const speed = target > G.fade ? 2.6 : 2.0;
    G.fade += Math.sign(target - G.fade) * speed * dt;
    G.fade = clamp(G.fade, 0, 1);
    if (G.fade === target && target === 1 && G.onFadeEnd) {
      const cb = G.onFadeEnd;
      G.onFadeEnd = null;
      cb();
      G.fadeTarget = 0;
    }
  }
}
