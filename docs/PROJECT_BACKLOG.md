# Backlog — V0.1, 20 décembre 2026

| Mission | Résultat du premier draft                                                                                                      | Suite identifiée                                                                                       |
| ------- | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| JCE-000 | Inventaire 610 fichiers, copies normalisées, manifeste, extraction des deux PPTX, références techniques consultées             | Valider droits, contenus et sémantique individuelle des pictogrammes ; aucun brandbook autonome fourni |
| JCE-001 | React/Vite/TS strict/Tailwind, API Express, versions exactes, lockfile, runtime et scripts                                     | Infrastructure cible à choisir                                                                         |
| JCE-002 | Polices et logos locaux, composants UI, Priority+, dialogue accessible et footer                                               | Élargir la recette humaine aux lecteurs d’écran                                                        |
| JCE-003 | Accueil composé en six sections, association intégrée, état partenaires honnête                                                | Histoire locale et contenus officiels à valider                                                        |
| JCE-004 | Mandat paramétrable, liste et fiche dynamique de bureau, section partenaires                                                   | Composition élue, portraits, bios et contacts ; archive publique complète différée                     |
| JCE-005 | Modèles, repository, relations, listes, filtres, fiches, recherche et partage                                                  | Remplacer les exemples locaux par des contenus publiés et sourcés                                      |
| JCE-006 | Calendrier, fiches événements, iframe HelloAsso préparée et validateur d’URL                                                   | Campagnes officielles et recette autorisée du parcours réel                                            |
| JCE-007 | Microsite et cinq routes, navigation secondaire, thème modifiable                                                              | Contenus COC, charte finale, programme et informations pratiques                                       |
| JCE-008 | Contact/recrutement, validation client/serveur, antispam, quotas, Resend isolé                                                 | Valider l’information RGPD, la rétention et autoriser l’activation d’envoi                             |
| JCE-009 | Tests unitaires et navigateur, neuf largeurs, contrôle de liens, géométrie et axe ; voir TEST_REPORT pour les résultats finaux | Firefox/Safari, contrôle humain, INP d’usage réel et recette sur hébergement cible                     |
| JCE-010 | README, guides, prérendu HTML, vraies 404, configuration CI, documentation de transmission                                     | Validation juridique/éditoriale, choix de domaine et lancement explicitement autorisé                  |

## Priorités suivantes

1. Valider le bureau 2027, les autorisations de portraits, le crédit et les droits des deux photos et de l’emblème provisoire.
2. Fournir actions, articles, événements et partenaires réellement confirmés ; contrôler les relations et supprimer les états d’attente remplacés.
3. Confirmer les mentions légales et les informations de confidentialité, puis choisir hébergement et domaine.
4. Raccorder les campagnes HelloAsso officielles et tester l’iframe sur mobile ; autoriser séparément l’envoi Resend.
5. Valider la charte et les contenus du congrès Rennes 2028 avec le COC.
6. Après besoin confirmé : modèles SQL, RLS et authentification Supabase, stockage média, rôles, workflow éditorial ; aucune base distante créée en V0.1.
7. Newsletter mensuelle, analytics et agent éditorial restent hors périmètre et nécessitent une validation spécifique.

Recette finale : `npm run verify` réussi (6 tests Node et 18 tests navigateur). Lighthouse médian mobile : 99/100 sur accueil, 100/100 sur contact et congrès ; LCP médian accueil 2,26 s, CLS 0. SEO 66 volontairement non indexable ; INP terrain restant à mesurer. Voir TEST_REPORT et PERFORMANCE_RESULTS.json.
