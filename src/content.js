// Contenu propre à la mise en page (complète data.js)

export const marqueeStack = [
  'Flutter',
  'Dart',
  'FlutterFlow',
  'Laravel',
  'PostgreSQL',
  'Supabase',
  'Firebase',
  'React',
  'API REST',
  'Git',
];

// Catégorie, visuel et nature de chaque projet (clé = id dans data.js)
export const projectMeta = {
  1: { kind: 'web', image: '/eic_manager_mockup.png' },
  2: { kind: 'mobile', image: '/faaki_energie_mockup.png' },
  3: { kind: 'web', image: '/eic_website_mockup.png' },
  4: { kind: 'web', image: '/scout_website_mockup.png' },
  5: { kind: 'mobile', image: '/kitunga_logo.png', logo: true },
  6: { kind: 'mobile', image: '/mobembo_line_logo.png', logo: true },
};

export const services = [
  {
    title: 'Applications mobiles',
    text: "Applications Flutter et FlutterFlow pour iOS et Android : interfaces soignées, Firebase, et publication sur l'App Store et Google Play.",
    image: '/faaki_energie_mockup.png',
  },
  {
    title: 'API & Back-end',
    text: "API REST Laravel, bases PostgreSQL, MySQL ou Supabase : une couche serveur fiable, documentée et prête pour la production.",
    image: '/eic_manager_mockup.png',
  },
  {
    title: 'Sites web',
    text: 'Sites vitrines et interfaces React / Vite, responsives, rapides et pensés pour le référencement.',
    image: '/eic_website_mockup.png',
  },
  {
    title: 'Conception UI/UX',
    text: "De l'analyse à la maquette : architecture d'application, conception UML et interfaces modernes avant la première ligne de code.",
    image: '/scout_website_mockup.png',
  },
];

export const skillTiles = [
  { tag: 'Mobile', name: 'Flutter & Dart' },
  { tag: 'Mobile', name: 'FlutterFlow' },
  { tag: 'Back-end', name: 'Laravel & API REST' },
  { tag: 'Données', name: 'PostgreSQL · Supabase' },
  { tag: 'Front', name: 'React & Vite' },
  { tag: 'Outils', name: 'Git · UML · UI/UX' },
];

export const terminalLine =
  '$ flutter build appbundle --release   ✔   $ php artisan migrate   ✔   supabase db push   ✔   git push origin main   ✔   flutter analyze — No issues found!   ✔';

// Image flottante affichée au survol d'une expérience (clé = id dans data.js)
export const experienceImages = {
  3: { src: '/kitunga_logo.png', logo: true },
  1: { src: '/eic_manager_mockup.png' },
  2: { src: '/faaki_energie_mockup.png' },
};
