// =========================================================
// Carlotta à Rome — La Quête de la Pizza Romaine
// =========================================================

const INGREDIENTS = {
  tomate:      { label: 'Sauce tomate', emoji: '🍅' },
  mozzarella:  { label: 'Mozzarella',   emoji: '🧀' },
  basilic:     { label: 'Basilic',      emoji: '🌿' },
  salami:      { label: 'Salame piquant', emoji: '🌶️' },
  champignons: { label: 'Champignons',  emoji: '🍄' },
  olives:      { label: 'Olives noires', emoji: '🫒' },
  artichaut:   { label: 'Artichaut',    emoji: '🥬' },
  anchois:     { label: 'Anchois',      emoji: '🐟' },
  jambon:      { label: 'Prosciutto',   emoji: '🥓' },
  gorgonzola:  { label: 'Gorgonzola',   emoji: '🔵' },
  poivron:     { label: 'Poivrons',     emoji: '🫑' },
  ananas:      { label: 'Ananas',       emoji: '🍍' }
};

const PIZZAS = [
  {
    id: 'margherita',
    name: 'Margherita',
    base: 'tomate',
    ingredients: ['tomate', 'mozzarella', 'basilic']
  },
  {
    id: 'marinara',
    name: 'Marinara',
    base: 'tomate',
    ingredients: ['tomate', 'basilic']
  },
  {
    id: 'diavola',
    name: 'Diavola',
    base: 'tomate',
    ingredients: ['tomate', 'mozzarella', 'salami', 'olives']
  },
  {
    id: 'capricciosa',
    name: 'Capricciosa',
    base: 'tomate',
    ingredients: ['tomate', 'mozzarella', 'jambon', 'champignons', 'artichaut', 'olives']
  },
  {
    id: 'napoli',
    name: 'Napoli',
    base: 'tomate',
    ingredients: ['tomate', 'mozzarella', 'anchois', 'olives']
  },
  {
    id: 'quattro_formaggi',
    name: 'Quattro Formaggi',
    base: 'bianca',
    ingredients: ['mozzarella', 'gorgonzola', 'basilic']
  },
  {
    id: 'prosciutto_funghi',
    name: 'Prosciutto & Funghi',
    base: 'tomate',
    ingredients: ['tomate', 'mozzarella', 'jambon', 'champignons']
  },
  {
    id: 'ortolana',
    name: 'Ortolana',
    base: 'tomate',
    ingredients: ['tomate', 'mozzarella', 'poivron', 'champignons', 'olives']
  },
  {
    id: 'romana_carciofi',
    name: 'Romana Carciofi',
    base: 'bianca',
    ingredients: ['mozzarella', 'artichaut', 'basilic']
  },
  {
    id: 'funghi_bianca',
    name: 'Funghi Bianca',
    base: 'bianca',
    ingredients: ['mozzarella', 'champignons', 'gorgonzola']
  },
  {
    id: 'peperoni_piccante',
    name: 'Peperonata',
    base: 'tomate',
    ingredients: ['tomate', 'mozzarella', 'poivron', 'salami']
  },
  {
    id: 'hawaienne',
    name: 'Hawaïenne (Piège !)',
    base: 'tomate',
    ingredients: ['tomate', 'mozzarella', 'jambon', 'ananas']
  }
];

const DISTRICTS = [
  'Trastevere',
  'Campo de’ Fiori',
  'Piazza Navona',
  'Monti',
  'Testaccio',
  'Pantheon',
  'Colosseo',
  'Piazza di Spagna'
];

const PRAISE_PHRASES = [
  'Mamma mia, perfetto ! 🇮🇹',
  'Buonissimo ! Carlotta adore !',
  'Bravissima ! Bellissima pizza !',
  'Delizioso ! Quel flair romain !',
  'Grazie mille ! En plein dans le mille !'
];

const OOPS_PHRASES = [
  'Nooo ! Pas cette pizza !',
  'Aïe ! Regarde bien les ingrédients !',
  'Mamma mia, ce n’est pas la bonne !',
  'Carlotta fait la grimace...'
];

// =========================================================
// SVG Illustrations
// =========================================================

