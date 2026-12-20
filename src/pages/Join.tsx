import { Users, Compass, Sparkles, ArrowRight } from 'lucide-react';
import { faq } from '../content/site';
import { PageIntro, ButtonLink, Eyebrow } from '../components/ui';
import InquiryForm from '../components/forms/InquiryForm';
export default function Join() {
  return (
    <>
      <PageIntro
        eyebrow="UNE PLACE POUR VOTRE ENVIE D’AGIR"
        title="Et si vous faisiez le premier pas ?"
      >
        <p>
          Rencontrer des personnes engagées, développer ses compétences et être utile à son
          territoire. Tout commence par la curiosité.
        </p>
        <ButtonLink to="/nous-rejoindre#interet">Manifester mon intérêt</ButtonLink>
      </PageIntro>
      <section className="section container">
        <div className="editorial-split">
          <div>
            <Eyebrow>POURQUOI NOUS REJOINDRE ?</Eyebrow>
            <h2>
              Grandir ensemble.
              <br />
              Agir pour de vrai.
            </h2>
          </div>
          <div>
            <p className="lead">Le leadership s’apprend aussi en faisant.</p>
            <p>
              La JCE propose aux jeunes de 18 à 40 ans un cadre pour prendre des responsabilités,
              partager des compétences et mener des projets d’intérêt général.
            </p>
          </div>
        </div>
        <div className="join-steps">
          {[
            {
              icon: Compass,
              title: 'Découvrir en observateur',
              text: 'Rencontrer le collectif, découvrir la vie associative et prendre le temps de voir si cette aventure vous ressemble.',
            },
            {
              icon: Users,
              title: 'S’engager comme membre',
              text: 'Après le parcours associatif validé, participer aux commissions, porter des idées et prendre des responsabilités.',
            },
            {
              icon: Sparkles,
              title: 'Se former et transmettre',
              text: 'Développer sa prise de parole, sa capacité à coopérer et son leadership, puis partager ses apprentissages.',
            },
          ].map((s, i) => (
            <article key={s.title}>
              <s.icon size={32} strokeWidth={1.4} aria-hidden="true" />
              <span>0{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
        <div className="agenda-strip">
          <h2>Le meilleur point de départ ? Une rencontre.</h2>
          <ButtonLink to="/evenements" variant="secondary">
            Les soirées et rendez-vous
          </ButtonLink>
        </div>
      </section>
      <section className="faq-section section">
        <div className="container faq-grid">
          <div>
            <Eyebrow>VOUS VOUS DEMANDEZ PEUT-ÊTRE…</Eyebrow>
            <h2>
              Quelques réponses
              <br />
              pour se lancer.
            </h2>
          </div>
          <div>
            {faq.map((q) => (
              <details key={q.id}>
                <summary>
                  {q.question}
                  <ArrowRight size={18} aria-hidden="true" />
                </summary>
                <p>{q.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section id="interet" className="section container contact-grid">
        <div>
          <Eyebrow>FAISONS CONNAISSANCE</Eyebrow>
          <h2>
            Votre envie d’agir
            <br />
            commence ici.
          </h2>
          <p>
            Ce formulaire permet de manifester votre intérêt. Il ne constitue pas une admission
            automatique : l’adhésion suit le processus de l’association.
          </p>
        </div>
        <InquiryForm kind="join" />
      </section>
    </>
  );
}
