/** Portfolio — Yendouname Odette KANSSOUGUIBA */

export const site = {
  name: 'Yendouname Odette KANSSOUGUIBA',
  shortName: 'Odette Kanssouguiba',
}

export const hero = {
  badge: 'Disponible pour stage / opportunité',
  role: "Développeuse d'Applications Web & Mobile",
  studyLine: 'Étudiante en Licence Professionnelle en Développement d’Application',
  title: 'YENDOUNAME ODETTE KANSSOUGUIBA',
  lead:
    'Développeuse Web & Mobile passionnée par les technologies modernes, les interfaces élégantes et les applications performantes.',
  tagline: 'Créative, dynamique et rigoureuse.',
  actions: [
    { label: 'Voir mes projets', href: '#projects', variant: 'primary' },
    { label: 'Me contacter', href: '#contact', variant: 'ghost' },
    {
      label: 'Télécharger le CV',
      href: '/assets/CV_Odette_Structure_Professionnelle.pdf',
      variant: 'ghost',
      download: true,
    },
  ],
  stats: [
    { label: 'Parcours', value: 'LP · 3e année' },
    { label: 'Projets', value: '10 réalisations' },
    { label: 'Langues', value: '2' },
  ],
  photo: '/images/odette-portrait.jpeg',
  photoAlt: 'Portrait de Yendouname Odette Kanssouguiba',
}

export const about = {
  eyebrow: 'Profil',
  title: 'À propos',
  description:
    'Une approche centrée utilisateur, du prototype à la mise en production, avec une exigence de clarté et de fiabilité.',
  paragraphs: [
    'Je suis Yendouname Odette KANSSOUGUIBA, étudiante en troisième année de Licence Professionnelle en Développement d’Application à l’UCAO-UUT.',
    'Passionnée par la programmation, le design d’interfaces et les nouvelles technologies, je développe des applications web et mobiles modernes avec une forte attention portée à l’expérience utilisateur.',
    'Sérieuse, créative, dynamique et rigoureuse, je possède un excellent esprit d’équipe ainsi qu’une grande capacité d’adaptation.',
  ],
  meta: [
    { label: 'Naissance', value: '21 avril 2005' },
    { label: 'Nationalité', value: 'Togolaise' },
    { label: 'Localisation', value: 'Lomé – Légbassito' },
  ],
  cards: [
    {
      title: 'Ce que je construis',
      text: 'Applications web et mobiles structurées, interfaces lisibles, parcours utilisateur cohérents.',
    },
    {
      title: 'Ma méthode',
      text: 'Modélisation claire, itérations courtes, tests et documentation pour des livrables stables.',
    },
    {
      title: 'Ce que je vise',
      text: 'Rejoindre une équipe exigeante pour apprendre vite et contribuer concrètement aux produits.',
    },
  ],
  stats: [
    { label: 'Années LP', value: 3 },
    { label: 'Réalisations de projets', value: 10 },
    { label: 'Langues', value: 2 },
  ],
}

export const skillGroups = [
  {
    title: 'Langages',
    items: ['Java', 'PHP', 'HTML', 'CSS', 'Dart', 'Python'],
  },
  {
    title: 'Frameworks & technologies',
    items: ['Laravel', 'WordPress', 'Flutter'],
  },
  {
    title: 'Bases de données',
    items: ['Oracle', 'MySQL', 'PostgreSQL'],
  },
  {
    title: 'Modélisation',
    items: ['UML'],
  },
  {
    title: 'Outils',
    items: ['NetBeans', 'Visual Studio Code', 'Android Studio', 'PhpMyAdmin', 'Figma', 'Canva'],
  },
  {
    title: 'Systèmes',
    items: ['Windows', 'Windows Server IIS (notions)'],
  },
  {
    title: 'Sécurité',
    items: ['Scan Wi-Fi avec Nessus'],
  },
]