function getCarlottaSVG(mood = 'happy') {
  const mouth = mood === 'excited'
    ? '<path d="M42 66 Q50 77 58 66 Z" fill="#CD212A" stroke="#2C1810" stroke-width="2"/>'
    : mood === 'oops'
      ? '<ellipse cx="50" cy="69" rx="5" ry="6" fill="#CD212A" stroke="#2C1810" stroke-width="2"/>'
      : mood === 'thinking'
        ? '<path d="M44 68 Q50 66 56 69" fill="none" stroke="#2C1810" stroke-width="2.5" stroke-linecap="round"/>'
        : '<path d="M42 66 Q50 73 58 66" fill="none" stroke="#2C1810" stroke-width="2.6" stroke-linecap="round"/>';

  const brows = mood === 'oops'
    ? '<path d="M35 46 L44 49 M65 46 L56 49" stroke="#2C1810" stroke-width="2.4" stroke-linecap="round"/>'
    : '<path d="M35 47 Q40 44 44 47 M56 47 Q60 44 65 47" fill="none" stroke="#2C1810" stroke-width="2.2" stroke-linecap="round"/>';

  return `
    <svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true">
      <!-- Circle badge background -->
      <circle cx="50" cy="50" r="47" fill="#FFF8EC" stroke="#008C45" stroke-width="4"/>
      <circle cx="50" cy="50" r="43" fill="none" stroke="#CD212A" stroke-width="1.5" stroke-dasharray="6 4"/>
      <!-- Back hair -->
      <path d="M22 52 C20 28 34 16 50 16 C66 16 80 28 78 52 C78 70 72 80 65 84 L35 84 C28 80 22 70 22 52 Z" fill="#3B2314"/>
      <!-- Shoulders / Green Italian top -->
      <path d="M24 91 C27 77 38 74 50 74 C62 74 73 77 76 91 Z" fill="#008C45"/>
      <!-- Red neckerchief -->
      <path d="M39 75 L50 86 L61 75 Z" fill="#CD212A"/>
      <!-- Neck -->
      <rect x="44" y="67" width="12" height="10" rx="4" fill="#F8C9A6"/>
      <!-- Face -->
      <ellipse cx="50" cy="53" rx="20" ry="22" fill="#FAD2B4"/>
      <!-- Rosy cheeks -->
      <ellipse cx="37" cy="59" rx="4.2" ry="2.5" fill="#F87171" opacity="0.5"/>
      <ellipse cx="63" cy="59" rx="4.2" ry="2.5" fill="#F87171" opacity="0.5"/>
      <!-- Eyes -->
      <circle cx="41" cy="53" r="3.2" fill="#2C1810"/>
      <circle cx="59" cy="53" r="3.2" fill="#2C1810"/>
      <circle cx="42" cy="51.8" r="1.1" fill="#FFFFFF"/>
      <circle cx="60" cy="51.8" r="1.1" fill="#FFFFFF"/>
      ${brows}
      ${mouth}
      <!-- Front wavy bangs -->
      <path d="M29 44 C31 27 42 21 53 22 C63 23 70 30 71 44 C65 36 58 34 50 35 C42 36 35 37 29 44 Z" fill="#3B2314"/>
      <!-- Italian Tricolor Hair Ribbon -->
      <rect x="33" y="24" width="11" height="5" rx="2" fill="#008C45" transform="rotate(-10 38 26)"/>
      <rect x="44" y="22.5" width="11" height="5" rx="1" fill="#FFFFFF"/>
      <rect x="55" y="24" width="11" height="5" rx="2" fill="#CD212A" transform="rotate(10 60 26)"/>
    </svg>
  `;
}

