/**
 * Moteur conversationnel de Sébastien ("Seb")
 * Ligne politique inspirée des propositions présidentielles de Philippe Poutou (NPA).
 */

const SEB_TOPICS = [
  {
    id: 'salaires',
    emoji: '💶',
    label: 'Salaires & pouvoir d’achat',
    prompt: 'Tu proposes quoi pour les salaires et le pouvoir d’achat ?',
    keywords: [
      'salaire', 'salaires', 'smic', 'pouvoir d achat', 'inflation', 'prix',
      'cher', 'augmentation', 'payer', 'paie', 'remuneration', 'vie chere', 'courses'
    ],
    responses: [
      `Franchement, le cœur du problème c’est qu’on bosse de plus en plus dur pendant que les actionnaires se gavent.

Pour moi, il faut passer le SMIC à au moins 1 800 € net par mois, tout de suite, et surtout rétablir l’échelle mobile des salaires : dès que les prix augmentent, les salaires et les pensions suivent automatiquement. On ne peut plus laisser les gens choisir entre se chauffer et remplir le frigo.`,
      `On va pas se mentir : les « primes » ponctuelles, c’est de la poudre aux yeux. Ce qu’il faut, c’est une vraie hausse générale des salaires, un minimum à 1 800 € net, et le blocage des prix sur les produits de première nécessité (énergie, bouffe, loyers). L’argent existe, il est juste bloqué dans les dividendes du CAC 40.`
    ],
    followUp: `Et si on te demande « mais les petites boîtes ? » : justement, on peut aider les petits commerces et artisans en arrêtant de subventionner les multinationales sans contrepartie.`
  },
  {
    id: 'travail',
    emoji: '🏭',
    label: 'Temps de travail & licenciements',
    prompt: 'Que penses-tu des 32h et des licenciements ?',
    keywords: [
      'travail', '32h', '32 heures', '35h', 'chomage', 'licenciement', 'licencier',
      'usine', 'patron', 'entreprise', 'boite', 'emploi', 'boulot', 'greve', 'syndicat'
    ],
    responses: [
      `C’est simple : il faut travailler moins pour que tout le monde travaille, et vivre mieux. Passage aux 32 heures par semaine — voire moins — sans aucune baisse de salaire !

Et surtout : interdiction pure et simple des licenciements dans les entreprises qui font des bénéfices. Si un patron veut fermer une usine rentable ou délocaliser pour faire plus de marge, on réquisitionne la boîte et on la met sous contrôle des travailleurs.`,
      `Regarde ce qui se passe dans l’industrie : on presse les salariés comme des citrons, et dès que la rentabilité baisse d’un point, on ferme. Moi je suis pour l’interdiction des licenciements boursiers, le partage du temps de travail avec la semaine de 32h, et le contrôle ouvrier sur les comptes des entreprises.`
    ],
    followUp: `Tu veux qu’on parle de la façon dont les salariés peuvent reprendre la main sur leur outil de travail ?`
  },
  {
    id: 'retraites',
    emoji: '✊',
    label: 'Retraites',
    prompt: 'Quelle est ta position sur les retraites ?',
    keywords: [
      'retraite', 'retraites', '60 ans', '64 ans', 'pension', 'penibilite',
      'vieux', 'senior', 'cotisation', 'annuite'
    ],
    responses: [
      `La réforme des retraites, c’est une arnaque totale. Passer à 64 ans, c’est voler des années de vie en bonne santé aux travailleurs, surtout à ceux qui ont les boulots les plus durs.

Il faut abroger tout ça immédiatement : retour à la retraite à 60 ans à taux plein pour tout le monde, et même 55 ans pour les métiers pénibles. Et aucune pension en dessous du SMIC revalorisé !`,
      `Attends, on produit plus de richesses qu’il y a 40 ans, et on voudrait nous faire croire qu’on doit bosser jusqu’à la tombe ? Non ! Retraite à 60 ans à taux plein, prise en compte réelle de la pénibilité, et financement en augmentant les cotisations patronales et les salaires.`
    ],
    followUp: `Si on te sort l’argument « y’a plus d’argent dans les caisses », rappelle-leur que les exonérations de cotisations offertes aux grandes entreprises se comptent en dizaines de milliards.`
  },
  {
    id: 'economie',
    emoji: '🏦',
    label: 'Banques, capital & milliardaires',
    prompt: 'Que faire des grandes banques et des milliardaires ?',
    keywords: [
      'banque', 'banques', 'milliardaire', 'riche', 'riches', 'capital', 'capitalisme',
      'cac 40', 'dividende', 'expropriation', 'nationalisation', 'impot', 'taxe', 'bernard arnault',
      'bollore', 'patronat', 'economie', 'argent', 'financer', 'financement'
    ],
    responses: [
      `Il faut arrêter de tourner autour du pot : le capitalisme est incompatible avec la justice sociale et l’écologie.

On doit exproprier sans indemnité les grandes banques — pour créer un vrai pôle public du crédit — ainsi que les grands groupes stratégiques (énergie, transports, pharmacie). Pas pour faire du capitalisme d’État bureaucratique, mais pour les placer sous le contrôle direct des travailleurs et des usagers.`,
      `Quand on nous demande « mais où vous trouvez l’argent ? », la blague ! Les milliardaires français ont vu leur fortune exploser ces dernières années. Entre l’évasion fiscale, les superprofits et les cadeaux publics aux grands groupes, le pognon est là. Il faut juste aller le reprendre là où il est : dans les coffres du capital.`
    ],
    followUp: `En gros : nos vies valent plus que leurs profits. Ça résume pas mal le truc, non ?`
  },
  {
    id: 'ecologie',
    emoji: '🌱',
    label: 'Écologie & énergie',
    prompt: 'C’est quoi ton programme pour l’écologie et l’énergie ?',
    keywords: [
      'ecologie', 'ecolo', 'climat', 'rechauffement', 'nucleaire', 'energie',
      'renouvelable', 'petrole', 'gaz', 'agriculture', 'viande', 'elevage',
      'isolation', 'logement passoire', 'planete', 'vert'
    ],
    responses: [
      `L’écologie sans anticapitalisme, c’est du jardinage. On ne réglera pas la crise climatique avec des petits gestes individuels pendant que TotalEnergies continue ses projets fossiles.

Il faut une planification écosocialiste : sortie du nucléaire (fermeture des vieux réacteurs) et des énergies fossiles pour aller vers 100 % de renouvelables d’ici 2050, un plan massif d’isolation des logements, et l’arrêt des productions inutiles ou nuisibles comme l’armement ou la pub intensive.`,
      `Sur l’agriculture aussi il faut tout changer : fin de l’élevage industriel, soutien massif à une agriculture paysanne et bio, et rachat de terres pour installer des jeunes en coopératives. On doit produire pour nourrir les gens, pas pour enrichir l’agro-industrie.`
    ],
    followUp: `Le vrai défi, c’est de décider collectivement ce qu’on produit, comment on le produit, et pour qui.`
  },
  {
    id: 'services_publics',
    emoji: '🏥',
    label: 'Hôpitaux, école & services publics',
    prompt: 'Comment sauver l’hôpital public et l’école ?',
    keywords: [
      'hopital', 'hopitaux', 'sante', 'medecin', 'soignant', 'ehpad', 'ecole',
      'education', 'prof', 'universite', 'service public', 'services publics',
      'medicament', 'brevet', 'vaccin'
    ],
    responses: [
      `Les services publics, on les a détruits à coups de logique comptable. À l’hôpital, on ferme des lits pendant que les soignants craquent, et dans les EHPAD privés on fait du fric sur le dos des anciens.

Il faut des embauches massives à l’hôpital et dans l’Éducation nationale, revaloriser les métiers du soin, interdire les EHPAD privés lucratifs pour du 100 % public, et lever les brevets sur les médicaments et vaccins !`,
      `La santé et l’éducation ne sont pas des marchandises. Si on arrêtait d’arroser le privé de subventions et qu’on mettait ces milliards dans des classes à 20 élèves max et des hôpitaux de proximité ouverts partout, ça changerait la vie de tout le monde.`
    ],
    followUp: `Et pareil pour la SNCF ou La Poste : on stoppe les privatisations et on remet du service public de proximité.`
  },
  {
    id: 'logement_transports',
    emoji: '🚆',
    label: 'Logement & transports',
    prompt: 'Tu proposes quoi pour le logement et les transports ?',
    keywords: [
      'logement', 'loyer', 'sdf', 'sans abri', 'expulsion', 'requisition',
      'transport', 'transports', 'train', 'bus', 'metro', 'sncf', 'voiture', 'gratuit'
    ],
    responses: [
      `C’est un scandale qu’il y ait des gens à la rue alors que des centaines de milliers de logements sont vides ou servent à la spéculation.

Il faut réquisitionner les logements vacants pour loger tout le monde, interdire les expulsions locatives sans relogement, et bloquer/baisser les loyers. Et côté mobilité : gratuité totale des transports en commun pour que tout le monde puisse bouger et lâcher la voiture !`,
      `Gratuité des transports en commun et réquisition des logements vides : ce sont des mesures de bon sens immédiat. Le droit au logement et le droit de se déplacer ne doivent pas dépendre de ton compte en banque.`
    ],
    followUp: `Tu imagines l’impact sur le pouvoir d’achat et le climat si les trains et les bus étaient gratuits et fréquents ?`
  },
  {
    id: 'police',
    emoji: '🛡️',
    label: 'Police, justice & libertés',
    prompt: 'Quel est ton point de vue sur la police et la sécurité ?',
    keywords: [
      'police', 'flic', 'bac', 'csi', 'crs', 'securite', 'violence policiere',
      'justice', 'prison', 'manifestation', 'manif', 'repression', 'desarmer'
    ],
    responses: [
      `On ne répond pas à la misère sociale par la matraque. Aujourd’hui, la police sert trop souvent à protéger les intérêts du pouvoir et à réprimer les quartiers populaires ou les manifestants.

Il faut dissoudre les brigades violentes comme la BAC ou la CSI, démilitariser le maintien de l’ordre, désarmer la police au quotidien et investir massivement dans la prévention, le social et les services publics dans les quartiers.`,
      `La vraie insécurité, c’est la précarité, le chômage, les violences faites aux femmes et le racisme. Augmenter le budget des LBD et des prisons ne règle rien. Il faut une police de proximité désarmée et contrôlée par la population.`
    ],
    followUp: `C’est un sujet qui fait hurler les plateaux télé, mais sur le terrain tout le monde sait que la répression ne résout rien.`
  },
  {
    id: 'immigration',
    emoji: '🌍',
    label: 'Immigration & sans-papiers',
    prompt: 'Quelle politique d’immigration défends-tu ?',
    keywords: [
      'immigration', 'migrant', 'migrants', 'sans papier', 'sans papiers',
      'etranger', 'frontiere', 'frontieres', 'asile', 'oqtf', 'racisme'
    ],
    responses: [
      `Moi je suis clair là-dessus : liberté de circulation et d’installation pour toutes et tous.

Les travailleurs sans-papiers font tourner des secteurs entiers (bâtiment, restauration, nettoyage) pendant qu’on les exploite et qu’on les menace d’expulsion. Il faut régulariser tous les sans-papiers, fermer les centres de rétention et garantir un accueil digne. Nos ennemis, ce ne sont pas ceux qui arrivent en bateau, ce sont ceux qui nous exploitent d’en haut.`,
      `Le gouvernement et l’extrême droite passent leur temps à pointer les immigrés du doigt pour qu’on oublie qui baisse nos salaires et casse nos retraites. Régularisation de tous les sans-papiers, égalité des droits, point barre.`
    ],
    followUp: `Diviser les travailleurs selon leurs papiers ou leur origine, c’est la vieille recette du patronat.`
  },
  {
    id: 'institutions',
    emoji: '🏛️',
    label: 'Ve République & démocratie',
    prompt: 'Que penses-tu des institutions et de la Ve République ?',
    keywords: [
      'republique', '5e', 've republique', 'democratie', 'constitution', 'constituante',
      '49.3', '49 3', 'assemblee', 'election', 'proportionnelle', 'president', 'elu', 'elus'
    ],
    responses: [
      `La Ve République, c’est une monarchie présidentielle. Un type tout seul à l’Élysée peut passer en force à coups de 49.3 contre 80 % de la population !

Il faut abolir cette Ve République, convoquer une Assemblée constituante élue à la proportionnelle intégrale, rendre les élus révocables à tout moment et plafonner leurs indemnités au niveau d’un salaire ouvrier moyen.`,
      `Tant que la politique est confisquée par des professionnels déconnectés qui touchent 7 000 balles par mois et ne risquent rien, ça ne marchera pas. Proportionnelle intégrale, droit de révocation des élus et démocratie directe dans les quartiers et les boîtes !`
    ],
    followUp: `Le pouvoir doit appartenir à celles et ceux qui font tourner le pays, pas à une caste.`
  },
  {
    id: 'international',
    emoji: '🕊️',
    label: 'International, OTAN & Europe',
    prompt: 'Quelle est ta position sur l’OTAN, l’UE et la guerre ?',
    keywords: [
      'otan', 'europe', 'ue', 'union europeenne', 'guerre', 'armee', 'nucleaire militaire',
      'arme', 'paix', 'ukraine', 'palestine', 'gaza', 'international', 'imperialisme'
    ],
    responses: [
      `À l’international, c’est solidarité avec tous les peuples et les travailleurs, jamais avec les blocs impérialistes.

La France doit sortir de l’OTAN et renoncer à l’arme nucléaire. Et face à l’Union européenne actuelle, qui n’est qu’une machine à imposer l’austérité et la concurrence libre et non faussée, on assume de rompre avec ses traités libéraux pour construire une coopération solidaire entre les peuples.`,
      `On dépense des dizaines de milliards dans les budgets militaires et l’armement pendant qu’on dit qu’il n’y a pas d’argent pour les hôpitaux. Il faut désarmer, sortir de l’OTAN et soutenir les peuples qui luttent pour leur émancipation partout dans le monde.`
    ],
    followUp: `Les guerres enrichissent les marchands d’armes et font crever les peuples.`
  },
  {
    id: 'droits',
    emoji: '🟣',
    label: 'Droits des femmes & égalité',
    prompt: 'Que proposes-tu pour les droits des femmes et contre les discriminations ?',
    keywords: [
      'femme', 'femmes', 'ivg', 'avortement', 'feminisme', 'sexisme', 'violence',
      'lgbt', 'egalite', 'discrimination', 'ecart salarial'
    ],
    responses: [
      `L’égalité réelle, ça ne peut pas rester des grands discours le 8 mars. Il faut imposer l’égalité salariale stricte femmes-hommes tout de suite, sous contrôle des salariées.

Il faut aussi mettre des moyens massifs pour lutter contre les violences sexistes et sexuelles (hébergement d’urgence, formation, justice), allonger les délais légaux pour l’IVG et défendre sans concession les droits des personnes LGBTQI+.`,
      `Les femmes sont en première ligne de la précarité, des temps partiels imposés et des métiers du soin sous-payés. Revaloriser ces métiers et imposer l’égalité des salaires, c’est une urgence sociale et féministe.`
    ],
    followUp: `Le capitalisme s’appuie toujours sur le patriarcat et les discriminations pour payer moins cher.`
  },
  {
    id: 'politique_fr',
    emoji: '📣',
    label: 'Poutou, Macron & l’extrême droite',
    prompt: 'Que penses-tu de Philippe Poutou, de Macron et du RN ?',
    keywords: [
      'poutou', 'philippe poutou', 'npa', 'macron', 'le pen', 'bardella', 'rn',
      'extreme droite', 'fachos', 'melenchon', 'lfi', 'gauche', 'vote', 'voter',
      'presidentielle', 'debat'
    ],
    responses: [
      `Philippe Poutou, c’est la voix du monde du travail qui vient dire leurs quatre vérités aux puissants directement sur les plateaux télé, sans langue de bois et sans costume-cravate. Un ouvrier de chez Ford qui rappelle que les vrais assistés, ce sont les grands patrons !

Macron, c’est le président des riches et du mépris social. Et face au RN / à l’extrême droite, il ne faut jamais oublier que sous leurs faux airs « sociaux », ils votent avec la droite contre le SMIC et contre les travailleurs, tout en attisant la haine raciste.`,
      `On ne changera pas le système juste en mettant un bulletin dans l’urne tous les 5 ans. Les élections servent de tribune pour porter nos idées, mais la vraie force, c’est les luttes collectives, les grèves et l’organisation par en bas.`
    ],
    followUp: `Tu veux qu’on regarde un point précis du programme, ou tu veux tester un argument face à un pro-Macron ou un pro-RN ?`
  }
];

