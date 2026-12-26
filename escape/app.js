// Moteur de jeu — Nonno Luigi-san

class SoundFX {
  constructor() {
    this.muted = false;
    this.ctx = null;
  }

  ensureCtx() {
    if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playTone(freq, duration, type = 'sine', gainVal = 0.12) {
    if (this.muted) return;
    this.ensureCtx();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    gain.gain.setValueAtTime(gainVal, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + duration);
  }

  card() { this.playTone(520, 0.12, 'triangle', 0.12); }
  success() {
    this.playTone(523.25, 0.14, 'sine', 0.12);
    setTimeout(() => this.playTone(659.25, 0.14, 'sine', 0.12), 100);
    setTimeout(() => this.playTone(783.99, 0.25, 'sine', 0.14), 200);
  }
  error() {
    this.playTone(180, 0.22, 'sawtooth', 0.12);
    setTimeout(() => this.playTone(140, 0.28, 'sawtooth', 0.12), 160);
  }
  win() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      setTimeout(() => this.playTone(f, 0.3, 'triangle', 0.14), i * 130);
    });
  }
}

const sfx = new SoundFX();

const state = {
  activeCards: [],
  discardedCards: [],
  discoveredHistory: new Set(),
  secondsLeft: 3600,
  timerInterval: null,
  penalties: 0,
  hintsUsed: 0,
  hintProgress: {}, // cardId -> index
  activeCodeCardId: null,
  codeInput: '',
  machineSpeed: 2,
  finished: false
};

// DOM Elements
const introScreen = document.getElementById('intro-screen');
const endScreen = document.getElementById('end-screen');
const cardsGrid = document.getElementById('cards-grid');
const timerDisplay = document.getElementById('timer-display');
const timerBox = document.getElementById('timer-box');
const penaltyFlash = document.getElementById('penalty-flash');
const drawInput = document.getElementById('draw-card-input');
const hintsCountEl = document.getElementById('hints-count');
const discardCountEl = document.getElementById('discard-count');

// Utilitaires
function formatTime(sec) {
  const s = Math.max(0, sec);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

function showToast(msg, variant = 'info') {
  const container = document.getElementById('toast-container');
  const el = document.createElement('div');
  el.className = `toast ${variant}`;
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3600);
}

function openModal(id) {
  document.getElementById(id).classList.remove('hidden');
}

function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
}

document.querySelectorAll('[data-close]').forEach((btn) => {
  btn.addEventListener('click', () => closeModal(btn.dataset.close));
});
document.querySelectorAll('.modal-backdrop').forEach((bg) => {
  bg.addEventListener('click', () => bg.closest('.modal').classList.add('hidden'));
});

// Timer & Pénalités
function startTimer() {
  clearInterval(state.timerInterval);
  timerDisplay.textContent = formatTime(state.secondsLeft);
  state.timerInterval = setInterval(() => {
    if (state.finished) return;
    state.secondsLeft -= 1;
    timerDisplay.textContent = formatTime(state.secondsLeft);
    if (state.secondsLeft <= 300) {
      timerBox.classList.add('warning');
    }
    if (state.secondsLeft <= 0) {
      endGame(false);
    }
  }, 1000);
}

function applyPenalty(seconds = 60, reason = 'Erreur ! -1 minute') {
  sfx.error();
  state.penalties += 1;
  state.secondsLeft = Math.max(0, state.secondsLeft - seconds);
  timerDisplay.textContent = formatTime(state.secondsLeft);
  penaltyFlash.classList.remove('hidden');
  setTimeout(() => penaltyFlash.classList.add('hidden'), 1400);
  showToast(reason, 'error');
  if (state.secondsLeft <= 0) {
    endGame(false);
  }
}

// Gestion des cartes
function drawCard(cardId, silent = false) {
  const id = Number(cardId);
  const card = GAME_DATA.cards[id];
  if (!card) {
    applyPenalty(60, `La carte ${cardId} n'existe pas ! (-1 min)`);
    return false;
  }
  if (state.activeCards.includes(id)) {
    if (!silent) showToast(`La carte ${id} est déjà sur votre table.`);
    return false;
  }
  if (state.discardedCards.includes(id)) {
    if (!silent) showToast(`La carte ${id} a déjà été défaussée.`);
    return false;
  }

  state.activeCards.push(id);
  state.discoveredHistory.add(id);
  if (!silent) {
    sfx.card();
    showToast(`Nouvelle carte prise : ${id} — ${card.title}`, 'success');
  }

  if (card.autoReveal) {
    card.autoReveal.forEach((subId) => drawCard(subId, true));
  }

  renderCards();
  if (id === 99) {
    endGame(true);
  }
  return true;
}

