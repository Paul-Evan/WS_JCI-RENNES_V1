import type { CongressContent } from '../../types/content';
// Textes d’attente issus du brief, sans calendrier ni composition non validée.
export const congress: CongressContent[] = [
  {
    id: 'congress-team',
    slug: 'equipe',
    title: 'Une équipe, une ambition collective.',
    summary: 'Rennes 2028 se prépare. Suivez la construction de ce projet collectif.',
    status: 'published',
    section: 'team',
    body: [
      'Le Conseil d’Organisation du Congrès prépare cette aventure. Sa composition, ses fonctions et les présentations individuelles seront publiées après validation. Les rôles provisoires de la maquette ne sont pas repris ici.',
    ],
  },
  {
    id: 'congress-schedule',
    slug: 'programme',
    title: 'Un programme qui se construit.',
    summary: 'Rennes 2028 se prépare. Suivez la construction de ce projet collectif.',
    status: 'published',
    section: 'schedule',
    body: [
      'Rencontres, temps de partage et découverte du territoire : le contenu détaillé sera communiqué une fois validé. Aucune date, aucun horaire ni aucun intervenant n’est annoncé à ce stade.',
    ],
  },
  {
    id: 'congress-practical',
    slug: 'informations-pratiques',
    title: 'Préparer votre venue à Rennes.',
    summary: 'Rennes 2028 se prépare. Suivez la construction de ce projet collectif.',
    status: 'published',
    section: 'practical',
    body: [
      'Les dates, lieux, accès, hébergements et informations d’accessibilité seront regroupés ici après confirmation. Aucune réservation ni billetterie n’est ouverte depuis ce draft.',
    ],
  },
  {
    id: 'congress-partners',
    slug: 'partenaires',
    title: 'Investir dans une aventure collective.',
    summary: 'Rennes 2028 se prépare. Suivez la construction de ce projet collectif.',
    status: 'published',
    section: 'partners',
    body: [
      'Le congrès a vocation à créer des rencontres entre le mouvement JCEF et les acteurs du territoire. Les formes de partenariat seront précisées avec l’équipe organisatrice. Aucun partenariat ni tarif n’est annoncé sans validation.',
    ],
  },
];
