// Extracts the approved HTML prototype (scripts/prototype/*.html) into structured Sanity documents.
// Output: src/data/seed.json (array of docs) and src/data/seed.ndjson (for `sanity dataset import`).
import fs from 'node:fs';
import * as cheerio from 'cheerio';
import { toPT, merge, key, marked } from './lib/pt.mjs';

const P = 'scripts/prototype/';
const load = f => cheerio.load(fs.readFileSync(P + f + '.html', 'utf8'));
const pair = (name, fn) => merge(fn(load(name), 'no'), fn(load('en-' + name), 'en'));
const clean = s => (s || '').replace(/[ \t\r\n\f]+/g, ' ').replace(/^[ ]+|[ ]+$/g, ''); // keeps U+00A0 / U+202F no-break spaces
const T = el => clean(el.text());
const imgName = src => decodeURIComponent((src || '').replace(/^@@IMG:assets\/img\//, '').replace(/@@$/, ''));
const image = ($, img) => ({ _type: 'image', localSrc: imgName(img.attr('src')), alt: img.attr('alt') || '' });
const FILE2PAGE = { 'index': 'home', 'tjenester': 'services', 'om-firstrate': 'about', 'nyheter': 'news', 'kontakt': 'contact', 'personvern': 'privacy' };
const PEOPLE = ['mats', 'linda', 'lee', 'christopher', 'martine', 'maria', 'wendy', 'anne-may', 'monica'];
/** href "en-tjenester.html#x" -> {page, anchor} | {person} | {article} | {url} */
function link(href) {
  if (!href) return {};
  const m = href.match(/^(?:en-)?([\w-]+)\.html(?:#(.*))?$/);
  if (m) {
    if (FILE2PAGE[m[1]]) return { page: FILE2PAGE[m[1]], ...(m[2] ? { anchor: m[2] } : {}) };
    if (PEOPLE.includes(m[1])) return { person: m[1] };
    if (m[1] === 'nyheter-rekruttering') return { article: 'rekruttering' };
  }
  if (href.startsWith('#')) return { anchor: href.slice(1) };
  return { url: href };
}
const mapLinksInPT = (blocks) => { // internal prototype hrefs inside rich text -> real routes resolved at render time
  blocks.forEach(b => (b.markDefs || []).forEach(d => { const l = link(d.href); if (l.page || l.person || l.article) { d.href = undefined; Object.assign(d, l); } }));
  return blocks;
};
const PT = ($, el) => mapLinksInPT(toPT($, el));
const L = o => o; // readability

const docs = [];
const push = d => docs.push(d);

/* ------------------------------ people ------------------------------ */
const personDocs = {};
PEOPLE.forEach((slug, i) => {
  personDocs[slug] = { _id: `person-${slug}`, _type: 'person', slug: { _type: 'slug', current: slug }, order: i + 1 };
});
for (const lang of ['no', 'en']) {
  const pre = lang === 'en' ? 'en-' : '';
  const home = load(pre + 'index'), about = load(pre + 'om-firstrate');
  const hp = {};
  home('.person').each((i, el) => {
    const e = home(el); const slug = PEOPLE[i];
    const a = e.children('a').last();
    hp[slug] = { name: T(e.find('h3')), homeRole: T(e.find('p')), image: image(home, e.find('img')), homeCta: a.attr('href').startsWith('mailto:') ? 'email' : 'profile', homeCtaLabel: T(a), email: a.attr('href').startsWith('mailto:') ? a.attr('href').slice(7) : undefined };
  });
  const tm = {};
  const nameToSlug = Object.fromEntries(PEOPLE.map(p => [hp[p].name, p]));
  about('.team .tm').each((i, el) => {
    const e = about(el); const slug = nameToSlug[T(e.find('.tm__name'))]; if (!slug) throw new Error('team name');
    const c = e.find('.tm__c');
    tm[slug] = { teamOrder: i + 1, teamRole: T(e.find('.tm__role')), readMore: T(e.find('.tm__more')) , phone: c.find('a[href^="tel:"]').attr('href')?.slice(4), phoneLabel: c.find('a[href^="tel:"]').text() || undefined, email: c.find('a[href^="mailto:"]').attr('href')?.slice(7) };
  });
  for (const slug of PEOPLE) {
    const x = (personDocs[slug][lang] = {});
    Object.assign(x, hp[slug], tm[slug]);
    x.hasPage = fs.existsSync(`${P}${pre}${slug}.html`);
    if (x.hasPage) {
      const $ = load(pre + slug);
      x.profileRole = T($('.pf__role'));
      x.bio = PT($, $('.pf__bio'));
      if ($('.pf__bio > h2').length) x.bioHeading = T($('.pf__bio > h2'));
      x.areasHeading = T($('.pf__areas').prev());
      x.areas = $('.pf__areas li').map((_, li) => T($(li))).get();
      x.contactHeading = T($('.pf__contact').prev());
      x.contact = $('.pf__contact > div').map((_, d) => { const a = $(d).find('a'); return { label: T($(d).find('dt')), text: T(a), ...link(a.attr('href')), blank: a.attr('target') === '_blank' }; }).get();
      const btns = $('.pf__bio').parent().children('p').filter((_, q) => $(q).find('.btn').length).first();
      if (btns.length && btns.find('.btn').length) x.buttons = btns.find('.btn').map((_, b) => ({ label: T($(b)), ...link($(b).attr('href')), variant: $(b).hasClass('btn--dark') ? 'dark' : 'white', cursor: $(b).attr('data-cursor') })).get();
      x.seo = { title: $('title').text(), description: $('meta[name=description]').attr('content') };
    }
  }
}
// Person docs: strip lang wrappers into merged form
for (const slug of PEOPLE) {
  const d = personDocs[slug]; const no = d.no, en = d.en; delete d.no; delete d.en;
  const m = merge(no, en);
  push({ ...d, ...m });
}

/* ------------------------------ settings ------------------------------ */
const settings = pair('index', ($, lang) => {
  const ui = {};
  const set = (k, v) => (ui[k] = v);
  set('skip', T($('.skip')));
  set('navServicesLabel', T($('.nav__links a').eq(0)));
  set('navAboutLabel', T($('.nav__links a').eq(1)));
  set('navNewsLabel', T($('.nav__links a').eq(2)));
  set('homeAria', $('.nav__logo').attr('aria-label'));
  set('langAria', $('.nav .lang').attr('aria-label'));
  set('vacancies', T($('.nav__ext').eq(0)));
  set('registerCv', T($('.nav__ext').eq(1)));
  set('contactUs', T($('.nav .btn')));
  set('menu', T($('.nav__burger .sr')));
  set('menuAria', $('#mmenu').attr('aria-label'));
  set('mainMenuAria', $('.nav__links').attr('aria-label'));
  set('badge', T($('.badge span')));
  set('footOffices', T($('.footer__cols h4').eq(0)));
  set('footServices', T($('.footer__cols h4').eq(1)));
  set('footTalk', T($('.footer__cols h4').eq(2)));
  set('footCompany', T($('.footer__cols h4').eq(3)));
  set('footPeople', T($('.footer__cols div').eq(3).find('a').eq(0)));
  set('footPrivacy', T($('.footer__cols div').eq(3).find('a').eq(1)));
  set('otherLang', T($('.footer__cols div').eq(3).find('a').eq(2)));
  set('legal', T($('.footer__legal span').eq(0)));
  set('footage', T($('.footer__legal span').eq(1)));
  set('toTop', $('.totop').attr('aria-label'));
  set('quickAria', $('.mbar').attr('aria-label'));
  set('call', T($('.mbar a').eq(0)));
  set('emailLabel', T($('.mbar a').eq(1)));
  set('getInTouch', T($('.mbar a').eq(2)));
  set('home', undefined);
  return {
    ui,
    menuServices: $('.mmenu__sub a').map((_, a) => ({ label: T($(a)), anchor: ($(a).attr('href').split('#')[1]) })).get(),
    footerServices: $('.footer__cols div').eq(1).find('a').map((_, a) => ({ label: T($(a)), anchor: $(a).attr('href').split('#')[1] })).get(),
    vacanciesUrl: $('.nav__ext').eq(0).attr('href'),
    registerCvUrl: $('.nav__ext').eq(1).attr('href'),
    email: $('.footer__cols div').eq(2).find('a').eq(0).text(),
    phone: $('.footer__cols div').eq(2).find('a').eq(1).attr('href').slice(4),
    phoneLabel: $('.footer__cols div').eq(2).find('a').eq(1).text(),
    logos: $('.logos-strip__track > img').map((_, i) => image($, $(i))).get(),
  };
});
delete settings.ui.home;
const aboutNo = load('om-firstrate'), kontNo = load('kontakt'), aboutEn = load('en-om-firstrate');
const offices = merge(
  aboutNo('.office').map((_, o) => ({ city: T(aboutNo(o).find('.office__city')), company: aboutNo(o).find('.office__addr').html().split('<br>')[0], street: aboutNo(o).find('.office__addr').html().split('<br>')[1] })).get(),
  aboutEn('.office').map((_, o) => ({ city: T(aboutEn(o).find('.office__city')), company: aboutEn(o).find('.office__addr').html().split('<br>')[0], street: aboutEn(o).find('.office__addr').html().split('<br>')[1] })).get());
// offices are not language dependent: collapse
const officesPlain = offices.map(o => ({ _key: key(), city: o.city.no, company: o.company.no, street: o.street.no }));
push({ _id: 'siteSettings', _type: 'siteSettings', ...settings, offices: officesPlain, siteUrl: 'https://www.firstrate.no' });

/* ------------------------------ services ------------------------------ */
const svcIds = [];
const svcDocs = pair('tjenester', ($, lang) => $('article.svc').map((i, a) => {
  const e = $(a);
  const kids = e.children();
  const subs = e.children('p.svc__sub');
  const o = { id: e.attr('id'), title: T(e.find('.svc__head h2')), image: image($, e.find('.svc__img img')),
    intro: PT($, e.children('.svc__intro').first()),
    includesHeading: T(subs.eq(0)), plain: e.children('ul.incl').first().hasClass('incl--plain') };
  o.includes = e.children('ul.incl').first().children('li').map((_, li) => { const b = $(li).children('b'); return b.length ? { title: T(b), text: clean($(li).clone().children('b').remove().end().text()) } : { text: T($(li)) }; }).get();
  const ex = e.children('p.body[style]');
  if (ex.length) o.afterIncludes = PT($, ex.parent().children('p.body[style]').wrap('<div class="_w"></div>').parent());
  const second = e.children('.svc__intro').eq(1);
  if (second.length) {
    const h = e.children('p.svc__sub[id]');
    o.sub = { id: h.attr('id'), heading: T(h), body: PT($, second), listHeading: T(subs.eq(2)), items: e.children('ul.incl').eq(1).children('li').map((_, li) => T($(li))).get() };
  }
  o.consultantsHeading = T(subs.last());
  o.consultants = e.find('.cons > *').map((_, c) => ({ person: link($(c).attr('href')).person || 'maria' })).get();
  o.menuLabel = undefined;
  return o;
}).get());
svcDocs.forEach((s, i) => {
  const noMenu = load('index')('.mmenu__sub a').map((_, a) => [[load('index')(a).attr('href').split('#')[1], T(load('index')(a))]]).get();
  const enMenu = load('en-index')('.mmenu__sub a').map((_, a) => [[load('en-index')(a).attr('href').split('#')[1], T(load('en-index')(a))]]).get();
  const n = noMenu.find(x => x[0] === s.id), en = enMenu.find(x => x[0] === s.id);
  svcIds.push(s.id);
  push({ _id: `service-${s.id}`, _type: 'service', order: i + 1, anchor: s.id, ...s, id: undefined, menuLabel: { no: n[1], en: en[1] },
    consultants: s.consultants.map(c => ({ _key: key(), _type: 'reference', _ref: `person-${c.person}` })), consultantPeople: undefined });
});

/* ------------------------------ articles ------------------------------ */
const art = pair('nyheter-rekruttering', ($, lang) => ({
  title: T($('.art-h')),
  author: link($('.art-sign').attr('href')).person,
  metaDate: T($('.art-meta')).replace(/^.*?·\s*/, ''),
  writtenBy: T($('.art-meta')).replace(/\s*·.*$/, '').replace(/\s*[^\s]+\s+[^\s]+$/, '') ,
  heroImage: image($, $('.ph__media img')),
  seo: seo($),
  body: PT($, $('.art-body')),
}));
const card = pair('nyheter', ($) => ({ image: image($, $('.news-card__img img')), cardMeta: T($('.news-card__meta')), readMore: T($('.tm__more')) }));
push({ _id: 'article-rekruttering', _type: 'article', slug: { _type: 'slug', current: 'rekruttering' }, slugEn: 'recruitment',
  title: art.title, author: { _type: 'reference', _ref: `person-${art.author}` }, publishedAt: '2020-02-19', heroImage: art.heroImage, cardImage: card.image, seo: art.seo, body: art.body, writtenBy: art.writtenBy, metaDate: art.metaDate, cardMeta: card.cardMeta, readMore: card.readMore });

/* ------------------------------ pages ------------------------------ */
const crumbs = ($) => T($('.ph__crumbs'));
const chain = ($, c) => ({ kicker: T(c.find('.kicker')), heading: T(c.find('h2')), items: c.find('.chain__row a').map((_, a) => ({ n: $(a).find('i').text(), title: T($(a).find('b')), text: T($(a).find('span')), ...link($(a).attr('href')), cursor: $(a).attr('data-cursor') })).get(), tag: T(c.find('.chain__tag')) });

function seo($) { return ({ title: $('title').text(), description: $('meta[name=description]').attr('content') }); }

/* HOME */
function homeFn($, lang) {
  const jsText = [...$.html().matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]).join('\n');
  const phases = JSON.parse(jsText.match(/const phases = (\[\[.*?\]\]);/)[1].replace(/'/g, '"').replace(/’/g, "’"));
  const q = jsText.match(/const q = '(.*?)';/)[1];
  const acts = $('.act');
  const act = (i) => ({ label: T(acts.eq(i).find('.act__n')), heading: marked($, acts.eq(i).find(".act__h")), sub: T(acts.eq(i).find('.act__sub')), linkLabel: T(acts.eq(i).find('.act__link')), ...link(acts.eq(i).find('.act__link').attr('href')), service: acts.eq(i).find('.act__link').attr('data-service') || '', cursor: acts.eq(i).find('.act__link').attr('data-cursor') });
  const a0 = act(0), a1 = act(1), a2 = act(2);
  a0.video = acts.eq(0).find('video').attr('data-src'); a0.seatLabel = T(acts.eq(0).find('.seat__label')); a0.roles = acts.eq(0).find('.seat__roles li').map((_, l) => T($(l))).get(); a0.tags = acts.eq(0).find('.seat__tags li').map((_, l) => T($(l))).get();
  a1.video = acts.eq(1).find('video').attr('data-src'); a1.bridgeLabel = T(acts.eq(1).find('.bridge__label')); a1.ticks = acts.eq(1).find('.bridge__ticks li').map((_, l) => T($(l))).get(); a1.choices = acts.eq(1).find('.bridge__choices span').map((_, l) => T($(l))).get();
  a1.commitLabel = clean(acts.eq(1).find('.bridge__commit').clone().children().remove().end().text()); a1.commitValue = T(acts.eq(1).find('.bridge__commit b'));
  a2.cards = acts.eq(2).find('.fan__card').map((_, c) => ({ image: image($, $(c).find('img')), n: $(c).find('figcaption span').text(), caption: clean($(c).find('figcaption').clone().children('span').remove().end().text()) })).get();
  const photoCap = $('.mf-photo figcaption'); 
  return {
    seo: seo($), phaseTexts: phases.map(p => p[1]), q,
    tunnel: { images: $('.tunnel__space img').map((_, i) => image($, $(i))).get(), label: T($('.tunnel__label')), text: T($('.tunnel__text')), buttonLabel: T($('.tunnel__copy .btn')) },
    hero: { video: $('.hero2__bg video').attr('src'), lines: $('.hero2__l').map((_, l) => T($(l))).get(), sub: T($('.hero2__sub')) },
    trustedBy: T($('.logos-strip > p')),
    promise: { title: T($('.promise__title')), steps: $('.promise__steps li').map((_, l) => clean($(l).clone().children().remove().end().text())).get(), acts: [a0, a1, a2] },
    chain: chain($, $('.chain')),
    match: { aria: $('.mf').attr('aria-label'), label: T($('.mf__label')), sr: T($('.mf > .mf__stage > .sr')), words: $('.mf-drum__words li').map((_, l) => ($(l).hasClass('k') ? '*' + T($(l)) + '*' : T($(l)))).get(),
      notes: $('.nt').map((_, n) => ({ title: T($(n).find('.nt__t')), text: T($(n).find('.nt__m')) })).get(),
      photo: { image: image($, $('.mf-photo img')), lines: [clean(photoCap.contents().first().text()), T(photoCap.find('span'))] },
      ctaLabel: T($('.mf-cta')), ctaService: $('.mf-cta').attr('data-service') },
    moments: { label: T($('.moments__label')), list: $('.moments__list li').map((_, l) => T($(l))).get(),
      media: $('.moments__col figure').map((_, f) => ({ video: $(f).find('video').attr('data-src'), image: $(f).find('img').length ? image($, $(f).find('img')) : undefined, caption: T($(f).find('figcaption')) })).get() },
    people: { lines: [clean($('.people__h').contents().first().text()), T($('.people__h span'))], drag: $('.people__track').attr('data-cursor') },
    numbers: $('.numbers > div').map((_, d) => ({ value: $(d).find('b').attr('data-count'), label: T($(d).find('span')) })).get(),
    marquee: { aria: $('.marquee').attr('aria-label'), phrases: $('.marquee__row span').slice(0, 2).map((_, s) => T($(s))).get() },
    contact: { label: T($('.contact__label')), heading: T($('.contact__intro h2')), intro: T($('.contact__intro h2').next('p')), legend: T($('.form__svc legend')),
      services: $('.form__svc label').map((_, l) => ({ value: $(l).find('input').attr('value'), label: T($(l).find('span')) })).get(),
      fName: T($('.field').eq(0).find('span')), fCompany: T($('.field').eq(1).find('span')), fEmail: T($('.field').eq(2).find('span')), fPhone: T($('.field').eq(3).find('span')), fMessage: T($('.field').eq(4).find('span')),
      send: T($('.form__send .btn')), confidential: clean($('.form__send p').clone().children().remove().end().text()).replace(/·$/, '').trim(), privacy: T($('.form__send p a')), done: T($('.form__done')) },
  };
}
const home = pair('index', homeFn);
home.hero.video = '/assets/video/hero'; // self-hosted: hero.mp4 / hero.webm / hero-poster.webp
push({ _id: 'page-home', _type: 'homePage', ...home });

/* SERVICES page */
const svcPage = pair('tjenester', ($) => {
  const sec = $('#sammenheng');
  return {
    seo: seo($), kicker: T($('.ph .kicker')), title: T($('.ph h1')), crumb: crumbs($).replace(/^.*\/\s*/, ''), heroImage: image($, $('.ph__media img')),
    chain: chain($, $('.chain')),
    bigPicture: { kicker: T(sec.find('.kicker')), heading: T(sec.find('h2')), lead: T(sec.find('.lead')), subHeading: T(sec.find('.svc__sub')), items: sec.find('.incl li').map((_, li) => ({ title: T($(li).children('b')), text: clean($(li).clone().children('b').remove().end().text()) })).get() },
    why: { kicker: T($('.why .kicker')), heading: T($('.why h2')), lead: T($('.why .lead')), paras: $('.why p.rv').map((_, p) => T($(p))).get() },
    statement: { kicker: T($('.statement .kicker')), heading: T($('.statement h2')), buttonLabel: T($('.statement .btn')) },
    cardLabel: undefined,
  };
});
push({ _id: 'page-services', _type: 'servicesPage', ...svcPage });

/* ABOUT */
const aboutPage = pair('om-firstrate', ($) => {
  const eds = $('.ed');
  return {
    seo: seo($), kicker: T($('.ph .kicker')), title: T($('.ph h1')), crumb: crumbs($).replace(/^.*\/\s*/, ''), heroImage: { ...image($, $('.ph__media img')), objectPosition: $('.ph__media img').attr('style').match(/object-position:([^;]+)/)[1] },
    intro: { kicker: T(eds.eq(0).find('.kicker')), lead: T(eds.eq(0).find('.lead')), paras: eds.eq(0).find('.body p').map((_, p) => T($(p))).get() },
    people: { kicker: T($('.sec--tight > .kicker')), heading: T(eds.eq(1).find('h2')), text: T(eds.eq(1).find('.body p')) },
    quote: T($('.quote')),
  };
});
push({ _id: 'page-about', _type: 'aboutPage', ...aboutPage });

/* NEWS list */
const newsPage = pair('nyheter', ($) => ({ seo: seo($), title: T($('.ph h1')), crumb: crumbs($).replace(/^.*\/\s*/, '') }));
push({ _id: 'page-news', _type: 'newsPage', ...newsPage });

/* CONTACT */
const contactPage = pair('kontakt', ($) => ({
  seo: seo($), title: T($('h1')), crumb: crumbs($).replace(/^.*\/\s*/, ''), lead: T($('.ph__lead')), image: image($, $('.ct__img img')),
  form: { fName: T($('.field').eq(0).find('span')), fEmail: T($('.field').eq(1).find('span')), fCompany: T($('.field').eq(2).find('span')), fMessage: T($('.field').eq(3).find('span')), send: T($('.form__send .btn')), privacy: T($('.form__send a')), done: T($('.form__done')) },
}));
push({ _id: 'page-contact', _type: 'contactPage', ...contactPage });

/* PRIVACY */
const privacyPage = pair('personvern', ($) => ({
  seo: seo($), tocLabel: $('.pv__toc').attr('aria-label'), title: T($('h1')), crumb: crumbs($).replace(/^.*\/\s*/, ''), lead: T($('.ph__lead')),
  sections: $('.pv__sec').map((_, s) => ({ id: $(s).attr('id'), heading: T($(s).find('h2')), body: PT($, $(s)) })).get(),
}));
privacyPage.sections.forEach(s => { s.body = { no: s.body.no.filter(b => true), en: s.body.en }; });
push({ _id: 'page-privacy', _type: 'privacyPage', ...privacyPage });

/* shared labels used by several templates */
const crumbHome = pair('tjenester', ($) => ({ home: T($('.ph__crumbs a').first()), meetTeam: undefined }));
const sample = pair('mats', ($) => ({ meetTeam: T($('.strip').parent().find('.kicker')), home: T($('.ph__crumbs a').first()), about: T($('.ph__crumbs a').eq(1)) }));
settings.ui.crumbHome = sample.home; // placeholder to be merged below
const sd = docs.find(d => d._id === 'siteSettings');
const curOf = (f, sel) => pair(f, $ => $(sel).first().attr('data-cursor'));
const cur = { meet: curOf('index', '.tunnel__copy .btn'), contact: curOf('index', '.nav .btn'), talk: curOf('index', '.badge'), top: curOf('index', '.totop'), profile: curOf('tjenester', '.cons a'), readMore: curOf('mats', '.tm__img'), drag: curOf('mats', '.strip'), read: curOf('nyheter', '.news-card'), send: curOf('kontakt', 'button[type=submit]'), articleProfile: curOf('nyheter-rekruttering', '.art-sign') };
const inner = pair('tjenester', ($) => {
  const cols = $('.footer__cols > div');
  const cities = ['Stavanger', 'Oslo', 'Fredrikstad', 'Hønefoss'];
  return { ui: {
    iFootAbout: T(cols.eq(0).find('h4')),
    iFootAboutUs: T(cols.eq(0).find('a').eq(0)), iFootServices: T(cols.eq(0).find('a').eq(1)), iFootContact: T(cols.eq(0).find('a').eq(2)), iFootPrivacy: T(cols.eq(0).find('a').eq(3)),
    addr: [1,2,3,4].map(i => T(cols.eq(i).find('h4'))),
    iLegal: T($('.footer__legal span')),
    marqueeA: T($('.marquee__row span').eq(0)), marqueeB: T($('.marquee__row span').eq(1)), marqueeAria: $('.marquee').attr('aria-label'),
    mbarMain: T($('.mbar__main')) } };
});
sd.offices.forEach((o, i) => (o.footerLabel = inner.ui.addr.map(x=>x)[i])); delete inner.ui.addr;
sd.cursor = cur;
sd.ui = { ...sd.ui, ...inner.ui, crumbHome: sample.home, crumbAbout: sample.about, meetTeam: sample.meetTeam };

/* B3: descriptive alt text. Empty alts from the prototype are filled per image (NO first, then EN); people = name + published role; logos = "[Company] logo". */
const ALT = {
  'Executive-Search.jpg': ['Rådgivere i samtale om et executive search-oppdrag', 'Advisers in conversation about an executive search assignment'],
  'Rekruttering.jpg': ['Rekrutteringssamtale mellom rådgiver og kandidat', 'Recruitment conversation between an adviser and a candidate'],
  'Organisasjonsutvikling.jpg': ['Ledergruppe i arbeidsøkt om organisasjonsutvikling', 'Leadership team in a working session on organisational development'],
  '222_te_teamagile-9399.webp': ['Kolleger som feirer sammen', 'Colleagues celebrating together'],
  'mitch-gaiser-qg8Gy0SZ1UA-unsplash.webp': ['Møte der en spesialist ansettes', 'A meeting about hiring a specialist'],
  'razvan-ciocan-DUNLSFRBNdc-unsplash.webp': ['Team som jobber med arbeidsgivermerkevare og HR-markedsføring', 'Team working on employer branding and HR marketing'],
  'marcello-smith-xo3BU-IkqcA-unsplash.webp': ['Lederutvikling i praksis: en leder i samtale', 'Leadership development in practice: a leader in conversation'],
  'andrzej-kryszpiniuk-GXT7AWP-03s-unsplash.webp': ['Kontorlokaler for rådgivere i Firstrate', 'Office space for Firstrate advisers'],
  'catalin-dragu-VOHg6WZeSJ8-unsplash.webp': ['Illustrasjonsbilde til artikkelen om rekruttering', 'Illustration for the article on recruitment'],
  'sander-weeteling-iGDg_f_mlWo-unsplash.webp': ['Kontaktbilde: møte mellom to personer', 'Contact page photo: a meeting between two people'],
  'Mats-og-Wendy.jpg': ['Mats Løstegård og Wendy Skjellnan, partnere i Firstrate', 'Mats Løstegård and Wendy Skjellnan, partners at Firstrate'],
  'Firstrate-bilde.jpg': ['Rådgiver i kundemøte', 'Adviser in a client meeting'],
};
const isEmptyAlt = a => !a || (typeof a === 'object' ? !(a.no || a.en) : !String(a).trim());
(function fillAlt(o, ctx) {
  if (Array.isArray(o)) return o.forEach(x => fillAlt(x, ctx));
  if (!o || typeof o !== 'object') return;
  if (o._type === 'person') ctx = o;
  for (const [k, v] of Object.entries(o)) {
    if (v && typeof v === 'object' && v._type === 'image' && v.localSrc) {
      const f = v.localSrc;
      if (ALT[f] && isEmptyAlt(v.alt)) v.alt = { no: ALT[f][0], en: ALT[f][1] };
      else if (ctx && k === 'image' && ctx.name && ctx.teamRole) {
        const cap = r => r.replace(/\b(\w)(\w*)/g, (m, a, b) => a.toUpperCase() + b);
        v.alt = { no: ctx.name.no + ', ' + ctx.teamRole.no, en: ctx.name.en + ', ' + ctx.teamRole.en };
      }
    } else fillAlt(v, ctx);
  }
})(docs, null);
import { applyContentUpdates } from './content-updates.mjs';
applyContentUpdates(docs);
/* strip undefined, write */
const strip = v => JSON.parse(JSON.stringify(v).replace(/\s*\\?\([^()"]*[Pp]rototype[^()"]*\)/g, '').replace(/talentaquisition/g, 'talentacquisition').replace(/Lee Harald Aas/g, 'Lee Harald'));
const out = strip(docs);
out.forEach(d => delete d._key);
// give array items keys
(function addKeys(o) { if (Array.isArray(o)) o.forEach(x => { if (x && typeof x === 'object' && !x._key && !Array.isArray(x) && x._type !== 'block') x._key = key(); addKeys(x); }); else if (o && typeof o === 'object') Object.values(o).forEach(addKeys); })(out);
out.forEach(d => delete d._key);
fs.mkdirSync('src/data', { recursive: true });
fs.writeFileSync('src/data/seed.json', JSON.stringify(out, null, 1));
fs.writeFileSync('src/data/seed.ndjson', out.map(d => JSON.stringify(d)).join('\n'));
console.log('docs:', out.length, out.map(d => d._type + ':' + d._id).join(', '));
