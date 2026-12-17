/* Enquiry forms: POST to the endpoint configured in <meta name="fr-form-endpoint"> (e.g. Formspree, Zapier, HubSpot). */
(() => {
  const m = document.querySelector('meta[name="fr-form-endpoint"]'); const url = m && m.content; if (!url) return;
  document.querySelectorAll('form.form').forEach(f => f.addEventListener('submit', () => {
    const name = f.elements.name, email = f.elements.email;
    if (!name || !name.value.trim() || !email || !/^\S+@\S+\.\S+$/.test(email.value)) return;
    const data = Object.fromEntries(new FormData(f).entries()); data.page = location.href; data.lang = document.documentElement.lang;
    fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) }).catch(() => {});
  }));
})();
