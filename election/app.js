(function () {
  "use strict";

  const EXPECTED_HASH = "8870e6cbc014734d787e5fc27e777f1fc8009bd258357141a36e763269b124b9";
  const SESSION_KEY = "p2027_auth_unlocked";

  const state = {
    unlocked: false,
    currentIndex: 0,
    answers: new Array(QUESTIONS.length).fill(null),
    sharedMode: false,
    matchedCandidateId: null,
    inspectedCandidateId: null,
    userAxes: null
  };

  // DOM refs
  const lockScreen = document.getElementById("lock-screen");
  const lockForm = document.getElementById("lock-form");
  const passwordInput = document.getElementById("password-input");
  const togglePasswordBtn = document.getElementById("toggle-password");
  const lockError = document.getElementById("lock-error");
  const sharedNotice = document.getElementById("shared-notice");

  const appShell = document.getElementById("app-shell");
  const viewIntro = document.getElementById("view-intro");
  const viewQuiz = document.getElementById("view-quiz");
  const viewResults = document.getElementById("view-results");

  const btnStart = document.getElementById("btn-start");
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");
  const btnLogout = document.getElementById("btn-logout");
  const btnMethodology = document.getElementById("btn-methodology");
  const modalMethodology = document.getElementById("modal-methodology");
  const btnCloseModal = document.getElementById("btn-close-modal");
  const modalBackdrop = document.getElementById("modal-backdrop");

  const qThemeBadge = document.getElementById("q-theme-badge");
  const qCounter = document.getElementById("q-counter");
  const progressTrack = document.querySelector(".progress-track");
  const progressFill = document.getElementById("progress-fill");
  const qDots = document.getElementById("q-dots");
  const qTitle = document.getElementById("q-title");
  const qContext = document.getElementById("q-context");
  const optionsList = document.getElementById("options-list");

  const sharedBanner = document.getElementById("shared-banner");
  const btnTakeOwn = document.getElementById("btn-take-own");
  const resAvatar = document.getElementById("res-avatar");
  const resName = document.getElementById("res-name");
  const resParty = document.getElementById("res-party");
  const resSummary = document.getElementById("res-summary");
  const resPillars = document.getElementById("res-pillars");
  const resSource = document.getElementById("res-source");
  const legendCandName = document.getElementById("legend-cand-name");
  const radarContainer = document.getElementById("radar-container");

  const permalinkInput = document.getElementById("permalink-input");
  const btnCopyLink = document.getElementById("btn-copy-link");
  const copyFeedback = document.getElementById("copy-feedback");
  const candidatesGrid = document.getElementById("candidates-grid");
  const btnEditAnswers = document.getElementById("btn-edit-answers");
  const btnRestart = document.getElementById("btn-restart");
  const btnToggleAnswers = document.getElementById("btn-toggle-answers");
  const answersBreakdown = document.getElementById("answers-breakdown");

  // --- SHA-256 (Web Crypto + pure JS fallback for non-secure contexts) ---
  function sha256Fallback(ascii) {
    function rightRotate(value, amount) {
      return (value >>> amount) | (value << (32 - amount));
    }
    const maxWord = Math.pow(2, 32);
    let result = "";
    const words = [];
    const asciiBitLength = ascii.length * 8;
    let hash = (sha256Fallback.h = sha256Fallback.h || []);
    let k = (sha256Fallback.k = sha256Fallback.k || []);
    let primeCounter = k.length;
    const isComposite = {};
    for (let candidate = 2; primeCounter < 64; candidate++) {
      if (!isComposite[candidate]) {
        for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
        hash[primeCounter] = (Math.pow(candidate, 0.5) * maxWord) | 0;
        k[primeCounter++] = (Math.pow(candidate, 1 / 3) * maxWord) | 0;
      }
    }
    ascii += "\x80";
    while ((ascii.length % 64) - 56) ascii += "\x00";
    for (let i = 0; i < ascii.length; i++) {
      const j = ascii.charCodeAt(i);
      if (j >> 8) return "";
      words[i >> 2] |= j << (((3 - i) % 4) * 8);
    }
    words[words.length] = (asciiBitLength / maxWord) | 0;
    words[words.length] = asciiBitLength;

    for (let j = 0; j < words.length;) {
      const w = words.slice(j, (j += 16));
      const oldHash = hash;
      hash = hash.slice(0, 8);
      for (let i = 0; i < 64; i++) {
        const w15 = w[i - 15];
        const w2 = w[i - 2];
        const a = hash[0];
        const e = hash[4];
        const temp1 =
          hash[7] +
          (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
          ((e & hash[5]) ^ (~e & hash[6])) +
          k[i] +
          (w[i] =
            i < 16
              ? w[i]
              : (w[i - 16] +
                  (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                  w[i - 7] +
                  (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
                0);
        const temp2 =
          (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
          ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash = [(temp1 + temp2) | 0].concat(hash);
        hash[4] = (hash[4] + temp1) | 0;
      }
      for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
    }
    for (let i = 0; i < 8; i++) {
      for (let j = 3; j + 1; j--) {
        const b = (hash[i] >> (j * 8)) & 255;
        result += (b < 16 ? "0" : "") + b.toString(16);
      }
    }
    return result;
  }

  async function sha256Hex(str) {
    if (window.crypto && window.crypto.subtle) {
      const bytes = new TextEncoder().encode(str);
      const buf = await window.crypto.subtle.digest("SHA-256", bytes);
      return Array.from(new Uint8Array(buf))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
    }
    const utf8 = unescape(encodeURIComponent(str));
    return sha256Fallback(utf8);
  }

  // --- Permalink Encoding / Decoding ---
  function encodeAnswers(answers) {
    if (!answers || answers.length !== QUESTIONS.length || answers.some((a) => a === null || a < 0 || a > 4)) {
      return null;
    }
    let body = "";
    for (let i = 0; i < answers.length; i += 2) {
      const pairVal = answers[i] * 5 + answers[i + 1];
      body += pairVal.toString(36);
    }
    const checksum =
      answers.reduce((acc, val, idx) => acc + (idx + 1) * (val + 3), 0) % 1296;
    return "v1-" + body + checksum.toString(36).padStart(2, "0");
  }

  function decodeAnswers(token) {
    if (!token || typeof token !== "string" || !token.startsWith("v1-")) return null;
    const payload = token.slice(3);
    if (payload.length !== 12) return null;
    const body = payload.slice(0, 10);
    const checkStr = payload.slice(10, 12);
    const answers = [];
    for (let i = 0; i < body.length; i++) {
      const pairVal = parseInt(body[i], 36);
      if (Number.isNaN(pairVal) || pairVal < 0 || pairVal > 24) return null;
      answers.push(Math.floor(pairVal / 5), pairVal % 5);
    }
    const expectedCheck =
      answers.reduce((acc, val, idx) => acc + (idx + 1) * (val + 3), 0) % 1296;
    if (expectedCheck.toString(36).padStart(2, "0") !== checkStr) return null;
    return answers;
  }

  function getPermalinkFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("r");
    return decodeAnswers(token);
  }

  function buildPermalinkUrl(answers) {
    const token = encodeAnswers(answers);
    const url = new URL(window.location.href);
    if (token) {
      url.searchParams.set("r", token);
    } else {
      url.searchParams.delete("r");
    }
    return url.toString();
  }

  function updateBrowserUrl(answers) {
    const nextUrl = buildPermalinkUrl(answers);
    try {
      window.history.replaceState(null, "", nextUrl);
    } catch (_) {
      // Ignored if restricted
    }
    return nextUrl;
  }

  // --- Scoring Model ---
  function computeUserAxes(answers) {
    const sums = {};
    const counts = {};
    AXES.forEach((a) => {
      sums[a.id] = 0;
      counts[a.id] = 0;
    });

    QUESTIONS.forEach((q, idx) => {
      const ansIdx = answers[idx];
      if (ansIdx === null || ansIdx === undefined) return;
      const opt = q.options[ansIdx];
      if (!opt || !opt.weights) return;
      Object.entries(opt.weights).forEach(([axisId, val]) => {
        if (axisId in sums) {
          sums[axisId] += val;
          counts[axisId] += 1;
        }
      });
    });

    const result = {};
    AXES.forEach((a) => {
      const raw = counts[a.id] > 0 ? sums[a.id] / counts[a.id] : 0;
      result[a.id] = Math.max(-2, Math.min(2, raw));
    });
    return result;
  }

  function distanceBetween(userAxes, candAxes) {
    let sq = 0;
    AXES.forEach((a) => {
      const d = (userAxes[a.id] || 0) - (candAxes[a.id] || 0);
      sq += d * d;
    });
    return Math.sqrt(sq);
  }

  function rankByProximity(userAxes) {
    return CANDIDATES.map((cand) => ({
      candidate: cand,
      distance: distanceBetween(userAxes, cand.axes)
    })).sort((a, b) => a.distance - b.distance);
  }

  // --- Views ---
  function showView(viewEl) {
    [viewIntro, viewQuiz, viewResults].forEach((v) => v.classList.add("hidden"));
    viewEl.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // --- Quiz Rendering ---
  function renderDots() {
    qDots.innerHTML = "";
    QUESTIONS.forEach((q, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "q-dot";
      if (state.answers[idx] !== null) btn.classList.add("answered");
      if (idx === state.currentIndex) btn.classList.add("current");
      btn.textContent = String(idx + 1);
      btn.title = `Question ${idx + 1} — ${q.theme}`;
      btn.addEventListener("click", () => {
        state.currentIndex = idx;
        renderQuestion();
      });
      qDots.appendChild(btn);
    });
  }

  function renderQuestion() {
    const q = QUESTIONS[state.currentIndex];
    const total = QUESTIONS.length;
    qThemeBadge.textContent = q.theme;
    qCounter.textContent = `Question ${state.currentIndex + 1} / ${total}`;
    const pct = Math.round(((state.currentIndex + 1) / total) * 100);
    progressFill.style.width = `${pct}%`;
    progressTrack.setAttribute("aria-valuenow", String(state.currentIndex + 1));

    qTitle.textContent = q.title;
    qContext.textContent = q.context;

    optionsList.innerHTML = "";
    const selectedIdx = state.answers[state.currentIndex];
    q.options.forEach((opt, optIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn" + (selectedIdx === optIdx ? " selected" : "");
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", selectedIdx === optIdx ? "true" : "false");

      const num = document.createElement("span");
      num.className = "option-num";
      num.textContent = String(optIdx + 1);

      const txt = document.createElement("span");
      txt.className = "option-text";
      txt.textContent = opt.text;

      btn.appendChild(num);
      btn.appendChild(txt);

      btn.addEventListener("click", () => {
        state.answers[state.currentIndex] = optIdx;
        renderQuestion();
      });

      optionsList.appendChild(btn);
    });

    btnPrev.disabled = state.currentIndex === 0;
    const hasSelection = state.answers[state.currentIndex] !== null;
    btnNext.disabled = !hasSelection;
    if (state.currentIndex === total - 1) {
      btnNext.textContent = "Voir le résultat →";
    } else {
      btnNext.textContent = "Suivant →";
    }

    renderDots();
  }

  // --- SVG Radar Chart ---
  function renderRadarChart(userAxes, candidate) {
    const width = 410;
    const height = 360;
    const cx = width / 2;
    const cy = height / 2 + 6;
    const maxR = 104;
    const n = AXES.length;

    const toPoint = (idx, value) => {
      const angle = (Math.PI * 2 * idx) / n - Math.PI / 2;
      // Map [-2, +2] to [0.15, 1.0] radius for readable polygon
      const norm = (value + 2) / 4;
      const r = maxR * (0.15 + 0.85 * Math.max(0, Math.min(1, norm)));
      return {
        x: cx + r * Math.cos(angle),
        y: cy + r * Math.sin(angle)
      };
    };

    const ringPolygon = (levelNorm) => {
      const r = maxR * (0.15 + 0.85 * levelNorm);
      return AXES.map((_, idx) => {
        const angle = (Math.PI * 2 * idx) / n - Math.PI / 2;
        return `${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`;
      }).join(" ");
    };

    const userPts = AXES.map((a, idx) => toPoint(idx, userAxes[a.id] || 0));
    const candPts = AXES.map((a, idx) => toPoint(idx, candidate.axes[a.id] || 0));

    const userPoly = userPts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
    const candPoly = candPts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");

    let gridSvg = "";
    [0, 0.25, 0.5, 0.75, 1].forEach((lvl) => {
      const stroke = lvl === 0.5 ? "#b8c0ce" : "#e3dfd6";
      const dash = lvl === 0.5 ? "3 3" : "";
      gridSvg += `<polygon points="${ringPolygon(lvl)}" fill="none" stroke="${stroke}" stroke-width="1" ${dash ? `stroke-dasharray="${dash}"` : ""} />`;
    });

    let axesSvg = "";
    let labelsSvg = "";
    AXES.forEach((a, idx) => {
      const angle = (Math.PI * 2 * idx) / n - Math.PI / 2;
      const x2 = cx + maxR * Math.cos(angle);
      const y2 = cy + maxR * Math.sin(angle);
      axesSvg += `<line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#d8d2c7" stroke-width="1" />`;

      const lx = cx + (maxR + 28) * Math.cos(angle);
      const ly = cy + (maxR + 22) * Math.sin(angle);
      let anchor = "middle";
      if (Math.cos(angle) > 0.25) anchor = "start";
      else if (Math.cos(angle) < -0.25) anchor = "end";

      labelsSvg += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="${anchor}" dominant-baseline="middle" font-size="11" font-weight="600" fill="#14284b">${a.label}</text>`;
    });

    radarContainer.innerHTML = `
      <svg viewBox="0 0 ${width} ${height}" width="100%" style="max-width: 410px; height: auto;" role="img" aria-label="Graphique radar des ${n} axes politiques">
        ${gridSvg}
        ${axesSvg}
        <polygon points="${candPoly}" fill="rgba(198, 40, 40, 0.16)" stroke="#c62828" stroke-width="2" />
        <polygon points="${userPoly}" fill="rgba(29, 78, 216, 0.18)" stroke="#1d4ed8" stroke-width="2.2" />
        ${candPts.map((p) => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.5" fill="#c62828" />`).join("")}
        ${userPts.map((p) => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.8" fill="#1d4ed8" />`).join("")}
        ${labelsSvg}
      </svg>
    `;
  }

  // --- Results Rendering ---
  function renderInspectedCandidate(candidate) {
    state.inspectedCandidateId = candidate.id;
    resAvatar.textContent = candidate.initials;
    resAvatar.style.background = candidate.color;
    resName.textContent = candidate.name;
    resParty.textContent = candidate.party;
    resSummary.textContent = candidate.summary;

    const eyebrowEl = document.querySelector(".result-main .eyebrow");
    if (candidate.id === state.matchedCandidateId) {
      eyebrowEl.textContent = "Candidat le plus proche de vos réponses";
    } else {
      eyebrowEl.textContent = "Profil comparé avec vos réponses";
    }

    resPillars.innerHTML = "";
    candidate.pillars.forEach((p) => {
      const div = document.createElement("div");
      div.className = "pillar-item";
      div.innerHTML = `<strong>${p.title} :</strong> ${p.text}`;
      resPillars.appendChild(div);
    });

    resSource.textContent = candidate.source;
    legendCandName.textContent = candidate.name;
    renderRadarChart(state.userAxes, candidate);

    document.querySelectorAll(".cand-tile").forEach((tile) => {
      tile.classList.toggle("active", tile.dataset.id === candidate.id);
    });
  }

  function renderResults(isShared) {
    state.sharedMode = Boolean(isShared);
    sharedBanner.classList.toggle("hidden", !state.sharedMode);

    state.userAxes = computeUserAxes(state.answers);
    const ranked = rankByProximity(state.userAxes);
    const best = ranked[0].candidate;
    state.matchedCandidateId = best.id;

    const permalink = updateBrowserUrl(state.answers);
    permalinkInput.value = permalink;
    copyFeedback.textContent = "";

    // Build neutral comparison grid ordered by proximity without assigning arbitrary numerical scores
    candidatesGrid.innerHTML = "";
    ranked.forEach(({ candidate }) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cand-tile";
      btn.dataset.id = candidate.id;

      const isClosest = candidate.id === best.id;
      btn.innerHTML = `
        <div class="cand-tile-top">
          <span class="cand-tile-dot" style="background: ${candidate.color};"></span>
          <span class="cand-tile-name">${candidate.name}</span>
        </div>
        <div class="cand-tile-party">${candidate.party}</div>
        <div class="cand-tile-family">${candidate.family}</div>
        ${isClosest ? `<span class="cand-tile-badge">Profil le plus proche</span>` : ""}
      `;

      btn.addEventListener("click", () => {
        renderInspectedCandidate(candidate);
      });

      candidatesGrid.appendChild(btn);
    });

    renderInspectedCandidate(best);

    // Populate breakdown
    answersBreakdown.innerHTML = "";
    QUESTIONS.forEach((q, idx) => {
      const optIdx = state.answers[idx];
      const optText = optIdx !== null ? q.options[optIdx].text : "Non renseigné";
      const item = document.createElement("div");
      item.className = "breakdown-item";
      item.innerHTML = `
        <div class="breakdown-q">${idx + 1}. [${q.theme}] ${q.title}</div>
        <div class="breakdown-a">Option ${optIdx + 1} : ${optText}</div>
      `;
      answersBreakdown.appendChild(item);
    });
    answersBreakdown.classList.add("hidden");
    btnToggleAnswers.textContent = "Afficher le détail";

    showView(viewResults);
  }

  // --- Auth & Initialization ---
  function enterApp() {
    state.unlocked = true;
    lockScreen.classList.add("hidden");
    appShell.classList.remove("hidden");

    const sharedAnswers = getPermalinkFromUrl();
    if (sharedAnswers) {
      state.answers = sharedAnswers;
      renderResults(true);
    } else {
      showView(viewIntro);
    }
  }

  function resetToIntro() {
    state.answers = new Array(QUESTIONS.length).fill(null);
    state.currentIndex = 0;
    state.sharedMode = false;
    updateBrowserUrl(null);
    showView(viewIntro);
  }

  lockForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    lockError.textContent = "";
    const candidatePwd = passwordInput.value.trim();
    const digest = await sha256Hex(candidatePwd);
    if (digest === EXPECTED_HASH) {
      sessionStorage.setItem(SESSION_KEY, "1");
      passwordInput.value = "";
      enterApp();
    } else {
      lockError.textContent = "Mot de passe incorrect. Veuillez réessayer.";
      passwordInput.focus();
      passwordInput.select();
    }
  });

  togglePasswordBtn.addEventListener("click", () => {
    const isPwd = passwordInput.type === "password";
    passwordInput.type = isPwd ? "text" : "password";
  });

  btnLogout.addEventListener("click", () => {
    sessionStorage.removeItem(SESSION_KEY);
    state.unlocked = false;
    appShell.classList.add("hidden");
    lockScreen.classList.remove("hidden");
    lockError.textContent = "";
    passwordInput.value = "";
    passwordInput.focus();
  });

  btnStart.addEventListener("click", () => {
    state.currentIndex = 0;
    state.sharedMode = false;
    updateBrowserUrl(null);
    renderQuestion();
    showView(viewQuiz);
  });

  btnPrev.addEventListener("click", () => {
    if (state.currentIndex > 0) {
      state.currentIndex -= 1;
      renderQuestion();
    }
  });

  btnNext.addEventListener("click", () => {
    if (state.answers[state.currentIndex] === null) return;
    if (state.currentIndex < QUESTIONS.length - 1) {
      state.currentIndex += 1;
      renderQuestion();
    } else {
      if (state.answers.some((a) => a === null)) {
        const firstMissing = state.answers.findIndex((a) => a === null);
        state.currentIndex = firstMissing;
        renderQuestion();
      } else {
        renderResults(false);
      }
    }
  });

  btnCopyLink.addEventListener("click", async () => {
    const url = permalinkInput.value;
    try {
      await navigator.clipboard.writeText(url);
      copyFeedback.textContent = "Permalink copié dans le presse-papiers !";
    } catch (_) {
      permalinkInput.select();
      document.execCommand("copy");
      copyFeedback.textContent = "Permalink sélectionné et copié !";
    }
    setTimeout(() => {
      copyFeedback.textContent = "";
    }, 3500);
  });

  btnEditAnswers.addEventListener("click", () => {
    state.currentIndex = 0;
    state.sharedMode = false;
    renderQuestion();
    showView(viewQuiz);
  });

  btnRestart.addEventListener("click", resetToIntro);
  btnTakeOwn.addEventListener("click", () => {
    state.answers = new Array(QUESTIONS.length).fill(null);
    state.currentIndex = 0;
    state.sharedMode = false;
    updateBrowserUrl(null);
    renderQuestion();
    showView(viewQuiz);
  });

  btnToggleAnswers.addEventListener("click", () => {
    const isHidden = answersBreakdown.classList.toggle("hidden");
    btnToggleAnswers.textContent = isHidden ? "Afficher le détail" : "Masquer le détail";
  });

  // Methodology modal
  btnMethodology.addEventListener("click", () => modalMethodology.classList.remove("hidden"));
  btnCloseModal.addEventListener("click", () => modalMethodology.classList.add("hidden"));
  modalBackdrop.addEventListener("click", () => modalMethodology.classList.add("hidden"));

  // Keyboard shortcuts during quiz
  document.addEventListener("keydown", (e) => {
    if (!state.unlocked || viewQuiz.classList.contains("hidden")) return;
    if (e.key >= "1" && e.key <= "5") {
      const idx = Number(e.key) - 1;
      if (idx < QUESTIONS[state.currentIndex].options.length) {
        state.answers[state.currentIndex] = idx;
        renderQuestion();
      }
    } else if (e.key === "ArrowRight" || e.key === "Enter") {
      if (state.answers[state.currentIndex] !== null && document.activeElement.tagName !== "BUTTON") {
        btnNext.click();
      }
    } else if (e.key === "ArrowLeft") {
      if (state.currentIndex > 0) btnPrev.click();
    }
  });

  // Boot check
  if (getPermalinkFromUrl()) {
    sharedNotice.classList.remove("hidden");
  }
  if (sessionStorage.getItem(SESSION_KEY) === "1") {
    enterApp();
  } else {
    passwordInput.focus();
  }
})();
