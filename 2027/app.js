// ============================================================
// UNLOCK! RÉVEILLON — Jeu & Cartoon Graphique Interactif
// ============================================================

const state = {
  started: false,
  phase: 'playing', // 'playing' | 'midnight' | 'epilogue'
  camera: 'wide',   // 'wide' | 'charlotte' | 'antoine' | 'fred'
  secondsLeft: 180, // 23:57:00 -> 00:00:00 (runs at 3x speed = ~60s)
  bubblesDone: 0,
  bubblesGoal: 3,
  bubbleProgress: 0,
  isBlowing: false,
  secretsFound: [false, false, false],
  secretCodes: ['AN', 'NE', 'E'],
  antoineUvBlowProgress: 0,
  antoineUvBlowDone: false,
  antoineIsBlowing: false,
  fred2027Done: false,
  pastryTreeVisible: false,
  grinchVisible: false,
  grinchX: 840,
  fredAwake: 75, // 0..100
  tvScene: 0,    // 0: cue cards, 1: dancing PM
  soundOn: true,
  midnightTimer: null,
};

// DOM Elements
const sceneCanvas = document.getElementById('sceneCanvas');
const actionOverlay = document.getElementById('actionOverlay');
const actionSlot = document.getElementById('actionSlot');
const cameraTag = document.getElementById('cameraTag');
const clockDisplay = document.getElementById('clockDisplay');
const clockBox = document.getElementById('clockBox');
const bubblesScore = document.getElementById('bubblesScore');
const secretsScore = document.getElementById('secretsScore');
const cluesDisplay = document.getElementById('cluesDisplay');
const clueChip1 = document.getElementById('clueChip1');
const clueChip2 = document.getElementById('clueChip2');
const clueChip3 = document.getElementById('clueChip3');
const fredAwakeBar = document.getElementById('fredAwakeBar');
const narratorText = document.getElementById('narratorText');
const missionText = document.getElementById('missionText');
const tvToast = document.getElementById('tvToast');
const confettiLayer = document.getElementById('confettiLayer');
const soundToggleBtn = document.getElementById('soundToggleBtn');
const restartBtn = document.getElementById('restartBtn');
const camButtons = document.querySelectorAll('.cam-btn');
const startOverlay = document.getElementById('startOverlay');
const startGameBtn = document.getElementById('startGameBtn');
const rotateBanner = document.getElementById('rotateBanner');
const dismissRotateBtn = document.getElementById('dismissRotateBtn');

// ============================================================
// Web Audio Synth + "Love Is All Around" Style Ballad (PC & iOS)
// ============================================================
let audioCtx = null;
let musicGain = null;
let musicTimer = null;
let musicStep = 0;
let blowNoiseNode = null;
let blowGainNode = null;
let bgAudioEl = null;
let blowAudioEl = null;

// Build an in-memory PCM WAV Blob URL so iOS Safari / Chrome iOS plays audio
// through the media channel (bypassing the hardware Silent switch!).
function createWavUrl(samples, sampleRate) {
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);
  const writeStr = (offset, str) => {
    for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
  };
  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + samples.length * 2, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, samples.length * 2, true);
  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(44 + i * 2, s < 0 ? s * 0x8000 : s * 0x7fff, true);
  }
  return URL.createObjectURL(new Blob([buffer], { type: 'audio/wav' }));
}

function initIosMediaAudio() {
  if (bgAudioEl) return;
  const sr = 16000;
  const beatSec = 0.39;
  const totalBeats = 16;
  const totalSamples = Math.floor(sr * beatSec * totalBeats);
  const samples = new Float32Array(totalSamples);

  const chords = [
    { bass: 116.54, pad: [233.08, 293.66, 349.23], melody: [466.16, 523.25, 587.33, 466.16] },
    { bass: 98.00,  pad: [196.00, 233.08, 293.66], melody: [587.33, 523.25, 466.16, 392.00] },
    { bass: 155.56, pad: [233.08, 311.13, 392.00], melody: [466.16, 587.33, 622.25, 587.33] },
    { bass: 174.61, pad: [261.63, 349.23, 440.00], melody: [523.25, 466.16, 440.00, 349.23] },
  ];

  for (let i = 0; i < totalSamples; i++) {
    const t = i / sr;
    const beatFloat = t / beatSec;
    const barIdx = Math.floor(beatFloat / 4) % 4;
    const beatInBar = Math.floor(beatFloat) % 4;
    const localBeatT = (beatFloat % 1) * beatSec;
    const barT = ((beatFloat % 4) * beatSec);
    const chord = chords[barIdx];

    // Pad envelope across bar
    const padEnv = Math.min(1, barT / 0.08) * Math.exp(-barT * 0.7);
    let padVal = 0;
    for (const f of chord.pad) {
      padVal += Math.sin(2 * Math.PI * f * t);
    }
    padVal = (padVal / 3) * 0.14 * padEnv;

    // Bass
    const bassEnv = Math.exp(-localBeatT * 2.2);
    const bassVal = Math.sin(2 * Math.PI * chord.bass * t) * 0.22 * bassEnv;

    // Melody
    const melF = chord.melody[beatInBar];
    const melEnv = Math.min(1, localBeatT / 0.03) * Math.exp(-localBeatT * 2.8);
    const melVal = Math.sin(2 * Math.PI * melF * t) * 0.18 * melEnv;

    samples[i] = padVal + bassVal + melVal;
  }

  bgAudioEl = new Audio(createWavUrl(samples, sr));
  bgAudioEl.loop = true;
  bgAudioEl.volume = 0.75;

  // Breath/Blow WAV loop for iOS + PC
  const blowSamples = new Float32Array(sr * 2);
  let last = 0;
  for (let i = 0; i < blowSamples.length; i++) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.18 * white) / 1.18;
    blowSamples[i] = last * 0.55;
  }
  blowAudioEl = new Audio(createWavUrl(blowSamples, sr));
  blowAudioEl.loop = true;
  blowAudioEl.volume = 0.85;
}

function startBlowSound() {
  if (!state.soundOn) return;
  try {
    initIosMediaAudio();
    if (blowAudioEl) {
      blowAudioEl.currentTime = 0;
      blowAudioEl.play().catch(() => {});
    }
  } catch (_) {}
}

function stopBlowSound() {
  try {
    if (blowAudioEl) {
      blowAudioEl.pause();
    }
  } catch (_) {}
}

function ensureAudioUnlocked() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;
  if (!audioCtx) {
    audioCtx = new AudioContextClass();
    musicGain = audioCtx.createGain();
    musicGain.gain.value = state.soundOn ? 0.22 : 0;
    musicGain.connect(audioCtx.destination);
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  // Silent buffer unlock for iOS Safari
  try {
    const buffer = audioCtx.createBuffer(1, 1, 22050);
    const source = audioCtx.createBufferSource();
    source.buffer = buffer;
    source.connect(audioCtx.destination);
    source.start(0);
  } catch (_) {}
}

// 90s Romantic Pop Ballad Loop (inspired by "Love Is All Around" vibe, Bb major)
const BALLAD_CHORDS = [
  { bass: 116.54, pad: [233.08, 293.66, 349.23], melody: [466.16, 523.25, 587.33, 466.16] }, // Bb
  { bass: 98.00,  pad: [196.00, 233.08, 293.66], melody: [587.33, 523.25, 466.16, 392.00] }, // Gm
  { bass: 155.56, pad: [233.08, 311.13, 392.00], melody: [466.16, 587.33, 622.25, 587.33] }, // Eb
  { bass: 174.61, pad: [261.63, 349.23, 440.00], melody: [523.25, 466.16, 440.00, 349.23] }, // F
];

