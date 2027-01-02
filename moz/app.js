(() => {
  'use strict';

  const DATA = {
    hero: [
      {
        id: 'taxi',
        emoji: '🚕',
        label: 'Chauffeur de taxi marseillais',
        short: 'Le Taxi',
        titleWord: 'TAXI',
        caption: 'Conduit une 406 modifiée avec des boutons cachés sous le cendrier.',
        intro: 'Un chauffeur de taxi marseillais qui connaît tous les raccourcis du Prado et déteste les radars'
      },
      {
        id: 'flic',
        emoji: '🕶️',
        label: 'Flic ripou au cœur tendre',
        short: 'Le Flic Ripou',
        titleWord: 'COMMISSAIRE',
        caption: 'Suspendu par l’IGPN mais toujours rappelé quand ça chauffe.',
        intro: 'Un flic ripou suspendu trois fois mais qui garde une photo de sa fille dans son étui à flingue'
      },
      {
        id: 'agent',
        emoji: '🔫',
        label: 'Ancien agent secret amnésique',
        short: 'L’Ex-Agent',
        titleWord: 'PROTOCOLE',
        caption: 'Ne se souvient plus de son prénom mais maîtrise 14 arts martiaux.',
        intro: 'Un ancien agent secret amnésique qui parle 9 langues et tue des gens avec un stylo Bic'
      },
      {
        id: 'rebelle',
        emoji: '⚡',
        label: 'Jeune fille rebelle aux cheveux fluo',
        short: 'La Rebelle',
        titleWord: 'NIKITA',
        caption: 'Mange des nouilles instantanées et pirate la CIA entre deux cascades.',
        intro: 'Une jeune fille rebelle aux cheveux fluo dotée de 100% de ses capacités cérébrales'
      },
      {
        id: 'transporteur',
        emoji: '🧳',
        label: 'Transporteur en costard impeccable',
        short: 'Le Transporteur',
        titleWord: 'TRANSPORTEUR',
        caption: 'Trois règles strictes : jamais de nom, jamais de question, jamais ouvrir le coffre.',
        intro: 'Un transporteur maniaque en costume noir qui ne transpire jamais même en pleine baston'
      },
      {
        id: 'moine',
        emoji: '🥋',
        label: 'Moine Shaolin en banlieue',
        short: 'Le Moine',
        titleWord: 'BANLIEUE',
        caption: 'Médite sur un château d’eau avant de distribuer des coups de pied retournés.',
        intro: 'Un moine Shaolin exilé en Seine-Saint-Denis qui règle ses litiges à coups de bâton'
      },
      {
        id: 'sushi',
        emoji: '🍣',
        label: 'Livreur de sushis surdoué',
        short: 'Le Livreur',
        titleWord: 'WASABI',
        caption: 'Livre en scooter T-Max à 160 km/h sur les boulevards des Maréchaux.',
        intro: 'Un livreur de sushis surdoué qui esquive les balles en faisant des roues arrière'
      },
      {
        id: 'sniper',
        emoji: '🎯',
        label: 'Ex-tireur d’élite à la retraite',
        short: 'Le Sniper',
        titleWord: 'CALIBRE',
        caption: 'Voulait juste cultiver des tomates dans le Vercors. Erreur fatale.',
        intro: 'Un ex-tireur d’élite à la retraite qui avait juré de ne plus jamais toucher une arme'
      }
    ],
    villain: [
      {
        id: 'russe',
        emoji: '🐻',
        label: 'La Mafia russe en survêtement',
        short: 'Mafia Russe',
        titleWord: 'MOSCOU',
        caption: 'Boit de la vodka à 9h du matin dans un entrepôt humide.',
        desc: 'la mafia russe en survêtement Adidas menée par un colosse nommé Boris qui ne sourit jamais'
      },
      {
        id: 'yakuza',
        emoji: '🐉',
        label: 'Les Yakuzas tatoués',
        short: 'Les Yakuzas',
        titleWord: 'YAKUZA',
        caption: 'Arrivent toujours à 12 dans des berlines noires identiques.',
        desc: 'une armée de yakuzas tatoués armés de katanas et de valises en aluminium'
      },
      {
        id: 'ninjas',
        emoji: '🥷',
        label: 'Des Ninjas sur les toits',
        short: 'Les Ninjas',
        titleWord: 'SHURIKEN',
        caption: 'Apparaissent sans prévenir en plein Paris au XXIe siècle.',
        desc: 'une horde de ninjas inexplicablement présents en plein Paris au XXIe siècle'
      },
      {
        id: 'cartel',
        emoji: '💼',
        label: 'Un Cartel colombien très nerveux',
        short: 'Le Cartel',
        titleWord: 'MEDELLÍN',
        caption: 'Communique uniquement par menaces téléphoniques en espagnol.',
        desc: 'un cartel colombien très nerveux équipé de lance-roquettes et de chemises à fleurs'
      },
      {
        id: 'albanais',
        emoji: '🕶️',
        label: 'Des Mercenaires albanais sans pitié',
        short: 'Les Mercenaires',
        titleWord: 'TAKEN',
        caption: 'Ne disent jamais plus de quatre mots avant de tirer.',
        desc: 'un gang de mercenaires albanais sans pitié qui parlent tous dans des talkies-walkies'
      },
      {
        id: 'milliardaire',
        emoji: '🏦',
        label: 'Un Milliardaire corrompu de la Défense',
        short: 'Le Patron',
        titleWord: 'SYNDICAT',
        caption: 'Regarde la ville depuis sa tour en verre en buvant du cognac.',
        desc: 'un milliardaire corrompu de la Défense qui a racheté la moitié de la préfecture'
      },
      {
        id: 'triades',
        emoji: '🏮',
        label: 'Des Triades chinoises en berline',
        short: 'Les Triades',
        titleWord: 'DRAGON',
        caption: 'Font des cascades synchronisées dès qu’une portière s’ouvre.',
        desc: 'les triades chinoises débarquées en convoi de berlines noires vitres teintées'
      },
      {
        id: 'hackers',
        emoji: '💻',
        label: 'Une Secte de hackers nord-coréens',
        short: 'Les Hackers',
        titleWord: 'CYBER',
        caption: 'Tapez vite sur un clavier vert fluo = piratage du satellite.',
        desc: 'une secte de hackers nord-coréens capables de contrôler tous les feux rouges de Paris'
      }
    ],
    trigger: [
      {
        id: 'enlevement',
        emoji: '🚨',
        label: 'Un enlèvement de fille de ministre',
        short: 'L’Enlèvement',
        tagline: 'IL AVAIT 24 HEURES. IL N’A PAS PRIS LE PÉAGE.',
        caption: 'Classique indémodable : le téléphone sonne, c’est déjà trop tard.',
        action: 'doit retrouver la fille du ministre enlevée en plein déjeuner au Fouquet’s'
      },
      {
        id: 'mallette',
        emoji: '💼',
        label: 'Une mallette mystérieuse à livrer',
        short: 'La Mallette',
        tagline: 'NE L’OUVREZ JAMAIS. SURTOUT AU FEU ROUGE.',
        caption: 'Personne ne sait ce qu’il y a dedans, même pas le scénariste.',
        action: 'doit livrer une mallette métallique cadenassée qui bippe de plus en plus vite'
      },
      {
        id: 'vengeance',
        emoji: '🔥',
        label: 'Une vengeance personnelle implacable',
        short: 'La Vengeance',
        tagline: 'ILS ONT RAYÉ SON PARE-CHOCS. GROSSE ERREUR.',
        caption: 'On a touché à son chien, à son frère ou à sa voiture.',
        action: 'jure une vengeance implacable après qu’on a fait exploser son garage'
      },
      {
        id: 'usb',
        emoji: '💾',
        label: 'Une clé USB avec les codes nucléaires',
        short: 'La Clé USB',
        tagline: 'TOUT LE DESTIN DU MONDE TIENT SUR 8 GIGAOCTETS.',
        caption: 'Tenue entre deux doigts pendant une baston dans un ascenseur.',
        action: 'récupère par erreur une clé USB contenant tous les codes secrets de l’OTAN'
      },
      {
        id: 'braquage',
        emoji: '💰',
        label: 'Un braquage qui dérape à Châtelet',
        short: 'Le Braquage',
        tagline: 'UN COUP SIMPLE. ZÉRO SURVIVANT. QUINZE EXPLOSIONS.',
        caption: 'Tout devait durer 3 minutes. Ça dure 1h30 de fusillade.',
        action: 'se retrouve coincé au milieu d’un braquage qui tourne mal en plein Châtelet'
      },
      {
        id: 'temoin',
        emoji: '👀',
        label: 'Un témoin gênant à escorter à Roissy',
        short: 'Le Témoin',
        tagline: 'UN VOL À PRENDRE. QUARANTE TUEURS SUR LA BANDE D’ARRÊT D’URGENCE.',
        caption: 'Le témoin parle trop, crie beaucoup et fait ralentir le héros.',
        action: 'doit escorter un témoin gênant particulièrement bavard jusqu’au terminal 2E'
      },
      {
        id: 'dette',
        emoji: '🎲',
        label: 'Une dette de jeu envers le parrain',
        short: 'La Dette',
        tagline: 'LE CASINO NE PERD JAMAIS. SAUF SUR L’AUTOROUTE.',
        caption: 'Fallait pas miser l’Audi au poker clandestin.',
        action: 'n’a plus que jusqu’à minuit pour rembourser une dette de jeu colossale'
      },
      {
        id: 'pari',
        emoji: '🏆',
        label: 'Un pari stupide avec le commissaire',
        short: 'Le Pari',
        tagline: 'PERSONNE N’Y CROYAIT. SURTOUT PAS LA PRÉFECTURE.',
        caption: '« Si tu boucles l’affaire avant 18h, je te paye le couscous. »',
        action: 'accepte un pari absurde avec le commissaire pour boucler l’affaire en une nuit'
      }
    ],
    setting: [
      {
        id: 'paris',
        emoji: '🗼',
        label: 'Paris la nuit sous la pluie',
        short: 'Paris by Night',
        placeWord: 'DE PARIS',
        caption: 'Asphalte mouillé obligatoire pour refléter les gyrophares.',
        climax: 'dans les rues détrempées de Paris, entre la Concorde et un parking souterrain'
      },
      {
        id: 'marseille',
        emoji: '🌊',
        label: 'Marseille-Vintimille à 280 km/h',
        short: 'L’Autoroute du Sud',
        placeWord: 'DE MARSEILLE',
        caption: 'Les gendarmes en Subaru n’ont aucune chance.',
        climax: 'sur l’autoroute entre Marseille et la frontière italienne à 280 km/h'
      },
      {
        id: 'courneuve',
        emoji: '🏢',
        label: 'Les toits de la Courneuve',
        short: 'Les Toits du 93',
        placeWord: 'DU 93',
        caption: 'Terrain de jeu homologué pour les sauts entre deux immeubles.',
        climax: 'sur les toits des barres d’immeubles de la Courneuve au coucher du soleil'
      },
      {
        id: 'entrepot',
        emoji: '🏭',
        label: 'Un entrepôt désaffecté à Saint-Denis',
        short: 'L’Entrepôt',
        placeWord: 'DE SAINT-DENIS',
        caption: 'Rempli de bidons explosifs et de caisses en bois vides.',
        climax: 'dans un immense entrepôt désaffecté de Saint-Denis rempli de bidons inflammables'
      },
      {
        id: 'a6',
        emoji: '🛣️',
        label: 'L’autoroute A6 à contresens',
        short: 'L’A6 à Contresens',
        placeWord: 'SUR L’A6',
        caption: 'Slalom entre les poids lourds avec klaxon continu.',
        climax: 'à contresens sur l’autoroute A6 pendant l’heure de pointe'
      },
      {
        id: 'pigalle',
        emoji: '🌃',
        label: 'Les néons de Pigalle',
        short: 'Pigalle',
        placeWord: 'DE PIGALLE',
        caption: 'Ambiance cuir, néons roses et baston dans l’arrière-salle.',
        climax: 'au milieu des néons rouges de Pigalle et des sous-sols d’un club louche'
      },
      {
        id: 'vendome',
        emoji: '💎',
        label: 'Un palace de la Place Vendôme',
        short: 'Place Vendôme',
        placeWord: 'VENDÔME',
        caption: 'Lustres en cristal explosés au ralenti.',
        climax: 'dans les couloirs dorés d’un palace de la Place Vendôme'
      },
      {
        id: 'roissy',
        emoji: '✈️',
        label: 'Le terminal 2E de Roissy',
        short: 'Roissy CDG',
        placeWord: 'DE ROISSY',
        caption: 'Sprint sur les tapis roulants avec un jet privé qui attend.',
        climax: 'sur le tarmac du terminal 2E de Roissy devant un jet privé prêt à décoller'
      }
    ]
  };

  const MOZINOR_QUOTES = [
    '« Eh oh, doucement sur les jantes alu, c’est une Audi de fonction ! »',
    '« Mais qu’est-ce qu’il fait le ninja sur la gouttière ? Il cherche la fibre ? »',
    '« Attends, t’as rechargé combien de fois depuis tout à l’heure ? Zéro ? Normal, c’est du EuropaCorp. »',
    '« Pas de panique monsieur le ministre, on a cassé que 14 Peugeot 406. »',
    '« Tu vois la nappe de synthé là ? C’est Éric Serra qui vient d’appuyer sur la touche "Suspense". »',
    '« Allez hop, petit saut Yamakasi par-dessus le périphérique, tranquille. »',
    '« Le scénariste est parti déjeuner, on improvise une fusillade de 12 minutes dans le hangar ! »',
    '« T’inquiète, en costume noir on voit pas les taches d’huile de moteur. »',
    '« — C’est quoi le plan ? — On fonce dans le tas en Audi A8 et on voit après. »'
  ];

  const STORAGE_KEY = 'methode_besson_history_v1';
  const ITEM_HEIGHT = 112;

  const state = {
    selected: {
      hero: DATA.hero[0],
      villain: DATA.villain[0],
      trigger: DATA.trigger[0],
      setting: DATA.setting[0]
    },
    locks: {
      hero: false,
      villain: false,
      trigger: false,
      setting: false
    },
    includePeugeot: true,
    soundEnabled: true,
    isSpinning: false,
    history: []
  };

  // DOM Elements
  const el = {
    slotView: document.getElementById('slotView'),
    matrixView: document.getElementById('matrixView'),
    tabSlot: document.getElementById('tabSlot'),
    tabMatrix: document.getElementById('tabMatrix'),
    spinBtn: document.getElementById('spinBtn'),
    unlockAllBtn: document.getElementById('unlockAllBtn'),
    soundToggle: document.getElementById('soundToggle'),
    soundIcon: document.getElementById('soundIcon'),
    serraBtn: document.getElementById('serraBtn'),
    toggle406: document.getElementById('toggle406'),
    bessonTable: document.getElementById('bessonTable'),
    matrixTriggerSelect: document.getElementById('matrixTriggerSelect'),
    matrixSettingSelect: document.getElementById('matrixSettingSelect'),
    matrixRandomBtn: document.getElementById('matrixRandomBtn'),
    posterIcons: document.getElementById('posterIcons'),
    posterTagline: document.getElementById('posterTagline'),
    posterTitle: document.getElementById('posterTitle'),
    ratingPress: document.getElementById('ratingPress'),
    ratingPublic: document.getElementById('ratingPublic'),
    scriptMovieTitle: document.getElementById('scriptMovieTitle'),
    comboSummary: document.getElementById('comboSummary'),
    actsList: document.getElementById('actsList'),
    mozinorQuote: document.getElementById('mozinorQuote'),
    budgetEst: document.getElementById('budgetEst'),
    carsDestroyed: document.getElementById('carsDestroyed'),
    credibilityScore: document.getElementById('credibilityScore'),
    copyBtn: document.getElementById('copyBtn'),
    historyList: document.getElementById('historyList'),
    clearHistoryBtn: document.getElementById('clearHistoryBtn'),
    toast: document.getElementById('toast')
  };

  // Web Audio Synth (Éric Serra & Slot SFX)
  let audioCtx = null;
  function getAudioCtx() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  function playClick(freq = 520, duration = 0.035) {
    if (!state.soundEnabled) return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(120, ctx.currentTime + duration);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  }

  function playReelStop(stepIndex) {
    if (!state.soundEnabled) return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    const notes = [220, 277.18, 329.63, 440];
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(notes[stepIndex % notes.length], ctx.currentTime);
    gain.gain.setValueAtTime(0.11, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.16);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.16);
  }

  function playEricSerraJingle() {
    if (!state.soundEnabled) return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    // 90s dramatic synth pad chord
    const padFreqs = [130.81, 196.0, 233.08, 311.13]; // Cm7
    padFreqs.forEach((f) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(f, now);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(400, now);
      filter.frequency.linearRampToValueAtTime(1600, now + 0.45);
      filter.frequency.linearRampToValueAtTime(500, now + 1.5);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.045, now + 0.15);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.6);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.65);
    });

    // Dramatic slap-style synth bass notes
    const bassNotes = [65.41, 65.41, 77.78, 98.0];
    bassNotes.forEach((f, i) => {
      const t = now + i * 0.22;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(f, t);
      gain.gain.setValueAtTime(0.09, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.19);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.2);
    });
  }

  // Toast helper
  let toastTimer = null;
  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.classList.remove('show');
    }, 2600);
  }

  // Initialize reels DOM
  function initReels() {
    Object.keys(DATA).forEach((category) => {
      const strip = document.getElementById(`reel-${category}`);
      const items = DATA[category];
      // Duplicate items 3x for smooth spin illusion
      const repeated = [...items, ...items, ...items];
      strip.innerHTML = repeated
        .map(
          (item) => `
          <div class="reel-item" data-id="${item.id}">
            <span class="reel-item-emoji">${item.emoji}</span>
            <span class="reel-item-label">${item.label}</span>
          </div>
        `
        )
        .join('');
      positionReel(category, state.selected[category], false);
    });
  }

  function positionReel(category, item, animate = true, extraLoops = 1) {
    const strip = document.getElementById(`reel-${category}`);
    const items = DATA[category];
    const idx = items.findIndex((x) => x.id === item.id);
    const targetIndex = items.length * extraLoops + idx;
    const offset = -targetIndex * ITEM_HEIGHT;

    if (!animate) {
      strip.style.transition = 'none';
      strip.style.transform = `translateY(${offset}px)`;
      document.getElementById(`caption-${category}`).textContent = item.caption;
      return;
    }

    // Start from top copy to spin downwards smoothly
    const startIdx = idx;
    strip.style.transition = 'none';
    strip.style.transform = `translateY(${-startIdx * ITEM_HEIGHT}px)`;
    // Force reflow
    void strip.offsetHeight;
    strip.style.transition = 'transform 1.15s cubic-bezier(0.14, 0.88, 0.24, 1.03)';
    strip.style.transform = `translateY(${offset}px)`;
  }

  function randomOf(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  // Title & Output generation
  function buildMovieTitle(hero, villain, setting) {
    const patterns = [
      `${hero.titleWord} ${villain.titleWord}`,
      `${hero.titleWord} : MISSION ${setting.placeWord.replace(/^(DE |DU |SUR )/, '')}`,
      `OPÉRATION ${villain.titleWord} ${setting.placeWord}`,
      `${hero.titleWord} 4 : L’AUDI ${setting.placeWord}`
    ];
    return randomOf(patterns);
  }

  function hashCombo(hero, villain, trigger, setting) {
    const s = `${hero.id}-${villain.id}-${trigger.id}-${setting.id}`;
    let h = 0;
    for (let i = 0; i < s.length; i++) {
      h = (h * 31 + s.charCodeAt(i)) >>> 0;
    }
    return h;
  }

  function renderOutput(saveToHistory = true) {
    const { hero, villain, trigger, setting } = state.selected;
    const seed = hashCombo(hero, villain, trigger, setting);
    const title = buildMovieTitle(hero, villain, setting);

    el.posterIcons.textContent = `${hero.emoji} 🚗 ${villain.emoji}`;
    el.posterTagline.textContent = `« ${trigger.tagline} »`;
    el.posterTitle.textContent = title;
    el.scriptMovieTitle.textContent = title;

    const pressScore = (1.1 + (seed % 11) / 10).toFixed(1);
    const publicScore = (3.8 + (seed % 11) / 10).toFixed(1);
    el.ratingPress.textContent = `${pressScore}/5`;
    el.ratingPublic.textContent = `${publicScore}/5`;

    el.comboSummary.innerHTML = `
      <span class="combo-tag">${hero.emoji} ${hero.short}</span>
      <span class="combo-tag">vs ${villain.emoji} ${villain.short}</span>
      <span class="combo-tag">${trigger.emoji} ${trigger.short}</span>
      <span class="combo-tag">${setting.emoji} ${setting.short}</span>
    `;

    const peugeotText = state.includePeugeot
      ? 'et pulvérisant au passage 16 Peugeot 406 de la police nationale'
      : 'en évitant miraculeusement les plots de chantier';

    el.actsList.innerHTML = `
      <div class="act-item">
        <div class="act-title">ACTE I (00:00 – 00:15) • L’EXPOSITION EXPRESS</div>
        <p class="act-text">
          ${hero.intro} ${trigger.action}. Face à lui se dresse ${villain.desc}. Aucune subtilité, le ton est donné dès le générique.
        </p>
      </div>
      <div class="act-item">
        <div class="act-title">ACTE II (00:15 – 01:10) • LE CŒUR EUROPACORP</div>
        <p class="act-text">
          Sur une nappe de synthé dramatique signée <strong>Éric Serra</strong>, notre héros s’engage dans une <strong>course-poursuite en Audi noire</strong> ${peugeotText}. Coincé dans une impasse, il abandonne le volant pour enchaîner 10 minutes de <strong>cascades de Yamakasi sur les toits</strong>.
        </p>
      </div>
      <div class="act-item">
        <div class="act-title">ACTE III (01:10 – 01:30) • LE CLIMAX PYROTECHNIQUE</div>
        <p class="act-text">
          Affrontement final ${setting.climax}. Le héros vide 400 balles sans jamais recharger, neutralise le chef des méchants d’un coup de pied retourné au ralenti, puis repart au volant de son Audi sans une rayure sur le costard.
        </p>
      </div>
    `;

    el.mozinorQuote.textContent = MOZINOR_QUOTES[seed % MOZINOR_QUOTES.length];

    const budget = 25 + (seed % 55);
    const cars = state.includePeugeot ? 12 + (seed % 24) : 3 + (seed % 6);
    const cred = 2 + (seed % 9);
    el.budgetEst.textContent = `${budget} M€`;
    el.carsDestroyed.textContent = `${cars}`;
    el.credibilityScore.textContent = `${cred}%`;

    // Sync matrix highlight
    syncMatrixSelection();

    if (saveToHistory) {
      addToHistory({
        title,
        heroId: hero.id,
        villainId: villain.id,
        triggerId: trigger.id,
        settingId: setting.id,
        icons: `${hero.emoji} ${villain.emoji}`
      });
    }
  }

  // Spin Action
  function spinReels() {
    if (state.isSpinning) return;
    const unlockedCategories = Object.keys(DATA).filter((c) => !state.locks[c]);
    if (unlockedCategories.length === 0) {
      showToast('Toutes les bobines sont verrouillées ! Déverrouillez-en au moins une.');
      return;
    }

    state.isSpinning = true;
    el.spinBtn.disabled = true;
    document.getElementById('slotView').classList.add('spinning');

    // Pick new random values for unlocked reels
    unlockedCategories.forEach((cat) => {
      const pool = DATA[cat];
      let next = randomOf(pool);
      if (pool.length > 1 && next.id === state.selected[cat].id) {
        next = pool[(pool.indexOf(next) + 1 + Math.floor(Math.random() * (pool.length - 1))) % pool.length];
      }
      state.selected[cat] = next;
    });

    // Tick sound loop
    let tickCount = 0;
    const tickInterval = setInterval(() => {
      playClick(420 + (tickCount % 4) * 55, 0.03);
      tickCount++;
    }, 95);

    // Staggered reel stops
    const categories = Object.keys(DATA);
    categories.forEach((cat, i) => {
      const delay = i * 180;
      setTimeout(() => {
        if (!state.locks[cat]) {
          positionReel(cat, state.selected[cat], true, 2);
        }
        setTimeout(() => {
          document.getElementById(`caption-${cat}`).textContent = state.selected[cat].caption;
          playReelStop(i);
        }, 980);
      }, delay);
    });

    const totalDuration = (categories.length - 1) * 180 + 1150;
    setTimeout(() => {
      clearInterval(tickInterval);
      state.isSpinning = false;
      el.spinBtn.disabled = false;
      document.getElementById('slotView').classList.remove('spinning');
      renderOutput(true);
      playEricSerraJingle();
    }, totalDuration);
  }

  // Matrix View
  function initMatrix() {
    el.matrixTriggerSelect.innerHTML = DATA.trigger
      .map((t) => `<option value="${t.id}">${t.emoji} ${t.label}</option>`)
      .join('');
    el.matrixSettingSelect.innerHTML = DATA.setting
      .map((s) => `<option value="${s.id}">${s.emoji} ${s.label}</option>`)
      .join('');

    el.matrixTriggerSelect.value = state.selected.trigger.id;
    el.matrixSettingSelect.value = state.selected.setting.id;

    el.matrixTriggerSelect.addEventListener('change', (e) => {
      state.selected.trigger = DATA.trigger.find((t) => t.id === e.target.value);
      positionReel('trigger', state.selected.trigger, false);
      renderOutput(true);
    });

    el.matrixSettingSelect.addEventListener('change', (e) => {
      state.selected.setting = DATA.setting.find((s) => s.id === e.target.value);
      positionReel('setting', state.selected.setting, false);
      renderOutput(true);
    });

    const thead = `
      <thead>
        <tr>
          <th>Héros \\ Antagoniste</th>
          ${DATA.villain.map((v) => `<th>${v.emoji}<br>${v.short}</th>`).join('')}
        </tr>
      </thead>
    `;

    const tbody = `
      <tbody>
        ${DATA.hero
          .map(
            (h) => `
          <tr>
            <th>${h.emoji} ${h.short}</th>
            ${DATA.villain
              .map(
                (v) => `
              <td>
                <button
                  type="button"
                  class="matrix-cell-btn"
                  data-hero="${h.id}"
                  data-villain="${v.id}"
                  title="${h.label} vs ${v.label}"
                >
                  ${h.titleWord}<br>× ${v.titleWord}
                </button>
              </td>
            `
              )
              .join('')}
          </tr>
        `
          )
          .join('')}
      </tbody>
    `;

    el.bessonTable.innerHTML = thead + tbody;
    el.bessonTable.addEventListener('click', (e) => {
      const btn = e.target.closest('.matrix-cell-btn');
      if (!btn) return;
      state.selected.hero = DATA.hero.find((h) => h.id === btn.dataset.hero);
      state.selected.villain = DATA.villain.find((v) => v.id === btn.dataset.villain);
      positionReel('hero', state.selected.hero, false);
      positionReel('villain', state.selected.villain, false);
      playClick(660, 0.05);
      renderOutput(true);
    });
  }

  function syncMatrixSelection() {
    el.matrixTriggerSelect.value = state.selected.trigger.id;
    el.matrixSettingSelect.value = state.selected.setting.id;
    const cells = el.bessonTable.querySelectorAll('.matrix-cell-btn');
    cells.forEach((c) => {
      const match =
        c.dataset.hero === state.selected.hero.id &&
        c.dataset.villain === state.selected.villain.id;
      c.classList.toggle('selected', match);
    });
  }

  // History
  function loadHistory() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      state.history = raw ? JSON.parse(raw) : [];
    } catch {
      state.history = [];
    }
    renderHistory();
  }

  function saveHistory() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.history));
    } catch {
      // Ignore storage errors
    }
  }

  function addToHistory(entry) {
    state.history = [entry, ...state.history.filter((h) => h.title !== entry.title)].slice(0, 8);
    saveHistory();
    renderHistory();
  }

  function renderHistory() {
    if (state.history.length === 0) {
      el.historyList.innerHTML =
        '<p class="empty-history">Tirez le levier pour enregistrer votre premier blockbuster EuropaCorp.</p>';
      return;
    }

    el.historyList.innerHTML = state.history
      .map(
        (item, idx) => `
        <button class="history-item" type="button" data-idx="${idx}">
          <div class="history-item-title">${item.icons} ${item.title}</div>
          <div class="history-item-meta">Cliquer pour recharger ce scénario</div>
        </button>
      `
      )
      .join('');
  }

  // Event Listeners
  function bindEvents() {
    el.spinBtn.addEventListener('click', spinReels);

    el.matrixRandomBtn.addEventListener('click', () => {
      state.selected.hero = randomOf(DATA.hero);
      state.selected.villain = randomOf(DATA.villain);
      state.selected.trigger = randomOf(DATA.trigger);
      state.selected.setting = randomOf(DATA.setting);
      Object.keys(DATA).forEach((cat) => positionReel(cat, state.selected[cat], false));
      playEricSerraJingle();
      renderOutput(true);
    });

    // Locks
    document.querySelectorAll('.lock-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.dataset.lock;
        state.locks[cat] = !state.locks[cat];
        btn.setAttribute('aria-pressed', String(state.locks[cat]));
        btn.textContent = state.locks[cat] ? '🔒' : '🔓';
        btn.closest('.reel-card').classList.toggle('locked', state.locks[cat]);
        playClick(state.locks[cat] ? 740 : 420, 0.04);
      });
    });

    el.unlockAllBtn.addEventListener('click', () => {
      Object.keys(state.locks).forEach((cat) => {
        state.locks[cat] = false;
      });
      document.querySelectorAll('.lock-btn').forEach((btn) => {
        btn.setAttribute('aria-pressed', 'false');
        btn.textContent = '🔓';
        btn.closest('.reel-card').classList.remove('locked');
      });
      showToast('Toutes les bobines sont déverrouillées.');
    });

    // Mandatory pills
    document.querySelectorAll('.locked-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        playClick(240, 0.06);
        showToast('Impossible ! Clause contractuelle non négociable chez EuropaCorp.');
      });
    });

    el.toggle406.addEventListener('click', () => {
      state.includePeugeot = !state.includePeugeot;
      el.toggle406.classList.toggle('active', state.includePeugeot);
      el.toggle406.setAttribute('aria-pressed', String(state.includePeugeot));
      renderOutput(false);
    });

    // Mode tabs
    el.tabSlot.addEventListener('click', () => {
      el.tabSlot.classList.add('active');
      el.tabMatrix.classList.remove('active');
      el.tabSlot.setAttribute('aria-selected', 'true');
      el.tabMatrix.setAttribute('aria-selected', 'false');
      el.slotView.classList.remove('hidden');
      el.matrixView.classList.add('hidden');
    });

    el.tabMatrix.addEventListener('click', () => {
      el.tabMatrix.classList.add('active');
      el.tabSlot.classList.remove('active');
      el.tabMatrix.setAttribute('aria-selected', 'true');
      el.tabSlot.setAttribute('aria-selected', 'false');
      el.matrixView.classList.remove('hidden');
      el.slotView.classList.add('hidden');
    });

    // Sound & Jingle
    el.soundToggle.addEventListener('click', () => {
      state.soundEnabled = !state.soundEnabled;
      el.soundToggle.setAttribute('aria-pressed', String(state.soundEnabled));
      el.soundToggle.innerHTML = `<span id="soundIcon">${state.soundEnabled ? '🔊' : '🔇'}</span> Son : ${
        state.soundEnabled ? 'ON' : 'OFF'
      }`;
      if (state.soundEnabled) playClick(600, 0.05);
    });

    el.serraBtn.addEventListener('click', () => {
      if (!state.soundEnabled) {
        showToast('Activez le son pour profiter du synthé d’Éric Serra !');
        return;
      }
      playEricSerraJingle();
      showToast('🎹 Nappe de synthé 90s activée !');
    });

    // Copy pitch
    el.copyBtn.addEventListener('click', async () => {
      const { hero, villain, trigger, setting } = state.selected;
      const text = [
        `🎬 ${el.scriptMovieTitle.textContent}`,
        `${el.posterTagline.textContent}`,
        `• Héros : ${hero.label}`,
        `• Antagoniste : ${villain.label}`,
        `• Déclencheur : ${trigger.label}`,
        `• Décor : ${setting.label}`,
        `• Ingrédients obligatoires : Course-poursuite en Audi noire, cascades de Yamakasi sur les toits, musique d’Éric Serra.`,
        `🎙️ Réplique culte : ${el.mozinorQuote.textContent}`
      ].join('\n');

      try {
        await navigator.clipboard.writeText(text);
        showToast('📋 Pitch copié dans le presse-papiers !');
      } catch {
        showToast('Impossible de copier automatiquement.');
      }
    });

    // History reload & clear
    el.historyList.addEventListener('click', (e) => {
      const itemBtn = e.target.closest('.history-item');
      if (!itemBtn) return;
      const entry = state.history[Number(itemBtn.dataset.idx)];
      if (!entry) return;
      state.selected.hero = DATA.hero.find((x) => x.id === entry.heroId) || DATA.hero[0];
      state.selected.villain = DATA.villain.find((x) => x.id === entry.villainId) || DATA.villain[0];
      state.selected.trigger = DATA.trigger.find((x) => x.id === entry.triggerId) || DATA.trigger[0];
      state.selected.setting = DATA.setting.find((x) => x.id === entry.settingId) || DATA.setting[0];
      Object.keys(DATA).forEach((cat) => positionReel(cat, state.selected[cat], false));
      renderOutput(false);
      showToast(`🎞️ « ${entry.title} » rechargé !`);
    });

    el.clearHistoryBtn.addEventListener('click', () => {
      state.history = [];
      saveHistory();
      renderHistory();
      showToast('Historique vidé.');
    });
  }

  // Boot
  initReels();
  initMatrix();
  loadHistory();
  bindEvents();
  renderOutput(false);
})();
