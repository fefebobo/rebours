(() => {
  const STORAGE_KEY = "dorothee_2027_state_v1";

  const state = {
    theme: "corporate",
    words: ["2027 :", "scaler", "avec", "du", "café"],
    locks: [false, false, false, false, false],
    customWord5: "",
    soundEnabled: true,
    favorites: [],
    crownedSlogan: null,
    isSpinning: false
  };

  // DOM refs
  const els = {
    sloganPreview: document.getElementById("slogan-preview"),
    btnSpin: document.getElementById("btn-spin"),
    btnChoose: document.getElementById("btn-choose"),
    btnCopyInline: document.getElementById("btn-copy-inline"),
    btnSettings: document.getElementById("btn-settings"),
    btnThemePill: document.getElementById("btn-theme-pill"),
    btnFavorites: document.getElementById("btn-favorites"),
    favBadge: document.getElementById("fav-badge"),
    activeThemeIcon: document.getElementById("active-theme-icon"),
    activeThemeLabel: document.getElementById("active-theme-label"),
    soundIndicator: document.getElementById("sound-indicator"),
    toggleSound: document.getElementById("toggle-sound"),
    themeGrid: document.getElementById("theme-grid"),
    inputCustomWord: document.getElementById("input-custom-word"),
    btnApplyCustom: document.getElementById("btn-apply-custom"),
    btnClearCustom: document.getElementById("btn-clear-custom"),
    presetChips: document.getElementById("preset-chips"),
    btnEditWord5: document.getElementById("btn-edit-word5"),
    reel5Tap: document.getElementById("reel-5-tap"),
    modalInputWord5: document.getElementById("modal-input-word5"),
    modalBtnSave5: document.getElementById("modal-btn-save5"),
    modalBtnRandom5: document.getElementById("modal-btn-random5"),
    modalPresetChips: document.getElementById("modal-preset-chips"),
    crownedBanner: document.getElementById("crowned-banner"),
    crownedText: document.getElementById("crowned-text"),
    btnShareCrowned: document.getElementById("btn-share-crowned"),
    btnCopyCrowned: document.getElementById("btn-copy-crowned"),
    favoritesList: document.getElementById("favorites-list"),
    toast: document.getElementById("toast"),
    confettiCanvas: document.getElementById("confetti-canvas")
  };

  // Web Audio API synthesizer (no external assets needed)
  let audioCtx = null;
  function getAudioCtx() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration = 0.06, type = "triangle", gainVal = 0.08) {
    if (!state.soundEnabled) return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(gainVal, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  }

  function playReelStopSound(reelIndex) {
    const freqs = [330, 392, 440, 523.25, 659.25];
    playTone(freqs[reelIndex] || 440, 0.09, "sine", 0.11);
  }

  function playWinJingle() {
    if (!state.soundEnabled) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      setTimeout(() => playTone(n, 0.18, "triangle", 0.12), idx * 90);
    });
  }

  // Build Mix Total dynamically
  function getPoolForTheme(themeId) {
    if (themeId !== "mix") {
      return window.SLOGAN_THEMES[themeId].reels;
    }
    const merged = [[], [], [], [], []];
    Object.values(window.SLOGAN_THEMES).forEach((t) => {
      if (t.id !== "mix" && t.reels) {
        for (let i = 0; i < 5; i++) {
          merged[i].push(...t.reels[i]);
        }
      }
    });
    return merged;
  }

  function pickRandom(arr, exclude) {
    if (!arr || arr.length === 0) return "";
    if (arr.length === 1) return arr[0];
    let candidate = arr[Math.floor(Math.random() * arr.length)];
    if (candidate === exclude) {
      candidate = arr[(arr.indexOf(candidate) + 1) % arr.length];
    }
    return candidate;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.theme && window.SLOGAN_THEMES[parsed.theme]) state.theme = parsed.theme;
        if (Array.isArray(parsed.words) && parsed.words.length === 5) state.words = parsed.words;
        if (Array.isArray(parsed.locks) && parsed.locks.length === 5) state.locks = parsed.locks;
        if (typeof parsed.customWord5 === "string") state.customWord5 = parsed.customWord5;
        if (typeof parsed.soundEnabled === "boolean") state.soundEnabled = parsed.soundEnabled;
        if (Array.isArray(parsed.favorites)) state.favorites = parsed.favorites;
        if (typeof parsed.crownedSlogan === "string" || parsed.crownedSlogan === null) {
          state.crownedSlogan = parsed.crownedSlogan;
        }
      }
    } catch (_) {
      // Ignore storage errors
    }
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          theme: state.theme,
          words: state.words,
          locks: state.locks,
          customWord5: state.customWord5,
          soundEnabled: state.soundEnabled,
          favorites: state.favorites,
          crownedSlogan: state.crownedSlogan
        })
      );
    } catch (_) {}
  }

  function getFullSlogan() {
    return state.words.join(" ").replace(/\s+/g, " ").trim();
  }

  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.remove("hidden");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      els.toast.classList.add("hidden");
    }, 2200);
  }

  function renderReels() {
    for (let i = 0; i < 5; i++) {
      const strip = document.getElementById(`reel-strip-${i}`);
      const card = document.querySelector(`.reel-card[data-reel="${i}"]`);
      const lockBtn = document.querySelector(`.lock-btn[data-lock="${i}"]`);
      if (strip) {
        strip.innerHTML = `<span class="reel-word">${escapeHtml(state.words[i])}</span>`;
      }
      if (card) {
        card.classList.toggle("locked", state.locks[i]);
      }
      if (lockBtn) {
        lockBtn.textContent = state.locks[i] ? "🔒" : "🔓";
        lockBtn.classList.toggle("active", state.locks[i]);
      }
    }
    els.sloganPreview.textContent = `“${getFullSlogan()}”`;
  }

  function renderThemeUI() {
    const t = window.SLOGAN_THEMES[state.theme];
    els.activeThemeIcon.textContent = t.icon;
    els.activeThemeLabel.textContent = `Thème : ${t.name}`;

    els.themeGrid.innerHTML = Object.values(window.SLOGAN_THEMES)
      .map(
        (item) => `
        <button type="button" class="theme-card ${item.id === state.theme ? "active" : ""}" data-theme-id="${item.id}">
          <span class="theme-card-top">${item.icon} ${item.name}</span>
          <span class="theme-card-sub">${item.desc}</span>
        </button>
      `
      )
      .join("");

    els.themeGrid.querySelectorAll(".theme-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.theme = btn.dataset.themeId;
        saveState();
        renderThemeUI();
        showToast(`Thème « ${window.SLOGAN_THEMES[state.theme].name} » activé !`);
        // Spin unlocked reels immediately for instant gratification
        closeModal("settings-modal");
        spinMachine();
      });
    });
  }

  function renderCustomWordUI() {
    els.inputCustomWord.value = state.customWord5;
    els.modalInputWord5.value = state.customWord5;
    els.btnClearCustom.classList.toggle("hidden", !state.customWord5);

    const renderChips = (container, onPick) => {
      container.innerHTML = window.CUSTOM_WORD_PRESETS.map(
        (w) => `<button type="button" class="chip" data-chip="${escapeHtml(w)}">${escapeHtml(w)}</button>`
      ).join("");
      container.querySelectorAll(".chip").forEach((c) => {
        c.addEventListener("click", () => onPick(c.dataset.chip));
      });
    };

    renderChips(els.presetChips, (word) => applyCustomWord5(word));
    renderChips(els.modalPresetChips, (word) => {
      applyCustomWord5(word);
      closeModal("custom5-modal");
    });
  }

  function applyCustomWord5(rawWord) {
    const cleaned = rawWord.trim();
    if (!cleaned) {
      clearCustomWord5();
      return;
    }
    state.customWord5 = cleaned;
    state.words[4] = cleaned;
    state.locks[4] = true;
    saveState();
    renderReels();
    renderCustomWordUI();
    showToast(`5ème mot fixé sur « ${cleaned} » ✨`);
  }

  function clearCustomWord5() {
    state.customWord5 = "";
    state.locks[4] = false;
    saveState();
    renderReels();
    renderCustomWordUI();
    showToast("5ème mot remis en aléatoire 🎲");
  }

  function renderSoundUI() {
    els.toggleSound.checked = state.soundEnabled;
    els.soundIndicator.textContent = state.soundEnabled ? "🔊 Son" : "🔇 Muet";
    els.soundIndicator.classList.toggle("muted", !state.soundEnabled);
  }

  function renderCrownedAndFavorites() {
    if (state.crownedSlogan) {
      els.crownedBanner.classList.remove("hidden");
      els.crownedText.textContent = `“${state.crownedSlogan}”`;
    } else {
      els.crownedBanner.classList.add("hidden");
    }

    const count = state.favorites.length;
    els.favBadge.textContent = String(count);
    els.favBadge.classList.toggle("hidden", count === 0);

    if (count === 0) {
      els.favoritesList.innerHTML = `
        <div class="empty-state">
          Aucun slogan enregistré pour le moment.<br/>
          Lancez la machine et touchez <strong>« Choisir pour 2027 »</strong> 🌹
        </div>
      `;
      return;
    }

    els.favoritesList.innerHTML = state.favorites
      .map(
        (fav, idx) => `
        <div class="fav-item ${fav.text === state.crownedSlogan ? "is-crowned" : ""}">
          <div class="fav-meta">
            <span>${fav.text === state.crownedSlogan ? "👑 Slogan Élu 2027" : "🌹 Favori"}</span>
            <span>${escapeHtml(fav.themeName)}</span>
          </div>
          <div class="fav-slogan">“${escapeHtml(fav.text)}”</div>
          <div class="fav-actions">
            <button type="button" data-fav-crown="${idx}">👑 Élire</button>
            <button type="button" data-fav-copy="${idx}">📋 Copier</button>
            <button type="button" data-fav-del="${idx}">🗑️</button>
          </div>
        </div>
      `
      )
      .join("");

    els.favoritesList.querySelectorAll("[data-fav-crown]").forEach((b) => {
      b.addEventListener("click", () => {
        const idx = Number(b.dataset.favCrown);
        state.crownedSlogan = state.favorites[idx].text;
        saveState();
        renderCrownedAndFavorites();
        launchRoseConfetti();
        showToast("Slogan élu pour 2027 ! 👑");
      });
    });

    els.favoritesList.querySelectorAll("[data-fav-copy]").forEach((b) => {
      b.addEventListener("click", () => {
        const idx = Number(b.dataset.favCopy);
        copyText(state.favorites[idx].text);
      });
    });

    els.favoritesList.querySelectorAll("[data-fav-del]").forEach((b) => {
      b.addEventListener("click", () => {
        const idx = Number(b.dataset.favDel);
        const removed = state.favorites.splice(idx, 1)[0];
        if (removed && removed.text === state.crownedSlogan) {
          state.crownedSlogan = state.favorites[0]?.text || null;
        }
        saveState();
        renderCrownedAndFavorites();
      });
    });
  }

  function spinMachine() {
    if (state.isSpinning) return;
    const pool = getPoolForTheme(state.theme);

    // If all 5 reels are locked, gently inform user
    if (state.locks.every(Boolean)) {
      showToast("Tous les mots sont verrouillés 🔒");
      return;
    }

    state.isSpinning = true;
    els.btnSpin.disabled = true;

    const intervals = [];
    const stopDelays = [420, 680, 940, 1200, 1480];

    for (let i = 0; i < 5; i++) {
      if (state.locks[i]) continue;
      const card = document.querySelector(`.reel-card[data-reel="${i}"]`);
      const strip = document.getElementById(`reel-strip-${i}`);
      card.classList.add("spinning");

      intervals[i] = setInterval(() => {
        const tempWord = pickRandom(pool[i]);
        strip.innerHTML = `<span class="reel-word">${escapeHtml(tempWord)}</span>`;
        if (i === 0) playTone(220 + Math.random() * 80, 0.03, "square", 0.03);
      }, 85);
    }

    let maxDelay = 0;
    for (let i = 0; i < 5; i++) {
      if (state.locks[i]) continue;
      maxDelay = Math.max(maxDelay, stopDelays[i]);

      setTimeout(() => {
        clearInterval(intervals[i]);
        const finalWord = pickRandom(pool[i], state.words[i]);
        state.words[i] = finalWord;

        const card = document.querySelector(`.reel-card[data-reel="${i}"]`);
        const strip = document.getElementById(`reel-strip-${i}`);
        card.classList.remove("spinning");
        strip.innerHTML = `<span class="reel-word">${escapeHtml(finalWord)}</span>`;
        playReelStopSound(i);
        els.sloganPreview.textContent = `“${getFullSlogan()}”`;
      }, stopDelays[i]);
    }

    setTimeout(() => {
      state.isSpinning = false;
      els.btnSpin.disabled = false;
      saveState();
    }, maxDelay + 80);
  }

  function chooseCurrentSlogan() {
    const slogan = getFullSlogan();
    const themeName = window.SLOGAN_THEMES[state.theme].name;
    state.crownedSlogan = slogan;

    if (!state.favorites.some((f) => f.text === slogan)) {
      state.favorites.unshift({ text: slogan, themeName });
    }

    saveState();
    renderCrownedAndFavorites();
    playWinJingle();
    launchRoseConfetti();
    showToast("Slogan 2027 validé pour Dorothée ! 🌹");
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      showToast("Slogan copié ! 📋");
    } catch (_) {
      showToast("Copie impossible sur ce navigateur");
    }
  }

  async function shareText(text) {
    const sharePayload = {
      title: "Slogan 2027 de Dorothée 🌹",
      text: `Mon slogan pour 2027 : « ${text} » 🌹🎰`
    };
    if (navigator.share) {
      try {
        await navigator.share(sharePayload);
      } catch (_) {}
    } else {
      copyText(sharePayload.text);
    }
  }

  function openModal(id) {
    document.getElementById(id)?.classList.remove("hidden");
  }

  function closeModal(id) {
    document.getElementById(id)?.classList.add("hidden");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Rose & Gold Confetti animation
  function launchRoseConfetti() {
    const canvas = els.confettiCanvas;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#d91e48", "#ff3b6b", "#f5c76b", "#ff9eb5", "#ffffff"];
    const particles = Array.from({ length: 55 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 80,
      r: 5 + Math.random() * 6,
      vx: (Math.random() - 0.5) * 4,
      vy: 3 + Math.random() * 4.5,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.2,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    let frame = 0;
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vRot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r, p.r * 0.6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
      frame++;
      if (frame < 110) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(tick);
  }

  // Event Bindings
  function bindEvents() {
    els.btnSpin.addEventListener("click", spinMachine);
    els.btnChoose.addEventListener("click", chooseCurrentSlogan);

    els.btnCopyInline.addEventListener("click", () => copyText(getFullSlogan()));
    els.btnCopyCrowned.addEventListener("click", () => {
      if (state.crownedSlogan) copyText(state.crownedSlogan);
    });
    els.btnShareCrowned.addEventListener("click", () => {
      if (state.crownedSlogan) shareText(state.crownedSlogan);
    });

    // Lock toggles
    document.querySelectorAll(".lock-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.lock);
        state.locks[idx] = !state.locks[idx];
        saveState();
        renderReels();
        playTone(state.locks[idx] ? 587 : 440, 0.05, "sine", 0.07);
      });
    });

    // Custom 5th word triggers
    els.btnEditWord5.addEventListener("click", (e) => {
      e.stopPropagation();
      openModal("custom5-modal");
      setTimeout(() => els.modalInputWord5.focus(), 120);
    });

    els.reel5Tap.addEventListener("click", () => {
      openModal("custom5-modal");
      setTimeout(() => els.modalInputWord5.focus(), 120);
    });

    els.modalBtnSave5.addEventListener("click", () => {
      applyCustomWord5(els.modalInputWord5.value);
      closeModal("custom5-modal");
    });

    els.modalInputWord5.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        applyCustomWord5(els.modalInputWord5.value);
        closeModal("custom5-modal");
      }
    });

    els.modalBtnRandom5.addEventListener("click", () => {
      clearCustomWord5();
      closeModal("custom5-modal");
    });

    // Settings custom word
    els.btnApplyCustom.addEventListener("click", () => applyCustomWord5(els.inputCustomWord.value));
    els.inputCustomWord.addEventListener("keydown", (e) => {
      if (e.key === "Enter") applyCustomWord5(els.inputCustomWord.value);
    });
    els.btnClearCustom.addEventListener("click", clearCustomWord5);

    // Sound toggles
    const toggleSound = () => {
      state.soundEnabled = !state.soundEnabled;
      saveState();
      renderSoundUI();
    };
    els.soundIndicator.addEventListener("click", toggleSound);
    els.toggleSound.addEventListener("change", () => {
      state.soundEnabled = els.toggleSound.checked;
      saveState();
      renderSoundUI();
    });

    // Modals open/close
    els.btnSettings.addEventListener("click", () => openModal("settings-modal"));
    els.btnThemePill.addEventListener("click", () => openModal("settings-modal"));
    els.btnFavorites.addEventListener("click", () => openModal("favorites-modal"));

    document.querySelectorAll("[data-close]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.close));
    });

    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) backdrop.classList.add("hidden");
      });
    });
  }

  // Init
  loadState();
  renderReels();
  renderThemeUI();
  renderCustomWordUI();
  renderSoundUI();
  renderCrownedAndFavorites();
  bindEvents();
})();
