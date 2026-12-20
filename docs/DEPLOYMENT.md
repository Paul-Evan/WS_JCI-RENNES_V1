# Préparer une publication — aucune publication réalisée

Cette V0.1 reste un aperçu local non indexable. Aucun domaine ou hébergeur n’est présumé.

## Build reproductible

Node 24.24.0, npm 11.12.1, lockfile conservé. `npm ci --include=dev`, puis `npm run verify`. Le build produit `dist/` pour le web et `backend/dist/` pour Express ; `tmp/ssr` est un intermédiaire privé non livré.

Le serveur `node backend/dist/server.js` se lance depuis la racine du projet. Les dépendances runtime sont celles du package.json. Il sert le HTML complet de chaque route connue et renvoie un véritable 404 pour les autres ; ne pas remplacer cette logique par une réécriture universelle vers index.html en 200.

Si un hébergeur statique est choisi plus tard : conserver les répertoires prérendus, faire correspondre les routes dynamiques publiées au manifeste et servir `404.html` avec le statut 404, puis acheminer `/api` vers le backend indépendant. Tester les routes directes et les aperçus sociaux sur l’hébergeur retenu.

## Avant toute mise en ligne

1. Valider les contenus du bureau, les portraits, les événements, les partenaires, les textes juridiques et tous les droits de diffusion.
2. Remplacer les photographies et l’emblème provisoire si leurs droits ne sont pas confirmés ; contrôler les crédits.
3. Choisir domaine, hébergement, HTTPS, région de traitement et responsable de publication. Fixer les origines CORS et la configuration de proxy.
4. Fournir `SITE_URL=https://domaine-valide` au build pour canonical et sitemap. Ne jamais inventer d’URL publique.
5. Configurer les services uniquement après autorisation. Valider les informations de confidentialité et les durées de conservation avant collecte réelle.
6. Faire une recette Safari/Firefox, clavier, lecteur d’écran et parcours HelloAsso réel autorisé, puis une mesure mobile sur l’infrastructure cible.
7. Préparer une modification explicite levant les trois protections noindex (HTML, X-Robots-Tag et robots.txt) et l’appliquer seulement après validation du lancement. Cette V0.1 ne contient pas de bascule d’indexation implicite.

## Sécurité et exploitation

Ne servir que `dist/` : aucun accès à resources, ressources, docs, .env, sources backend ou archives. Déployer les secrets par le gestionnaire de l’hébergeur. Ajouter HTTPS et HSTS sur l’environnement final ; HSTS est volontairement absent du serveur HTTP local. Le CSP n’autorise qu’une iframe HelloAsso officielle. Le serveur n’est pas un système distribué : quotas actuellement en mémoire, à remplacer par un store adapté en cas de réplication. Superviser sans journaliser les messages des formulaires. Prévoir sauvegardes des contenus et médias privés, rotation des secrets et rollback du build.
