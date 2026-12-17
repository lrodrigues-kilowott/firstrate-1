import { defineType, defineField, defineArrayMember } from 'sanity';
import { uiKeys, cursorKeys } from './uiKeys';

/* ---------- helpers ---------- */
const LANGS = [{ name: 'no', title: 'Norsk' }, { name: 'en', title: 'English' }];
const loc = (name, title, type = 'localeString', extra = {}) => defineField({ name, title, type, ...extra });
const str = (name, title, extra = {}) => defineField({ name, title, type: 'string', ...extra });
const link = (name = 'link') => defineField({ name, type: 'siteLink', title: 'Link' });

/* ---------- shared object types ---------- */
const localeString = defineType({ name: 'localeString', title: 'Text (NO / EN)', type: 'object', fields: LANGS.map(l => ({ name: l.name, title: l.title, type: 'string' })), options: { columns: 2 } });
const localeText = defineType({ name: 'localeText', title: 'Long text (NO / EN)', type: 'object', fields: LANGS.map(l => ({ name: l.name, title: l.title, type: 'text', rows: 3 })) });
const body = { type: 'array', of: [{ type: 'block', styles: [{ title: 'Normal', value: 'normal' }, { title: 'Lead paragraph', value: 'lead' }], lists: [{ title: 'Bullet', value: 'bullet' }, { title: 'Numbered', value: 'number' }], marks: { decorators: [{ title: 'Bold', value: 'strong' }, { title: 'Italic', value: 'em' }], annotations: [{ name: 'link', type: 'object', title: 'Link', fields: [
  { name: 'href', type: 'string', title: 'URL (external, mailto: or tel:)' },
  { name: 'page', type: 'string', title: 'Or internal page', options: { list: ['home', 'services', 'about', 'news', 'contact', 'privacy'] } },
  { name: 'person', type: 'string', title: 'Or person (slug)' }, { name: 'anchor', type: 'string', title: 'Anchor (#id)' }, { name: 'blank', type: 'boolean', title: 'Open in new tab' }] }] } }] };
const localeBlocks = defineType({ name: 'localeBlocks', title: 'Rich text (NO / EN)', type: 'object', fields: LANGS.map(l => ({ name: l.name, title: l.title, ...body })) });
const localeList = defineType({ name: 'localeList', title: 'List (NO / EN)', type: 'object', fields: LANGS.map(l => ({ name: l.name, title: l.title, type: 'array', of: [{ type: 'string' }] })) });
const richImage = defineType({ name: 'richImage', title: 'Image', type: 'image', options: { hotspot: true }, fields: [
  { name: 'alt', title: 'Alt text (NO / EN)', type: 'localeString' },
  { name: 'localSrc', title: 'Prototype file (seed only)', type: 'string', hidden: true },
  { name: 'objectPosition', title: 'CSS object-position', type: 'string' }] });
const siteLink = defineType({ name: 'siteLink', title: 'Link', type: 'object', fields: [
  { name: 'label', type: 'localeString' }, { name: 'page', type: 'string', options: { list: ['home', 'services', 'about', 'news', 'contact', 'privacy'] } },
  { name: 'anchor', type: 'string' }, { name: 'person', type: 'string', title: 'Person slug' }, { name: 'url', type: 'url', title: 'External URL' }] });
const seo = defineType({ name: 'seo', title: 'SEO', type: 'object', fields: [
  { name: 'title', title: 'Meta title', type: 'localeString' }, { name: 'description', title: 'Meta description', type: 'localeText' }, { name: 'ogImage', title: 'Share image', type: 'richImage' }] });
const chain = defineType({ name: 'chain', title: 'Find – Develop – Strengthen', type: 'object', fields: [
  loc('kicker', 'Kicker'), loc('heading', 'Heading'), loc('tag', 'Closing line'),
  { name: 'items', type: 'array', of: [{ type: 'object', fields: [str('n', 'Number'), loc('title', 'Title'), loc('text', 'Text'), str('page', 'Page'), str('anchor', 'Anchor'), loc('cursor', 'Cursor label')], preview: { select: { title: 'title.en' } } }] }] });
const faqItem = defineType({ name: 'titledItem', title: 'Item', type: 'object', fields: [loc('title', 'Title'), loc('text', 'Text', 'localeText')], preview: { select: { title: 'title.en', subtitle: 'text.en' } } });

const pageSeo = defineField({ name: 'seo', type: 'seo', title: 'SEO' });

