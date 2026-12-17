// Crawl dist/: titles, descriptions, H1/heading order, canonical, hreflang pairs, JSON-LD, internal links, vercel.app, noindex.
import fs from 'node:fs';
import path from 'node:path';
import * as cheerio from 'cheerio';
const dist = 'dist';
const files = [];
(function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); fs.statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && files.push(p); } })(dist);
const urlOf = f => '/' + path.relative(dist, f).replace(/\\/g, '/').replace(/index\.html$/, '').replace(/^404\.html$/, '404.html');
const pages = new Map(files.map(f => [urlOf(f), cheerio.load(fs.readFileSync(f, 'utf8'))]));
const problems = []; const add = (u, m) => problems.push(`${u}: ${m}`);
const titles = new Map(), descs = new Map();
const exists = u => { u = u.split('#')[0].split('?')[0]; if (!u) return true; if (pages.has(u)) return true; if (pages.has(u + '/')) return 'redirect'; return fs.existsSync(path.join(dist, u)) || fs.existsSync(path.join(dist, u + '.html')); };
const SITE = process.env.SITE_URL || 'https://www.firstrate.no';
const strip = u => u.replace(SITE, '');
for (const [u, $] of pages) {
  const is404 = u === '/404.html';
  const title = $('title').text(), desc = $('meta[name=description]').attr('content') || '';
  if (!title) add(u, 'no title'); else { if (title.length > 60 && !is404 && u !== '/' && u !== '/en/') add(u, `title ${title.length} chars`); (titles.get(title) || titles.set(title, []).get(title)).push(u); }
  if (!desc) add(u, 'no meta description'); else { if (desc.length > 155 && u !== '/' && u !== '/en/') add(u, `description ${desc.length} chars`); (descs.get(desc) || descs.set(desc, []).get(desc)).push(u); }
  const h1 = $('h1').length; if (h1 !== 1) add(u, `${h1} H1`);
  let prev = 0; $('h1,h2,h3,h4').each((_, e) => { const l = +e.tagName[1]; if (prev && l > prev + 1) add(u, `heading jump h${prev}->h${l} ("${$(e).text().trim().slice(0, 40)}")`); prev = l; });
  if (!is404) {
    const can = $('link[rel=canonical]').attr('href'); if (can !== SITE + u) add(u, `canonical ${can}`);
    const hl = Object.fromEntries($('link[rel=alternate][hreflang]').toArray().map(e => [$(e).attr('hreflang'), $(e).attr('href')]));
    if (!hl['nb-NO'] || !hl.en || !hl['x-default']) add(u, 'hreflang incomplete'); else {
      if (hl['x-default'] !== hl['nb-NO']) add(u, 'x-default != nb-NO');
      const self = u.startsWith('/en/') ? hl.en : hl['nb-NO']; if (self !== SITE + u) add(u, 'hreflang self mismatch');
      const other = strip(u.startsWith('/en/') ? hl['nb-NO'] : hl.en); const o = pages.get(other);
      if (!o) add(u, `hreflang target missing ${other}`); else { const oh = o('link[rel=alternate][hreflang=en]').attr('href'), on = o('link[rel=alternate][hreflang=nb-NO]').attr('href'); if (oh !== hl.en || on !== hl['nb-NO']) add(u, 'hreflang pair not reciprocal'); }
    }
    const lang = $('html').attr('lang'); if (lang !== (u.startsWith('/en/') ? 'en' : 'nb')) add(u, `html lang ${lang}`);
    if (!$('meta[property="og:image"]').length || !$('meta[name="twitter:card"]').length || !$('meta[property="og:locale:alternate"]').length) add(u, 'OG/twitter tags missing');
  }
  // JSON-LD
  let types = [];
  $('script[type="application/ld+json"]').each((_, e) => { try { const j = JSON.parse($(e).text()); (j['@graph'] || [j]).forEach(n => types.push([].concat(n['@type']).join('+'))); } catch (err) { add(u, 'invalid JSON-LD'); } });
  if (!is404) { if (!types.some(t => t.includes('Organization'))) add(u, 'no Organization schema'); if (u !== '/' && u !== '/en/' && !types.includes('BreadcrumbList')) add(u, 'no BreadcrumbList'); }
  pages.get(u).types = types;
  // FAQ: schema equals visible text
  const faqs = $('.faq__item'); if (faqs.length) {
    const j = $('script[type="application/ld+json"]').toArray().flatMap(e => JSON.parse($(e).text())['@graph']).find(n => n['@type'] === 'FAQPage');
    const vis = faqs.toArray().flatMap(e => [$(e).find('h3').text(), $(e).find('p').first().text()]);
    if (!j || j.mainEntity.length !== faqs.length || j.mainEntity.some((q, i) => q.name !== vis[i * 2] || q.acceptedAnswer.text !== vis[i * 2 + 1])) add(u, 'FAQPage schema != visible FAQ');
  }
  // alt text + dimensions
  $('img').each((_, e) => { const a = $(e).attr('alt'); if (a === undefined) add(u, `img without alt ${$(e).attr('src')}`); if (!$(e).attr('width') || !$(e).attr('height')) add(u, `img without width/height ${$(e).attr('src')}`); });
  // links
  $('a[href]').each((_, e) => { const h = $(e).attr('href'); if (!h || /^(mailto:|tel:|#|https?:|javascript:)/.test(h)) { if (/vercel\.app/.test(h || '')) add(u, 'vercel.app link'); return; } const r = exists(h); if (r === false) add(u, `broken link ${h}`); else if (r === 'redirect') add(u, `link without trailing slash ${h}`); });
}
for (const [t, us] of titles) if (us.length > 1) add(us.join(' & '), `duplicate title "${t}"`);
for (const [t, us] of descs) if (us.length > 1) add(us.join(' & '), `duplicate description`);
const all = files.map(f => fs.readFileSync(f, 'utf8')).join('') + ['sitemap-0.xml', 'robots.txt', 'llms.txt'].map(f => fs.existsSync(path.join(dist, f)) ? fs.readFileSync(path.join(dist, f), 'utf8') : '').join('');
if (/vercel\.app/.test(all)) problems.push('output contains "vercel.app"');
const noindex = [...pages].filter(([u, $]) => /noindex/.test($('meta[name=robots]').attr('content') || '')).map(([u]) => u);
console.log(`pages: ${pages.size}; noindex pages: ${noindex.length}; sitemap urls: ${(fs.readFileSync(path.join(dist, 'sitemap-0.xml'), 'utf8').match(/<loc>/g) || []).length}`);
console.log(problems.length ? problems.join('\n') : 'audit OK: no problems');
