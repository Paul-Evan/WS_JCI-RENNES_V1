# Recette V0.1 — 20 décembre 2026

La recette de développement et la recette du build compilé sont séparées. Voir `test-results/results.json` et les captures générées. Dernière exécution de `npm run verify` : **réussite, code de sortie 0**. Les mesures Lighthouse sont consignées séparément ci-dessous.

## Périmètre

- ESLint et TypeScript strict frontend/backend.
- Tests Node : relations et identifiants, filtre des statuts éditoriaux, références invalides, destinations de navigation, validation des URL HelloAsso, état de santé API, JSON invalide, antispam, origines, quotas, absence de faux succès et en-têtes.
- Playwright Chromium : quinze routes institutionnelles, fiches de démonstration et page inconnue ; liens et images ; 13 pages représentatives à neuf largeurs ; redimensionnement progressif ; texte agrandi ; menu clavier et focus ; formulaires ; recherche/filtres/calendrier et relations.
- Axe WCAG A/AA et 2.1 AA sur accueil, contact, recrutement, congrès et actualités.
- Build : HTML sans JavaScript, 404 HTTP et protection des chemins privés, exclusion des exemples, hydratation sans erreur et navigation SPA avec header persistant.

Largeurs : **320, 375, 390, 430, 768, 1024, 1280, 1440, 1920 px**.

## Résultats de la vérification générale

| Contrôle                           | Résultat                                                                                                          |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| ESLint                             | Réussi, aucun avertissement ESLint                                                                                |
| TypeScript strict frontend/backend | Réussi                                                                                                            |
| Tests Node (contenus + API)        | 6 / 6 réussis                                                                                                     |
| Compilation client et backend      | Réussie                                                                                                           |
| HTML prérendu                      | 15 pages + 404, aucun script de reprise de streaming                                                              |
| Playwright Chromium                | 18 / 18 réussis, environ 1 min 55 s                                                                               |
| Responsive                         | 13 pages représentatives × 9 largeurs, aucun débordement horizontal ni chevauchement de groupes du header détecté |
| Priority+                          | États progressifs, destinations, Échap, clic extérieur, focus et agrandissement du texte validés                  |
| Axe                                | Aucune violation automatique des règles sélectionnées sur les 5 pages contrôlées                                  |
| Production                         | HTML lisible sans JS, hydratation sans erreur, exemples absents, 404 HTTP validés                                 |

Captures : `test-results/accueil-390.png`, `accueil-1440.png`, `contact-390.png`, `contact-1440.png`, `rennes-2028-390.png`, `rennes-2028-1440.png`. Les versions mobiles de ces trois pages ont été inspectées visuellement après les corrections. Rapport machine : `test-results/results.json`.

Vite signale des imports de préchargement redondants dans le build serveur : celui-ci charge volontairement toutes les pages avant génération HTML. Ces avertissements ne concernent pas le découpage du client, qui conserve les bundles différés par page. Aucun avertissement ESLint ni erreur TypeScript n’est ignoré.

## Corrections issues de la recette

- Mode développement explicite malgré un environnement global en production.
- TypeScript 6 conservé pour la compatibilité avec le parseur ESLint ; versions exactes épinglées.
- Lien d’évitement natif vers main, sans fausse destination sur la page 404.
- Espacement typographique mobile corrigé.
- Layout conservé pendant les imports différés.
- Prérendu de l’accueil corrigé : routes résolues synchroniquement dans le build serveur puis sérialisation HTML complète. Le navigateur conserve ses bundles différés. Une vérification empêche de livrer des scripts de reprise de streaming sous une CSP qui les bloquerait.
- Mesure intrinsèque du header rendue sensible à un changement de taille de police sans changement de viewport.

## Limites de mesure

Chromium local ne remplace pas une recette Safari/Firefox, une navigation humaine au lecteur d’écran ni les mesures sur l’hébergeur cible. Aucun paiement, campagne HelloAsso réelle ou envoi Resend n’a été exécuté. L’état sans campagne du widget et le validateur sont couverts ; son parcours externe complet reste à tester avec une campagne autorisée.

Lighthouse est une mesure de laboratoire mobile simulée, pas une mesure terrain. Le `noindex` volontaire affecte le score SEO. L’INP nécessite des interactions et données d’usage adaptées ; il n’est pas déduit du TBT.

Le test de police agrandie a été calibré après mesure : à 1440 px, tous les liens tiennent encore à 200 % ; son seuil a donc été déplacé à 1280 px pour imposer réellement un transfert. Ce recalibrage ne masque pas un débordement : les largeurs intrinsèques et les bords du header ont été mesurés dans Chromium.

## Première mesure Lighthouse et passe de correction

Premier passage mobile simulé : accueil **72/100**, LCP **2,86 s**, TBT **951 ms**, CLS **0** ; contact **100/100**, LCP **0,92 s** ; Rennes 2028 **100/100**, LCP **0,90 s**. Accessibilité : 100/100 sur accueil et contact, 96/100 sur congrès. Bonnes pratiques : 100/100 sur les trois pages. SEO : 66/100 en raison des trois protections volontaires contre l’indexation. Valeurs initiales conservées dans `PERFORMANCE_BASELINE.json`.

L’accueil comporte une longue tâche initiale non attribuée par Lighthouse ; son résultat isolé ne démontre pas à lui seul la cause. Une passe ciblée ajoute la compression HTTP et des sources d’images adaptées. Trois nouveaux passages par page sont utilisés pour comparer la stabilité des mesures ; aucun seuil de performance ou d’accessibilité n’est abaissé.

## Mesures finales après optimisation

`npm run perf:lighthouse` : **réussi, code de sortie 0**, trois passages par URL, assertions sur la médiane. Lighthouse 13.9.0, profil mobile simulé, CPU ×4. Les avertissements SEO sont conservés et explicitement attendus.

| Page         | Performance | Accessibilité | Bonnes pratiques | SEO | LCP médian | LCP observé | TBT médian | CLS |
| ------------ | ----------: | ------------: | ---------------: | --: | ---------: | ----------: | ---------: | --: |
| /            |          99 |           100 |              100 |  66 |     2.26 s | 2.26–2.27 s |      10 ms |   0 |
| /contact     |         100 |           100 |              100 |  66 |     0.75 s | 0.75–0.76 s |       8 ms |   0 |
| /rennes-2028 |         100 |            96 |              100 |  66 |     0.76 s | 0.76–0.76 s |       8 ms |   0 |

Les objectifs Performance/Accessibilité/Bonnes pratiques ≥ 90, LCP ≤ 2,5 s et CLS ≤ 0,1 sont atteints sur ces mesures locales. **Le SEO reste à 66 en raison du noindex volontaire** ; son objectif de 90 est à revérifier après une autorisation de lancement indexé. **L’INP n’a pas été mesuré** et aucune valeur terrain n’est revendiquée. Le TBT ne le remplace pas.

Résultats détaillés : `PERFORMANCE_RESULTS.json`. Rapports HTML Lighthouse : `test-results/lighthouse/`. La première valeur 72 de l’accueil reste documentée ; la disparition de sa tâche initiale non attribuée ne permet pas de quantifier séparément l’effet de chaque optimisation.

Après alignement du titre SEO du bureau sur le mandat paramétrable : nouvelle compilation frontend/backend réussie et deux contrôles de production ciblés réexécutés. Les rapports Lighthouse concernent la passe de performance immédiatement précédente ; ce dernier ajustement conserve le mandat affiché 2027 et le même contenu de page.
