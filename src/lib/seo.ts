import seo from '../data/seo.json';
import { IS_PRODUCTION } from './env';
import type { Lang } from './routes';

export const SEO = seo as any;
export const serviceDocs = SEO.services as any[];
export const bySlug = (slug: string) => serviceDocs.find(s => s.slug.no === slug);
export const byId = (id: string) => serviceDocs.find(s => s.id === id);
export const seoUi = (lang: Lang) => SEO.ui[lang];

/** TODO(client) placeholders are visible on test builds only and never reach production HTML. */
export const isTodo = (s?: string) => !!s && s.startsWith('TODO(client)');
export const showTodo = !IS_PRODUCTION;

/** parse "Grenseveien 21, 4313 Sandnes" */
export const parseAddress = (street: string) => {
  const m = street.match(/^(.*?),\s*(\d{4})\s+(.+)$/);
  return m ? { streetAddress: m[1], postalCode: m[2], addressLocality: m[3] } : { streetAddress: street };
};
