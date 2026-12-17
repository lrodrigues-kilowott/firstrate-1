/* Conversion events pushed to the GTM dataLayer. No personal data is ever included (no names, e-mail addresses or phone numbers). */
(() => {
  const dl = window.dataLayer = window.dataLayer || [];
  const lang = document.documentElement.lang || '';
  const push = (event, extra) => dl.push(Object.assign({ event, page_language: lang, page_path: location.pathname }, extra || {}));
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
    const href = a.getAttribute('href') || '';
    if (/^mailto:/i.test(href)) return push('email_click');
    if (/^tel:/i.test(href)) return push('phone_click');
    let host = ''; try { host = new URL(a.href, location.href).hostname; } catch (_) {}
    if (/(^|\.)recman\.no$/i.test(host)) return push('cv_register_click', { link_host: host });
    if (/(^|\.)teamtailor\.com$/i.test(host)) return push('jobs_click', { link_host: host });
  }, true);
  window.frTrack = push;
})();
