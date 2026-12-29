import { sfx } from './audio.js';
import {
  ParticleSystem,
  drawRoundedRect,
  drawOfficeBackground,
  drawShredder,
  drawAgnes,
  drawChantal,
} from './art.js';

const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
const uiOverlay = document.getElementById('ui-overlay');
const stepPill = document.getElementById('step-pill');
const zbeulFill = document.getElementById('zbeul-fill');
const zbeulVal = document.getElementById('zbeul-val');
const speakerTag = document.getElementById('speaker-tag');
const dialogueText = document.getElementById('dialogue-text');
const checklistPanel = document.getElementById('checklist-panel');
const btnChecklist = document.getElementById('btn-checklist');
const btnCloseChecklist = document.getElementById('btn-close-checklist');
const btnMute = document.getElementById('btn-mute');

const particles = new ParticleSystem();

const state = {
  scene: 'title', // title | step1 | step2 | step3 | step4 | choice | ending_good | ending_zbeul
  t: 0,
  zbeul: 0,
  completedSteps: new Set(),
  papersShredded: 0,
  overheat: 0,
  agnesX: 160,
  agnesTargetX: 160,
  agnesMood: 'normal',
  chantalX: 680,
  chantalPresent: true,
  step1Badged: false,
  step2Tasks: {
    chantalGone: false,
    outlookChecked: false,
    doorLocked: false,
  },
  step4Timer: 0,
  responsibleProgress: 0, // 0: unplug, 1: clean, 2: move outside
  zbeulChaosTimer: 8.0,
  zbeulFuelCount: 0,
  endingType: null, // 'responsible' | 'zbeul'
};

function setDialogue(speaker, text) {
  speakerTag.textContent = speaker;
  dialogueText.textContent = text;
}

function setZbeul(val) {
  state.zbeul = Math.max(0, Math.min(100, Math.round(val)));
  zbeulFill.style.width = `${state.zbeul}%`;
  zbeulVal.textContent = `${state.zbeul}%`;
}

function completeStep(num) {
  if (!state.completedSteps.has(num)) {
    state.completedSteps.add(num);
    sfx.stepComplete();
    const li = document.querySelector(`#checklist-items li[data-step="${num}"]`);
    if (li) {
      li.classList.add('done');
      li.textContent = li.textContent.replace('⬜', '✔️');
    }
  }
}

function resetChecklist() {
  state.completedSteps.clear();
  document.querySelectorAll('#checklist-items li').forEach((li) => {
    li.classList.remove('done');
    li.textContent = li.textContent.replace('✔️', '⬜');
  });
}

btnChecklist.addEventListener('click', () => {
  sfx.click();
  checklistPanel.classList.toggle('hidden');
});

btnCloseChecklist.addEventListener('click', () => {
  sfx.click();
  checklistPanel.classList.add('hidden');
});

btnMute.addEventListener('click', () => {
  const muted = sfx.toggleMute();
  btnMute.textContent = muted ? '🔇' : '🔊';
});

function clearOverlay() {
  uiOverlay.innerHTML = '';
}