function getPizzaSVG(pizza) {
  const isRed = pizza.base === 'tomate';
  const hasMozza = pizza.ingredients.includes('mozzarella');
  const ings = new Set(pizza.ingredients);

  let toppingsSVG = '';

  if (hasMozza) {
    toppingsSVG += `
      <circle cx="40" cy="40" r="8" fill="#FFFDF5" opacity="0.92"/>
      <circle cx="62" cy="38" r="7" fill="#FFFDF5" opacity="0.92"/>
      <circle cx="48" cy="58" r="8.5" fill="#FFFDF5" opacity="0.92"/>
      <circle cx="66" cy="56" r="6.5" fill="#FFFDF5" opacity="0.92"/>
      <circle cx="35" cy="57" r="6" fill="#FFFDF5" opacity="0.92"/>
    `;
  }

  if (ings.has('gorgonzola')) {
    toppingsSVG += `
      <polygon points="44,33 51,35 48,42" fill="#60A5FA" opacity="0.85"/>
      <polygon points="56,50 63,53 58,59" fill="#60A5FA" opacity="0.85"/>
      <polygon points="36,52 42,49 41,57" fill="#60A5FA" opacity="0.85"/>
    `;
  }

  if (ings.has('jambon')) {
    toppingsSVG += `
      <path d="M33 43 Q40 37 46 44 Q41 49 33 43 Z" fill="#FB7185"/>
      <path d="M55 34 Q63 31 67 39 Q59 43 55 34 Z" fill="#FB7185"/>
      <path d="M44 62 Q52 57 57 65 Q49 69 44 62 Z" fill="#FB7185"/>
    `;
  }

  if (ings.has('salami')) {
    toppingsSVG += `
      <circle cx="40" cy="37" r="5.5" fill="#B91C1C" stroke="#FCA5A5" stroke-width="0.8"/>
      <circle cx="62" cy="42" r="5.5" fill="#B91C1C" stroke="#FCA5A5" stroke-width="0.8"/>
      <circle cx="46" cy="58" r="5.5" fill="#B91C1C" stroke="#FCA5A5" stroke-width="0.8"/>
      <circle cx="60" cy="61" r="5" fill="#B91C1C" stroke="#FCA5A5" stroke-width="0.8"/>
    `;
  }

  if (ings.has('champignons')) {
    toppingsSVG += `
      <g fill="#D6C7B2" stroke="#785A40" stroke-width="1">
        <path d="M33 50 C33 45 41 45 41 50 L39 50 L39 54 L35 54 L35 50 Z"/>
        <path d="M54 34 C54 29 62 29 62 34 L60 34 L60 38 L56 38 L56 34 Z"/>
        <path d="M56 57 C56 52 64 52 64 57 L62 57 L62 61 L58 61 L58 57 Z"/>
      </g>
    `;
  }

  if (ings.has('artichaut')) {
    toppingsSVG += `
      <g fill="#84CC16" stroke="#3F6212" stroke-width="0.8">
        <polygon points="48,33 53,41 43,41"/>
        <polygon points="33,55 39,62 30,63"/>
        <polygon points="64,48 70,55 61,56"/>
      </g>
    `;
  }

  if (ings.has('poivron')) {
    toppingsSVG += `
      <path d="M34 39 Q41 34 45 40" fill="none" stroke="#16A34A" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M55 62 Q63 59 66 52" fill="none" stroke="#FACC15" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M46 47 Q52 44 55 50" fill="none" stroke="#EA580C" stroke-width="3.2" stroke-linecap="round"/>
    `;
  }

  if (ings.has('anchois')) {
    toppingsSVG += `
      <g stroke="#475569" stroke-width="2.6" stroke-linecap="round">
        <path d="M36 41 Q43 44 48 40"/>
        <path d="M53 56 Q60 59 65 55"/>
        <path d="M44 63 Q51 66 55 62"/>
      </g>
    `;
  }

  if (ings.has('olives')) {
    toppingsSVG += `
      <circle cx="49" cy="44" r="3" fill="none" stroke="#1F2937" stroke-width="2.4"/>
      <circle cx="64" cy="52" r="3" fill="none" stroke="#1F2937" stroke-width="2.4"/>
      <circle cx="38" cy="61" r="3" fill="none" stroke="#1F2937" stroke-width="2.4"/>
    `;
  }

  if (ings.has('basilic')) {
    toppingsSVG += `
      <ellipse cx="48" cy="48" rx="5.5" ry="3" fill="#008C45" transform="rotate(-25 48 48)"/>
      <ellipse cx="59" cy="39" rx="5" ry="2.8" fill="#16A34A" transform="rotate(30 59 39)"/>
      <ellipse cx="38" cy="52" rx="4.8" ry="2.6" fill="#008C45" transform="rotate(15 38 52)"/>
    `;
  }

  if (ings.has('ananas')) {
    toppingsSVG += `
      <g fill="#FACC15" stroke="#CA8A04" stroke-width="0.8">
        <rect x="38" y="38" width="7" height="6" rx="1.5" transform="rotate(12 41 41)"/>
        <rect x="57" y="45" width="7" height="6" rx="1.5" transform="rotate(-18 60 48)"/>
        <rect x="44" y="57" width="7" height="6" rx="1.5" transform="rotate(8 47 60)"/>
      </g>
    `;
  }

  return `
    <svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true">
      <!-- Wooden peel shadow -->
      <circle cx="50" cy="52" r="44" fill="#E7C89B" opacity="0.45"/>
      <!-- Golden Roman Crust -->
      <circle cx="50" cy="50" r="42" fill="#E09F4B" stroke="#B87324" stroke-width="2.5"/>
      <!-- Sauce / Base -->
      <circle cx="50" cy="50" r="35" fill="${isRed ? '#CD212A' : '#FDE68A'}"/>
      <!-- Subtle slice lines -->
      <g stroke="rgba(44,24,16,0.12)" stroke-width="1">
        <line x1="50" y1="15" x2="50" y2="85"/>
        <line x1="15" y1="50" x2="85" y2="50"/>
        <line x1="25" y1="25" x2="75" y2="75"/>
        <line x1="75" y1="25" x2="25" y2="75"/>
      </g>
      <!-- Toppings -->
      ${toppingsSVG}
    </svg>
  `;
}

