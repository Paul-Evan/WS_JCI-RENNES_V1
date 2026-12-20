# Routes et navigation

Source : `src/App.tsx`, métadonnées `src/config/routes.ts`, menus `src/content/navigation.ts`.

| Route                               | Contenu                                                                  |
| ----------------------------------- | ------------------------------------------------------------------------ |
| /                                   | Accueil, exactement six sections principales                             |
| /bureau                             | Mandat courant et partenaires                                            |
| /bureau/:slug                       | Fiche individuelle validée ou exemple local                              |
| /actions                            | Liste, statut, thématique                                                |
| /actions/:slug                      | Contexte, objectifs, ODD et contenus liés                                |
| /actualites                         | Événements, agenda, une éventuelle, articles, galerie et vie associative |
| /actualites/:slug                   | Article, partage et relations                                            |
| /evenements                         | Calendrier et rendez-vous                                                |
| /evenements/:slug                   | Informations, inscriptions et relations                                  |
| /rennes-2028                        | Présentation du congrès                                                  |
| /rennes-2028/equipe                 | Équipe COC en attente de validation                                      |
| /rennes-2028/programme              | Programme à confirmer                                                    |
| /rennes-2028/informations-pratiques | Venue à Rennes, données à confirmer                                      |
| /rennes-2028/partenaires            | Partenariat et prise de contact                                          |
| /contact                            | Formulaire général                                                       |
| /nous-rejoindre                     | Parcours, FAQ, prise de contact                                          |
| /mentions-legales                   | Mentions provisoires                                                     |
| /politique-confidentialite          | Informations de confidentialité provisoires                              |
| /plan-du-site                       | Pages institutionnelles                                                  |
| Toute autre route                   | Page 404                                                                 |

Le header n’a aucune rubrique « Qui sommes-nous ». L’association est présentée sur l’accueil. Les quatre rubriques sont dans l’ordre demandé, puis Contact et Nous rejoindre. Le menu complémentaire contient exactement les éléments transférés du header.

Les fiches de démonstration ont un slug commençant par `exemple-` et ne sont accessibles qu’en développement. En production elles répondent 404. Un nouveau contenu publié est ajouté automatiquement au manifeste de prérendu et au sitemap lors du build ; une nouvelle route institutionnelle exige une entrée dans App et routeMeta.

Les liens internes passent par React Router. Une ancre d’évitement native cible main. L’historique restaure le scroll, les ancres sont résolues après chargement différé et le focus suit les changements de page.
