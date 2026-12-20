# Historique

## 0.1.0 — 2026-12-20

- JCE-000 : analyse des originaux, détection d’un groupe de doublons exacts, copies classées, manifestes, extraction des textes et médias de deux présentations et qualification des contenus internes.
- JCE-001/002 : frontend/backend initialisés, dépendances exactes et Node LTS, design system, logos SVG, police WOFF2, photos WebP, header Priority+ et dialogue natif, footer et newsletter désactivée.
- JCE-003 à 007 : accueil en six sections, mandat et fiches, actions, journal, agenda et relations, cinq pages du congrès à thème distinct. Démonstrations fictives réservées au développement et états officiels en attente.
- JCE-008 : formulaires client/serveur, quotas, antispam, origine restrictive, en-têtes HTTP, gestion d’erreur et service Resend non configuré. HelloAsso chargeable sur demande avec URL validée.
- JCE-009/010 : contrôles de contenu/API, Playwright multi-largeurs et axe, prérendu HTML complet, métadonnées par page, vrais statuts 404, noindex explicite, CI et guides de transmission.
- Corrections de recette : dépendances TypeScript/ESLint compatibles, mode développement explicite malgré l’environnement global, lien d’évitement natif, espace typographique mobile et maintien du layout pendant les chargements différés.

Aucun contenu nominatif de la liste candidate, budget interne, campagne de paiement inventée, service d’audience ou envoi réel publié/activé. Aucun push ni déploiement.

### Passe de performance V0.1

Compression HTTP côté Express, source mobile dédiée de la photo hero et tailles responsives de l’emblème. Contrôle du transfert gzip ajouté à la recette de production. La première mesure mobile de l’accueil est conservée dans PERFORMANCE_BASELINE.json ; les mesures suivantes utilisent trois passages pour documenter leur variabilité.

Recette finale : 24 tests réussis, neuf largeurs ; performance médiane mobile 99/100 accueil et 100/100 contact/congrès, avec noindex maintenu. Le mandat annuel alimente aussi le titre SEO de la page bureau.