// =========================================================
// Sound Engine (Web Audio API, no external files)
// =========================================================

class SoundFX {
  constructor() {
    this.enabled = true;
    this.ctx = null;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playTone(freq, duration, type = 'sine', delay = 0, vol = 0.14) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  correct(combo = 1) {
    const base = 523.25 + Math.min(combo, 6) * 35;
    this.playTone(base, 0.11, 'triangle', 0);
    this.playTone(base * 1.25, 0.16, 'triangle', 0.08);
  }

  wrong() {
    this.playTone(220, 0.14, 'sawtooth', 0, 0.1);
    this.playTone(175, 0.22, 'sawtooth', 0.1, 0.1);
  }

  gameover() {
    this.playTone(523.25, 0.12, 'triangle', 0);
    this.playTone(659.25, 0.12, 'triangle', 0.12);
    this.playTone(783.99, 0.28, 'triangle', 0.24);
  }
}

const sfx = new SoundFX();

// =========================================================
// Confetti (Italian Tricolor + Gold)
// =========================================================

function launchConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#008C45', '#FFFFFF', '#CD212A', '#F59E0B'];
  const pieces = Array.from({ length: 45 }, () => ({
    x: canvas.width / 2 + (Math.random() - 0.5) * 140,
    y: canvas.height * 0.45,
    vx: (Math.random() - 0.5) * 9,
    vy: -Math.random() * 8 - 3,
    size: Math.random() * 7 + 5,
    color: colors[Math.floor(Math.random() * colors.length)],
    rot: Math.random() * Math.PI,
    vrot: (Math.random() - 0.5) * 0.25
  }));

  let frame = 0;
  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.32;
      p.rot += p.vrot;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      ctx.restore();
    });
    frame++;
    if (frame < 55) {
      requestAnimationFrame(tick);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  requestAnimationFrame(tick);
}

// =========================================================
// Game State & Logic
// =========================================================

const state = {
  mode: 'balade', // 'balade' | 'chrono'
  score: 0,
  lives: 3,
  round: 0,
  combo: 0,
  maxStreak: 0,
  pizzasServed: 0,
  timeLeft: 60,
  timerInterval: null,
  locked: false,
  currentTargetId: null,
  bestPizza: null,
  bestPizzaPoints: 0,
  bestScore: Number(localStorage.getItem('carlotta_best_score') || 0)
};

// DOM Elements
const screens = {
  start: document.getElementById('screen-start'),
  game: document.getElementById('screen-game'),
  gameover: document.getElementById('screen-gameover')
};

