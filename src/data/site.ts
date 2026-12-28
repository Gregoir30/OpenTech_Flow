/**
 * Source unique du contenu du site.
 *
 * Toute information affichée (coordonnées, offres, parcours, réalisations, FAQ)
 * est définie ici, puis réutilisée par les composants ET par les données structurées.
 * Les points qui restent à confirmer par Grégoir SABA sont listés dans docs/A-VALIDER.md.
 */

export const SITE = {
  url: 'https://gregoir30.github.io/OpenTech_Flow/',
  name: 'OpenTech Flow',
  owner: 'Grégoir SABA',
  locale: 'fr',
  defaultTitle: 'OpenTech Flow | Développement web, mobile et cybersécurité à Lomé',
  defaultDescription:
    "Sites web, applications métier et mobiles, cybersécurité et réseaux : OpenTech Flow accompagne les organisations à Lomé, au Togo et à distance.",
  lastUpdate: '2026-12-23',
};

export const CONTACT = {
  phoneDisplay: '+228 90 41 61 17',
  phone: '+22890416117',
  whatsapp: '22890416117',
  email: 'gregoiresaba15@gmail.com',
  district: 'Avédji',
  city: 'Lomé',
  region: 'Maritime',
  country: 'TG',
  countryName: 'Togo',
  geo: { lat: 6.2056, lng: 1.1813 },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=6.2057609%2C1.180628',
  /** Carte intégrée, fournie par Grégoir (Google Maps, « Intégrer une carte ») */
  mapsEmbed: 'https://www.google.com/maps/embed?pb=!1m21!1m12!1m3!1d495.80479801356086!2d1.1806279890338216!3d6.205760866038144!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m6!3e6!4m3!3m2!1d6.2057609!2d1.180628!4m0!5e0!3m2!1sfr!2stg!4v1798492488674!5m2!1sfr!2stg',
  github: 'https://github.com/Gregoir30',
  linkedin: 'https://www.linkedin.com/in/gregoirsaba/',
  cv: 'asset/CV_Gregoir_SABA.pdf',
  responseTime: 'sous 48 h ouvrées',
};

