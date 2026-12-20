import { useSearchParams } from 'react-router-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { site } from '../content/site';
import { PageIntro, ButtonLink } from '../components/ui';
import InquiryForm from '../components/forms/InquiryForm';
const subjects: Record<string, string> = {
  partenariat: 'Échanger autour d’un partenariat',
  projet: 'Proposer une idée pour le territoire',
  'rennes-2028': 'En savoir plus sur Rennes 2028',
  'partenariat-rennes-2028': 'Devenir partenaire de Rennes 2028',
};
export default function Contact() {
  const [params] = useSearchParams();
  const subject = subjects[params.get('objet') || ''] || '';
  return (
    <>
      <PageIntro eyebrow="CHAQUE RENCONTRE OUVRE UNE POSSIBILITÉ" title="Et si l’on échangeait ?">
        <p>
          Une question, un projet ou simplement l’envie de nous découvrir ? Le premier pas commence
          ici.
        </p>
      </PageIntro>
      <section className="section container contact-grid">
        <aside>
          <h2>
            Parlons de
            <br />
            ce qui vous anime.
          </h2>
          <p>
            Nous serons heureux d’échanger avec vous autour de l’association, de nos actions ou du
            projet Rennes 2028.
          </p>
          <p className="location-line">
            <MapPin size={20} aria-hidden="true" /> Rennes et sa métropole
          </p>
          {site.email ? (
            <a className="text-link" href={`mailto:${site.email}`}>
              {site.email}
              <ArrowUpRight size={17} />
            </a>
          ) : (
            <p className="muted">Coordonnées directes et réseaux sociaux en cours de validation.</p>
          )}
          <div className="contact-join">
            <h3>Envie de passer à l’action ?</h3>
            <p>Découvrez le parcours pour rejoindre le collectif.</p>
            <ButtonLink to="/nous-rejoindre" variant="secondary">
              Nous rejoindre
            </ButtonLink>
          </div>
        </aside>
        <div>
          <h2 className="form-title">Votre message.</h2>
          <InquiryForm defaultSubject={subject} />
        </div>
      </section>
    </>
  );
}
