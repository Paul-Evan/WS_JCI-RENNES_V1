import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react';
import { content } from '../content/repository';
import { EventCard } from '../components/content/Cards';
import HelloAssoWidget from '../components/events/HelloAssoWidget';
import Related from '../components/content/Related';
import { PageIntro, EmptyState, DemoNotice, DateLabel, ButtonLink } from '../components/ui';
import NotFound from './NotFound';
export default function Events() {
  const { slug } = useParams();
  const [offset, setOffset] = useState(0);
  const now = new Date();
  const month = new Date(now.getFullYear(), now.getMonth() + offset, 1);
  const events = content.data.events;
  if (slug) {
    const event = content.find('events', slug);
    if (!event) return <NotFound />;
    return (
      <>
        <PageIntro eyebrow="LES RENCONTRES DU COLLECTIF" title={event.title}>
          <p>{event.summary}</p>
        </PageIntro>
        <article className="section container reading-width">
          {event.demo && <DemoNotice />}
          <div className="event-facts">
            <DateLabel date={event.startsAt} />
            <span>{event.location || 'Lieu à confirmer'}</span>
          </div>
          <h2>Un premier pas vers le collectif.</h2>
          <p>
            La fiche accueillera le programme, les modalités pratiques et les informations
            confirmées de l’événement.
          </p>
          <HelloAssoWidget
            campaignUrl={event.campaignUrl}
            widgetUrl={event.widgetUrl}
            open={event.registration === 'open'}
          />
          <Related actionIds={event.actionIds} articleIds={event.articleIds} />
          <ButtonLink to="/evenements" variant="secondary">
            Retour à l’agenda
          </ButtonLink>
        </article>
      </>
    );
  }
  const first = (month.getDay() + 6) % 7;
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const confirmed = events
    .filter((e) => e.startsAt && new Date(e.startsAt) >= new Date(now.toDateString()))
    .sort((a, b) => (a.startsAt || '').localeCompare(b.startsAt || ''));
  return (
    <>
      <PageIntro eyebrow="PRENDRE LE TEMPS DE SE RENCONTRER" title="L’agenda des rencontres.">
        <p>
          Les rendez-vous pour découvrir, échanger et participer à la vie du mouvement. Les dates
          sont publiées après confirmation.
        </p>
      </PageIntro>
      <section className="section container agenda-grid">
        <div className="calendar">
          <div className="calendar-heading">
            <button
              className="icon-button"
              aria-label="Mois précédent"
              onClick={() => setOffset((x) => x - 1)}
            >
              <ChevronLeft />
            </button>
            <h2>
              {new Intl.DateTimeFormat('fr-FR', { month: 'long', year: 'numeric' }).format(month)}
            </h2>
            <button
              className="icon-button"
              aria-label="Mois suivant"
              onClick={() => setOffset((x) => x + 1)}
            >
              <ChevronRight />
            </button>
          </div>
          <div className="calendar-days">
            {['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map((day) => (
              <span className="calendar-label" key={day}>
                {day}
              </span>
            ))}
            {Array.from({ length: first }, (_, i) => (
              <span key={`empty-${i}`} />
            ))}
            {Array.from({ length: days }, (_, i) => {
              const date = new Date(month.getFullYear(), month.getMonth(), i + 1);
              const matches = events.filter(
                (e) => e.startsAt && new Date(e.startsAt).toDateString() === date.toDateString(),
              );
              return (
                <div
                  className={
                    date.toDateString() === now.toDateString()
                      ? 'calendar-day today'
                      : 'calendar-day'
                  }
                  key={i}
                >
                  <span>{i + 1}</span>
                  {matches.map((e) => (
                    <Link
                      to={`/evenements/${e.slug}`}
                      key={e.id}
                      aria-label={`${e.title}, ${i + 1}`}
                    >
                      •
                    </Link>
                  ))}
                </div>
              );
            })}
          </div>
          <p className="calendar-note">
            <CalendarDays size={16} /> Seuls les événements datés et validés apparaissent dans le
            calendrier.
          </p>
        </div>
        <div>
          <h2>À venir.</h2>
          {confirmed.length ? (
            confirmed.map((e) => <EventCard key={e.id} event={e} />)
          ) : (
            <EmptyState title="Le prochain rendez-vous se prépare">
              Aucune date confirmée n’est publiée pour le moment.
            </EmptyState>
          )}
        </div>
      </section>
      {events.some((e) => !e.startsAt) && (
        <section className="section container">
          <h2>À découvrir dans ce draft.</h2>
          {events
            .filter((e) => !e.startsAt)
            .map((e) => (
              <EventCard key={e.id} event={e} />
            ))}
        </section>
      )}
    </>
  );
}
