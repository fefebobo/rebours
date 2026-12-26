// Données des cartes et énigmes — Nonno Luigi-san

const GAME_DATA = {
  startCard: 1,
  // Combinaisons valides : "blue+red" (trié ou direct) -> résultat
  combinations: {
    '12+14': {
      result: 26,
      discard: [12, 14],
      message: 'Crac ! Le couteau Tagliagrana fend la meule de Parmesan en deux !'
    },
    '25+26': {
      result: 51,
      discard: [1, 25, 26],
      message: 'Clic ! La clé en bambou ouvre le cadenas de la vitrine réfrigérée !'
    },
    '19+44': {
      result: 63,
      discard: [19, 44, 33],
      message: 'Mamma mia ! Sugoi ! Ce gelato est divin... et vous voyez le fond du pot !'
    }
  },
  // Codes jaunes : cardId -> { code, result, message }
  codes: {
    40: {
      code: '4385',
      result: 99,
      message: 'BIP BIP ! La porte blindée se déverrouille ! Vous êtes libres !'
    }
  },
  // Machine verte (carte 33)
  machine: {
    cardId: 33,
    solution: { temp: -12, speed: 2, time: 15 },
    result: 44,
    message: 'La turbine s’arrête dans un doux ronronnement... Le Gelato Parmigiano-Matcha est prêt !'
  },
  cards: {
    1: {
      id: 1,
      type: 'grey',
      typeLabel: 'Lieu',
      title: "L'Atelier de Nonno Luigi",
      text: "La porte blindée (40) est verrouillée. Fouillez l'atelier du regard : repérez les numéros cachés sur l'illustration et prenez les cartes correspondantes.",
      hiddenNumbers: [7, 12, 25, 40],
      hints: [
        "Observez bien l'estampe japonaise au mur, la meule de fromage sur le comptoir, le cadenas du présentoir et la porte blindée.",
        "Il y a 4 numéros cachés dans cette pièce : 7, 12, 25 et 40. Cliquez directement dessus ou tapez-les dans « Prendre » !"
      ],
      svg: `
        <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="260" fill="#f7ebd9"/>
          <!-- Sol carrelé italien -->
          <rect x="0" y="190" width="400" height="70" fill="#d9c3a3"/>
          <line x1="0" y1="225" x2="400" y2="225" stroke="#c2a882" stroke-width="2"/>
          <!-- Estampe japonaise au mur -->
          <g class="hidden-hotspot" data-card="7">
            <rect x="30" y="25" width="95" height="75" fill="#fffdf7" stroke="#5c4033" stroke-width="4" rx="3"/>
            <path d="M40 88 L72 45 L105 88 Z" fill="#3b5998"/>
            <path d="M62 58 L72 45 L82 58 L76 55 L72 60 L68 55 Z" fill="#ffffff"/>
            <circle cx="102" cy="42" r="9" fill="#d64045"/>
            <text x="43" y="42" font-size="11" font-weight="800" fill="#5c4033" opacity="0.85">7</text>
          </g>
          <!-- Porte blindée avec digicode -->
          <g class="hidden-hotspot" data-card="40">
            <rect x="295" y="35" width="80" height="155" fill="#64748b" stroke="#334155" stroke-width="4" rx="4"/>
            <circle cx="310" cy="115" r="5" fill="#cbd5e1"/>
            <rect x="268" y="95" width="22" height="32" fill="#eab308" stroke="#854d0e" stroke-width="2" rx="3"/>
            <text x="279" y="116" text-anchor="middle" font-size="11" font-weight="800" fill="#422006">40</text>
          </g>
          <!-- Comptoir en bois -->
          <rect x="20" y="150" width="245" height="45" fill="#8b5a2b" rx="4"/>
          <rect x="15" y="144" width="255" height="10" fill="#a47148" rx="3"/>
          <!-- Meule de Parmesan -->
          <g class="hidden-hotspot" data-card="12">
            <ellipse cx="75" cy="136" rx="42" ry="14" fill="#e6b84d" stroke="#b48327" stroke-width="2"/>
            <rect x="33" y="112" width="84" height="24" fill="#eab308" stroke="#b48327" stroke-width="2"/>
            <ellipse cx="75" cy="112" rx="42" ry="14" fill="#fde047" stroke="#b48327" stroke-width="2"/>
            <text x="75" y="130" text-anchor="middle" font-size="12" font-weight="800" fill="#713f12">12</text>
          </g>
          <!-- Vitrine à Gelato + cadenas -->
          <g class="hidden-hotspot" data-card="25">
            <rect x="145" y="102" width="105" height="42" fill="#bae6fd" stroke="#0284c7" stroke-width="3" rx="4"/>
            <circle cx="170" cy="128" r="10" fill="#84cc16"/>
            <circle cx="195" cy="128" r="10" fill="#fde047"/>
            <circle cx="220" cy="128" r="10" fill="#f43f5e"/>
            <rect x="188" y="132" width="20" height="18" fill="#dc2626" rx="3"/>
            <path d="M192 132 V125 A6 6 0 0 1 204 125 V132" fill="none" stroke="#991b1b" stroke-width="3"/>
            <text x="198" y="145" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">25</text>
          </g>
        </svg>
      `
    },

    7: {
      id: 7,
      type: 'grey',
      typeLabel: 'Indice',
      title: 'Estampe de Kyoto & Haïku',
      text: "« Sous les 3 lanternes du Fuji, la turbine gèle à l'âge du Parmesan en négatif divisé par 3. » Un chiffre est gravé sur le cadre en bois.",
      hiddenNumbers: [14],
      hints: [
        "Regardez le coin inférieur droit du cadre en bois de l'estampe : un numéro rouge y est caché.",
        "Le numéro caché est 14. Notez aussi les 3 lanternes rouges (symbole Mont Fuji = 3) et la formule de température pour plus tard !"
      ],
      svg: `
        <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="260" fill="#3d2b1f"/>
          <rect x="20" y="20" width="360" height="220" fill="#fff8eb" stroke="#8b5a2b" stroke-width="6"/>
          <!-- Mont Fuji -->
          <path d="M70 185 L180 60 L290 185 Z" fill="#264653"/>
          <path d="M148 96 L180 60 L212 96 L195 88 L180 100 L165 88 Z" fill="#ffffff"/>
          <circle cx="315" cy="65" r="22" fill="#e63946"/>
          <!-- 3 Lanternes japonaises -->
          <g fill="#dc2626" stroke="#7f1d1d" stroke-width="2">
            <ellipse cx="95" cy="145" rx="14" ry="18"/>
            <ellipse cx="145" cy="145" rx="14" ry="18"/>
            <ellipse cx="195" cy="145" rx="14" ry="18"/>
          </g>
          <text x="145" y="210" text-anchor="middle" font-size="13" font-weight="700" fill="#264653">🗻 = 3 lanternes</text>
          <!-- Numéro caché 14 sur le cadre -->
          <g class="hidden-hotspot" data-card="14">
            <rect x="332" y="208" width="38" height="24" fill="#5c4033" rx="4"/>
            <text x="351" y="225" text-anchor="middle" font-size="14" font-weight="800" fill="#fca5a5">14</text>
          </g>
        </svg>
      `
    },

    12: {
      id: 12,
      type: 'blue',
      typeLabel: 'Objet',
      title: 'Meule de Parmigiano Reggiano',
      text: "Une imposante meule de Parmigiano Reggiano DOP. Sa croûte est dure comme de la pierre : impossible de l'ouvrir à mains nues.",
      hints: [
        "Vous avez besoin d'un outil rouge tranchant pour fendre cette meule.",
        "Combinez la carte Bleue 12 avec la carte Rouge 14 (Couteau Tagliagrana) : 12 + 14 = 26."
      ],
      svg: `
        <svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="220" fill="#eff6ff"/>
          <ellipse cx="200" cy="145" rx="115" ry="36" fill="#ca8a04"/>
          <rect x="85" y="85" width="230" height="60" fill="#eab308"/>
          <ellipse cx="200" cy="85" rx="115" ry="36" fill="#fde047" stroke="#ca8a04" stroke-width="3"/>
          <text x="200" y="92" text-anchor="middle" font-size="16" font-weight="800" fill="#854d0e">PARMIGIANO REGGIANO</text>
        </svg>
      `
    },

    14: {
      id: 14,
      type: 'red',
      typeLabel: 'Outil',
      title: 'Couteau Tagliagrana de Sakai',
      text: "Un authentique couteau à parmesan en forme d'amande, forgé au Japon. Idéal pour fendre une meule !",
      hints: [
        "Ce couteau sert à ouvrir la meule de Parmesan.",
        "Combinez Bleue 12 + Rouge 14 = 26."
      ],
      svg: `
        <svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="220" fill="#fef2f2"/>
          <!-- Manche en bois -->
          <ellipse cx="120" cy="110" rx="55" ry="26" fill="#7c2d12"/>
          <!-- Lame en amande -->
          <path d="M170 110 Q235 65 320 110 Q235 155 170 110 Z" fill="#cbd5e1" stroke="#475569" stroke-width="3"/>
          <text x="235" y="115" text-anchor="middle" font-size="12" font-weight="800" fill="#334155">堺 SAKAI</text>
        </svg>
      `
    },

    26: {
      id: 26,
      type: 'blue',
      typeLabel: 'Objet',
      title: 'Cœur de Parmesan & Clé Bambou',
      text: "À l'intérieur de la meule se cachait une petite clé en bambou japonais ! Où peut-elle bien servir ?",
      hints: [
        "Cherchez un cadenas (carte Rouge) dans l'atelier.",
        "Combinez Bleue 26 + Rouge 25 (Cadenas du Présentoir) = 51."
      ],
      svg: `
        <svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="220" fill="#eff6ff"/>
          <!-- Quartier de parmesan -->
          <polygon points="70,155 210,70 250,155" fill="#fde047" stroke="#ca8a04" stroke-width="3"/>
          <!-- Clé en bambou -->
          <rect x="215" y="105" width="95" height="12" rx="5" fill="#84cc16" stroke="#3f6212" stroke-width="2"/>
          <circle cx="215" cy="111" r="18" fill="none" stroke="#3f6212" stroke-width="6"/>
          <rect x="285" y="117" width="8" height="16" fill="#84cc16" stroke="#3f6212" stroke-width="2"/>
          <rect x="299" y="117" width="8" height="12" fill="#84cc16" stroke="#3f6212" stroke-width="2"/>
        </svg>
      `
    },

    25: {
      id: 25,
      type: 'red',
      typeLabel: 'Mécanisme',
      title: 'Cadenas du Présentoir à Gelato',
      text: "Un cadenas rouge verrouille la vitrine réfrigérée. Sa serrure est taillée pour une clé en bambou.",
      hints: [
        "Vous avez besoin d'une clé en bambou (carte Bleue) trouvée dans le fromage.",
        "Combinez Bleue 26 + Rouge 25 = 51."
      ],
      svg: `
        <svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="220" fill="#fef2f2"/>
          <path d="M155 95 V65 A45 45 0 0 1 245 65 V95" fill="none" stroke="#64748b" stroke-width="14"/>
          <rect x="135" y="95" width="130" height="90" rx="14" fill="#dc2626" stroke="#991b1b" stroke-width="3"/>
          <circle cx="200" cy="135" r="12" fill="#450a0a"/>
          <rect x="195" y="140" width="10" height="24" fill="#450a0a"/>
        </svg>
      `
    },

    51: {
      id: 51,
      type: 'grey',
      typeLabel: 'Lieu',
      title: 'La Vitrine Réfrigérée Ouverte',
      text: "La vitrine s'ouvre ! Vous récupérez les cartes 28, 30 et 33. Un petit objet brille encore dans le bac à glaçons...",
      autoReveal: [28, 30, 33],
      hiddenNumbers: [19],
      hints: [
        "Regardez dans le bac à glaçons en bas à droite de la vitrine : un numéro rouge s'y cache.",
        "Le numéro caché est 19 (Cuillère en nacre)."
      ],
      svg: `
        <svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="240" fill="#e0f2fe"/>
          <rect x="25" y="25" width="350" height="190" rx="12" fill="#ffffff" stroke="#0284c7" stroke-width="4"/>
          <!-- Bacs -->
          <rect x="45" y="45" width="90" height="65" rx="6" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
          <text x="90" y="83" text-anchor="middle" font-size="15" font-weight="800" fill="#854d0e">28</text>
          <rect x="155" y="45" width="90" height="65" rx="6" fill="#bbf7d0" stroke="#16a34a" stroke-width="2"/>
          <text x="200" y="83" text-anchor="middle" font-size="15" font-weight="800" fill="#166534">30</text>
          <rect x="265" y="45" width="90" height="65" rx="6" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>
          <text x="310" y="83" text-anchor="middle" font-size="15" font-weight="800" fill="#14532d">33</text>
          <!-- Bac à glaçons avec 19 caché -->
          <rect x="45" y="130" width="310" height="65" rx="8" fill="#bae6fd"/>
          <g class="hidden-hotspot" data-card="19">
            <rect x="285" y="148" width="52" height="30" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
            <text x="311" y="168" text-anchor="middle" font-size="14" font-weight="800" fill="#b91c1c">19</text>
          </g>
        </svg>
      `
    },

    28: {
      id: 28,
      type: 'blue',
      typeLabel: 'Ingrédient',
      title: 'Copeaux de Parmigiano 36 mois',
      text: "Affinage : 36 mois. Le sceau officiel DOP indique le chiffre 4 (🧀 = 4).",
      hints: [
        "L'affinage de 36 mois sert à calculer la température de la machine (carte 7 : -36 / 3 = -12°C).",
        "Le sceau DOP N° 4 donne le premier chiffre du digicode final : 🧀 = 4."
      ],
      svg: `
        <svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="220" fill="#eff6ff"/>
          <circle cx="145" cy="110" r="60" fill="#fef08a" stroke="#ca8a04" stroke-width="3"/>
          <text x="145" y="105" text-anchor="middle" font-size="16" font-weight="800" fill="#854d0e">AFFINAGE</text>
          <text x="145" y="128" text-anchor="middle" font-size="20" font-weight="800" fill="#854d0e">36 MOIS</text>
          <circle cx="290" cy="110" r="42" fill="#dc2626"/>
          <text x="290" y="102" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">🧀 DOP</text>
          <text x="290" y="128" text-anchor="middle" font-size="24" font-weight="800" fill="#fde047">4</text>
        </svg>
      `
    },

    30: {
      id: 30,
      type: 'blue',
      typeLabel: 'Ingrédient',
      title: "Matcha Cérémoniel d'Uji",
      text: "Notice au dos : « Pour préserver l'umami du Matcha, turbinez à Vitesse 2 (Lente) pendant 15 min. » Sceau de Kyoto : 🍵 = 5.",
      hints: [
        "Cette boîte vous donne deux réglages pour la Turbine (carte 33) : Vitesse 2 (Lente) et 15 min.",
        "Le sceau de Kyoto donne le dernier chiffre du digicode final : 🍵 = 5."
      ],
      svg: `
        <svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="220" fill="#eff6ff"/>
          <rect x="75" y="45" width="130" height="130" rx="14" fill="#4d7c0f" stroke="#365314" stroke-width="3"/>
          <text x="140" y="95" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">MATCHA UJI</text>
          <text x="140" y="122" text-anchor="middle" font-size="13" font-weight="700" fill="#ecfccb">Vitesse : 2 (Lente)</text>
          <text x="140" y="144" text-anchor="middle" font-size="13" font-weight="700" fill="#ecfccb">Durée : 15 min</text>
          <circle cx="295" cy="110" r="42" fill="#264653"/>
          <text x="295" y="102" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">🍵 KYOTO</text>
          <text x="295" y="128" text-anchor="middle" font-size="24" font-weight="800" fill="#86efac">5</text>
        </svg>
      `
    },

    33: {
      id: 33,
      type: 'green',
      typeLabel: 'Machine',
      title: 'Turbine Gelato-Matic Kyoto-Parma',
      text: "La turbine attend vos réglages (Température, Vitesse, Durée) pour créer le Gelato Parmigiano-Matcha !",
      hints: [
        "Température (carte 7 + carte 28) : l'âge du Parmesan (36 mois) en négatif divisé par 3 = -12°C.",
        "Vitesse et Durée (carte 30) : Vitesse 2 (Lente) et 15 min. Réglez -12°C, Vitesse 2, 15 min !"
      ],
      svg: `
        <svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="220" fill="#f0fdf4"/>
          <rect x="95" y="30" width="210" height="160" rx="16" fill="#16a34a" stroke="#14532d" stroke-width="4"/>
          <rect x="120" y="50" width="160" height="45" rx="6" fill="#052e16"/>
          <text x="200" y="78" text-anchor="middle" font-size="15" font-weight="800" fill="#4ade80">GELATO-MATIC</text>
          <circle cx="150" cy="140" r="22" fill="#dcfce7" stroke="#14532d" stroke-width="3"/>
          <circle cx="200" cy="140" r="22" fill="#dcfce7" stroke="#14532d" stroke-width="3"/>
          <circle cx="250" cy="140" r="22" fill="#dcfce7" stroke="#14532d" stroke-width="3"/>
        </svg>
      `
    },

    44: {
      id: 44,
      type: 'blue',
      typeLabel: 'Objet',
      title: 'Pot de Gelato Parmigiano-Matcha',
      text: "Un gelato vert émeraude parsemé de cristaux dorés ! Mais il faut le déguster avec un ustensile adapté pour voir ce qui se cache au fond.",
      hints: [
        "Cherchez une cuillère (carte Rouge) cachée dans la vitrine réfrigérée (carte 51).",
        "Combinez Bleue 44 + Rouge 19 (Cuillère en nacre) = 63."
      ],
      svg: `
        <svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="220" fill="#eff6ff"/>
          <path d="M135 110 L155 185 H245 L265 110 Z" fill="#f97316" stroke="#9a3412" stroke-width="3"/>
          <circle cx="180" cy="95" r="32" fill="#65a30d"/>
          <circle cx="222" cy="95" r="32" fill="#fde047"/>
          <circle cx="200" cy="70" r="28" fill="#84cc16"/>
        </svg>
      `
    },

    19: {
      id: 19,
      type: 'red',
      typeLabel: 'Outil',
      title: 'Cuillère en Nacre',
      text: "Une délicate cuillère en nacre, la seule qui n'altère ni le goût du parmesan, ni celui du matcha.",
      hints: [
        "Utilisez cette cuillère pour déguster le gelato que vous venez de turbiner.",
        "Combinez Bleue 44 + Rouge 19 = 63."
      ],
      svg: `
        <svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="220" fill="#fef2f2"/>
          <rect x="90" y="102" width="160" height="16" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="3"/>
          <ellipse cx="275" cy="110" rx="45" ry="26" fill="#f1f5f9" stroke="#94a3b8" stroke-width="3"/>
        </svg>
      `
    },

    63: {
      id: 63,
      type: 'blue',
      typeLabel: 'Indice',
      title: 'Fond du Pot Dégusté',
      text: "Mamma mia ! Le meilleur gelato du monde ! Au fond du pot vide est gravé le chiffre 8 (🍨 = 8).",
      hints: [
        "Vous avez maintenant les 4 chiffres du digicode de la porte blindée (carte 40) !",
        "Entrez 4385 sur le digicode de la carte 40."
      ],
      svg: `
        <svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="220" fill="#eff6ff"/>
          <circle cx="200" cy="110" r="70" fill="#fed7aa" stroke="#ea580c" stroke-width="4"/>
          <circle cx="200" cy="110" r="48" fill="#fff7ed" stroke="#fb923c" stroke-width="2"/>
          <text x="200" y="95" text-anchor="middle" font-size="14" font-weight="800" fill="#9a3412">🍨 GELATO</text>
          <text x="200" y="132" text-anchor="middle" font-size="30" font-weight="800" fill="#c2410c">8</text>
        </svg>
      `
    },

    40: {
      id: 40,
      type: 'yellow',
      typeLabel: 'Code',
      title: 'Digicode de la Porte Blindée',
      text: "Entrez le code à 4 chiffres correspondant à l'ordre des symboles : [ 🧀  🗻  🍨  🍵 ].",
      hints: [
        "🧀 = sceau du Parmesan (carte 28), 🗻 = lanternes du Fuji (carte 7), 🍨 = fond du pot de Gelato (carte 63), 🍵 = sceau du Matcha (carte 30).",
        "Le code à 4 chiffres est : 4385."
      ],
      svg: `
        <svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="220" fill="#fffbeb"/>
          <rect x="65" y="45" width="270" height="130" rx="16" fill="#1e293b" stroke="#d97706" stroke-width="4"/>
          <text x="200" y="95" text-anchor="middle" font-size="28">🧀  🗻  🍨  🍵</text>
          <text x="200" y="142" text-anchor="middle" font-size="22" font-weight="800" fill="#fbbf24">_  _  _  _</text>
        </svg>
      `
    },

    99: {
      id: 99,
      type: 'grey',
      typeLabel: 'Victoire',
      title: 'La Porte S’ouvre !',
      text: "Félicitations ! Vous sortez de l'atelier avec le légendaire Gelato Parmigiano-Matcha avant la fonte des congélateurs !",
      hints: [],
      svg: `
        <svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="220" fill="#ecfdf5"/>
          <text x="200" y="95" text-anchor="middle" font-size="48">🇮🇹 🍨 🇯🇵</text>
          <text x="200" y="150" text-anchor="middle" font-size="20" font-weight="800" fill="#15803d">BRAVO ! SUGOI !</text>
        </svg>
      `
    }
  }
};
