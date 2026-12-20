import { Link } from 'react-router-dom';
import { ArrowUpRight, MoveUpRight, Leaf, Users } from 'lucide-react';
import type { Action, Article, Event } from '../../types/content';
import { DateLabel, DemoNotice } from '../ui';
export function ActionCard({ action, index = 0 }: { action: Action; index?: number }) {
  const Icon = index % 2 ? Leaf : Users;
  return (
    <article className="action-card">
      <Link to={`/actions/${action.slug}`}>
        <div className={`action-art action-art--${index % 2}`}>
          <Icon size={90} strokeWidth={0.8} aria-hidden="true" />
          <span className="art-number">0{index + 1}</span>
          <MoveUpRight className="art-arrow" aria-hidden="true" />
        </div>
        <div className="card-meta">
          <span>{action.theme}</span>
          <span>{action.progress === 'en-cours' ? 'En cours' : 'Réalisée'}</span>
        </div>
        <h3>{action.title}</h3>
        <p>{action.summary}</p>
        {action.demo && <DemoNotice />}
      </Link>
    </article>
  );
}
export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="article-card">
      <div className="card-meta">
        <span>{article.category}</span>
        <DateLabel date={article.publishedAt} />
      </div>
      <Link to={`/actualites/${article.slug}`}>
        <h3>{article.title}</h3>
        <p>{article.summary}</p>
        <span className="text-link">
          Lire l’article
          <ArrowUpRight size={18} aria-hidden="true" />
        </span>
      </Link>
      {article.demo && <DemoNotice />}
    </article>
  );
}
export function EventCard({ event }: { event: Event }) {
  return (
    <article className="event-card">
      <div className="event-date">
        <span>{event.startsAt ? new Date(event.startsAt).getDate() : '—'}</span>
        <small>
          {event.startsAt
            ? new Intl.DateTimeFormat('fr-FR', { month: 'short' }).format(new Date(event.startsAt))
            : 'À VENIR'}
        </small>
      </div>
      <div>
        <DateLabel date={event.startsAt} />
        <h3>
          <Link to={`/evenements/${event.slug}`}>{event.title}</Link>
        </h3>
        <p>{event.summary}</p>
        {event.demo && <DemoNotice />}
      </div>
      <Link
        className="icon-link"
        to={`/evenements/${event.slug}`}
        aria-label={`Découvrir : ${event.title}`}
      >
        <ArrowUpRight aria-hidden="true" />
      </Link>
    </article>
  );
}