export const waLink = (text: string) =>
  `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;

/* ─── Offres ─────────────────────────────────────────────── */

export interface Service {
  id: 'web' | 'mobile' | 'audit' | 'reseau' | 'serveur';
  icon: string;
  title: string;
  summary: string;
  deliverables: string[];
  stack: string[];
  priceFrom: number | null;
}

export const SERVICES: Service[] = [
  {
    id: 'web',
    icon: 'globe',
    title: 'Développement web et applications métier',
    summary:
      "Sites institutionnels, plateformes et outils de gestion sur mesure, conçus pour être rapides, référencés et simples à administrer.",
    deliverables: ['site vitrine ou institutionnel', 'application de gestion et back-office', 'paiement Flooz et T-Money', 'référencement local'],
    stack: ['Laravel', 'React', 'Next.js', 'MySQL'],
    priceFrom: 150000,
  },
  {
    id: 'mobile',
    icon: 'smartphone',
    title: 'Développement mobile',
    summary:
      'Applications Android et iOS développées avec Flutter, reliées à votre back-office et aux moyens de paiement locaux.',
    deliverables: ['application Android et iOS', 'authentification et rôles', 'notifications', 'publication sur les stores'],
    stack: ['Flutter', 'Dart', 'Firebase'],
    priceFrom: 250000,
  },
  {
    id: 'audit',
    icon: 'shield',
    title: 'Cybersécurité et audit applicatif',
    summary:
      "Évaluation de la sécurité de vos applications web selon les recommandations OWASP, avec un rapport de corrections priorisées.",
    deliverables: ['cadrage du périmètre', 'tests OWASP Top 10', 'rapport classé par gravité', 'accompagnement aux corrections'],
    stack: ['OWASP', 'Burp Suite', 'Nmap'],
    priceFrom: 180000,
  },
  {
    id: 'reseau',
    icon: 'network',
    title: 'Réseaux et infrastructures',
    summary:
      "Conception, installation et sécurisation de réseaux d'entreprise : câblage, Wi-Fi, pare-feu, VPN et segmentation.",
    deliverables: ["plan d'adressage", 'configuration des équipements', 'pare-feu et VPN', 'documentation du réseau'],
    stack: ['Cisco', 'pfSense', 'VLAN', 'VPN'],
    priceFrom: 120000,
  },
  {
    id: 'serveur',
    icon: 'server',
    title: 'Administration système et serveurs',
    summary:
      'Déploiement, durcissement et maintenance de serveurs Linux pour héberger vos applications de façon stable et protégée.',
    deliverables: ['déploiement Nginx', 'durcissement (UFW, Fail2Ban, SSH)', 'certificats SSL', 'sauvegardes et supervision'],
    stack: ['Debian', 'Ubuntu', 'Nginx', 'Docker'],
    priceFrom: 120000,
  },
];

export const formatFCFA = (n: number) => `${n.toLocaleString('fr-FR').replace(/ /g, ' ')} FCFA`;

/* ─── Conditions commerciales ───────────────────────────── */

export const PAYMENT = {
  deposit: 40,
  balance: 60,
  methods: ['Flooz', 'T-Money', 'virement bancaire'],
  cashNote: 'paiement en espèces possible pour les clients situés à Lomé',
};

export const DELIVERY = [
  { label: 'site vitrine', delay: '2 semaines environ' },
  { label: 'application web métier', delay: '6 semaines environ' },
  { label: 'application mobile Flutter', delay: 'à partir de 8 semaines, publication sur les stores comprise' },
  { label: 'audit de sécurité applicative', delay: '1 semaine environ, rapport compris' },
  { label: 'installation réseau ou configuration de serveur', delay: '1 semaine environ' },
];

export const DELIVERY_START = "Ces délais courent à partir de la réception de l'acompte et des contenus (textes, logos, photos) fournis par le client.";

export const HOURS = {
  weekdays: { label: 'du lundi au vendredi', opens: '08:00', closes: '18:00', display: 'de 8 h à 18 h' },
  saturday: { label: 'le samedi', opens: '09:00', closes: '13:00', display: 'de 9 h à 13 h' },
  outside: 'en dehors de ces horaires, les messages WhatsApp et les e-mails sont traités sous 48 h ouvrées',
  calls: 'appels sur rendez-vous',
};

/* ─── Méthode ────────────────────────────────────────────── */

export const PROCESS = [
  { title: 'Cadrage', text: "Échange sur vos objectifs, vos utilisateurs, vos contraintes et votre budget." },
  { title: 'Spécifications', text: 'Rédaction du périmètre fonctionnel et du devis détaillé, validés avec vous.' },
  { title: 'Conception', text: "Architecture technique et maquettes de l'interface, soumises à votre accord." },
  { title: 'Développement', text: 'Réalisation par étapes, avec des versions de démonstration régulières.' },
  { title: 'Tests', text: 'Vérification fonctionnelle, responsive, accessibilité et sécurité avant mise en ligne.' },
  { title: 'Livraison', text: 'Mise en production, prise en main et documentation remise.' },
  { title: 'Maintenance', text: '30 jours de correction incluse, puis maintenance mensuelle possible.' },
];

/* ─── Compétences (niveaux choisis par Grégoir SABA, « Intermédiaire » ou « Débutant » ; value : auto-évaluation sur 100, profil intermédiaire) ───── */

export const SKILLS = [
  {
    group: 'Développement web et applications métier',
    items: [
      { name: 'PHP et Laravel', level: 'Intermédiaire', value: 75 },
      { name: 'Bases de données (MySQL, PostgreSQL)', level: 'Intermédiaire', value: 70 },
      { name: 'HTML, CSS et Tailwind CSS', level: 'Intermédiaire', value: 75 },
      { name: 'JavaScript (Node.js, React, Next.js)', level: 'Intermédiaire', value: 60 },
      { name: 'Python (scripts et automatisation)', level: 'Intermédiaire', value: 55 },
    ],
  },
  {
    group: 'Mobile',
    items: [
      { name: 'Flutter et Dart', level: 'Intermédiaire', value: 70 },
      { name: 'Firebase (Auth, Firestore, Storage)', level: 'Intermédiaire', value: 60 },
    ],
  },
  {
    group: 'Sécurité, systèmes et réseaux',
    items: [
      { name: 'Administration Linux (Debian, Ubuntu)', level: 'Intermédiaire', value: 60 },
      { name: 'Sécurité applicative et méthode OWASP', level: 'Intermédiaire', value: 55 },
      { name: "Réseaux d'entreprise (VPN, VLAN, Cisco)", level: 'Intermédiaire', value: 50 },
    ],
  },
];

export const TOOLS = ['Git et GitHub', 'GitHub Actions', 'Docker', 'Nginx', 'Wireshark', 'Burp Suite', 'Nmap', 'pfSense', 'Figma'];

/**
 * Les seize outils du cadran. `id` : fichier de src/assets/tools ;
 * `skill` : ligne de SKILLS qui donne le niveau déclaré ; à défaut, `level` donne le niveau de l'outil.
 */
export const TOOLBOX: { id: string; name: string; domain: string; skill?: string; level?: string }[] = [
  { id: 'laravel', name: 'Laravel', domain: 'Développement web', skill: 'PHP et Laravel' },
  { id: 'php', name: 'PHP', domain: 'Développement web', skill: 'PHP et Laravel' },
  { id: 'mysql', name: 'MySQL', domain: 'Bases de données', skill: 'Bases de données (MySQL, PostgreSQL)' },
  { id: 'javascript', name: 'JavaScript', domain: 'Développement web', skill: 'JavaScript (Node.js, React, Next.js)' },
  { id: 'react', name: 'React', domain: 'Développement web', skill: 'JavaScript (Node.js, React, Next.js)' },
  { id: 'nextdotjs', name: 'Next.js', domain: 'Développement web', skill: 'JavaScript (Node.js, React, Next.js)' },
  { id: 'nodedotjs', name: 'Node.js', domain: 'Développement web', skill: 'JavaScript (Node.js, React, Next.js)' },
  { id: 'flutter', name: 'Flutter', domain: 'Mobile', skill: 'Flutter et Dart' },
  { id: 'firebase', name: 'Firebase', domain: 'Mobile', skill: 'Firebase (Auth, Firestore, Storage)' },
  { id: 'tailwindcss', name: 'Tailwind CSS', domain: 'Développement web', skill: 'HTML, CSS et Tailwind CSS' },
  { id: 'docker', name: 'Docker', domain: 'Systèmes et serveurs', level: 'Débutant' },
  { id: 'nginx', name: 'Nginx', domain: 'Systèmes et serveurs', level: 'Intermédiaire' },
  { id: 'git', name: 'Git', domain: 'Gestion de versions', level: 'Intermédiaire' },
  { id: 'linux', name: 'Linux', domain: 'Systèmes et serveurs', skill: 'Administration Linux (Debian, Ubuntu)' },
  { id: 'wireshark', name: 'Wireshark', domain: 'Sécurité et réseaux', level: 'Intermédiaire' },
  { id: 'burpsuite', name: 'Burp Suite', domain: 'Sécurité et réseaux', level: 'Débutant' },
];

/* ─── Parcours ───────────────────────────────────────────── */

export interface Experience {
  period: string;
  start: string;
  title: string;
  org: string;
  /** Nom court, pour les onglets et le texte alternatif du logo */
  short: string;
  /** Logo fourni par l'organisation ; à défaut, le symbole d'OpenTech Flow */
  logo?: 'dtc' | 'emge' | 'innove';
  text: string;
}

/** Établi d'après le CV de décembre 2026. */
export const EXPERIENCE: Experience[] = [
  {
    period: '2021 à aujourd’hui',
    start: '2021',
    title: 'Développeur web et mobile indépendant',
    org: 'OpenTech Flow, Lomé',
    short: 'OpenTech Flow',
    text: "Sites et applications pour des organisations de Lomé (ETTIAM, Business Connect, TopClean), applications Flutter, sécurisation de serveurs et maintenance informatique.",
  },
  {
    period: 'Mai 2026 à aujourd’hui',
    start: '2026-05',
    title: 'Ingénieur des travaux informatiques',
    org: 'INNOVE CORP, Lomé',
    short: 'INNOVE CORP',
    logo: 'innove',
    text: "Administration des bases MySQL et PostgreSQL ; maintenance, supervision et sécurisation du réseau et des postes de travail ; refonte du site innove-corp.com avec Laravel et Livewire.",
  },
  {
    period: 'Septembre 2022 à avril 2026',
    start: '2022-09',
    title: 'Formateur en informatique',
    org: 'Complexe scolaire bilingue E.M.G.E, Vakpossito (Lomé)',
    short: 'E.M.G.E',
    logo: 'emge',
    text: "Initiation des élèves du primaire et du collège à l'ordinateur, à la bureautique et à internet ; cours pratiques adaptés à chaque niveau et sensibilisation aux bons usages du numérique.",
  },
  {
    period: 'Mai à septembre 2025',
    start: '2025-05',
    title: 'Stagiaire développeur web',
    org: 'Darollo Technologies Corporation (DTC), Lomé',
    short: 'DTC',
    logo: 'dtc',
    text: "Développement et maintenance d'applications web avec .NET (C#), Blazor et PostgreSQL, de la conception des interfaces aux tests ; travail en méthode agile et gestion de versions avec Git.",
  },
  {
    period: 'Septembre à novembre 2023',
    start: '2023-09',
    title: 'Stagiaire en développement web et maintenance informatique',
    org: 'INNOVE CORP, Lomé',
    short: 'INNOVE CORP (stage)',
    logo: 'innove',
    text: 'Développement de fonctionnalités web, côté interface et côté serveur ; installation, configuration et dépannage des postes de travail et du réseau local.',
  },
];

/**
 * Établi d'après les attestations et le CV de décembre 2026 (voir docs/A-VALIDER.md).
 * `kind` distingue diplôme, formation certifiante, certificat et formation pratique.
 */
export const EDUCATION = [
  {
    kind: 'Diplôme',
    period: '2023 à 2026',
    title: 'Licence en sécurité informatique',
    org: 'Lucas University College, Lomé',
    text: "Diplôme obtenu en 2026 ; mémoire consacré à Nufiala, une plateforme d'apprentissage en ligne.",
  },
  {
    kind: 'Formation certifiante',
    period: 'Novembre 2025 à mars 2026',
    title: 'Développement web et mobile',
    org: "Programme D-CLIC de l'OIF, avec le CUBE et l'ISMB, Lomé",
    text: "Formation validée : attestation de réussite (OIF et CUBE) et certificat d'aptitude (ISMB).",
  },
  {
    kind: 'Certificat',
    period: 'Mars 2023',
    title: 'Fondamentaux du marketing numérique',
    org: 'Google Ateliers Numériques',
  },
  {
    kind: 'Formation pratique',
    period: '2021 à 2022',
    title: 'Maintenance et réseau informatique',
    org: 'IFAID, Lomé',
    text: 'Formation de neuf mois, validée avec la mention Très bien.',
  },
  {
    kind: 'Diplôme',
    period: '2022',
    title: 'Baccalauréat, série D',
    org: 'Lycée Kouvahey Djidjolé, Lomé',
  },
];

/* ─── Réalisations ───────────────────────────────────────── */

export type ProjectCategory = 'client' | 'produit' | 'securite' | 'personnel';

export interface Project {
  slug: string;
  category: ProjectCategory;
  type: string;
  title: string;
  client?: string;
  year?: string;
  summary: string;
  context: string;
  problem: string;
  solution: string;
  features: string[];
  stack: string[];
  architecture?: string;
  /** Uniquement des résultats constatés ; laisser vide sinon */
  results?: string[];
  image: string;
  imageAlt: string;
  /** Vrai si l'image n'est pas une capture du projet lui-même : la légende le précise */
  imageIsIllustration?: boolean;
  /** L'organisation est l'employeur de Grégoir, et non un client d'OpenTech Flow */
  employer?: boolean;
  /** Secteur d'activité de l'organisation */
  sector?: string;
  /** À remplir seulement avec un avis réel et l'accord écrit de son auteur */
  testimonial?: { text: string; name: string; role: string; writtenConsent: true };
  /** Fait vérifié affiché sur l'image de la carte ; à défaut, le type de projet */
  fact?: string;
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
}

export const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  client: 'Organisations',
  produit: 'Produits',
  securite: 'Sécurité et réseau',
  personnel: 'Projets personnels',
};

export const PROJECTS: Project[] = [
  {
    slug: 'innove-corp',
    category: 'client',
    type: 'Site institutionnel',
    title: 'INNOVE CORP',
    client: "INNOVE CORP, bureau d'études techniques BTP",
    employer: true,
    sector: "Bureau d'études techniques BTP",
    summary: "Site d'un bureau d'études BTP de Lomé, conçu pour générer des demandes de devis locales.",
    context:
      "INNOVE CORP est un bureau d'études techniques du secteur du bâtiment et des travaux publics, basé à Lomé. J'ai refondu son site dans le cadre de mon poste d'ingénieur des travaux informatiques.",
    problem:
      "L'entreprise devait présenter ses prestations, être trouvée par des clients locaux sur Google et mesurer les prises de contact issues du site.",
    solution:
      "Site développé avec Laravel, formulaire de demande de devis, référencement local complet et mesure des conversions.",
    features: [
      'formulaire de demande de devis',
      'données structurées pour Google (entreprise locale, coordonnées, zone d’intervention)',
      'balises Open Graph et URL canonique',
      'suivi des appels, des clics WhatsApp, des itinéraires et des devis via Google Tag Manager',
    ],
    stack: ['Laravel', 'Blade', 'Livewire', 'Google Tag Manager'],
    architecture: 'Application Laravel (rendu serveur Blade) avec composant Livewire pour le formulaire de devis.',
    image: 'innove-corp.png',
    imageAlt: "Page d'accueil du site INNOVE CORP",
    liveUrl: 'https://innove-corp.com',
    featured: true,
  },
  {
    slug: 'ettiam',
    category: 'client',
    type: 'Site institutionnel',
    title: 'ETTIAM',
    client: 'ETTIAM, entreprise de BTP et de maintenance',
    sector: 'BTP et maintenance',
    summary: "Site institutionnel d'une entreprise de BTP, avec une page dédiée à son atelier de chaudronnerie.",
    context:
      "ETTIAM intervient dans le bâtiment, le génie civil, l'hydraulique, les voiries et réseaux divers, la location de matériel et la chaudronnerie.",
    problem:
      "Ses nombreux domaines d'activité devaient être présentés clairement aux entreprises et aux institutions, références à l'appui.",
    solution:
      "Site responsive organisé par activité, avec une galerie des réalisations classée par année et un référencement optimisé.",
    features: [
      "pages par domaine d'activité",
      'page dédiée à l’atelier métal (découpe, pliage, roulage, fabrication)',
      'réalisations classées par année',
      'optimisation du référencement',
    ],
    stack: ['PHP', 'Bootstrap 5', 'JavaScript'],
    image: 'ettiam.png',
    imageAlt: "Page d'accueil du site ETTIAM",
    liveUrl: 'https://ettiam.net',
    featured: true,
  },
  {
    slug: 'business-connect',
    category: 'client',
    type: 'Plateforme B2B',
    title: 'Business Connect',
    client: 'Business Connect',
    sector: 'Importation Chine-Togo',
    summary: "Portail B2B qui facilite l'importation de marchandises de la Chine vers le Togo.",
    context: 'Business Connect accompagne les importateurs entre la Chine et le Togo.',
    problem: 'Les demandes des importateurs et le suivi des commandes devaient être centralisés en ligne.',
    solution: 'Portail web présentant les services, recevant les demandes et permettant le suivi des commandes.',
    features: ['présentation des services', 'demandes en ligne', 'suivi des commandes'],
    stack: ['PHP', 'Laravel', 'MySQL'],
    image: 'business-connect.png',
    imageAlt: "Page d'accueil du portail Business Connect",
    liveUrl: 'https://business-connect.pro',
    featured: true,
  },
  {
    slug: 'topclean',
    category: 'client',
    type: 'Site vitrine et demandes de devis',
    title: 'TopClean',
    client: 'TopClean Togo, entreprise de nettoyage professionnel',
    sector: 'Nettoyage professionnel',
    summary: "Site d'une entreprise de nettoyage de Lomé, conçu pour présenter ses prestations et recevoir des demandes de devis.",
    context:
      "TopClean Togo propose le nettoyage de bureaux et de logements, la désinfection, l'entretien d'espaces verts et des services complémentaires, à Lomé.",
    problem:
      "L'entreprise devait présenter une offre variée à des entreprises comme à des particuliers, être trouvée sur Google à Lomé et recevoir des demandes de devis en ligne.",
    solution:
      "Site Laravel organisé par prestation, avec un formulaire de devis traité côté serveur, un référencement local complet et le suivi des prises de contact.",
    features: [
      'pages et menus par prestation',
      'formulaire de demande de devis traité côté serveur',
      'données structurées pour Google (entreprise locale, service de nettoyage, organisation)',
      'balises Open Graph, plan du site et pages légales',
      'mesure des conversions via Google Tag Manager',
    ],
    stack: ['Laravel', 'Livewire', 'Bootstrap', 'Google Tag Manager'],
    image: 'topclean.png',
    imageAlt: "Page d'accueil du site TopClean",
    liveUrl: 'https://topclean-service.com',
    featured: true,
  },
  {
    slug: 'ahoeflix',
    category: 'produit',
    type: 'Application web et mobile',
    title: 'Ahoeflix',
    summary: 'Plateforme de location de films pour le Togo et l’Afrique de l’Ouest, payable par Mobile Money.',
    context: "En Afrique de l'Ouest, une grande partie du public paie par Mobile Money plutôt que par carte bancaire.",
    problem: 'Proposer la location de films en ligne avec un paiement adapté aux habitudes locales.',
    solution:
      "Site web et application mobile reliés à une API commune ; location de 48 heures payée par Flooz, T-Money ou Orange Money via FedaPay.",
    features: ['catalogue de films', 'location de 48 heures', 'paiement Mobile Money via FedaPay', 'application mobile Flutter'],
    stack: ['Next.js', 'Flutter', 'Laravel', 'FedaPay', 'Nginx'],
    architecture:
      "Front web Next.js et application Flutter consommant une API Laravel ; paiement externe FedaPay ; hébergement sur serveur privé virtuel (Nginx, PM2).",
    image: 'ahoeflix.png',
    imageAlt: "Page d'accueil du site Ahoeflix",
    fact: 'Flooz, T-Money, Orange Money',
    liveUrl: 'https://ahoeflix.com',
    featured: true,
  },
  {
    slug: 'boutique-en-ligne',
    category: 'personnel',
    type: 'Application web',
    title: 'Boutique en ligne de cosmétiques',
    summary: 'Boutique en ligne avec catalogue, panier, gestion des stocks et commande finalisée sur WhatsApp.',
    context: 'Projet personnel de commerce en ligne, conçu pour la vente de produits cosmétiques au Togo.',
    problem: 'Présenter un catalogue, contrôler les stocks et conclure la vente sur le canal que les clients utilisent déjà.',
    solution: "Application PHP 8 sans framework : catalogue par catégorie, panier dont les prix et les stocks sont vérifiés en base, commande transmise par WhatsApp et espace d'administration.",
    features: ['catalogue filtrable et recherche', 'panier avec contrôle des stocks', 'commande finalisée sur WhatsApp', 'espace client et historique des commandes', 'administration des produits et des commandes'],
    stack: ['PHP 8', 'MySQL', 'JavaScript'],
    image: 'e-commerce.png',
    imageAlt: "Page d'accueil de la boutique Regina Cosmétics",
    repoUrl: 'https://github.com/Gregoir30/Regina-cosmetic',
  },
  {
    slug: 'portail-universitaire',
    category: 'personnel',
    type: 'Site vitrine',
    title: "Site d'une université",
    summary: 'Site de présentation des formations, des coûts et des partenaires, réalisé comme exercice.',
    context: "Projet d'apprentissage, réalisé pendant ma licence autour de Lucas University College ; ce n'est pas le site officiel de l'établissement.",
    problem: "Rassembler sur un même site les informations qu'un futur étudiant recherche.",
    solution: 'Site statique de cinq pages : accueil, formations, coûts, partenaires et contact.',
    features: ['présentation des formations par niveau', 'page des coûts', 'page des partenaires', 'page de contact'],
    stack: ['HTML', 'CSS', 'JavaScript'],
    image: 'university.png',
    imageAlt: "Page d'accueil du site universitaire, avec les formations par niveau",
    repoUrl: 'https://github.com/Gregoir30/University',
  },
  {
    slug: 'streaming-vod',
    category: 'personnel',
    type: 'Projet pédagogique',
    title: 'Catalogue de films',
    summary: "Catalogue de films alimenté par l'API de The Movie Database, avec recherche et bandes-annonces.",
    context: "Projet d'apprentissage consacré à l'utilisation d'une API externe en PHP.",
    problem: 'Afficher un catalogue toujours à jour sans gérer soi-même les données des films.',
    solution: "Site PHP qui interroge l'API de The Movie Database (TMDb) et met en forme les listes, les fiches et les résultats de recherche.",
    features: ['films populaires, récents et les mieux notés', 'recherche par titre', 'fiche détaillée avec bande-annonce', 'formulaire de contact'],
    stack: ['PHP', 'API TMDb', 'JavaScript', 'CSS'],
    image: 'streaming-vod.png',
    imageAlt: 'Capture du catalogue de films',
  },
  {
    slug: 'securisation-serveur-linux',
    category: 'securite',
    type: 'Sécurité serveur',
    title: 'Sécurisation de serveur Linux',
    summary: 'Durcissement d’un serveur Linux hébergeant une application en ligne.',
    context: 'Serveur Linux exposé sur Internet.',
    problem: 'Réduire la surface d’attaque et bloquer les tentatives d’intrusion courantes.',
    solution: 'Pare-feu UFW, SSH sécurisé, Fail2Ban, certificats SSL et configuration Nginx durcie.',
    features: ['pare-feu UFW', 'authentification SSH par clés', 'Fail2Ban', 'certificats Let’s Encrypt'],
    stack: ['Linux', 'UFW', 'Fail2Ban', 'Nginx', 'Docker'],
    image: 'securite.png',
    imageAlt: 'Schéma d’illustration : un pare-feu entre Internet et le réseau d’une entreprise',
    imageIsIllustration: true,
  },
  {
    slug: 'analyse-wireshark',
    category: 'securite',
    type: 'Analyse réseau',
    title: 'Analyse de trafic avec Wireshark',
    summary: 'Analyse de paquets pour repérer les protocoles non sécurisés et les comportements suspects.',
    context: 'Étude du trafic d’un réseau local.',
    problem: 'Identifier les données qui circulent en clair et les tentatives d’usurpation.',
    solution: 'Capture et analyse du trafic, repérage des protocoles faibles et recommandations.',
    features: ['capture de trafic', 'détection des protocoles en clair', 'recommandations de sécurisation'],
    stack: ['Wireshark', 'TCP/IP'],
    image: 'reseau.png',
    imageAlt: "Schéma d'un réseau d'entreprise sur deux étages, dans Cisco Packet Tracer",
    imageIsIllustration: true,
  },
  {
    slug: 'gestionnaire-de-projets',
    category: 'personnel',
    type: 'Application web',
    title: 'Gestionnaire de projets',
    summary: 'Tableau de tâches de type Kanban avec attribution des rôles et messagerie.',
    context: 'Outil de suivi pour petites équipes.',
    problem: 'Organiser les tâches d’une équipe et suivre leur avancement.',
    solution: 'Tableau Kanban, attribution des tâches et notifications en temps réel.',
    features: ['tableau Kanban', 'attribution des tâches', 'messagerie en temps réel'],
    stack: ['JavaScript', 'Node.js', 'Socket.io'],
    image: 'project.png',
    imageAlt: "Exemple de planning dans Microsoft Project, à titre d'illustration",
    imageIsIllustration: true,
  },
  {
    slug: 'php-adventure',
    category: 'personnel',
    type: 'Projet pédagogique',
    title: 'PHP Adventure',
    summary: 'Jeu éducatif pour apprendre la programmation orientée objet en PHP.',
    context: 'Support pédagogique pour programmeurs débutants.',
    problem: 'Rendre la programmation orientée objet plus concrète.',
    solution: 'Jeu par niveaux où chaque étape illustre une notion de programmation objet.',
    features: ['progression par niveaux', 'notions de POO illustrées'],
    stack: ['PHP 8', 'POO'],
    image: 'php-adventure.png',
    imageAlt: 'Capture du jeu PHP Adventure',
  },
  {
    slug: 'generateur-requetes-sql',
    category: 'personnel',
    type: 'Projet pédagogique',
    title: "Outil d'interrogation SQL",
    summary: "Interface qui interroge une base de données à partir de questions formulées en français.",
    context: "Projet d'apprentissage du langage SQL, sur une base d'établissements, de professeurs, d'élèves et de devoirs.",
    problem: 'Consulter une base de données sans écrire de requête.',
    solution: 'Liste de 28 questions en français ; chacune exécute la requête SQL correspondante et affiche le résultat dans un tableau.',
    features: ['28 questions prêtes à exécuter', 'résultats affichés en tableau', 'scripts de création de la base pour MySQL et Oracle'],
    stack: ['PHP', 'MySQL', 'Oracle SQL', 'JavaScript'],
    image: 'request_sql.png',
    imageAlt: "Capture de l'outil d'interrogation SQL, avec une question et son résultat",
    repoUrl: 'https://github.com/Gregoir30/interrogation_SQL',
  },
];

/** Sites réalisés pour des organisations : clients, et employeur (`employer`). */
export const CLIENT_PROJECTS = PROJECTS.filter((p) => p.category === 'client');

/* ─── FAQ ────────────────────────────────────────────────── */

export const FAQ = [
  {
    q: 'Combien coûte un site web professionnel ?',
    a: "Un site vitrine démarre à 150 000 FCFA. Le prix dépend du nombre de pages, des fonctionnalités (paiement mobile, espace client, multilingue) et du délai. Le calculateur donne une première estimation ; le devis définitif est gratuit.",
  },
  {
    q: 'Quels sont les délais habituels ?',
    a: "À titre indicatif : 2 semaines environ pour un site vitrine, 6 semaines pour une application web métier, à partir de 8 semaines pour une application mobile, 1 semaine pour un audit de sécurité ou une installation réseau ou serveur. Ces délais courent à partir de la réception de l'acompte et des contenus fournis par le client ; le calendrier exact figure dans le devis.",
  },
  {
    q: 'Quelles sont les conditions de paiement ?',
    a: "Un acompte de 40 % est versé à la signature du devis et le solde de 60 % à la livraison. Les paiements se font par Flooz, T-Money ou virement bancaire ; le paiement en espèces est possible pour les clients situés à Lomé.",
  },
  {
    q: 'Quand peut-on vous joindre ?',
    a: "Du lundi au vendredi de 8 h à 18 h et le samedi de 9 h à 13 h. En dehors de ces horaires, les messages WhatsApp et les e-mails sont traités sous 48 h ouvrées. Les appels se font sur rendez-vous.",
  },
  {
    q: 'Comment intégrez-vous les paiements Flooz et T-Money ?',
    a: "Par l'intermédiaire d'une passerelle de paiement agréée (par exemple FedaPay), qui confirme chaque transaction à votre site ou à votre application. Le choix de la passerelle se fait avec vous, selon ses frais et vos besoins.",
  },
  {
    q: 'Comment se déroule un audit de sécurité ?',
    a: "Le périmètre et les autorisations sont définis par écrit avant tout test. L'application est ensuite évaluée selon les recommandations OWASP, puis vous recevez un rapport qui classe les failles par gravité et propose les corrections.",
  },
  {
    q: 'Travaillez-vous avec des clients hors de Lomé ?',
    a: "Oui. Les échanges se font par WhatsApp, appel vidéo ou email, avec un point d'avancement à chaque étape.",
  },
  {
    q: 'Que se passe-t-il après la livraison ?',
    a: "Les anomalies constatées dans les 30 jours suivant la livraison sont corrigées sans frais. Une maintenance mensuelle (mises à jour de sécurité, sauvegardes, suivi du serveur) peut ensuite être proposée.",
  },
];
