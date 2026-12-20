import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { content, goals } from '../content/repository';
import { ActionCard } from '../components/content/Cards';
import Related from '../components/content/Related';
import { PageIntro, EmptyState, DemoNotice, ButtonLink } from '../components/ui';
import NotFound from './NotFound';
export default function Actions() {
  const { slug } = useParams();
  const [status, setStatus] = useState('all'),
    [theme, setTheme] = useState('all');
  const actions = content.data.actions;
  if (slug) {
    const action = content.find('actions', slug);
    if (!action) return <NotFound />;
    return (
      <>
        <PageIntro eyebrow={action.theme.toUpperCase()} title={action.title}>
          <p>{action.summary}</p>
        </PageIntro>
        <article className="section container reading-width">
          {action.demo && <DemoNotice />}
          <span className="status-chip">
            {action.progress === 'en-cours' ? 'Projet en cours' : 'Action réalisée'}
          </span>
          <h2>Le territoire comme point de départ.</h2>
          <p>{action.context}</p>
          <h3>Les objectifs</h3>
          <ul>
            {action.objectives.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
          <h3>Résultats et impacts</h3>
          <p>{action.results || 'Aucun résultat chiffré n’est publié sans données vérifiées.'}</p>
          {action.goalIds.length > 0 && (
            <>
              <h3>Un cadre de développement durable</h3>
              <p>
                {action.goalIds
                  .map((id) => `ODD ${id} · ${goals.find((g) => g.id === id)?.title}`)
                  .join(' / ')}
              </p>
            </>
          )}
          <Related eventIds={action.eventIds} articleIds={action.articleIds} />
          <ButtonLink to="/actions" variant="secondary">
            Toutes les actions
          </ButtonLink>
        </article>
      </>
    );
  }
  const results = actions.filter(
    (a) => (status === 'all' || a.progress === status) && (theme === 'all' || a.theme === theme),
  );
  return (
    <>
      <PageIntro eyebrow="LES IDÉES DEVIENNENT DES ACTIONS" title="Agir pour notre territoire.">
        <p>
          Comprendre les besoins. Rassembler les énergies. Expérimenter des solutions utiles, puis
          transmettre.
        </p>
      </PageIntro>
      <section className="section container">
        <div className="filter-bar">
          <label>
            Statut
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="all">Toutes les actions</option>
              <option value="en-cours">Projets en cours</option>
              <option value="realisee">Actions réalisées</option>
            </select>
          </label>
          <label>
            Thématique
            <select value={theme} onChange={(e) => setTheme(e.target.value)}>
              <option value="all">Toutes les thématiques</option>
              {[...new Set(actions.map((x) => x.theme))].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <span aria-live="polite">
            {results.length} action{results.length > 1 ? 's' : ''}
          </span>
        </div>
        {results.length ? (
          <div className="action-grid">
            {results.map((a, i) => (
              <ActionCard key={a.id} action={a} index={i} />
            ))}
          </div>
        ) : (
          <EmptyState title="Le prochain projet commence par une idée">
            Aucune action publiée ne correspond à ces critères. Les fiches officielles seront
            ajoutées après validation.
          </EmptyState>
        )}
        <div className="inline-cta">
          <h2>Une idée pour Rennes ?</h2>
          <ButtonLink to="/contact?objet=projet" variant="secondary">
            Échangeons ensemble
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