/* ---------- documents ---------- */
const siteSettings = defineType({ name: 'siteSettings', title: 'Site settings', type: 'document', fields: [
  str('siteUrl', 'Site URL'), str('email', 'Primary email'), str('phone', 'Phone (tel: format, +47…)'), str('phoneLabel', 'Phone (display)'),
  defineField({ name: 'vacanciesUrl', type: 'url', title: 'Vacancies URL (Teamtailor)' }), defineField({ name: 'registerCvUrl', type: 'url', title: 'Register CV URL' }),
  defineField({ name: 'offices', type: 'array', of: [{ type: 'object', fields: [str('city', 'City'), str('company', 'Company / building'), str('street', 'Street address'), loc('footerLabel', 'Footer heading')], preview: { select: { title: 'city', subtitle: 'street' } } }] }),
  defineField({ name: 'menuServices', title: 'Mobile menu – services', type: 'array', of: [{ type: 'object', fields: [loc('label', 'Label'), str('anchor', 'Anchor on Services page')], preview: { select: { title: 'label.en' } } }] }),
  defineField({ name: 'footerServices', title: 'Footer – services', type: 'array', of: [{ type: 'object', fields: [loc('label', 'Label'), str('anchor', 'Anchor on Services page')], preview: { select: { title: 'label.en' } } }] }),
  defineField({ name: 'logos', title: 'Client logos ("Trusted by")', type: 'array', of: [{ type: 'richImage' }] }),
  defineField({ name: 'ui', title: 'Interface text (navigation, footer, labels)', type: 'object', options: { collapsible: true, collapsed: true }, fields: uiKeys.map(k => ({ name: k, type: 'localeString', title: k })) }),
  defineField({ name: 'cursor', title: 'Custom cursor labels', type: 'object', options: { collapsible: true, collapsed: true }, fields: cursorKeys.map(k => ({ name: k, type: 'localeString', title: k })) }),
] });

const person = defineType({ name: 'person', title: 'Person', type: 'document', orderings: [{ title: 'Order', name: 'order', by: [{ field: 'order', direction: 'asc' }] }], fields: [
  loc('name', 'Name'), defineField({ name: 'slug', type: 'slug', options: { source: 'name.en' }, validation: R => R.required() }),
  defineField({ name: 'order', title: 'Order on home page', type: 'number' }), defineField({ name: 'teamOrder', title: 'Order in team lists', type: 'number' }),
  defineField({ name: 'image', type: 'richImage' }), defineField({ name: 'hasPage', title: 'Has a profile page', type: 'boolean', initialValue: true }),
  loc('homeRole', 'Role (home page)'), loc('teamRole', 'Role (team lists)'), loc('profileRole', 'Role (profile heading)'),
  str('email', 'Email'), str('phone', 'Phone (tel:)'), str('phoneLabel', 'Phone (display)'),
  defineField({ name: 'homeCta', title: 'Home card link', type: 'string', options: { list: ['email', 'profile'] } }), loc('homeCtaLabel', 'Home card link label'), loc('readMore', 'Read more label'),
  loc('bioHeading', 'Bio heading (optional)'), loc('bio', 'Biography', 'localeBlocks'),
  loc('areasHeading', 'Service areas heading'), loc('areas', 'Service areas', 'localeList'),
  loc('contactHeading', 'Contact heading'),
  defineField({ name: 'contact', title: 'Contact rows', type: 'array', of: [{ type: 'object', fields: [loc('label', 'Label'), loc('text', 'Text'), str('url', 'URL'), str('page', 'Page'), str('anchor', 'Anchor'), defineField({ name: 'blank', type: 'boolean' })], preview: { select: { title: 'label.en', subtitle: 'text.en' } } }] }),
  defineField({ name: 'buttons', title: 'Profile buttons (optional)', type: 'array', of: [{ type: 'object', fields: [loc('label', 'Label'), str('page', 'Page'), str('anchor', 'Anchor'), str('variant', 'Variant'), loc('cursor', 'Cursor label')], preview: { select: { title: 'label.en' } } }] }),
  pageSeo,
], preview: { select: { title: 'name.en', subtitle: 'homeRole.en', media: 'image' } } });