function playMusicNote(freq, startTime, duration, type, volume) {
  if (!audioCtx || !musicGain) return;
  const osc = audioCtx.createOscillator();
  const g = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, startTime);
  g.gain.setValueAtTime(0.001, startTime);
  g.gain.linearRampToValueAtTime(volume, startTime + 0.04);
  g.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
  osc.connect(g);
  g.connect(musicGain);
  osc.start(startTime);
  osc.stop(startTime + duration + 0.02);
}

function startBackgroundMusic() {
  ensureAudioUnlocked();
  initIosMediaAudio();
  if (bgAudioEl && state.soundOn) {
    bgAudioEl.play().catch(() => {});
  }
}
function playSfx(type) {
  if (!state.soundOn) return;
  try {
    ensureAudioUnlocked();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (type === 'pop') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.12);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.14);
      osc.start(now);
      osc.stop(now + 0.15);
    } else if (type === 'scan') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.setValueAtTime(780, now + 0.08);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.22);
      osc.start(now);
      osc.stop(now + 0.23);
    } else if (type === 'laugh') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(260, now);
      osc.frequency.setValueAtTime(330, now + 0.08);
      osc.frequency.setValueAtTime(290, now + 0.16);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.005, now + 0.24);
      osc.start(now);
      osc.stop(now + 0.25);
    } else if (type === 'midnight') {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.type = 'triangle';
        o.frequency.setValueAtTime(freq, now + idx * 0.08);
        g.gain.setValueAtTime(0.16, now + idx * 0.08);
        g.gain.exponentialRampToValueAtTime(0.005, now + idx * 0.08 + 0.45);
        o.connect(g);
        g.connect(audioCtx.destination);
        o.start(now + idx * 0.08);
        o.stop(now + idx * 0.08 + 0.46);
      });
    }
  } catch (_) {}
}

// ============================================================
// SVG Graphic Cartoon Primitives
// ============================================================
function svgRoomBackground(tvScene) {
  const tvContent = tvScene === 0
    ? `<!-- Love Actually: Cue Cards -->
       <rect x="448" y="82" width="124" height="72" fill="#1e293b" stroke="#141115" stroke-width="2"/>
       <circle cx="485" cy="112" r="12" fill="#f3c6a5" stroke="#141115" stroke-width="2"/>
       <rect x="476" y="124" width="18" height="26" rx="4" fill="#334155" stroke="#141115" stroke-width="2"/>
       <rect x="502" y="102" width="54" height="36" fill="#fff" stroke="#141115" stroke-width="2" transform="rotate(-4 529 120)"/>
       <line x1="510" y1="114" x2="548" y2="112" stroke="#141115" stroke-width="2.5"/>
       <line x1="510" y1="124" x2="542" y2="122" stroke="#141115" stroke-width="2.5"/>
       <text x="510" y="150" font-size="9" font-weight="900" fill="#fde047">LOVE ACTUALLY</text>`
    : `<!-- Love Actually: Dancing PM -->
       <rect x="448" y="82" width="124" height="72" fill="#312e81" stroke="#141115" stroke-width="2"/>
       <circle cx="510" cy="103" r="10" fill="#f3c6a5" stroke="#141115" stroke-width="2"/>
       <path d="M498 114 L522 114 L528 140 L492 140 Z" fill="#111827" stroke="#141115" stroke-width="2"/>
       <path d="M498 116 L482 104 M522 116 L538 104" stroke="#111827" stroke-width="4" stroke-linecap="round"/>
       <text x="460" y="100" font-size="11" fill="#fde047">♪ ♫</text>
       <text x="510" y="150" font-size="9" font-weight="900" fill="#fde047" text-anchor="middle">LOVE ACTUALLY</text>`;

  return `
    <!-- Wall & Warm New Year's Eve Backdrop -->
    <rect width="1000" height="562" fill="#3b2342"/>
    <rect x="0" y="310" width="1000" height="252" fill="#5c3648" stroke="#141115" stroke-width="4"/>
    <!-- String Lights -->
    <path d="M0 36 Q 250 75 500 36 T 1000 36" fill="none" stroke="#141115" stroke-width="3"/>
    <circle cx="120" cy="52" r="8" fill="#ffbe3b" stroke="#141115" stroke-width="2"/>
    <circle cx="260" cy="54" r="8" fill="#ff5c58" stroke="#141115" stroke-width="2"/>
    <circle cx="400" cy="46" r="8" fill="#22d3ee" stroke="#141115" stroke-width="2"/>
    <circle cx="620" cy="50" r="8" fill="#34d399" stroke="#141115" stroke-width="2"/>
    <circle cx="780" cy="55" r="8" fill="#ffbe3b" stroke="#141115" stroke-width="2"/>
    <circle cx="910" cy="45" r="8" fill="#ff5c58" stroke="#141115" stroke-width="2"/>

    <!-- TV on Credenza in Background -->
    <rect x="430" y="168" width="160" height="58" rx="6" fill="#7c4a3a" stroke="#141115" stroke-width="3"/>
    <rect x="438" y="72" width="144" height="92" rx="8" fill="#18181b" stroke="#141115" stroke-width="4"/>
    ${tvContent}

    <!-- Cozy Rug under the Low Coffee Table -->
    <ellipse cx="500" cy="435" rx="390" ry="105" fill="#9d174d" stroke="#141115" stroke-width="4"/>
    <ellipse cx="500" cy="435" rx="345" ry="82" fill="#be185d" stroke="#ffbe3b" stroke-width="3" stroke-dasharray="12 8"/>

    <!-- Gift Pile in Corner (target for the Grinch!) -->
    <rect x="76" y="278" width="44" height="36" rx="4" fill="#ef4444" stroke="#141115" stroke-width="2.5"/>
    <line x1="98" y1="278" x2="98" y2="314" stroke="#fde047" stroke-width="5"/>
    <rect x="114" y="288" width="36" height="28" rx="4" fill="#3b82f6" stroke="#141115" stroke-width="2.5"/>
    <line x1="132" y1="288" x2="132" y2="316" stroke="#fff" stroke-width="4"/>
    ${state.grinchVisible ? svgGrinchStealing(state.grinchX, 240) : ''}
  `;
}

// Hilariously badly-made puff-pastry Christmas tree ("sapin en pâte feuilletée très mal fait")
function svgBadPastryTree(x, y) {
  return `
    <g transform="translate(${x}, ${y})">
      <!-- Plate -->
      <ellipse cx="0" cy="14" rx="36" ry="12" fill="#f8fafc" stroke="#141115" stroke-width="2.5"/>
      <!-- Burnt, lopsided puff-pastry branches -->
      <path d="M-24 10 Q-28 2 -10 -2 Q-22 -8 -6 -14 Q-16 -22 2 -30 Q14 -20 8 -13 Q26 -6 14 0 Q28 8 20 12 Z" fill="#d97706" stroke="#141115" stroke-width="2.5"/>
      <!-- Burnt patches & messy green pesto/cheese -->
      <ellipse cx="-12" cy="4" rx="6" ry="3" fill="#451a03"/>
      <ellipse cx="10" cy="-6" rx="5" ry="2.5" fill="#451a03"/>
      <path d="M-8 -4 Q0 -10 8 -2" stroke="#65a30d" stroke-width="3" fill="none"/>
      <path d="M-12 6 Q2 2 14 8" stroke="#65a30d" stroke-width="3" fill="none"/>
      <!-- Crooked burnt star -->
      <polygon points="2,-36 5,-30 11,-30 6,-26 8,-20 2,-24 -4,-20 -2,-26 -7,-30 -1,-30" fill="#92400e" stroke="#141115" stroke-width="1.5" transform="rotate(18 2 -28)"/>
      <text x="0" y="-42" text-anchor="middle" font-size="10" font-weight="900" fill="#fef08a" stroke="#141115" stroke-width="0.6">sapin raté</text>
    </g>
  `;
}

