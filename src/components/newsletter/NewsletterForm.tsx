import { ArrowRight } from 'lucide-react';
export default function NewsletterForm() {
  return (
    <div className="newsletter">
      <h2>Restons en contact.</h2>
      <p>Une fois par mois, un peu de notre énergie dans votre boîte mail.</p>
      <form aria-label="Newsletter mensuelle" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="newsletter-email" className="sr-only">
          Votre adresse email
        </label>
        <div className="newsletter-field">
          <input id="newsletter-email" type="email" placeholder="Votre adresse email" disabled />
          <button aria-label="S’inscrire à la newsletter" disabled>
            <ArrowRight size={22} />
          </button>
        </div>
        <small>Inscriptions bientôt disponibles. Aucune adresse collectée.</small>
      </form>
    </div>
  );
}
