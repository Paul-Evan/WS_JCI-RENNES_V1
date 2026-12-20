# Intégrations et variables d’environnement

| Service              | État V0.1                                        | Point de raccordement                         |
| -------------------- | ------------------------------------------------ | --------------------------------------------- |
| Resend               | Adaptateur prêt, désactivé                       | backend/src/services/email.ts                 |
| HelloAsso            | Widget sur activation, sans campagne             | components/events/HelloAssoWidget.tsx         |
| Supabase/PostgreSQL  | Contrat de repository préparé, aucune base créée | content/repository.ts et supabase/            |
| Newsletter mensuelle | Champ désactivé, aucune adresse collectée        | NewsletterForm et NewsletterAdapter           |
| PostHog              | Aucun SDK ni requête chargé                      | À définir après validation de confidentialité |
| OpenAI               | Interface de brouillon uniquement                | backend/src/services/future.ts                |
| Stripe               | Non installé et non activé                       | Hors périmètre des inscriptions HelloAsso     |

## API

- `GET /api/health` : disponibilité technique et booléens de configuration non sensibles.
- `POST /api/contact`, `POST /api/join` : corps `{ name, email, subject, message, privacy, website, startedAt }`.
- Succès **uniquement** après confirmation du fournisseur : 200 / SENT.
- Service non configuré : 503 / SERVICE_NOT_CONFIGURED.
- Donnée invalide : 400 ; origine interdite : 403 ; trop de tentatives : 429 ; JSON trop volumineux : 413 ; problème fournisseur : 502.
- `website` est un honeypot vide. Délai de saisie minimal 1,5 s et âge maximal 24 h. Ces mesures complètent les limites de débit, elles ne remplacent pas une protection complète contre les abus.

## Resend

Configurer `.env` uniquement après validation des envois réels : `RESEND_API_KEY`, `CONTACT_FROM` depuis un domaine vérifié, `CONTACT_TO` validé et `EMAIL_ENABLED=true`. Le contenu est envoyé en texte brut ; l’adresse saisie devient replyTo, pas l’expéditeur. La clé reste côté serveur. Les paramètres restent désactivés dans les exemples et les tests. Les formulaires affichent actuellement le message du premier draft : adapter leur texte de disponibilité lors de l’activation réelle.

Ne pas utiliser les données personnelles des documents internes pour tester le service. Les tests emploient uniquement des adresses fictives `.test` et n’appellent pas Resend.

## HelloAsso

Référence : [aide officielle](https://centredaide.helloasso.com/association?question=comment-integrer-les-formulaires-de-mes-collectes-sur-mon-site-internet). L’organisation doit fournir les URL officielles de la campagne et de l’iframe. Validation stricte d’hôte, protocole, famille de chemin, absence d’identifiants et format widget. Aucune injection HTML, aucun accès aux données de l’iframe. Chargement volontaire, titre accessible, responsive, lien externe permanent et message d’erreur disponible. Une iframe bloquée par le navigateur ne déclenche pas toujours onError : le lien de secours reste donc visible. Aucun dimensionnement dynamique non documenté ni écoute de messages arbitraires.

Les campagnes réelles, les paiements, le redimensionnement côté fournisseur et le parcours final devront faire l’objet d’une recette autorisée avant mise en ligne. L’API avancée HelloAsso est hors V1.

## Configuration

`PORT`, `HOST`, `ALLOWED_ORIGINS` contrôlent le serveur ; les valeurs locales par défaut suffisent. Ne pas élargir CORS à `*`. Derrière un reverse proxy, configurer `trust proxy` pour le nombre exact de sauts fiables avant de déployer, sinon la limitation de débit sera imprécise.

`SITE_URL` est une variable du build pour canonical/sitemap. Aucune clé secrète ne doit être préfixée par `VITE_`. Les variables Supabase, OpenAI et HelloAsso API dans `.env.example` sont seulement des réservations documentaires ; aucun client distant ne les utilise actuellement.
