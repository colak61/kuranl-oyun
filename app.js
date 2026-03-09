/* Kuranlı Oyun - Ana uygulama (Çolak Yapım) */

const state = {
  stars: 0,
  coins: 0,
  unlockedSurahs: [],
  unlockedDuas: [],
  completedGames: [],
  badges: [],
  character: 'ali',
  darkMode: false,
  parentPin: '',
  lastLogin: '',
  dailyStreak: 0
};

function loadState() {
  try {
    const s = localStorage.getItem('kuranli_state');
    if (s) Object.assign(state, JSON.parse(s));
  } catch (e) {}
}

function saveState() {
  try {
    localStorage.setItem('kuranli_state', JSON.stringify(state));
  } catch (e) {}
}

function isUnlocked(content, requiredStars) {
  return (requiredStars || 0) === 0 || state.stars >= requiredStars;
}

function addStars(n) { state.stars += n; saveState(); updateHeader(); }
function addCoins(n) { state.coins += n; saveState(); updateHeader(); }
function completeGame(id, stars = 5, coins = 2) {
  if (!state.completedGames.includes(id)) state.completedGames.push(id);
  addStars(stars);
  addCoins(coins);
  const c = state.completedGames.length;
  if (c >= 10 && !state.badges.includes('bronze')) state.badges.push('bronze');
  if (c >= 50 && !state.badges.includes('silver')) state.badges.push('silver');
  if (c >= 100 && !state.badges.includes('gold')) state.badges.push('gold');
  saveState();
}

function showScreen(id, param) {
  document.querySelectorAll('.screen').forEach(el => el.classList.add('hidden'));
  const el = document.getElementById(id);
  if (el) el.classList.remove('hidden');
  state.currentScreen = id;
  state.param = param;
  if (id === 'home') renderHome();
  else if (id === 'surahs') renderSurahs();
  else if (id === 'surah-learn') renderSurahLearn(param);
  else if (id === 'duas') renderDuas();
  else if (id === 'dua-learn') renderDuaLearn(param);
  else if (id === 'games') renderGames();
  else if (id === 'game-play') renderGamePlay(param);
  else if (id === 'rewards') renderRewards();
  else if (id === 'profile') renderProfile();
  else if (id === 'parent') renderParent();
  updateHeader();
}

function showGameSuccess(stars, coins, thenGo) {
  const container = document.getElementById('game-play-content');
  if (!container) return;
  container.innerHTML = `
    <div class="game-success">
      <span class="game-success-emoji">🎉</span>
      <h2>Aferin!</h2>
      <p>+${stars} ⭐  +${coins} 🪙</p>
      <button class="btn btn-big" onclick="showScreen('games')">Başka oyun oyna</button>
    </div>`;
  if (thenGo) setTimeout(() => showScreen('games'), 2500);
}

function updateHeader() {
  const starsEl = document.getElementById('header-stars');
  const coinsEl = document.getElementById('header-coins');
  if (starsEl) starsEl.textContent = '⭐ ' + state.stars;
  if (coinsEl) coinsEl.textContent = '🪙 ' + state.coins;
}

