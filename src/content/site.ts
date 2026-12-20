import { mandate } from './bureau/2027';
export const site = {
  name: 'Jeune Chambre Économique de Rennes et sa métropole',
  shortName: 'JCE Rennes',
  boardYear: mandate.year,
  congressYear: 2028,
  tagline: 'Incubateur de leaders citoyens.',
  email: undefined as string | undefined,
  socials: [] as { label: string; url: string }[],
};
export const association = {
  intro:
    'Nous sommes un collectif de jeunes qui partagent une même envie : être utiles, apprendre et faire bouger notre territoire.',
  description:
    'À Rennes et dans sa métropole, la Jeune Chambre Économique réunit des jeunes de 18 à 40 ans qui souhaitent développer leur leadership en menant des actions d’intérêt général.',
  values: [
    {
      title: 'Agir',
      text: 'Transformer une envie en projet concret, au service de notre territoire.',
    },
    {
      title: 'Grandir',
      text: 'Apprendre en faisant, se former et oser prendre des responsabilités.',
    },
    {
      title: 'Partager',
      text: 'Rencontrer des parcours différents et avancer grâce au collectif.',
    },
  ],
  history:
    'L’histoire locale et ses dates clés seront complétées à partir des archives validées de l’association.',
  network:
    'Ancrés à Rennes, nous nous inscrivons dans le mouvement de la Jeune Chambre Économique Française et de Junior Chamber International.',
  goals:
    'Les Objectifs de développement durable offrent un cadre pour réfléchir à des actions utiles, responsables et adaptées aux besoins locaux.',
};
export const faq = [
  {
    id: 'observer',
    question: 'Faut-il déjà connaître un membre ?',
    answer:
      'Non. Vous pouvez manifester votre intérêt et échanger avec l’association pour découvrir le mouvement et son fonctionnement.',
  },
  {
    id: 'time',
    question: 'Quel engagement cela représente-t-il ?',
    answer:
      'Le rythme dépend de votre parcours et des projets. Un premier échange permettra de parler de vos envies et du temps que vous souhaitez consacrer au collectif.',
  },
  {
    id: 'membership',
    question: 'Quelle différence entre observateur et membre ?',
    answer:
      'Le parcours d’observation permet de découvrir la vie associative. L’adhésion intervient ensuite selon le processus validé par l’association ; le formulaire ne constitue pas une admission.',
  },
  {
    id: 'price',
    question: 'Comment connaître les conditions d’adhésion ?',
    answer:
      'Les conditions et la cotisation seront communiquées par l’association. Aucun montant non confirmé n’est publié dans ce premier draft.',
  },
];