function goToScene(name) {
  state.scene = name;
  clearOverlay();

  if (name === 'title') {
    stepPill.textContent = 'Accueil';
    setZbeul(0);
    resetChecklist();
    state.papersShredded = 0;
    state.overheat = 0;
    state.agnesX = 480;
    state.agnesTargetX = 480;
    state.agnesMood = 'smug';
    setDialogue('Narration', '29 décembre. Les bureaux sont vides... enfin presque.');
    renderTitleOverlay();
  } else if (name === 'step1') {
    stepPill.textContent = 'Étape 1 / 4';
    state.step1Badged = false;
    state.agnesX = 140;
    state.agnesTargetX = 140;
    state.agnesMood = 'normal';
    setZbeul(10);
    setDialogue(
      'Agnès',
      "Personne sur le parking, il fait -3°C... Cliquons sur la badgeuse à droite pour pointer !"
    );
  } else if (name === 'step2') {
    stepPill.textContent = 'Étape 2 / 4';
    state.chantalX = 650;
    state.chantalPresent = true;
    state.step2Tasks = { chantalGone: false, outlookChecked: false, doorLocked: false };
    state.agnesX = 280;
    state.agnesTargetX = 280;
    state.agnesMood = 'normal';
    setZbeul(25);
    setDialogue(
      'Chantal',
      "Bon courage Agnès ! Moi je pars en congés jusqu'en janvier ! Clique sur les zones brillantes pour sécuriser l'open-space."
    );
  } else if (name === 'step3') {
    stepPill.textContent = 'Étape 3 / 4';
    state.papersShredded = 0;
    state.overheat = 0;
    state.agnesX = 520;
    state.agnesTargetX = 520;
    state.agnesMood = 'smug';
    setZbeul(40);
    setDialogue(
      'Agnès',
      "J'ai imprimé 47 emails de bonne année 2019 par précaution. Maintenant, au broyeur !"
    );
    renderStep3Controls();
  } else if (name === 'step4') {
    stepPill.textContent = 'Étape 4 / 4';
    state.step4Timer = 0;
    state.agnesMood = 'panic';
    setZbeul(75);
    sfx.smokeHiss();
    setDialogue(
      'Agnès',
      "Ouh là... le broyeur fume vert et ça pue le plastique cramé !"
    );
  } else if (name === 'choice') {
    stepPill.textContent = 'Moment Critique !';
    renderChoiceOverlay();
  } else if (name === 'ending_good') {
    stepPill.textContent = 'Fin Responsable';
    state.responsibleProgress = 0;
    setDialogue(
      'Narrateur',
      "C'est là où j'ai merdé... Clique sur les 3 actions de sécurité pour tout nettoyer."
    );
    renderResponsibleControls();
  } else if (name === 'ending_zbeul') {
    stepPill.textContent = 'OPÉRATION ZBEUL !';
    state.zbeulChaosTimer = 7.5;
    state.zbeulFuelCount = 0;
    setDialogue(
      'Agnès',
      'VITE ! Ajoute du papier et des classeurs avant que les pompiers arrivent !'
    );
    renderZbeulControls();
  }
}

function renderTitleOverlay() {
  const card = document.createElement('div');
  card.className = 'comic-card';
  card.innerHTML = `
    <div class="comic-title">AGNÈS FOUT LE ZBEUL</div>
    <p class="comic-subtitle">Comment ne pas reprendre le boulot en janvier.</p>
    <div class="story-preview">
      <div>✔️ <strong>Étape 1 :</strong> Venir bosser entre Noël et le jour de l'an</div>
      <div>✔️ <strong>Étape 2 :</strong> Attendre que la collègue parte en congés</div>
      <div>✔️ <strong>Étape 3 :</strong> Broyer des papiers imprimés inutilement</div>
      <div>💨 <strong>Étape 4 :</strong> Voir de la fumée qui pue sortir du broyeur...</div>
    </div>
    <button id="btn-start" class="btn-primary">JOUER !</button>
  `;
  uiOverlay.appendChild(card);
  document.getElementById('btn-start').addEventListener('click', () => {
    sfx.click();
    goToScene('step1');
  });
}

function renderStep3Controls() {
  const bar = document.createElement('div');
  bar.className = 'shredder-controls';
  const docs = [
    "📧 Email 'Bien reçu' (14 p.)",
    "🚫 PDF 'Ne pas imprimer'",
    '🍰 Recette bûche Marmiton',
    '📊 Excel 2014 en A3',
  ];
  docs.forEach((label) => {
    const btn = document.createElement('button');
    btn.className = 'paper-btn';
    btn.textContent = label;
    btn.addEventListener('click', () => feedPaper(label));
    bar.appendChild(btn);
  });
  uiOverlay.appendChild(bar);
}