const service = defineType({ name: 'service', title: 'Service', type: 'document', orderings: [{ title: 'Order', name: 'order', by: [{ field: 'order', direction: 'asc' }] }], fields: [
  loc('title', 'Title'), loc('menuLabel', 'Short label (menus)'), str('anchor', 'Anchor id (URL #…)'), defineField({ name: 'order', type: 'number' }),
  defineField({ name: 'image', type: 'richImage' }), loc('intro', 'Intro (first paragraph = lead)', 'localeBlocks'),
  loc('includesHeading', 'Heading above the list'), defineField({ name: 'plain', title: 'Plain bullet list (no bold titles)', type: 'boolean' }),
  defineField({ name: 'includes', title: 'The service includes', type: 'array', of: [{ type: 'titledItem' }] }),
  loc('afterIncludes', 'Closing paragraph (optional)', 'localeBlocks'),
  defineField({ name: 'sub', title: 'Sub-section (optional)', type: 'object', fields: [str('id', 'Anchor id'), loc('heading', 'Heading'), loc('body', 'Body', 'localeBlocks'), loc('listHeading', 'List heading'), defineField({ name: 'items', type: 'array', of: [{ type: 'localeString' }] })] }),
  loc('consultantsHeading', 'Consultants heading'),
  defineField({ name: 'consultants', type: 'array', of: [{ type: 'reference', to: [{ type: 'person' }] }] }),
  pageSeo,
], preview: { select: { title: 'title.en', media: 'image' } } });

const article = defineType({ name: 'article', title: 'Insight / news article', type: 'document', fields: [
  loc('title', 'Title'), defineField({ name: 'slug', title: 'Slug (Norwegian URL)', type: 'slug', options: { source: 'title.no' } }), str('slugEn', 'Slug (English URL)'),
  defineField({ name: 'publishedAt', type: 'date' }), defineField({ name: 'author', type: 'reference', to: [{ type: 'person' }] }),
  defineField({ name: 'cardImage', type: 'richImage' }), defineField({ name: 'heroImage', type: 'richImage' }),
  loc('writtenBy', '"Written by" label'), loc('metaDate', 'Date label in article'), loc('cardMeta', 'Card meta (unused)'), loc('readMore', 'Read more label'),
  loc('body', 'Body', 'localeBlocks'), pageSeo,
], preview: { select: { title: 'title.en', subtitle: 'publishedAt', media: 'cardImage' } } });

const single = (name, title, fields) => defineType({ name, title, type: 'document', fields: [...fields, pageSeo] });

