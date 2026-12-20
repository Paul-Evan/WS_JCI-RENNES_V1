import { NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, MapPin, Users, CalendarDays, Handshake } from 'lucide-react';
import { congressNavigation } from '../content/navigation';
import { content } from '../content/repository';
import { congressTheme } from '../config/theme';
import { ButtonLink, Eyebrow, EmptyState } from '../components/ui';
const sectionIcons = {
  team: Users,
  schedule: CalendarDays,
  practical: MapPin,
  partners: Handshake,
  overview: Users,
};
export default function Congress() {
  const { pathname } = useLocation();
  const section = content.data.congress.find((x) => pathname === `/rennes-2028/${x.slug}`);
  const SectionIcon = section ? sectionIcons[section.section] : Users;
  return (
    <div
      className="congress-site"
      style={
        {
          '--congress-primary': congressTheme.primary,
          '--congress-accent': congressTheme.accent,
        } as React.CSSProperties
      }
    >
      <section className="congress-hero">
        <div className="container">
          <Eyebrow>
            {congressTheme.eyebrow} · {congressTheme.name.toUpperCase()}
          </Eyebrow>
          <h1>
            {section ? (
              section.title
            ) : (
              <>
                Une ville de caractère.
                <br />
                Une énergie à partager.
              </>
            )}
          </h1>
          <p>
            {section
              ? 'Rennes 2028 se prépare. Suivez la construction de ce projet collectif.'
              : 'En 2028, Rennes porte le projet d’accueillir le Congrès national de la Jeune Chambre Économique Française.'}
          </p>
          {!section && (
            <ButtonLink to="/rennes-2028/programme" variant="light">
              Explorer le projet
            </ButtonLink>
          )}
          <span className="congress-hero-year" aria-hidden="true">
            2028
          </span>
        </div>
      </section>
      <nav className="congress-subnav container" aria-label="Navigation du congrès">
        {congressNavigation.map((n) => (
          <NavLink to={n.to} end={n.to === '/rennes-2028'} key={n.to}>
            {n.label}
          </NavLink>
        ))}
      </nav>
      {section ? (
        <section className="section container congress-detail">
          <SectionIcon size={52} strokeWidth={1} aria-hidden="true" />
          <h2>{section.title}</h2>
          {section.body.map((paragraph) => (
            <p className="lead" key={paragraph}>
              {paragraph}
            </p>
          ))}
          <EmptyState title="Informations en préparation">
            Le contenu sera mis à jour après validation par le Conseil d’Organisation du Congrès.
          </EmptyState>
          <ButtonLink
            to={
              pathname.endsWith('partenaires')
                ? '/contact?objet=partenariat-rennes-2028'
                : '/contact?objet=rennes-2028'
            }
          >
            {pathname.endsWith('partenaires') ? 'Devenir partenaire' : 'Contacter l’association'}
          </ButtonLink>
        </section>
      ) : (
        <>
          <section className="section container congress-about">
            <div>
              <Eyebrow>POURQUOI RENNES ?</Eyebrow>
              <h2>
                Entre tradition
                <br />
                et innovation.
              </h2>
              <p className="lead">Un congrès, c’est d’abord une rencontre.</p>
              <p>
                Un temps pour faire circuler les idées, se former, partager les engagements des
                Jeunes Chambres Économiques et découvrir un territoire.
              </p>
              <p>
                À Rennes, le projet se construit autour de l’énergie du collectif et d’un dialogue
                avec les acteurs locaux. Le programme et les modalités d’accueil restent à
                confirmer.
              </p>
            </div>
            <div className="congress-seal">
              <img
                src="/images/rennes-2028/embleme-provisoire-320.webp"
                srcSet="/images/rennes-2028/embleme-provisoire-320.webp 320w, /images/rennes-2028/embleme-provisoire-600.webp 600w"
                sizes="(max-width: 600px) 230px, 300px"
                alt="Emblème de travail Rennes 2028, patrimoine rennais et breton"
                width="600"
                height="598"
                loading="lazy"
              />
              <small>Identité visuelle provisoire · maquette fournie</small>
            </div>
          </section>
          <section className="congress-paths container">
            {congressNavigation.slice(1).map((n, i) => (
              <NavLink key={n.to} to={n.to}>
                <span>0{i + 1}</span>
                <h2>{n.label}</h2>
                <ArrowUpRight aria-hidden="true" />
              </NavLink>
            ))}
          </section>
          <section className="section container">
            <div className="inline-cta">
              <h2>
                Faisons de 2028
                <br />
                une aventure partagée.
              </h2>
              <ButtonLink to="/rennes-2028/partenaires">Devenir partenaire</ButtonLink>
            </div>
          </section>
        </>
      )}
      <p className="congress-disclaimer container">
        Projet présenté dans le premier draft local. Identité graphique évolutive ; dates, lieux,
        tarifs et programme à confirmer.
      </p>
    </div>
  );
}
