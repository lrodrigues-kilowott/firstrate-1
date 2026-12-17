import type { APIRoute } from 'astro';
import { getContent, t } from '../lib/content';
import { abs } from '../lib/env';
import { pageUrl, personUrl, serviceUrl } from '../lib/routes';
import { serviceDocs, SEO } from '../lib/seo';

// D4: /llms.txt – short Markdown summary for AI crawlers; every URL is built from SITE_URL.
export const GET: APIRoute = async () => {
  const c = await getContent();
  const L = (label: string, path: string, note = '') => `- [${label}](${abs(path)})${note ? ': ' + note : ''}`;
  const body = [
    '# Firstrate Consulting',
    '',
    '> Firstrate Consulting is a Norwegian consultancy (founded 2021) for executive search, interim management, recruitment and leadership development. Offices in Oslo, Stavanger, Fredrikstad and Hønefoss. Languages: Norwegian (default) and English.',
    '',
    'Firstrate is not a traditional recruitment agency but a consultancy: services range from recruitment and interim management to leadership development, HR advisory and organisational development. Eight senior advisers work across four offices.',
    '',
    '## Services (Norwegian)',
    ...serviceDocs.map(s => L(s.title.no, serviceUrl('no', s.slug.no), s.seoDesc.no)),
    '',
    '## Services (English)',
    ...serviceDocs.map(s => L(s.title.en, serviceUrl('en', s.slug.en), s.seoDesc.en)),
    '',
    '## Offices',
    ...c.settings.offices.map((o: any) => `- ${o.city}: ${o.company}, ${o.street}`),
    '',
    '## Key pages',
    L('Forside (no)', pageUrl('no', 'home')), L('Home (en)', pageUrl('en', 'home')),
    L('Om Firstrate (no)', pageUrl('no', 'about'), 'rådgivere og kontorer'), L('About Firstrate (en)', pageUrl('en', 'about'), 'advisers and offices'),
    L('Kontakt (no)', pageUrl('no', 'contact')), L('Contact (en)', pageUrl('en', 'contact')),
    L('Nyheter (no)', pageUrl('no', 'news')), L('News (en)', pageUrl('en', 'news')),
    '',
    '## Advisers',
    ...c.people.filter((p: any) => p.hasPage).map((p: any) => L(`${t(p.name, 'en')}, ${t(p.teamRole, 'en')}`, personUrl('en', p.slug.current))),
    '',
    '## Optional',
    L('Sitemap', '/sitemap-index.xml'),
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
