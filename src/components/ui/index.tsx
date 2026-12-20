import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CalendarDays, Compass } from 'lucide-react';
export function ButtonLink({
  to,
  children,
  variant = 'primary',
  className = '',
}: {
  to: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'light' | 'text';
  className?: string;
}) {
  return (
    <Link to={to} className={`button button--${variant} ${className}`}>
      {children}
      <ArrowUpRight size={18} aria-hidden="true" />
    </Link>
  );
}
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="eyebrow">
      <span aria-hidden="true" />
      {children}
    </p>
  );
}
export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <section className="page-intro">
      <div className="container">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1>{title}</h1>
        {children && <div className="intro-copy">{children}</div>}
      </div>
    </section>
  );
}
export function EmptyState({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="empty-state">
      <Compass size={28} aria-hidden="true" />
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  );
}
export function DemoNotice() {
  return <p className="demo-notice">Aperçu local · Exemple fictif, non publié</p>;
}
export function SectionHeading({
  eyebrow,
  title,
  to,
  label,
}: {
  eyebrow: string;
  title: string;
  to?: string;
  label?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2>{title}</h2>
      </div>
      {to && (
        <Link className="text-link" to={to}>
          {label}
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
export function DateLabel({ date }: { date?: string }) {
  return (
    <span className="date-label">
      <CalendarDays size={16} aria-hidden="true" />
      {date ? (
        <time dateTime={date}>
          {new Intl.DateTimeFormat('fr-FR', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          }).format(new Date(date))}
        </time>
      ) : (
        'Date à confirmer'
      )}
    </span>
  );
}
