import { Link, useParams } from 'react-router-dom';
import { UserRound, ArrowUpRight } from 'lucide-react';
import { site } from '../content/site';
import { content } from '../content/repository';
import Partners from '../components/content/Partners';
import { PageIntro, DemoNotice, EmptyState, ButtonLink } from '../components/ui';
import NotFound from './NotFound';
export default function Board() {
  const { slug } = useParams();
  const members = content.data.members.filter((x) => x.year === site.boardYear);
  if (slug) {
    const member = content.find('members', slug);
    if (!member) return <NotFound />;
    return (
      <>
        <PageIntro
          eyebrow={`LE BUREAU ${member.year}`}
          title={member.firstName ? `${member.firstName} ${member.lastName}` : member.title}
        >
          <p>{member.role}</p>
        </PageIntro>
        <section className="section container detail-grid">
          <div className="portrait-placeholder">
            <UserRound size={100} strokeWidth={0.7} />
            <span>Portrait à valider</span>
          </div>
          <div>
            {member.demo && <DemoNotice />}
            <h2>Un parcours, un engagement.</h2>
            <p>{member.biography}</p>
            <h3>Son périmètre de responsabilité</h3>
            <ul>
              {member.responsibilities.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            {member.professionalEmail && (
              <a href={`mailto:${member.professionalEmail}`}>Contacter ce membre</a>
            )}
            {member.linkedIn && (
              <a href={member.linkedIn} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            )}
            <ButtonLink to="/bureau" variant="secondary">
              Tout le bureau
            </ButtonLink>
          </div>
        </section>
      </>
    );
  }
  return (
    <>
      <PageIntro
        eyebrow="DES RESPONSABILITÉS QUI SE PARTAGENT"
        title={`Le bureau ${site.boardYear}.`}
      >
        <p>
          Une équipe pour faire vivre le collectif, accompagner les projets et préparer la suite.
        </p>
      </PageIntro>
      <section className="section container">
        <div className="editorial-split">
          <h2>
            Un mandat.
            <br />
            Une énergie commune.
          </h2>
          <div>
            <p className="lead">
              À la JCE, la prise de responsabilité fait partie de l’apprentissage.
            </p>
            <p>
              Le bureau accompagne la vie associative et l’engagement des membres. Le mandat annuel
              est paramétrable pour transmettre le projet aux équipes suivantes.
            </p>
            <p className="validation-note">
              La présentation fournie est une liste candidate. La composition officielle, les
              fonctions et les portraits seront publiés après validation.
            </p>
          </div>
        </div>
        <div className="board-grid">
          {members.length ? (
            members.map((member) => (
              <article className="member-card" key={member.id}>
                <Link to={`/bureau/${member.slug}`}>
                  <div className="portrait-placeholder">
                    <UserRound size={70} strokeWidth={0.8} />
                    <span>Identité à confirmer</span>
                    <ArrowUpRight size={22} />
                  </div>
                  {member.demo && <DemoNotice />}
                  <h3>{member.title}</h3>
                  <p>{member.role}</p>
                </Link>
              </article>
            ))
          ) : (
            <EmptyState title="L’équipe sera bientôt présentée">
              Les identités et fonctions attendent leur validation éditoriale.
            </EmptyState>
          )}
        </div>
        <div className="archive-note">
          <h3>La transmission fait partie du mouvement.</h3>
          <p>
            Les mandats précédents pourront être archivés année par année, en conservant des fiches
            et des liens stables.
          </p>
        </div>
      </section>
      <Partners />
    </>
  );
}
