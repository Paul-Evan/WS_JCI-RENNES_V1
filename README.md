# JCE Rennes et sa métropole — V0.1

Premier draft local, responsive, sans CMS : React, Vite, TypeScript strict, React Router, Tailwind et API Express. Les services externes fonctionnent en mode non configuré. Rien n’est publié à distance.

## Démarrer

Runtime épinglé : Node **24.24.0 LTS**, npm **11.12.1**. Le paquet de développement `node` garantit également ce runtime pour les scripts npm. `nvm use` si nvm est disponible.

```sh
npm ci --include=dev
npm run dev
```

- Site : **http://127.0.0.1:5173**
- API : **http://127.0.0.1:3001/api/health**
- Frontend seul : `npm run dev:frontend` ; backend seul : `npm run dev:backend`.

Les scripts sont destinés à macOS/Linux ou WSL. Ils fixent le mode de développement même si le terminal hérite de `NODE_ENV=production`. Aucun fichier .env ni identifiant externe n’est nécessaire. Copier `.env.example` vers `.env` uniquement pour une configuration choisie ; conserver `EMAIL_ENABLED=false` sans autorisation d’envoi.

## Contenus et ressources

Les contenus officiels sont dans `src/content/`, séparés des composants. Les exemples fictifs, signalés à l’écran en développement, sont exclus du build de production. Les fiches bureau, actions, articles et événements sont navigables grâce à ces exemples. Les identités de la liste candidate 2027, le budget et les calendriers internes restent privés.

Les 610 fichiers originaux de `ressources/` sont conservés. Les copies normalisées et extractions internes sont dans `resources/`. Le manifeste `docs/RESOURCE_MANIFEST.json` relie les originaux aux copies. Ces dossiers sont ignorés par Git et ne sont pas servis. Les photographies de la maquette et l’emblème du congrès sont réservés à l’aperçu local jusqu’à validation de leurs droits.

## Vérifier et construire

```sh
npx playwright install chromium
npm run verify
```

`verify` exécute ESLint, tests de contenus/API, types stricts, compilation frontend/backend, prérendu HTML et Playwright (développement + production). Les traces et captures sont dans `test-results/`. L’installation de Chromium n’est nécessaire qu’une fois.

```sh
npm run build
PORT=4173 npm run preview
npm run perf:lighthouse
```

L’aperçu du build est alors sur http://127.0.0.1:4173. Le serveur par défaut utilise 3001 ; changer `PORT` évite de concurrencer l’API de développement. Lighthouse utilise Chromium/Chrome installé et peut nécessiter `CHROME_PATH` selon la machine. Les trois pages contrôlées sont accueil, contact et Rennes 2028. Le SEO est volontairement affecté par `noindex` ; l’INP réel nécessite des données d’usage et n’est pas assimilé au TBT.

Le build produit du HTML complet et des métadonnées spécifiques, lisibles sans JavaScript, pour les pages statiques et les fiches publiées. Express sert les routes connues et de vrais statuts 404 pour les autres. Aucun domaine public n’est inventé : canonical et sitemap sont préparés via `SITE_URL`. Cette V0.1 reste noindex dans tous les cas.

## Documentation

- [Guide de contenu](docs/CONTENT_GUIDE.md) : modifier un article, un événement, un mandat et le congrès.
- [Architecture](docs/ARCHITECTURE.md), [routes](docs/ROUTING.md), [design system](docs/DESIGN_SYSTEM.md).
- [Intégrations](docs/INTEGRATIONS.md), [déploiement](docs/DEPLOYMENT.md), [transmission](docs/HANDOVER.md).
- [Contenus à fournir](docs/MISSING_CONTENT.md), [backlog](docs/PROJECT_BACKLOG.md), [rapport de recette](docs/TEST_REPORT.md), [changements](docs/CHANGELOG.md).

Aucun envoi d’email, paiement, inscription réelle, projet Supabase distant, push ou déploiement n’a été réalisé. Avant publication, valider les contenus, les droits et les informations juridiques.

La configuration Lighthouse réalise trois passages par page et applique les seuils à la médiane ; le rapport conserve également les plages observées. Les scores ne sont pas présentés comme une garantie de performance terrain.
