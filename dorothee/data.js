// Thèmes & dictionnaires de mots pour la machine à sous de Dorothée 2027
// Structure en 5 rouleaux pour former des slogans drôles et rythmés :
// [1: Ouverture/Sujet] [2: Verbe/Action] [3: Liaison] [4: Déterminant/Adjectif] [5: Cible/Punchline (personnalisable)]

window.SLOGAN_THEMES = {
  corporate: {
    id: "corporate",
    name: "Corporate",
    icon: "💼",
    desc: "Start-up nation, KPI & café tiède",
    reels: [
      ["2027 :", "Toujours", "Osez", "Cap sur", "Ensemble,", "Priorité :", "En 2027,", "Objectif :"],
      ["scaler", "pivoter", "disrupter", "aligner", "synergiser", "bullshiter", "optimiser", "facturer"],
      ["sans", "avec", "malgré", "avant", "grâce à", "pendant", "sous", "pour"],
      ["zéro", "plein de", "un max de", "notre", "votre", "trop de", "le dernier", "du"],
      ["burn-out", "KPI", "PowerPoint", "café tiède", "brainstorming", "budget", "télétravail", "LinkedIn"]
    ]
  },
  grivois: {
    id: "grivois",
    name: "Grivois",
    icon: "🌶️",
    desc: "Coquin, espiègle & double sens",
    reels: [
      ["2027,", "Ce soir,", "Toujours", "Osez", "Jamais", "Chérie,", "En 2027,", "Promis,"],
      ["succomber", "rougir", "frissonner", "taquiner", "croquer", "déboutonner", "chavirer", "murmurer"],
      ["sous", "avec", "sans", "contre", "malgré", "jusqu'à", "dans", "pour"],
      ["un petit", "mon", "trop de", "zéro", "la", "ce", "plein de", "votre"],
      ["péché", "bisou", "velours", "mystère", "caprice", "décolleté", "frisson", "tabou"]
    ]
  },
  popculture: {
    id: "popculture",
    name: "Pop Culture",
    icon: "🎬",
    desc: "Séries, mèmes & références cultes",
    reels: [
      ["2027,", "Wesh,", "Bref,", "Spoiler :", "En 2027,", "Mode", "Team", "Alerte :"],
      ["binge-watcher", "ghosting", "flexer", "liker", "survivre", "troller", "slayer", "zapper"],
      ["comme", "sans", "avec", "malgré", "devant", "après", "contre", "sous"],
      ["un vieux", "du", "mon", "le", "trop de", "zéro", "plein de", "ce"],
      ["Netflix", "dramas", "Pokémon", "mème", "playlist", "TikTok", "pop-corn", "multivers"]
    ]
  },
  comptoir: {
    id: "comptoir",
    name: "Comptoir & Apéro",
    icon: "🍷",
    desc: "Sagesse absurde du bistrot",
    reels: [
      ["2027,", "À l'apéro,", "Franchement,", "Jamais", "Toujours", "Écoute,", "En 2027,", "Verdict :"],
      ["trinquer", "refaire", "oublier", "philosopher", "digérer", "commander", "assumer", "chanter"],
      ["avec", "sans", "avant", "malgré", "après", "pour", "autour de", "contre"],
      ["un bon", "deux", "trop de", "zéro", "le", "mon", "plein de", "du"],
      ["rosé", "saucisson", "demi", "ricard", "fromage", "bistrot", "lendemain", "coude"]
    ]
  },
  paillettes: {
    id: "paillettes",
    name: "Paillettes & Drama",
    icon: "✨",
    desc: "Divin, astro & rose rouge",
    reels: [
      ["2027,", "Reine,", "Brille", "En 2027,", "Toujours", "Ose", "Divine,", "Manifeste"],
      ["rayonner", "charmer", "conquérir", "enflammer", "sublimer", "danser", "séduire", "triompher"],
      ["avec", "sous", "sans", "malgré", "comme", "dans", "pour", "sur"],
      ["une belle", "plein de", "zéro", "mon", "ta", "trop de", "cette", "la"],
      ["rose rouge", "paillettes", "couronne", "aura", "Mercure", "talons", "champagne", "légende"]
    ]
  },
  mix: {
    id: "mix",
    name: "Mix Total",
    icon: "🎲",
    desc: "Mélange explosif de tous les thèmes",
    reels: null // Construit dynamiquement à partir des autres thèmes
  }
};

window.CUSTOM_WORD_PRESETS = [
  "rosé",
  "café",
  "paillettes",
  "patron",
  "chat",
  "vacances",
  "rose rouge",
  "chocolat",
  "sieste",
  "2027"
];
