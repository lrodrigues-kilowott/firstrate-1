/* Enquiry forms: POST to the endpoint configured in <meta name="fr-form-endpoint"> (e.g. Formspree, Zapier, HubSpot).
   dataLayer event "contact_form_submit" fires only after the endpoint answers OK, and carries the chosen interest areas only. */
(() => {
  const m = document.querySelector('meta[name="fr-form-endpoint"]'); const url = m && m.content; if (!url) return;
  document.querySelectorAll('form.form').forEach(f => f.addEventListener('submit', () => {
    const name = f.elements.name, email = f.elements.email;
    if (!name || !name.value.trim() || !email || !/^\S+@\S+\.\S+$/.test(email.value)) return;
    const fd = new FormData(f);
    const data = Object.fromEntries(fd.entries()); data.interests = fd.getAll('interest'); delete data.interest; data.page = location.href; data.lang = document.documentElement.lang;
    fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) })
      .then(r => { if (r.ok && window.frTrack) window.frTrack('contact_form_submit', { interest_areas: data.interests }); })
      .catch(() => {});
  }));
})();