// The Grinch sneaking around stealing Christmas presents!
function svgGrinchStealing(x, y) {
  return `
    <g transform="translate(${x}, ${y})">
      <!-- Big Sack of Stolen Gifts -->
      <ellipse cx="38" cy="22" rx="28" ry="32" fill="#991b1b" stroke="#141115" stroke-width="3"/>
      <rect x="24" y="-12" width="22" height="18" rx="3" fill="#38bdf8" stroke="#141115" stroke-width="2" transform="rotate(14 35 -3)"/>
      <rect x="42" y="-6" width="18" height="16" rx="3" fill="#facc15" stroke="#141115" stroke-width="2" transform="rotate(-10 51 2)"/>
      <!-- Green Furry Body -->
      <path d="M-20 8 Q-28 45 -16 62 L18 62 Q28 42 18 8 Z" fill="#65a30d" stroke="#141115" stroke-width="3"/>
      <!-- Sneaky Arm holding sack -->
      <path d="M12 18 Q28 10 34 22" stroke="#65a30d" stroke-width="10" stroke-linecap="round" fill="none"/>
      <!-- Grinch Head -->
      <ellipse cx="0" cy="-14" rx="22" ry="20" fill="#84cc16" stroke="#141115" stroke-width="3"/>
      <!-- Santa Hat -->
      <path d="M-20 -26 Q0 -56 26 -30 L18 -22 Z" fill="#dc2626" stroke="#141115" stroke-width="2.5"/>
      <ellipse cx="0" cy="-24" rx="22" ry="6" fill="#fff" stroke="#141115" stroke-width="2"/>
      <circle cx="28" cy="-30" r="6" fill="#fff" stroke="#141115" stroke-width="2"/>
      <!-- Wicked Yellow Eyes & Grin -->
      <circle cx="-7" cy="-14" r="4" fill="#fde047" stroke="#141115" stroke-width="1.5"/>
      <circle cx="7" cy="-14" r="4" fill="#fde047" stroke="#141115" stroke-width="1.5"/>
      <circle cx="-7" cy="-14" r="1.5" fill="#141115"/>
      <circle cx="7" cy="-14" r="1.5" fill="#141115"/>
      <path d="M-13 -4 Q0 6 14 -6" stroke="#141115" stroke-width="2.5" fill="none"/>
      <!-- Speech bubble -->
      <rect x="-78" y="-74" width="124" height="26" rx="10" fill="#fff" stroke="#141115" stroke-width="2.5"/>
      <text x="-16" y="-57" text-anchor="middle" font-size="11" font-weight="900" fill="#141115">Je vole les cadeaux !</text>
    </g>
  `;
}

// Low Coffee Table ("Table basse") full of festive food
function svgLowCoffeeTable(secretsFound) {
  return `
    <!-- Low Coffee Table Legs -->
    <rect x="305" y="425" width="16" height="52" rx="4" fill="#451a03" stroke="#141115" stroke-width="3"/>
    <rect x="679" y="425" width="16" height="52" rx="4" fill="#451a03" stroke="#141115" stroke-width="3"/>
    <!-- Low Coffee Table Top -->
    <rect x="270" y="340" width="460" height="96" rx="18" fill="#b45309" stroke="#141115" stroke-width="4"/>
    <rect x="282" y="348" width="436" height="62" rx="12" fill="#d97706" stroke="#141115" stroke-width="2.5"/>

    <!-- Champagne Bottle & Flutes -->
    <rect x="472" y="302" width="22" height="52" rx="6" fill="#15803d" stroke="#141115" stroke-width="2.5"/>
    <rect x="478" y="286" width="10" height="18" fill="#facc15" stroke="#141115" stroke-width="2"/>
    <path d="M506 325 L518 325 L514 348 L510 348 Z" fill="#fef08a" stroke="#141115" stroke-width="2"/>
    <line x1="512" y1="348" x2="512" y2="360" stroke="#141115" stroke-width="2.5"/>
    <path d="M526 325 L538 325 L534 348 L530 348 Z" fill="#fef08a" stroke="#141115" stroke-width="2"/>
    <line x1="532" y1="348" x2="532" y2="360" stroke="#141115" stroke-width="2.5"/>

    <!-- Pizza Box & Slices -->
    <polygon points="560,342 662,342 678,386 550,386" fill="#fef3c7" stroke="#141115" stroke-width="3"/>
    <polygon points="576,350 644,350 622,380" fill="#fbbf24" stroke="#141115" stroke-width="2.5"/>
    <circle cx="606" cy="360" r="5" fill="#dc2626" stroke="#141115" stroke-width="1.5"/>
    <circle cx="622" cy="364" r="5" fill="#dc2626" stroke="#141115" stroke-width="1.5"/>

    <!-- Platter of Pink Shrimp (Crevettes) -->
    <ellipse cx="645" cy="396" rx="46" ry="16" fill="#e2e8f0" stroke="#141115" stroke-width="2.5"/>
    <path d="M620 394 Q630 384 640 395" fill="none" stroke="#fb7185" stroke-width="6" stroke-linecap="round"/>
    <path d="M642 392 Q652 382 662 394" fill="none" stroke="#f43f5e" stroke-width="6" stroke-linecap="round"/>
    <path d="M632 400 Q644 391 654 402" fill="none" stroke="#fb7185" stroke-width="6" stroke-linecap="round"/>

    <!-- Festive Toasts / Petits Fours -->
    <ellipse cx="330" cy="382" rx="34" ry="14" fill="#fff" stroke="#141115" stroke-width="2.5"/>
    <rect x="314" y="374" width="12" height="10" rx="2" fill="#f59e0b" stroke="#141115" stroke-width="1.5"/>
    <rect x="332" y="376" width="12" height="10" rx="2" fill="#ec4899" stroke="#141115" stroke-width="1.5"/>

    <!-- Unlock! Game Cards on the Coffee Table -->
    <rect x="382" y="362" width="38" height="48" rx="4" fill="#38bdf8" stroke="#141115" stroke-width="2.5" transform="rotate(-10 401 386)"/>
    <rect x="424" y="366" width="38" height="48" rx="4" fill="#a855f7" stroke="#141115" stroke-width="2.5" transform="rotate(8 443 390)"/>
    <rect x="468" y="368" width="38" height="48" rx="4" fill="#f43f5e" stroke="#141115" stroke-width="2.5" transform="rotate(-4 487 392)"/>
    ${secretsFound[0] ? `<text x="394" y="392" font-size="16">👁️</text>` : ''}
    ${secretsFound[1] ? `<text x="435" y="394" font-size="16">🔑</text>` : ''}
    ${secretsFound[2] ? `<text x="478" y="396" font-size="16">🍾</text>` : ''}
    ${state.pastryTreeVisible ? svgBadPastryTree(342, 342) : ''}
  `;
}