const els = {
  heroAvatar: document.getElementById('hero-avatar'),
  gameAvatar: document.getElementById('game-avatar'),
  gameoverAvatar: document.getElementById('gameover-avatar'),
  bestScoreVal: document.getElementById('best-score-val'),
  hudDistrict: document.getElementById('hud-district'),
  hudVitalLabel: document.getElementById('hud-vital-label'),
  hudVital: document.getElementById('hud-vital'),
  hudScore: document.getElementById('hud-score'),
  timerTrack: document.getElementById('timer-track'),
  timerFill: document.getElementById('timer-fill'),
  comboBadge: document.getElementById('combo-badge'),
  orderText: document.getElementById('order-text'),
  ingredientChips: document.getElementById('ingredient-chips'),
  pizzaGrid: document.getElementById('pizza-grid'),
  feedbackBanner: document.getElementById('feedback-banner'),
  finalScore: document.getElementById('final-score'),
  finalPizzas: document.getElementById('final-pizzas'),
  finalStreak: document.getElementById('final-streak'),
  gameoverTitle: document.getElementById('gameover-title'),
  gameoverRank: document.getElementById('gameover-rank'),
  sharedPizzaSvg: document.getElementById('shared-pizza-svg'),
  sharedPizzaName: document.getElementById('shared-pizza-name'),
  sharedPizzaText: document.getElementById('shared-pizza-text'),
  newRecordMsg: document.getElementById('new-record-msg'),
  modalMenu: document.getElementById('modal-menu'),
  menuList: document.getElementById('menu-list'),
  btnSound: document.getElementById('btn-sound')
};

function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.remove('active'));
  screens[name].classList.add('active');
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Generates a round where EXACTLY ONE pizza among the 4 choices satisfies all rules.
 */
function buildChallenge(roundNum) {
  const allIngredientKeys = Object.keys(INGREDIENTS);

  for (let attempt = 0; attempt < 80; attempt++) {
    const pool = shuffle(PIZZAS);
    const candidates = pool.slice(0, 4);
    const target = candidates[Math.floor(Math.random() * candidates.length)];

    let wants = [];
    let avoids = [];

    if (roundNum <= 2) {
      // 1 required ingredient
      const ing = target.ingredients[Math.floor(Math.random() * target.ingredients.length)];
      wants = [ing];
    } else if (roundNum <= 5) {
      // 2 required ingredients
      const shuffledIngs = shuffle(target.ingredients);
      wants = shuffledIngs.slice(0, Math.min(2, shuffledIngs.length));
    } else {
      // 1 or 2 required + 1 forbidden ingredient
      const shuffledIngs = shuffle(target.ingredients);
      wants = shuffledIngs.slice(0, Math.min(2, shuffledIngs.length));
      const notInTarget = allIngredientKeys.filter(k => !target.ingredients.includes(k));
      if (notInTarget.length > 0) {
        avoids = [notInTarget[Math.floor(Math.random() * notInTarget.length)]];
      }
    }

    // Verify uniqueness among the 4 displayed pizzas
    const matching = candidates.filter(p =>
      wants.every(w => p.ingredients.includes(w)) &&
      avoids.every(a => !p.ingredients.includes(a))
    );

    if (matching.length === 1 && matching[0].id === target.id) {
      return { candidates, target, wants, avoids };
    }
  }

  // Fallback guaranteed unique challenge
  const fallbackCandidates = [PIZZAS[0], PIZZAS[2], PIZZAS[4], PIZZAS[5]];
  return {
    candidates: fallbackCandidates,
    target: PIZZAS[2],
    wants: ['salami'],
    avoids: []
  };
}

function renderRound() {
  state.round += 1;
  state.locked = false;

  const district = DISTRICTS[(state.round - 1) % DISTRICTS.length];
  els.hudDistrict.textContent = district;
  els.gameAvatar.innerHTML = getCarlottaSVG('thinking');

  const { candidates, target, wants, avoids } = buildChallenge(state.round);
  state.currentTargetId = target.id;

  // Build order sentence
  const wantText = wants.map(w => INGREDIENTS[w].label).join(' + ');
  const avoidText = avoids.length > 0
    ? ` mais sans ${avoids.map(a => INGREDIENTS[a].label).join(', ')}`
    : '';
  els.orderText.textContent = `Je veux : ${wantText}${avoidText} !`;

  // Ingredient chips
  els.ingredientChips.innerHTML = '';
  wants.forEach(w => {
    const chip = document.createElement('span');
    chip.className = 'chip want';
    chip.textContent = `✓ ${INGREDIENTS[w].emoji} ${INGREDIENTS[w].label}`;
    els.ingredientChips.appendChild(chip);
  });
  avoids.forEach(a => {
    const chip = document.createElement('span');
    chip.className = 'chip avoid';
    chip.textContent = `✕ Sans ${INGREDIENTS[a].emoji} ${INGREDIENTS[a].label}`;
    els.ingredientChips.appendChild(chip);
  });

  // Render 4 pizza cards
  els.pizzaGrid.innerHTML = '';
  candidates.forEach(pizza => {
    const card = document.createElement('button');
    card.className = 'pizza-card';
    card.type = 'button';
    card.dataset.pizzaId = pizza.id;

    const emojis = pizza.ingredients.map(i => INGREDIENTS[i].emoji).join(' ');
    card.innerHTML = `
      <div class="pizza-svg-wrap">${getPizzaSVG(pizza)}</div>
      <div class="pizza-name">${pizza.name}</div>
      <div class="pizza-ing-preview">${emojis}</div>
    `;

    card.addEventListener('click', () => handlePizzaTap(pizza.id, card));
    els.pizzaGrid.appendChild(card);
  });
}

