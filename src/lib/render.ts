import { linkHref, type Lang } from './routes';

export const esc = (s: string) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Portable Text -> HTML. `cls` adds classes to normal paragraphs (e.g. "rv"). Lead style maps to .lead */
export function ptHtml(blocks: any[] | undefined, lang: Lang, articles: any[] = [], opts: { p?: string; lead?: string; ink?: boolean } = {}): string {
  if (!blocks) return '';
  let out = '', list: string | null = null;
  const close = () => { if (list) { out += `</${list}>`; list = null; } };
  for (const b of blocks) {
    if (b._type !== 'block') continue;
    const defs = Object.fromEntries((b.markDefs || []).map((d: any) => [d._key, d]));
    const inner = (b.children || []).map((c: any) => {
      let s = esc(c.text).replace(/\n/g, '<br>');
      for (const m of c.marks || []) {
        if (m === 'strong') s = `<b>${s}</b>`;
        else if (m === 'em') s = `<em>${s}</em>`;
        else if (defs[m]) { const d = defs[m]; s = `<a href="${esc(linkHref(lang, d, articles))}"${d.blank ? ' target="_blank" rel="noopener"' : ''}>${s}</a>`; }
      }
      return s;
    }).join('');
    if (b.listItem) {
      const tag = b.listItem === 'number' ? 'ol' : 'ul';
      if (list !== tag) { close(); out += `<${tag}>`; list = tag; }
      out += `<li>${inner}</li>`;
    } else {
      close();
      if (b.style === 'lead') out += `<p class="lead${opts.lead ? ' ' + opts.lead : ''}"${opts.ink ? ' data-ink' : ''}>${inner}</p>`;
      else out += `<p${opts.p ? ` class="${opts.p}"` : ''}>${inner}</p>`;
    }
  }
  close();
  return out;
}

/** "We help *you* hire" -> <span class="pw">..</span> words, *x* = emphasised (.k) */
export const words = (s: string) => s.split(/\s+/).filter(Boolean).map(w => w.startsWith('*') && w.endsWith('*') ? `<span class="pw k">${esc(w.slice(1, -1))}</span>` : `<span class="pw">${esc(w)}</span>`).join(' ');
export const dateFmt = (iso: string) => { const [y, m, d] = iso.split('-'); return `${d}.${m}.${y}`; };