// Charlotte: sitting cross-legged (assise en tailleur) on floor cushion
function svgCharlotteCrossLegged(x, y, blowing, celebrating) {
  const cheekR = blowing ? 11 : 5;
  const mouth = blowing
    ? `<circle cx="${x + 14}" cy="${y - 46}" r="5" fill="#141115"/>
       <path d="M${x + 20} ${y - 48} Q ${x + 48} ${y - 54} ${x + 65} ${y - 44}" stroke="#22d3ee" stroke-width="4" stroke-dasharray="6 4" fill="none"/>`
    : `<path d="M${x + 4} ${y - 46} Q ${x + 12} ${y - 40} ${x + 20} ${y - 46}" stroke="#141115" stroke-width="3" fill="none"/>`;

  return `
    <!-- Floor Cushion -->
    <ellipse cx="${x}" cy="${y + 42}" rx="64" ry="18" fill="#f59e0b" stroke="#141115" stroke-width="3"/>
    <!-- Cross-legged legs (en tailleur) -->
    <path d="M${x - 48} ${y + 34} Q ${x - 15} ${y + 52} ${x + 26} ${y + 34}" fill="#1e3a8a" stroke="#141115" stroke-width="14" stroke-linecap="round"/>
    <path d="M${x + 48} ${y + 34} Q ${x + 15} ${y + 52} ${x - 26} ${y + 34}" fill="#1d4ed8" stroke="#141115" stroke-width="14" stroke-linecap="round"/>
    <!-- Torso (Festive Coral Sweater) -->
    <path d="M${x - 28} ${y - 24} L${x + 28} ${y - 24} L${x + 34} ${y + 28} L${x - 34} ${y + 28} Z" rx="12" fill="#ff5c58" stroke="#141115" stroke-width="3.5"/>
    <!-- Hair Back -->
    <ellipse cx="${x - 4}" cy="${y - 60}" rx="34" ry="34" fill="#291d1b" stroke="#141115" stroke-width="3"/>
    <!-- Face -->
    <circle cx="${x}" cy="${y - 58}" r="26" fill="#fbd3b6" stroke="#141115" stroke-width="3"/>
    <!-- Hair Bangs -->
    <path d="M${x - 26} ${y - 64} Q ${x} ${y - 90} ${x + 26} ${y - 64} Q ${x + 10} ${y - 72} ${x - 26} ${y - 64}" fill="#291d1b" stroke="#141115" stroke-width="2.5"/>
    <!-- Eyes -->
    <circle cx="${x - 6}" cy="${y - 60}" r="3.5" fill="#141115"/>
    <circle cx="${x + 10}" cy="${y - 60}" r="3.5" fill="#141115"/>
    <!-- Puffed Cheek when blowing -->
    <circle cx="${x + 2}" cy="${y - 47}" r="${cheekR}" fill="#fca5a5" stroke="#141115" stroke-width="2"/>
    ${mouth}
    <!-- Arms & Phone -->
    ${celebrating
      ? `<path d="M${x + 22} ${y - 14} L${x + 52} ${y - 58}" stroke="#ff5c58" stroke-width="14" stroke-linecap="round"/>
         <path d="M${x + 22} ${y - 14} L${x + 52} ${y - 58}" stroke="#141115" stroke-width="3" stroke-linecap="round" fill="none"/>
         <path d="M${x + 48} ${y - 76} L${x + 62} ${y - 76} L${x + 57} ${y - 56} L${x + 53} ${y - 56} Z" fill="#fef08a" stroke="#141115" stroke-width="2.5"/>`
      : `<path d="M${x + 22} ${y - 12} L${x + 56} ${y - 26}" stroke="#ff5c58" stroke-width="14" stroke-linecap="round"/>
         <rect x="${x + 54}" y="${y - 54}" width="16" height="32" rx="4" fill="#0f172a" stroke="#141115" stroke-width="2.5"/>
         <rect x="${x + 57}" y="${y - 50}" width="10" height="24" fill="#22d3ee"/>`
    }
  `;
}

// Antoine: NO GLASSES ("Antoine n'a pas de lunette")
function svgAntoineNoGlasses(x, y, celebrating) {
  return `
    <!-- Kneeling/Sitting by Low Table -->
    <ellipse cx="${x}" cy="${y + 40}" rx="48" ry="15" fill="#334155" stroke="#141115" stroke-width="3"/>
    <!-- Torso (Teal Party Shirt) -->
    <path d="M${x - 28} ${y - 26} L${x + 28} ${y - 26} L${x + 32} ${y + 32} L${x - 32} ${y + 32} Z" fill="#0284c7" stroke="#141115" stroke-width="3.5"/>
    <!-- Head -->
    <circle cx="${x}" cy="${y - 60}" r="26" fill="#f7c8a4" stroke="#141115" stroke-width="3"/>
    <!-- Short Brown Hair -->
    <path d="M${x - 26} ${y - 64} Q ${x - 10} ${y - 95} ${x + 24} ${y - 72} Q ${x + 28} ${y - 60} ${x + 22} ${y - 56} Q ${x} ${y - 78} ${x - 26} ${y - 64}" fill="#5c3a21" stroke="#141115" stroke-width="2.5"/>
    <!-- Eyes (NO GLASSES!) -->
    <circle cx="${x - 8}" cy="${y - 60}" r="3.5" fill="#141115"/>
    <circle cx="${x + 8}" cy="${y - 60}" r="3.5" fill="#141115"/>
    <path d="M${x - 14} ${y - 69} Q ${x - 8} ${y - 73} ${x - 2} ${y - 69}" stroke="#141115" stroke-width="2.5" fill="none"/>
    <path d="M${x + 2} ${y - 69} Q ${x + 8} ${y - 73} ${x + 14} ${y - 69}" stroke="#141115" stroke-width="2.5" fill="none"/>
    <!-- Smile / Focused Mouth -->
    <path d="M${x - 8} ${y - 46} Q ${x} ${y - 40} ${x + 8} ${y - 46}" stroke="#141115" stroke-width="2.5" fill="none"/>
    <!-- Phone in hand -->
    ${celebrating
      ? `<path d="M${x - 22} ${y - 16} L${x - 44} ${y - 58}" stroke="#0284c7" stroke-width="14" stroke-linecap="round"/>
         <path d="M${x - 52} ${y - 76} L${x - 38} ${y - 76} L${x - 43} ${y - 56} L${x - 47} ${y - 56} Z" fill="#fef08a" stroke="#141115" stroke-width="2.5"/>`
      : `<rect x="${x - 20}" y="${y - 12}" width="26" height="40" rx="5" fill="#0f172a" stroke="#141115" stroke-width="2.5" transform="rotate(-14 ${x - 7} ${y + 8})"/>
         <rect x="${x - 16}" y="${y - 7}" width="18" height="30" fill="#38bdf8" transform="rotate(-14 ${x - 7} ${y + 8})"/>`
    }
  `;
}

