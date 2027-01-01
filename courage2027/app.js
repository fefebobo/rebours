(() => {
  const STORAGE_KEYS = {
    AUTH: "courage2027_auth",
    NAME: "courage2027_name",
    THEME: "courage2027_theme",
    STATS: "courage2027_stats",
  };

  const MONTHS = [
    "Janvier 2027", "Février 2027", "Mars 2027", "Avril 2027",
    "Mai 2027", "Juin 2027", "Juillet 2027", "Août 2027",
    "Septembre 2027", "Octobre 2027", "Novembre 2027", "Décembre 2027"
  ];

  const ARCHETYPES = [
    {
      id: "printer",
      emoji: "🖨️",
      name: "L'Imprimeur Fantôme",
      desc: "+15% de succès sur les excuses logistiques & papier.",
      bonusTag: "logistique",
    },
    {
      id: "garage",
      emoji: "🚗",
      name: "Pilote de Garage",
      desc: "+15% sur les pannes auto, grèves et galères de transport.",
      bonusTag: "transport",
    },
    {
      id: "retire",
      emoji: "🪑",
      name: "Pré-retraité Zen",
      desc: "Commence avec +15% de Crédibilité RH (on n'ose plus le déranger).",
      bonusTag: "senior",
    },
    {
      id: "pse",
      emoji: "📉",
      name: "Stratège du Plan Social",
      desc: "+15% de Culot et bonus sur les excuses RH / restructuration.",
      bonusTag: "corporate",
    },
  ];

  const EVENTS = [
    {
      sender: "💬 Teams • N+1",
      urgency: "Pression moyenne",
      title: "« Tu passes au bureau aujourd'hui ? »",
      desc: "Ton manager vient d'envoyer un message avec un smiley passif-agressif. L'open space est à moitié vide et il cherche du monde pour meubler.",
    },
    {
      sender: "📧 RH • Direction",
      urgency: "Alerte rouge",
      title: "Audit trimestriel des badges",
      desc: "La DRH a remarqué que ton badge n'a pas bipé depuis la coupe du monde 2022. Elle demande une explication écrite avant 17h.",
    },
    {
      sender: "📅 Outlook • Invitation",
      urgency: "Piège social",
      title: "Petit-déjeuner « Synergie & Croissants »",
      desc: "Réunion obligatoire en présentiel à 8h30 pour célébrer la nouvelle charte graphique de l'intranet.",
    },
    {
      sender: "💬 Teams • Collègue zélé",
      urgency: "Pression faible",
      title: "« On se fait un point rapide devant la machine à café ? »",
      desc: "Jean-Kevin veut absolument te montrer son nouveau tableau Excel en personne. Il insiste pour que tu viennes sur site.",
    },
    {
      sender: "📢 Direction Générale",
      urgency: "Haute tension",
      title: "Visite surprise du PDG dans les étages",
      desc: "Le grand patron veut « sentir l'énergie du collectif ». Tout le monde est sommé d'être visible derrière son écran.",
    },
    {
      sender: "🛠️ IT Support",
      urgency: "Pression moyenne",
      title: "Renouvellement de mot de passe sur site",
      desc: "Le service informatique prétend que ta session doit être réinitialisée physiquement au 4e étage.",
    },
    {
      sender: "🎉 Comité d'entreprise",
      urgency: "Piège festif",
      title: "Pot de départ d'un stagiaire de 3 semaines",
      desc: "On attend une présence massive en salle de pause à 18h30 pour signer une carte géante.",
    },
    {
      sender: "📊 Manager • Urgence",
      urgency: "Alerte orange",
      title: "Atelier Post-it en salle Créativité",
      desc: "Ton chef veut coller des gommettes sur un mur blanc pendant 3 heures pour « libérer l'innovation ».",
    },
    {
      sender: "☕ Bruit de couloir",
      urgency: "Rumeur RH",
      title: "Menace de retour à 4 jours sur site",
      desc: "Un mail flou évoque « le plaisir retrouvé des trajets matinaux ». Il faut frapper fort pour défendre ton canapé.",
    },
    {
      sender: "📦 Accueil • Réception",
      urgency: "Prétexte inverse",
      title: "Ton nouveau mug d'entreprise est arrivé",
      desc: "L'accueil t'invite chaleureusement à venir récupérer ton mug « Together 2027 » en main propre.",
    },
    {
      sender: "🎨 Team Building • Low Cost",
      urgency: "Cringe extrême",
      title: "Team building coloriage au Velada",
      desc: "Budget total : 12 € pour 40 personnes. Au programme : coloriage de mandalas avec des feutres secs pour « souder le collectif ».",
    },
    {
      sender: "🌞 Projet • Bonne Humeur",
      urgency: "Obligatoire",
      title: "Lancement du projet « Concept de Bonne Humeur »",
      desc: "Atelier de 2h en présentiel pour apprendre à sourire avec enthousiasme pendant les points KPI du lundi matin.",
    },
    {
      sender: "🥔 Workplace of Choice • UK",
      urgency: "Great Place to Work",
      title: "Élection du Référent Happy at Work",
      desc: "La responsable basée à Londres a claqué tout le budget bien-être dans des boîtes de Pringles pour les salariés. Youhou ! Présence exigée pour la photo LinkedIn.",
    },
    {
      sender: "🌧️ Client • Intervention",
      urgency: "Météo hostile",
      title: "Intervention technique en extérieur sous la pluie",
      desc: "Un client exige une intervention urgente sur son installation… en plein air, alors qu'il tombe des cordes.",
    },
    {
      sender: "👔 RH • Charte Vestimentaire",
      urgency: "Note officielle",
      title: "Nouveau « Dress Code Télétravail » 2027",
      desc: "Véridique : la direction vient d'envoyer un guide des tenues autorisées… même depuis ton propre salon.",
    },
  ];

  const EXCUSES = [
    {
      id: "print",
      emoji: "🖨️",
      title: "« J'y vais que pour imprimer »",
      quote: "Je n'ai rien à imprimer cette semaine, donc écologiquement je reste chez moi.",
      tag: "logistique",
      baseChance: 0.78,
      audacityCost: 5,
      rewardCred: 8,
      rewardComfort: 10,
      rewardPts: 12,
      failCred: -14,
      successMsg: "L'argument écologique fait mouche ! Le manager n'ose pas contredire la planète.",
      failMsg: "On te répond qu'il y a aussi des stylos au bureau. Tu perds en crédibilité.",
    },
    {
      id: "garage",
      emoji: "🔧",
      title: "« Ma voiture est toujours au garage »",
      quote: "Je peux pas venir, elle est sur le pont... (même si j'habite littéralement au bout de la rue).",
      tag: "transport",
      baseChance: 0.72,
      audacityCost: 8,
      rewardCred: 6,
      rewardComfort: 12,
      rewardPts: 14,
      failCred: -15,
      successMsg: "Personne ne vérifie jamais l'adresse sur ton badge. Tu gagnes 3 semaines de répit.",
      failMsg: "Un collègue te rappelle que tu habites à 150 mètres à pied. Horreur !",
    },
    {
      id: "retire",
      emoji: "👴",
      title: "« J'attends la retraite »",
      quote: "À ce stade, le trajet représente un risque pour mes lombaires et mon départ serein.",
      tag: "senior",
      baseChance: 0.65,
      audacityCost: 12,
      rewardCred: 12,
      rewardComfort: 14,
      rewardPts: 16,
      failCred: -18,
      successMsg: "Le silence respectueux s'installe sur Teams. Personne ne veut brusquer un futur retraité.",
      failMsg: "La RH rappelle qu'il te reste encore quelques années avant le pot de départ.",
    },
    {
      id: "pse",
      emoji: "📉",
      title: "« J'attends le plan social »",
      quote: "Je préfère libérer un bureau dès maintenant pour anticiper les économies de loyer.",
      tag: "corporate",
      baseChance: 0.55,
      audacityCost: 18,
      rewardCred: 15,
      rewardComfort: 15,
      rewardPts: 22,
      failCred: -22,
      successMsg: "Coup de génie ! Ton sens du sacrifice immobilier impressionne même la finance.",
      failMsg: "Gros malaise dans le chat. La DRH note ton nom sur un Post-it rouge.",
    },
    {
      id: "plumber",
      emoji: "🚰",
      title: "« Le plombier passe entre 8h et 19h »",
      quote: "Il m'a dit 'soyez là ou je repasse en octobre'. Je suis pris en otage.",
      tag: "logistique",
      baseChance: 0.84,
      audacityCost: 4,
      rewardCred: 5,
      rewardComfort: 8,
      rewardPts: 10,
      failCred: -10,
      successMsg: "Classique intemporel. Tout le monde compatit à la dictature des artisans.",
      failMsg: "Tu avais déjà utilisé le plombier le mois dernier. Soupçons dans l'air.",
    },
    {
      id: "fibre",
      emoji: "📡",
      title: "« Je surveille le technicien fibre »",
      quote: "Si je bouge de mon salon, il coupe l'immeuble entier.",
      tag: "logistique",
      baseChance: 0.76,
      audacityCost: 6,
      rewardCred: 7,
      rewardComfort: 9,
      rewardPts: 11,
      failCred: -12,
      successMsg: "La menace d'une coupure réseau tétanise ton manager : « Reste surtout chez toi ! »",
      failMsg: "Mais tu es déjà en visio HD sans lag... Quelqu'un t'a grillé.",
    },
    {
      id: "cat",
      emoji: "🐈",
      title: "« Mon chat fait une crise d'angoisse »",
      quote: "Le vétérinaire recommande une présence humaine continue pendant 48h.",
      tag: "senior",
      baseChance: 0.68,
      audacityCost: 10,
      rewardCred: 6,
      rewardComfort: 14,
      rewardPts: 13,
      failCred: -14,
      successMsg: "Les amoureux des animaux de l'équipe prennent ta défense immédiatement.",
      failMsg: "Ton manager est allergique aux chats et insensible à la cause féline.",
    },
    {
      id: "strike",
      emoji: "🚆",
      title: "« Perturbation sur ma ligne imaginaire »",
      quote: "Il y a un colis suspect entre chez moi et la machine à café du bureau.",
      tag: "transport",
      baseChance: 0.75,
      audacityCost: 7,
      rewardCred: 8,
      rewardComfort: 10,
      rewardPts: 12,
      failCred: -13,
      successMsg: "Personne ne conteste jamais un retard SNCF/RATP. Tu restes en charentaises.",
      failMsg: "Tu habites à 400 mètres à pied du bureau. C'est noté dans ton dossier.",
    },
    {
      id: "focus",
      emoji: "🎧",
      title: "« Deep Work acoustique »",
      quote: "J'ai besoin d'un silence monacal pour ce dossier critique. L'open space est trop bruyant.",
      tag: "corporate",
      baseChance: 0.80,
      audacityCost: 5,
      rewardCred: 10,
      rewardComfort: 8,
      rewardPts: 10,
      failCred: -10,
      successMsg: "Le mot 'Deep Work' hypnotise la direction. Tu passes pour un bourreau de travail.",
      failMsg: "On t'offre un casque antibruit tout neuf à récupérer sur place.",
    },
    {
      id: "vinted",
      emoji: "📦",
      title: "« Colis vital à réceptionner »",
      quote: "C'est du matériel ergonomique indispensable pour ma productivité.",
      tag: "logistique",
      baseChance: 0.70,
      audacityCost: 9,
      rewardCred: 5,
      rewardComfort: 11,
      rewardPts: 15,
      failCred: -14,
      successMsg: "Le mot 'ergonomie' active le réflexe sécurité au travail. Validé !",
      failMsg: "Le livreur a sonné en plein appel Teams avec ton carton Zara.",
    },
    {
      id: "allergy",
      emoji: "🤧",
      title: "« Allergie à la clim du 3e étage »",
      quote: "Mon médecin dit que seul l'air de mon salon préserve mes bronches.",
      tag: "senior",
      baseChance: 0.64,
      audacityCost: 11,
      rewardCred: 7,
      rewardComfort: 12,
      rewardPts: 14,
      failCred: -16,
      successMsg: "Personne ne veut d'un arrêt maladie. On te laisse télétravailler en paix.",
      failMsg: "Les fenêtres du bureau sont ouvertes depuis 2024, mauvaise pioche.",
    },
    {
      id: "carbon",
      emoji: "🌱",
      title: "« Bilan carbone RSE »",
      quote: "Venir au bureau émettrait 4,2 kg de CO2. Je protège notre score ESG.",
      tag: "corporate",
      baseChance: 0.74,
      audacityCost: 8,
      rewardCred: 11,
      rewardComfort: 9,
      rewardPts: 13,
      failCred: -12,
      successMsg: "La responsable RSE te félicite publiquement sur le canal général !",
      failMsg: "On te suggère de venir en trottinette sous la pluie.",
    },
    {
      id: "coffee_noise",
      emoji: "☕",
      title: "« La machine à café fait trop de bruit »",
      quote: "Le broyeur à grains détruit ma concentration et fait vibrer mes chakras.",
      tag: "logistique",
      baseChance: 0.67,
      audacityCost: 9,
      rewardCred: 6,
      rewardComfort: 12,
      rewardPts: 13,
      failCred: -14,
      successMsg: "On compatit ! La machine Nespresso pro est effectivement classée nuisance sonore.",
      failMsg: "On te propose du café soluble tiède à ton bureau.",
    },
    {
      id: "umbrella",
      emoji: "☔",
      title: "« J'ai pas de parapluie »",
      quote: "Il tombe 3 gouttes dehors, je refuse de risquer une pneumonie pour la synergie.",
      tag: "transport",
      baseChance: 0.69,
      audacityCost: 7,
      rewardCred: 5,
      rewardComfort: 13,
      rewardPts: 12,
      failCred: -13,
      successMsg: "Le principe de précaution météo l'emporte. Tu restes au sec sous ton plaid.",
      failMsg: "Il fait un grand soleil à 24°C sur la webcam de l'immeuble.",
    },
    {
      id: "gta10",
      emoji: "🎮",
      title: "« Je dois sortir de GTA 10 »",
      quote: "Je termine une mission critique de gestion de crise urbaine. C'est du benchmark.",
      tag: "corporate",
      baseChance: 0.48,
      audacityCost: 16,
      rewardCred: 10,
      rewardComfort: 18,
      rewardPts: 20,
      failCred: -20,
      successMsg: "Ton N+1 est gamer aussi : il te demande ton pseudo pour faire un braquage à 15h !",
      failMsg: "La DRH ne comprend pas le lien entre GTA 10 et ton tableau Excel.",
    },
    {
      id: "leroy_merlin",
      emoji: "🪛",
      title: "« Leroy Merlin aux heures creuses »",
      quote: "Il me faut des chevilles Molly. Y aller samedi serait un crime contre ma santé mentale.",
      tag: "logistique",
      baseChance: 0.77,
      audacityCost: 6,
      rewardCred: 8,
      rewardComfort: 12,
      rewardPts: 14,
      failCred: -12,
      successMsg: "Tout le monde connaît l'enfer du Leroy Merlin le samedi. Validé à l'unanimité !",
      failMsg: "Ton chef te demande de lui rapporter un pot de peinture blanche en échange.",
    },
    {
      id: "cook_spouse",
      emoji: "🍝",
      title: "« Je cuisine pour mon conjoint en TT »",
      quote: "Solidarité inter-entreprises : il a un call important, j'ai des pâtes sur le feu.",
      tag: "senior",
      baseChance: 0.73,
      audacityCost: 7,
      rewardCred: 9,
      rewardComfort: 13,
      rewardPts: 15,
      failCred: -13,
      successMsg: "L'argument gastronomique et familial émeut l'équipe. Bon appétit !",
      failMsg: "On te répond qu'il existe des Tupperware au micro-ondes du 2e étage.",
    },
    {
      id: "openspace_noise",
      emoji: "🔊",
      title: "« Trop de bruit dans l'open space »",
      quote: "Impossible de bosser avec ce vacarme (même si j'ai un bureau solo à l'opposé de l'étage).",
      tag: "corporate",
      baseChance: 0.71,
      audacityCost: 8,
      rewardCred: 9,
      rewardComfort: 11,
      rewardPts: 14,
      failCred: -15,
      successMsg: "Personne ne se souvient du plan des bureaux depuis 2023. Tu passes crème !",
      failMsg: "Quelqu'un rappelle que ton bureau est littéralement isolé derrière deux portes coupe-feu.",
    },
    {
      id: "kway",
      emoji: "🧥",
      title: "« J'ai pas de K-way »",
      quote: "Il pleut et le client est en extérieur : sans équipement étanche, c'est un risque CHSCT.",
      tag: "logistique",
      baseChance: 0.74,
      audacityCost: 7,
      rewardCred: 8,
      rewardComfort: 12,
      rewardPts: 14,
      failCred: -13,
      successMsg: "Le mot 'CHSCT' glace le sang du manager. L'intervention est reportée à l'été prochain !",
      failMsg: "Un collègue te prête un poncho fluo publicitaire taille XXL.",
    },
    {
      id: "bali_jetlag",
      emoji: "🏝️",
      title: "« Jet lag, rentré de Bali cette nuit »",
      quote: "Mon corps est encore à Denpasar, je serai opérationnel quand il fera nuit ici.",
      tag: "senior",
      baseChance: 0.62,
      audacityCost: 13,
      rewardCred: 7,
      rewardComfort: 16,
      rewardPts: 17,
      failCred: -17,
      successMsg: "Tout le monde rêve de Bali et n'ose pas te contredire. Sieste réparatrice validée !",
      failMsg: "Ton teint pâle en visio trahit que tu n'as pas vu le soleil depuis octobre.",
    },
    {
      id: "barcelona_flight",
      emoji: "✈️",
      title: "« En télétravail à Barcelone, pas de vol »",
      quote: "Je suis bloqué face à la plage, toutes les compagnies sont complètes jusqu'au mois prochain.",
      tag: "transport",
      baseChance: 0.58,
      audacityCost: 15,
      rewardCred: 9,
      rewardComfort: 18,
      rewardPts: 19,
      failCred: -19,
      successMsg: "L'audace paie ! On te demande juste de ramener des tapas pour le prochain séminaire.",
      failMsg: "Tu as oublié d'enlever ton fond d'écran flouté… on voit ton radiateur parisien derrière.",
    },
    {
      id: "laundry_naked",
      emoji: "🧺",
      title: "« Ma femme est en vacances, pas de lessive »",
      quote: "J'ai rien à me mettre, et la harassment policy interdit formellement de venir à poil au bureau.",
      tag: "logistique",
      baseChance: 0.66,
      audacityCost: 12,
      rewardCred: 8,
      rewardComfort: 15,
      rewardPts: 16,
      failCred: -16,
      successMsg: "Personne ne veut prendre de risque juridique avec la harassment policy. Tu restes en peignoir !",
      failMsg: "La DRH te rappelle qu'il existe des laveries automatiques et des chemises à repasser soi-même.",
    },
    {
      id: "dresscode_compliant",
      emoji: "👕",
      title: "« Mes t-shirts ne sont pas compliant »",
      quote: "Vu le nouveau dress code télétravail reçu récemment, je protège l'image de marque en restant hors-ligne.",
      tag: "corporate",
      baseChance: 0.76,
      audacityCost: 7,
      rewardCred: 11,
      rewardComfort: 13,
      rewardPts: 15,
      failCred: -12,
      successMsg: "Utiliser leur propre dress code contre eux : du grand art corporate !",
      failMsg: "On te répond qu'un polo d'entreprise taille XL t'attend à l'accueil.",
    },
  ];

  const SHOP_ITEMS = [
    {
      id: "jiggler",
      name: "🖱️ Mouse Jiggler USB",
      desc: "+15% de succès à la prochaine excuse (statut vert permanent).",
      cost: 20,
      type: "buff_chance",
      value: 0.15,
    },
    {
      id: "garage_pdf",
      name: "📄 Devis Garagiste Vierge",
      desc: "+25% de succès sur la prochaine excuse Transport.",
      cost: 18,
      type: "buff_transport",
      value: 0.25,
    },
    {
      id: "coffee_robusta",
      name: "☕ Double Espresso Canapé",
      desc: "+20% de Culot Disponible immédiatement.",
      cost: 15,
      type: "audacity",
      value: 20,
    },
    {
      id: "linkedin_post",
      name: "💼 Post LinkedIn Inspirant",
      desc: "+15% de Crédibilité RH (« Fier de nos synergies à distance »).",
      cost: 22,
      type: "cred",
      value: 15,
    },
    {
      id: "plaid",
      name: "🛋️ Plaid Polaire Tactique",
      desc: "+20% de Confort Pyjama immédiatement.",
      cost: 15,
      type: "comfort",
      value: 20,
    },
  ];

  const TROPHIES = [
    { id: "first_dodge", icon: "🥷", name: "Esquive Inaugurale", desc: "Réussir sa 1re excuse sans aller au bureau." },
    { id: "printer_king", icon: "🖨️", name: "Roi du Toner", desc: "Utiliser l'excuse d'impression." },
    { id: "garage_vip", icon: "🔧", name: "Client Gold du Garage", desc: "Sortir l'excuse de la voiture au garage." },
    { id: "zero_hero", icon: "🛋️", name: "Zéro Pointé", desc: "Terminer 6 mois avec 0 jour au bureau." },
    { id: "pse_master", icon: "📉", name: "Visionnaire Social", desc: "Réussir l'excuse du plan social." },
    { id: "rich_slacker", icon: "☕", name: "Rentier du Café", desc: "Cumuler 60 points d'économies." },
  ];

  const PIPOTEUR_PARTS = {
    intro: [
      "Désolé, je ne peux vraiment pas passer aujourd'hui :",
      "Coucou l'équipe, petit imprévu de dernière minute :",
      "Pour des raisons totalement indépendantes de ma volonté :",
      "Je préfère prévenir en toute transparence :",
    ],
    reason: [
      "ma voiture est bloquée sur le pont élévateur du garage",
      "je n'ai rien à imprimer avant le trimestre prochain",
      "j'attends le passage du plan social pour optimiser mon poste",
      "mon thermostat connecté menace de couper le chauffage",
      "mon chat a développé une phobie des open spaces",
      "je dois signer un recommandé pour la retraite de mon voisin",
    ],
    outro: [
      "mais je reste 100% joignable sur Teams (en pyjama).",
      "et je suis ultra productif depuis mon canapé.",
      "merci pour votre bienveillance agile !",
      "promis, je passe dès que j'ai une cartouche d'encre à changer.",
    ],
  };

  const TEAMS_STATUSES = [
    "En réunion stratégique avec mon oreiller",
    "En déplacement vers la machine à café (cuisine)",
    "Analyse approfondie du plafond",
    "Statut vert maintenu par magie",
    "Test de résistance du plaid polaire",
    "En réflexion intense sur mon canapé",
    "Attente active de la retraite",
    "En attente d'une cartouche d'encre",
  ];

  const COMIC_POPS_SUCCESS = ["ESQUIVE !", "VALIDÉ !", "BIEN JOUÉ !", "NI VU NI CONNU !", "GENIUS !"];
  const COMIC_POPS_FAIL = ["AÏE !", "GRILLÉ !", "OUPS !", "ALERTE RH !"];

  // State
  const state = {
    name: "",
    archetype: ARCHETYPES[0].id,
    difficulty: "normal",
    mode: "campaign",
    theme: "corporate",
    soundOn: true,
    musicOn: true,
    round: 1,
    officeDays: 0,
    cred: 80,
    comfort: 80,
    audacity: 60,
    points: 25,
    buffs: [],
    currentEvent: null,
    currentChoices: [],
    unlockedTrophies: new Set(),
    turnResolved: false,
  };

  // Audio Synth & Cartoon Music Sequencer (100% Web Audio, no external files)
  let audioCtx = null;
  let musicTimer = null;
  let musicStep = 0;

  function ensureAudio() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playNote(freq, duration, type = "triangle", volume = 0.14, delay = 0) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playBoing(freqStart, freqEnd, duration = 0.14, volume = 0.08) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freqStart, now);
    osc.frequency.exponentialRampToValueAtTime(freqEnd, now + duration);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function startMusic() {
    if (!state.musicOn || musicTimer) return;
    const ctx = ensureAudio();
    if (!ctx) return;

    // Warm, audible cartoon ambient soundtrack ("Canapé Lounge & Polka")
    const melody = [
      523.25, 0, 659.25, 587.33, 523.25, 0, 392.00, 0,
      440.00, 466.16, 493.88, 523.25, 587.33, 0, 392.00, 0,
      659.25, 0, 783.99, 698.46, 659.25, 0, 523.25, 0,
      587.33, 523.25, 493.88, 440.00, 392.00, 0, 523.25, 0,
    ];
    const bass = [
      261.63, 0, 196.00, 0, 261.63, 0, 196.00, 0,
      220.00, 0, 261.63, 0, 293.66, 0, 196.00, 0,
      261.63, 0, 196.00, 0, 261.63, 0, 196.00, 0,
      293.66, 0, 196.00, 0, 261.63, 0, 196.00, 0,
    ];
    const chords = [
      [261.63, 329.63, 392.00], // C
      [220.00, 261.63, 329.63], // Am
      [349.23, 440.00, 523.25], // F
      [293.66, 392.00, 493.88], // G
    ];

    const tick = () => {
      if (!state.musicOn) return;
      if (audioCtx && audioCtx.state === "suspended") {
        audioCtx.resume().catch(() => {});
        return;
      }

      const step = musicStep % melody.length;
      const m = melody[step];
      const b = bass[step];

      // Continuous warm ambient chord pad every 8 steps
      if (step % 8 === 0) {
        const chord = chords[(step / 8) % chords.length];
        chord.forEach((freq) => playNote(freq, 1.4, "sine", 0.065));
      }

      if (m > 0) {
        playNote(m, 0.16, step % 4 === 2 ? "square" : "triangle", step % 4 === 2 ? 0.075 : 0.16);
      }
      if (b > 0) {
        playNote(b, 0.18, "triangle", 0.14);
      }
      if (step === 15) playBoing(280, 560, 0.14, 0.11);
      if (step === 31) playBoing(520, 260, 0.16, 0.11);

      musicStep = (musicStep + 1) % melody.length;
    };

    tick();
    musicTimer = setInterval(tick, 195);
  }

  function stopMusic() {
    if (musicTimer) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
  }

  function playTone(type) {
    if (!state.soundOn) return;
    try {
      const ctx = ensureAudio();
      if (!ctx) return;

      if (type === "success") {
        // Cheerful cartoon fanfare
        playNote(523.25, 0.12, "triangle", 0.22, 0.0);
        playNote(659.25, 0.12, "triangle", 0.22, 0.09);
        playNote(783.99, 0.14, "triangle", 0.24, 0.18);
        playNote(1046.5, 0.28, "triangle", 0.26, 0.27);
      } else if (type === "fail") {
        // Classic cartoon trombone "wah-wah-waaah"
        playNote(311.13, 0.18, "sawtooth", 0.16, 0.0);
        playNote(293.66, 0.18, "sawtooth", 0.16, 0.19);
        playNote(277.18, 0.18, "sawtooth", 0.16, 0.38);
        playNote(261.63, 0.42, "sawtooth", 0.18, 0.57);
      } else if (type === "cash") {
        // Cha-ching!
        playNote(987.77, 0.09, "sine", 0.2, 0.0);
        playNote(1318.51, 0.24, "sine", 0.22, 0.08);
      } else if (type === "victory") {
        [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5].forEach((f, idx) => {
          playNote(f, idx === 5 ? 0.45 : 0.14, "triangle", 0.24, idx * 0.11);
        });
      } else {
        // Crisp cartoon bloop
        playNote(580, 0.07, "sine", 0.16, 0);
      }
    } catch {
      // Ignore audio errors
    }
  }

  function launchConfetti(count = 28) {
    const layer = $("confetti-layer");
    if (!layer) return;
    const colors = ["#fde047", "#3b82f6", "#ec4899", "#22c55e", "#f97316"];
    for (let i = 0; i < count; i++) {
      const piece = document.createElement("div");
      piece.className = "confetti-piece";
      piece.style.left = `${Math.random() * 100}vw`;
      piece.style.background = colors[i % colors.length];
      piece.style.animationDelay = `${Math.random() * 0.25}s`;
      layer.appendChild(piece);
      setTimeout(() => piece.remove(), 1900);
    }
  }

  function showComicPop(text) {
    const pop = $("comic-onomatopoeia");
    if (!pop) return;
    pop.textContent = text;
    pop.classList.remove("hidden");
    // Restart CSS animation
    pop.style.animation = "none";
    void pop.offsetWidth;
    pop.style.animation = "";
    setTimeout(() => pop.classList.add("hidden"), 950);
  }

  function updateSceneMood(mood) {
    const card = $("scene-card");
    const badge = $("scene-mood-badge");
    const mouth = $("svg-mouth");
    if (!card || !badge || !mouth) return;

    card.classList.remove("mood-panic");
    if (mood === "panic" || state.cred <= 30) {
      card.classList.add("mood-panic");
      badge.textContent = "😰 ALERTE DRH !";
      mouth.setAttribute("d", "M247 66 Q255 59 263 66");
    } else if (mood === "happy") {
      badge.textContent = "🎉 ESQUIVE RÉUSSIE !";
      mouth.setAttribute("d", "M245 60 Q255 71 265 60");
    } else {
      badge.textContent = "😎 MODE CANAPÉ ACTIF";
      mouth.setAttribute("d", "M247 62 Q255 69 263 62");
    }
  }

  function rotateTeamsStatus() {
    const el = $("teams-status-text");
    if (!el) return;
    el.textContent = TEAMS_STATUSES[Math.floor(Math.random() * TEAMS_STATUSES.length)];
  }

  // Helpers
  const $ = (id) => document.getElementById(id);

  function formatName(raw) {
    const clean = (raw || "").trim();
    if (!clean) return "Fred";
    return clean.charAt(0).toUpperCase() + clean.slice(1);
  }

  function getGameTitle() {
    return `Courage pour 2027 mon ${formatName(state.name)}`;
  }

  function clamp(val, min = 0, max = 100) {
    return Math.max(min, Math.min(max, Math.round(val)));
  }

  function showScreen(screenId) {
    ["screen-password", "screen-name", "screen-game", "screen-end"].forEach((id) => {
      $(id).classList.toggle("hidden", id !== screenId);
      $(id).classList.toggle("active", id === screenId);
    });
    $("topbar").classList.toggle("hidden", screenId === "screen-password");
  }

  function applyTheme(theme) {
    state.theme = theme;
    document.body.classList.toggle("theme-pyjama", theme === "pyjama");
    document.body.classList.toggle("theme-corporate", theme !== "pyjama");
    $("btn-theme").textContent = theme === "pyjama" ? "☀️" : "🌙";
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  }

  function loadSavedStats() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.STATS) || "{}");
    } catch {
      return {};
    }
  }

  function saveRunStats(won) {
    const prev = loadSavedStats();
    const games = (prev.games || 0) + 1;
    const wins = (prev.wins || 0) + (won ? 1 : 0);
    const bestRound = Math.max(prev.bestRound || 0, state.round);
    const next = { games, wins, bestRound, lastPlayer: formatName(state.name) };
    localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(next));
  }

  function renderSavedStats() {
    const s = loadSavedStats();
    if (!s.games) {
      $("saved-stats-box").textContent = "Aucune partie terminée enregistrée pour le moment.";
      return;
    }
    $("saved-stats-box").innerHTML = `
      Parties jouées : <strong>${s.games}</strong> • Victoires canapé : <strong>${s.wins}</strong><br/>
      Record de longévité : <strong>${s.bestRound} mois</strong>
    `;
  }

  function updateTitleDisplays() {
    const title = getGameTitle();
    document.title = title;
    $("game-title").textContent = title;
    $("player-greeting").textContent = title;
  }

  // Initialization of Setup Screen
  function renderArchetypes() {
    const grid = $("archetype-grid");
    grid.innerHTML = "";
    ARCHETYPES.forEach((arch) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `archetype-card ${state.archetype === arch.id ? "selected" : ""}`;
      btn.innerHTML = `
        <div class="arch-top"><span>${arch.emoji}</span><span>${arch.name}</span></div>
        <div class="arch-desc">${arch.desc}</div>
      `;
      btn.addEventListener("click", () => {
        state.archetype = arch.id;
        playTone("click");
        renderArchetypes();
      });
      grid.appendChild(btn);
    });
  }

  function setupSegmented(containerId, attr, onSelect) {
    const container = $(containerId);
    container.querySelectorAll(".seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        container.querySelectorAll(".seg-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        playTone("click");
        onSelect(btn.getAttribute(attr));
      });
    });
  }

  // Game Logic
  function startNewGame() {
    const arch = ARCHETYPES.find((a) => a.id === state.archetype) || ARCHETYPES[0];
    state.round = 1;
    state.officeDays = 0;
    state.cred = arch.id === "retire" ? 95 : 80;
    state.comfort = 80;
    state.audacity = arch.id === "pse" ? 75 : 60;
    state.points = 25;
    state.buffs = [];
    state.unlockedTrophies = new Set();
    state.turnResolved = false;

    $("player-avatar").textContent = arch.emoji;
    $("player-archetype-label").textContent = arch.name;
    $("game-log").innerHTML = "";
    updateTitleDisplays();

    addLog(`🚀 Opération lancée pour ${formatName(state.name)} (${arch.name}). Objectif : 0 jour au bureau !`);
    renderShop();
    renderTrophies();
    showScreen("screen-game");
    if (state.musicOn) startMusic();
    startTurn();
  }

  function getRoundLabel(round) {
    if (round <= 12) return MONTHS[round - 1];
    const yearOffset = Math.floor((round - 1) / 12);
    const monthIdx = (round - 1) % 12;
    return `${MONTHS[monthIdx].split(" ")[0]} ${2027 + yearOffset}`;
  }

  function startTurn() {
    state.turnResolved = false;
    $("result-card").classList.add("hidden");
    $("choices-section").classList.remove("hidden");

    const ev = EVENTS[Math.floor(Math.random() * EVENTS.length)];
    state.currentEvent = ev;

    $("event-sender-badge").textContent = ev.sender;
    $("event-urgency").textContent = ev.urgency;
    $("event-title").textContent = ev.title;
    $("event-desc").textContent = ev.desc;

    rotateTeamsStatus();
    updateSceneMood(state.cred <= 30 ? "panic" : "normal");
    pickChoices();
    updateHUD();
  }

  function pickChoices() {
    const shuffled = [...EXCUSES].sort(() => Math.random() - 0.5);
    state.currentChoices = shuffled.slice(0, 4);
    renderChoices();
  }

  function computeSuccessChance(excuse) {
    let chance = excuse.baseChance;
    const arch = ARCHETYPES.find((a) => a.id === state.archetype);
    if (arch && arch.bonusTag === excuse.tag) {
      chance += 0.15;
    }
    if (state.difficulty === "chill") chance += 0.12;
    if (state.difficulty === "hardcore") chance -= 0.12;

    state.buffs.forEach((b) => {
      if (b.type === "buff_chance") chance += b.value;
      if (b.type === "buff_transport" && excuse.tag === "transport") chance += b.value;
    });

    return Math.max(0.15, Math.min(0.96, chance));
  }

  function renderChoices() {
    const grid = $("choices-grid");
    grid.innerHTML = "";
    state.currentChoices.forEach((excuse) => {
      const chance = Math.round(computeSuccessChance(excuse) * 100);
      const riskClass = chance >= 75 ? "risk-low" : chance >= 55 ? "risk-med" : "risk-high";
      const canAfford = state.audacity >= excuse.audacityCost;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-card";
      btn.disabled = !canAfford;
      btn.innerHTML = `
        <div class="choice-top">
          <span class="choice-emoji">${excuse.emoji}</span>
          <div>
            <div class="choice-title">${excuse.title}</div>
            <div class="choice-quote">« ${excuse.quote} »</div>
          </div>
        </div>
        <div class="choice-meta">
          <span class="${riskClass}">Succès : ${chance}%</span>
          <span>🎭 -${excuse.audacityCost} culot</span>
        </div>
      `;
      btn.addEventListener("click", () => resolveChoice(excuse));
      grid.appendChild(btn);
    });
  }

  function resolveChoice(excuse) {
    if (state.turnResolved) return;
    state.turnResolved = true;

    const chance = computeSuccessChance(excuse);
    const success = Math.random() <= chance;

    // Consume one-shot buffs
    state.buffs = [];

    let dCred = 0;
    let dComfort = 0;
    let dAudacity = -excuse.audacityCost + 6; // passive monthly recovery
    let dPts = 0;

    if (success) {
      dCred = excuse.rewardCred;
      dComfort = excuse.rewardComfort;
      dPts = excuse.rewardPts;
      playTone("success");
      launchConfetti(26);
      updateSceneMood("happy");
      showComicPop(COMIC_POPS_SUCCESS[Math.floor(Math.random() * COMIC_POPS_SUCCESS.length)]);
      unlockTrophy("first_dodge");
      if (excuse.id === "print") unlockTrophy("printer_king");
      if (excuse.id === "garage") unlockTrophy("garage_vip");
      if (excuse.id === "pse") unlockTrophy("pse_master");
    } else {
      dCred = excuse.failCred;
      dComfort = -12;
      dPts = 3;
      state.officeDays += 1;
      playTone("fail");
      updateSceneMood("panic");
      showComicPop(COMIC_POPS_FAIL[Math.floor(Math.random() * COMIC_POPS_FAIL.length)]);
    }

    state.cred = clamp(state.cred + dCred);
    state.comfort = clamp(state.comfort + dComfort);
    state.audacity = clamp(state.audacity + dAudacity);
    state.points += dPts;

    if (state.points >= 60) unlockTrophy("rich_slacker");
    if (state.round >= 6 && state.officeDays === 0) unlockTrophy("zero_hero");

    // Show result
    const resCard = $("result-card");
    resCard.classList.remove("hidden", "fail");
    if (!success) resCard.classList.add("fail");

    $("result-badge").textContent = success ? "EXCUSE VALIDÉE ✅" : "GRILLÉ ! DIRECTION LE BUREAU 🚨";
    $("result-title").textContent = success
      ? `${excuse.emoji} Bien joué ${formatName(state.name)} !`
      : `${excuse.emoji} Aïe, convocation sur site...`;
    $("result-text").textContent = success ? excuse.successMsg : excuse.failMsg;

    const deltas = [
      { label: "Crédibilité", val: dCred },
      { label: "Confort", val: dComfort },
      { label: "Culot", val: dAudacity },
      { label: "Économies", val: dPts, unit: " pts" },
    ];
    $("result-deltas").innerHTML = deltas
      .map((d) => {
        const sign = d.val >= 0 ? "+" : "";
        const cls = d.val >= 0 ? "pos" : "neg";
        return `<span class="delta-pill ${cls}">${d.label} : ${sign}${d.val}${d.unit || "%"}</span>`;
      })
      .join("");

    $("choices-section").classList.add("hidden");
    addLog(`${getRoundLabel(state.round)} — ${excuse.title} : ${success ? "Réussi ✅" : "Convoqué au bureau 🚨"}`);
    updateHUD();

    // Check immediate defeat
    if (state.cred <= 0 || state.comfort <= 0) {
      $("btn-next-turn").textContent = "Voir le verdict final →";
    } else if (state.mode === "campaign" && state.round >= 12) {
      $("btn-next-turn").textContent = "Bilan de l'année 2027 🏆";
    } else {
      $("btn-next-turn").textContent = "Passer au mois suivant →";
    }
  }

  function nextTurn() {
    playTone("click");
    if (state.cred <= 0 || state.comfort <= 0) {
      endGame(false);
      return;
    }
    if (state.mode === "campaign" && state.round >= 12) {
      endGame(true);
      return;
    }
    state.round += 1;
    startTurn();
  }

  function endGame(won) {
    saveRunStats(won);
    showScreen("screen-end");
    if (won) {
      launchConfetti(50);
      playTone("victory");
    }

    const name = formatName(state.name);
    $("end-icon").textContent = won ? (state.officeDays === 0 ? "👑" : "🏆") : "🏢";
    $("end-title").textContent = won
      ? `Bravo ${name}, 2027 validé !`
      : `Coup dur pour ${name}...`;

    $("end-subtitle").textContent = won
      ? `Tu as survécu à toute l'année 2027 avec ${state.officeDays} jour(s) au bureau.`
      : state.cred <= 0
        ? "Ta crédibilité RH est tombée à 0%. La DRH t'a envoyé un taxi à 7h du matin."
        : "Ton confort pyjama est tombé à 0%. Burn-out de visioconférence !";

    $("end-stats").innerHTML = `
      <div class="stat-box"><strong>${state.round}</strong><span>Mois tenus</span></div>
      <div class="stat-box"><strong>${state.officeDays}</strong><span>Jours au bureau</span></div>
      <div class="stat-box"><strong>${state.unlockedTrophies.size}/${TROPHIES.length}</strong><span>Succès débloqués</span></div>
    `;

    let verdict = "";
    if (!won) {
      verdict = "Verdict RH : Retour forcé en open space à côté de la photocopieuse.";
    } else if (state.officeDays === 0) {
      verdict = "Verdict Légendaire : 0 jour sur site en 2027 ! Tu es officiellement une légende du canapé.";
    } else if (state.officeDays <= 2) {
      verdict = "Verdict Expert : Quasiment invisible au bureau, juste ce qu'il faut pour récupérer un mug.";
    } else {
      verdict = "Verdict Honorable : Quelques passages forcés, mais ton plaid reste victorieux.";
    }
    $("end-verdict").textContent = verdict;
  }

  function updateHUD() {
    $("round-display").textContent = getRoundLabel(state.round);
    $("office-days-display").textContent = state.officeDays;
    $("office-days-display").style.color = state.officeDays === 0 ? "var(--success)" : "var(--danger)";

    $("val-cred").textContent = `${state.cred}%`;
    $("bar-cred").style.width = `${state.cred}%`;
    $("val-comfort").textContent = `${state.comfort}%`;
    $("bar-comfort").style.width = `${state.comfort}%`;
    $("val-audacity").textContent = `${state.audacity}%`;
    $("bar-audacity").style.width = `${state.audacity}%`;
    $("val-points").textContent = `${state.points} pts`;

    $("btn-reroll").disabled = state.points < 10 || state.turnResolved;

    const buffsEl = $("active-buffs");
    buffsEl.innerHTML = state.buffs
      .map((b) => `<span class="buff-pill">⚡ ${b.name}</span>`)
      .join("");

    renderShop();
  }

  function renderShop() {
    const list = $("shop-list");
    list.innerHTML = "";
    SHOP_ITEMS.forEach((item) => {
      const div = document.createElement("div");
      div.className = "shop-item";
      const disabled = state.points < item.cost;
      div.innerHTML = `
        <div class="shop-item-info">
          <strong>${item.name}</strong>
          <span>${item.desc}</span>
        </div>
        <button type="button" class="btn btn-secondary shop-buy-btn" ${disabled ? "disabled" : ""}>
          ${item.cost} pts
        </button>
      `;
      div.querySelector("button").addEventListener("click", () => buyItem(item));
      list.appendChild(div);
    });
  }

  function buyItem(item) {
    if (state.points < item.cost) return;
    state.points -= item.cost;
    playTone("cash");

    if (item.type === "audacity") state.audacity = clamp(state.audacity + item.value);
    else if (item.type === "cred") state.cred = clamp(state.cred + item.value);
    else if (item.type === "comfort") state.comfort = clamp(state.comfort + item.value);
    else state.buffs.push(item);

    addLog(`🛒 Achat : ${item.name} (-${item.cost} pts).`);
    updateHUD();
    if (!state.turnResolved) renderChoices();
  }

  function unlockTrophy(id) {
    if (state.unlockedTrophies.has(id)) return;
    state.unlockedTrophies.add(id);
    const t = TROPHIES.find((x) => x.id === id);
    if (t) addLog(`🏆 Succès débloqué : ${t.name} !`);
    renderTrophies();
  }

  function renderTrophies() {
    const list = $("trophies-list");
    list.innerHTML = "";
    TROPHIES.forEach((t) => {
      const unlocked = state.unlockedTrophies.has(t.id);
      const div = document.createElement("div");
      div.className = `trophy-item ${unlocked ? "unlocked" : ""}`;
      div.innerHTML = `
        <span class="t-icon">${unlocked ? t.icon : "🔒"}</span>
        <div>
          <strong>${t.name}</strong>
          <span>${t.desc}</span>
        </div>
      `;
      list.appendChild(div);
    });
  }

  function addLog(text) {
    const ul = $("game-log");
    const li = document.createElement("li");
    li.textContent = text;
    ul.prepend(li);
  }

  function generateRandomExcuse() {
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const msg = `« ${pick(PIPOTEUR_PARTS.intro)} ${pick(PIPOTEUR_PARTS.reason)}, ${pick(PIPOTEUR_PARTS.outro)} »`;
    $("generated-excuse").textContent = msg;
    playTone("click");
  }

  // Event Listeners
  function bindEvents() {
    // Password toggle
    $("toggle-password").addEventListener("click", () => {
      const inp = $("input-password");
      inp.type = inp.type === "password" ? "text" : "password";
    });

    // Password submit
    $("form-password").addEventListener("submit", (e) => {
      e.preventDefault();
      const val = $("input-password").value.trim();
      const err = $("password-error");
      if (val === "2027") {
        err.classList.add("hidden");
        localStorage.setItem(STORAGE_KEYS.AUTH, "true");
        playTone("success");
        const savedName = localStorage.getItem(STORAGE_KEYS.NAME);
        if (savedName) {
          $("input-name").value = savedName;
        }
        showScreen("screen-name");
      } else {
        playTone("fail");
        err.textContent = "Mot de passe incorrect. Indice : l'année du grand courage (2027).";
        err.classList.remove("hidden");
        $("input-password").focus();
      }
    });

    // Name & Setup submit
    $("form-name").addEventListener("submit", (e) => {
      e.preventDefault();
      const rawName = $("input-name").value.trim();
      if (!rawName) return;
      state.name = rawName;
      localStorage.setItem(STORAGE_KEYS.NAME, rawName);
      playTone("success");
      startNewGame();
    });

    // Difficulty & Mode
    setupSegmented("difficulty-selector", "data-diff", (val) => {
      state.difficulty = val;
    });
    setupSegmented("mode-selector", "data-mode", (val) => {
      state.mode = val;
    });

    // Tabs
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-tab");
        document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        document.querySelectorAll(".tab-panel").forEach((p) => p.classList.add("hidden"));
        $(`tab-${target}`).classList.remove("hidden");
        playTone("click");
      });
    });

    $("btn-next-turn").addEventListener("click", nextTurn);

    $("btn-reroll").addEventListener("click", () => {
      if (state.points < 10 || state.turnResolved) return;
      state.points -= 10;
      playTone("click");
      pickChoices();
      updateHUD();
    });

    $("btn-generate-excuse").addEventListener("click", generateRandomExcuse);

    // Unlock Web Audio on first user interaction
    const unlockAudioOnce = () => {
      ensureAudio();
      if (state.musicOn) startMusic();
      document.removeEventListener("pointerdown", unlockAudioOnce);
      document.removeEventListener("keydown", unlockAudioOnce);
    };
    document.addEventListener("pointerdown", unlockAudioOnce);
    document.addEventListener("keydown", unlockAudioOnce);

    // Topbar buttons
    $("btn-music").addEventListener("click", () => {
      state.musicOn = !state.musicOn;
      $("btn-music").textContent = state.musicOn ? "🎵" : "🔇";
      $("btn-music").style.opacity = state.musicOn ? "1" : "0.6";
      if (state.musicOn) {
        ensureAudio();
        startMusic();
        playTone("click");
      } else {
        stopMusic();
      }
    });

    $("btn-theme").addEventListener("click", () => {
      applyTheme(state.theme === "pyjama" ? "corporate" : "pyjama");
      playTone("click");
    });

    $("btn-sound").addEventListener("click", () => {
      state.soundOn = !state.soundOn;
      $("btn-sound").textContent = state.soundOn ? "🔊" : "🔇";
      if (state.soundOn) playTone("click");
    });

    $("btn-options").addEventListener("click", () => {
      $("opt-name").value = state.name || localStorage.getItem(STORAGE_KEYS.NAME) || "";
      renderSavedStats();
      $("modal-options").classList.remove("hidden");
    });

    $("btn-close-options").addEventListener("click", () => {
      $("modal-options").classList.add("hidden");
    });
    document.querySelector(".modal-backdrop").addEventListener("click", () => {
      $("modal-options").classList.add("hidden");
    });

    $("btn-save-name").addEventListener("click", () => {
      const n = $("opt-name").value.trim();
      if (!n) return;
      state.name = n;
      localStorage.setItem(STORAGE_KEYS.NAME, n);
      $("input-name").value = n;
      updateTitleDisplays();
      playTone("success");
      $("modal-options").classList.add("hidden");
    });

    $("btn-restart-run").addEventListener("click", () => {
      $("modal-options").classList.add("hidden");
      if (state.name) startNewGame();
      else showScreen("screen-name");
    });

    $("btn-reset-all").addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEYS.AUTH);
      localStorage.removeItem(STORAGE_KEYS.NAME);
      localStorage.removeItem(STORAGE_KEYS.STATS);
      state.name = "";
      $("input-password").value = "";
      $("input-name").value = "";
      $("modal-options").classList.add("hidden");
      document.title = "Courage pour 2027 — Portail Télétravail";
      showScreen("screen-password");
    });

    // End screen buttons
    $("btn-play-again").addEventListener("click", () => {
      startNewGame();
    });

    $("btn-switch-infinite").addEventListener("click", () => {
      state.mode = "infinite";
      startNewGame();
    });

    $("btn-change-profile").addEventListener("click", () => {
      showScreen("screen-name");
    });
  }

  // Boot
  function init() {
    const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || "corporate";
    applyTheme(savedTheme);
    renderArchetypes();
    bindEvents();

    const isAuthed = localStorage.getItem(STORAGE_KEYS.AUTH) === "true";
    const savedName = localStorage.getItem(STORAGE_KEYS.NAME);

    if (isAuthed) {
      if (savedName) {
        $("input-name").value = savedName;
        state.name = savedName;
      }
      showScreen("screen-name");
    } else {
      showScreen("screen-password");
    }
  }

  init();
})();