function feedPaper(label) {
  if (state.scene !== 'step3') return;
  sfx.shred();
  state.papersShredded += 1;
  state.overheat = Math.min(1, state.overheat + 0.125);
  setZbeul(40 + state.overheat * 35);
  particles.spawnPaperStrips(640, 290, 14);

  if (state.overheat >= 1) {
    completeStep(3);
    setDialogue('Narration', `BZZZT-CRAC ! "${label}" a achevé le moteur du broyeur !`);
    setTimeout(() => {
      if (state.scene === 'step3') goToScene('step4');
    }, 1000);
  } else {
    const quips = [
      `Agnès enfourne "${label}". Le broyeur grogne...`,
      `"On sait jamais, fallait l'imprimer !" (${state.papersShredded}/8)`,
      'Le moteur commence à chauffer sérieusement !',
      "Ça sent déjà un peu le chaud là-dedans...",
    ];
    setDialogue('Agnès', quips[state.papersShredded % quips.length]);
  }
}

function renderChoiceOverlay() {
  const card = document.createElement('div');
  card.className = 'comic-card';
  card.innerHTML = `
    <div class="comic-title" style="font-size: 2.2rem;">LE BROYEUR FUME !</div>
    <p class="comic-subtitle">Une fumée verte et puante envahit le bureau vide. Que fais-tu ?</p>
    <div class="choices-grid">
      <button class="choice-card" id="opt-responsible">
        <h4>🧯 La voie raisonnable ("J'ai merdé")</h4>
        <p>Débrancher le broyeur, enlever les résidus et le mettre dans un endroit dégagé loin de tout combustible.</p>
      </button>
      <button class="choice-card danger" id="opt-zbeul">
        <h4>🔥 La voie d'Agnès (FOUTRE LE ZBEUL)</h4>
        <p>Laisser branché, rajouter des classeurs en plastique et ne surtout pas reprendre le boulot en janvier !</p>
      </button>
    </div>
  `;
  uiOverlay.appendChild(card);

  document.getElementById('opt-responsible').addEventListener('click', () => {
    sfx.click();
    goToScene('ending_good');
  });
  document.getElementById('opt-zbeul').addEventListener('click', () => {
    sfx.alarm();
    goToScene('ending_zbeul');
  });
}

function renderResponsibleControls() {
  clearOverlay();
  const bar = document.createElement('div');
  bar.className = 'shredder-controls';
  const steps = [
    '1️⃣ Débrancher la prise',
    '2️⃣ Enlever les résidus fumants',
    '3️⃣ Poser dehors loin de tout combustible',
  ];
  const btn = document.createElement('button');
  btn.className = 'btn-primary';
  btn.textContent = steps[state.responsibleProgress];
  btn.addEventListener('click', () => {
    sfx.click();
    state.responsibleProgress += 1;
    setZbeul(Math.max(5, state.zbeul - 25));
    if (state.responsibleProgress >= 3) {
      showFinalEnding('responsible');
    } else {
      renderResponsibleControls();
    }
  });
  bar.appendChild(btn);
  uiOverlay.appendChild(bar);
}

function renderZbeulControls() {
  clearOverlay();
  const bar = document.createElement('div');
  bar.className = 'shredder-controls';
  const btn = document.createElement('button');
  btn.className = 'btn-primary';
  btn.textContent = '🔥 JETER UN CLASSEUR DANS LE BROYEUR !';
  btn.addEventListener('click', () => {
    sfx.shred();
    sfx.smokeHiss();
    state.zbeulFuelCount += 1;
    setZbeul(Math.min(100, state.zbeul + 6));
    particles.spawnFlame(640, 290, 8);
    particles.spawnSmoke(640, 260, 0.9, 5);
  });
  bar.appendChild(btn);
  uiOverlay.appendChild(bar);
}

