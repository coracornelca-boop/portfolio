// Portfolio Data – Bitodi Cornelca Cliansens

export const personalInfo = {
  name: "Bitodi Cornelca",
  lastName: "Cliansens",
  title: "Ingénieur Logiciel Junior",
  roles: ["Développeur Full Stack", "Développeur Laravel", "Développeur Mobile Flutter"],
  email: "coracornelca@gmail.com",
  phone: "+242 06 467 43 14",
  location: "Brazzaville, République du Congo",
  address: "5B Avenue Anatole Milandou, Quartier 7, Mfilou",
  birthDate: "25 Avril 2002",
  nationality: "Congolaise",
  available: true,
  github: "https://github.com/cornelca",
  linkedin: "https://linkedin.com/in/cornelca",
  projectUrl: "https://eic-manager.servepics.com/login",
};

export const profile = `Titulaire d'une Licence en Génie Logiciel et certifié Laravel par l'École Numérique du Sénégal, je suis passionné par la conception et le développement d'applications web, mobiles et logicielles. J'ai une solide expérience dans la création de solutions numériques, la gestion de bases de données et le développement d'API REST. J'ai conçu et déployé une plateforme de gestion scolaire actuellement en production et je développe aussi des solutions innovantes répondant à des besoins réels.`;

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
    icon: "🎓",
  },
  {
    degree: "Certification Laravel",
    school: "École Numérique du Sénégal",
    period: "2026",
    icon: "📜",
  },
  {
    degree: "BTS Analyse et Programmation",
    school: "ESGAE",
    period: "2024 – 2025",
    icon: "💻",
  },
  {
    degree: "Baccalauréat Série C (Mathématiques)",
    school: "Lycée Lumumba",
    period: "2021 – 2022",
    icon: "🏫",
  },
];

export const skillCategories = [
  {
    icon: "🐘",
    iconClass: "php",
    title: "Backend – Laravel & PHP",
    tags: ["PHP", "Laravel", "API REST", "MVC", "Eloquent ORM"],
  },
  {
    icon: "🌐",
    iconClass: "frontend",
    title: "Frontend Web",
    tags: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "React"],
  },
  {
    icon: "📱",
    iconClass: "mobile",
    title: "Développement Mobile",
    tags: ["Flutter", "Dart", "Mobile Design"],
  },
  {
    icon: "🗄️",
    iconClass: "db",
    title: "Bases de données",
    tags: ["MySQL", "Oracle", "SQL Server", "MongoDB", "UML", "Merise"],
  },
  {
    icon: "🔧",
    iconClass: "tools",
    title: "Outils & Versioning",
    tags: ["Git", "GitHub", "VS Code", "Visual Studio"],
  },
  {
    icon: "⚙️",
    iconClass: "devops",
    title: "Systèmes & Déploiement",
    tags: ["Linux", "Windows", "Python", "Java", "C#", "C++"],
  },
];

export const languages = [
  { name: "Français", level: 70, label: "Avancé" },
  { name: "Anglais", level: 45, label: "Intermédiaire" },
  { name: "Lingala", level: 30, label: "Notions" },
];

export const projects = [
  {
    id: 1,
    icon: "🏫",
    year: "2026",
    title: "Plateforme de Gestion Scolaire",
    subtitle: "École Internationale Chinoise",
    description: "Système complet de gestion scolaire en production, utilisé quotidiennement par l'établissement.",
    features: [
      "Analyse et conception complète du système",
      "Gestion des élèves, enseignants, notes et bulletins",
      "Module de paiements et gestion des utilisateurs",
      "Site web officiel de l'établissement intégré",
      "Déploiement en production et maintenance active",
    ],
    tech: ["Laravel", "PHP", "MySQL", "Bootstrap"],
    link: "https://eic-manager.servepics.com/login",
    linkLabel: "Voir en production",
    status: "production",
  },
  {
    id: 2,
    icon: "⛽",
    year: "2026",
    title: "FaakiEnergie",
    subtitle: "Application de géolocalisation",
    description: "Application innovante permettant de localiser en temps réel le carburant et le gaz disponibles dans les stations-service.",
    features: [
      "Recherche en temps réel du carburant et du gaz",
      "Géolocalisation des stations-service avec prix",
      "Mise à jour en temps réel des disponibilités",
      "Interface mobile intuitive et performante",
    ],
    tech: ["Flutter", "Dart", "Géolocalisation", "API REST"],
    link: null,
    linkLabel: "En développement",
    status: "wip",
  },
];

export const stats = [
  { number: "2+", label: "Projets déployés" },
  { number: "4+", label: "Technologies" },
  { number: "1", label: "En production" },
];
