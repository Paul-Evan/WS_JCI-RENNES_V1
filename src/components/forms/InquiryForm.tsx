import { useRef, useState, useEffect, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, LoaderCircle } from 'lucide-react';
import { submitInquiry } from '../../services/inquiries';
export default function InquiryForm({
  kind = 'contact',
  defaultSubject = '',
}: {
  kind?: 'contact' | 'join';
  defaultSubject?: string;
}) {
  const started = useRef(0);
  useEffect(() => {
    started.current = Date.now();
  }, []);
  const [pending, setPending] = useState(false);
  const [feedback, setFeedback] = useState<{ error: boolean; text: string } | null>(null);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setFeedback(null);
    setPending(true);
    try {
      const message = await submitInquiry(kind, {
        name: String(data.get('name')),
        email: String(data.get('email')),
        subject: String(data.get('subject')),
        message: String(data.get('message')),
        privacy: data.get('privacy') === 'on',
        website: String(data.get('website') || ''),
        startedAt: started.current,
      });
      setFeedback({ error: false, text: message });
      form.reset();
      started.current = Date.now();
    } catch (error) {
      setFeedback({
        error: true,
        text:
          error instanceof Error
            ? error.message
            : 'Le service est indisponible. Votre demande n’a pas été envoyée.',
      });
    } finally {
      setPending(false);
    }
  }
  return (
    <form className="inquiry-form" onSubmit={submit}>
      <p className="form-availability">
        Premier draft : le service d’envoi n’est pas configuré. Aucune demande ne pourra être
        transmise.
      </p>
      <fieldset disabled={pending}>
        <legend className="sr-only">
          {kind === 'join' ? 'Manifester mon intérêt' : 'Votre message'}
        </legend>
        <div className="form-grid">
          <label>
            Prénom et nom <span aria-hidden="true">*</span>
            <input name="name" autoComplete="name" required minLength={2} maxLength={120} />
          </label>
          <label>
            Adresse email <span aria-hidden="true">*</span>
            <input name="email" type="email" autoComplete="email" required maxLength={254} />
          </label>
        </div>
        <label>
          Objet <span aria-hidden="true">*</span>
          <input
            name="subject"
            required
            minLength={2}
            maxLength={160}
            defaultValue={defaultSubject || (kind === 'join' ? 'Découvrir la JCE Rennes' : '')}
          />
        </label>
        <label>
          Votre message <span aria-hidden="true">*</span>
          <textarea
            name="message"
            rows={5}
            required
            minLength={10}
            maxLength={4000}
            placeholder="Parlez-nous de vos envies, de vos questions…"
          />
        </label>
        <div className="honeypot" aria-hidden="true">
          <label>
            Site internet
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <label className="checkbox-label">
          <input name="privacy" type="checkbox" required />
          <span>
            J’ai pris connaissance des{' '}
            <Link to="/politique-confidentialite">
              informations sur le traitement de ma demande
            </Link>
            . <span aria-hidden="true">*</span>
          </span>
        </label>
        <small>
          Les champs marqués d’un astérisque sont obligatoires. La saisie reste dans votre
          navigateur jusqu’à la tentative d’envoi. En mode non configuré, le serveur ne conserve pas
          le message.
        </small>
        <button className="button button--primary" type="submit" disabled={pending}>
          {pending ? (
            <>
              <LoaderCircle className="spin" size={18} />
              En cours…
            </>
          ) : (
            <>
              Envoyer ma demande
              <ArrowUpRight size={18} />
            </>
          )}
        </button>
      </fieldset>
      {feedback && (
        <div
          className={`feedback ${feedback.error ? 'feedback--error' : 'feedback--success'}`}
          role={feedback.error ? 'alert' : 'status'}
        >
          {feedback.text}
        </div>
      )}
    </form>
  );
}
