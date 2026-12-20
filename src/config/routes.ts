import { site } from '../content/site';
export const routeMeta: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Incubateur de leaders citoyens',
    description:
      'À Rennes et dans sa métropole, un collectif pour s’engager, se former et agir pour le territoire.',
  },
  '/bureau': {
    title: `Le bureau ${site.boardYear}`,
    description:
      'Découvrez le fonctionnement du bureau et les engagements de l’équipe associative.',
  },
  '/actions': {
    title: 'Agir pour notre territoire',
    description: 'Découvrez les projets et les actions citoyennes de la JCE Rennes.',
  },
  '/actualites': {
    title: 'Le mouvement au quotidien',
    description: 'Événements, agenda et actualités de la Jeune Chambre Économique de Rennes.',
  },
  '/evenements': {
    title: 'L’agenda des rencontres',
    description: 'Les prochains rendez-vous et les modalités d’inscription de la JCE Rennes.',
  },
  '/rennes-2028': {
    title: 'Rennes 2028, l’énergie du collectif',
    description: 'Le projet de Congrès national JCEF à Rennes en 2028.',
  },
  '/rennes-2028/equipe': {
    title: 'L’équipe du congrès',
    description: 'Le Conseil d’Organisation du Congrès Rennes 2028.',
  },
  '/rennes-2028/programme': {
    title: 'Le programme du congrès',
    description: 'Le programme sera partagé après validation de son organisation.',
  },
  '/rennes-2028/informations-pratiques': {
    title: 'Préparer votre venue à Rennes',
    description:
      'Les informations pratiques du congrès Rennes 2028 seront précisées après confirmation.',
  },
  '/rennes-2028/partenaires': {
    title: 'Construire Rennes 2028 ensemble',
    description: 'Découvrez comment échanger autour des partenariats du congrès Rennes 2028.',
  },
  '/contact': {
    title: 'Et si l’on échangeait ?',
    description: 'Prenez contact avec la Jeune Chambre Économique de Rennes et sa métropole.',
  },
  '/nous-rejoindre': {
    title: 'Votre envie d’agir commence ici',
    description: 'Découvrez le parcours observateur et le processus pour rejoindre le collectif.',
  },
  '/mentions-legales': {
    title: 'Mentions légales',
    description: 'Informations légales du site, à valider avant publication.',
  },
  '/politique-confidentialite': {
    title: 'Politique de confidentialité',
    description: 'Informations sur les données et les services de cette première version locale.',
  },
  '/plan-du-site': {
    title: 'Plan du site',
    description: 'Retrouvez toutes les rubriques du site JCE Rennes.',
  },
};
export const staticPaths = Object.keys(routeMeta);
