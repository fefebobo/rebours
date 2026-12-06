(() => {
  'use strict';

  const STORAGE_KEY = 'panneau_led_state_v1';
  const HISTORY_KEY = 'panneau_led_history_v1';
  const TIP_DISMISSED_KEY = 'panneau_led_tip_dismissed_v1';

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

  function enterDisplayMode() {
    if (!state.text.trim()) {
      state.text = 'BIENVENUE ! 🎉';
    }
    pushHistory(state.text);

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

    tryNativeFullscreenAndLandscape();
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

    els.btnLaunch.addEventListener('click', enterDisplayMode);
    els.btnLaunchTop.addEventListener('click', enterDisplayMode);

    // Interactions plein écran
    els.displayStage.addEventListener('click', () => {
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
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {
          // Ignore registration failures (e.g. file://)
        });
      });
    }
  }

  // ==================== INIT ====================
  function init() {
    renderPresetChips();
    renderHistoryChips();
    bindEvents();
    syncControlsUI();
    checkIosInstallTip();
    registerServiceWorker();

    previewRunner.applyAppearance();
    requestAnimationFrame(() => {
      previewRunner.resetPosition();
    });
    requestAnimationFrame(animationLoop);
  }

  init();
})();
