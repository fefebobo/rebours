const AXES = [
  { id: "eco", label: "Économie & Fiscalité", minLabel: "Interventionnisme", maxLabel: "Libéralisme" },
  { id: "soc", label: "Travail & Social", minLabel: "Droits étendus", maxLabel: "Effort & rigueur" },
  { id: "env", label: "Écologie & Énergie", minLabel: "Sobriété / Vert", maxLabel: "Nucléaire / Croissance" },
  { id: "reg", label: "Sécurité & Immigration", minLabel: "Accueil & prévention", maxLabel: "Fermeté & priorité nat." },
  { id: "eu", label: "Europe & Souveraineté", minLabel: "Souverainisme", maxLabel: "Intégration UE" },
  { id: "inst", label: "Institutions", minLabel: "VIe Rép. / Participatif", maxLabel: "Autorité & Ve Rép." }
];

const CANDIDATES = [
  {
    id: "arthaud",
    name: "Nathalie Arthaud",
    party: "Lutte ouvrière (LO)",
    initials: "NA",
    color: "#9b1c1c",
    axes: { eco: -2.0, soc: -2.0, env: -0.5, reg: -1.5, eu: -1.2, inst: -1.6 },
    summary: "Porte une ligne anticapitaliste centrée sur la défense des travailleurs, l'expropriation des grands groupes stratégiques, l'interdiction des licenciements et l'indexation automatique des salaires sur les prix.",
    pillars: [
      { title: "Travail & Salaires", text: "Indexation des salaires et pensions sur l'inflation, interdiction des licenciements dans les entreprises bénéficiaires." },
      { title: "Économie", text: "Expropriation sans indemnité des grands groupes de l'énergie, de la finance et de l'armement sous contrôle des travailleurs." },
      { title: "Solidarité", text: "Liberté de circulation et égalité des droits entre travailleurs français et étrangers." }
    ],
    source: "Sources : Synthèses publiques LCP, Candidator et Wikipedia (orientations 2027)."
  },
  {
    id: "melenchon",
    name: "Jean-Luc Mélenchon",
    party: "La France insoumise (LFI)",
    initials: "JLM",
    color: "#cc2443",
    axes: { eco: -1.6, soc: -1.8, env: -1.8, reg: -1.4, eu: -1.1, inst: -1.9 },
    summary: "Défend une rupture économique et institutionnelle avec le passage à une VIe République, la planification écologique selon la « règle verte », le blocage des prix de première nécessité et la retraite à 60 ans.",
    pillars: [
      { title: "Institutions", text: "Convocation d'une Assemblée constituante pour instaurer une VIe République parlementaire et révocatoire." },
      { title: "Pouvoir d'achat", text: "Blocage des prix des biens essentiels, revalorisation du SMIC et rétablissement de la retraite à 60 ans." },
      { title: "Écologie", text: "Planification écologique et sortie programmée des énergies fossiles comme du nucléaire." }
    ],
    source: "Sources : Synthèses publiques LCP, Public Sénat, ÉlyséeScope et data.gouv.fr (fin 2026)."
  },
  {
    id: "roussel",
    name: "Fabien Roussel",
    party: "Parti communiste français (PCF)",
    initials: "FR",
    color: "#d92b2b",
    axes: { eco: -1.4, soc: -1.6, env: 0.8, reg: -0.5, eu: -0.8, inst: -0.8 },
    summary: "Met en avant la « valeur travail », la réindustrialisation de la France appuyée sur le nucléaire, la hausse des salaires et des pensions ainsi que le renforcement des services publics et d'un pôle public de l'autonomie.",
    pillars: [
      { title: "Industrie & Énergie", text: "Relance industrielle et mix bas-carbone fondé sur le nucléaire public et les renouvelables." },
      { title: "Services publics", text: "Investissement massif dans l'hôpital, l'école et création d'un service public de l'autonomie." },
      { title: "Pouvoir d'achat", text: "Augmentation générale des salaires, sécurité d'emploi ou de formation et défense de la ruralité." }
    ],
    source: "Sources : Synthèses publiques LCP, Public Sénat et Poligraph (fin 2026)."
  },
  {
    id: "tondelier",
    name: "Marine Tondelier",
    party: "Les Écologistes (EELV)",
    initials: "MT",
    color: "#15803d",
    axes: { eco: -1.0, soc: -1.2, env: -1.9, reg: -1.3, eu: 1.2, inst: -1.4 },
    summary: "Incarne une écologie de transformation sociale et démocratique : rénovation thermique généralisée, sortie des pesticides, taxation des patrimoines polluants et abaissement du droit de vote à 16 ans.",
    pillars: [
      { title: "Transition écologique", text: "Rénovation thermique obligatoire et accompagnée, sortie des pesticides et soutien à l'agriculture biologique." },
      { title: "Démocratie", text: "Droit de vote dès 16 ans, démocratie délibérative et renforcement des contre-pouvoirs citoyens." },
      { title: "Justice sociale", text: "Taxation accrue des superprofits et des patrimoines les plus émetteurs pour financer la protection sociale." }
    ],
    source: "Sources : Synthèses publiques Public Sénat et ÉlyséeScope (fin 2026)."
  },
  {
    id: "glucksmann",
    name: "Raphaël Glucksmann",
    party: "Place publique (Social-démocrate)",
    initials: "RG",
    color: "#e11d48",
    axes: { eco: -0.6, soc: -0.7, env: -0.9, reg: -0.7, eu: 1.8, inst: -0.5 },
    summary: "Porte une ligne sociale-démocrate pro-européenne : régulation de la mondialisation, contribution accrue des ultra-riches pour financer l'école et la santé, et souveraineté industrielle et démocratique européenne.",
    pillars: [
      { title: "Souveraineté européenne", text: "Protection commerciale et industrielle de l'UE, défense européenne et soutien ferme aux démocraties." },
      { title: "Justice fiscale", text: "Suppression des niches fiscales jugées injustifiées et fiscalité renforcée sur les très hauts patrimoines." },
      { title: "Modèle social", text: "Réinvestissement dans l'éducation, la santé publique et régulation du « capitalisme algorithmique »." }
    ],
    source: "Sources : Synthèses publiques LCP, ÉlyséeScope et iFRAP (fin 2026)."
  },
  {
    id: "attal",
    name: "Gabriel Attal",
    party: "Renaissance (Bloc central)",
    initials: "GA",
    color: "#0284c7",
    axes: { eco: 0.8, soc: 0.8, env: 0.4, reg: 0.4, eu: 1.5, inst: 0.3 },
    summary: "Représente la continuité et l'évolution du bloc central : plein emploi par la réforme du travail, maîtrise de la dépense publique, autorité à l'école, innovation numérique et fort ancrage européen.",
    pillars: [
      { title: "Travail & Finances", text: "Poursuite des réformes pro-emploi, gels budgétaires ciblés et refus des hausses d'impôts généralisées." },
      { title: "École & Mérite", text: "Autorité républicaine à l'école, accent sur les savoirs fondamentaux et la formation professionnelle." },
      { title: "Europe & Tech", text: "Accélération de l'IA et de la réindustrialisation verte dans un cadre européen intégré." }
    ],
    source: "Sources : Synthèses publiques LCP, Poligraph, MonVote2027 et iFRAP (fin 2026)."
  },
  {
    id: "philippe",
    name: "Édouard Philippe",
    party: "Horizons (Centre-droit)",
    initials: "EP",
    color: "#1d4ed8",
    axes: { eco: 1.2, soc: 1.3, env: 0.8, reg: 0.8, eu: 1.0, inst: 0.7 },
    summary: "Défend une ligne libérale-conservatrice axée sur le redressement rigoureux des finances publiques, l'allongement de la durée de travail, la modernisation de l'État et le renforcement des fonctions régaliennes.",
    pillars: [
      { title: "Rigueur budgétaire", text: "Réduction structurelle de la dette publique et réforme du modèle social pour en assurer la soutenabilité." },
      { title: "Travail & Retraites", text: "Maintien du recul de l'âge de départ et incitations fortes à l'activité." },
      { title: "Régalien & Territoires", text: "Fermeté sur la justice et la sécurité couplée à une décentralisation pragmatique." }
    ],
    source: "Sources : Synthèses publiques LCP et ÉlyséeScope (fin 2026)."
  },
  {
    id: "retailleau",
    name: "Bruno Retailleau",
    party: "Les Républicains (LR)",
    initials: "BR",
    color: "#1e3a8a",
    axes: { eco: 1.4, soc: 1.4, env: 1.2, reg: 1.5, eu: -0.3, inst: 1.3 },
    summary: "Incarne une droite régalienne et libérale : restauration de l'autorité de l'État, durcissement migratoire et pénal, baisse importante de la dépense publique et allègement des charges pour les entreprises.",
    pillars: [
      { title: "Ordre & Immigration", text: "Contrôle strict de l'immigration, limitation des aides aux étrangers et fermeté judiciaire accrue." },
      { title: "Économie libérale", text: "Coupes dans la dépense publique, baisse des impôts de production et simplification normative." },
      { title: "Travail", text: "Revalorisation du travail face aux prestations sociales et défense des filières nucléaires." }
    ],
    source: "Sources : Synthèses publiques LCP, ÉlyséeScope et data.gouv.fr (fin 2026)."
  },
  {
    id: "lepen",
    name: "Marine Le Pen",
    party: "Rassemblement national (RN)",
    initials: "MLP",
    color: "#334155",
    axes: { eco: -0.2, soc: -0.3, env: 1.1, reg: 1.8, eu: -1.6, inst: 0.2 },
    summary: "Porte la doctrine de la « priorité nationale » (avec une ligne partagée au sein du RN avec Jordan Bardella) : maîtrise drastique de l'immigration, baisse des taxes sur l'énergie, défense des carrières longues et Europe des nations.",
    pillars: [
      { title: "Priorité nationale", text: "Réservation de certains emplois, logements sociaux et aides aux citoyens français, et quotas migratoires." },
      { title: "Pouvoir d'achat", text: "Baisse de la TVA sur les carburants, le gaz et l'électricité, et aménagement des retraites pour carrières longues." },
      { title: "Souveraineté", text: "Primauté du droit national sur les normes européennes et recours élargi au référendum." }
    ],
    source: "Sources : Synthèses publiques LCP, ÉlyséeScope et Public Sénat (fin 2026)."
  },
  {
    id: "zemmour",
    name: "Éric Zemmour",
    party: "Reconquête (REC)",
    initials: "EZ",
    color: "#0f172a",
    axes: { eco: 1.7, soc: 1.5, env: 1.7, reg: 2.0, eu: -1.8, inst: 1.6 },
    summary: "Défend un programme souverainiste identitaire et libéral en économie : arrêt de l'immigration extra-européenne, choc fiscal pour les entreprises et les successions, tolérance zéro sécuritaire et primauté nationale.",
    pillars: [
      { title: "Identité & Immigration", text: "Arrêt de l'immigration extra-européenne, fin du regroupement familial et expulsions systématiques." },
      { title: "Choc fiscal", text: "Allègement massif des impôts de production et des droits de succession, réduction de la dépense publique." },
      { title: "Autorité", text: "Tolérance zéro dans l'espace public et primauté absolue de la loi française sur les traités." }
    ],
    source: "Sources : Synthèses publiques LCP et Poligraph (fin 2026)."
  }
];

