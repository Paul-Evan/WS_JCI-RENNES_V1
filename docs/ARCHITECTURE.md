# Architecture V0.1

## Frontend

React Router gère la navigation SPA. `App.tsx` déclare les routes ; `Layout.tsx` reste monté et contient Header, Outlet sous Suspense et Footer. L’accueil est chargé immédiatement ; les autres pages sont réparties en bundles différés. Sur intention de navigation, le header précharge une page, sauf économie de données ou connexion lente. Les imports partagés React/Router sont regroupés par Vite.

`src/content/` est la source éditoriale ; `types/content.ts` décrit les entités et leurs relations par identifiant. `createContentRepository()` fournit `data`, `find` et `related`, filtre les statuts et isole les exemples du développement. Remplacer son implémentation par Supabase n’oblige pas à réécrire les cartes ni les pages ; une source asynchrone future nécessitera un chargement au niveau du routeur. Zustand n’est pas ajouté : les états actuels sont locaux.

Navigation : `content/navigation.ts`. Métadonnées et routes institutionnelles : `config/routes.ts`. Couleurs et espacements : variables de `styles/foundation.css`, thème Tailwind. Congrès : `config/theme.ts`, styles dédiés et navigation secondaire. Les ancres prennent en compte le header ; l’historique conserve les positions en mémoire et la navigation place le focus dans main.

## Backend

`backend/src/app.ts` construit l’application ; `server.ts` ouvre le port. Configuration validée dans config ; routes, contrôleurs et service d’email séparés. Validation Zod stricte, JSON limité à 16 ko, honeypot, délai antispam, quotas globaux et formulaires, liste d’origines CORS, Helmet et erreurs centralisées. L’envoi Resend est gardé par une configuration explicite. Aucun stockage de demande, aucune journalisation du corps ou des coordonnées.

Le backend est compilable et exécutable indépendamment. Il peut aussi servir `dist/` pour vérifier le build. Les sessions, l’authentification, les rôles et le CMS ne font pas partie de cette V1.

## Prérendu

Le build client Vite est suivi d’un build SSR temporaire. `scripts/prerender.ts` résout les composants en imports synchrones dans le build serveur puis sérialise avec `renderToString`, produit le HTML et les métadonnées pour chaque route publiable et écrit un manifeste de routes. Le client hydrate ce HTML. Le serveur sert le fichier associé à la route et répond 404 aux routes absentes, y compris les exemples exclus de production. Les pages Article/Organization utilisent les données structurées microdata lorsqu’elles sont officielles. Aucun événement fictif n’est balisé comme réel.

Le build reste un aperçu noindex. `SITE_URL`, si renseigné au build, produit les canonical et les URL du sitemap. Sans domaine : sitemap valide sans URL, pas de domaine factice. Les changements éditoriaux nécessitent un nouveau build.

## Limites assumées

Pas de CMS, base distante, pipeline vidéo, API HelloAsso avancée, newsletter ou analytics actif. La validation juridique, les droits média et les données officielles sont des prérequis à la mise en ligne. L’iframe de paiement et ses campagnes ne sont pas testées en conditions réelles. Des tests Firefox/Safari et une recette humaine au lecteur d’écran restent nécessaires avant lancement.

Le serveur compresse les réponses textuelles de plus de 1 ko. La photo hero dispose d’une source mobile correspondant au cadrage CSS préexistant ; la source complète reste disponible pour le desktop. L’emblème utilise srcset/sizes pour éviter de charger systématiquement sa plus grande version.
