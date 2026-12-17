/* Cookie banner + Google Consent Mode v2 + GTM.
   - Nothing loads unless a GTM container id is configured (PUBLIC_GTM_ID -> data-gtm on .cookie).
   - Consent defaults to "denied" for every storage type; the visitor's choice (localStorage "fr-consent") updates it. */
(() => {
  const KEY = 'fr-consent', el = document.querySelector('.cookie'); if (!el) return;
  const gtm = el.dataset.gtm;
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  const state = ok => { const v = ok ? 'granted' : 'denied'; return { ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v, functionality_storage: v, personalization_storage: v }; };
  const saved = localStorage.getItem(KEY);
  if (gtm) {
    gtag('consent', 'default', { ...state(false), security_storage: 'granted', wait_for_update: 500 });
    if (saved === 'granted') gtag('consent', 'update', state(true));
    if (!window.__gtmLoaded) {
      window.__gtmLoaded = true;
      window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
      const s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(gtm); document.head.appendChild(s);
    }
  }
  if (!saved) el.classList.add('is-open');
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-cookie]'); if (!b) return;
    const ok = b.dataset.cookie === 'accept'; localStorage.setItem(KEY, ok ? 'granted' : 'denied');
    el.classList.remove('is-open');
    if (gtm) gtag('consent', 'update', state(ok));
  });
})();
