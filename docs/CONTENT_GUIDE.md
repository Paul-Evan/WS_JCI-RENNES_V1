# Modifier les contenus

Les fichiers sous `src/content/` sont la source de vérité. Les textes institutionnels communs sont dans `site.ts`, les menus dans `navigation.ts`, les gabarits de contenu réel dans les sous-dossiers. Les exemples se trouvent dans `demo.ts` ; ne jamais les transformer silencieusement en faits réels.

## Ajouter un article

Ajouter un objet de type `Article` à `actualites/index.ts` : `id` unique et stable, `slug` en minuscules sans accent, `title`, `summary`, `status`, `category`, `body`, `actionIds`, `eventIds`, `media`. Un article validé possède `status: 'published'`, une `publishedAt` ISO confirmée et éventuellement `featured: true`. `authorId` doit pointer vers un membre présent ; les photos ont un alt, des dimensions et une autorisation. Garder `status: 'draft'` avant validation. Un article archivé est retiré de la couche publique.

```ts
// Gabarit, à compléter avec des informations réellement validées.
{
  id: 'article-identifiant-stable', slug: 'titre-valide',
  title: 'Titre validé', summary: 'Résumé validé', status: 'draft',
  category: 'Vie associative', body: ['Premier paragraphe validé.'],
  actionIds: [], eventIds: [], media: []
}
```

La recherche, les catégories et les années utilisent ces données. La fiche est à `/actualites/:slug`. Le prérendu inclut automatiquement les articles publiés au prochain build.

## Ajouter une action

Éditer `actions/index.ts`. Renseigner contexte, objectifs, statut `en-cours` ou `realisee`, thématique et relations. Les identifiants ODD sont définis dans `repository.ts` ; compléter ce référentiel au besoin. Ne publier des résultats chiffrés qu’avec une source vérifiable. Les identifiants de membres et partenaires doivent être valides.

## Ajouter un événement et HelloAsso

Éditer `evenements/index.ts`. Dates ISO avec fuseau explicite, lieu confirmé, relations et statut d’inscription. `registration: 'unavailable'` tant que rien n’est ouvert. Pour une campagne officielle validée, renseigner `campaignUrl` et `widgetUrl` avec le code d’intégration fourni par HelloAsso, puis `registration: 'open'`.

Seules les URL HTTPS de `www.helloasso.com/associations/...` et les familles de campagnes autorisées sont acceptées ; le widget doit terminer par `/widget`. Le composant reste vide si la configuration est invalide. Ne pas coller de HTML ni de clé API. La hauteur est fixe, responsive en largeur, avec défilement interne et lien de secours ; aucune convention postMessage non vérifiée n’est utilisée.

## Bureau et mandat

Éditer `bureau/2027.ts` seulement après confirmation de l’élection et du droit de diffusion. `mandate.year` alimente le header et la liste du bureau. Une fiche `BoardMember` contient identité, fonction, biographie, responsabilités, année et relations ; le contact professionnel et LinkedIn sont facultatifs.

Pour le mandat suivant : créer `bureau/2028.ts`, importer ce mandat dans `site.ts`, réunir les membres conservés dans le repository et adapter la page d’archive souhaitée. Les fiches des anciens membres restent stables tant qu’elles sont publiées ; un statut `archived` les retire du site. Éviter les slugs réutilisés pour deux mandats : ajouter l’année si la fiche décrit une fonction annuelle. Aucune page publique d’archive complète n’est construite en V0.1.

## Congrès 2028

Le microsite est dans `pages/Congress.tsx`, sa configuration de thème dans `config/theme.ts` et son espace de contenus dans `content/rennes-2028/`. La V0.1 utilise des textes d’attente explicites. Le repository utilise `CongressContent` pour les quatre sous-pages ; enrichir ces entrées avec les sections officielles validées. Remplacer les textes et le visuel seulement après validation du COC. Les dates, lieux, tarifs et noms provisoires ne doivent pas être recopiés de la maquette.

## Partenaires et médias

`partenaires/index.ts` : partenaire `published` ET `confirmed: true`, logo officiel proportionnel, droits validés et URL vérifiée. Ne pas confondre une proposition de formule commerciale avec un partenaire confirmé.

Les originaux restent privés. Ajouter les versions WebP/AVIF dans `public/images/...` et les variantes SVG dans `public/assets/brand/...`. Compléter le manifeste de provenance. Ne jamais déplacer un document interne dans `public/`.

Après modification : `npm run verify`. Vérifier notamment les relations, les slugs, les métadonnées, l’affichage mobile et la page prérendue de chaque nouvelle fiche.

Les fichiers frontend restent inspectables par un navigateur : ne jamais mettre de donnée confidentielle dans `src/`, même avec un statut `draft`. Les documents internes, listes candidates et informations privées appartiennent exclusivement aux dossiers de travail non servis. Le filtre éditorial règle la visibilité des pages ; il ne remplace pas un stockage privé ni un contrôle d’accès.
