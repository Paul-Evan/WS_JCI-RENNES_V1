# Références réellement consultées — JCE-000

## FEEDUP (lecture seule via connecteur GitHub)

[Repository](https://github.com/Paul-Evan/WS_feedup-experience_V2). Arborescence récursive, package.json, backend/package.json, src/App.tsx, vite.config.ts, backend/src/security/validation.ts, originGuard.ts, src/components/utils/ScrollToTop.tsx consultés.
Retenus : layout permanent, lazy/Suspense, services isolés, CORS par origine, validation serveur et limite de taille. Améliorés : validation Zod sans troncature silencieuse ; vrais codes d'erreur ; aucun SDK commercial importé ; dépendances récentes au lieu de recopier Vite 5. Aucun code métier, identifiant ou configuration de production copié. Tests/performance identifiés par scripts ; aucun rapport chiffré de FEEDUP vérifié.

## F&B PROD (lecture seule)

[Repository](https://github.com/Paul-Evan/MVP_FBPROD_V1). Arborescence, src/components/Layout.tsx, src/styles/foundation.css, src/App.tsx, Panel.tsx, playwright.config.ts, tests/browser/presentation.spec.ts consultés.
Retenus : Outlet partagé, dialogue natif avec verrouillage de scroll et restauration du focus, focus main après navigation, restauration du scroll, tests multi-largeurs et vérification des images. Header à breakpoint fixe remplacé ici par mesures ResizeObserver des liens intrinsèques. Rapports de recette non consultés ; rigueur reprise des tests disponibles. Aucune identité F&B reprise.

## Références web

[JCE Nantes](https://jce-nmsl.fr/) consulté : organisation association/action/formation/partenaires/événements ; aucun chiffre local ni texte propre à Nantes réutilisé.
[HelloAsso](https://centredaide.helloasso.com/association?question=comment-integrer-les-formulaires-de-mes-collectes-sur-mon-site-internet) : page d'aide consultée, contenu dynamique partiellement visible. V1 : iframe officielle uniquement sur activation ; dimensionnement borné et lien de secours, aucun resize postMessage non documenté.
[Vite](https://vite.dev/guide/) et [Node](https://nodejs.org/en/about/previous-releases) consultés pour compatibilité et statut LTS. Registre npm interrogé pour les versions réellement installées, épinglées au package.json et lockfile. Runtime Node 24.24.0 LTS.

## Génération statique et CI

[React — génération statique](https://react.dev/reference/react-dom/static/prerenderToNodeStream) et [React — rendu serveur](https://react.dev/reference/react-dom/server/renderToPipeableStream) consultés durant la correction du prérendu. Solution retenue : imports synchrones des pages dans le build serveur et `renderToString`, avec alias Vite distinct des imports lazy navigateur ; aucun fragment de streaming requis dans le HTML final.

Versions GitHub Actions consultées via les releases officielles : checkout v7.0.1, setup-node v7.2.0 et upload-artifact v7.0.2. Workflow préparé localement, jamais exécuté sur GitHub.