function discardCards(ids) {
  ids.forEach((id) => {
    const idx = state.activeCards.indexOf(id);
    if (idx !== -1) {
      state.activeCards.splice(idx, 1);
      if (!state.discardedCards.includes(id)) {
        state.discardedCards.push(id);
      }
    }
  });
  discardCountEl.textContent = String(state.discardedCards.length);
  renderCards();
}

function renderCards() {
  cardsGrid.innerHTML = '';
  state.activeCards.forEach((id) => {
    const card = GAME_DATA.cards[id];
    const el = document.createElement('article');
    el.className = `game-card type-${card.type}`;

    let actionBtnHtml = '';
    if (card.type === 'green') {
      actionBtnHtml = `<button class="card-btn action-primary" data-action="machine" data-id="${card.id}">⚙️ Ouvrir la Machine</button>`;
    } else if (card.type === 'yellow') {
      actionBtnHtml = `<button class="card-btn action-primary" data-action="code" data-id="${card.id}">🔢 Entrer le Code</button>`;
    } else if (card.type === 'blue' || card.type === 'red') {
      actionBtnHtml = `<button class="card-btn" data-action="combine" data-id="${card.id}">🔗 Combiner</button>`;
    }

    el.innerHTML = `
      <div class="card-header">
        <span class="card-num">#${card.id}</span>
        <span class="card-type-label">${card.typeLabel}</span>
      </div>
      <div class="card-art" data-zoom="${card.id}" title="Cliquer pour agrandir">${card.svg}</div>
      <div class="card-body">
        <h3 class="card-title">${card.title}</h3>
        <p class="card-text">${card.text}</p>
        <div class="card-actions">
          ${actionBtnHtml}
          <button class="card-btn" data-action="zoom" data-id="${card.id}">🔍 Agrandir</button>
        </div>
      </div>
    `;

    // Hotspots cachés dans le SVG
    el.querySelectorAll('.hidden-hotspot').forEach((hs) => {
      hs.addEventListener('click', (e) => {
        e.stopPropagation();
        drawCard(hs.dataset.card);
      });
    });

    el.querySelector('[data-zoom]').addEventListener('click', () => openInspectModal(card.id));
    el.querySelectorAll('[data-action]').forEach((btn) => {
      btn.addEventListener('click', () => handleCardAction(btn.dataset.action, Number(btn.dataset.id)));
    });

    cardsGrid.appendChild(el);
  });

  discardCountEl.textContent = String(state.discardedCards.length);
}

function handleCardAction(action, cardId) {
  if (action === 'zoom') openInspectModal(cardId);
  if (action === 'combine') openCombineModal(cardId);
  if (action === 'code') openCodeModal(cardId);
  if (action === 'machine') openModal('machine-modal');
}

function openInspectModal(cardId) {
  const card = GAME_DATA.cards[cardId];
  const body = document.getElementById('inspect-body');
  body.innerHTML = `
    <h3>Carte #${card.id} — ${card.title}</h3>
    <p class="modal-desc">${card.text}</p>
    <div class="inspect-svg-wrap">${card.svg}</div>
  `;
  body.querySelectorAll('.hidden-hotspot').forEach((hs) => {
    hs.addEventListener('click', () => {
      drawCard(hs.dataset.card);
    });
  });
  openModal('inspect-modal');
}

// Combiner Bleue + Rouge
function openCombineModal(preselectId = null) {
  const blueSelect = document.getElementById('combine-blue-select');
  const redSelect = document.getElementById('combine-red-select');
  blueSelect.innerHTML = '';
  redSelect.innerHTML = '';

  const blues = state.activeCards.filter((id) => GAME_DATA.cards[id].type === 'blue');
  const reds = state.activeCards.filter((id) => GAME_DATA.cards[id].type === 'red');

  if (blues.length === 0) {
    blueSelect.innerHTML = '<option value="">Aucune carte bleue</option>';
  } else {
    blues.forEach((id) => {
      const opt = document.createElement('option');
      opt.value = id;
      opt.textContent = `#${id} — ${GAME_DATA.cards[id].title}`;
      if (id === preselectId) opt.selected = true;
      blueSelect.appendChild(opt);
    });
  }

  if (reds.length === 0) {
    redSelect.innerHTML = '<option value="">Aucune carte rouge</option>';
  } else {
    reds.forEach((id) => {
      const opt = document.createElement('option');
      opt.value = id;
      opt.textContent = `#${id} — ${GAME_DATA.cards[id].title}`;
      if (id === preselectId) opt.selected = true;
      redSelect.appendChild(opt);
    });
  }

  updateCombinePreview();
  openModal('combine-modal');
}

