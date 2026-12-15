// Portfolio Data – Bitodi Cornelca Cliansens

export const personalInfo = {
  name: "Bitodi Cornelca",
  lastName: "Cliansens",
  title: "Développeur Mobile Flutter",
  roles: ["DART • FLUTTER • FLUTTERFLOW", "POSTGRESQL • SUPABASE • API REST", "Développeur Mobile Flutter"],
  email: "coracornelca@gmail.com",
  phone: "+242 06 467 43 14",
  location: "Brazzaville, République du Congo",
  address: "5B Avenue Anatole Milandou, Quartier 7, Mfilou",
  birthDate: "25 Avril 2002",
  nationality: "Congolaise",
  available: true,
  github: "https://github.com/corabitodi92-hash",
  tiktok: "https://www.tiktok.com/@corastartup",
  linkedin: "https://www.linkedin.com/in/cora-cornelca-710a70420",
  portfolio: "https://portfoliocora.netlify.app",
  projectUrl: "https://eic-manager.servepics.com/login",
};

export const profile = `Diplômé d’une Licence en Génie Logiciel et certifié Laravel, je suis développeur spécialisé dans la conception et le développement d’applications mobiles avec Flutter et Dart. Je maîtrise la création d’interfaces modernes et responsives, l’intégration d’API et la gestion des bases de données PostgreSQL. Autonome, rigoureux et passionné par le développement mobile, je suis capable de participer à la conception technique d’un projet, de développer des fonctionnalités performantes et de collaborer efficacement avec une équipe pour faire évoluer une application.`;

export const qualities = [
  "Esprit d'équipe",
  "Rigueur et professionnalisme",
  "Sens de l'organisation",
  "Esprit d'analyse",
  "Créativité et innovation",
  "Autonomie et initiative",
  "Apprentissage rapide",
  "Résolution de problèmes",
];

export const education = [
  {
    degree: "Licence en Génie Logiciel",
    school: "ESGAE",
    period: "2025 – 2026",
    icon: "graduation-cap",
  },
  {
    degree: "Certification Laravel",
    school: "École Numérique du Sénégal",
    period: "2026",
    icon: "file-text",
  },
  {
    degree: "BTS Analyse et Programmation",
    school: "ESGAE",
    period: "2024 – 2025",
    icon: "code",
  },
  {
    degree: "Baccalauréat Série C (Mathématiques)",
    school: "Lycée Lumumba",
    period: "2021 – 2022",
    icon: "school",
  },
];

export const skillCategories = [
  {
    icon: "layers",
    iconClass: "frontend",
    title: "Mobile & Frameworks",
    tags: ["Flutter", "FlutterFlow", "Laravel", "React"],
  },
  {
    icon: "database",
    iconClass: "db",
    title: "Bases de données",
    tags: ["Firebase", "Supabase"],
  },
  {
    icon: "wrench",
    iconClass: "tools",
    title: "Autres compétences",
    tags: ["API REST", "Conception d’interfaces UI/UX", "Architecture d’applications", "Git / GitHub", "Conception UML", "Responsive Design"],
  },
];

export const languages = [
  { name: "Français", level: 90, label: "Courant" },
  { name: "Anglais", level: 55, label: "Intermédiaire" },
  { name: "Lingala", level: 100, label: "Langue maternelle" },
];

export const experiences = [
  {
    id: 3,
    role: "Développeur mobile Flutter — Freelance",
    company: "Ntemo",
    period: "Oct. 2026 – aujourd'hui",
    location: null,
    tasks: [
      "Développement des applications mobiles Kitunga et Mobembo Line avec Flutter et FlutterFlow",
      "Mise en place de Firebase et Google Cloud pour les deux applications",
      "Développement des API Laravel de Mobembo Line",
      "Publication des deux applications sur l'App Store et Google Play",
    ],
    result: "Kitunga et Mobembo Line sont disponibles sur l'App Store et Google Play",
  },
  {
    id: 1,
    role: "Développeur Full Stack — Freelance",
    company: "École Internationale Chinoise",
    period: "2025 – 2026",
    location: "Brazzaville",
    tasks: [
      "Conception et développement complet d'un système de gestion scolaire (analyse, architecture, code, déploiement)",
      "Développement de 8+ API REST pour la gestion des élèves, enseignants, notes et paiements",
      "Création d'une interface admin responsive avec Bootstrap et JavaScript",
      "Mise en production sur serveur dédié avec maintenance active",
    ],
    result: "Plateforme utilisée quotidiennement par l'établissement, gérant 300+ élèves",
  },
  {
    id: 2,
    role: "Développeur Frontend — Projet Personnel",
    company: "FaakiEnergie",
    period: "2026",
    location: "Brazzaville",
    tasks: [
      "Conception d'une application mobile de géolocalisation de stations-service en temps réel",
      "Intégration d'API de cartographie pour localiser les stations avec prix du carburant",
      "Développement de l'interface utilisateur avec Flutter/Dart",
    ],
    result: "Application en cours de développement, démontrant les capacités mobile et API",
  },
];

