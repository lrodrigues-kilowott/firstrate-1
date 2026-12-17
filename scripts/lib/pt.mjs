// HTML -> Portable Text, and localisation merge helpers used by the seed builder.
let keyN = 0;
export const key = () => 'k' + (++keyN).toString(36);

export function inline($, node, marks, defs, out) {
  node.contents().each((_, n) => {
    if (n.type === 'text') {
      if (n.data.length) out.push({ _type: 'span', _key: key(), text: n.data, marks: [...marks] });
    } else if (n.type === 'tag') {
      const el = $(n);
      if (n.name === 'br') out.push({ _type: 'span', _key: key(), text: '\n', marks: [...marks] });
      else if (n.name === 'b' || n.name === 'strong') inline($, el, [...marks, 'strong'], defs, out);
      else if (n.name === 'i' || n.name === 'em') inline($, el, [...marks, 'em'], defs, out);
      else if (n.name === 'a') {
        const k = key();
        defs.push({ _key: k, _type: 'link', href: el.attr('href'), blank: el.attr('target') === '_blank' });
        inline($, el, [...marks, k], defs, out);
      } else inline($, el, marks, defs, out);
    }
  });
}

/** container: cheerio element whose children are p / ul / ol. */
export function toPT($, container) {
  const blocks = [];
  container.children().each((_, n) => {
    const el = $(n);
    const push = (node, extra) => {
      const children = [], markDefs = [];
      inline($, node, [], markDefs, children);
      blocks.push({ _type: 'block', _key: key(), style: 'normal', markDefs, children, ...extra });
    };
    if (n.name === 'p') push(el, { style: el.hasClass('lead') ? 'lead' : 'normal' });
    else if (n.name === 'ul' || n.name === 'ol')
      el.children('li').each((__, li) => push($(li), { listItem: n.name === 'ul' ? 'bullet' : 'number', level: 1 }));
  });
  return blocks;
}

const NONLOC = new Set(['href', 'page', 'anchor', 'url', 'localSrc', 'value', 'service', 'id', 'slug', 'type', 'person', 'style', 'blank', 'count', 'video', 'ref', 'tel', 'email', 'phone', 'n', 'order', 'cta', 'objectPosition', 'hasPage', 'publishedAt', 'teamOrder', 'author', 'homeCta', 'plain', 'variant', 'ctaService', 'vacanciesUrl', 'registerCvUrl', 'phoneLabel', 'siteUrl']);
const LISTKEYS = new Set(['roles', 'tags', 'ticks', 'choices', 'words', 'list', 'lines', 'items_s', 'phrases', 'areas', 'phases', 'phaseTexts', 'paras']);

const isBlocks = v => Array.isArray(v) && v.length && v[0] && v[0]._type === 'block';

/** merge a Norwegian and an English extraction of the same structure into localised fields */
export function merge(no, en, k = '') {
  if (no === undefined && en === undefined) return undefined;
  if (typeof no === 'string' || typeof en === 'string') {
    if (NONLOC.has(k)) { if (no !== en) throw new Error(`non-localised key "${k}" differs: ${no} / ${en}`); return no; }
    return { no, en };
  }
  if (typeof no === 'number' || typeof no === 'boolean') return no;
  if (isBlocks(no) || isBlocks(en)) return { no, en };
  if (Array.isArray(no)) {
    if (LISTKEYS.has(k)) return { no, en };
    if (no.length !== en.length) throw new Error(`array length differs at "${k}": ${no.length} vs ${en.length}`);
    return no.map((v, i) => merge(v, en[i], k));
  }
  if (no && typeof no === 'object') {
    const out = {};
    for (const kk of new Set([...Object.keys(no), ...Object.keys(en || {})])) {
      if (kk.startsWith('_')) { out[kk] = no[kk]; continue; }
      out[kk] = merge(no[kk], (en || {})[kk], kk);
    }
    return out;
  }
  return no;
}

/** "We help you hire the *right* *C-level* leaders." -> keep as markup string; helpers to build/parse */
export function marked($, el) {
  // spans .pw / .k  -> words with * around key words
  const parts = [];
  el.find('.pw').each((_, s) => { const t = $(s).text(); parts.push($(s).hasClass('k') ? `*${t}*` : t); });
  return parts.join(' ');
}