const QUESTIONS = [
  {
    id: 1,
    theme: "Social & Retraites",
    title: "Quelle orientation privilégiez-vous pour le système des retraites ?",
    context: "Le financement des retraites et l'âge légal de départ restent au cœur des débats budgétaires et sociaux.",
    options: [
      { text: "Rétablir la retraite à 60 ans (avec 40 annuités) en augmentant les cotisations sur le capital et les hauts salaires.", weights: { soc: -2.0, eco: -1.5 } },
      { text: "Revenir sur le recul à 64 ans en modulant l'âge de départ selon la pénibilité et les carrières longues.", weights: { soc: -0.9, eco: -0.5 } },
      { text: "Maintenir le cap actuel avec des ajustements ciblés pour les métiers pénibles et l'emploi des seniors.", weights: { soc: 0.6, eco: 0.5 } },
      { text: "Allonger progressivement la durée de cotisation et introduire une part de capitalisation individuelle pour garantir l'équilibre.", weights: { soc: 1.8, eco: 1.5 } },
      { text: "Geler les départs anticipés tout en instaurant un plancher de pension indexé sur l'inflation pour les petites retraites.", weights: { soc: -0.2, eco: -0.2 } }
    ]
  },
  {
    id: 2,
    theme: "Pouvoir d'achat",
    title: "Comment l'État doit-il agir face au coût de la vie (énergie, alimentation) ?",
    context: "Les propositions oscillent entre encadrement des prix, baisse de la fiscalité indirecte et soutien ciblé.",
    options: [
      { text: "Baisser fortement la TVA et les taxes sur les carburants, le gaz et l'électricité pour tous les ménages.", weights: { eco: -0.1, soc: -0.2, eu: -0.8 } },
      { text: "Bloquer les prix des produits de première nécessité et de l'énergie tout en taxant les superprofits.", weights: { eco: -1.8, soc: -1.6 } },
      { text: "Cibler des chèques énergie ou aides sociales uniquement vers les ménages modestes sans baisser les taxes générales.", weights: { eco: -0.4, soc: -0.5 } },
      { text: "Alléger les cotisations salariales sur les fiches de paie pour augmenter le salaire net plutôt que multiplier les aides.", weights: { eco: 1.4, soc: 1.2 } },
      { text: "Laisser jouer la concurrence et baisser la dépense publique pour réduire durablement l'inflation et les prélèvements.", weights: { eco: 1.8, soc: 1.5 } }
    ]
  },
  {
    id: 3,
    theme: "Travail & Salaires",
    title: "Quelle politique adopter concernant le SMIC, les salaires et le temps de travail ?",
    context: "Entre partage du temps de travail, revalorisation salariale et compétitivité des entreprises.",
    options: [
      { text: "Supprimer les seuils contraignants, flexibiliser le temps de travail et réduire le coût du travail pour favoriser l'embauche.", weights: { soc: 1.8, eco: 1.6 } },
      { text: "Indexer automatiquement tous les salaires sur l'inflation et interdire les licenciements dans les grands groupes rentables.", weights: { soc: -2.0, eco: -2.0 } },
      { text: "Revaloriser nettement le SMIC, encourager le passage aux 32 heures et renforcer les négociations de branche.", weights: { soc: -1.5, eco: -1.3 } },
      { text: "Défiscaliser et désocialiser les heures supplémentaires tout en conditionnant les aides publiques aux hausses de salaires.", weights: { soc: 0.4, eco: 0.5 } },
      { text: "Soutenir l'intéressement, la participation et la formation professionnelle sans hausse administrative brutale du SMIC.", weights: { soc: 0.9, eco: 0.9 } }
    ]
  },
  {
    id: 4,
    theme: "Fiscalité",
    title: "Comment réformer la fiscalité des plus hauts patrimoines et du capital ?",
    context: "Le partage de l'effort fiscal entre ménages, épargnants et grandes fortunes divise fortement les programmes.",
    options: [
      { text: "Alléger la fiscalité du capital, des successions et de la production pour retenir les investisseurs en France.", weights: { eco: 1.8 } },
      { text: "Instaurer un impôt plancher mondial ou national sur la fortune des milliardaires et les actifs très polluants.", weights: { eco: -1.2, env: -0.8 } },
      { text: "Rétablir un ISF renforcé et accroître fortement la progressivité de l'impôt sur les hauts revenus et les héritages.", weights: { eco: -1.8, soc: -1.2 } },
      { text: "Conserver la fiscalité actuelle sur l'épargne (flat tax) en supprimant seulement quelques niches fiscales ciblées.", weights: { eco: 0.7 } },
      { text: "Cibler uniquement la fraude fiscale et les grandes multinationales du numérique sans alourdir l'impôt sur le patrimoine productif.", weights: { eco: 0.2 } }
    ]
  },
  {
    id: 5,
    theme: "Finances publiques",
    title: "Quelle stratégie adopter face à la dette et au déficit publics de la France ?",
    context: "La trajectoire budgétaire est scrutée par les marchés et les institutions européennes.",
    options: [
      { text: "Réduire massivement la dépense publique (fonction publique, aides sociales, agences de l'État) pour baisser impôts et dette.", weights: { eco: 1.8, soc: 1.6 } },
      { text: "Planifier des économies ciblées et des gels budgétaires progressifs tout en préservant les investissements d'avenir.", weights: { eco: 0.9, soc: 0.7 } },
      { text: "Assumer une relance par la dépense publique utile (écologie, services publics) financée par la fiscalité sur les plus riches.", weights: { eco: -1.5, soc: -1.4 } },
      { text: "Sortir de la logique des critères budgétaires européens et annuler ou renégocier la part illégitime de la dette.", weights: { eco: -1.9, eu: -1.4 } },
      { text: "Réduire les dépenses liées à l'immigration et à la bureaucratie européenne pour financer le pouvoir d'achat et le régalien.", weights: { eco: 0.0, reg: 1.4, eu: -1.2 } }
    ]
  },
  {
    id: 6,
    theme: "Industrie & Économie",
    title: "Comment soutenir la réindustrialisation et l'emploi productif en France ?",
    context: "La perte de parts industrielles pose la question des coûts de production, des normes et du protectionnisme.",
    options: [
      { text: "Baisser drastiquement les impôts de production et simplifier les normes environnementales et sociales.", weights: { eco: 1.7, env: 1.4 } },
      { text: "Mettre en place un protectionnisme écologique et social aux frontières de l'Europe et conditionner les aides aux entreprises.", weights: { eco: -0.7, eu: 1.0, env: -0.8 } },
      { text: "Nationaliser ou placer sous contrôle public les secteurs industriels stratégiques pour planifier les relocalisations.", weights: { eco: -1.9, soc: -1.4 } },
      { text: "Instaurer un « patriotisme économique » avec préférence française dans les marchés publics et tarifs énergétiques compétitifs.", weights: { eco: -0.3, eu: -1.4, env: 0.8 } },
      { text: "Miser sur l'attractivité fiscale modérée, l'innovation technologique et les grands plans d'investissement européens.", weights: { eco: 0.9, eu: 1.3 } }
    ]
  },
  {
    id: 7,
    theme: "Énergie & Nucléaire",
    title: "Quel choix énergétique privilégiez-vous pour les 20 prochaines années ?",
    context: "La place du nucléaire face aux énergies renouvelables et à la sobriété énergétique est un clivage central.",
    options: [
      { text: "Passer à 100 % d'énergies renouvelables d'ici 2050 grâce à la sobriété énergétique et une sortie progressive du nucléaire.", weights: { env: -2.0 } },
      { text: "Construire massivement de nouveaux réacteurs nucléaires (EPR2) et freiner le déploiement des éoliennes terrestres.", weights: { env: 1.5 } },
      { text: "Maintenir un mix équilibré associant relance du nucléaire civil et développement rapide des énergies renouvelables.", weights: { env: 0.3 } },
      { text: "Prioriser la relance d'un grand service public du nucléaire et des réseaux électriques pour réindustrialiser le pays.", weights: { env: 0.9, eco: -1.0 } },
      { text: "Assouplir les contraintes climatiques immédiates pour préserver la compétitivité et le coût bas de l'énergie.", weights: { env: 1.9, eco: 1.2 } }
    ]
  },
  {
    id: 8,
    theme: "Agriculture & Écologie",
    title: "Comment concilier souveraineté alimentaire, revenu agricole et environnement ?",
    context: "Le monde agricole débat du niveau de normes environnementales, de l'eau et des accords de libre-échange.",
    options: [
      { text: "Planifier la sortie rapide des pesticides de synthèse, soutenir le bio et réduire l'élevage intensif.", weights: { env: -1.9, eco: -0.8 } },
      { text: "Supprimer les surtranspositions françaises de normes écologiques et défendre l'agriculture productive face aux importations.", weights: { env: 1.5, eu: -0.5 } },
      { text: "Garantir des prix rémunérateurs aux agriculteurs via l'encadrement des marges et sortir des traités de libre-échange.", weights: { eco: -1.2, eu: -1.0, env: -0.4 } },
      { text: "Imposer des clauses miroirs strictes dans les accords européens tout en accompagnant financièrement la transition agro-écologique.", weights: { env: -0.7, eu: 1.2 } },
      { text: "Alléger les charges sociales et fiscales des exploitations et faciliter les retenues d'eau tout en modernisant le secteur.", weights: { eco: 1.2, env: 1.0 } }
    ]
  },
  {
    id: 9,
    theme: "Logement & Climat",
    title: "Quelle priorité donner à la politique du logement et à la rénovation énergétique ?",
    context: "La crise du logement neuf et les interdictions de location des « passoires thermiques » suscitent des approches opposées.",
    options: [
      { text: "Rendre la rénovation thermique obligatoire avec prise en charge publique intégrale pour les ménages modestes et encadrer les loyers.", weights: { env: -1.7, soc: -1.6, eco: -1.4 } },
      { text: "Suspendre les interdictions liées au DPE pour éviter de réduire l'offre locative et relancer la construction privée par des incitations fiscales.", weights: { env: 1.4, eco: 1.4 } },
      { text: "Construire massivement des logements sociaux publics et réquisitionner les logements vacants dans les zones tendues.", weights: { soc: -1.8, eco: -1.7 } },
      { text: "Maintenir le calendrier de rénovation avec des aides ciblées (MaPrimeRénov') et simplifier les normes d'urbanisme.", weights: { env: -0.1, eco: 0.6 } },
      { text: "Donner la priorité aux citoyens français pour l'attribution des logements sociaux et soutenir l'accession à la propriété.", weights: { reg: 1.6, soc: 0.1 } }
    ]
  },
  {
    id: 10,
    theme: "Immigration & Asile",
    title: "Quelle politique migratoire la France doit-elle mener ?",
    context: "Contrôle des frontières, quotas, régularisations par le travail ou accueil humanitaire structurent fortement la campagne.",
    options: [
      { text: "Instaurer l'arrêt de l'immigration extra-européenne, supprimer le regroupement familial et organiser des retours massifs.", weights: { reg: 2.0, eu: -1.6 } },
      { text: "Fixer des quotas annuels votés par le Parlement, rétablir des contrôles nationaux aux frontières et restreindre le droit d'asile.", weights: { reg: 1.6, eu: -1.2 } },
      { text: "Régulariser les travailleurs sans-papiers, créer des voies d'accueil sûres et renforcer les moyens d'intégration.", weights: { reg: -1.8 } },
      { text: "Appliquer avec fermeté les obligations de quitter le territoire tout en permettant une immigration professionnelle ciblée dans les métiers en tension.", weights: { reg: 0.4, eu: 0.7 } },
      { text: "Promouvoir une gestion solidaire et coordonnée à l'échelle européenne, garantissant l'accueil digne des réfugiés et l'intégration.", weights: { reg: -0.9, eu: 1.4 } }
    ]
  },
  {
    id: 11,
    theme: "Modèle social & Nationalité",
    title: "Quelles conditions d'accès aux aides sociales et au droit du sol souhaitez-vous ?",
    context: "La question du lien entre nationalité, résidence durable et prestations sociales est l'un des clivages majeurs de 2027.",
    options: [
      { text: "Garantir l'égalité stricte d'accès aux droits sociaux pour toute personne résidant en France et préserver le droit du sol.", weights: { reg: -1.7, soc: -1.3 } },
      { text: "Inscrire la priorité nationale dans la Constitution pour réserver certaines aides aux Français et restreindre le droit du sol.", weights: { reg: 1.9, inst: 0.6 } },
      { text: "Instaurer un délai de résidence de plusieurs années avant d'ouvrir l'accès aux prestations non contributives.", weights: { reg: 1.2, soc: 0.9 } },
      { text: "Maintenir les principes actuels d'universalité en luttant plus efficacement contre la fraude aux prestations.", weights: { reg: 0.2, soc: 0.3 } },
      { text: "Étendre les droits sociaux et ouvrir le droit de vote aux élections locales aux résidents étrangers.", weights: { reg: -1.5, inst: -1.3 } }
    ]
  },
  {
    id: 12,
    theme: "Sécurité & Justice",
    title: "Quelle approche privilégiez-vous face à la délinquance et à l'insécurité ?",
    context: "Entre sévérité pénale, effectifs policiers, prévention sociale et réforme de la justice.",
    options: [
      { text: "Rétablir des peines planchers, abaisser la majorité pénale, construire massivement des places de prison et instaurer la tolérance zéro.", weights: { reg: 1.9, inst: 1.4 } },
      { text: "Développer la police de proximité, miser sur la prévention sociale, les alternatives à l'incarcération et la lutte contre les contrôles discriminatoires.", weights: { reg: -1.7, inst: -0.9 } },
      { text: "Augmenter les effectifs de police et de gendarmerie, accélérer les procédures judiciaires et durcir les sanctions contre les violences.", weights: { reg: 1.0, inst: 0.7 } },
      { text: "Renforcer les moyens de la justice (magistrats, greffiers) et cibler en priorité les réseaux de narcotrafic et la criminalité financière.", weights: { reg: -0.3, soc: -0.4 } },
      { text: "Déployer davantage de vidéosurveillance, de polices municipales armées et expulser systématiquement les délinquants étrangers.", weights: { reg: 1.6, inst: 0.8 } }
    ]
  },
  {
    id: 13,
    theme: "Éducation & Jeunesse",
    title: "Quelle transformation prioritaire pour l'école et l'université ?",
    context: "Niveau scolaire, mixité sociale, autorité, sélection ou moyens humains font débat.",
    options: [
      { text: "Revaloriser fortement les enseignants, réduire les effectifs par classe et supprimer Parcoursup pour garantir l'accès à l'université.", weights: { soc: -1.7, inst: -1.0 } },
      { text: "Recentrer l'école sur les savoirs fondamentaux, renforcer l'autorité (tenue commune, sanctions) et développer l'apprentissage.", weights: { soc: 0.9, inst: 1.1 } },
      { text: "Rétablir la sélection à l'entrée du lycée et de l'université, recentrer les programmes sur l'histoire nationale et le mérite.", weights: { soc: 1.4, inst: 1.5, reg: 1.1 } },
      { text: "Investir massivement dans la mixité sociale, la gratuité des fournitures/cantines et l'accompagnement des élèves en difficulté.", weights: { soc: -1.1, eco: -0.9 } },
      { text: "Donner plus d'autonomie aux chefs d'établissement et aux équipes pédagogiques tout en maintenant les évaluations nationales.", weights: { soc: 0.6, eco: 0.7 } }
    ]
  },
  {
    id: 14,
    theme: "Santé & Autonomie",
    title: "Comment résoudre la crise de l'hôpital public et des déserts médicaux ?",
    context: "L'accès aux soins et le financement de l'assurance maladie représentent un enjeu majeur pour tous les territoires.",
    options: [
      { text: "Créer un grand pôle public du médicament et de l'autonomie, réguler l'installation des médecins et supprimer les dépassements d'honoraires.", weights: { soc: -1.8, eco: -1.5 } },
      { text: "Liberté d'installation préservée, incitations financières dans les zones sous-dotées et meilleure coopération entre hôpital public et cliniques privées.", weights: { soc: 1.1, eco: 1.3 } },
      { text: "Former davantage de médecins, déléguer certains actes aux pharmaciens/infirmiers et ouvrir des maisons de santé dans chaque bassin de vie.", weights: { soc: 0.1, eco: 0.2 } },
      { text: "Conditionner le conventionnement des nouveaux médecins dans les zones sur-dotées et revaloriser les métiers du soin public.", weights: { soc: -1.0, eco: -0.7 } },
      { text: "Simplifier la gouvernance hospitalière, réduire la bureaucratie administrative à l'hôpital et encourager les technologies médicales.", weights: { soc: 0.8, eco: 0.9 } }
    ]
  },
  {
    id: 15,
    theme: "Institutions",
    title: "Faut-il réformer les institutions de la Ve République ?",
    context: "L'usage de l'article 49.3, les pouvoirs du Président et la place du référendum divisent les forces politiques.",
    options: [
      { text: "Passer à une VIe République via une Assemblée constituante : suppression du 49.3, régime parlementaire et révocation des élus.", weights: { inst: -2.0 } },
      { text: "Conserver la Ve République tout en développant le référendum (notamment d'initiative citoyenne ou sur l'immigration) et le quinquennat.", weights: { inst: 0.6 } },
      { text: "Maintenir l'équilibre présidentiel de la Ve République avec un gouvernement resserré et une efficacité exécutive forte.", weights: { inst: 1.5 } },
      { text: "Rééquilibrer les pouvoirs au profit du Parlement, limiter le 49.3 et renforcer les contre-pouvoirs indépendants.", weights: { inst: -0.9 } },
      { text: "Rendre son autorité à l'exécutif tout en réduisant le nombre de parlementaires et de strates administratives.", weights: { inst: 1.3, eco: 0.9 } }
    ]
  },
  {
    id: 16,
    theme: "Démocratie & Vote",
    title: "Quelles évolutions démocratiques souhaitez-vous pour les scrutins et la participation citoyenne ?",
    context: "Proportionnelle, vote à 16 ans, tirage au sort ou statu quo font l'objet de propositions contrastées.",
    options: [
      { text: "Abaisser l'âge du droit de vote à 16 ans, instaurer la proportionnelle intégrale et des conventions citoyennes contraignantes.", weights: { inst: -1.8 } },
      { text: "Introduire une dose de proportionnelle aux législatives tout en préservant une prime majoritaire pour garantir la stabilité.", weights: { inst: 0.1 } },
      { text: "Instaurer la proportionnelle intégrale aux législatives avec une prime majoritaire, et faciliter les référendums.", weights: { inst: -0.3 } },
      { text: "Conserver le scrutin majoritaire à deux tours pour assurer des majorités claires et éviter l'instabilité parlementaire.", weights: { inst: 1.2 } },
      { text: "Reconnaître le vote blanc comme suffrage exprimé et instaurer le référendum d'initiative citoyenne (RIC) en toutes matières.", weights: { inst: -1.2 } }
    ]
  },
  {
    id: 17,
    theme: "Union européenne",
    title: "Quelle relation la France doit-elle entretenir avec l'Union européenne ?",
    context: "Entre fédéralisme européen, Europe des nations et désobéissance sélective aux traités.",
    options: [
      { text: "Avancer vers une souveraineté européenne renforcée (budget commun, fiscalité harmonisée, vote à la majorité qualifiée).", weights: { eu: 1.9 } },
      { text: "Transformer l'UE en une simple « Europe des nations » en rétablissant la primauté de la Constitution française sur le droit européen.", weights: { eu: -1.8, reg: 1.0 } },
      { text: "Désobéir aux règles européennes libérales (concurrence, austérité) si elles bloquent un programme social ou écologique.", weights: { eu: -1.3, eco: -1.2 } },
      { text: "Poursuivre l'intégration européenne sur les grands projets industriels, technologiques et de défense sans fédéralisme excessif.", weights: { eu: 1.1 } },
      { text: "Réduire drastiquement les compétences de la Commission européenne et rapatrier le contrôle des frontières et des normes.", weights: { eu: -1.6 } }
    ]
  },
  {
    id: 18,
    theme: "Défense & International",
    title: "Quelle doctrine de défense et de politique étrangère privilégiez-vous ?",
    context: "Les tensions géopolitiques posent la question du rôle de l'OTAN, de la défense européenne et de l'indépendance française.",
    options: [
      { text: "Construire une défense européenne intégrée en soutien ferme à l'Ukraine et aux démocraties, en lien avec nos alliés.", weights: { eu: 1.7, reg: -0.2 } },
      { text: "Sortir du commandement intégré de l'OTAN et prôner une diplomatie non-alignée fondée sur la paix et le multilatéralisme onusien.", weights: { eu: -1.1, reg: -1.0 } },
      { text: "Maintenir la dissuasion nucléaire, augmenter le budget militaire français et préserver une autonomie stratégique dans l'OTAN.", weights: { eu: 0.4, reg: 0.9 } },
      { text: "Quitter le commandement intégré de l'OTAN pour une défense strictement nationale, refusant toute armée européenne.", weights: { eu: -1.7, reg: 1.3 } },
      { text: "Réduire les budgets militaires au profit des budgets sociaux et promouvoir le désarmement international.", weights: { eco: -1.7, soc: -1.6 } }
    ]
  },
  {
    id: 19,
    theme: "Territoires & État",
    title: "Comment réorganiser l'État et les pouvoirs locaux face à la fracture territoriale ?",
    context: "La relation entre Paris, les communes, les régions et les services publics ruraux est au cœur des attentes.",
    options: [
      { text: "Lancer un grand acte de décentralisation : transférer davantage de compétences et d'impôts propres aux maires et régions, tout en supprimant des strates.", weights: { inst: 0.9, eco: 1.0 } },
      { text: "Garantir par la loi la présence de services publics de proximité (bureaux de poste, écoles, gares, hôpitaux) dans chaque canton.", weights: { soc: -1.4, eco: -1.1 } },
      { text: "Différencier les règles selon les territoires (droit à l'expérimentation locale) tout en maintenant un État régalien fort.", weights: { inst: 0.7, eco: 0.6 } },
      { text: "Renforcer les budgets des collectivités locales pour financer les transports en commun ruraux et la transition écologique locale.", weights: { env: -1.2, soc: -0.9 } },
      { text: "Recentraliser la maîtrise de la dépense locale et supprimer plusieurs échelons administratifs jugés coûteux.", weights: { eco: 1.5, inst: 1.2 } }
    ]
  },
  {
    id: 20,
    theme: "Numérique & Souveraineté",
    title: "Quelle régulation face à l'intelligence artificielle et aux géants du numérique ?",
    context: "Compétitivité technologique, souveraineté des données, emploi et régulation des algorithmes.",
    options: [
      { text: "Réguler strictement les plateformes et algorithmes au niveau européen, taxer leurs revenus et protéger la vie privée et la démocratie.", weights: { eu: 1.6, eco: -0.7, inst: -0.6 } },
      { text: "Faire de la France et de l'Europe des champions de l'IA en allégeant les contraintes réglementaires pour attirer les capitaux et talents.", weights: { eco: 1.3, eu: 0.9 } },
      { text: "Socialiser ou placer sous contrôle public les infrastructures numériques critiques et garantir le partage des gains de productivité.", weights: { eco: -1.7, soc: -1.5 } },
      { text: "Construire un cloud et une IA souverains nationaux en réservant les données publiques et commandes d'État aux acteurs français.", weights: { eu: -1.2, reg: 0.7 } },
      { text: "Encadrer l'usage des écrans et des réseaux sociaux chez les mineurs tout en modernisant l'administration publique par le numérique.", weights: { inst: 0.6, soc: 0.4 } }
    ]
  }
];
