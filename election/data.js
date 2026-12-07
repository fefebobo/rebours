const AXES = [
  { id: "eco", label: "Économie & Fiscalité" },
  { id: "soc", label: "Travail & Social" },
  { id: "ecol", label: "Transition écologique" },
  { id: "nuc", label: "Énergie & Nucléaire" },
  { id: "reg", label: "Sécurité & Immigration" },
  { id: "eu", label: "Europe & Souveraineté" },
  { id: "inst", label: "Institutions & Démocratie" }
];

const CANDIDATES = [
  // --- Extrême gauche et gauche radicale ---
  {
    id: "arthaud",
    name: "Nathalie Arthaud",
    party: "Lutte ouvrière (LO)",
    family: "Extrême gauche et gauche radicale",
    initials: "NA",
    color: "#9b1c1c",
    axes: { eco: -2.0, soc: -2.0, ecol: -0.3, nuc: 0.3, reg: -1.1, eu: -1.1, inst: -0.8 },
    summary: "Porte une ligne ouvrière et anticapitaliste centrée sur l'indexation des salaires sur les prix, l'interdiction des licenciements et l'expropriation des grands groupes stratégiques sous contrôle des travailleurs.",
    pillars: [
      { title: "Salaires & Emploi", text: "Indexation automatique des salaires et pensions sur l'inflation, interdiction des licenciements dans les groupes rentables." },
      { title: "Économie", text: "Expropriation des grandes banques et multinationales de l'énergie et de l'industrie sous contrôle ouvrier." },
      { title: "Solidarité", text: "Égalité des droits entre travailleurs français et étrangers et liberté de circulation." }
    ],
    source: "Sources : Synthèses publiques LCP, Candidator et Wikipedia (fin 2026)."
  },
  {
    id: "kazib",
    name: "Anasse Kazib",
    party: "Révolution permanente",
    family: "Extrême gauche et gauche radicale",
    initials: "AK",
    color: "#b91c1c",
    axes: { eco: -1.9, soc: -1.9, ecol: -1.0, nuc: -0.8, reg: -2.0, eu: -0.6, inst: -1.6 },
    summary: "Ancien cheminot et syndicaliste trotskyste, il défend la socialisation des grands groupes, le refus de toute austérité dans les services publics et une lutte frontale contre les discriminations et les violences policières.",
    pillars: [
      { title: "Services publics", text: "Réquisition et socialisation des transports, de l'énergie et des services publics face à la logique du profit." },
      { title: "Libertés & Égalité", text: "Lutte contre les violences policières, le racisme d'État et régularisation de tous les travailleurs sans-papiers." },
      { title: "Travail", text: "Baisse du temps de travail sans perte de salaire et hausse générale des rémunérations." }
    ],
    source: "Sources : Synthèses publiques LCP, 2027presidentielle.fr et Memoiresdefrance (fin 2026)."
  },
  {
    id: "labib",
    name: "Selma Labib",
    party: "NPA-Révolutionnaires",
    family: "Extrême gauche et gauche radicale",
    initials: "SL",
    color: "#dc2626",
    axes: { eco: -1.9, soc: -1.9, ecol: -1.8, nuc: -1.6, reg: -1.5, eu: -0.9, inst: -1.1 },
    summary: "Porte-parole du NPA-Révolutionnaires, elle défend un projet écosocialiste d'urgence : blocage des prix, hausse des salaires, interdiction des licenciements et sortie du capitalisme et du nucléaire.",
    pillars: [
      { title: "Urgence sociale", text: "Blocage des prix de première nécessité, augmentation générale des salaires et minima sociaux indexés." },
      { title: "Écosocialisme", text: "Planification démocratique de la sortie des énergies fossiles et du nucléaire contre les intérêts privés." },
      { title: "Droit au travail", text: "Interdiction des licenciements et répartition du travail entre tous." }
    ],
    source: "Sources : Synthèses publiques LCP et 2027presidentielle.fr (fin 2026)."
  },
  {
    id: "melenchon",
    name: "Jean-Luc Mélenchon",
    party: "La France insoumise (LFI)",
    family: "Extrême gauche et gauche radicale",
    initials: "JLM",
    color: "#cc2443",
    axes: { eco: -1.3, soc: -1.4, ecol: -1.5, nuc: -1.2, reg: -1.1, eu: -1.1, inst: -1.7 },
    summary: "Propose une rupture institutionnelle avec la VIe République par Assemblée constituante, la planification écologique selon la règle verte, le blocage des prix essentiels, la retraite à 60 ans et la désobéissance aux traités libéraux.",
    pillars: [
      { title: "VIe République", text: "Assemblée constituante, suppression du 49.3, régime parlementaire et révocation des élus." },
      { title: "Social & Prix", text: "Retraite à 60 ans, revalorisation du SMIC et blocage des prix de l'énergie et de l'alimentation." },
      { title: "Énergie & Europe", text: "Sortie du nucléaire vers le 100 % renouvelable et refus des règles budgétaires européennes." }
    ],
    source: "Sources : Synthèses publiques LCP, Public Sénat, ÉlyséeScope et data.gouv.fr (fin 2026)."
  },
  {
    id: "roussel",
    name: "Fabien Roussel",
    party: "Parti communiste français (PCF)",
    family: "Extrême gauche et gauche radicale",
    initials: "FR",
    color: "#e11d48",
    axes: { eco: -1.2, soc: -1.3, ecol: -0.6, nuc: 1.5, reg: -0.3, eu: -0.8, inst: -0.3 },
    summary: "Met en avant la « valeur travail », la réindustrialisation appuyée sur un grand service public du nucléaire, la hausse générale des salaires et des pensions, et la défense des services publics ruraux et de l'autonomie.",
    pillars: [
      { title: "Industrie & Nucléaire", text: "Relance industrielle et mix bas-carbone centré sur le nucléaire public et les énergies renouvelables." },
      { title: "Travail & Salaires", text: "Hausse des salaires et retraites, sécurité d'emploi ou de formation." },
      { title: "Services publics", text: "Investissement dans l'hôpital, l'école, la ruralité et pôle public de l'autonomie." }
    ],
    source: "Sources : Synthèses publiques LCP, Public Sénat et Poligraph (fin 2026)."
  },
  {
    id: "branco",
    name: "Juan Branco",
    party: "Les Ruches",
    family: "Extrême gauche et gauche radicale",
    initials: "JB",
    color: "#9f1239",
    axes: { eco: -1.1, soc: -1.0, ecol: -1.1, nuc: -0.3, reg: -0.2, eu: -1.5, inst: -1.8 },
    summary: "Avocat et essayiste animant le mouvement Les Ruches, il défend une refonte démocratique radicale anti-oligarchique (RIC élargi, refondation institutionnelle), une critique frontale de l'UE technocratique et de nouveaux services publics locaux.",
    pillars: [
      { title: "Démocratie directe", text: "Refondation radicale des institutions, RIC généralisé et fin de la mainmise des élites médiatico-économiques." },
      { title: "Souveraineté", text: "Remise en cause profonde des traités européens et reprise en main populaire de la décision publique." },
      { title: "Écologie concrète", text: "Création de services publics dédiés (gestion des déchets, infrastructures locales) et sobriété." }
    ],
    source: "Sources : Synthèses publiques LCP et KomuneMedia (projet « La Voie », fin 2026)."
  },

  // --- Gauche et écologistes ---
  {
    id: "glucksmann",
    name: "Raphaël Glucksmann",
    party: "Place publique (Social-démocrate : PS, Place publique, GRS)",
    family: "Gauche et écologistes",
    initials: "RG",
    color: "#db2777",
    axes: { eco: -0.6, soc: -0.7, ecol: -0.9, nuc: -0.2, reg: -0.7, eu: 1.9, inst: -0.5 },
    summary: "Désigné lors de la primaire sociale-démocrate, il porte une ligne pro-européenne et sociale : taxation accrue des ultra-riches, réinvestissement dans l'école et l'hôpital, régulation du capitalisme algorithmique et défense européenne.",
    pillars: [
      { title: "Souveraineté européenne", text: "Protection commerciale et industrielle de l'UE, défense européenne et soutien aux démocraties." },
      { title: "Justice fiscale", text: "Contribution renforcée des très hauts patrimoines et suppression des niches fiscales injustifiées." },
      { title: "Régulation numérique", text: "Encadrement strict des plateformes, investissement massif dans la santé et l'éducation." }
    ],
    source: "Sources : Synthèses publiques LCP, ÉlyséeScope et iFRAP (fin 2026)."
  },
  {
    id: "tondelier",
    name: "Marine Tondelier",
    party: "Les Écologistes (EELV)",
    family: "Gauche et écologistes",
    initials: "MT",
    color: "#15803d",
    axes: { eco: -1.1, soc: -1.2, ecol: -1.8, nuc: -1.8, reg: -1.3, eu: 1.2, inst: -1.5 },
    summary: "Porte une écologie transformatrice, sociale et européenne : rénovation thermique obligatoire et aidée, sortie des pesticides et du nucléaire, taxation des patrimoines polluants et abaissement du droit de vote à 16 ans.",
    pillars: [
      { title: "Climat & Logement", text: "Rénovation thermique globale, sortie des pesticides et soutien à l'agriculture paysanne bio." },
      { title: "Démocratie", text: "Droit de vote dès 16 ans, conventions citoyennes et renouveau démocratique." },
      { title: "Justice sociale", text: "Taxation des superprofits et patrimoines carbonés pour financer la protection sociale." }
    ],
    source: "Sources : Synthèses publiques Public Sénat et ÉlyséeScope (fin 2026)."
  },
  {
    id: "batho",
    name: "Delphine Batho",
    party: "Génération écologie",
    family: "Gauche et écologistes",
    initials: "DB",
    color: "#166534",
    axes: { eco: -0.7, soc: -0.8, ecol: -2.0, nuc: -1.5, reg: 0.0, eu: 0.2, inst: -0.4 },
    summary: "Ancienne ministre défendant une « écologie de combat » : préservation stricte des terres agricoles et de la biodiversité, sobriété énergétique, services publics en milieu rural et souveraineté républicaine.",
    pillars: [
      { title: "Limites planétaires", text: "Sanctuarisation des terres agricoles, arrêt de l'artificialisation et plan de sobriété structurelle." },
      { title: "Territoires ruraux", text: "Maintien des services publics de proximité en milieu rural et périurbain." },
      { title: "République & Souveraineté", text: "Écologie intégrée à la souveraineté nationale et à la laïcité républicaine." }
    ],
    source: "Sources : Synthèses publiques Votons-2027 et Memoiresdefrance (fin 2026)."
  },
  {
    id: "cazeneuve",
    name: "Bernard Cazeneuve",
    party: "La Convention",
    family: "Gauche et écologistes",
    initials: "BC",
    color: "#be185d",
    axes: { eco: -0.3, soc: -0.5, ecol: -0.4, nuc: 0.8, reg: 0.4, eu: 1.2, inst: 0.5 },
    summary: "Ancien Premier ministre social-démocrate mettant l'accent sur l'État de droit, la justice fiscale envers les très hauts revenus, un plan massif pour le logement et l'hôpital public, et une fermeté régalienne républicaine.",
    pillars: [
      { title: "Santé & Logement", text: "Revalorisation salariale et budgétaire de l'hôpital public et plan massif de construction de logements." },
      { title: "Régalien républicain", text: "Fermeté sur la sécurité et l'immigration dans le respect strict des garanties de l'État de droit." },
      { title: "Justice fiscale & Europe", text: "Contribution accrue des très hauts revenus et ancrage européen constructif." }
    ],
    source: "Sources : Synthèses publiques ÉlyséeScope, Objectif2027, MonVote2027 et Votons-2027 (fin 2026)."
  },
  {
    id: "mikolajczak",
    name: "Antoine Mikolajczak",
    party: "Équinoxe",
    family: "Gauche et écologistes",
    initials: "AM",
    color: "#0d9488",
    axes: { eco: -0.2, soc: -0.3, ecol: -1.6, nuc: 1.6, reg: -0.2, eu: 1.0, inst: -1.2 },
    summary: "Ingénieur et candidat d'Équinoxe, il associe planification écologique et sobriété assumée au soutien à l'énergie nucléaire, à la commande publique locale/européenne et à une Chambre citoyenne dotée d'un veto écologique.",
    pillars: [
      { title: "Écologie pro-nucléaire", text: "Décarbonation appuyée à la fois sur la sobriété et sur la modernisation du parc nucléaire." },
      { title: "Souveraineté productive", text: "Commande publique réservée en priorité aux PME françaises et européennes." },
      { title: "Institutions", text: "Scrutin mixte, Sénat partiellement tiré au sort et Chambre citoyenne veillant aux limites planétaires." }
    ],
    source: "Sources : Synthèses publiques Parlons-politique, ÉlyséeScope, Votons-2027 et Parti Équinoxe (fin 2026)."
  },

  // --- Centre et centre droit ---
  {
    id: "attal",
    name: "Gabriel Attal",
    party: "Renaissance",
    family: "Centre et centre droit",
    initials: "GA",
    color: "#0284c7",
    axes: { eco: 0.8, soc: 0.8, ecol: 0.4, nuc: 1.4, reg: 0.4, eu: 1.6, inst: 0.3 },
    summary: "Incarne la continuité et l'évolution du bloc central : plein emploi par la réforme du travail, maîtrise budgétaire sans hausses d'impôts généralisées, autorité à l'école, innovation numérique et intégration européenne.",
    pillars: [
      { title: "Travail & Finances", text: "Poursuite des réformes pro-emploi et maîtrise de la dépense publique par gels ciblés." },
      { title: "École & Mérite", text: "Autorité républicaine à l'école, savoirs fondamentaux et développement de l'apprentissage." },
      { title: "Europe & Innovation", text: "Accélération sur l'IA, le nucléaire et la souveraineté technologique européenne." }
    ],
    source: "Sources : Synthèses publiques LCP, Poligraph, MonVote2027 et iFRAP (fin 2026)."
  },
  {
    id: "philippe",
    name: "Édouard Philippe",
    party: "Horizons",
    family: "Centre et centre droit",
    initials: "EP",
    color: "#1d4ed8",
    axes: { eco: 1.2, soc: 1.4, ecol: 0.7, nuc: 1.5, reg: 0.9, eu: 1.0, inst: 0.7 },
    summary: "Ancien Premier ministre défendant une ligne libérale-conservatrice centrée sur le redressement rigoureux de la dette, l'allongement de la durée de travail, la modernisation de l'État et le renforcement des fonctions régaliennes.",
    pillars: [
      { title: "Rigueur budgétaire", text: "Réduction structurelle de la dette et réforme du modèle social pour sa soutenabilité." },
      { title: "Travail & Retraites", text: "Allongement assumé de la durée de cotisation et incitations fortes à l'activité." },
      { title: "Régalien", text: "Fermeté sur la sécurité et la justice couplée à une décentralisation pragmatique." }
    ],
    source: "Sources : Synthèses publiques LCP et ÉlyséeScope (fin 2026)."
  },
  {
    id: "villepin",
    name: "Dominique de Villepin",
    party: "La France humaniste",
    family: "Centre et centre droit",
    initials: "DV",
    color: "#4338ca",
    axes: { eco: -0.1, soc: -0.2, ecol: -0.8, nuc: 0.6, reg: -0.4, eu: -0.3, inst: -0.6 },
    summary: "Porte un gaullisme social et humaniste : indépendance diplomatique de la France, rétablissement des comptes publics par la croissance, prix du carbone pour la transition écologique, fraternité sociale et conventions citoyennes.",
    pillars: [
      { title: "Diplomatie indépendante", text: "Autonomie stratégique de la France vis-à-vis des blocs et défense du multilatéralisme." },
      { title: "Écologie & Économie", text: "Neutralité carbone 2050 via un prix du carbone juste et croissance par le travail." },
      { title: "Démocratie & Cohésion", text: "Conventions citoyennes, référendums et protection des plus vulnérables." }
    ],
    source: "Sources : Synthèses publiques LCP et ÉlyséeScope (projet « France 2027 », fin 2026)."
  },

  // --- Droite et droite souverainiste ---
  {
    id: "retailleau",
    name: "Bruno Retailleau",
    party: "Les Républicains (LR)",
    family: "Droite et droite souverainiste",
    initials: "BR",
    color: "#1e3a8a",
    axes: { eco: 1.3, soc: 1.4, ecol: 1.1, nuc: 1.6, reg: 1.6, eu: -0.3, inst: 1.4 },
    summary: "Incarne une droite régalienne et libérale : restauration de l'autorité de l'État, durcissement migratoire et pénal, baisse importante des dépenses publiques et allègement des charges pour les entreprises.",
    pillars: [
      { title: "Ordre & Immigration", text: "Contrôle strict de l'immigration, limitation des aides aux étrangers et fermeté judiciaire." },
      { title: "Économie libérale", text: "Coupes dans la dépense publique, baisse des impôts de production et simplification." },
      { title: "Autorité de l'État", text: "Restauration de l'autorité républicaine et soutien massif au nucléaire." }
    ],
    source: "Sources : Synthèses publiques LCP, ÉlyséeScope et data.gouv.fr (fin 2026)."
  },
  {
    id: "lisnard",
    name: "David Lisnard",
    party: "Nouvelle Énergie",
    family: "Droite et droite souverainiste",
    initials: "DL",
    color: "#1e40af",
    axes: { eco: 1.9, soc: 1.7, ecol: 1.4, nuc: 1.5, reg: 1.4, eu: 0.1, inst: -0.3 },
    summary: "Maire de Cannes, il défend une droite libérale, conservatrice et radicalement décentralisatrice : suppression de taxes de production, réduction de la bureaucratie étatique, liberté économique et fermeté sur le droit du sol.",
    pillars: [
      { title: "Choc de liberté économique", text: "Suppression de la C3S, allègement massif des normes et baisse drastique de la dépense publique." },
      { title: "Décentralisation radicale", text: "Transfert massif de compétences et d'autonomie fiscale aux maires et territoires." },
      { title: "Immigration", text: "Durcissement du droit du sol, refonte de l'AME et hausse des capacités de rétention." }
    ],
    source: "Sources : Synthèses publiques Nouvelle Énergie, Votons-2027 et Repère2027 (fin 2026)."
  },
  {
    id: "bertrand",
    name: "Xavier Bertrand",
    party: "Nous France",
    family: "Droite et droite souverainiste",
    initials: "XB",
    color: "#2563eb",
    axes: { eco: 0.4, soc: 0.2, ecol: 0.4, nuc: 1.3, reg: 0.9, eu: 0.6, inst: 0.1 },
    summary: "Président des Hauts-de-France, il défend une droite sociale et territoriale : revalorisation du travail et des salaires nets, défense des services publics locaux (santé, école), protection industrielle et sécurité du quotidien.",
    pillars: [
      { title: "République des territoires", text: "Pouvoirs locaux renforcés, défense de l'hôpital de proximité et de l'école rurale." },
      { title: "Travail & Industrie", text: "Revalorisation du travail, soutien aux PME industrielles et souveraineté stratégique européenne." },
      { title: "Sécurité", text: "Fermeté pénale et soutien opérationnel aux forces de l'ordre." }
    ],
    source: "Sources : Synthèses publiques Votons-2027, Poligraph, Civiqo et ÉlyséeScope (fin 2026)."
  },
  {
    id: "dupont-aignan",
    name: "Nicolas Dupont-Aignan",
    party: "Debout la France (DLF)",
    family: "Droite et droite souverainiste",
    initials: "NDA",
    color: "#312e81",
    axes: { eco: 0.5, soc: 0.4, ecol: 0.6, nuc: 1.6, reg: 1.5, eu: -1.4, inst: 0.8 },
    summary: "Gaulliste souverainiste prônant le patriotisme économique en faveur des PME et de la réindustrialisation, la baisse ciblée des prélèvements, un renforcement massif de la justice et des prisons, et la révision des traités européens.",
    pillars: [
      { title: "Patriotisme économique", text: "Priorité aux PME françaises, allègement ciblé des charges et réindustrialisation." },
      { title: "Souveraineté", text: "Révision profonde des traités européens et primauté de la loi française." },
      { title: "Sécurité & Justice", text: "Plan massif pour la justice, les places de prison et le contrôle migratoire." }
    ],
    source: "Sources : Synthèses publiques Votons-2027 (fin 2026)."
  },
  {
    id: "philippot",
    name: "Florian Philippot",
    party: "Les Patriotes",
    family: "Droite et droite souverainiste",
    initials: "FP",
    color: "#475569",
    axes: { eco: -0.6, soc: -0.5, ecol: 1.2, nuc: 1.2, reg: 1.4, eu: -2.0, inst: -1.2 },
    summary: "Défend un souverainisme intégral : sortie de l'UE, de l'euro et de l'OTAN (Frexit), instauration du Référendum d'Initiative Citoyenne (RIC) en toutes matières, rétablissement des frontières et défense du pouvoir d'achat.",
    pillars: [
      { title: "Frexit & Souveraineté", text: "Sortie unilatérale de l'Union européenne, de la zone euro et de l'OTAN." },
      { title: "Démocratie directe", text: "Instauration du RIC en toutes matières (législatif, constituant, révocatoire)." },
      { title: "Frontières & Pouvoir d'achat", text: "Contrôle total des frontières nationales et refus des politiques d'austérité européennes." }
    ],
    source: "Sources : Synthèses publiques Votons-2027 et Civiqo (fin 2026)."
  },
  {
    id: "asselineau",
    name: "François Asselineau",
    party: "Union populaire républicaine (UPR)",
    family: "Droite et droite souverainiste",
    initials: "FA",
    color: "#334155",
    axes: { eco: 0.0, soc: -0.1, ecol: 0.5, nuc: 1.5, reg: 0.6, eu: -1.9, inst: 1.1 },
    summary: "Propose un souverainisme juridique et géopolitique fondé sur le déclenchement de l'article 50 pour sortir de l'UE, de l'euro et de l'OTAN, tout en préservant le cadre institutionnel gaulliste de la Ve République.",
    pillars: [
      { title: "Sortie juridique (Art. 50)", text: "Sortie de l'UE, de l'euro et de l'OTAN pour recouvrer la souveraineté monétaire et législative." },
      { title: "Institutions gaullistes", text: "Attachement à l'esprit originel de la Constitution de 1958 et à la neutralité de l'État." },
      { title: "Services publics & Énergie", text: "Nationalisation des secteurs stratégiques privatisés sous l'effet des directives UE et soutien au nucléaire." }
    ],
    source: "Sources : Synthèses publiques BoussolePolitique, Votons-2027 et ÉlyséeScope (fin 2026)."
  },

  // --- Extrême droite ---
  {
    id: "lepen",
    name: "Marine Le Pen",
    party: "Rassemblement national (RN)",
    family: "Extrême droite",
    initials: "MLP",
    color: "#1e293b",
    axes: { eco: -0.3, soc: -0.4, ecol: 1.0, nuc: 1.4, reg: 1.8, eu: -1.3, inst: 0.2 },
    summary: "Porte la doctrine de la « priorité nationale » (avec une ligne partagée au sein du RN avec Jordan Bardella) : maîtrise drastique de l'immigration, baisse de la TVA sur l'énergie, carrières longues et Europe des nations.",
    pillars: [
      { title: "Priorité nationale", text: "Quotas migratoires, restriction du droit du sol et priorité aux Français pour logements et aides." },
      { title: "Pouvoir d'achat", text: "Baisse de la TVA sur les carburants, le gaz et l'électricité, aménagement pour les carrières longues." },
      { title: "Europe des nations", text: "Primauté du droit national sur les normes européennes sans sortie de l'euro, référendums." }
    ],
    source: "Sources : Synthèses publiques LCP, ÉlyséeScope et Public Sénat (fin 2026)."
  },
  {
    id: "zemmour",
    name: "Éric Zemmour",
    party: "Reconquête",
    family: "Extrême droite",
    initials: "EZ",
    color: "#0f172a",
    axes: { eco: 1.8, soc: 1.6, ecol: 1.7, nuc: 1.7, reg: 2.0, eu: -1.7, inst: 1.7 },
    summary: "Défend un projet identitaire et économiquement libéral : arrêt de l'immigration extra-européenne, choc fiscal pour les entreprises et les successions, tolérance zéro sécuritaire et autorité de la loi française.",
    pillars: [
      { title: "Immigration zéro", text: "Arrêt de l'immigration extra-européenne, suppression du regroupement familial et expulsions." },
      { title: "Choc fiscal libéral", text: "Baisse massive des impôts de production, des droits de succession et des dépenses publiques." },
      { title: "Autorité & Identité", text: "Tolérance zéro dans l'espace public et primauté absolue de la loi nationale." }
    ],
    source: "Sources : Synthèses publiques LCP et Poligraph (fin 2026)."
  }
];