function showFeedback(text, isOk) {
  els.feedbackBanner.textContent = text;
  els.feedbackBanner.className = `feedback-banner ${isOk ? 'ok' : 'err'}`;
  clearTimeout(showFeedback._t);
  showFeedback._t = setTimeout(() => {
    els.feedbackBanner.classList.add('hidden');
  }, 1100);
}

function updateHUD() {
  els.hudScore.textContent = state.score;
  if (state.mode === 'balade') {
    els.hudVitalLabel.textContent = 'Vies';
    els.hudVital.textContent = '❤️'.repeat(Math.max(0, state.lives)) + '🖤'.repeat(Math.max(0, 3 - state.lives));
    els.timerFill.style.width = '100%';
  } else {
    els.hudVitalLabel.textContent = 'Chrono';
    els.hudVital.textContent = `${Math.max(0, state.timeLeft)}s`;
    els.timerFill.style.width = `${Math.max(0, (state.timeLeft / 60) * 100)}%`;
  }

  if (state.combo >= 2) {
    els.comboBadge.textContent = `x${Math.min(state.combo, 5)} 🔥`;
    els.comboBadge.classList.remove('hidden');
  } else {
    els.comboBadge.classList.add('hidden');
  }
}

function handlePizzaTap(pizzaId, cardEl) {
  if (state.locked) return;
  state.locked = true;

  if (pizzaId === state.currentTargetId) {
    cardEl.classList.add('correct');
    state.combo += 1;
    state.maxStreak = Math.max(state.maxStreak, state.combo);
    state.pizzasServed += 1;
    const multiplier = Math.min(state.combo, 5);
    const pts = 100 * multiplier;
    state.score += pts;

    if (pts >= state.bestPizzaPoints) {
      state.bestPizzaPoints = pts;
      state.bestPizza = PIZZAS.find(p => p.id === pizzaId) || state.bestPizza;
    }

    if (state.mode === 'chrono' && state.combo % 3 === 0) {
      state.timeLeft = Math.min(60, state.timeLeft + 2);
    }

    sfx.correct(state.combo);
    els.gameAvatar.innerHTML = getCarlottaSVG('excited');
    const phrase = PRAISE_PHRASES[Math.floor(Math.random() * PRAISE_PHRASES.length)];
    showFeedback(`${phrase} (+${pts})`, true);

    if (state.combo >= 3 && state.combo % 3 === 0) {
      launchConfetti();
    }

    updateHUD();
    setTimeout(() => {
      if (screens.game.classList.contains('active')) renderRound();
    }, 650);
  } else {
    cardEl.classList.add('wrong');
    state.combo = 0;
    sfx.wrong();
    els.gameAvatar.innerHTML = getCarlottaSVG('oops');

    // Highlight the right answer briefly
    const rightCard = els.pizzaGrid.querySelector(`[data-pizza-id="${state.currentTargetId}"]`);
    if (rightCard) rightCard.classList.add('correct');

    const phrase = OOPS_PHRASES[Math.floor(Math.random() * OOPS_PHRASES.length)];
    showFeedback(phrase, false);

    if (state.mode === 'balade') {
      state.lives -= 1;
    } else {
      state.timeLeft = Math.max(0, state.timeLeft - 3);
    }

    updateHUD();

    setTimeout(() => {
      if (state.mode === 'balade' && state.lives <= 0) {
        endGame();
      } else if (state.mode === 'chrono' && state.timeLeft <= 0) {
        endGame();
      } else {
        renderRound();
      }
    }, 900);
  }
}