// Frédéric: Antillean (warm brown skin), drowsy/sleeping, eating pizza & shrimp
function svgFredericAntillean(x, y, mode) {
  // mode: 'drowsy' | 'celebrating' | 'sleeping'
  const skin = '#7b4b2a'; // Peau marron (Antillais)
  const hair = '#1c1917';

  if (mode === 'sleeping') {
    return `
      <!-- Sleeping on floor cushion by low coffee table -->
      <ellipse cx="${x}" cy="${y + 42}" rx="72" ry="20" fill="#0f766e" stroke="#141115" stroke-width="3"/>
      <ellipse cx="${x - 6}" cy="${y + 18}" rx="48" ry="26" fill="#ca8a04" stroke="#141115" stroke-width="3.5"/>
      <circle cx="${x - 28}" cy="${y + 4}" r="24" fill="${skin}" stroke="#141115" stroke-width="3"/>
      <path d="M${x - 48} ${y - 6} Q ${x - 28} ${y - 26} ${x - 8} ${y - 6}" fill="${hair}" stroke="#141115" stroke-width="2.5"/>
      <!-- Closed eyes -->
      <path d="M${x - 36} ${y + 6} Q ${x - 30} ${y + 11} ${x - 24} ${y + 6}" stroke="#141115" stroke-width="2.5" fill="none"/>
      <text x="${x + 6}" y="${y - 24}" font-size="26" font-weight="900" fill="#fff" stroke="#141115" stroke-width="1.5">Zzz...</text>
    `;
  }

  const eyeSvg = mode === 'celebrating'
    ? `<circle cx="${x - 9}" cy="${y - 60}" r="4" fill="#141115"/>
       <circle cx="${x + 9}" cy="${y - 60}" r="4" fill="#141115"/>
       <path d="M${x - 10} ${y - 44} Q ${x} ${y - 34} ${x + 10} ${y - 44} Z" fill="#fff" stroke="#141115" stroke-width="2"/>`
    : `<!-- Heavy drowsy eyelids -->
       <path d="M${x - 15} ${y - 60} L${x - 3} ${y - 60}" stroke="#141115" stroke-width="3.5"/>
       <path d="M${x + 3} ${y - 60} L${x + 15} ${y - 60}" stroke="#141115" stroke-width="3.5"/>
       <circle cx="${x - 9}" cy="${y - 58}" r="2" fill="#141115"/>
       <circle cx="${x + 9}" cy="${y - 58}" r="2" fill="#141115"/>
       <ellipse cx="${x}" cy="${y - 44}" rx="6" ry="3.5" fill="#141115"/>`;

  return `
    <!-- Cushion -->
    <ellipse cx="${x}" cy="${y + 42}" rx="62" ry="18" fill="#0f766e" stroke="#141115" stroke-width="3"/>
    <!-- Cozy Mustard Sweater -->
    <path d="M${x - 34} ${y - 24} L${x + 34} ${y - 24} L${x + 40} ${y + 34} L${x - 40} ${y + 34} Z" fill="#ca8a04" stroke="#141115" stroke-width="3.5"/>
    <!-- Head (Peau marron) -->
    <circle cx="${x}" cy="${y - 58}" r="27" fill="${skin}" stroke="#141115" stroke-width="3"/>
    <!-- Short curly hair & beard -->
    <path d="M${x - 27} ${y - 64} Q ${x} ${y - 96} ${x + 27} ${y - 64} Q ${x} ${y - 76} ${x - 27} ${y - 64}" fill="${hair}" stroke="#141115" stroke-width="2.5"/>
    <path d="M${x - 22} ${y - 48} Q ${x} ${y - 26} ${x + 22} ${y - 48} Q ${x} ${y - 36} ${x - 22} ${y - 48}" fill="${hair}" stroke="#141115" stroke-width="2"/>
    ${eyeSvg}
    <!-- Left hand: Pizza slice! -->
    <polygon points="${x - 56},${y - 18} ${x - 32},${y - 22} ${x - 40},${y + 4}" fill="#fbbf24" stroke="#141115" stroke-width="2.5"/>
    <circle cx="${x - 44}" cy="${y - 14}" r="3.5" fill="#dc2626"/>
    <!-- Right hand: Pink Shrimp! -->
    <path d="M${x + 40} ${y - 16} Q ${x + 56} ${y - 28} ${x + 62} ${y - 8}" fill="none" stroke="#fb7185" stroke-width="9" stroke-linecap="round"/>
    <path d="M${x + 40} ${y - 16} Q ${x + 56} ${y - 28} ${x + 62} ${y - 8}" fill="none" stroke="#141115" stroke-width="2" stroke-linecap="round"/>
  `;
}