const QUESTIONS = [
  {
    id: 1,
    theme: "Social & Retraites",
    title: "Quelle orientation privilégiez-vous pour le système des retraites ?",
    context: "Le financement des pensions, l'âge légal de départ et la prise en compte de la pénibilité restent au cœur des débats.",
    options: [
      { text: "Rétablir la retraite à 60 ans et indexer toutes les pensions sur l'inflation en augmentant les cotisations sur le capital.", weights: { soc: -2.0, eco: -1.6 } },
      { text: "Revenir sur les 64 ans en modulant le départ selon la pénibilité et les carrières longues.", weights: { soc: -0.7, eco: -0.4 } },
      { text: "Maintenir l'âge légal actuel avec des aménagements ciblés sur la pénibilité et l'emploi des seniors.", weights: { soc: 0.7, eco: 0.6 } },
      { text: "Poursuivre l'allongement de la durée de cotisation et développer une part de capitalisation pour équilibrer les comptes.", weights: { soc: 1.8, eco: 1.6 } },
      { text: "Garantir une pension minimale décente financée par une fiscalité plus progressive sur les hauts revenus.", weights: { soc: -0.5, eco: -0.6 } }
    ]
  },
  {
    id: 2,
    theme: "Pouvoir d'achat",
    title: "Comment l'État doit-il agir face au coût de la vie (énergie, alimentation) ?",
    context: "Les programmes divergent entre encadrement des prix, baisse de TVA sur l'énergie et allègement des charges.",
    options: [
      { text: "Bloquer les prix des produits de première nécessité et de l'énergie tout en taxant les superprofits.", weights: { eco: -1.8, soc: -1.7 } },
      { text: "Baisser fortement la TVA et les taxes sur les carburants, le gaz et l'électricité pour tous les ménages.", weights: { eco: -0.3, soc: -0.3, eu: -0.8 } },
      { text: "Aider en priorité les ménages modestes par des chèques ciblés et un bouclier social sur les tarifs essentiels.", weights: { eco: -0.4, soc: -0.5 } },
      { text: "Alléger les cotisations salariales sur les salaires pour augmenter le revenu net issu du travail.", weights: { eco: 1.0, soc: 0.9 } },
      { text: "Réduire massivement la dépense publique et les impôts pour libérer la croissance et le pouvoir d'achat.", weights: { eco: 1.9, soc: 1.6 } }
    ]
  },
  {
    id: 3,
    theme: "Travail & Salaires",
    title: "Quelle politique adopter concernant le SMIC, les salaires et l'emploi ?",
    context: "Entre indexation générale, partage du temps de travail, revalorisation ciblée et baisse du coût du travail.",
    options: [
      { text: "Indexer automatiquement tous les salaires sur l'inflation et interdire les licenciements dans les groupes bénéficiaires.", weights: { soc: -2.0, eco: -2.0 } },
      { text: "Revaloriser nettement le SMIC, encourager le passage aux 32 heures et renforcer le dialogue social.", weights: { soc: -1.4, eco: -1.2 } },
      { text: "Exonérer de charges les hausses de salaires et les heures supplémentaires tout en défendant les PME françaises.", weights: { soc: 0.2, eco: 0.4 } },
      { text: "Développer l'intéressement, la participation et la formation professionnelle sans hausse administrative du SMIC.", weights: { soc: 0.9, eco: 0.9 } },
      { text: "Assouplir fortement le droit du travail et supprimer les seuils sociaux pour favoriser l'embauche.", weights: { soc: 1.8, eco: 1.8 } }
    ]
  },
  {
    id: 4,
    theme: "Fiscalité",
    title: "Comment réformer la fiscalité des plus hauts revenus et du patrimoine ?",
    context: "Le niveau d'imposition du capital, des successions et des grandes fortunes oppose nettement les projets.",
    options: [
      { text: "Exproprier ou taxer très fortement les grandes fortunes et les dividendes pour redistribuer massivement les richesses.", weights: { eco: -2.0, soc: -1.6 } },
      { text: "Instaurer un impôt plancher sur les très hauts patrimoines et sur les actifs les plus polluants.", weights: { eco: -1.1, ecol: -1.0 } },
      { text: "Supprimer les niches fiscales jugées injustifiées et relever l'impôt sur les très hauts revenus.", weights: { eco: -0.6, soc: -0.5 } },
      { text: "Maintenir une fiscalité stable sur l'épargne et l'investissement sans créer de nouvel impôt sur la fortune.", weights: { eco: 0.8 } },
      { text: "Alléger drastiquement les impôts de production, les droits de succession et la fiscalité du capital.", weights: { eco: 1.9, soc: 1.4 } }
    ]
  },
  {
    id: 5,
    theme: "Finances publiques",
    title: "Quelle stratégie adopter face à la dette et au déficit publics de la France ?",
    context: "La réduction des déficits divise entre coupes budgétaires, hausses de recettes fiscales et remise en cause des règles européennes.",
    options: [
      { text: "Refuser les critères d'austérité européens et annuler ou renégocier la part jugée illégitime de la dette.", weights: { eco: -1.8, eu: -1.3 } },
      { text: "Financer l'investissement écologique et social par une fiscalité accrue sur le capital plutôt que par des coupes publiques.", weights: { eco: -1.1, ecol: -1.0, soc: -1.0 } },
      { text: "Stabiliser les comptes par des économies ciblées et la lutte contre la fraude sans sacrifier l'hôpital ni l'école.", weights: { eco: 0.1, soc: -0.1 } },
      { text: "Appliquer des gels budgétaires stricts et rationaliser le modèle social pour maîtriser la dette.", weights: { eco: 1.1, soc: 1.2 } },
      { text: "Opérer des coupes massives dans la dépense publique, les aides sociales et les effectifs administratifs.", weights: { eco: 1.9, soc: 1.7 } }
    ]
  },
  {
    id: 6,
    theme: "Industrie & Économie",
    title: "Comment réindustrialiser la France et orienter la commande publique ?",
    context: "La relocalisation passe selon les candidats par la socialisation, le protectionnisme ou un choc de compétitivité.",
    options: [
      { text: "Socialiser ou nationaliser les grands groupes industriels stratégiques pour planifier la production.", weights: { eco: -1.9, soc: -1.5, nuc: 0.4 } },
      { text: "Réserver la commande publique aux PME françaises et européennes engagées dans la transition écologique.", weights: { eco: -0.3, ecol: -1.2, eu: 0.9, nuc: 0.5 } },
      { text: "Mettre en place un patriotisme économique national avec préférence française dans les marchés publics.", weights: { eco: 0.1, eu: -1.4, nuc: 1.2 } },
      { text: "Alléger les impôts de production et les normes pour rendre les usines françaises plus compétitives.", weights: { eco: 1.5, ecol: 1.1, nuc: 1.3 } },
      { text: "Bâtir une politique industrielle européenne commune appuyée sur l'innovation et la transition bas-carbone.", weights: { eco: 0.4, eu: 1.6, nuc: 0.2 } }
    ]
  },
  {
    id: 7,
    theme: "Énergie & Nucléaire",
    title: "Quelle place accorder à l'énergie nucléaire dans le mix électrique français ?",
    context: "Le nucléaire divise profondément, y compris au sein de la gauche et des écologistes.",
    options: [
      { text: "Programmer la sortie du nucléaire et viser 100 % d'énergies renouvelables grâce à la sobriété énergétique.", weights: { nuc: -2.0, ecol: -1.5 } },
      { text: "Réduire progressivement la part du nucléaire au profit d'un déploiement massif du solaire et de l'éolien.", weights: { nuc: -1.3, ecol: -1.1 } },
      { text: "Conserver le parc nucléaire existant tout en développant les énergies renouvelables de manière équilibrée.", weights: { nuc: 0.4, ecol: -0.4 } },
      { text: "Faire du nucléaire (nouveaux EPR2) un pilier indispensable pour décarboner tout en pratiquant la sobriété.", weights: { nuc: 1.5, ecol: -1.2 } },
      { text: "Relancer massivement le nucléaire civil (public ou privé) et freiner le développement des éoliennes.", weights: { nuc: 1.9, ecol: 1.1 } }
    ]
  },
  {
    id: 8,
    theme: "Transition écologique & Sobriété",
    title: "Quelle place donner aux limites planétaires, à la sobriété et aux normes climatiques ?",
    context: "Entre décroissance assumée, écologie de combat, transition pragmatique et pause normative.",
    options: [
      { text: "Inscrire les limites planétaires au-dessus de toute loi budgétaire, sanctuariser les terres et réduire la consommation matérielle.", weights: { ecol: -2.0, eco: -0.7, nuc: -0.5 } },
      { text: "Planifier une transition écologique sociale : sortie rapide des pesticides, rénovation thermique obligatoire et fret ferroviaire.", weights: { ecol: -1.5, soc: -0.8, nuc: -1.4 } },
      { text: "Instaurer un prix juste du carbone et accompagner techniquement et financièrement la transition des ménages.", weights: { ecol: -0.6, eco: 0.0, nuc: 0.5 } },
      { text: "Miser sur l'innovation technologique et l'écologie incitative sans contraindre la croissance ni les automobilistes.", weights: { ecol: 0.8, eco: 0.9, nuc: 1.3 } },
      { text: "Supprimer les contraintes climatiques et normes environnementales jugées pénalisantes pour l'industrie et l'agriculture.", weights: { ecol: 1.8, eco: 1.4, nuc: 1.5 } }
    ]
  },
  {
    id: 9,
    theme: "Logement & Territoires ruraux",
    title: "Comment répondre à la crise du logement et au recul des services publics locaux ?",
    context: "Encadrement des loyers, construction privée, DPE ou priorité territoriale.",
    options: [
      { text: "Construire massivement des logements publics, réquisitionner les logements vacants et encadrer strictement les loyers.", weights: { soc: -1.9, eco: -1.7 } },
      { text: "Garantir par la loi la présence des services publics en milieu rural et financer à 100 % la rénovation thermique des ménages modestes.", weights: { soc: -1.1, ecol: -1.2, eco: -0.8 } },
      { text: "Lancer un plan massif de construction mixte tout en maintenant des aides ciblées à la rénovation énergétique.", weights: { soc: -0.2, eco: 0.2 } },
      { text: "Donner la priorité aux citoyens français dans le logement social et soutenir l'accession à la propriété.", weights: { reg: 1.6, soc: 0.0 } },
      { text: "Suspendre les interdictions liées au DPE et relancer la construction privée par des baisses de normes et d'impôts.", weights: { eco: 1.6, ecol: 1.4 } }
    ]
  },
  {
    id: 10,
    theme: "Immigration & Asile",
    title: "Quelle politique migratoire la France doit-elle appliquer ?",
    context: "Régularisation, accueil européen coordonné, quotas parlementaires ou arrêt de l'immigration extra-européenne.",
    options: [
      { text: "Régulariser les travailleurs sans-papiers, supprimer les centres de rétention et garantir la liberté d'installation.", weights: { reg: -2.0, eu: -0.3 } },
      { text: "Organiser un accueil digne et solidaire coordonné à l'échelle européenne tout en renforçant les moyens d'intégration.", weights: { reg: -1.0, eu: 1.3 } },
      { text: "Exécuter fermement les OQTF tout en maintenant une immigration professionnelle régulée dans les métiers en tension.", weights: { reg: 0.4, eu: 0.6 } },
      { text: "Fixer des quotas annuels stricts votés par le Parlement, rétablir des contrôles nationaux et restreindre le droit d'asile.", weights: { reg: 1.6, eu: -1.1 } },
      { text: "Mettre fin à l'immigration extra-européenne, supprimer le regroupement familial et organiser des expulsions systématiques.", weights: { reg: 2.0, eu: -1.6 } }
    ]
  },
  {
    id: 11,
    theme: "Aides sociales & Nationalité",
    title: "Quelles conditions d'accès aux aides sociales et au droit du sol souhaitez-vous ?",
    context: "La question du lien entre nationalité, résidence durable et protection sociale structure le débat.",
    options: [
      { text: "Garantir l'égalité absolue des droits sociaux et ouvrir le droit de vote aux élections locales à tous les résidents.", weights: { reg: -1.8, inst: -1.2 } },
      { text: "Maintenir l'universalité républicaine des droits sociaux et le droit du sol tout en luttant contre le travail dissimulé.", weights: { reg: -0.5, soc: -0.4 } },
      { text: "Conditionner certaines aides non contributives à plusieurs années de résidence régulière et renforcer les contrôles anti-fraude.", weights: { reg: 0.9, soc: 0.8 } },
      { text: "Inscrire la priorité nationale dans la Constitution pour les aides sociales et restreindre fortement le droit du sol.", weights: { reg: 1.8, inst: 0.5 } },
      { text: "Supprimer l'Aide médicale d'État (hors urgences vitales), abolir le droit du sol et réserver la solidarité aux nationaux.", weights: { reg: 2.0, eco: 1.2 } }
    ]
  },
  {
    id: 12,
    theme: "Sécurité, Police & Justice",
    title: "Quelle orientation privilégiez-vous pour la police et la réponse pénale ?",
    context: "Entre refondation des pratiques policières, justice de proximité, sévérité pénale et tolérance zéro.",
    options: [
      { text: "Dissoudre les unités d'intervention contestées, lutter contre les violences policières et privilégier la prévention sociale.", weights: { reg: -2.0, inst: -1.2 } },
      { text: "Développer la police de proximité, renforcer les moyens de la justice et privilégier les alternatives à l'incarcération.", weights: { reg: -1.1, inst: -0.5 } },
      { text: "Garantir l'État de droit en augmentant les moyens des magistrats, de la police et la lutte contre le narcotrafic.", weights: { reg: 0.3, inst: 0.4 } },
      { text: "Instaurer des peines minimales automatiques, construire de nouvelles prisons et accroître les effectifs de police.", weights: { reg: 1.4, inst: 0.9 } },
      { text: "Appliquer la tolérance zéro, abaisser la majorité pénale et expulser systématiquement tout délinquant étranger.", weights: { reg: 2.0, inst: 1.5 } }
    ]
  },
  {
    id: 13,
    theme: "Éducation & École",
    title: "Quelle transformation prioritaire pour l'école et l'enseignement supérieur ?",
    context: "Moyens humains, suppression de Parcoursup, savoirs fondamentaux, tenue commune ou sélection.",
    options: [
      { text: "Supprimer Parcoursup, réduire fortement les effectifs par classe et revaloriser massivement les enseignants.", weights: { soc: -1.8, inst: -1.1 } },
      { text: "Garantir la gratuité intégrale (cantines, fournitures), la mixité sociale et l'accompagnement éducatif renforcé.", weights: { soc: -1.1, eco: -0.8 } },
      { text: "Recentrer sur les savoirs fondamentaux, l'autorité à l'école et le développement de l'apprentissage.", weights: { soc: 0.7, inst: 0.8 } },
      { text: "Donner une large autonomie aux établissements scolaires et renforcer l'orientation vers les filières professionnelles.", weights: { eco: 1.2, soc: 1.1 } },
      { text: "Rétablir la sélection à l'entrée du lycée et de l'université, réaffirmer la transmission historique et le mérite.", weights: { soc: 1.6, reg: 1.3, inst: 1.5 } }
    ]
  },
  {
    id: 14,
    theme: "Santé & Hôpital public",
    title: "Comment résoudre la crise de l'hôpital public et des déserts médicaux ?",
    context: "Pôle public du médicament, régulation de l'installation des médecins ou coopération public-privé.",
    options: [
      { text: "Créer un pôle public du médicament et de l'autonomie, supprimer les dépassements d'honoraires et socialiser les cliniques.", weights: { soc: -1.9, eco: -1.8 } },
      { text: "Revaloriser fortement les métiers du soin public et réguler l'installation des médecins dans les zones sur-dotées.", weights: { soc: -1.0, eco: -0.7 } },
      { text: "Ouvrir des maisons de santé dans chaque territoire et développer la délégation d'actes sans contraindre les médecins.", weights: { soc: 0.2, eco: 0.3 } },
      { text: "Miser sur des incitations financières dans les déserts médicaux et une coopération renforcée avec le secteur privé.", weights: { soc: 1.1, eco: 1.2 } },
      { text: "Alléger la bureaucratie hospitalière, ouvrir le financement à l'initiative privée et responsabiliser les assurés.", weights: { soc: 1.7, eco: 1.7 } }
    ]
  },
  {
    id: 15,
    theme: "Institutions & Référendums",
    title: "Faut-il changer la Constitution et les institutions de la Ve République ?",
    context: "Entre VIe République, RIC intégral, Chambre citoyenne écologique et maintien d'une Ve République forte.",
    options: [
      { text: "Convoquer une Assemblée constituante pour instaurer une VIe République parlementaire, supprimer le 49.3 et révoquer les élus.", weights: { inst: -2.0 } },
      { text: "Instaurer le Référendum d'Initiative Citoyenne (RIC) intégral en toutes matières pour redonner le pouvoir direct au peuple.", weights: { inst: -1.4 } },
      { text: "Créer une Chambre citoyenne dotée d'un veto écologique et introduire une dose de proportionnelle.", weights: { inst: -1.0, ecol: -1.2 } },
      { text: "Conserver la Ve République tout en recourant plus souvent aux référendums et aux conventions citoyennes.", weights: { inst: 0.1 } },
      { text: "Préserver la solidité présidentielle de la Ve République et renforcer l'autorité exécutive de l'État.", weights: { inst: 1.6 } }
    ]
  },
  {
    id: 16,
    theme: "Décentralisation & État",
    title: "Quelle répartition des pouvoirs entre l'État central, les élus locaux et les citoyens ?",
    context: "Décentralisation libérale, République des territoires, contrôle ouvrier ou État régalien centralisé.",
    options: [
      { text: "Transférer le pouvoir décisionnel aux assemblées locales de travailleurs, d'usagers et d'habitants.", weights: { inst: -1.7, eco: -1.8 } },
      { text: "Renforcer les budgets et les compétences des collectivités pour préserver les services publics et l'écologie locale.", weights: { inst: -0.6, soc: -0.7, ecol: -0.6 } },
      { text: "Bâtir une « République des territoires » en donnant aux maires et régions davantage de liberté d'action.", weights: { inst: 0.0, eco: 0.5 } },
      { text: "Mener une décentralisation radicale en supprimant des strates et en transférant l'autonomie fiscale aux communes.", weights: { inst: -0.3, eco: 1.7 } },
      { text: "Réaffirmer un État central fort et stratège, garant de l'unité nationale et de la maîtrise budgétaire locale.", weights: { inst: 1.5, eco: 0.8 } }
    ]
  },
  {
    id: 17,
    theme: "Union européenne & Euro",
    title: "Quelle relation la France doit-elle avoir avec l'Union européenne et la zone euro ?",
    context: "Entre fédéralisme européen, Europe des nations, désobéissance aux traités ou sortie unilatérale (Frexit).",
    options: [
      { text: "Sortir unilatéralement de l'Union européenne et de la zone euro (Frexit / article 50) pour recouvrer la souveraineté totale.", weights: { eu: -2.0 } },
      { text: "Rétablir la primauté de la Constitution française sur le droit européen et transformer l'UE en Europe des nations.", weights: { eu: -1.4, reg: 1.1 } },
      { text: "Désobéir aux directives libérales et aux critères budgétaires européens dès qu'ils bloquent le progrès social ou écologique.", weights: { eu: -1.1, eco: -1.2 } },
      { text: "Poursuivre une coopération européenne pragmatique sur l'industrie et l'énergie sans transfert fédéral supplémentaire.", weights: { eu: 0.7 } },
      { text: "Accélérer vers une souveraineté européenne intégrée avec budget commun, fiscalité harmonisée et majorité qualifiée.", weights: { eu: 1.9 } }
    ]
  },
  {
    id: 18,
    theme: "Défense, OTAN & Diplomatie",
    title: "Quelle doctrine de défense et d'alliances internationales privilégiez-vous ?",
    context: "Défense européenne intégrée, autonomie stratégique gaulliste, retrait de l'OTAN ou désarmement.",
    options: [
      { text: "Quitter l'OTAN et toute alliance militaire occidentale au profit d'une politique de désarmement et de solidarité internationale.", weights: { eu: -1.3, eco: -1.6, reg: -1.2 } },
      { text: "Sortir complètement de l'OTAN et refuser toute armée européenne pour une défense strictement nationale.", weights: { eu: -1.9, reg: 1.1 } },
      { text: "Prôner une diplomatie gaulliste indépendante et non-alignée sur les blocs tout en gardant la dissuasion nucléaire.", weights: { eu: -0.6, inst: 0.2 } },
      { text: "Maintenir notre autonomie stratégique et augmenter les budgets de défense en restant un allié fiable dans l'OTAN.", weights: { eu: 0.6, reg: 0.9 } },
      { text: "Construire une véritable défense européenne intégrée en soutien ferme à l'Ukraine et aux démocraties.", weights: { eu: 1.8, reg: -0.1 } }
    ]
  },
  {
    id: 19,
    theme: "Agriculture & Alimentation",
    title: "Comment concilier revenu agricole, souveraineté alimentaire et écologie ?",
    context: "Normes environnementales, eau, pesticides et accords de libre-échange divisent profondément.",
    options: [
      { text: "Sortir rapidement des pesticides, généraliser l'agro-écologie paysanne et stopper l'accaparement de l'eau.", weights: { ecol: -1.9, eco: -0.8 } },
      { text: "Garantir des prix planchers rémunérateurs aux agriculteurs et sortir des traités de libre-échange agricoles.", weights: { eco: -1.1, eu: -1.1, ecol: -0.4 } },
      { text: "Imposer des clauses miroirs strictes dans les accords européens tout en accompagnant la transition agricole.", weights: { ecol: -0.6, eu: 1.2 } },
      { text: "Alléger les charges des exploitations, faciliter les réserves d'eau et limiter les surtranspositions de normes.", weights: { ecol: 1.0, eco: 1.0 } },
      { text: "Supprimer les contraintes écologiques européennes et nationales pesant sur la compétitivité des agriculteurs.", weights: { ecol: 1.8, eu: -0.8 } }
    ]
  },
  {
    id: 20,
    theme: "Numérique & IA",
    title: "Quelle régulation face à l'intelligence artificielle et aux géants du numérique ?",
    context: "Compétitivité technologique, régulation algorithmique européenne, souveraineté des données ou contrôle public.",
    options: [
      { text: "Socialiser les infrastructures numériques critiques et protéger les travailleurs contre l'automatisation non partagée.", weights: { eco: -1.8, soc: -1.6 } },
      { text: "Réguler strictement les algorithmes et plateformes au niveau européen et taxer fortement leurs revenus.", weights: { eu: 1.7, eco: -0.7, ecol: -0.4 } },
      { text: "Développer un cloud et une IA souverains nationaux en réservant les commandes publiques aux acteurs français.", weights: { eu: -1.1, reg: 0.5 } },
      { text: "Encadrer l'usage des réseaux sociaux chez les mineurs tout en modernisant les services publics par l'IA.", weights: { inst: 0.6, soc: 0.3 } },
      { text: "Alléger les contraintes réglementaires européennes sur l'IA pour attirer les capitaux et bâtir des champions privés.", weights: { eco: 1.5, eu: 0.4 } }
    ]
  }
];
