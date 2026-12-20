import { ButtonLink, Eyebrow } from '../components/ui';
export default function NotFound() {
  return (
    <section className="not-found section">
      <div className="container">
        <Eyebrow>ON A PEUT-ÊTRE PRIS UN AUTRE CHEMIN</Eyebrow>
        <span className="error-number" aria-hidden="true">
          404
        </span>
        <h1>Cette page reste à inventer.</h1>
        <p>La page demandée n’existe pas, ou son contenu n’a pas encore été publié.</p>
        <ButtonLink to="/">Retour à l’accueil</ButtonLink>
      </div>
    </section>
  );
}
