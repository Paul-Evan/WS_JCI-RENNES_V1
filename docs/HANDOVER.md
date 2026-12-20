# Transmission au prochain bureau

1. Remettre le dépôt, le lockfile, la version de Node et la documentation ; transmettre séparément les originaux privés et le manifeste. Ils ne sont pas inclus automatiquement dans Git.
2. Faire démarrer `npm ci --include=dev` puis `npm run dev`. Visiter l’accueil, ouvrir le burger sur mobile, consulter une fiche liée et tester l’état non configuré du formulaire avec des données fictives.
3. Montrer les fichiers sous `src/content/`, les statuts éditoriaux et le guide de modification. Une liste candidate n’est pas une composition de bureau validée.
4. Mettre à jour `mandate.year`, les fonctions, portraits et contacts autorisés. Conserver des slugs stables et les anciennes fiches publiées si elles doivent rester accessibles. Prévoir une page d’archive publique séparée lors de son besoin réel.
5. Vérifier les droits des médias, les partenaires confirmés, les URL de campagnes et les événements. Faire valider chaque information par la personne responsable.
6. Remettre les accès techniques via un gestionnaire de mots de passe, avec des comptes associatifs. Ne jamais envoyer de clé dans un article, un email de test, une capture ou un fichier public.
7. Exécuter `npm run verify`, lire TEST_REPORT et traiter MISSING_CONTENT et PROJECT_BACKLOG. Une compilation verte ne valide ni le droit à l’image ni l’exactitude éditoriale.
8. Pour toute mise en ligne ou activation d’email : suivre DEPLOYMENT et recueillir l’autorisation explicite. Nommer un responsable éditorial, un référent technique et une procédure de sauvegarde.

Documentation de référence : README pour le démarrage ; CONTENT_GUIDE pour les données ; INTEGRATIONS pour les services ; RESOURCE_MANIFEST pour la provenance ; CHANGELOG pour les évolutions.
