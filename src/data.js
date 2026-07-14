// Portfolio Data – Bitodi Cornelca Cliansens

export const personalInfo = {
  name: "Bitodi Cornelca",
  lastName: "Cliansens",
  title: "Développeur Web Full Stack Junior",
  roles: ["PHP • Laravel • MySQL", "Développeur Backend Laravel", "Développeur Full Stack"],
  email: "coracornelca@gmail.com",
  phone: "+242 06 467 43 14",
  location: "Brazzaville, République du Congo",
  address: "5B Avenue Anatole Milandou, Quartier 7, Mfilou",
  birthDate: "25 Avril 2002",
  nationality: "Congolaise",
  available: true,
  github: "https://github.com/corabitodi92-hash",
  linkedin: "https://www.linkedin.com/in/cora-cornelca-710a70420",
  portfolio: "https://portfoliocora.netlify.app",
  projectUrl: "https://eic-manager.servepics.com/login",
};

export const profile = `Développeur Web Full Stack Junior titulaire d'une Licence en Génie Logiciel et certifié Laravel, je conçois et déploie des applications web complètes de la base de données à l'interface utilisateur. J'ai développé et mis en production une plateforme de gestion scolaire utilisée quotidiennement par un établissement scolaire, gérant les élèves, notes, paiements et bulletins. Je cherche à mettre mes compétences en PHP/Laravel et React au service d'une équipe technique pour contribuer à des projets concrets à fort impact.`;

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
    icon: "code",
    iconClass: "php",
    title: "Langages",
    tags: ["PHP", "JavaScript", "HTML5", "CSS3"],
  },
  {
    icon: "layers",
    iconClass: "frontend",
    title: "Frameworks",
    tags: ["Laravel", "React", "Bootstrap"],
  },
  {
    icon: "database",
    iconClass: "db",
    title: "Base de données",
    tags: ["MySQL", "MongoDB"],
  },
  {
    icon: "wrench",
    iconClass: "tools",
    title: "Outils",
    tags: ["Git", "GitHub", "VS Code", "API REST", "Node.js"],
  },
];

export const languages = [
  { name: "Français", level: 90, label: "Courant" },
  { name: "Anglais", level: 55, label: "Intermédiaire" },
  { name: "Lingala", level: 100, label: "Langue maternelle" },
];

export const experiences = [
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
