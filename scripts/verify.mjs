// Compares rendered Astro output (dist/) against the approved prototype, element by element.
import fs from 'node:fs';
import * as cheerio from 'cheerio';
const PAGE = { index: '', tjenester: 'tjenester', 'om-firstrate': 'om-firstrate', nyheter: 'nyheter', kontakt: 'kontakt', personvern: 'personvern' };
const ENP = { index: 'en', tjenester: 'en/services', 'om-firstrate': 'en/about-firstrate', nyheter: 'en/news', kontakt: 'en/contact', personvern: 'en/privacy' };
const PEOPLE = ['mats', 'linda', 'lee', 'christopher', 'martine', 'wendy', 'anne-may', 'monica'];
function urlFor(file, en) {
  const base = file.replace(/^en-/, '');
  if (PAGE[base] !== undefined) return '/' + (en ? ENP[base] : PAGE[base]) + ((en ? ENP[base] : PAGE[base]) ? '/' : '');
  if (PEOPLE.includes(base)) return (en ? '/en/about-firstrate/' : '/om-firstrate/') + base + '/';
  if (base === 'nyheter-rekruttering') return en ? '/en/news/recruitment/' : '/nyheter/rekruttering/';
}
const fixHref = (h) => {
  const m = h.match(/^(?:en-)?([\w-]+)\.html(?:#(.*))?$/);
  if (!m) return h;
  const isEn = h.startsWith('en-'); const u = urlFor((isEn ? 'en-' : '') + m[1], isEn);
  return u ? u + (m[2] ? '#' + m[2] : '') : h;
};
function canon(html, { proto, en }) {
  const $ = cheerio.load(html);
  $('script,style,noscript').remove(); $('.cookie').remove();
  const out = [];
  const walk = (n, d) => {
    if (n.type === 'text') { const t = n.data.replace(/ /g, ' ').replace(/\s+/g, ' ').trim(); if (t) out.push('  '.repeat(d) + '"' + t + '"'); return; }
    if (n.type !== 'tag') return;
    let attrs = { ...n.attribs };
    if (proto) {
      for (const k of ['href', 'src', 'data-src']) if (attrs[k]) {
        attrs[k] = attrs[k].replace(/@@IMG:assets\/img\/(.*?)@@/, (_, p) => '/assets/img/' + p);
        if (k === 'href') attrs[k] = fixHref(attrs[k]);
      }
    }
    delete attrs['data-astro-source-file']; 
    const a = Object.keys(attrs).sort().map(k => `${k}="${attrs[k]}"`).join(' ');
    out.push('  '.repeat(d) + '<' + n.name + (a ? ' ' + a : '') + '>');
    (n.children || []).forEach(c => walk(c, d + 1));
  };
  walk($('body')[0], 0);
  return out;
}
const files = fs.readdirSync('scripts/prototype').map(f => f.replace('.html', ''));
let total = 0;
const only = process.argv[2];
for (const f of files) {
  if (only && f !== only) continue;
  const en = f.startsWith('en-');
  const u = urlFor(f, en);
  const dist = fs.readFileSync('dist' + u + 'index.html', 'utf8');
  const a = canon(fs.readFileSync('scripts/prototype/' + f + '.html', 'utf8'), { proto: true, en });
  const b = canon(dist, { proto: false, en });
  fs.mkdirSync('.verify', { recursive: true });
  fs.writeFileSync(`.verify/${f}.proto.txt`, a.join('\n'));
  fs.writeFileSync(`.verify/${f}.dist.txt`, b.join('\n'));
  // simple diff count via LCS-free approach: compare as multisets in order
  let diffs = 0, i = 0, j = 0; const sample = [];
  while (i < a.length || j < b.length) {
    if (a[i] === b[j]) { i++; j++; continue; }
    diffs++;
    if (sample.length < 4) sample.push(`   proto: ${(a[i] || '∅').trim().slice(0, 140)}\n   dist : ${(b[j] || '∅').trim().slice(0, 140)}`);
    // resync: look ahead
    const ja = b.indexOf(a[i], j), ia = a.indexOf(b[j], i);
    if (ja !== -1 && (ia === -1 || ja - j <= ia - i)) j = ja; else if (ia !== -1) i = ia; else { i++; j++; }
  }
  total += diffs;
  console.log(`${f.padEnd(30)} ${diffs === 0 ? 'IDENTICAL' : diffs + ' diffs'}  (${a.length} nodes)`);
  sample.forEach(s => console.log(s));
}
console.log('TOTAL DIFFS', total);
