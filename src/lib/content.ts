import seed from '../data/seed.json';
import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';
import type { Lang } from './routes';
import imageMeta from '../data/image-meta.json';
import seoData from '../data/seo.json';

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
  // C2: unique, keyword-led titles and descriptions (src/data/seo.json); people get a generated pair
  const P: any = (seoData as any).pages;
  const setSeo = (doc: any, key: string) => { if (doc && P[key]) doc.seo = { title: { no: P[key].no.title, en: P[key].en.title }, description: { no: P[key].no.description, en: P[key].en.description } }; };
  setSeo(one('homePage'), 'home'); setSeo(one('servicesPage'), 'services'); setSeo(one('aboutPage'), 'about'); setSeo(one('newsPage'), 'news'); setSeo(one('contactPage'), 'contact'); setSeo(one('privacyPage'), 'privacy');
  articles.forEach(a => { if (a.slug?.current === 'rekruttering') setSeo(a, 'article-rekruttering'); });
  for (const p of people) {
    const seo: any = { title: {}, description: {} };
    for (const l of ['no', 'en'] as const) {
      const name = t(p.name, l), role = t(p.teamRole, l) || '';
      const title = `${name}, ${role} | Firstrate`;
      seo.title[l] = title.length <= 60 ? title : `${name}, ${l === 'no' ? 'rådgiver' : 'adviser'} | Firstrate`;
      const areas: string[] = (t(p.areas, l) || []).map((s: string) => s.replace(/\.$/, ''));
      const base = l === 'no' ? `${name}, ${role} hos Firstrate Consulting.` : `${name}, ${role} at Firstrate Consulting.`;
      const tail = l === 'no' ? ' Se bakgrunn, fagområder og kontaktinformasjon.' : ' See background, areas of expertise and contact details.';
      let d = base + tail;
      if (areas.length) { const pre = l === 'no' ? ' Fagområder: ' : ' Expertise: '; for (let n = areas.length; n > 0; n--) { const cand = base + pre + areas.slice(0, n).join(', ') + '.' ; if (cand.length <= 155) { d = cand; break; } } }
      seo.description[l] = d.length <= 155 ? d : base;
    }
    p.seo = seo;
  }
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

/** responsive <img> attributes: src, srcset, sizes, width, height (local prototype assets) */
export const pic = (img: any, sizes = '(max-width: 900px) 100vw, 50vw'): Record<string, any> => {
  const src = imgSrc(img);
  const m = (imageMeta as any)[img?.localSrc];
  if (!m) return { src };
  const mid = m.variants.find((v: any) => v.w >= 800) || m.variants[m.variants.length - 1];
  const out: any = { src: `/assets/img/${mid.file}`, width: m.width, height: m.height };
  if (m.variants.length > 1) { out.srcset = m.variants.map((v: any) => `/assets/img/${v.file} ${v.w}w`).join(', '); out.sizes = sizes; }
  return out;
};
export const logoAttrs = (file: string) => { const m = (imageMeta as any)[file]; return m ? { width: m.width, height: m.height } : {}; };