function updateCombinePreview() {
  const b = Number(document.getElementById('combine-blue-select').value);
  const r = Number(document.getElementById('combine-red-select').value);
  const preview = document.getElementById('combine-preview');
  if (b && r) {
    preview.textContent = `${b} + ${r} = ${b + r}`;
  } else {
    preview.textContent = 'Sélectionnez une carte Bleue et une carte Rouge';
  }
}

document.getElementById('combine-blue-select').addEventListener('change', updateCombinePreview);
document.getElementById('combine-red-select').addEventListener('change', updateCombinePreview);

document.getElementById('confirm-combine-btn').addEventListener('click', () => {
  const b = Number(document.getElementById('combine-blue-select').value);
  const r = Number(document.getElementById('combine-red-select').value);
  if (!b || !r) {
    showToast('Il faut une carte Bleue et une carte Rouge !', 'error');
    return;
  }
  const key = [b, r].sort((x, y) => x - y).join('+');
  const combo = GAME_DATA.combinations[key];
  if (combo) {
    sfx.success();
    closeModal('combine-modal');
    showToast(combo.message, 'success');
    discardCards(combo.discard);
    drawCard(combo.result, true);
  } else {
    applyPenalty(60, `La combinaison ${b} + ${r} ne fonctionne pas ! (-1 min)`);
  }
});

// Code Jaune
function openCodeModal(cardId) {
  state.activeCodeCardId = cardId;
  state.codeInput = '';
  document.getElementById('code-card-num').textContent = cardId;
  updateCodeDisplay();
  openModal('code-modal');
}

function updateCodeDisplay() {
  const chars = state.codeInput.padEnd(4, '_').split('');
  document.getElementById('code-display').textContent = chars.join(' ');
}

document.querySelectorAll('.keypad .key').forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.key;
    if (key === 'clear') {
      state.codeInput = '';
      updateCodeDisplay();
    } else if (key === 'enter') {
      submitCode();
    } else if (state.codeInput.length < 4) {
      state.codeInput += key;
      updateCodeDisplay();
    }
  });
});

function submitCode() {
  if (state.codeInput.length < 4) {
    showToast('Entrez 4 chiffres !', 'error');
    return;
  }
  const rule = GAME_DATA.codes[state.activeCodeCardId];
  if (rule && state.codeInput === rule.code) {
    sfx.success();
    closeModal('code-modal');
    showToast(rule.message, 'success');
    drawCard(rule.result, true);
  } else {
    state.codeInput = '';
    updateCodeDisplay();
    applyPenalty(60, 'Code incorrect ! (-1 min)');
  }
}

// Machine Verte (33)
const tempSlider = document.getElementById('machine-temp');
const tempVal = document.getElementById('machine-temp-val');
const timeSlider = document.getElementById('machine-time');
const timeVal = document.getElementById('machine-time-val');

tempSlider.addEventListener('input', () => {
  tempVal.textContent = `${tempSlider.value}°C`;
});
timeSlider.addEventListener('input', () => {
  timeVal.textContent = `${timeSlider.value} min`;
});

document.querySelectorAll('.speed-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.speed-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    state.machineSpeed = Number(btn.dataset.speed);
  });
});

document.getElementById('run-machine-btn').addEventListener('click', () => {
  const t = Number(tempSlider.value);
  const s = state.machineSpeed;
  const dur = Number(timeSlider.value);
  const sol = GAME_DATA.machine.solution;

  if (t === sol.temp && s === sol.speed && dur === sol.time) {
    sfx.success();
    closeModal('machine-modal');
    showToast(GAME_DATA.machine.message, 'success');
    drawCard(GAME_DATA.machine.result, true);
  } else {
    applyPenalty(60, 'Mauvais réglages sur la turbine ! (-1 min)');
  }
});

