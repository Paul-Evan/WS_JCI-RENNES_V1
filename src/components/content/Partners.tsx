import { content } from '../../content/repository';
import { ButtonLink, SectionHeading } from '../ui';
export default function Partners() {
  const partners = content.data.partners.filter((x) => x.confirmed);
  return (
    <section id="partenaires" className="partners section">
      <div className="container">
        <SectionHeading eyebrow="LES CONVICTIONS SE PARTAGENT" title="Ils nous font confiance." />
        {partners.length ? (
          <div className="partner-logos">
            {partners.map((p) => (
              <img
                key={p.id}
                src={p.logo.src}
                alt={p.title}
                width={p.logo.width}
                height={p.logo.height}
                loading="lazy"
              />
            ))}
          </div>
        ) : (
          <div className="partners-empty">
            <p>
              Les partenariats se construisent
              <br />
              avant de s’afficher.
            </p>
            <div>
              <p>
                Les partenaires confirmés seront présentés ici.
                <br />
                Envie de prendre part à l’aventure ?
              </p>
              <ButtonLink to="/contact?objet=partenariat" variant="secondary">
                Parlons partenariat
              </ButtonLink>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