function startGame() {
  sfx.init();
  clearInterval(state.timerInterval);

  state.score = 0;
  state.lives = 3;
  state.round = 0;
  state.combo = 0;
  state.maxStreak = 0;
  state.pizzasServed = 0;
  state.timeLeft = 60;
  state.locked = false;
  state.bestPizza = null;
  state.bestPizzaPoints = 0;

  els.timerTrack.classList.toggle('hidden', state.mode === 'balade');
  showScreen('game');
  updateHUD();
  renderRound();

  if (state.mode === 'chrono') {
    state.timerInterval = setInterval(() => {
      state.timeLeft -= 1;
      updateHUD();
      if (state.timeLeft <= 0) {
        endGame();
      }
    }, 1000);
  }
}

function getRankTitle(score) {
  if (score >= 3000) return '👑 Maestra Pizzaiola di Roma';
  if (score >= 1500) return '🛵 Reine de Trastevere';
  if (score >= 700)  return '🏛️ Gourmande du Colisée';
  return '🍕 Apprentie Pizzaiola';
}

function endGame() {
  clearInterval(state.timerInterval);
  sfx.gameover();

  els.finalScore.textContent = state.score;
  els.finalPizzas.textContent = state.pizzasServed;
  els.finalStreak.textContent = state.maxStreak;
  els.gameoverRank.textContent = getRankTitle(state.score);
  els.gameoverTitle.textContent = state.score >= 1000 ? 'Bravissima !' : 'Bien joué !';
  els.gameoverAvatar.innerHTML = getCarlottaSVG(state.score >= 700 ? 'excited' : 'happy');

  const topPizza = state.bestPizza || PIZZAS[0];
  els.sharedPizzaSvg.innerHTML = getPizzaSVG(topPizza);
  els.sharedPizzaName.textContent = topPizza.name;
  els.sharedPizzaText.innerHTML = state.bestPizza
    ? `Carlotta partage sa meilleure pizza (<strong>${topPizza.name}</strong>) avec <strong>Seb</strong> et <strong>Fred</strong> ! Buon appetito !`
    : `Carlotta offre une <strong>${topPizza.name}</strong> à <strong>Seb</strong> et <strong>Fred</strong> pour la prochaine tournée !`;

  const isNewRecord = state.score > state.bestScore;
  if (isNewRecord) {
    state.bestScore = state.score;
    localStorage.setItem('carlotta_best_score', String(state.bestScore));
    els.bestScoreVal.textContent = state.bestScore;
    launchConfetti();
  }
  els.newRecordMsg.classList.toggle('hidden', !isNewRecord);

  showScreen('gameover');
}

// =========================================================
// Menu Modal & Event Bindings
// =========================================================

function populateMenuModal() {
  els.menuList.innerHTML = '';
  PIZZAS.forEach(pizza => {
    const item = document.createElement('div');
    item.className = 'menu-item';
    const ingText = pizza.ingredients
      .map(i => `${INGREDIENTS[i].emoji} ${INGREDIENTS[i].label}`)
      .join(' • ');

    item.innerHTML = `
      <div class="menu-item-svg">${getPizzaSVG(pizza)}</div>
      <div class="menu-item-info">
        <h4>${pizza.name}</h4>
        <p>${ingText}</p>
      </div>
    `;
    els.menuList.appendChild(item);
  });
}

function init() {
  els.heroAvatar.innerHTML = getCarlottaSVG('happy');
  els.bestScoreVal.textContent = state.bestScore;
  populateMenuModal();

  // Mode selector
  document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      state.mode = btn.dataset.mode;
    });
  });

  document.getElementById('btn-start').addEventListener('click', startGame);
  document.getElementById('btn-replay').addEventListener('click', startGame);
  document.getElementById('btn-home').addEventListener('click', () => {
    clearInterval(state.timerInterval);
    showScreen('start');
  });

  // Sound toggle
  els.btnSound.addEventListener('click', () => {
    sfx.enabled = !sfx.enabled;
    els.btnSound.textContent = sfx.enabled ? '🔊' : '🔇';
  });

  // Modal controls
  document.getElementById('btn-menu').addEventListener('click', () => {
    els.modalMenu.classList.remove('hidden');
  });
  document.getElementById('btn-close-modal').addEventListener('click', () => {
    els.modalMenu.classList.add('hidden');
  });
  document.getElementById('modal-backdrop').addEventListener('click', () => {
    els.modalMenu.classList.add('hidden');
  });
}

init();