// Indices
document.getElementById('open-hint-btn').addEventListener('click', () => {
  const list = document.getElementById('hint-card-list');
  const out = document.getElementById('hint-output');
  list.innerHTML = '';
  out.classList.add('hidden');

  state.activeCards.forEach((id) => {
    const card = GAME_DATA.cards[id];
    if (!card.hints || card.hints.length === 0) return;
    const btn = document.createElement('button');
    btn.className = 'hint-item-btn';
    btn.textContent = `Carte #${id} — ${card.title}`;
    btn.addEventListener('click', () => {
      const idx = state.hintProgress[id] || 0;
      const hintText = card.hints[Math.min(idx, card.hints.length - 1)];
      state.hintProgress[id] = idx + 1;
      state.hintsUsed += 1;
      hintsCountEl.textContent = String(state.hintsUsed);
      out.textContent = `💡 Indice (#${id}) : ${hintText}`;
      out.classList.remove('hidden');
    });
    list.appendChild(btn);
  });

  openModal('hint-modal');
});

// Défausse
document.getElementById('toggle-discard-btn').addEventListener('click', () => {
  const list = document.getElementById('discard-list');
  list.innerHTML = '';
  if (state.discardedCards.length === 0) {
    list.innerHTML = '<p class="modal-desc">Aucune carte défaussée pour le moment.</p>';
  } else {
    state.discardedCards.forEach((id) => {
      const c = GAME_DATA.cards[id];
      const div = document.createElement('div');
      div.className = 'discard-item';
      div.textContent = `#${id} — ${c.title} (${c.typeLabel})`;
      list.appendChild(div);
    });
  }
  openModal('discard-modal');
});

// Prendre une carte manuellement
document.getElementById('draw-card-btn').addEventListener('click', () => {
  if (!drawInput.value) return;
  drawCard(drawInput.value);
  drawInput.value = '';
});
drawInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && drawInput.value) {
    drawCard(drawInput.value);
    drawInput.value = '';
  }
});

document.getElementById('open-combine-btn').addEventListener('click', () => openCombineModal());

document.getElementById('toggle-sound-btn').addEventListener('click', (e) => {
  sfx.muted = !sfx.muted;
  e.target.textContent = sfx.muted ? '🔇' : '🔊';
});

// Démarrage & Fin
function startGame() {
  state.activeCards = [];
  state.discardedCards = [];
  state.discoveredHistory = new Set();
  state.secondsLeft = 3600;
  state.penalties = 0;
  state.hintsUsed = 0;
  state.hintProgress = {};
  state.finished = false;
  hintsCountEl.textContent = '0';
  timerBox.classList.remove('warning');

  introScreen.classList.add('hidden');
  endScreen.classList.add('hidden');
  drawCard(GAME_DATA.startCard, true);
  startTimer();
}

function endGame(won) {
  state.finished = true;
  clearInterval(state.timerInterval);

  const starsEl = document.getElementById('end-stars');
  const titleEl = document.getElementById('end-title');
  const subEl = document.getElementById('end-subtitle');

  if (won) {
    sfx.win();
    let stars = 5;
    if (state.secondsLeft < 2400) stars -= 1;
    if (state.secondsLeft < 1200) stars -= 1;
    if (state.penalties > 0) stars -= 1;
    if (state.hintsUsed > 2) stars -= 1;
    stars = Math.max(1, stars);

    starsEl.textContent = '⭐'.repeat(stars) + '☆'.repeat(5 - stars);
    titleEl.textContent = 'ÉVASION RÉUSSIE !';
    subEl.textContent = 'Vous avez sauvé le légendaire Gelato Parmigiano-Matcha de Parme à Kyoto !';
  } else {
    sfx.error();
    starsEl.textContent = '🫠';
    titleEl.textContent = 'TEMPS ÉCOULÉ !';
    subEl.textContent = 'Les congélateurs ont fondu... Mais vous pouvez retenter votre chance !';
  }

  document.getElementById('stat-time').textContent = formatTime(state.secondsLeft);
  document.getElementById('stat-penalties').textContent = String(state.penalties);
  document.getElementById('stat-hints').textContent = String(state.hintsUsed);
  endScreen.classList.remove('hidden');
}

document.getElementById('start-game-btn').addEventListener('click', startGame);
document.getElementById('restart-btn').addEventListener('click', startGame);
