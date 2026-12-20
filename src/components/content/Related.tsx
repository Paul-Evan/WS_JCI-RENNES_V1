import { Link } from 'react-router-dom';
import { content } from '../../content/repository';
export default function Related({
  actionIds = [],
  eventIds = [],
  articleIds = [],
}: {
  actionIds?: string[];
  eventIds?: string[];
  articleIds?: string[];
}) {
  const groups = [
    { title: 'Les actions liées', items: content.related(actionIds, 'actions'), base: '/actions' },
    {
      title: 'Les rendez-vous liés',
      items: content.related(eventIds, 'events'),
      base: '/evenements',
    },
    {
      title: 'À lire également',
      items: content.related(articleIds, 'articles'),
      base: '/actualites',
    },
  ];
  return (
    <div className="related">
      {groups
        .filter((g) => g.items.length)
        .map((g) => (
          <div key={g.base}>
            <h3>{g.title}</h3>
            {g.items.map((x) => (
              <Link className="related-link" key={x.id} to={`${g.base}/${x.slug}`}>
                {x.title}
                <span aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        ))}
    </div>
  );
}