export const projects = [
  {
    id: 5,
    icon: "shopping-cart",
    year: "2026",
    title: "Kitunga",
    subtitle: "Application de shopping en ligne",
    description: "Application mobile de shopping en ligne pour commander auprès de restaurants et d'autres commerces.",
    features: [],
    tech: ["Flutter", "FlutterFlow", "Firebase", "Google Cloud"],
    link: null,
    linkLabel: "Disponible sur l'App Store et Google Play",
    status: "production",
    github: null,
  },
  {
    id: 6,
    icon: "ticket",
    year: "2026",
    title: "Mobembo Line",
    subtitle: "Achat et réservation de billets",
    description: "Application mobile pour acheter ou réserver son billet depuis chez soi.",
    features: [],
    tech: ["Flutter", "FlutterFlow", "Firebase", "Google Cloud", "Laravel"],
    link: null,
    linkLabel: "Disponible sur l'App Store et Google Play",
    status: "production",
    github: null,
  },
  {
    id: 1,
    icon: "school",
    year: "2026",
    title: "Plateforme de Gestion Scolaire",
    subtitle: "EIC Manager — École Internationale Chinoise",
    description: "Système complet de gestion scolaire en production, utilisé quotidiennement par l'établissement. Gestion des élèves, enseignants, notes, bulletins et paiements.",
    features: [
      "Gestion complète des élèves (inscription, affectation, historique)",
      "Saisie et calcul automatique des notes et bulletins",
      "Module de gestion des paiements et frais scolaires",
      "Tableau de bord administrateur avec statistiques",
      "Gestion des utilisateurs avec rôles et permissions",
      "Site web vitrine de l'établissement intégré",
    ],
    tech: ["Laravel", "PHP", "MySQL", "Bootstrap", "API REST"],
    link: "https://eic-manager.servepics.com/login",
    linkLabel: "Voir en production",
    status: "production",
    github: "https://github.com/corabitodi92-hash/EIC",
  },
  {
    id: 2,
    icon: "fuel",
    year: "2026",
    title: "FaakiEnergie",
    subtitle: "Application de géolocalisation de carburant",
    description: "Application innovante permettant de localiser en temps réel le carburant et le gaz disponibles dans les stations-service à Brazzaville.",
    features: [
      "Recherche en temps réel du carburant et du gaz",
      "Géolocalisation des stations-service avec prix",
      "Mise à jour automatique des disponibilités",
      "Interface mobile intuitive et performante",
    ],
    tech: ["Flutter", "Dart", "API REST", "Géolocalisation"],
    link: null,
    linkLabel: "En développement",
    status: "wip",
    github: null,
  },
  {
    id: 3,
    icon: "globe",
    year: "2025",
    title: "Site Web EIC",
    subtitle: "Site vitrine — École Internationale Chinoise",
    description: "Site web vitrine pour l'École Internationale Chinoise, présentant l'établissement, ses programmes et ses services.",
    features: [
      "Design moderne et responsive",
      "Présentation de l'établissement et de ses valeurs",
      "Section programmes et admissions",
      "Formulaire de contact intégré",
      "Optimisé pour le référencement (SEO)",
    ],
    tech: ["React", "Vite", "JavaScript", "CSS3"],
    link: "https://dancing-conkies-5adb74.netlify.app/",
    linkLabel: "Voir le site",
    status: "production",
    github: "https://github.com/corabitodi92-hash/Ecole-internationale-chinoise",
  },
  {
    id: 4,
    icon: "users",
    year: "2025",
    title: "LG La Base",
    subtitle: "Site Web — Groupe Scout Loulendo Gabriel",
    description: "Site web pour le Groupe Scout Loulendo Gabriel, Province Djiri, Église Évangélique du Congo. Présentation du groupe et de ses activités.",
    features: [
      "Site vitrine avec présentation du groupe scout",
      "Galerie photos et activités",
      "Section contact et localisation",
      "Design responsive et intuitif",
    ],
    tech: ["React", "Vite", "JavaScript", "CSS3"],
    link: "https://groupelg.netlify.app/",
    linkLabel: "Voir le site",
    status: "production",
    github: "https://github.com/corabitodi92-hash/LGbase",
  },
];

export const stats = [
  { number: "2+", label: "Projets déployés" },
  { number: "300+", label: "Élèves gérés" },
  { number: "1", label: "En production" },
];
