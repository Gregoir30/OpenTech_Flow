// Source unique des informations du site : contact, FAQ, réalisations.
// Toute modification ici se répercute dans les sections ET dans les données structurées (JSON-LD).

export const SITE_URL = 'https://gregoir30.github.io/OpenTech_Flow/';

export const contact = {
  name: 'Grégoir SABA',
  brand: 'OpenTech Flow',
  phoneDisplay: '+228 90 41 61 17',
  phone: '+22890416117',
  whatsapp: '22890416117',
  email: 'contact@gregoirservices.tg',
  district: 'Avédji',
  city: 'Lomé',
  region: 'Maritime',
  country: 'TG',
  github: 'https://github.com/Gregoir30',
  linkedin: 'https://www.linkedin.com/in/gregoirsaba/',
};

export const waLink = (text: string) =>
  `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;

export const faqItems = [
  {
    question: 'Combien coûte un site web professionnel à Lomé ?',
    answer:
      "Un site vitrine professionnel démarre à 150 000 FCFA. Le prix final dépend du nombre de pages, des fonctionnalités (paiement mobile, espace client, multilingue) et du délai souhaité. Le calculateur de cette page donne une première estimation ; le devis définitif est gratuit et vous est remis après un court échange.",
  },
  {
    question: 'Quels sont vos délais de réalisation ?',
    answer:
      "Comptez en moyenne 7 à 10 jours ouvrés pour un site vitrine, 2 à 4 semaines pour une application mobile Flutter standard et 1 semaine pour un audit de sécurité. Un calendrier précis, avec des étapes de validation, est fixé dans le devis.",
  },
  {
    question: 'Comment intégrez-vous les paiements Flooz et T-Money ?',
    answer:
      "J'intègre les passerelles de paiement locales (FedaPay, PayGate, CinetPay) pour encaisser Flooz, T-Money, Orange Money ou carte bancaire directement sur votre site ou votre application, avec une confirmation automatique et sécurisée de chaque transaction.",
  },
  {
    question: 'Comment se déroule un audit de sécurité ?',
    answer:
      "L'audit commence par la définition du périmètre avec vous. Je teste ensuite votre site ou votre réseau selon les recommandations OWASP, puis je vous remets un rapport clair : failles classées par gravité et corrections à appliquer en priorité.",
  },
  {
    question: 'Travaillez-vous à distance ?',
    answer:
      "Oui. Je suis basé à Lomé et j'accompagne aussi des clients à distance. Les échanges se font par WhatsApp, appel vidéo ou email, avec un point d'avancement à chaque étape du projet.",
  },
  {
    question: 'Que se passe-t-il après la livraison ?',
    answer:
      "Chaque projet bénéficie de 30 jours de correction gratuite des bugs. Vous pouvez ensuite choisir un forfait de maintenance mensuel : mises à jour de sécurité, sauvegardes et suivi du serveur.",
  },
];

export type ProjectCategory = 'web' | 'mobile' | 'network' | 'misc';

export interface Project {
  slug: string;
  category: ProjectCategory;
  categoryLabel: string;
  title: string;
  client?: string;
  description: string;
  image: string;
  alt: string;
  externalLink?: string;
  tags: string[];
  /** Étude de cas : affichée dans la fenêtre de détail */
  need: string;
  solution: string;
  result: string;
}

export const projects: Project[] = [
  {
    slug: 'innove-corp',
    category: 'web',
    categoryLabel: 'Site professionnel · Client',
    title: 'INNOVE CORP',
    client: "INNOVE CORP, bureau d'études BTP (Lomé)",
    description: "Site d'un bureau d'études BTP, optimisé pour être trouvé sur Google à Lomé.",
    image: 'asset/img/portfolio/innove-corp.png',
    alt: "Site web d'INNOVE CORP, bureau d'études BTP à Lomé",
    externalLink: 'https://innove-corp.com',
    tags: ['Laravel', 'Livewire', 'SEO local', 'Google Tag Manager'],
    need: "Présenter les services du bureau d'études et recevoir des demandes de devis de clients locaux.",
    solution:
      "Site Laravel avec formulaire de devis, référencement local (données structurées, fiche Google, pages géolocalisées) et suivi des appels, des clics WhatsApp et des demandes.",
    result: "Un site en ligne qui mesure chaque prise de contact et renforce la visibilité locale de l'entreprise.",
  },
  {
    slug: 'ettiam',
    category: 'web',
    categoryLabel: 'Site professionnel · Client',
    title: 'ETTIAM',
    client: "ETTIAM, entreprise de BTP et de chaudronnerie (Lomé)",
    description: "Site institutionnel d'une entreprise de BTP, avec une page dédiée à son atelier métal.",
    image: 'asset/img/portfolio/ettiam.png',
    alt: "Site web institutionnel d'ETTIAM, entreprise de BTP à Lomé",
    externalLink: 'https://ettiam.net',
    tags: ['PHP', 'Bootstrap 5', 'SEO', 'Responsive'],
    need: "Valoriser les activités BTP, la location de matériel et l'atelier de chaudronnerie auprès des entreprises et institutions.",
    solution:
      "Site responsive en PHP et Bootstrap, pages par activité, galerie des réalisations par année et référencement optimisé.",
    result: "Une vitrine claire qui présente des références concrètes (STM, CHU Campus) aux futurs clients.",
  },
  {
    slug: 'business-connect',
    category: 'web',
    categoryLabel: 'Plateforme B2B · Client',
    title: 'Business Connect',
    client: 'Business Connect',
    description: "Portail B2B qui facilite l'importation de marchandises de la Chine vers le Togo.",
    image: 'asset/img/portfolio/business-connect.png',
    alt: 'Portail B2B Business Connect entre la Chine et le Togo',
    externalLink: 'https://business-connect.pro',
    tags: ['PHP', 'Laravel', 'MySQL'],
    need: "Mettre en relation importateurs togolais et fournisseurs chinois, et suivre les commandes.",
    solution: 'Portail web avec présentation des services, demandes en ligne et suivi des commandes.',
    result: "Une plateforme en ligne qui centralise les demandes d'importation.",
  },
  {
    slug: 'ahoeflix',
    category: 'mobile',
    categoryLabel: 'Application web et mobile',
    title: 'Ahoeflix',
    description: 'Location de films en streaming pour le Togo, avec paiement Flooz, T-Money et Orange Money.',
    image: 'asset/img/portfolio/ahoeflix.png',
    alt: "Ahoeflix, plateforme de location de films avec paiement Mobile Money",
    tags: ['Next.js', 'Flutter', 'Laravel', 'FedaPay'],
    need: "Permettre au public ouest-africain de louer des films sans carte bancaire.",
    solution:
      "Site Next.js et application Flutter reliés à une API Laravel ; location de 48 heures payée par Mobile Money via FedaPay ; hébergement sur serveur privé virtuel.",
    result: "Un produit complet, du paiement local au lecteur vidéo, sur le web et sur mobile.",
  },
  {
    slug: 'e-commerce',
    category: 'web',
    categoryLabel: 'Application web',
    title: 'Boutique en ligne locale',
    description: 'Site de vente en ligne avec paiement Flooz et T-Money et gestion des stocks.',
    image: 'asset/img/portfolio/e-commerce.png',
    alt: 'Boutique en ligne avec paiement Flooz et T-Money',
    tags: ['Laravel', 'MySQL', 'Mobile Money'],
    need: 'Vendre en ligne et encaisser les paiements mobiles utilisés au Togo.',
    solution: 'Catalogue, panier, paiement mobile sécurisé et tableau de gestion des stocks.',
    result: 'Un parcours d’achat complet, adapté aux habitudes de paiement locales.',
  },
  {
    slug: 'streaming-vod',
    category: 'web',
    categoryLabel: 'Projet personnel',
    title: 'Plateforme de streaming VOD',
    description: 'Plateforme vidéo avec profils, abonnements et lecteur personnalisé.',
    image: 'asset/img/portfolio/streaming-vod.png',
    alt: 'Plateforme de streaming vidéo à la demande',
    tags: ['React', 'Node.js', 'MongoDB'],
    need: 'Maîtriser les briques techniques d’une plateforme vidéo à la demande.',
    solution: 'Gestion des profils, des abonnements et lecteur vidéo personnalisé.',
    result: 'Une base technique réutilisée ensuite pour Ahoeflix.',
  },
  {
    slug: 'portail-universitaire',
    category: 'web',
    categoryLabel: 'Application métier',
    title: 'Portail universitaire',
    description: 'Intranet pour la gestion des notes, des emplois du temps et des inscriptions.',
    image: 'asset/img/portfolio/university.png',
    alt: 'Portail universitaire de gestion des notes',
    tags: ['PHP', 'MySQL', 'Chart.js'],
    need: 'Centraliser la vie scolaire : notes, emplois du temps et inscriptions.',
    solution: 'Application web avec espaces étudiant et administration, tableaux de bord et bulletins.',
    result: 'Moins de papier et des informations disponibles en ligne pour chaque étudiant.',
  },
  {
    slug: 'hardening-linux',
    category: 'network',
    categoryLabel: 'Sécurité serveur',
    title: 'Sécurisation de serveur Linux',
    description: 'Pare-feu, SSH sécurisé, Fail2Ban et certificats SSL pour une application en ligne.',
    image: 'asset/img/portfolio/securite.png',
    alt: 'Sécurisation de serveur Linux avec UFW et Fail2Ban',
    tags: ['Linux', 'UFW', 'Fail2Ban', 'Nginx'],
    need: 'Protéger un serveur exposé sur Internet contre les attaques courantes.',
    solution: 'Pare-feu UFW, accès SSH par clés, Fail2Ban, SSL Let’s Encrypt et configuration Nginx durcie.',
    result: 'Un serveur moins exposé, avec les tentatives d’intrusion bloquées automatiquement.',
  },
  {
    slug: 'wireshark',
    category: 'network',
    categoryLabel: 'Analyse réseau',
    title: 'Analyse de trafic Wireshark',
    description: 'Analyse de paquets pour repérer les protocoles non sécurisés et les intrusions.',
    image: 'asset/img/portfolio/reseau.png',
    alt: 'Analyse de trafic réseau avec Wireshark',
    tags: ['Wireshark', 'TCP/IP'],
    need: 'Identifier les données qui circulent en clair sur un réseau.',
    solution: 'Capture et analyse du trafic, repérage des protocoles faibles et des comportements suspects.',
    result: 'Une liste de corrections concrètes pour sécuriser le réseau.',
  },
  {
    slug: 'project-manager',
    category: 'misc',
    categoryLabel: 'Projet personnel',
    title: 'Gestionnaire de projets',
    description: 'Tableau de tâches de type Kanban avec rôles et messagerie.',
    image: 'asset/img/portfolio/project.png',
    alt: 'Application de gestion de projets de type Kanban',
    tags: ['JavaScript', 'Node.js', 'Socket.io'],
    need: 'Organiser le travail d’une équipe et suivre l’avancement des tâches.',
    solution: 'Tableau Kanban, attribution des tâches par rôle et messagerie en temps réel.',
    result: 'Un outil de suivi simple pour les petites équipes.',
  },
  {
    slug: 'php-adventure',
    category: 'misc',
    categoryLabel: 'Projet pédagogique',
    title: 'PHP Adventure',
    description: 'Jeu éducatif pour apprendre la programmation orientée objet en PHP.',
    image: 'asset/img/portfolio/php-adventure.png',
    alt: 'PHP Adventure, jeu éducatif de programmation',
    tags: ['PHP 8', 'POO'],
    need: 'Rendre l’apprentissage de la programmation objet plus concret pour les débutants.',
    solution: 'Un jeu par niveaux où chaque étape illustre une notion de POO.',
    result: 'Un support de cours utilisable en formation.',
  },
  {
    slug: 'sql-query-builder',
    category: 'misc',
    categoryLabel: 'Projet personnel',
    title: 'Générateur de requêtes SQL',
    description: 'Interface pour composer et tester des requêtes Oracle sans écrire de code.',
    image: 'asset/img/portfolio/request_sql.png',
    alt: 'Interface graphique de génération de requêtes SQL',
    tags: ['Oracle SQL', 'JavaScript'],
    need: 'Interroger une base de données sans maîtriser la syntaxe SQL.',
    solution: 'Interface graphique qui construit, teste et explique les requêtes.',
    result: 'Un accès aux données simplifié pour les profils non techniques.',
  },
];

/** Clients dont le site est en ligne (preuve sociale vérifiable) */
export const clients = projects.filter((p) => p.client);