// ============================================================
// Render Camera Views (Champs / Contre-Champs)
// ============================================================
function render() {
  // Update HUD
  const mins = Math.floor(state.secondsLeft / 60);
  const secs = state.secondsLeft % 60;
  if (state.phase === 'playing') {
    const displayMin = 59 - mins;
    const displaySec = (60 - secs) % 60;
    const realMin = 57 + (2 - Math.floor((state.secondsLeft - 1) / 60));
    clockDisplay.textContent = `23:${String(Math.min(59, realMin)).padStart(2, '0')}`;
    clockBox.classList.remove('midnight');
  } else if (state.phase === 'midnight') {
    clockDisplay.textContent = '00:00';
    clockBox.classList.add('midnight');
  } else {
    clockDisplay.textContent = '00:01';
    clockBox.classList.remove('midnight');
  }

  bubblesScore.textContent = `${state.bubblesDone}/${state.bubblesGoal}`;
  const secretsCount = state.secretsFound.filter(Boolean).length;
  secretsScore.textContent = state.antoineUvBlowDone ? '3/3 + UV' : `${secretsCount}/3`;

  const w1 = state.bubblesDone >= state.bubblesGoal ? 'BONNE' : (state.bubblesDone === 1 ? 'BO...' : state.bubblesDone === 2 ? 'BONN...' : '___');
  const w2 = state.antoineUvBlowDone ? 'ANNEE' : '___';
  const w3 = state.fred2027Done ? '2027' : '____';
  cluesDisplay.textContent = `${w1} ${w2} ${w3}`;

  // Update always-visible on-screen Clues Board
  if (state.bubblesDone >= state.bubblesGoal) {
    clueChip1.textContent = '🫧 BONNE';
    clueChip1.classList.remove('locked');
    clueChip1.classList.add('unlocked');
  } else {
    clueChip1.textContent = state.bubblesDone > 0 ? `🫧 ${w1}` : '🫧 ???';
    clueChip1.classList.add('locked');
    clueChip1.classList.remove('unlocked');
  }

  if (state.antoineUvBlowDone) {
    clueChip2.textContent = '🔦 ANNEE';
    clueChip2.classList.remove('locked');
    clueChip2.classList.add('unlocked');
  } else {
    clueChip2.textContent = '🔦 ???';
    clueChip2.classList.add('locked');
    clueChip2.classList.remove('unlocked');
  }

  if (state.fred2027Done) {
    clueChip3.textContent = '🍕 2027';
    clueChip3.classList.remove('locked');
    clueChip3.classList.add('unlocked');
  } else {
    clueChip3.textContent = '🍕 ???';
    clueChip3.classList.add('locked');
    clueChip3.classList.remove('unlocked');
  }

  fredAwakeBar.style.width = `${Math.max(0, Math.min(100, state.fredAwake))}%`;
  fredAwakeBar.style.background = state.fredAwake > 40 ? '#34d399' : '#fb7185';

  // Camera buttons active state
  camButtons.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.cam === state.camera);
  });

  // Render SVG & Overlay
  if (state.phase === 'midnight') {
    renderMidnightScene();
    return;
  }
  if (state.phase === 'epilogue') {
    renderEpilogueScene();
    return;
  }

  if (state.camera === 'wide') {
    cameraTag.textContent = "PLAN D'ENSEMBLE — TABLE BASSE";
    sceneCanvas.innerHTML = `
      <svg viewBox="0 0 1000 562" xmlns="http://www.w3.org/2000/svg">
        ${svgRoomBackground(state.tvScene)}
        ${svgCharlotteCrossLegged(210, 390, state.isBlowing, false)}
        ${svgAntoineNoGlasses(505, 290, false)}
        ${svgLowCoffeeTable(state.secretsFound)}
        ${svgFredericAntillean(785, 392, state.fredAwake < 25 ? 'sleeping' : 'drowsy')}
      </svg>
    `;
    actionOverlay.innerHTML = '';
    actionSlot.innerHTML = `
      <div class="action-panel">
        <h3>🎬 Choisis ton angle !</h3>
        <p>Passe en <strong>champ / contre-champ</strong> pour souffler avec Charlotte, scanner les cartes avec Antoine ou réveiller Fred !</p>
      </div>
    `;
  } else if (state.camera === 'charlotte') {
    cameraTag.textContent = 'CHAMP — CHARLOTTE (EN TAILLEUR)';
    const bubbleR = 14 + (state.bubbleProgress / 100) * 58;
    sceneCanvas.innerHTML = `
      <svg viewBox="0 0 1000 562" xmlns="http://www.w3.org/2000/svg">
        ${svgRoomBackground(state.tvScene)}
        <!-- Zoomed Low Table Edge -->
        <rect x="460" y="390" width="540" height="172" rx="22" fill="#d97706" stroke="#141115" stroke-width="5"/>
        <ellipse cx="760" cy="465" rx="75" ry="25" fill="#e2e8f0" stroke="#141115" stroke-width="3"/>
        <path d="M725 462 Q745 445 765 464" fill="none" stroke="#fb7185" stroke-width="10" stroke-linecap="round"/>
        <!-- Zoomed Charlotte sitting cross-legged -->
        <g transform="translate(80, -40) scale(1.22)">
          ${svgCharlotteCrossLegged(250, 385, state.isBlowing, false)}
        </g>
        <!-- Giant Phone Bubble Visual -->
        <circle cx="620" cy="245" r="${bubbleR}" fill="rgba(34, 211, 238, 0.55)" stroke="#141115" stroke-width="4"/>
        <circle cx="${620 - bubbleR * 0.3}" cy="${245 - bubbleR * 0.3}" r="${bubbleR * 0.2}" fill="#fff" opacity="0.8"/>
        ${state.bubblesDone > 0 ? `<text x="620" y="254" text-anchor="middle" font-size="24" font-weight="900" fill="#141115">${state.bubblesDone === 1 ? 'BO' : state.bubblesDone === 2 ? 'BONN' : 'BONNE !'}</text>` : ''}
        ${state.bubblesDone >= state.bubblesGoal ? `
          <rect x="490" y="85" width="260" height="58" rx="18" fill="#ffbe3b" stroke="#141115" stroke-width="4"/>
          <text x="620" y="124" text-anchor="middle" font-size="28" font-weight="900" fill="#141115">INDICE : BONNE !</text>
        ` : ''}
        ${state.isBlowing ? `<text x="455" y="175" font-size="34" font-weight="900" fill="#22d3ee" stroke="#141115" stroke-width="2">FFFOUUU !</text>` : ''}
      </svg>
    `;
    actionOverlay.innerHTML = '';
    actionSlot.innerHTML = `
      <div class="action-panel">
        <h3>🫧 Souffle sur le téléphone !</h3>
        <p>Maintiens le bouton (ou <strong>Espace</strong>) jusqu'à ce que la bulle <strong>explose (💥)</strong> !</p>
        <div class="bubble-meter">
          <div class="bubble-fill" id="bubbleFill" style="width:${state.bubbleProgress}%"></div>
        </div>
        <button class="comic-btn" id="blowBtn">💨 Maintenir pour faire exploser</button>
      </div>
    `;
    bindBlowButton();
  } else if (state.camera === 'antoine') {
    const allCardsRevealed = state.secretsFound.every(Boolean);
    cameraTag.textContent = allCardsRevealed
      ? 'CHAMP — ANTOINE (LUMIÈRE NOIRE UV)'
      : 'CHAMP — ANTOINE (SANS LUNETTES)';
    const uvActive = allCardsRevealed;
    sceneCanvas.innerHTML = `
      <svg viewBox="0 0 1000 562" xmlns="http://www.w3.org/2000/svg">
        ${svgRoomBackground(state.tvScene)}
        <g transform="translate(-80, -30) scale(1.15)">
          ${svgAntoineNoGlasses(320, 300, false)}
        </g>
        ${uvActive ? `
          <!-- Phone UV Blacklight Cone -->
          <polygon points="315,310 180,530 840,530" fill="rgba(168, 85, 247, 0.34)" />
          <rect x="275" y="275" width="32" height="50" rx="6" fill="#0f172a" stroke="#141115" stroke-width="3"/>
          <rect x="279" y="280" width="24" height="40" fill="#a855f7"/>
          ${state.antoineIsBlowing ? `<text x="360" y="265" font-size="30" font-weight="900" fill="#e879f9" stroke="#141115" stroke-width="2">FFFOUUU !</text>` : ''}
        ` : ''}
        <!-- Big Low Table Top with 3 Unlock Cards -->
        <rect x="120" y="345" width="760" height="200" rx="24" fill="${uvActive ? '#4c1d95' : '#d97706'}" stroke="#141115" stroke-width="5"/>
        <!-- 3 Big Unlock Cards -->
        <rect x="240" y="375" width="115" height="145" rx="10" fill="${uvActive ? '#312e81' : '#38bdf8'}" stroke="${uvActive ? '#e879f9' : '#141115'}" stroke-width="4" transform="rotate(-6 297 447)"/>
        <rect x="442" y="375" width="115" height="145" rx="10" fill="${uvActive ? '#312e81' : '#a855f7'}" stroke="${uvActive ? '#e879f9' : '#141115'}" stroke-width="4" transform="rotate(3 499 447)"/>
        <rect x="645" y="375" width="115" height="145" rx="10" fill="${uvActive ? '#312e81' : '#f43f5e'}" stroke="${uvActive ? '#e879f9' : '#141115'}" stroke-width="4" transform="rotate(-3 702 447)"/>
        ${uvActive ? `
          <text x="297" y="445" text-anchor="middle" font-size="22" font-weight="900" fill="#f0abfc">UV ✦ AN</text>
          <text x="499" y="445" text-anchor="middle" font-size="22" font-weight="900" fill="#f0abfc">UV ✦ NE</text>
          <text x="702" y="445" text-anchor="middle" font-size="22" font-weight="900" fill="#f0abfc">UV ✦ E</text>
          ${state.antoineUvBlowDone ? `<text x="500" y="368" text-anchor="middle" font-size="24" font-weight="900" fill="#fde047" stroke="#141115" stroke-width="1.5">✨ MOT RÉVÉLÉ : ANNEE ! ✨</text>` : ''}
        ` : ''}
      </svg>
    `;

    if (!allCardsRevealed) {
      actionOverlay.innerHTML = '';
      actionSlot.innerHTML = `
        <div class="action-panel">
          <h3>🔍 Images secrètes Unlock!</h3>
          <p>Scanne les 3 cartes à jour posées sur la table basse :</p>
          <div style="display:flex;gap:5px;flex-wrap:wrap;">
            <button class="comic-btn scanner-slot-btn ${state.secretsFound[0] ? 'mint' : ''}" data-card="0" style="flex:1;min-width:64px;">
              ${state.secretsFound[0] ? '✅ ' + state.secretCodes[0] : '📱 Carte 1'}
            </button>
            <button class="comic-btn scanner-slot-btn ${state.secretsFound[1] ? 'mint' : ''}" data-card="1" style="flex:1;min-width:64px;">
              ${state.secretsFound[1] ? '✅ ' + state.secretCodes[1] : '📱 Carte 2'}
            </button>
            <button class="comic-btn scanner-slot-btn ${state.secretsFound[2] ? 'mint' : ''}" data-card="2" style="flex:1;min-width:64px;">
              ${state.secretsFound[2] ? '✅ ' + state.secretCodes[2] : '📱 Carte 3'}
            </button>
          </div>
        </div>
      `;
      document.querySelectorAll('.scanner-slot-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.card);
          if (!state.secretsFound[idx]) {
            state.secretsFound[idx] = true;
            playSfx('scan');
            const allNow = state.secretsFound.every(Boolean);
            narratorText.textContent = allNow
              ? 'Les 3 cartes sont révélées ! Antoine allume la lumière noire UV de son téléphone et doit souffler dessus !'
              : `Antoine scanne la carte : « Hé ! Regarde l'image secrète : ${state.secretCodes[idx]} ! »`;
            render();
          }
        });
      });
    } else if (!state.antoineUvBlowDone) {
      actionOverlay.innerHTML = '';
      actionSlot.innerHTML = `
        <div class="action-panel">
          <span class="uv-glow-badge">🔦 LUMIÈRE NOIRE UV ACTIVE</span>
          <h3>💨 Souffle sous la lumière noire !</h3>
          <p>Maintiens le bouton (ou <strong>Espace</strong>) pour qu'Antoine souffle sur les cartes éclairées aux UV !</p>
          <div class="bubble-meter">
            <div class="bubble-fill uv" id="uvBlowFill" style="width:${state.antoineUvBlowProgress}%"></div>
          </div>
          <button class="comic-btn" id="antoineBlowBtn" style="background:#e879f9;">💨 Maintenir pour souffler (UV)</button>
        </div>
      `;
      bindAntoineBlowButton();
    } else {
      actionOverlay.innerHTML = '';
      actionSlot.innerHTML = `
        <div class="action-panel">
          <span class="uv-glow-badge">✅ MOT UV DÉCODÉ</span>
          <h3>🎉 « ANNEE » trouvé !</h3>
          <p>Antoine a décodé les cartes à la lumière noire et soufflé dessus !</p>
        </div>
      `;
    }
  } else if (state.camera === 'fred') {
    cameraTag.textContent = 'CONTRE-CHAMP — FRÉDÉRIC & TÉLÉ';
    sceneCanvas.innerHTML = `
      <svg viewBox="0 0 1000 562" xmlns="http://www.w3.org/2000/svg">
        ${svgRoomBackground(state.tvScene)}
        <g transform="translate(-55, -35) scale(1.22)">
          ${svgFredericAntillean(450, 385, state.fredAwake < 25 ? 'sleeping' : 'drowsy')}
        </g>
        ${state.fred2027Done ? `
          <rect x="495" y="155" width="160" height="58" rx="22" fill="#ffbe3b" stroke="#141115" stroke-width="4"/>
          <text x="575" y="194" text-anchor="middle" font-size="30" font-weight="900" fill="#141115">2027 !!</text>
        ` : ''}
      </svg>
    `;
    actionOverlay.innerHTML = '';
    actionSlot.innerHTML = `
      <div class="action-panel">
        <h3>😴 Fred pique du nez !</h3>
        <p>Il mange de la pizza et des crevettes devant <em>Love Actually</em>. Garde-le éveillé jusqu'à minuit !</p>
        <div style="display:flex;gap:6px;">
          <button class="comic-btn gold" id="pizzaBtn">🍕 Pizza</button>
          <button class="comic-btn coral" id="shrimpBtn">🍤 Crevette</button>
        </div>
      </div>
    `;
    document.getElementById('pizzaBtn').addEventListener('click', () => wakeFred('pizza'));
    document.getElementById('shrimpBtn').addEventListener('click', () => wakeFred('crevette'));
  }
}

