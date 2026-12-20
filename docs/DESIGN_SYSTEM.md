# Design system V0.1

Sources et écarts : voir BRAND_GUIDELINES.md. L’inventaire JCE-000 précède les décisions graphiques.

| Token           | Valeur  | Usage                                |
| --------------- | ------- | ------------------------------------ |
| night           | #15152D | Texte, hero, footer                  |
| blue            | #009BCB | CTA prioritaire avec texte nuit      |
| teal            | #53B5B8 | Accents décoratifs                   |
| mist            | #F4F8FA | Fonds secondaires                    |
| accessible-blue | #006C91 | Petits textes bleus, contours, liens |
| line            | #DCE4E8 | Séparateurs                          |

Plus Jakarta Sans variable 200–800, auto-hébergée en WOFF2, licence OFL conservée. H1 à H6 définis ; H1 fluide, un seul par page. Conteneur 1240 px, marges de 20 à 56 px selon format. Sections de 55 à 100 px. Hiérarchie éditoriale ample ; ombres limitées, arrondis sobres de 4–7 px. Les titres ne revendiquent aucun impact non vérifié.

Composants communs : `ButtonLink` (primary, secondary, light, text), `Eyebrow`, `PageIntro`, `SectionHeading`, `EmptyState`, `DemoNotice`, `DateLabel`, cartes Action/Article/Event, Partners, CollectivePhoto, InquiryForm, HelloAssoWidget, NewsletterForm et MenuPanel.

Interaction : boutons/cibles principaux de 44–48 px, focus de 3 px, label explicite, désactivation visible et erreur/succès dans une région annoncée. Accordéons natifs `details/summary`. Dialogue natif modal, focus contenu et fermeture Échap/clic extérieur. États : attente de page sous Suspense, vide éditorial, démonstration locale, formulaire en cours, erreur et succès réel uniquement.

Header Priority+ : mesure ResizeObserver du conteneur, du logo et d’éléments intrinsèques hors affichage ; chargement de police pris en compte. Conservation logo → burger → rejoindre → contact → rubriques ; transfert depuis la dernière rubrique en conservant l’ordre du menu. Les mesures ne dépendent pas du nombre d’onglets visibles, ce qui évite l’oscillation. Petites marges de sécurité aux seuils. Transitions courtes, pas d’animation imposée à `prefers-reduced-motion`.

Thème du congrès séparé par variables et configuration ; son identité est explicitement provisoire. Aucune page de catalogue UI n’est nécessaire pour cette V0.1 ; les composants sont exercés sur leurs pages réelles et documentés ici.