let synth = null;
function speak(text) {
  if (!text) return;
  if (synth && synth.speaking) synth.cancel();
  synth = window.speechSynthesis;
  const u = new SpeechSynthesisUtterance(String(text));
  u.lang = 'tr-TR';
  u.rate = 0.9;
  synth.speak(u);
}
function escBacktick(str) {
  return (str || '').replace(/\\/g, '\\\\').replace(/`/g, '\\`');
}
function escSingle(str) {
  return (str || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

function renderHome() {
  const m = document.getElementById('motivation');
  if (m) m.textContent = MOTIVATION[Math.floor(Math.random() * MOTIVATION.length)];
}

function renderSurahs() {
  const list = document.getElementById('surahs-list');
  if (!list) return;
  list.innerHTML = SURAHS.map(s => {
    const unlocked = isUnlocked(s, s.requiredStars);
    return `<div class="card card-kid ${unlocked ? '' : 'locked'}" data-screen="surah-learn" data-id="${s.id}" ${unlocked ? '' : 'data-locked'}>
      <div class="card-avatar card-avatar-kid">📖</div>
      <div class="card-body">
        <div class="card-title">${s.nameTr}</div>
      </div>
      <span class="card-arrow">${unlocked ? '▶' : '🔒'}</span>
    </div>`;
  }).join('');
}

function renderSurahLearn(id) {
  const s = SURAHS.find(x => x.id === id);
  if (!s) return showScreen('surahs');
  document.getElementById('surah-learn-title').textContent = s.nameTr;
  const versesHtml = s.verses.map(v => `<div class="verse-line">${v}</div>`).join('');
  document.getElementById('surah-learn-content').innerHTML = `
    <div class="block block-arabic">
      <p class="arabic verse-title">${s.name}</p>
      <div class="verses-wrap">${versesHtml}</div>
    </div>
    <div class="block">
      <h3>Türkçe okunuş</h3><p>${(s.turkishRead || '').replace(/</g, '&lt;')}</p>
      <h3>Anlam</h3><p>${(s.meaning || '').replace(/</g, '&lt;')}</p>
    </div>
    <div class="btn-row">
      <button class="btn" data-speak="${(s.turkishRead || '').replace(/"/g, '&quot;')}">▶ Dinle</button>
      <button class="btn btn-outline" data-speak="${(s.turkishRead || '').replace(/"/g, '&quot;')}">🔁 Tekrar</button>
    </div>`;
}

function renderDuas() {
  const list = document.getElementById('duas-list');
  if (!list) return;
  list.innerHTML = DUAS.map(d => {
    const unlocked = isUnlocked(d, d.requiredStars);
    return `<div class="card card-kid ${unlocked ? '' : 'locked'}" data-screen="dua-learn" data-id="${d.id}" ${unlocked ? '' : 'data-locked'}>
      <div class="card-avatar card-avatar-kid">🤲</div>
      <div class="card-body">
        <div class="card-title">${d.nameTr}</div>
      </div>
      <span class="card-arrow">${unlocked ? '▶' : '🔒'}</span>
    </div>`;
  }).join('');
}

let duaEzberIndex = 0;
function renderDuaLearn(id) {
  const d = DUAS.find(x => x.id === id);
  if (!d) return showScreen('duas');
  document.getElementById('dua-learn-title').textContent = d.nameTr;
  const parts = d.parts && d.parts.length ? d.parts : [d.arabic];
  if (duaEzberIndex >= parts.length) duaEzberIndex = 0;
  const part = parts[duaEzberIndex];
  document.getElementById('dua-learn-content').innerHTML = `
    <div class="block block-arabic">
      <p class="arabic">${(d.arabic || '').replace(/</g, '&lt;')}</p>
      <h3>Türkçe okunuş</h3><p>${(d.turkishRead || '').replace(/</g, '&lt;')}</p>
      <h3>Anlam</h3><p>${(d.meaning || '').replace(/</g, '&lt;')}</p>
    </div>
    <div class="btn-row">
      <button class="btn" data-speak="${(d.turkishRead || '').replace(/"/g, '&quot;')}">▶ Dinle</button>
      <button class="btn btn-outline" data-speak="${(d.turkishRead || '').replace(/"/g, '&quot;')}">🔁 Tekrar</button>
    </div>
    <hr style="margin:1.5rem 0">
    <h3>Ezber modu</h3>
    <div class="ezber-part">${part}</div>
    <div class="ezber-progress">Parça ${duaEzberIndex + 1} / ${parts.length}</div>
    <div class="ezber-nav">
      ${duaEzberIndex > 0 ? `<button class="btn btn-outline" onclick="duaEzberIndex--; renderDuaLearn('${d.id}')">Önceki</button>` : ''}
      <button class="btn" onclick="duaEzberIndex++; if(duaEzberIndex>=${parts.length}){duaEzberIndex=0; alert('Tebrikler!');} renderDuaLearn('${d.id}')">${duaEzberIndex >= parts.length - 1 ? 'Bitir' : 'Sonraki'}</button>
    </div>`;
}

function renderGames() {
  const list = document.getElementById('games-list');
  if (!list) return;
  const games = [...GAMES].sort((a, b) => (a.order || 0) - (b.order || 0));
  list.innerHTML = games.map(g => {
    const unlocked = isUnlocked(g, g.requiredStars);
    return `<div class="card card-kid ${unlocked ? '' : 'locked'}" data-screen="game-play" data-id="${g.id}" ${unlocked ? '' : 'data-locked'}>
      <div class="card-avatar card-avatar-kid">${g.icon}</div>
      <div class="card-body">
        <div class="card-title">${g.nameTr}</div>
      </div>
      <span class="card-arrow">${unlocked ? '▶' : '🔒'}</span>
    </div>`;
  }).join('');
}

function renderGamePlay(gameId) {
  const game = GAMES.find(g => g.id === gameId);
  if (!game) return showScreen('games');
  document.getElementById('game-play-title').textContent = game.nameTr;
  const container = document.getElementById('game-play-content');
  if (!container) return;
  gameRunner(gameId, container);
}

function gameRunner(id, container) {
  if (id === 'kelime_tamamlama') {
    const q = WORD_QUESTIONS[Math.floor(Math.random() * WORD_QUESTIONS.length)];
    container.innerHTML = `<div class="game-question">${q.stem}</div><div class="game-options" id="game-options"></div>`;
    const opt = document.getElementById('game-options');
    q.options.forEach((o, i) => {
      const btn = document.createElement('button');
      btn.className = 'game-option';
      btn.textContent = o;
      btn.onclick = () => { btn.classList.add(i === q.correct ? 'correct' : 'wrong'); completeGame(id, 5, 2); setTimeout(() => showGameSuccess(5, 2), 600); };
      opt.appendChild(btn);
    });
  } else if (id === 'sesi_tahmin') {
    const s = SURAHS[Math.floor(Math.random() * SURAHS.length)];
    const opts = [...SURAHS].sort(() => Math.random() - 0.5).slice(0, 4);
    if (!opts.find(o => o.id === s.id)) opts[0] = s;
    const nameSafe = (s.nameTr || '').replace(/"/g, '&quot;');
    container.innerHTML = `<div class="game-question">Hangi sure?</div><button class="btn" data-speak="${nameSafe}">🔊 Dinle</button><div class="game-options" id="game-options"></div>`;
    opts.forEach(o => {
      const btn = document.createElement('button');
      btn.className = 'game-option';
      btn.textContent = o.nameTr;
      btn.onclick = () => { btn.classList.add(o.id === s.id ? 'correct' : 'wrong'); completeGame(id, 10, 2); setTimeout(() => showGameSuccess(10, 2), 600); };
      document.getElementById('game-options').appendChild(btn);
    });
  } else if (id === 'dinle_sec') {
    const s = SURAHS[Math.floor(Math.random() * SURAHS.length)];
    const opts = [...SURAHS].sort(() => Math.random() - 0.5).slice(0, 4);
    if (!opts.find(o => o.id === s.id)) opts[0] = s;
    const nameSafe = (s.nameTr || '').replace(/"/g, '&quot;');
    container.innerHTML = `<div class="game-question">🔊 Dinle ve hangi sure olduğunu seç!</div><button class="btn btn-big" data-speak="${nameSafe}">🔊 Dinle</button><div class="game-options" id="game-options"></div>`;
    opts.forEach(o => {
      const btn = document.createElement('button');
      btn.className = 'game-option';
      btn.textContent = o.nameTr;
      btn.onclick = () => { btn.classList.add(o.id === s.id ? 'correct' : 'wrong'); completeGame(id, 10, 2); setTimeout(() => showGameSuccess(10, 2), 600); };
      document.getElementById('game-options').appendChild(btn);
    });
  } else if (id === 'soru_cevap') {
    const q = QUIZ_QUESTIONS[Math.floor(Math.random() * QUIZ_QUESTIONS.length)];
    container.innerHTML = `<div class="game-question">${q.q}</div><div class="game-options" id="game-options"></div>`;
    q.options.forEach((o, i) => {
      const btn = document.createElement('button');
      btn.className = 'game-option';
      btn.textContent = o;
      btn.onclick = () => { btn.classList.add(i === q.correct ? 'correct' : 'wrong'); completeGame(id, 10, 2); setTimeout(() => showGameSuccess(10, 2), 600); };
      document.getElementById('game-options').appendChild(btn);
    });
  } else if (id === 'balon' || id === 'hizli_secme') {
    const d = DUAS[Math.floor(Math.random() * DUAS.length)];
    const opts = [...DUAS].sort(() => Math.random() - 0.5).slice(0, 4);
    if (!opts.find(o => o.id === d.id)) opts[0] = d;
    container.innerHTML = `<div class="game-question">Doğru duayı seç: ${d.nameTr}</div><div class="game-options" id="game-options"></div>`;
    opts.forEach(o => {
      const btn = document.createElement('button');
      btn.className = 'game-option';
      btn.textContent = o.nameTr;
      btn.onclick = () => { btn.classList.add(o.id === d.id ? 'correct' : 'wrong'); completeGame(id, 10, 2); setTimeout(() => showGameSuccess(10, 2), 600); };
      document.getElementById('game-options').appendChild(btn);
    });
  } else if (id === 'kosu') {
    const q = WORD_QUESTIONS[Math.floor(Math.random() * WORD_QUESTIONS.length)];
    container.innerHTML = `<div class="game-question">Doğru kelimeyi seç! 🏃</div><div class="game-question game-stem">${q.stem}</div><div class="game-options" id="game-options"></div>`;
    const opt = document.getElementById('game-options');
    q.options.forEach((o, i) => {
      const btn = document.createElement('button');
      btn.className = 'game-option';
      btn.textContent = o;
      btn.onclick = () => { btn.classList.add(i === q.correct ? 'correct' : 'wrong'); completeGame(id, 5, 2); setTimeout(() => showGameSuccess(5, 2), 600); };
      opt.appendChild(btn);
    });
  } else if (id === 'dogru_okunus') {
    const q = WORD_QUESTIONS[Math.floor(Math.random() * WORD_QUESTIONS.length)];
    const stem = q.stem.replace(/_+$/, '');
    container.innerHTML = `<div class="game-question">Doğru okunuşu seç! 🎯</div><div class="game-question game-stem">${stem}</div><div class="game-options" id="game-options"></div>`;
    const opt = document.getElementById('game-options');
    q.options.forEach((o, i) => {
      const btn = document.createElement('button');
      btn.className = 'game-option';
      btn.textContent = o;
      btn.onclick = () => { btn.classList.add(i === q.correct ? 'correct' : 'wrong'); completeGame(id, 5, 2); setTimeout(() => showGameSuccess(5, 2), 600); };
      opt.appendChild(btn);
    });
  } else if (id === 'ayet_siralama') {
    const surah = SURAHS.find(s => s.id === 'ihlas') || SURAHS[0];
    const lines = surah.verses.slice(1, 5);
    const shuffled = [...lines].sort(() => Math.random() - 0.5);
    const correctOrder = lines.map((l, i) => i);
    let selectedOrder = [];
    container.innerHTML = `<div class="game-question">Ayetleri doğru sıraya koy! Sırayla dokun.</div><div id="verse-choices" class="verse-choices"></div><div class="game-question">Seçtiğin sıra:</div><div id="verse-selected" class="verse-selected"></div><button class="btn btn-outline" id="reset-order">Baştan yap</button>`;
    const choicesDiv = document.getElementById('verse-choices');
    const selectedDiv = document.getElementById('verse-selected');
    function renderOrder() {
      selectedDiv.innerHTML = selectedOrder.map((idx, i) => `<span class="verse-num">${i + 1}. ${shuffled[idx].slice(0, 30)}…</span>`).join('') || '—';
      if (selectedOrder.length === shuffled.length) {
        const ordered = selectedOrder.map(i => shuffled[i]);
        const ok = ordered.every((v, i) => v === lines[i]);
        if (ok) { completeGame(id, 10, 2); showGameSuccess(10, 2); }
      }
    }
    shuffled.forEach((text, idx) => {
      const b = document.createElement('button');
      b.className = 'game-option';
      b.textContent = text.length > 35 ? text.slice(0, 35) + '…' : text;
      b.onclick = () => { if (selectedOrder.includes(idx)) return; selectedOrder.push(idx); b.disabled = true; b.classList.add('verse-picked'); renderOrder(); };
      choicesDiv.appendChild(b);
    });
    document.getElementById('reset-order').onclick = () => {
      selectedOrder = [];
      choicesDiv.querySelectorAll('button').forEach(b => { b.disabled = false; b.classList.remove('verse-picked'); });
      renderOrder();
    };
  } else if (id === 'boyama') {
    const colors = ['#FFD93D', '#6BCB77', '#4D96FF'];
    let picked = false;
    container.innerHTML = `<div class="game-question">Hilali ve yıldızı boya! 🎨</div><div class="paint-area"><div id="paint-shape">⭐ 🌙</div></div><div class="paint-colors"></div><button class="btn btn-big" id="paint-done">Bitirdim! (+5 ⭐)</button>`;
    const shape = document.getElementById('paint-shape');
    const colorsDiv = container.querySelector('.paint-colors');
    colors.forEach((c, i) => {
      const b = document.createElement('button');
      b.className = 'paint-btn';
      b.style.background = c;
      b.onclick = () => { shape.style.color = c; picked = true; };
      colorsDiv.appendChild(b);
    });
    document.getElementById('paint-done').onclick = () => { completeGame(id, 5, 2); showGameSuccess(5, 2); };
  } else if (id === 'eslestirme') {
    const four = DUAS.slice(0, 4);
    const names = four.map(d => d.nameTr);
    const meanings = four.map(d => d.meaning.slice(0, 35) + (d.meaning.length > 35 ? '…' : ''));
    const rightOrder = [0, 1, 2, 3].sort(() => Math.random() - 0.5);
    const rightMeanings = rightOrder.map(i => meanings[i]);
    let selectedLeft = -1;
    let matched = 0;
    container.innerHTML = `<div class="game-question">Önce soldaki duaya, sonra sağdaki anlama dokun! 🃏</div><div class="match-grid" id="match-grid"></div>`;
    const grid = document.getElementById('match-grid');
    const leftCol = document.createElement('div');
    leftCol.className = 'match-col';
    const rightCol = document.createElement('div');
    rightCol.className = 'match-col';
    names.forEach((name, ni) => {
      const b = document.createElement('button');
      b.className = 'game-option';
      b.textContent = name;
      b.dataset.idx = ni;
      b.onclick = function() {
        if (this.disabled) return;
        document.querySelectorAll('.match-col .game-option').forEach(el => el.classList.remove('match-selected'));
        selectedLeft = parseInt(this.dataset.idx, 10);
        this.classList.add('match-selected');
      };
      leftCol.appendChild(b);
    });
    rightOrder.forEach((origIdx, j) => {
      const b = document.createElement('button');
      b.className = 'game-option';
      b.textContent = meanings[origIdx];
      b.dataset.origIdx = origIdx;
      b.onclick = function() {
        if (this.disabled || selectedLeft < 0) return;
        if (parseInt(this.dataset.origIdx, 10) === selectedLeft) {
          leftCol.children[selectedLeft].classList.add('correct');
          leftCol.children[selectedLeft].disabled = true;
          this.classList.add('correct');
          this.disabled = true;
          matched++;
          selectedLeft = -1;
          document.querySelectorAll('.match-selected').forEach(el => el.classList.remove('match-selected'));
          if (matched >= 4) { completeGame(id, 10, 2); setTimeout(() => showGameSuccess(10, 2), 400); }
        } else {
          selectedLeft = -1;
          document.querySelectorAll('.match-selected').forEach(el => el.classList.remove('match-selected'));
        }
      };
      rightCol.appendChild(b);
    });
    grid.appendChild(leftCol);
    grid.appendChild(rightCol);
  } else if (id === 'hafiza_karti') {
    const pairs = DUAS.slice(0, 4).map(d => ({ name: d.nameTr, meaning: d.meaning }));
    const cards = [...pairs.map((p, i) => ({ ...p, id: 'a' + i })), ...pairs.map((p, i) => ({ name: p.meaning, meaning: p.name, id: 'b' + i }))].sort(() => Math.random() - 0.5);
    let flipped = [], matched = 0;
    container.innerHTML = '<div class="game-options" id="game-options" style="display:grid;grid-template-columns:repeat(2,1fr);gap:0.5rem;"></div>';
    const opt = document.getElementById('game-options');
    cards.forEach((c, i) => {
      const btn = document.createElement('button');
      btn.className = 'game-option';
      btn.textContent = '?';
      btn.dataset.index = i;
      btn.dataset.name = c.name;
      btn.dataset.meaning = c.meaning;
      btn.onclick = function() {
        if (this.textContent !== '?' || flipped.length >= 2) return;
        this.textContent = c.name.length > 25 ? c.name.slice(0, 25) + '...' : c.name;
        flipped.push({ el: this, name: c.name, meaning: c.meaning });
        if (flipped.length === 2) {
          const match = (flipped[0].name === flipped[1].meaning && flipped[0].meaning === flipped[1].name) || (flipped[0].name === flipped[1].name);
          if (match) { matched += 2; if (matched >= 8) { completeGame(id, 10, 2); setTimeout(() => showGameSuccess(10, 2), 600); } }
          else setTimeout(() => { flipped.forEach(f => { f.el.textContent = '?'; }); flipped = []; }, 600);
          flipped = [];
        }
      };
      opt.appendChild(btn);
    });
  } else if (id === 'harf_bulmaca') {
    const word = LETTER_WORDS[Math.floor(Math.random() * LETTER_WORDS.length)];
    let letters = word.split('').sort(() => Math.random() - 0.5);
    const selected = [];
    container.innerHTML = `<div class="game-question">Harflerden kelimeyi oluştur</div><div id="selected-letters" style="min-height:2rem;margin:0.5rem 0;"></div><div id="letter-pool" style="display:flex;flex-wrap:wrap;gap:0.5rem;margin:1rem 0;"></div>`;
    const selDiv = document.getElementById('selected-letters');
    const letDiv = document.getElementById('letter-pool');
    function refresh() {
      selDiv.innerHTML = '';
      selected.forEach((l, i) => {
        const b = document.createElement('button');
        b.className = 'btn';
        b.style.margin = '2px';
        b.textContent = l;
        b.onclick = () => { selected.splice(i, 1); letters.push(l); refresh(); };
        selDiv.appendChild(b);
      });
      letDiv.innerHTML = '';
      letters.forEach((l, i) => {
        const b = document.createElement('button');
        b.className = 'game-option';
        b.textContent = l;
        b.onclick = () => {
          selected.push(l);
          letters = letters.filter((_, j) => j !== i);
          refresh();
          if (selected.length === word.length && selected.join('') === word) { completeGame(id, 15, 2); setTimeout(() => showGameSuccess(15, 2), 500); }
        };
        letDiv.appendChild(b);
      });
    }
    refresh();
  } else if (id === 'yapboz') {
    const order = [0,1,2,3,4,5,6,7,8];
    for (let i = 0; i < 20; i++) {
      const z = order.indexOf(0);
      const r = Math.floor(z / 3), c = z % 3;
      const moves = [];
      if (r > 0) moves.push(z - 3);
      if (r < 2) moves.push(z + 3);
      if (c > 0) moves.push(z - 1);
      if (c < 2) moves.push(z + 1);
      const swap = moves[Math.floor(Math.random() * moves.length)];
      [order[z], order[swap]] = [order[swap], order[z]];
    }
    container.innerHTML = '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;max-width:200px;margin:1rem auto;" id="puzzle-grid"></div>';
    const grid = document.getElementById('puzzle-grid');
    function renderPuzzle() {
      grid.innerHTML = '';
      order.forEach((n, i) => {
        if (n === 0) {
          grid.appendChild(document.createElement('div'));
          return;
        }
        const btn = document.createElement('button');
        btn.className = 'btn';
        btn.style.aspectRatio = '1';
        btn.style.fontSize = '1.5rem';
        btn.textContent = n;
        const z = order.indexOf(0);
        const ir = Math.floor(i / 3), ic = i % 3, zr = Math.floor(z / 3), zc = z % 3;
        const canMove = (Math.abs(ir - zr) === 1 && ic === zc) || (Math.abs(ic - zc) === 1 && ir === zr);
        btn.onclick = () => {
          if (!canMove) return;
          [order[i], order[z]] = [order[z], order[i]];
          renderPuzzle();
          if (order.every((x, j) => x === j)) { completeGame('yapboz', 10, 2); setTimeout(() => showGameSuccess(10, 2), 500); }
        };
        grid.appendChild(btn);
      });
    }
    renderPuzzle();
  } else {
    const g = GAMES.find(x => x.id === id);
    container.innerHTML = `<p class="game-question">${g ? g.desc : ''}</p><button class="btn btn-big" onclick="completeGame('${id}', 5, 2); showGameSuccess(5, 2)">Tamamla (+5 ⭐)</button>`;
  }
}

function renderRewards() {
  const el = document.getElementById('rewards-content');
  if (!el) return;
  const canOpen = state.stars >= 50;
  el.innerHTML = `
    <div class="block">
      <div style="display:flex;justify-content:space-around;margin:1rem 0">
        <div><strong>⭐ Yıldızlar</strong><br>${state.stars}</div>
        <div><strong>🪙 Altın</strong><br>${state.coins}</div>
      </div>
    </div>
    <h3>🏅 Rozetler</h3>
    <div class="badge-grid">
      <div class="badge ${state.badges.includes('bronze') ? 'unlocked' : ''}"><span class="badge-emoji">🥉</span><br>Bronz (10 oyun)</div>
      <div class="badge ${state.badges.includes('silver') ? 'unlocked' : ''}"><span class="badge-emoji">🥈</span><br>Gümüş (50 oyun)</div>
      <div class="badge ${state.badges.includes('gold') ? 'unlocked' : ''}"><span class="badge-emoji">🥇</span><br>Altın (100 oyun)</div>
    </div>
    <h3>🎁 Sürpriz kutu</h3>
    <div class="block surprise-box" ${canOpen ? `onclick="addStars(5);addCoins(3);alert('+5 ⭐ ve +3 🪙 kazandın!');renderRewards();"` : ''}>
      <span class="big-emoji">🎁</span>
      <p>${canOpen ? 'Kutuyu aç! (50+ yıldız)' : 'Her 50 yıldızda bir kutu kazanırsın!'}</p>
      <p class="card-sub">Şu an ${state.stars} yıldızın var.</p>
    </div>`;
}

function renderProfile() {
  const el = document.getElementById('profile-content');
  if (!el) return;
  el.innerHTML = `
    <div class="block" style="text-align:center">
      <span style="font-size:3rem">${state.character === 'ayse' ? '👧' : '👦'}</span>
      <p><strong>${state.character === 'ayse' ? 'Ayşe' : 'Ali'}</strong></p>
    </div>
    <div class="block">Toplam yıldız: ${state.stars}</div>
    <div class="block">Toplam altın: ${state.coins}</div>
    <div class="block">Tamamlanan oyun: ${state.completedGames.length}</div>
    <div class="switch-row">
      <span>🌙 Gece modu</span>
      <input type="checkbox" ${state.darkMode ? 'checked' : ''} onchange="state.darkMode=this.checked;saveState();document.body.classList.toggle('dark',state.darkMode)">
    </div>
    <h3>Karakter</h3>
    <div class="btn-row">
      <button class="btn ${state.character==='ali'?'btn-active':''}" onclick="state.character='ali';saveState();renderProfile()">👦 Ali</button>
      <button class="btn ${state.character==='ayse'?'btn-active':''}" onclick="state.character='ayse';saveState();renderProfile()">👧 Ayşe</button>
    </div>`;
}

function renderParent() {
  const el = document.getElementById('parent-content');
  if (!el) return;
  const pinSet = !!state.parentPin;
  el.innerHTML = pinSet ? `
    <div class="parent-stats">
      <div class="block">Öğrenilen dualar: ${state.unlockedDuas.length}</div>
      <div class="block">Öğrenilen sureler: ${state.unlockedSurahs.length}</div>
      <div class="block">Tamamlanan oyunlar: ${state.completedGames.length}</div>
      <div class="block">Toplam yıldız: ${state.stars}</div>
    </div>` : `
    <p style="text-align:center;margin:1rem">Erişim için PIN girin (ilk kullanımda boş bırakın)</p>
    <form id="parent-pin-form" onsubmit="const p=document.getElementById('pin').value; if(!state.parentPin){state.parentPin=p||'0000';saveState();alert('PIN kaydedildi');renderParent();}else if(p===state.parentPin){renderParent();}else{alert('Yanlış PIN');} return false;">
      <input type="password" id="pin" placeholder="PIN" maxlength="6">
      <button type="submit" class="btn">Giriş</button>
    </form>`;
}

function init() {
  loadState();
  const today = new Date().toISOString().slice(0, 10);
  if (state.lastLogin !== today) {
    state.dailyStreak = state.lastLogin ? (new Date(state.lastLogin).getTime() === new Date(today).getTime() - 86400000 ? state.dailyStreak + 1 : 1) : 1;
    state.lastLogin = today;
    const bonus = 10 + (state.dailyStreak - 1) * 5;
    if (bonus > 0) { state.stars += bonus; saveState(); setTimeout(() => alert(state.dailyStreak + '. gün! +' + bonus + ' yıldız kazandın!'), 500); }
  }
  document.body.classList.toggle('dark', state.darkMode);
  setTimeout(() => showScreen('home'), 2500);

  document.addEventListener('click', e => {
    const speakBtn = e.target.closest('[data-speak]');
    if (speakBtn) { speak(speakBtn.getAttribute('data-speak') || ''); return; }
    const go = e.target.closest('[data-go]');
    if (go) { e.preventDefault(); showScreen(go.dataset.go, go.dataset.region || go.dataset.id); return; }
    const card = e.target.closest('.card[data-screen]');
    if (card && !card.classList.contains('locked') && !card.dataset.locked) {
      showScreen(card.dataset.screen, card.dataset.id);
    }
  });

  document.getElementById('parent-btn')?.addEventListener('click', () => showScreen('parent'));
  updateHeader();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
