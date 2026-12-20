import { Link, useLocation } from 'react-router-dom';
import { PageIntro } from '../components/ui';
import { routeMeta } from '../config/routes';
export default function Legal() {
  const { pathname } = useLocation();
  const sitemap = pathname === '/plan-du-site',
    privacy = pathname === '/politique-confidentialite';
  return (
    <>
      <PageIntro
        eyebrow="INFORMATIONS ET TRANSPARENCE"
        title={
          sitemap
            ? 'Plan du site.'
            : privacy
              ? 'Vos données, en toute clarté.'
              : 'Mentions légales.'
        }
      />
      <section className="section container reading-width">
        {sitemap ? (
          <nav className="sitemap-list" aria-label="Toutes les pages">
            {Object.entries(routeMeta).map(([path, m]) => (
              <Link key={path} to={path}>
                {m.title}
              </Link>
            ))}
          </nav>
        ) : privacy ? (
          <>
            <p className="validation-note">
              Document provisoire à faire valider avant toute publication ou activation d’une
              collecte réelle.
            </p>
            <h2>Un premier draft local</h2>
            <p>
              Cette version ne charge aucun outil d’analyse d’audience. PostHog, la newsletter,
              Supabase et l’agent OpenAI sont désactivés. Aucun traceur marketing ni stockage de
              formulaire dans le navigateur n’est utilisé.
            </p>
            <h2>Formulaires de contact</h2>
            <p>
              Le nom, l’email, l’objet et le message restent dans la mémoire de la page avant la
              tentative d’envoi. Les données sont ensuite transmises au backend local pour
              validation. Sans configuration d’envoi, aucune demande n’est conservée et aucun email
              n’est envoyé. Les champs sont préservés à l’écran en cas d’erreur.
            </p>
            <h2>Services externes</h2>
            <p>
              Le formulaire HelloAsso se charge uniquement après activation explicite. Les données
              saisies dans ce formulaire sont traitées par HelloAsso selon ses propres conditions ;
              elles ne sont pas accessibles à ce site. Les polices et les images sont hébergées
              localement.
            </p>
            <h2>Informations à confirmer</h2>
            <p>
              Le responsable du traitement, le contact pour l’exercice des droits, la base légale,
              les durées de conservation, les sous-traitants et les conditions de transfert seront
              précisés avant l’ouverture des formulaires. La limitation de débit garde
              temporairement des compteurs techniques en mémoire du serveur.
            </p>
            <Link className="text-link" to="/contact">
              Accéder à la page contact
            </Link>
          </>
        ) : (
          <>
            <p className="validation-note">
              Informations provisoires. Cette page ne constitue pas une version juridique validée
              pour la publication.
            </p>
            <h2>Éditeur</h2>
            <p>
              Jeune Chambre Économique de Rennes et sa métropole. Dénomination juridique exacte,
              adresse du siège, numéro RNA/SIREN et coordonnées de contact à confirmer.
            </p>
            <h2>Direction de publication et hébergement</h2>
            <p>
              Responsable de publication et prestataire d’hébergement à renseigner après validation.
              Version V0.1 exécutée localement, sans déploiement public.
            </p>
            <h2>Propriété intellectuelle et images</h2>
            <p>
              Les logos officiels et les visuels sont issus des ressources fournies pour ce projet.
              Les photographies et l’emblème provisoire sont utilisés dans l’aperçu local ; leurs
              droits de diffusion doivent être confirmés avant publication. Plus Jakarta Sans est
              distribuée sous licence SIL Open Font License.
            </p>
            <h2>Contenus du premier draft</h2>
            <p>
              Les démonstrations sont explicitement signalées en développement et exclues de la
              version de production. Les données de la liste candidate du bureau et les documents
              internes ne sont pas publiés.
            </p>
            <Link className="text-link" to="/politique-confidentialite">
              Consulter les informations de confidentialité
            </Link>
          </>
        )}
      </section>
    </>
  );
}
