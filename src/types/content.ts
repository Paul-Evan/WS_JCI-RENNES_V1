export type EditorialStatus = 'draft' | 'published' | 'archived';
export interface Entity {
  id: string;
  slug: string;
  title: string;
  status: EditorialStatus;
  demo?: boolean;
  summary: string;
}
export interface Media {
  src: string;
  alt: string;
  width: number;
  height: number;
  rightsConfirmed: boolean;
}
export interface Action extends Entity {
  progress: 'en-cours' | 'realisee';
  theme: string;
  objectives: string[];
  context: string;
  results?: string;
  memberIds: string[];
  partnerIds: string[];
  eventIds: string[];
  articleIds: string[];
  goalIds: number[];
  commission?: string;
  cover?: Media;
}
export interface Event extends Entity {
  startsAt?: string;
  endsAt?: string;
  location?: string;
  actionIds: string[];
  articleIds: string[];
  registration: 'unavailable' | 'open' | 'closed';
  campaignUrl?: string;
  widgetUrl?: string;
}
export interface Article extends Entity {
  featured?: boolean;
  category: string;
  publishedAt?: string;
  body: string[];
  actionIds: string[];
  eventIds: string[];
  authorId?: string;
  media: Media[];
}
export interface BoardMember extends Entity {
  year: number;
  firstName: string;
  lastName: string;
  role: string;
  biography: string;
  responsibilities: string[];
  actionIds: string[];
  portrait?: Media;
  professionalEmail?: string;
  linkedIn?: string;
}
export interface Partner extends Entity {
  logo: Media;
  website?: string;
  confirmed: boolean;
}
export interface Training extends Entity {
  objectives: string[];
}
export interface SustainableDevelopmentGoal {
  id: number;
  title: string;
}
export interface CongressContent extends Entity {
  section: 'overview' | 'team' | 'schedule' | 'practical' | 'partners';
  body: string[];
}
export interface FAQ {
  id: string;
  question: string;
  answer: string;
}
export interface ContentCollection {
  actions: Action[];
  events: Event[];
  articles: Article[];
  members: BoardMember[];
  partners: Partner[];
  trainings: Training[];
  congress: CongressContent[];
}
