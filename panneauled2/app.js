(() => {
  'use strict';

  const STORAGE_KEY = 'panneau_led_state_v1';
  const HISTORY_KEY = 'panneau_led_history_v1';
  const TIP_DISMISSED_KEY = 'panneau_led_tip_dismissed_v1';
  const PERMALINK_AUTH_SALT = 'panneau-led-salt:';
  const EXPECTED_KEY_HEX = 'c13483bf4fd29915142ee5cbfc1761e4e1f4dcd0ae42c5707a3850c7360d627d';

  const PRESETS = [
    'BIENVENUE ! 🎉',
    'PLUS FORT 🔊',
    'ON ARRIVE ! 🚗',
    'PAR ICI 👋',
    'JOYEUX ANNIVERSAIRE 🎂',
    'SILENCE SVP 🤫',
  ];

  const SPEED_LABELS = {
    1: 'Très lente (1/10)',
    2: 'Lente (2/10)',
    3: 'Douce (3/10)',
    4: 'Modérée (4/10)',
    5: 'Normale (5/10)',
    6: 'Soutenu (6/10)',
    7: 'Vive (7/10)',
    8: 'Rapide (8/10)',
    9: 'Très rapide (9/10)',
    10: 'Turbo (10/10)',
  };

  const DEFAULT_STATE = {
    text: 'BIENVENUE À TOUS ! 🎉',
    mode: 'scroll', // 'scroll' | 'static'
    visual: 'led', // 'led' | 'neon' | 'solid'
    font: 'sans', // 'sans' | 'mono' | 'rounded' | 'serif'
    size: 78, // 45..96 %
    uppercase: true,
    blink: false,
    mirror: false,
    reverseDirection: false,
    textColor: '#00F5D4',
    bgColor: '#000000',
    speed: 5, // 1..10
    forceLandscape: true,
  };

  let state = loadState();
  let history = loadHistory();
  let isDisplaying = false;
  let isPaused = false;
  let wakeLock = null;
  let hudTimer = null;
  let hintTimer = null;

  // ==================== DOM ====================
  const els = {
    messageInput: document.getElementById('message-input'),
    btnClearText: document.getElementById('btn-clear-text'),
    presetChips: document.getElementById('preset-chips'),
    historyBlock: document.getElementById('history-block'),
    historyChips: document.getElementById('history-chips'),
    previewBadge: document.getElementById('preview-badge'),
    sizeSlider: document.getElementById('size-slider'),
    sizeValue: document.getElementById('size-value'),
    speedSlider: document.getElementById('speed-slider'),
    speedValue: document.getElementById('speed-value'),
    directionLabel: document.getElementById('direction-label'),
    textColorPicker: document.getElementById('text-color-picker'),
    bgColorPicker: document.getElementById('bg-color-picker'),
    btnSwapColors: document.getElementById('btn-swap-colors'),
    forceLandscapeToggle: document.getElementById('force-landscape-toggle'),
    btnLaunch: document.getElementById('btn-launch'),
    btnLaunchTop: document.getElementById('btn-launch-top'),
    iosTip: document.getElementById('ios-install-tip'),
    btnDismissTip: document.getElementById('btn-dismiss-tip'),
    sharedBanner: document.getElementById('shared-banner'),
    btnDismissShared: document.getElementById('btn-dismiss-shared'),

    permalinkCode: document.getElementById('permalink-code'),
    btnGeneratePermalink: document.getElementById('btn-generate-permalink'),
    permalinkError: document.getElementById('permalink-error'),
    permalinkResult: document.getElementById('permalink-result'),
    permalinkUrl: document.getElementById('permalink-url'),
    btnCopyPermalink: document.getElementById('btn-copy-permalink'),
    btnSharePermalink: document.getElementById('btn-share-permalink'),

    previewStage: document.getElementById('preview-stage'),
    previewTrack: document.getElementById('preview-track'),
    previewText: document.getElementById('preview-text'),

    displayOverlay: document.getElementById('display-overlay'),
    displayStage: document.getElementById('display-stage'),
    displayTrack: document.getElementById('display-track'),
    displayText: document.getElementById('display-text'),
    displayHint: document.getElementById('display-hint'),
    displayHud: document.getElementById('display-hud'),

    hudPlayPause: document.getElementById('hud-play-pause'),
    hudPlayIcon: document.getElementById('hud-play-icon'),
    hudSpeedDown: document.getElementById('hud-speed-down'),
    hudSpeedReadout: document.getElementById('hud-speed-readout'),
    hudSpeedUp: document.getElementById('hud-speed-up'),
    hudMirror: document.getElementById('hud-mirror'),
    hudRotate: document.getElementById('hud-rotate'),
    hudExit: document.getElementById('hud-exit'),
  };

  // ==================== STOCKAGE ====================
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULT_STATE };
      return { ...DEFAULT_STATE, ...JSON.parse(raw) };
    } catch {
      return { ...DEFAULT_STATE };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }

  function loadHistory() {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function pushHistory(text) {
    const clean = text.trim();
    if (!clean) return;
    history = [clean, ...history.filter((item) => item !== clean)].slice(0, 6);
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    } catch {
      // Ignore
    }
    renderHistoryChips();
  }

  // ==================== PERMALINK CHIFFRÉ ====================
  const SHA256_K = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ]);

  function sha256BytesFromBytes(input) {
    const bitLen = input.length * 8;
    const paddedLen = Math.ceil((input.length + 9) / 64) * 64;
    const buf = new Uint8Array(paddedLen);
    buf.set(input);
    buf[input.length] = 0x80;

    const view = new DataView(buf.buffer);
    view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
    view.setUint32(paddedLen - 4, bitLen >>> 0, false);

    let h0 = 0x6a09e667;
    let h1 = 0xbb67ae85;
    let h2 = 0x3c6ef372;
    let h3 = 0xa54ff53a;
    let h4 = 0x510e527f;
    let h5 = 0x9b05688c;
    let h6 = 0x1f83d9ab;
    let h7 = 0x5be0cd19;

    const w = new Uint32Array(64);
    for (let offset = 0; offset < paddedLen; offset += 64) {
      for (let i = 0; i < 16; i += 1) {
        w[i] = view.getUint32(offset + i * 4, false);
      }
      for (let i = 16; i < 64; i += 1) {
        const x0 = w[i - 15];
        const s0 = ((x0 >>> 7) | (x0 << 25)) ^ ((x0 >>> 18) | (x0 << 14)) ^ (x0 >>> 3);
        const x1 = w[i - 2];
        const s1 = ((x1 >>> 17) | (x1 << 15)) ^ ((x1 >>> 19) | (x1 << 13)) ^ (x1 >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
      }

      let a = h0;
      let b = h1;
      let c = h2;
      let d = h3;
      let e = h4;
      let f = h5;
      let g = h6;
      let h = h7;

      for (let i = 0; i < 64; i += 1) {
        const S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
        const ch = (e & f) ^ (~e & g);
        const temp1 = (h + S1 + ch + SHA256_K[i] + w[i]) >>> 0;
        const S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const temp2 = (S0 + maj) >>> 0;

        h = g;
        g = f;
        f = e;
        e = (d + temp1) >>> 0;
        d = c;
        c = b;
        b = a;
        a = (temp1 + temp2) >>> 0;
      }

      h0 = (h0 + a) >>> 0;
      h1 = (h1 + b) >>> 0;
      h2 = (h2 + c) >>> 0;
      h3 = (h3 + d) >>> 0;
      h4 = (h4 + e) >>> 0;
      h5 = (h5 + f) >>> 0;
      h6 = (h6 + g) >>> 0;
      h7 = (h7 + h) >>> 0;
    }

    const out = new Uint8Array(32);
    const outView = new DataView(out.buffer);
    [h0, h1, h2, h3, h4, h5, h6, h7].forEach((val, idx) => {
      outView.setUint32(idx * 4, val, false);
    });
    return out;
  }

  function sha256Hex(text) {
    const bytes = new TextEncoder().encode(text);
    const digest = sha256BytesFromBytes(bytes);
    let hex = '';
    for (let i = 0; i < digest.length; i += 1) {
      hex += digest[i].toString(16).padStart(2, '0');
    }
    return hex;
  }

  function bytesToBase64Url(bytes) {
    let bin = '';
    for (let i = 0; i < bytes.length; i += 1) {
      bin += String.fromCharCode(bytes[i]);
    }
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function base64UrlToBytes(token) {
    const normalized = token.replace(/-/g, '+').replace(/_/g, '/');
    const pad = (4 - (normalized.length % 4)) % 4;
    const bin = atob(normalized + '='.repeat(pad));
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i += 1) {
      bytes[i] = bin.charCodeAt(i);
    }
    return bytes;
  }

  function randomSalt(len) {
    const salt = new Uint8Array(len);
    if (window.crypto && window.crypto.getRandomValues) {
      window.crypto.getRandomValues(salt);
    } else {
      for (let i = 0; i < len; i += 1) {
        salt[i] = Math.floor(Math.random() * 256);
      }
    }
    return salt;
  }

  function deriveKeystream(keyHex, saltBytes, length) {
    const stream = new Uint8Array(length);
    const encoder = new TextEncoder();
    let saltHex = '';
    for (let i = 0; i < saltBytes.length; i += 1) {
      saltHex += saltBytes[i].toString(16).padStart(2, '0');
    }

    let offset = 0;
    let block = 0;
    while (offset < length) {
      const digest = sha256BytesFromBytes(encoder.encode(`${keyHex}:${saltHex}:${block}`));
      const take = Math.min(digest.length, length - offset);
      stream.set(digest.subarray(0, take), offset);
      offset += take;
      block += 1;
    }
    return stream;
  }

  function computeIntegrityTag(keyHex, saltBytes, plainBytes) {
    const prefix = new TextEncoder().encode(`${keyHex}:mac:`);
    const combined = new Uint8Array(prefix.length + saltBytes.length + plainBytes.length);
    combined.set(prefix, 0);
    combined.set(saltBytes, prefix.length);
    combined.set(plainBytes, prefix.length + saltBytes.length);
    const digest = sha256BytesFromBytes(combined);
    return digest.subarray(0, 2);
  }

  function encodePermalinkToken(currentState, keyHex) {
    const payload = {
      t: currentState.text,
      m: currentState.mode,
      v: currentState.visual,
      f: currentState.font,
      s: currentState.size,
      u: currentState.uppercase ? 1 : 0,
      b: currentState.blink ? 1 : 0,
      r: currentState.mirror ? 1 : 0,
      d: currentState.reverseDirection ? 1 : 0,
      c: currentState.textColor,
      g: currentState.bgColor,
      p: currentState.speed,
    };

    const plainBytes = new TextEncoder().encode(JSON.stringify(payload));
    const salt = randomSalt(4);
    const tag = computeIntegrityTag(keyHex, salt, plainBytes);

    const inner = new Uint8Array(2 + plainBytes.length);
    inner.set(tag, 0);
    inner.set(plainBytes, 2);

    const keystream = deriveKeystream(keyHex, salt, inner.length);
    const packed = new Uint8Array(1 + salt.length + inner.length);
    packed[0] = 1; // version
    packed.set(salt, 1);
    for (let i = 0; i < inner.length; i += 1) {
      packed[1 + salt.length + i] = inner[i] ^ keystream[i];
    }

    return bytesToBase64Url(packed);
  }

  function decodePermalinkToken(token) {
    try {
      const packed = base64UrlToBytes(token);
      if (packed.length < 8 || packed[0] !== 1) return null;

      const salt = packed.subarray(1, 5);
      const cipher = packed.subarray(5);
      const keystream = deriveKeystream(EXPECTED_KEY_HEX, salt, cipher.length);

      const inner = new Uint8Array(cipher.length);
      for (let i = 0; i < cipher.length; i += 1) {
        inner[i] = cipher[i] ^ keystream[i];
      }

      const tag = inner.subarray(0, 2);
      const plainBytes = inner.subarray(2);
      const expectedTag = computeIntegrityTag(EXPECTED_KEY_HEX, salt, plainBytes);
      if (tag[0] !== expectedTag[0] || tag[1] !== expectedTag[1]) {
        return null;
      }

      const parsed = JSON.parse(new TextDecoder().decode(plainBytes));
      if (!parsed || typeof parsed.t !== 'string') return null;

      const validModes = new Set(['scroll', 'static']);
      const validVisuals = new Set(['led', 'neon', 'solid']);
      const validFonts = new Set(['sans', 'mono', 'rounded', 'serif']);
      const hexRe = /^#[0-9a-fA-F]{6}$/;

      return {
        text: parsed.t.slice(0, 240),
        mode: validModes.has(parsed.m) ? parsed.m : DEFAULT_STATE.mode,
        visual: validVisuals.has(parsed.v) ? parsed.v : DEFAULT_STATE.visual,
        font: validFonts.has(parsed.f) ? parsed.f : DEFAULT_STATE.font,
        size: Math.min(96, Math.max(45, Number(parsed.s) || DEFAULT_STATE.size)),
        uppercase: Boolean(parsed.u),
        blink: Boolean(parsed.b),
        mirror: Boolean(parsed.r),
        reverseDirection: Boolean(parsed.d),
        textColor: hexRe.test(parsed.c) ? parsed.c : DEFAULT_STATE.textColor,
        bgColor: hexRe.test(parsed.g) ? parsed.g : DEFAULT_STATE.bgColor,
        speed: Math.min(10, Math.max(1, Number(parsed.p) || DEFAULT_STATE.speed)),
      };
    } catch {
      return null;
    }
  }

  function loadPermalinkFromUrl() {
    let token = new URLSearchParams(window.location.search).get('m');
    if (!token && window.location.hash.startsWith('#m=')) {
      token = window.location.hash.slice(3);
    }
    if (!token) return false;

    const decoded = decodePermalinkToken(token);
    if (!decoded) return false;

    state = { ...state, ...decoded };
    return true;
  }

  function clearGeneratedPermalink() {
    els.permalinkResult.classList.add('hidden');
    els.permalinkUrl.value = '';
    els.btnCopyPermalink.textContent = 'Copier le lien';
  }

  function handleGeneratePermalink() {
    els.permalinkError.classList.add('hidden');
    els.permalinkError.textContent = '';

    const entered = els.permalinkCode.value.trim();
    if (!entered) {
      els.permalinkError.textContent = "Entrez le code d'autorisation pour créer un permalink.";
      els.permalinkError.classList.remove('hidden');
      els.permalinkCode.focus();
      return;
    }

    const enteredHex = sha256Hex(PERMALINK_AUTH_SALT + entered);
    if (enteredHex !== EXPECTED_KEY_HEX) {
      clearGeneratedPermalink();
      els.permalinkError.textContent = "Code incorrect : vous n'êtes pas autorisé à créer un permalink.";
      els.permalinkError.classList.remove('hidden');
      return;
    }

    if (!state.text.trim()) {
      els.permalinkError.textContent = 'Saisissez un texte avant de générer le permalink.';
      els.permalinkError.classList.remove('hidden');
      els.messageInput.focus();
      return;
    }

    const token = encodePermalinkToken(state, enteredHex);
    const baseUrl = window.location.href.split('?')[0].split('#')[0];
    const finalUrl = `${baseUrl}?m=${token}`;

    els.permalinkUrl.value = finalUrl;
    els.permalinkResult.classList.remove('hidden');
    els.btnCopyPermalink.textContent = 'Copier le lien';

    if (navigator.share) {
      els.btnSharePermalink.classList.remove('hidden');
    } else {
      els.btnSharePermalink.classList.add('hidden');
    }
  }

  // ==================== MOTEUR D'AFFICHAGE ====================
  class MarqueeRunner {
    constructor(stageEl, trackEl, textEl) {
      this.stageEl = stageEl;
      this.trackEl = trackEl;
      this.textEl = textEl;
      this.stageWidth = 0;
      this.stageHeight = 0;
      this.textWidth = 0;
      this.x = 0;
      this.active = true;
    }

    applyAppearance() {
      const displayString = state.text.trim() ? state.text : 'ÉCRIVEZ VOTRE MESSAGE';

      this.stageEl.style.setProperty('--stage-bg', state.bgColor);
      this.stageEl.style.setProperty('--stage-fg', state.textColor);

      this.stageEl.classList.remove(
        'font-sans',
        'font-mono',
        'font-rounded',
        'font-serif',
        'visual-led',
        'visual-neon',
        'visual-solid',
        'is-uppercase',
        'is-blinking',
        'is-mirrored',
        'is-static'
      );

      this.stageEl.classList.add(`font-${state.font}`, `visual-${state.visual}`);
      if (state.uppercase) this.stageEl.classList.add('is-uppercase');
      if (state.blink) this.stageEl.classList.add('is-blinking');
      if (state.mirror) this.stageEl.classList.add('is-mirrored');
      if (state.mode === 'static') this.stageEl.classList.add('is-static');

      this.textEl.textContent = displayString;
      this.measure();
    }

    measure() {
      const w = this.stageEl.clientWidth;
      const h = this.stageEl.clientHeight;
      if (!w || !h) return;

      this.stageWidth = w;
      this.stageHeight = h;

      let fontSize = h * (state.size / 100);
      this.textEl.style.fontSize = `${fontSize}px`;

      if (state.mode === 'static') {
        const availableW = w * 0.9;
        const measuredW = this.textEl.scrollWidth;
        if (measuredW > availableW && measuredW > 0) {
          fontSize = fontSize * (availableW / measuredW);
          this.textEl.style.fontSize = `${Math.max(14, fontSize)}px`;
        }
        this.textWidth = this.textEl.scrollWidth;
        this.trackEl.style.transform = 'none';
      } else {
        this.textWidth = this.textEl.scrollWidth;
      }
    }

    resetPosition() {
      this.measure();
      if (!this.stageWidth) return;
      if (state.reverseDirection) {
        this.x = -this.textWidth + this.stageWidth * 0.25;
      } else {
        this.x = this.stageWidth * 0.75;
      }
      this.renderTransform();
    }

    step(dtSeconds, paused = false) {
      if (!this.active || paused || state.mode !== 'scroll') return;
      if (!this.stageWidth || !this.stageHeight) {
        this.measure();
        if (!this.stageWidth) return;
      }

      // Vitesse proportionnelle à la hauteur pour un ressenti identique aperçu/plein écran
      const pxPerSec = this.stageHeight * (0.38 + state.speed * 0.42);
      const delta = pxPerSec * dtSeconds;

      if (state.reverseDirection) {
        this.x += delta;
        if (this.x > this.stageWidth) {
          this.x = -this.textWidth;
        }
      } else {
        this.x -= delta;
        if (this.x < -this.textWidth) {
          this.x = this.stageWidth;
        }
      }

      this.renderTransform();
    }

    renderTransform() {
      this.trackEl.style.transform = `translate3d(${this.x}px, 0, 0)`;
    }
  }

  const previewRunner = new MarqueeRunner(els.previewStage, els.previewTrack, els.previewText);
  const displayRunner = new MarqueeRunner(els.displayStage, els.displayTrack, els.displayText);

  let lastFrameTime = performance.now();
  function animationLoop(now) {
    const dt = Math.min(0.05, Math.max(0, (now - lastFrameTime) / 1000));
    lastFrameTime = now;

    if (!isDisplaying) {
      previewRunner.step(dt, false);
    } else {
      displayRunner.step(dt, isPaused);
    }

    requestAnimationFrame(animationLoop);
  }

  // ==================== RENDU UI ====================
  function renderPresetChips() {
    els.presetChips.innerHTML = '';
    PRESETS.forEach((phrase) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chip';
      btn.textContent = phrase;
      btn.addEventListener('click', () => {
        state.text = phrase;
        els.messageInput.value = phrase;
        onStateChange({ resetPreviewPos: true });
      });
      els.presetChips.appendChild(btn);
    });
  }

  function renderHistoryChips() {
    if (!history.length) {
      els.historyBlock.classList.add('hidden');
      return;
    }
    els.historyBlock.classList.remove('hidden');
    els.historyChips.innerHTML = '';
    history.forEach((phrase) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chip';
      btn.textContent = phrase;
      btn.addEventListener('click', () => {
        state.text = phrase;
        els.messageInput.value = phrase;
        onStateChange({ resetPreviewPos: true });
      });
      els.historyChips.appendChild(btn);
    });
  }

  function syncControlsUI() {
    if (els.messageInput.value !== state.text) {
      els.messageInput.value = state.text;
    }

    // Segmented buttons
    document.querySelectorAll('.seg-btn').forEach((btn) => {
      const key = btn.dataset.setting;
      btn.classList.toggle('active', state[key] === btn.dataset.value);
    });

    // Toggles
    document.querySelectorAll('.toggle-pill').forEach((btn) => {
      const key = btn.dataset.toggle;
      btn.classList.toggle('active', Boolean(state[key]));
    });

    els.directionLabel.textContent = state.reverseDirection
      ? 'Sens : → Droite'
      : 'Sens : ← Gauche';

    els.previewBadge.textContent =
      state.mode === 'scroll' ? 'Défilement' : 'Fixe géant';

    // Sliders
    els.sizeSlider.value = String(state.size);
    els.sizeValue.textContent = `${state.size}%`;

    els.speedSlider.value = String(state.speed);
    els.speedValue.textContent = SPEED_LABELS[state.speed] || `${state.speed}/10`;

    document.querySelectorAll('.speed-chip').forEach((chip) => {
      chip.classList.toggle('active', Number(chip.dataset.speed) === state.speed);
    });

    // Swatches
    const normText = state.textColor.toUpperCase();
    document.querySelectorAll('#text-swatches .swatch[data-color]').forEach((sw) => {
      sw.classList.toggle('active', sw.dataset.color.toUpperCase() === normText);
    });
    els.textColorPicker.value = state.textColor;

    const normBg = state.bgColor.toUpperCase();
    document.querySelectorAll('#bg-swatches .swatch[data-color]').forEach((sw) => {
      sw.classList.toggle('active', sw.dataset.color.toUpperCase() === normBg);
    });
    els.bgColorPicker.value = state.bgColor;

    els.forceLandscapeToggle.checked = Boolean(state.forceLandscape);

    // HUD readout
    els.hudSpeedReadout.textContent = String(state.speed);
    els.hudPlayIcon.textContent = isPaused ? '▶' : '⏸';
    els.hudMirror.classList.toggle('active', state.mirror);
    els.hudRotate.classList.toggle('active', state.forceLandscape);
  }

  function onStateChange({ resetPreviewPos = false } = {}) {
    saveState();
    clearGeneratedPermalink();
    syncControlsUI();
    previewRunner.applyAppearance();
    if (resetPreviewPos) {
      previewRunner.resetPosition();
    }
    if (isDisplaying) {
      displayRunner.applyAppearance();
    }
  }

  // ==================== PLEIN ÉCRAN & PAYSAGE ====================
  function updateDisplayGeometry() {
    if (!isDisplaying) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const isPhysicalLandscape = vw >= vh;
    const shouldRotate = state.forceLandscape && !isPhysicalLandscape;

    const stageW = shouldRotate ? vh : vw;
    const stageH = shouldRotate ? vw : vh;

    els.displayStage.style.setProperty('--stage-w', `${stageW}px`);
    els.displayStage.style.setProperty('--stage-h', `${stageH}px`);
    els.displayStage.classList.toggle('force-rotated', shouldRotate);

    // Recalcul après application des nouvelles dimensions CSS
    requestAnimationFrame(() => {
      displayRunner.measure();
    });
  }

  async function acquireWakeLock() {
    if (!('wakeLock' in navigator)) return;
    try {
      wakeLock = await navigator.wakeLock.request('screen');
      wakeLock.addEventListener('release', () => {
        wakeLock = null;
      });
    } catch {
      // Peut échouer en mode économie d'énergie ou si non supporté
    }
  }

  async function releaseWakeLock() {
    if (wakeLock) {
      try {
        await wakeLock.release();
      } catch {
        // Ignore
      }
      wakeLock = null;
    }
  }

  async function tryNativeFullscreenAndLandscape() {
    const root = document.documentElement;
    try {
      if (root.requestFullscreen) {
        await root.requestFullscreen();
      } else if (root.webkitRequestFullscreen) {
        await root.webkitRequestFullscreen();
      }
    } catch {
      // Sur iPhone Safari, requestFullscreen n'est pas toujours disponible ; le mode PWA/overlay CSS prend le relais
    }

    try {
      if (screen.orientation && screen.orientation.lock) {
        await screen.orientation.lock('landscape');
      }
    } catch {
      // Sur iOS Safari, le verrouillage programmatique peut être refusé ; force-rotated compense automatiquement
    }
  }

  async function exitNativeFullscreen() {
    try {
      if (screen.orientation && screen.orientation.unlock) {
        screen.orientation.unlock();
      }
    } catch {
      // Ignore
    }

    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen();
      } else if (document.webkitFullscreenElement && document.webkitExitFullscreen) {
        await document.webkitExitFullscreen();
      }
    } catch {
      // Ignore
    }
  }

  function enterDisplayMode({ skipHistory = false, fromPermalink = false } = {}) {
    if (!state.text.trim()) {
      state.text = 'BIENVENUE ! 🎉';
    }
    if (!skipHistory) {
      pushHistory(state.text);
    }

    isDisplaying = true;
    isPaused = false;
    document.body.classList.add('is-displaying');
    els.displayOverlay.classList.remove('hidden');
    els.displayOverlay.setAttribute('aria-hidden', 'false');

    hideHud();
    syncControlsUI();
    updateDisplayGeometry();
    displayRunner.applyAppearance();
    requestAnimationFrame(() => {
      updateDisplayGeometry();
      displayRunner.resetPosition();
    });

    if (!fromPermalink) {
      tryNativeFullscreenAndLandscape();
    }
    acquireWakeLock();
    showBriefHint();
  }

  function exitDisplayMode() {
    isDisplaying = false;
    isPaused = false;
    clearTimeout(hudTimer);
    clearTimeout(hintTimer);

    els.displayOverlay.classList.add('hidden');
    els.displayOverlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-displaying');
    els.displayHint.classList.remove('visible');
    hideHud();

    releaseWakeLock();
    exitNativeFullscreen();

    syncControlsUI();
    requestAnimationFrame(() => {
      previewRunner.applyAppearance();
      previewRunner.resetPosition();
    });
  }

  function showBriefHint() {
    clearTimeout(hintTimer);
    els.displayHint.classList.add('visible');
    hintTimer = setTimeout(() => {
      els.displayHint.classList.remove('visible');
    }, 2300);
  }

  function showHud() {
    els.displayHint.classList.remove('visible');
    els.displayHud.classList.remove('hidden');
    resetHudAutoHide();
  }

  function hideHud() {
    clearTimeout(hudTimer);
    els.displayHud.classList.add('hidden');
  }

  function resetHudAutoHide() {
    clearTimeout(hudTimer);
    hudTimer = setTimeout(() => {
      els.displayHud.classList.add('hidden');
    }, 3200);
  }

  // ==================== ÉVÉNEMENTS ====================
  function bindEvents() {
    els.messageInput.addEventListener('input', (e) => {
      state.text = e.target.value;
      onStateChange();
    });

    els.btnClearText.addEventListener('click', () => {
      state.text = '';
      els.messageInput.value = '';
      els.messageInput.focus();
      onStateChange({ resetPreviewPos: true });
    });

    document.querySelectorAll('.seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.setting;
        state[key] = btn.dataset.value;
        onStateChange({ resetPreviewPos: key === 'mode' });
      });
    });

    document.querySelectorAll('.toggle-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.toggle;
        state[key] = !state[key];
        onStateChange();
      });
    });

    els.sizeSlider.addEventListener('input', (e) => {
      state.size = Number(e.target.value);
      onStateChange();
    });

    els.speedSlider.addEventListener('input', (e) => {
      state.speed = Number(e.target.value);
      onStateChange();
    });

    document.querySelectorAll('.speed-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        state.speed = Number(chip.dataset.speed);
        onStateChange();
      });
    });

    document.querySelectorAll('#text-swatches .swatch[data-color]').forEach((sw) => {
      sw.addEventListener('click', () => {
        state.textColor = sw.dataset.color;
        onStateChange();
      });
    });

    els.textColorPicker.addEventListener('input', (e) => {
      state.textColor = e.target.value;
      onStateChange();
    });

    document.querySelectorAll('#bg-swatches .swatch[data-color]').forEach((sw) => {
      sw.addEventListener('click', () => {
        state.bgColor = sw.dataset.color;
        onStateChange();
      });
    });

    els.bgColorPicker.addEventListener('input', (e) => {
      state.bgColor = e.target.value;
      onStateChange();
    });

    els.btnSwapColors.addEventListener('click', () => {
      const tmp = state.textColor;
      state.textColor = state.bgColor;
      state.bgColor = tmp;
      onStateChange();
    });

    els.forceLandscapeToggle.addEventListener('change', (e) => {
      state.forceLandscape = e.target.checked;
      onStateChange();
    });

    els.btnLaunch.addEventListener('click', () => enterDisplayMode());
    els.btnLaunchTop.addEventListener('click', () => enterDisplayMode());

    // Interactions plein écran
    els.displayStage.addEventListener('click', () => {
      if (!wakeLock) {
        acquireWakeLock();
      }
      if (els.displayHud.classList.contains('hidden')) {
        showHud();
      } else {
        hideHud();
      }
    });

    els.displayHud.addEventListener('click', (e) => {
      e.stopPropagation();
      resetHudAutoHide();
    });

    els.hudPlayPause.addEventListener('click', () => {
      isPaused = !isPaused;
      syncControlsUI();
    });

    els.hudSpeedDown.addEventListener('click', () => {
      state.speed = Math.max(1, state.speed - 1);
      onStateChange();
    });

    els.hudSpeedUp.addEventListener('click', () => {
      state.speed = Math.min(10, state.speed + 1);
      onStateChange();
    });

    els.hudMirror.addEventListener('click', () => {
      state.mirror = !state.mirror;
      onStateChange();
    });

    els.hudRotate.addEventListener('click', () => {
      state.forceLandscape = !state.forceLandscape;
      onStateChange();
      updateDisplayGeometry();
    });

    els.hudExit.addEventListener('click', exitDisplayMode);

    // Redimensionnement / rotation physique de l'iPhone
    window.addEventListener('resize', () => {
      previewRunner.measure();
      if (isDisplaying) {
        updateDisplayGeometry();
      }
    });

    window.addEventListener('orientationchange', () => {
      setTimeout(() => {
        previewRunner.measure();
        if (isDisplaying) {
          updateDisplayGeometry();
        }
      }, 120);
    });

    // Ré-acquisition du Wake Lock si retour sur l'app
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && isDisplaying) {
        acquireWakeLock();
      }
    });

    // Touche Échap pour quitter sur clavier/desktop
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isDisplaying) {
        exitDisplayMode();
      }
    });

    // Astuce installation iPhone
    els.btnDismissTip.addEventListener('click', () => {
      els.iosTip.classList.add('hidden');
      try {
        localStorage.setItem(TIP_DISMISSED_KEY, '1');
      } catch {
        // Ignore
      }
    });

    // Bannière lien partagé
    els.btnDismissShared.addEventListener('click', () => {
      els.sharedBanner.classList.add('hidden');
    });

    // Permalink protégé
    els.btnGeneratePermalink.addEventListener('click', handleGeneratePermalink);

    els.permalinkCode.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleGeneratePermalink();
      }
    });

    els.permalinkCode.addEventListener('input', () => {
      els.permalinkError.classList.add('hidden');
    });

    els.btnCopyPermalink.addEventListener('click', async () => {
      const url = els.permalinkUrl.value;
      if (!url) return;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(url);
        } else {
          els.permalinkUrl.select();
          document.execCommand('copy');
        }
        els.btnCopyPermalink.textContent = 'Copié ✓';
        setTimeout(() => {
          els.btnCopyPermalink.textContent = 'Copier le lien';
        }, 2000);
      } catch {
        els.permalinkUrl.select();
      }
    });

    els.btnSharePermalink.addEventListener('click', async () => {
      const url = els.permalinkUrl.value;
      if (!url || !navigator.share) return;
      try {
        await navigator.share({
          title: 'Panneau LED',
          url,
        });
      } catch {
        // Annulé par l'utilisateur
      }
    });
  }

  function checkIosInstallTip() {
    const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
    const isStandalone =
      window.navigator.standalone === true ||
      window.matchMedia('(display-mode: standalone)').matches;

    let dismissed = false;
    try {
      dismissed = localStorage.getItem(TIP_DISMISSED_KEY) === '1';
    } catch {
      // Ignore
    }

    if (isIos && !isStandalone && !dismissed) {
      els.iosTip.classList.remove('hidden');
    }
  }

  function registerServiceWorker() {
    if ('serviceWorker' in navigator && /^https?:$/i.test(window.location.protocol)) {
      window.addEventListener('load', () => {
        navigator.serviceWorker
          .register('./sw.js', { updateViaCache: 'none' })
          .catch(() => {
            // Ignore registration failures
          });
      });
    }
  }

  // ==================== INIT ====================
  function init() {
    const loadedFromLink = loadPermalinkFromUrl();

    renderPresetChips();
    renderHistoryChips();
    bindEvents();
    syncControlsUI();
    checkIosInstallTip();
    registerServiceWorker();

    if (loadedFromLink) {
      els.sharedBanner.classList.remove('hidden');
      enterDisplayMode({ skipHistory: true, fromPermalink: true });
      window.addEventListener('load', () => {
        if (isDisplaying) {
          updateDisplayGeometry();
        }
      });
    } else {
      previewRunner.applyAppearance();
      requestAnimationFrame(() => {
        previewRunner.resetPosition();
      });
    }

    requestAnimationFrame(animationLoop);
  }

  init();
})();
