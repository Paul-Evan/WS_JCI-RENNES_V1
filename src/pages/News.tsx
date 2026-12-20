import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Search, Copy, Check } from 'lucide-react';
import { content } from '../content/repository';
import { ArticleCard, EventCard } from '../components/content/Cards';
import {
  PageIntro,
  SectionHeading,
  EmptyState,
  DemoNotice,
  DateLabel,
  ButtonLink,
} from '../components/ui';
import Related from '../components/content/Related';
import NotFound from './NotFound';
export default function News() {
  const { slug } = useParams();
  const [query, setQuery] = useState(''),
    [category, setCategory] = useState('all'),
    [year, setYear] = useState('all'),
    [copied, setCopied] = useState(false),
    [shareError, setShareError] = useState(false);
  const articles = content.data.articles;
  if (slug) {
    const a = content.find('articles', slug);
    if (!a) return <NotFound />;
    return (
      <>
        <PageIntro eyebrow={a.category.toUpperCase()} title={a.title}>
          <p>{a.summary}</p>
        </PageIntro>
        <article
          className="section container reading-width"
          itemScope={!a.demo}
          itemType={!a.demo ? 'https://schema.org/Article' : undefined}
        >
          <meta itemProp="headline" content={a.title} />
          <meta itemProp="description" content={a.summary} />
          {a.demo && <DemoNotice />}
          <DateLabel date={a.publishedAt} />
          {a.body.map((p) => (
            <p className="article-paragraph" key={p}>
              {p}
            </p>
          ))}
          <button
            className="button button--secondary"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(window.location.href);
                setCopied(true);
                setShareError(false);
              } catch {
                setShareError(true);
              }
            }}
          >
            {copied ? <Check size={18} /> : <Copy size={18} />}{' '}
            {copied ? 'Lien copié' : 'Copier le lien de l’article'}
          </button>
          {shareError && (
            <p role="alert">
              La copie est indisponible. Vous pouvez copier l’adresse dans votre navigateur.
            </p>
          )}
          <Related
            actionIds={a.actionIds}
            eventIds={a.eventIds}
            articleIds={articles
              .filter((x) => x.id !== a.id && x.category === a.category)
              .map((x) => x.id)}
          />
          <ButtonLink to="/actualites" variant="text">
            Toutes les actualités
          </ButtonLink>
        </article>
      </>
    );
  }
  const normalized = query.toLocaleLowerCase('fr');
  const results = articles
    .filter(
      (a) =>
        (category === 'all' || a.category === category) &&
        (year === 'all' || a.publishedAt?.startsWith(year)) &&
        `${a.title} ${a.summary}`.toLocaleLowerCase('fr').includes(normalized),
    )
    .sort((a, b) => (b.publishedAt || '').localeCompare(a.publishedAt || ''));
  const categories = [
    'Nos actions',
    'Événements',
    'Vie associative',
    'Formations',
    'Rennes 2028',
    'Communiqués',
    'Retours en images',
  ];
  return (
    <>
      <PageIntro eyebrow="LE JOURNAL DU COLLECTIF" title="Le mouvement au quotidien.">
        <p>
          Se rencontrer, apprendre, agir. Retrouvez les rendez-vous et les histoires qui font vivre
          notre association.
        </p>
      </PageIntro>
      <div className="container">
        <section className="section">
          <SectionHeading
            eyebrow="ON SE RETROUVE ?"
            title="Prochains événements."
            to="/evenements"
            label="Tout l’agenda"
          />
          {content.data.events.length ? (
            content.data.events.map((e) => <EventCard event={e} key={e.id} />)
          ) : (
            <EmptyState title="Les prochains rendez-vous arrivent">
              Les dates seront affichées lorsqu’elles seront confirmées.
            </EmptyState>
          )}
        </section>
        <section className="agenda-strip">
          <h2>Votre prochain rendez-vous citoyen.</h2>
          <ButtonLink to="/evenements" variant="secondary">
            Ouvrir l’agenda
          </ButtonLink>
        </section>
        {articles.some((a) => a.featured) && (
          <section className="section">
            <SectionHeading eyebrow="À LA UNE" title="L’histoire du moment." />
            {articles
              .filter((a) => a.featured)
              .slice(0, 1)
              .map((a) => (
                <ArticleCard article={a} key={a.id} />
              ))}
          </section>
        )}
        <section className="section">
          <SectionHeading eyebrow="À LIRE ET À PARTAGER" title="Dernières actualités." />
          <div className="filter-bar">
            <label className="search-field">
              <span>Rechercher</span>
              <span className="search-input">
                <Search size={18} aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  placeholder="Un sujet, une envie…"
                  onChange={(e) => setQuery(e.target.value)}
                />
              </span>
            </label>
            <label>
              Catégorie
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="all">Toutes les catégories</option>
                {categories.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
            <label>
              Année
              <select value={year} onChange={(e) => setYear(e.target.value)}>
                <option value="all">Toutes les années</option>
                {[
                  ...new Set(
                    articles.flatMap((a) => (a.publishedAt ? [a.publishedAt.slice(0, 4)] : [])),
                  ),
                ].map((y) => (
                  <option key={y}>{y}</option>
                ))}
              </select>
            </label>
          </div>
          <p className="result-count" aria-live="polite">
            {results.length} publication{results.length > 1 ? 's' : ''}
          </p>
          {results.length ? (
            <div className="article-grid">
              {results.map((a) => (
                <ArticleCard article={a} key={a.id} />
              ))}
            </div>
          ) : (
            <EmptyState title="Aucune publication pour cette recherche">
              Essayez un autre mot-clé ou une autre catégorie.
            </EmptyState>
          )}
        </section>
        <section className="editorial-bottom">
          <div>
            <h2>Retours en images.</h2>
            <p>
              Les reportages photo et vidéo seront ajoutés après validation des autorisations de
              diffusion.
            </p>
          </div>
          <div>
            <h2>La vie associative.</h2>
            <p>
              Les communiqués et les nouvelles du collectif trouveront leur place dans le journal.
            </p>
            <Link className="text-link" to="/contact">
              Une information à partager ?
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