function showFinalEnding(type) {
  state.scene = 'final';
  state.endingType = type;
  clearOverlay();

  const isZbeul = type === 'zbeul';
  if (isZbeul) {
    sfx.victoryZbeul();
    setZbeul(100);
    setDialogue('Narration', 'MISSION ACCOMPLIE : Pas de reprise du boulot en janvier !');
  } else {
    sfx.sadTrombone();
    setZbeul(0);
    setDialogue('Narration', "C'est là où j'ai merdé... Tu as été trop raisonnable.");
  }

  const card = document.createElement('div');
  card.className = 'comic-card';
  card.innerHTML = `
    <div class="comic-title" style="font-size: 2.35rem; color: ${isZbeul ? '#ffd13b' : '#9aa5c4'};">
      ${isZbeul ? '🔥 PAS DE BOULOT EN JANVIER !' : '😭 REPRISE LUNDI À 8H30...'}
    </div>
    <p class="comic-subtitle">
      ${
        isZbeul
          ? "Le bureau est fermé pour « incident électrique majeur ». Télétravail forcé et vacances prolongées jusqu'en février !"
          : "Tu as débranché le broyeur, enlevé les résidus et tu l'as mis loin de tout combustible. Résultat : tout va bien et tu bosses lundi."
      }
    </p>
    <div class="stats-row">
      <div class="stat-box">
        <div class="num">${state.zbeul}%</div>
        <div class="lbl">Score de Zbeul</div>
      </div>
      <div class="stat-box">
        <div class="num">${state.papersShredded}</div>
        <div class="lbl">Papiers inutiles broyés</div>
      </div>
      <div class="stat-box">
        <div class="num">${isZbeul ? '0 jour' : '22 jours'}</div>
        <div class="lbl">Boulot en janvier</div>
      </div>
    </div>
    <button id="btn-replay" class="btn-primary">REJOUER (AUTRE FIN)</button>
  `;
  uiOverlay.appendChild(card);
  document.getElementById('btn-replay').addEventListener('click', () => {
    sfx.click();
    goToScene('title');
  });
}

// Canvas Hotspot Click Handling for Step 1 & Step 2
canvas.addEventListener('click', (e) => {
  const rect = canvas.getBoundingClientRect();
  const x = ((e.clientX - rect.left) / rect.width) * canvas.width;
  const y = ((e.clientY - rect.top) / rect.height) * canvas.height;

  if (state.scene === 'step1') {
    state.agnesTargetX = Math.max(80, Math.min(820, x));
    // Badgeuse hotspot near x: 750, y: 270
    if (Math.hypot(x - 750, y - 270) < 75 && !state.step1Badged) {
      state.step1Badged = true;
      state.agnesTargetX = 710;
      sfx.badgeBeep();
      completeStep(1);
      setDialogue(
        'Badgeuse',
        'BIP ! 29 Décembre - 08h42. Présence : 2/45 employés. Étape 1 validée !'
      );
      setTimeout(() => {
        if (state.scene === 'step1') goToScene('step2');
      }, 1500);
    }
  } else if (state.scene === 'step2') {
    // 1. Chantal hotspot
    if (state.chantalPresent && Math.hypot(x - state.chantalX, y - 340) < 75) {
      sfx.click();
      state.chantalPresent = false;
      state.step2Tasks.chantalGone = true;
      setDialogue('Chantal', 'À l’année prochaine Agnès ! Bon courage toute seule !');
      checkStep2Complete();
    }
    // 2. Outlook monitor hotspot (x: 367, y: 286)
    else if (!state.step2Tasks.outlookChecked && Math.hypot(x - 367, y - 286) < 70) {
      sfx.badgeBeep();
      state.step2Tasks.outlookChecked = true;
      setDialogue('Outlook', 'Agenda vérifié : 0 collègue ne revient avant lundi prochain !');
      checkStep2Complete();
    }
    // 3. Door lock hotspot (x: 800, y: 290)
    else if (!state.step2Tasks.doorLocked && Math.hypot(x - 800, y - 290) < 75) {
      sfx.lockDoor();
      state.step2Tasks.doorLocked = true;
      setDialogue('Agnès', 'CLAC ! Porte verrouillée. Le champ est libre !');
      checkStep2Complete();
    }
  } else if (state.scene === 'step3') {
    if (Math.hypot(x - 640, y - 360) < 90) {
      feedPaper('Liasse oubliée');
    }
  }
});