export const projects = [
  {
    title: 'Application web de gestion de parking',
    description: 'Gestion des véhicules, des places et des réservations dans une interface web structurée.',
    tech: ['Web', 'Gestion', 'Réservations'],
    image: 'https://picsum.photos/seed/odette-parking-web/960/600',
    github: null,
    demo: null,
  },
  {
    title: 'Application web de gestion de restaurant',
    description: 'Commandes, menus, clients et paiements réunis dans un tableau de bord opérationnel.',
    tech: ['Web', 'PHP', 'MySQL'],
    image: 'https://picsum.photos/seed/odette-restaurant/960/600',
    github: null,
    demo: null,
  },
  {
    title: 'Application mobile de réservation de parking',
    description: 'Parcours mobile fluide pour réserver une place, avec back-office web pour l’administration.',
    tech: ['Flutter', 'Dart', 'Back-office'],
    image: 'https://picsum.photos/seed/odette-parking-mobile/960/600',
    github: null,
    demo: null,
  },
  {
    title: 'Application de gestion de quincaillerie',
    description: 'Suivi des stocks et des opérations quotidiennes pour un point de vente local.',
    tech: ['Java', 'NetBeans'],
    image: 'https://picsum.photos/seed/odette-quincaillerie/960/600',
    github: null,
    demo: null,
  },
  {
    title: 'Application de gestion de bibliothèque',
    description: 'Circulation des ouvrages, lecteurs et prêts orchestrés via une application Laravel.',
    tech: ['Laravel', 'PHP', 'MySQL'],
    image: 'https://picsum.photos/seed/odette-bibliotheque/960/600',
    github: null,
    demo: null,
  },
  {
    title: 'Site WordPress UCAO-UUT',
    description: 'Amélioration continue et personnalisation du site institutionnel pour un rendu plus clair.',
    tech: ['WordPress', 'Thème', 'Contenus'],
    image: 'https://picsum.photos/seed/odette-ucao-site/960/600',
    github: null,
    demo: null,
  },
]

export const formation = [
  {
    title: 'Licence Professionnelle en Développement d’Application',
    place: 'UCAO-UUT',
    period: '2023 – 2026 (en cours)',
    current: true,
  },
  {
    title: 'Baccalauréat Scientifique Série D',
    place: 'Collège Rossignol, Lomé',
    period: '2020 – 2023',
    current: false,
  },
]

export const qualities = [
  {
    key: 'analysis',
    title: 'Esprit d’analyse',
    text: 'Découper un besoin, isoler les risques et prioriser les correctifs avant d’écrire la première ligne de code.',
  },
  {
    key: 'problem',
    title: 'Résolution de problèmes',
    text: 'Tester des hypothèses, documenter les écarts et converger vers une solution maintenable.',
  },
  {
    key: 'org',
    title: 'Sens de l’organisation',
    text: 'Arborescence claire des fichiers, conventions de nommage et jalons de livraison respectés.',
  },
  {
    key: 'team',
    title: 'Travail en équipe',
    text: 'Communication régulière, revue de code constructive et partage des apprentissages.',
  },
  {
    key: 'solo',
    title: 'Autonomie',
    text: 'Capacité à avancer seule sur une fonctionnalité tout en sollicitant l’aide au bon moment.',
  },
  {
    key: 'adapt',
    title: 'Capacité d’adaptation',
    text: 'Changement de stack, contrainte client ou délai serré : je recadre vite et j’exécute.',
  },
]

export const languages = [
  { name: 'Français', level: 'Courant' },
  { name: 'Anglais', level: 'Bon niveau' },
]

export const interests = [
  'Chant en chorale',
  'Hôtesse d’accueil & évènementiel',
  'Développement logiciel',
  'Sport',
]

export const contact = {
  location: 'Lomé – Légbassito, Togo',
  email: 'odetteKanss@gmail.com',
  phones: [{ label: 'Mobile', value: '(+228) 99 11 78 92', href: 'tel:+22899117892' }],
  social: {
    github: 'https://github.com',
    linkedin: 'https://www.linkedin.com',
  },
  formAction: 'https://formsubmit.co/ajax/odetteKanss@gmail.com',
}

export const navLinks = [
  { label: 'Accueil', href: '#hero' },
  { label: 'À propos', href: '#about' },
  { label: 'Compétences', href: '#skills' },
  { label: 'Projets', href: '#projects' },
  { label: 'Formation', href: '#formation' },
  { label: 'Qualités', href: '#qualities' },
  { label: 'Langues', href: '#languages' },
  { label: 'Contact', href: '#contact' },
]
