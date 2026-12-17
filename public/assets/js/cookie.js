/* Cookie banner + consent-gated analytics (GTM). Stores choice in localStorage. */
(() => {
  const KEY = 'fr-consent', el = document.querySelector('.cookie'); if (!el) return;
  const gtm = el.dataset.gtm;
  const load = () => {
    if (!gtm || window.__gtmLoaded) return; window.__gtmLoaded = true;
    window.dataLayer = window.dataLayer || []; window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtm.js?id=' + gtm; document.head.appendChild(s);
  };
  const v = localStorage.getItem(KEY);
  if (v === 'granted') load(); else if (!v) el.classList.add('is-open');
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-cookie]'); if (!b) return;
    const ok = b.dataset.cookie === 'accept'; localStorage.setItem(KEY, ok ? 'granted' : 'denied');
    el.classList.remove('is-open'); if (ok) load();
  });
})();
