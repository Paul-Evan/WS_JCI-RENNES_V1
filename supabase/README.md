# Préparation PostgreSQL / Supabase

Aucun projet distant créé, aucune connexion, aucune migration appliquée. Les variables de configuration sont réservées dans `.env.example`. `src/types/content.ts` définit les entités ; `createContentRepository` constitue le contrat d’accès à remplacer lors de la phase de persistance.

Modèle futur : tables actions, events, articles, board_members, partners, trainings, sustainable_development_goals, congress_contents, faq, media ; tables de liaison pour les relations N-N et mandats annuels séparés. Identifiants stables, unicité des slugs par type, clés étrangères et workflow draft/published/archived.

Les migrations SQL viendront dans `migrations/` après validation du modèle d’authentification et des rôles. Conditions minimales : RLS sur toutes les tables exposées, lecture anonyme limitée à published, rôles d’édition authentifiés explicites, clés service uniquement côté serveur et permissions privées pour les fichiers internes. Ne pas créer de table de demandes personnelles sans définir base légale, rétention et suppression. Cette V0.1 ne développe ni authentification ni back-office.
