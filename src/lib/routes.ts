export type Lang = 'no' | 'en';
export const LANGS: Lang[] = ['no', 'en'];
export const PAGE_PATHS: Record<string, Record<Lang, string>> = {
  home: { no: '', en: 'en' },
  services: { no: 'tjenester', en: 'en/services' },
  about: { no: 'om-firstrate', en: 'en/about-firstrate' },
  news: { no: 'nyheter', en: 'en/news' },
  contact: { no: 'kontakt', en: 'en/contact' },
  privacy: { no: 'personvern', en: 'en/privacy' },
};
export const pageUrl = (lang: Lang, page: string, anchor?: string) => {
  const p = PAGE_PATHS[page][lang];
  return `/${p}${p ? '/' : ''}${anchor ? '#' + anchor : ''}`;
};
export const personUrl = (lang: Lang, slug: string) => `${pageUrl(lang, 'about')}${slug}/`;
export const articleUrl = (lang: Lang, a: any) => `${pageUrl(lang, 'news')}${lang === 'en' ? a.slugEn || a.slug.current : a.slug.current}/`;

/** Resolve any link-ish object ({page,anchor}|{person}|{article}|{url}|{anchor}|{href}) */
export function linkHref(lang: Lang, o: any, articles: any[] = []): string {
  if (!o) return '#';
  if (o.url) return o.url;
  if (o.href) return o.href;
  if (o.person) return personUrl(lang, o.person);
  if (o.article) { const a = articles.find(x => x.slug.current === o.article); return a ? articleUrl(lang, a) : '#'; }
  if (o.page) return pageUrl(lang, o.page, o.anchor);
  if (o.anchor) return '#' + o.anchor;
  return '#';
}

/** one page per service: /tjenester/<slug>/ and /en/services/<slug>/ */
export const serviceUrl = (lang: Lang, slug: string) => `${pageUrl(lang, 'services')}${slug}/`;
