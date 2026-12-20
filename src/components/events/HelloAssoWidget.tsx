import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { validateHelloAssoUrl } from '../../utils/helloasso';
export default function HelloAssoWidget({
  campaignUrl,
  widgetUrl,
  open = false,
}: {
  campaignUrl?: string;
  widgetUrl?: string;
  open?: boolean;
}) {
  const [load, setLoad] = useState(false),
    [failed, setFailed] = useState(false);
  const campaign = validateHelloAssoUrl(campaignUrl),
    widget = validateHelloAssoUrl(widgetUrl, true);
  if (!open || !campaign || !widget)
    return (
      <div className="registration-empty">
        <h3>Les rencontres commencent ici.</h3>
        <p>
          Les inscriptions ne sont pas encore ouvertes. Le formulaire officiel HelloAsso apparaîtra
          après confirmation de l’événement.
        </p>
      </div>
    );
  return (
    <div className="helloasso">
      <h3>Inscription avec HelloAsso</h3>
      <p>
        Le formulaire est hébergé par HelloAsso. Son chargement transmet des informations techniques
        à ce service externe.
      </p>
      {!load ? (
        <button className="button button--primary" onClick={() => setLoad(true)}>
          Charger le formulaire HelloAsso
        </button>
      ) : failed ? (
        <p role="alert">
          Le formulaire n’a pas pu s’afficher. Utilisez le lien vers la campagne officielle.
        </p>
      ) : (
        <iframe
          src={widget}
          title="Formulaire officiel d’inscription HelloAsso"
          loading="lazy"
          onError={() => setFailed(true)}
          referrerPolicy="strict-origin-when-cross-origin"
          allow="payment"
        />
      )}
      <a href={campaign} target="_blank" rel="noreferrer" className="text-link">
        Ouvrir la campagne officielle
        <ExternalLink size={16} aria-hidden="true" />
      </a>
      <small>
        Si le formulaire reste vide, utilisez le lien officiel. Aucune donnée saisie dans HelloAsso
        n’est lue ou stockée par ce site.
      </small>
    </div>
  );
}
