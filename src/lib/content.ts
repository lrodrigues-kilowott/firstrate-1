import seed from '../data/seed.json';
import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';
import type { Lang } from './routes';

const projectId = import.meta.env.SANITY_PROJECT_ID;
const dataset = import.meta.env.SANITY_DATASET || 'production';
export const usingSanity = Boolean(projectId);

const client = usingSanity ? createClient({ projectId, dataset, apiVersion: '2025-01-01', useCdn: false, perspective: 'published', token: import.meta.env.SANITY_READ_TOKEN }) : null;
const builder = usingSanity ? imageUrlBuilder({ projectId, dataset }) : null;

let cache: Promise<any[]> | null = null;
export const allDocs = () => (cache ??= usingSanity ? client!.fetch(`*[!(_id in path("drafts.**")) && !(_type match "system.*") && !(_type match "sanity.*")]`) : Promise.resolve(seed as any[]));

export async function getContent() {
  const docs = await allDocs();
  const byType = (t: string) => docs.filter(d => d._type === t);
  const one = (t: string) => byType(t)[0];
  const byId = new Map(docs.map(d => [d._id, d]));
  const people = byType('person').sort((a, b) => a.order - b.order);
  const services = byType('service').sort((a, b) => a.order - b.order);
  const articles = byType('article').sort((a, b) => (b.publishedAt || '').localeCompare(a.publishedAt || ''));
  return {
    settings: one('siteSettings'), home: one('homePage'), servicesPage: one('servicesPage'), about: one('aboutPage'), news: one('newsPage'),
    contact: one('contactPage'), privacy: one('privacyPage'), people, services, articles,
    person: (ref: any) => byId.get(ref?._ref) ?? people.find(p => p.slug.current === ref?.person),
  };
}

/** value in the requested language; plain strings pass through */
export const t = (v: any, lang: Lang): any => (v && typeof v === 'object' && !Array.isArray(v) && ('no' in v || 'en' in v) ? v[lang] ?? v.no : v);

/** image object -> url (local prototype asset or Sanity CDN) */
export const imgSrc = (img: any, w?: number) => {
  if (!img) return '';
  if (img.localSrc) return `/assets/img/${img.localSrc}`;
  if (builder && img.asset) { let b = builder.image(img).auto('format'); if (w) b = b.width(w); return b.url(); }
  return '';
};
