import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, Globe2, HeartHandshake, MoveUpRight } from 'lucide-react';
import { association } from '../content/site';
import { content } from '../content/repository';
import { ButtonLink, Eyebrow, SectionHeading, EmptyState } from '../components/ui';
import CollectivePhoto from '../components/media/CollectivePhoto';
import Partners from '../components/content/Partners';
import { ActionCard, ArticleCard, EventCard } from '../components/content/Cards';
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-photo">
          <CollectivePhoto hero />
        </div>
        <div className="container hero-content">
          <Eyebrow>JEUNE CHAMBRE ÉCONOMIQUE · RENNES</Eyebrow>
          <h1>
            Incubateur
            <br />
            de leaders
            <br />
            <span>citoyens.</span>
          </h1>
          <p>
            Une génération qui s’engage.
            <br />
            Des idées qui deviennent des actions.
            <br />
            Et Rennes qui avance, ensemble.
          </p>
          <div className="hero-buttons">
            <ButtonLink to="/#association" variant="light">
              Nous découvrir
            </ButtonLink>
            <ButtonLink to="/nous-rejoindre" variant="text">
              Nous rejoindre
            </ButtonLink>
          </div>
          <div className="hero-bottom">
            <span>L’envie d’agir. La force du collectif.</span>
            <Link
              to="/#association"
              className="hero-scroll"
              aria-label="Découvrir notre association"
            >
              <ArrowDown size={20} />
            </Link>
          </div>
        </div>
        <div className="hero-location">
          <span /> RENNES, BRETAGNE
        </div>
      </section>
      <section id="association" className="association section">
        <div className="container">
          <div className="association-grid">
            <div>
              <Eyebrow>NOTRE ASSOCIATION</Eyebrow>
              <h2>
                Et si l’avenir
                <br />
                se construisait
                <br /> <span className="accent">avec vous ?</span>
              </h2>
            </div>
            <div className="association-copy">
              <p className="lead">{association.intro}</p>
              <p>{association.description}</p>
              <div className="association-network">
                <Globe2 size={26} aria-hidden="true" />
                <p>
                  Un ancrage rennais.
                  <br />
                  <strong>Un mouvement national et international.</strong>
                </p>
              </div>
              <details>
                <summary>
                  Notre histoire, notre réseau et les ODD{' '}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </summary>
                <div className="details-copy">
                  <h3>Notre histoire</h3>
                  <p>{association.history}</p>
                  <h3>Un réseau qui nous relie</h3>
                  <p>{association.network}</p>
                  <h3>Un cadre pour agir durablement</h3>
                  <p>{association.goals}</p>
                </div>
              </details>
            </div>
          </div>
          <div className="values-row">
            {association.values.map((v, i) => (
              <div key={v.title}>
                <span className="value-index">0{i + 1}</span>
                <div>
                  <h3>
                    {v.title}
                    <span>.</span>
                  </h3>
                  <p>{v.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="congress-feature">
        <div className="container congress-feature-grid">
          <div>
            <Eyebrow>CAP SUR 2028</Eyebrow>
            <h2>
              Rennes accueille
              <br />
              l’énergie citoyenne.
            </h2>
            <p>
              Un territoire de rencontres. Une ambition collective.
              <br />
              Le Congrès national JCEF de Rennes 2028 se prépare.
            </p>
            <ButtonLink to="/rennes-2028">Découvrir Rennes 2028</ButtonLink>
            <span className="congress-note">
              Un projet phare, une aventure à construire ensemble.
            </span>
          </div>
          <div className="congress-visual">
            <span className="congress-orbit" aria-hidden="true" />
            <span className="congress-number" aria-hidden="true">
              2028
            </span>
            <img
              src="/images/rennes-2028/embleme-provisoire-320.webp"
              srcSet="/images/rennes-2028/embleme-provisoire-320.webp 320w, /images/rennes-2028/embleme-provisoire-600.webp 600w"
              sizes="(max-width: 600px) 215px, 280px"
              alt="Emblème de travail du Congrès Rennes 2028, illustrant le patrimoine rennais et breton"
              width="600"
              height="598"
              loading="lazy"
            />
            <small>Identité de travail · issue de la maquette fournie</small>
          </div>
        </div>
      </section>
      <section className="section actions-home">
        <div className="container">
          <SectionHeading
            eyebrow="L’ENGAGEMENT PREND VIE"
            title="Agir pour notre territoire."
            to="/actions"
            label="Découvrir nos actions"
          />
          {content.data.actions.length ? (
            <div className="action-grid">
              {content.data.actions.slice(0, 2).map((a, i) => (
                <ActionCard action={a} index={i} key={a.id} />
              ))}
            </div>
          ) : (
            <EmptyState title="Des projets à raconter">
              Les actions seront présentées après validation de leurs contenus par l’association.
            </EmptyState>
          )}
        </div>
      </section>
      <section className="section news-home">
        <div className="container">
          <SectionHeading
            eyebrow="LE COLLECTIF EN MOUVEMENT"
            title="La vie d’ici. L’envie d’agir."
            to="/actualites"
            label="Toutes nos actualités"
          />
          <div className="home-news-grid">
            <div>
              <h3 className="column-title">
                À notre rencontre <ArrowUpRight size={19} aria-hidden="true" />
              </h3>
              {content.data.events.length ? (
                content.data.events
                  .slice(0, 1)
                  .map((event) => <EventCard event={event} key={event.id} />)
              ) : (
                <EmptyState title="Le prochain rendez-vous se prépare">
                  Retrouvez bientôt les événements confirmés de l’association.
                </EmptyState>
              )}
              <Link className="text-link" to="/evenements">
                Voir l’agenda
                <MoveUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <div>
              <h3 className="column-title">
                Dans le journal <HeartHandshake size={20} aria-hidden="true" />
              </h3>
              {content.data.articles.length ? (
                content.data.articles
                  .slice(0, 1)
                  .map((article) => <ArticleCard article={article} key={article.id} />)
              ) : (
                <EmptyState title="Le journal s’écrit bientôt">
                  Les publications validées seront regroupées ici.
                </EmptyState>
              )}
            </div>
          </div>
        </div>
      </section>
      <Partners />
    </>
  );
}