function checkStep2Complete() {
  const { chantalGone, outlookChecked, doorLocked } = state.step2Tasks;
  const doneCount = [chantalGone, outlookChecked, doorLocked].filter(Boolean).length;
  setZbeul(25 + doneCount * 5);
  if (chantalGone && outlookChecked && doorLocked) {
    completeStep(2);
    setDialogue('Agnès', 'Parfait, personne ne reviendra avant lundi. À moi le broyeur !');
    setTimeout(() => {
      if (state.scene === 'step2') goToScene('step3');
    }, 1500);
  }
}

function drawHotspotIndicator(x, y, label, t) {
  const pulse = 1 + Math.sin(t * 6) * 0.12;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(pulse, pulse);

  ctx.strokeStyle = '#ffd13b';
  ctx.lineWidth = 3;
  ctx.setLineDash([6, 4]);
  ctx.beginPath();
  ctx.arc(0, 0, 34, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  drawRoundedRect(ctx, -64, -56, 128, 24, 6, '#ffd13b', '#0b0e17', 2);
  ctx.fillStyle = '#0b0e17';
  ctx.font = 'bold 12px Fredoka, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(label, 0, -40);
  ctx.restore();
}

function drawBadgeuse(ctx, x, y, badged) {
  drawRoundedRect(ctx, x - 24, y - 36, 48, 72, 8, '#3b4252');
  drawRoundedRect(ctx, x - 16, y - 26, 32, 22, 4, badged ? '#3ddc84' : '#ff6b2b');
  ctx.fillStyle = '#0b0e17';
  ctx.font = 'bold 10px Fredoka, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(badged ? 'OK!' : 'BIP', x, y - 11);
}

function drawDoor(ctx, x, y, locked) {
  drawRoundedRect(ctx, x - 45, y - 120, 90, 200, 6, '#7f5539');
  drawRoundedRect(ctx, x - 32, y - 102, 64, 70, 4, '#a8dadc');
  ctx.fillStyle = '#ffd13b';
  ctx.beginPath();
  ctx.arc(x + 28, y - 10, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  if (locked) {
    drawRoundedRect(ctx, x - 38, y - 20, 76, 24, 6, '#ff3b5c');
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 11px Fredoka, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('VERROUILLÉ', x, y - 4);
  }
}

function drawProgressGauge(x, y, label, ratio, color) {
  drawRoundedRect(ctx, x - 90, y, 180, 26, 8, '#141824');
  const w = Math.max(0, Math.min(1, ratio)) * 172;
  if (w > 0) {
    drawRoundedRect(ctx, x - 86, y + 4, w, 18, 5, color, 'transparent', 0);
  }
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 12px Fredoka, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(label, x, y - 8);
}

// Main Game Loop
let lastTime = performance.now();

function loop(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  state.t += dt;

  // Smooth Agnès movement
  if (Math.abs(state.agnesX - state.agnesTargetX) > 2) {
    state.agnesX += Math.sign(state.agnesTargetX - state.agnesX) * 240 * dt;
  }

  // Scene logic
  if (state.scene === 'title') {
    particles.spawnSmoke(640, 270, 0.4, 1);
  } else if (state.scene === 'step4') {
    state.step4Timer += dt;
    if (Math.random() < 0.45) {
      particles.spawnSmoke(640, 265, 0.85, 2);
    }
    if (state.step4Timer > 2.6) {
      completeStep(4);
      goToScene('choice');
    }
  } else if (state.scene === 'choice') {
    if (Math.random() < 0.4) particles.spawnSmoke(640, 265, 0.85, 2);
  } else if (state.scene === 'ending_zbeul') {
    state.zbeulChaosTimer -= dt;
    particles.spawnFlame(640, 285, 2);
    particles.spawnSmoke(640, 240, 0.9, 2);
    if (state.zbeulChaosTimer <= 0) {
      showFinalEnding('zbeul');
    }
  } else if (state.scene === 'final' && state.endingType === 'zbeul') {
    particles.spawnFlame(640, 285, 2);
    particles.spawnSmoke(640, 240, 0.9, 2);
  }

  particles.update(dt, canvas.height);

  // Render
  const smokeOverlay =
    state.scene === 'step4' || state.scene === 'choice'
      ? 0.32
      : state.scene === 'ending_zbeul' || (state.scene === 'final' && state.endingType === 'zbeul')
        ? 0.42
        : 0;

  const fireGlow =
    state.scene === 'ending_zbeul' || (state.scene === 'final' && state.endingType === 'zbeul')
      ? 0.85 + Math.sin(state.t * 12) * 0.15
      : state.scene === 'step3'
        ? state.overheat * 0.4
        : 0;

  drawOfficeBackground(ctx, canvas.width, canvas.height, state.t, {
    smokeOverlay,
    fireGlow,
    darkLights: state.scene === 'step1' && !state.step1Badged,
  });

  // Door & Badgeuse
  drawDoor(ctx, 800, 340, state.step2Tasks.doorLocked);
  drawBadgeuse(ctx, 750, 270, state.step1Badged);

  // Shredder
  const shredderState =
    state.scene === 'ending_zbeul' || (state.scene === 'final' && state.endingType === 'zbeul')
      ? 'burning'
      : state.scene === 'step4' || state.scene === 'choice'
        ? 'smoking'
        : state.scene === 'step3' && state.overheat > 0
          ? 'shredding'
          : 'idle';

  if (!(state.scene === 'final' && state.endingType === 'responsible')) {
    drawShredder(ctx, 640, 385, state.t, shredderState, state.overheat);
  }

  // Characters
  if (state.scene === 'step2' && state.chantalPresent) {
    drawChantal(ctx, state.chantalX, 360, state.t);
  }
  drawAgnes(ctx, state.agnesX, 360, state.t, state.agnesMood);

  // Hotspots & Gauges
  if (state.scene === 'step1' && !state.step1Badged) {
    drawHotspotIndicator(750, 270, 'Cliquer pour pointer', state.t);
  }
  if (state.scene === 'step2') {
    if (state.chantalPresent) {
      drawHotspotIndicator(state.chantalX, 275, 'Dire au revoir', state.t);
    }
    if (!state.step2Tasks.outlookChecked) {
      drawHotspotIndicator(367, 286, 'Vérifier Outlook', state.t);
    }
    if (!state.step2Tasks.doorLocked) {
      drawHotspotIndicator(800, 280, 'Verrouiller porte', state.t);
    }
  }
  if (state.scene === 'step3') {
    drawProgressGauge(
      640,
      215,
      `Surchauffe : ${Math.round(state.overheat * 100)}%`,
      state.overheat,
      state.overheat > 0.7 ? '#ff3b5c' : '#ff9f1c'
    );
  }
  if (state.scene === 'ending_zbeul') {
    drawProgressGauge(
      480,
      90,
      `Pompiers dans ${Math.max(0, state.zbeulChaosTimer).toFixed(1)}s`,
      state.zbeulChaosTimer / 7.5,
      '#ff3b5c'
    );
  }

  particles.draw(ctx);

  requestAnimationFrame(loop);
}

goToScene('title');
requestAnimationFrame(loop);