function renderMidnightScene() {
  const allCluesFound =
    state.bubblesDone >= state.bubblesGoal &&
    state.antoineUvBlowDone &&
    state.fred2027Done;

  cameraTag.textContent = allCluesFound
    ? '🏆 00H00 — CHAMPIONS D’UNLOCK!'
    : '🎆 00H00 — BONNE ANNÉE 2027 !';

  const bannerText = allCluesFound
    ? 'Merveilleuse année 2027 mes champions d\'Unlock !'
    : 'Merveilleuse année 2027, et qu\'on s\'améliore à Unlock !';

  sceneCanvas.innerHTML = `
    <svg viewBox="0 0 1000 562" xmlns="http://www.w3.org/2000/svg">
      ${svgRoomBackground(state.tvScene)}
      ${allCluesFound ? `
        <!-- Grand Champion Fireworks -->
        <circle cx="180" cy="110" r="46" fill="none" stroke="#ffbe3b" stroke-width="5" stroke-dasharray="10 8"/>
        <circle cx="820" cy="110" r="46" fill="none" stroke="#22d3ee" stroke-width="5" stroke-dasharray="10 8"/>
        <text x="180" y="122" text-anchor="middle" font-size="36">🎆</text>
        <text x="820" y="122" text-anchor="middle" font-size="36">🎇</text>
      ` : ''}
      ${svgCharlotteCrossLegged(210, 390, false, true)}
      ${svgAntoineNoGlasses(505, 290, true)}
      ${svgLowCoffeeTable(state.secretsFound)}
      ${svgFredericAntillean(785, 392, 'celebrating')}
      <!-- Big Comic Speech Bubble -->
      <rect x="145" y="125" width="710" height="78" rx="28" fill="${allCluesFound ? '#ffbe3b' : '#fef08a'}" stroke="#141115" stroke-width="5"/>
      <text x="500" y="173" text-anchor="middle" font-size="${allCluesFound ? '25' : '23'}" font-weight="900" fill="#141115">${bannerText}</text>
    </svg>
  `;
  actionOverlay.innerHTML = '';
  actionSlot.innerHTML = '';
}

function renderEpilogueScene() {
  cameraTag.textContent = '🕛 00H01 — RETOUR À UNLOCK!';
  sceneCanvas.innerHTML = `
    <svg viewBox="0 0 1000 562" xmlns="http://www.w3.org/2000/svg">
      ${svgRoomBackground(state.tvScene)}
      ${svgCharlotteCrossLegged(210, 390, true, false)}
      ${svgAntoineNoGlasses(505, 290, false)}
      ${svgLowCoffeeTable(state.secretsFound)}
      ${svgFredericAntillean(785, 392, 'sleeping')}
    </svg>
  `;
  actionOverlay.innerHTML = '';
  actionSlot.innerHTML = `
    <div class="action-panel">
      <h3>🎉 Mission Réveillon accomplie !</h3>
      <p>00h01 : Charlotte et Antoine rejouent déjà à <strong>Unlock!</strong>. Fred s'est rendormi direct à côté de la table basse.</p>
      <button class="comic-btn mint" id="playAgainBtn">↻ Rejouer une partie</button>
    </div>
  `;
  document.getElementById('playAgainBtn').addEventListener('click', resetGame);
}

// ============================================================
// Gameplay Actions
// ============================================================
function bindBlowButton() {
  const blowBtn = document.getElementById('blowBtn');
  if (!blowBtn) return;

  const startBlow = (e) => {
    e.preventDefault();
    if (state.phase !== 'playing') return;
    state.isBlowing = true;
    startBlowSound();
    render();
  };
  const stopBlow = () => {
    if (!state.isBlowing) return;
    state.isBlowing = false;
    stopBlowSound();
    state.bubbleProgress = 0;
    render();
  };

  blowBtn.addEventListener('mousedown', startBlow);
  blowBtn.addEventListener('touchstart', startBlow);
  window.addEventListener('mouseup', stopBlow, { once: true });
  window.addEventListener('touchend', stopBlow, { once: true });
}

function bindAntoineBlowButton() {
  const btn = document.getElementById('antoineBlowBtn');
  if (!btn) return;
  const start = (e) => {
    e.preventDefault();
    if (state.phase !== 'playing' || state.antoineUvBlowDone) return;
    state.antoineIsBlowing = true;
    startBlowSound();
    render();
  };
  const stop = () => {
    if (!state.antoineIsBlowing) return;
    state.antoineIsBlowing = false;
    stopBlowSound();
    render();
  };
  btn.addEventListener('mousedown', start);
  btn.addEventListener('touchstart', start);
  window.addEventListener('mouseup', stop, { once: true });
  window.addEventListener('touchend', stop, { once: true });
}

function wakeFred(snack) {
  if (state.phase !== 'playing') return;
  state.fredAwake = Math.min(100, state.fredAwake + 28);
  state.fred2027Done = true;
  playSfx('pop');
  narratorText.textContent = `Fred reprend une bouchée de ${snack} et s'exclame : « 2027 !! »`;
  checkFastForward();
  render();
}

function checkFastForward() {
  const allDone =
    state.bubblesDone >= state.bubblesGoal &&
    state.secretsFound.every(Boolean) &&
    state.antoineUvBlowDone &&
    state.fred2027Done;
  if (allDone && state.phase === 'playing') {
    missionText.textContent = 'BONNE ANNEE 2027 ! Tous les indices trouvés !';
    if (state.secondsLeft > 9) {
      state.secondsLeft = 9;
    }
  }
}