const homePage = single('homePage', 'Home', [
  defineField({ name: 'tunnel', type: 'object', title: 'Opening photo tunnel', fields: [defineField({ name: 'images', type: 'array', of: [{ type: 'richImage' }] }), loc('label', 'Label'), loc('text', 'Text', 'localeText'), loc('buttonLabel', 'Button')] }),
  defineField({ name: 'hero', type: 'object', fields: [str('video', 'Background video base path (no extension; needs .mp4, .webm and -poster.webp)'), loc('lines', 'Headline lines', 'localeList'), loc('sub', 'Sub-headline')] }),
  loc('trustedBy', '"Trusted by" label'),
  defineField({ name: 'promise', title: 'Three promises', type: 'object', fields: [loc('title', 'Title'), defineField({ name: 'steps', type: 'array', of: [{ type: 'localeString' }] }),
    defineField({ name: 'acts', type: 'array', of: [{ type: 'object', fields: [loc('label', 'Label'), loc('heading', 'Heading (wrap highlighted words in *asterisks*)'), loc('sub', 'Text', 'localeText'), loc('linkLabel', 'Link label'), str('page', 'Page'), str('anchor', 'Anchor'), str('service', 'Pre-select service'), loc('cursor', 'Cursor label'),
      str('video', 'Video URL'), loc('seatLabel', 'Seat label'), loc('roles', 'Roles (rolling list)', 'localeList'), loc('tags', 'Tags', 'localeList'),
      loc('bridgeLabel', 'Bridge label'), loc('ticks', 'Timeline ticks', 'localeList'), loc('choices', 'Choices', 'localeList'), loc('commitLabel', 'Commitment label'), loc('commitValue', 'Commitment value'),
      defineField({ name: 'cards', type: 'array', of: [{ type: 'object', fields: [defineField({ name: 'image', type: 'richImage' }), str('n', 'Number'), loc('caption', 'Caption')] }] })], preview: { select: { title: 'label.en' } } }] })] }),
  loc('phaseTexts', 'Interim timeline sentences (one per tick, 4)', 'localeList'),
  defineField({ name: 'chain', type: 'chain' }),
  defineField({ name: 'match', title: 'The match (scroll film)', type: 'object', fields: [loc('aria', 'Accessible label'), loc('label', 'Label'), loc('sr', 'Screen-reader sentence'), loc('words', 'Word drum (wrap highlighted in *asterisks*)', 'localeList'),
    defineField({ name: 'notes', type: 'array', of: [{ type: 'titledItem' }] }), defineField({ name: 'photo', type: 'object', fields: [defineField({ name: 'image', type: 'richImage' }), loc('lines', 'Caption (2 lines)', 'localeList')] }), loc('ctaLabel', 'Button label'), str('ctaService', 'Pre-select service')] }),
  defineField({ name: 'moments', title: 'When clients call us', type: 'object', fields: [loc('label', 'Label'), loc('list', 'Moments', 'localeList'), defineField({ name: 'media', type: 'array', of: [{ type: 'object', fields: [str('video', 'Video URL'), defineField({ name: 'image', type: 'richImage' }), loc('caption', 'Caption')] }] })] }),
  defineField({ name: 'people', type: 'object', title: 'People heading', fields: [loc('lines', 'Heading (2 lines)', 'localeList')] }),
  defineField({ name: 'numbers', type: 'array', of: [{ type: 'object', fields: [str('value', 'Number'), loc('label', 'Label')], preview: { select: { title: 'value', subtitle: 'label.en' } } }] }),
  defineField({ name: 'marquee', type: 'object', fields: [loc('aria', 'Accessible label'), loc('phrases', 'Phrases (2)', 'localeList')] }),
  defineField({ name: 'contact', title: 'Enquiry section', type: 'object', fields: [loc('label', 'Label'), loc('heading', 'Heading'), loc('intro', 'Intro', 'localeText'), loc('legend', 'Service legend'),
    defineField({ name: 'services', type: 'array', of: [{ type: 'object', fields: [str('value', 'Value'), loc('label', 'Label')], preview: { select: { title: 'label.en' } } }] }),
    ...['fName', 'fCompany', 'fEmail', 'fPhone', 'fMessage', 'send', 'confidential', 'privacy', 'done'].map(k => loc(k, k))] }),
  loc('q', 'Search-bar question (animation)'),
]);
const servicesPage = single('servicesPage', 'Services page', [
  loc('kicker', 'Kicker'), loc('title', 'Title'), loc('crumb', 'Breadcrumb'), defineField({ name: 'heroImage', type: 'richImage' }), defineField({ name: 'chain', type: 'chain' }),
  defineField({ name: 'bigPicture', title: 'The bigger picture', type: 'object', fields: [loc('kicker', 'Kicker'), loc('heading', 'Heading'), loc('lead', 'Lead', 'localeText'), loc('subHeading', 'List heading'), defineField({ name: 'items', type: 'array', of: [{ type: 'titledItem' }] })] }),
  defineField({ name: 'why', title: 'Why choose Firstrate', type: 'object', fields: [loc('kicker', 'Kicker'), loc('heading', 'Heading'), loc('lead', 'Lead', 'localeText'), loc('paras', 'Paragraphs', 'localeList')] }),
  defineField({ name: 'statement', type: 'object', fields: [loc('kicker', 'Kicker'), loc('heading', 'Statement'), loc('buttonLabel', 'Button')] }),
]);
const aboutPage = single('aboutPage', 'About Firstrate', [
  loc('kicker', 'Kicker'), loc('title', 'Title'), loc('crumb', 'Breadcrumb'), defineField({ name: 'heroImage', type: 'richImage' }),
  defineField({ name: 'intro', type: 'object', fields: [loc('kicker', 'Kicker'), loc('lead', 'Lead', 'localeText'), loc('paras', 'Paragraphs', 'localeList')] }),
  defineField({ name: 'people', type: 'object', fields: [loc('kicker', 'Kicker'), loc('heading', 'Heading'), loc('text', 'Text', 'localeText')] }), loc('quote', 'Quote', 'localeText'),
]);
const newsPage = single('newsPage', 'Insights / News page', [loc('title', 'Title'), loc('crumb', 'Breadcrumb')]);
const contactPage = single('contactPage', 'Contact page', [loc('title', 'Title'), loc('crumb', 'Breadcrumb'), loc('lead', 'Intro', 'localeText'), defineField({ name: 'image', type: 'richImage' }),
  defineField({ name: 'form', type: 'object', fields: ['fName', 'fEmail', 'fCompany', 'fMessage', 'send', 'privacy', 'done'].map(k => loc(k, k)) })]);
const privacyPage = single('privacyPage', 'Privacy policy', [loc('title', 'Title'), loc('crumb', 'Breadcrumb'), loc('lead', 'Intro', 'localeText'), loc('tocLabel', 'Contents label'),
  defineField({ name: 'sections', type: 'array', of: [{ type: 'object', fields: [str('id', 'Anchor id'), loc('heading', 'Heading'), loc('body', 'Body', 'localeBlocks')], preview: { select: { title: 'heading.en' } } }] })]);

export const schemaTypes = [localeString, localeText, localeBlocks, localeList, richImage, siteLink, seo, chain, faqItem, siteSettings, person, service, article, homePage, servicesPage, aboutPage, newsPage, contactPage, privacyPage];
