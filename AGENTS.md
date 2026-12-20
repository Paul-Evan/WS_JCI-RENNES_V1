# JCE Rennes — consignes de travail

- Lire README.md, docs/PROJECT_BACKLOG.md et docs/MISSING_CONTENT.md avant toute nouvelle mission.
- Préserver les originaux dans `ressources/`. `resources/` contient les copies de travail ; ces deux dossiers restent privés et hors Git par défaut. Ne pas exécuter de programme issu des ressources.
- Vérifier `git status` avant modification ; pas de reset destructif. Aucun push, déploiement, paiement, envoi réel ou projet distant sans validation explicite.
- TypeScript strict, React/Vite, backend Express indépendant ; pas de CMS, Next.js, HubSpot ou Cal.com.
- Les contenus officiels sont dans `src/content/`. Les démonstrations fictives sont uniquement dans `demo.ts` et visibles en développement. Ne jamais publier une liste candidate, un brouillon ou une archive sans validation.
- Aucune identité, biographie, date, statistique ou affiliation inventée. Les partenaires nécessitent `confirmed: true`.
- Ne pas modifier le logo ni ses proportions. Utiliser les polices locales et les médias optimisés ; droits à confirmer avant publication.
- Le header Priority+ repose sur des mesures indépendantes des éléments visibles ; ne pas le remplacer par un breakpoint unique.
- Tout service non configuré renvoie un état explicite. Ni faux succès ni collecte de newsletter fictive. Ne jamais exposer de clé serveur via VITE_.
- L’aperçu reste noindex. Ajouter une page exige sa route, ses métadonnées et son inclusion dans les contrôles de destinations et le prérendu.
- Après modification fonctionnelle : `npm run verify`. La recette responsive couvre les neuf largeurs de 320 à 1920 px. Performance : `npm run perf:lighthouse` contre un build sur le port 4173 ; documenter les mesures et leurs limites.
- Mettre à jour backlog, changelog, guide de contenu et rapport de test si nécessaire. Le code doit rester compréhensible pour un bureau associatif renouvelé.
