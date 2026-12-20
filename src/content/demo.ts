import type { ContentCollection } from '../types/content';
const base = { status: 'published' as const, demo: true };
export const demoContent: ContentCollection = {
  actions: [
    {
      ...base,
      id: 'demo-action-1',
      slug: 'exemple-lien-intergenerationnel',
      title: 'Créer du lien entre les générations',
      summary:
        'Un exemple de projet collectif pour explorer la rencontre et la transmission sur notre territoire.',
      progress: 'en-cours',
      theme: 'Solidarité',
      context:
        'Fiche fictive destinée à montrer le fonctionnement des projets et leurs relations avec l’agenda et les articles.',
      objectives: [
        'Écouter les besoins du territoire',
        'Imaginer une réponse collective',
        'Évaluer et transmettre le projet',
      ],
      memberIds: [],
      partnerIds: [],
      eventIds: ['demo-event-1'],
      articleIds: ['demo-article-1'],
      goalIds: [11],
    },
    {
      ...base,
      id: 'demo-action-2',
      slug: 'exemple-transition-locale',
      title: 'Imaginer une ville plus durable',
      summary: 'Un exemple d’action autour des pratiques responsables et de la coopération locale.',
      progress: 'realisee',
      theme: 'Transition',
      context:
        'Exemple de présentation d’une action réalisée. Aucune réalisation ni aucun résultat réel ne sont revendiqués.',
      objectives: [
        'Faire émerger les idées',
        'Mobiliser les compétences',
        'Partager les enseignements',
      ],
      memberIds: [],
      partnerIds: [],
      eventIds: [],
      articleIds: [],
      goalIds: [11, 12],
    },
  ],
  events: [
    {
      ...base,
      id: 'demo-event-1',
      slug: 'exemple-soiree-decouverte',
      title: 'Une soirée pour nous rencontrer',
      summary:
        'Aperçu d’une future fiche de soirée découverte. La date, le lieu et l’ouverture des inscriptions restent à confirmer.',
      actionIds: ['demo-action-1'],
      articleIds: ['demo-article-1'],
      registration: 'unavailable',
    },
  ],
  articles: [
    {
      ...base,
      id: 'demo-article-1',
      slug: 'exemple-grandir-par-le-collectif',
      title: 'Grandir par le collectif, agir pour Rennes',
      summary:
        'Un aperçu du futur journal de l’association : des idées, des rencontres et l’envie de passer à l’action.',
      category: 'Vie associative',
      body: [
        'Cet article est un exemple éditorial pour le premier draft local. Il ne rend compte d’aucun événement réel.',
        'Les futurs articles permettront de raconter les actions, de partager leurs enseignements et de donner la parole aux membres, après validation éditoriale.',
      ],
      actionIds: ['demo-action-1'],
      eventIds: ['demo-event-1'],
      media: [],
    },
  ],
  members: [
    {
      ...base,
      id: 'demo-member-1',
      slug: 'exemple-fiche-membre',
      title: 'Une fiche pour chaque engagement',
      summary: 'Aperçu de la future présentation individuelle. Identité et mandat à valider.',
      year: 2027,
      firstName: '',
      lastName: '',
      role: 'Fonction à confirmer',
      biography:
        'Ce gabarit accueillera la biographie validée du membre, son parcours et ses motivations.',
      responsibilities: ['Périmètre de responsabilité à compléter après validation du bureau'],
      actionIds: [],
    },
  ],
  partners: [],
  trainings: [],
  congress: [],
};
