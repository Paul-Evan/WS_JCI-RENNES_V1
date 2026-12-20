import type { ContentCollection, Entity } from '../types/content';
import { demoContent } from './demo';
import { actions } from './actions';
import { articles } from './actualites';
import { events } from './evenements';
import { partners } from './partenaires';
import { trainings } from './formations';
import { members2027 } from './bureau/2027';
import { congress } from './rennes-2028';
const official: ContentCollection = {
  actions,
  events,
  articles,
  members: members2027,
  partners,
  trainings,
  congress,
};
export const goals = [
  { id: 11, title: 'Villes et communautés durables' },
  { id: 12, title: 'Consommation et production responsables' },
];
export function createContentRepository(includeDemo = false, source = official) {
  const visible = <T extends Entity>(items: T[]) =>
    items.filter((x) => x.status === 'published' && (!x.demo || includeDemo));
  const data = Object.fromEntries(
    Object.entries(source).map(([key, value]) => [
      key,
      visible([
        ...(value as Entity[]),
        ...(includeDemo ? demoContent[key as keyof ContentCollection] : []),
      ]),
    ]),
  ) as unknown as ContentCollection;
  return {
    data,
    find: <K extends keyof ContentCollection>(
      kind: K,
      slug: string,
    ): ContentCollection[K][number] | undefined =>
      data[kind].find((x) => x.slug === slug) as ContentCollection[K][number] | undefined,
    related: (ids: string[], kind: 'actions' | 'events' | 'articles' | 'members' | 'partners') =>
      data[kind].filter((x) => ids.includes(x.id)),
  };
}
export const content = createContentRepository(import.meta.env?.DEV === true);
export function validateContent(data: ContentCollection): string[] {
  const errors: string[] = [];
  const ids = new Set<string>();
  for (const [kind, items] of Object.entries(data)) {
    const slugs = new Set<string>();
    for (const item of items) {
      if (ids.has(item.id)) errors.push(`Identifiant dupliqué : ${item.id}`);
      ids.add(item.id);
      if (slugs.has(item.slug)) errors.push(`Slug dupliqué : ${kind}/${item.slug}`);
      slugs.add(item.slug);
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.slug))
        errors.push(`Slug invalide : ${item.slug}`);
    }
  }
  const relations = {
    actionIds: 'actions',
    eventIds: 'events',
    articleIds: 'articles',
    memberIds: 'members',
    partnerIds: 'partners',
  } as const;
  for (const items of Object.values(data))
    for (const item of items) {
      for (const [field, kind] of Object.entries(relations)) {
        const refs = (item as unknown as Record<string, unknown>)[field];
        if (Array.isArray(refs))
          for (const id of refs)
            if (!data[kind].some((x) => x.id === id))
              errors.push(`Référence invalide : ${item.id}/${field}/${id}`);
      }
      if ('goalIds' in item)
        for (const id of item.goalIds)
          if (!goals.some((x) => x.id === id)) errors.push(`ODD invalide : ${id}`);
      if ('authorId' in item && item.authorId && !data.members.some((x) => x.id === item.authorId))
        errors.push(`Auteur invalide : ${item.authorId}`);
    }
  return errors;
}