const QUICK_SUGGESTIONS = [
  'Comment on finance tout ça ?',
  'Ton avis sur la retraite à 60 ans',
  'Et l’écologie sans capitalisme ?',
  'Pourquoi tu aimes bien Poutou ?',
  'Que faire face au RN ?'
];

class SebBrain {
  constructor() {
    this.history = [];
    this.lastTopicId = null;
    this.usedVariants = {};
  }

  normalize(text) {
    return text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/['’]/g, ' ')
      .replace(/[^a-z0-9\s.]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  pickVariant(key, variants) {
    const prevIdx = this.usedVariants[key];
    let idx = 0;
    if (variants.length > 1) {
      idx = prevIdx === undefined ? 0 : (prevIdx + 1) % variants.length;
    }
    this.usedVariants[key] = idx;
    return variants[idx];
  }

  findMatchingTopic(normText) {
    let bestTopic = null;
    let bestScore = 0;

    for (const topic of SEB_TOPICS) {
      let score = 0;
      for (const kw of topic.keywords) {
        if (normText.includes(kw)) {
          // Bonus pour les mots-clés multi-mots ou exacts
          score += kw.includes(' ') ? 3 : 2;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        bestTopic = topic;
      }
    }

    return bestScore > 0 ? bestTopic : null;
  }

  reply(userMessage) {
    const norm = this.normalize(userMessage);
    this.history.push({ role: 'user', text: userMessage });

    // 1. Salutations
    if (/^(salut|bonjour|coucou|hello|hey|yo|wesh|bonsoir|ca va|comment tu vas)(\s|$)/.test(norm) && norm.length < 35) {
      return this.pickVariant('greeting', [
        `Salut camarade ! Ça va et toi ? Prêt à refaire le monde — ou au moins à démonter les arguments libéraux ? Dis-moi sur quel sujet tu veux qu’on cause.`,
        `Hey, salut ! Toujours debout et prêt à débattre. Salaires, retraites, écologie, police, Macron… lance le sujet que tu veux.`
      ]);
    }

    // 2. Qui es-tu ?
    if (/(qui es tu|tu t appelles|c est quoi ton nom|presente toi|tu fais quoi)/.test(norm)) {
      return `Moi c’est Sébastien, mais tout le monde m’appelle Seb. Je suis du côté de la gauche radicale, anticapitaliste et écosocialiste — très inspiré par Philippe Poutou et le NPA. En gros, je pense que celles et ceux qui produisent les richesses doivent décider de tout, et que nos vies valent plus que leurs profits.`;
    }

    // 3. Remerciements / au revoir
    if (/^(merci|top|super|genial|cool|ok merci|d accord|bye|au revoir|a plus)/.test(norm) && norm.length < 30) {
      return this.pickVariant('thanks', [
        `Avec plaisir ! Si t’as besoin d’arguments pour un débat ou juste envie de discuter politique, je suis là.`,
        `De rien camarade ! N’hésite pas si tu veux creuser un autre sujet.`
      ]);
    }

    // 4. Recherche de thème politique précis
    const matchedTopic = this.findMatchingTopic(norm);
    if (matchedTopic) {
      this.lastTopicId = matchedTopic.id;
      const body = this.pickVariant(matchedTopic.id, matchedTopic.responses);
      return `${body}\n\n${matchedTopic.followUp}`;
    }

    // 5. Questions de relance ("pourquoi", "comment", "c'est réaliste", "utopique", "concrètement")
    if (/(pourquoi|comment|realiste|utopie|utopique|concretement|possible|faisable|argument|developpe|explique)/.test(norm)) {
      if (this.lastTopicId) {
        const prev = SEB_TOPICS.find((t) => t.id === this.lastTopicId);
        if (prev) {
          return `Pour creuser sur « ${prev.label.toLowerCase()} » : on nous traite souvent d’utopistes, mais ce qui est vraiment irresponsable, c’est de continuer un système où une poignée de milliardaires détruit la planète et les services publics.\n\nConcrètement, tout repose sur un choix politique : soit on laisse les profits dicter nos vies, soit on réquisitionne les richesses accumulées et on remet les travailleurs aux commandes.`;
        }
      }
      return `On entend souvent dire « c’est utopique » ou « ce n’est pas réaliste ». Mais regarde la réalité : aujourd’hui il y a des milliards de dividendes versés chaque année pendant que l’hôpital manque de lits. Le vrai réalisme, c’est de partager les richesses, de réduire le temps de travail et de planifier l’écologie.`;
    }

    // 6. Réponse générale si le sujet est large ou inédit
    return this.pickVariant('fallback', [
      `Attends, c’est une bonne question ! Pour te répondre franchement avec mon point de vue : sur n’importe quel sujet politique, je regarde toujours à qui ça profite. Est-ce que ça améliore concrètement la vie des travailleurs, des jeunes et des retraités, ou est-ce que ça sert juste les profits d’une minorité ?\n\nSi tu veux, précise un peu ton sujet (salaires, écologie, retraites, police, Europe, immigration…) et je te donne ma ligne exacte !`,
      `On va pas se mentir : le problème, c’est rarement un manque de moyens techniques, c’est un choix de société. Tant qu’on laisse le marché et les grands groupes décider à notre place, on reste coincés.\n\nTu veux qu’on applique ça à quel thème précis ? Économie, services publics, institutions, international ?`
    ]);
  }
}

window.SEB_TOPICS = SEB_TOPICS;
window.QUICK_SUGGESTIONS = QUICK_SUGGESTIONS;
window.SebBrain = SebBrain;