function triggerMidnight() {
  state.phase = 'midnight';
  const allCluesFound =
    state.bubblesDone >= state.bubblesGoal &&
    state.antoineUvBlowDone &&
    state.fred2027Done;

  playSfx('midnight');
  if (allCluesFound) {
    missionText.textContent = '🏆 Merveilleuse année 2027 mes champions d\'Unlock !';
    narratorText.textContent = '00h00 ! BONNE ANNÉE 2027 ! Grande fête : « Merveilleuse année 2027 mes champions d\'Unlock ! »';
    spawnConfetti(110);
  } else {
    missionText.textContent = '🎆 Merveilleuse année 2027, et qu\'on s\'améliore à Unlock !';
    narratorText.textContent = '00h00 ! Il manquait des indices : « Merveilleuse année 2027, et qu\'on s\'améliore à Unlock ! »';
    spawnConfetti(45);
  }
  render();

  state.midnightTimer = setTimeout(() => {
    state.phase = 'epilogue';
    missionText.textContent = '00h01 : Retour à Unlock! (et Fred retourne dormir)';
    narratorText.textContent = '00h01 : Charlotte et Antoine replongent sur leurs téléphones. Fred dort déjà profondément.';
    render();
  }, 6000);
}

function spawnConfetti(count = 60) {
  confettiLayer.classList.remove('hidden');
  confettiLayer.innerHTML = '';
  const colors = ['#ffbe3b', '#ff5c58', '#22d3ee', '#34d399', '#a855f7'];
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.background = colors[i % colors.length];
    piece.style.animationDuration = `${2 + Math.random() * 2.5}s`;
    piece.style.animationDelay = `${Math.random() * 0.6}s`;
    confettiLayer.appendChild(piece);
  }
  setTimeout(() => {
    confettiLayer.classList.add('hidden');
  }, 5200);
}

function resetGame() {
  clearTimeout(state.midnightTimer);
  state.phase = 'playing';
  state.camera = 'wide';
  state.secondsLeft = 180;
  state.bubblesDone = 0;
  state.bubbleProgress = 0;
  state.isBlowing = false;
  state.secretsFound = [false, false, false];
  state.antoineUvBlowProgress = 0;
  state.antoineUvBlowDone = false;
  state.antoineIsBlowing = false;
  stopBlowSound();
  state.fredAwake = 75;
  state.fred2027Done = false;
  state.pastryTreeVisible = false;
  state.grinchVisible = false;
  missionText.textContent = 'Résous les énigmes Unlock! avant 00h00 et garde Fred éveillé !';
  narratorText.textContent = '23h57. La table basse croule sous les victuailles. La situation est franchement bizarre...';
  render();
}

// ============================================================
// Loops & Global Events
// ============================================================
camButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    if (state.phase !== 'playing') return;
    state.camera = btn.dataset.cam;
    state.isBlowing = false;
    state.antoineIsBlowing = false;
    stopBlowSound();
    render();
  });
});

window.addEventListener('keydown', (e) => {
  if (e.code === 'Space' && state.phase === 'playing') {
    if (state.camera === 'charlotte' && !state.isBlowing) {
      e.preventDefault();
      state.isBlowing = true;
      startBlowSound();
      render();
    } else if (state.camera === 'antoine' && state.secretsFound.every(Boolean) && !state.antoineUvBlowDone && !state.antoineIsBlowing) {
      e.preventDefault();
      state.antoineIsBlowing = true;
      startBlowSound();
      render();
    }
  }
});

window.addEventListener('keyup', (e) => {
  if (e.code === 'Space') {
    if (state.camera === 'charlotte' && state.isBlowing) {
      e.preventDefault();
      state.isBlowing = false;
      stopBlowSound();
      state.bubbleProgress = 0;
      render();
    } else if (state.camera === 'antoine' && state.antoineIsBlowing) {
      e.preventDefault();
      state.antoineIsBlowing = false;
      stopBlowSound();
      render();
    }
  }
});

soundToggleBtn.addEventListener('click', () => {
  ensureAudioUnlocked();
  state.soundOn = !state.soundOn;
  if (!state.soundOn) {
    stopBlowSound();
    if (bgAudioEl) bgAudioEl.pause();
  } else {
    if (bgAudioEl && state.started) bgAudioEl.play().catch(() => {});
  }
  if (musicGain) {
    musicGain.gain.value = state.soundOn ? 0.22 : 0;
  }
  soundToggleBtn.textContent = state.soundOn ? '🔊 Son' : '🔇 Muet';
});

startGameBtn.addEventListener('click', () => {
  state.started = true;
  startOverlay.classList.add('hidden');
  if (window.innerWidth <= 900 && window.innerHeight > window.innerWidth) {
    rotateBanner.classList.remove('hidden');
  }
  startBackgroundMusic();
  playSfx('pop');
});

dismissRotateBtn.addEventListener('click', () => {
  rotateBanner.classList.add('hidden');
});

document.addEventListener('visibilitychange', () => {
  if (!document.hidden && state.started && state.soundOn && audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
});

restartBtn.addEventListener('click', resetGame);

// Smooth bubble inflation tick (50ms)
setInterval(() => {
  if (state.phase === 'playing' && state.camera === 'charlotte' && state.isBlowing) {
    state.bubbleProgress = Math.min(100, state.bubbleProgress + 3.2);
    const fill = document.getElementById('bubbleFill');
    if (fill) fill.style.width = `${state.bubbleProgress}%`;
    if (state.bubbleProgress >= 100) {
      state.isBlowing = false;
      stopBlowSound();
      state.bubbleProgress = 0;
      playSfx('pop');
      if (state.bubblesDone < state.bubblesGoal) {
        state.bubblesDone++;
        const letters = state.bubblesDone === 1 ? 'BO' : state.bubblesDone === 2 ? 'BONN' : 'BONNE !';
        narratorText.textContent = state.bubblesDone >= state.bubblesGoal
          ? '💥 PAF ! La bulle explose et révèle l’indice complet : « BONNE » !'
          : `💥 PAF ! La bulle explose : « ${letters} » (${state.bubblesDone}/${state.bubblesGoal})`;
        checkFastForward();
      }
      render();
    }
  }
  if (state.phase === 'playing' && state.camera === 'antoine' && state.antoineIsBlowing && !state.antoineUvBlowDone) {
    state.antoineUvBlowProgress = Math.min(100, state.antoineUvBlowProgress + 3.2);
    const uvFill = document.getElementById('uvBlowFill');
    if (uvFill) uvFill.style.width = `${state.antoineUvBlowProgress}%`;
    if (state.antoineUvBlowProgress >= 100) {
      state.antoineUvBlowDone = true;
      state.antoineIsBlowing = false;
      stopBlowSound();
      playSfx('scan');
      narratorText.textContent = '✨ Antoine décode le mot UV : « ANNEE » !';
      checkFastForward();
      render();
    }
  }
}, 50);

// Main 1s game tick (clock, Fred drowsiness, Love Actually laughs)
setInterval(() => {
  if (!state.started || state.phase !== 'playing') return;

  state.secondsLeft = Math.max(0, state.secondsLeft - 3);
  state.fredAwake = Math.max(0, state.fredAwake - 2.2);

  // Reveal the badly-made puff-pastry Christmas tree after a few seconds
  if (!state.pastryTreeVisible && state.secondsLeft <= 165) {
    state.pastryTreeVisible = true;
    narratorText.textContent = '🎄 Quelqu’un pose sur la table basse un sapin en pâte feuilletée très mal fait...';
  }

  // Random Grinch appearance stealing Christmas gifts
  if (!state.grinchVisible && Math.random() < 0.16) {
    state.grinchVisible = true;
    state.grinchX = Math.random() < 0.5 ? 145 : 855;
    playSfx('laugh');
    setTimeout(() => {
      state.grinchVisible = false;
    }, 3800);
  }

  // Periodic Love Actually scene switch & laughter
  if (Math.random() < 0.22) {
    state.tvScene = state.tvScene === 0 ? 1 : 0;
    tvToast.classList.remove('hidden');
    playSfx('laugh');
    setTimeout(() => tvToast.classList.add('hidden'), 1800);
  }

  if (state.secondsLeft <= 0) {
    triggerMidnight();
  } else {
    render();
  }
}, 1000);

// Initial render
render();
