
/* FIRSTRATE — internal pages · motion layer (GSAP 3.13 + ScrollTrigger + SplitText, Lenis) */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ok = typeof gsap !== 'undefined' && !reduce;
  root.classList.add(ok ? 'js' : 'reduced');
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  /* ---------- basic UI (works without GSAP) ---------- */
  const nav = $('#nav'), burger = $('.nav__burger'), menu = $('#mmenu'), mbar = $('.mbar');
  const setMenu = open => { if (!menu) return; menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); document.body.style.overflow = open ? 'hidden' : ''; };
  burger && burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  $$('#mmenu a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  let lastY = 0;
  const onScroll = y => {
    if (nav) { nav.classList.toggle('is-hidden', y > lastY + 2 && y > 400 && !(menu && menu.classList.contains('open'))); if (y < lastY - 2) nav.classList.remove('is-hidden'); }
    mbar && mbar.classList.toggle('is-on', y > innerHeight * .5);
    lastY = y;
  };
  $$('form[data-enquiry]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault(); let good = true;
    ['name', 'email'].forEach(n => {
      const el = f.elements[n]; if (!el) return;
      const bad = !el.value.trim() || (n === 'email' && !/^\S+@\S+\.\S+$/.test(el.value));
      el.classList.toggle('err', bad); if (bad) good = false;
    });
    if (!good) return;
    $('.form__done', f).hidden = false; $('.form__send', f).hidden = true;
  }));
  // drag-to-scroll strips
  $$('.strip').forEach(s => {
    let down = false, sx = 0, sl = 0;
    s.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; sx = e.clientX; sl = s.scrollLeft; s.style.scrollSnapType = 'none'; });
    addEventListener('pointerup', () => { if (down) { down = false; s.style.scrollSnapType = ''; } });
    s.addEventListener('pointermove', e => { if (down) s.scrollLeft = sl - (e.clientX - sx); });
  });

  if (!ok) { addEventListener('scroll', () => onScroll(scrollY), { passive: true }); const c = $('.curtain'); c && c.remove(); return; }

  gsap.registerPlugin(ScrollTrigger, SplitText);
  gsap.defaults({ ease: 'expo.out' });

  /* ---------- smooth scroll ---------- */
  let lenis = null;
  if (typeof Lenis !== 'undefined') {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true, easing: t => 1 - Math.pow(1 - t, 4) });
    lenis.on('scroll', e => { ScrollTrigger.update(); onScroll(e.scroll); });
    gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
  } else addEventListener('scroll', () => onScroll(scrollY), { passive: true });
  const go = (target, opts = {}) => lenis ? lenis.scrollTo(target, { offset: -90, duration: 1.4, ...opts }) : (typeof target === 'number' ? scrollTo(0, target) : target.scrollIntoView({ behavior: 'smooth' }));
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href'); if (id.length < 2) return;
    const t = $(id); if (!t) return; e.preventDefault(); go(t); history.replaceState(null, '', id);
  }));

  /* ---------- page transitions: a forest curtain ---------- */
  const curtain = $('.curtain');
  const enter = gsap.timeline();
  enter.to(curtain, { yPercent: -100, duration: 1, ease: 'expo.inOut', delay: .1 }).set(curtain, { display: 'none' });
  $$('a[href]').forEach(a => {
    const href = a.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || a.target === '_blank' || /^https?:/.test(href)) return;
    a.addEventListener('click', e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      gsap.set(curtain, { display: 'grid', yPercent: 100 });
      gsap.to(curtain, { yPercent: 0, duration: .7, ease: 'expo.inOut', onComplete: () => { location.href = href; } });
    });
  });
  addEventListener('pageshow', e => { if (e.persisted) gsap.set(curtain, { display: 'none' }); });

  /* ---------- cursor ---------- */
  if (matchMedia('(pointer: fine)').matches && $('.cursor')) {
    const cur = $('.cursor'), lab = $('.cursor__label');
    const qx = gsap.quickTo(cur, 'x', { duration: .45, ease: 'power3' }), qy = gsap.quickTo(cur, 'y', { duration: .45, ease: 'power3' });
    addEventListener('pointermove', e => { qx(e.clientX); qy(e.clientY); });
    $$('[data-cursor]').forEach(el => {
      el.addEventListener('pointerenter', () => { lab.textContent = el.dataset.cursor; cur.classList.add('is-label'); });
      el.addEventListener('pointerleave', () => cur.classList.remove('is-label'));
    });
    $$('.dark, .panel-dark, .ct__form, .mmenu').forEach(el => {
      el.addEventListener('pointerenter', () => cur.classList.add('is-light'));
      el.addEventListener('pointerleave', () => cur.classList.remove('is-light'));
    });
    $$('.nav__logo, .footer__mark').forEach(el => {
      el.addEventListener('pointerenter', () => cur.classList.add('is-mark'));
      el.addEventListener('pointerleave', () => cur.classList.remove('is-mark'));
    });
  }

  /* ---------- headline reveals ---------- */
  document.fonts.ready.then(() => {
    $$('[data-split]').forEach((h, i) => {
      const inHero = !!h.closest('.ph, .pf, .art-hero');
      SplitText.create(h, { type: 'lines', mask: 'lines', linesClass: 'split-line', autoSplit: true,
        onSplit: self => gsap.from(self.lines, { yPercent: 108, duration: 1.3, stagger: .09, delay: inHero ? .7 : 0,
          scrollTrigger: inHero ? null : { trigger: h, start: 'top 86%', once: true } }) });
    });
    ScrollTrigger.refresh();
  });
  gsap.from('.ph .kicker, .ph__row, .pf__role, .art-meta, .ph__crumbs', { opacity: 0, y: 20, duration: 1.1, stagger: .1, delay: .9 });

  /* ---------- word-by-word ink, scrubbed ---------- */
  $$('[data-ink]').forEach(p => {
    const words = p.textContent.trim().split(/\s+/);
    p.innerHTML = words.map(w => `<span class="ink-w">${w}</span>`).join(' ');
    const ws = $$('.ink-w', p);
    ScrollTrigger.create({ trigger: p, start: 'top 82%', end: 'bottom 45%', scrub: true,
      onUpdate: s => { const n = Math.round(s.progress * ws.length); ws.forEach((w, i) => w.classList.toggle('on', i < n)); } });
  });

  /* ---------- fade-ups ---------- */
  // elements already on screen at load reveal right after the curtain lifts; the rest on scroll
  let inView = 0;
  $$('.rv').forEach(el => {
    const show = (delay = 0) => gsap.to(el, { opacity: 1, y: 0, duration: 1.1, delay, overwrite: true });
    if (el.getBoundingClientRect().top < innerHeight * .92) show(.9 + inView++ * .1);
    else ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: () => show() });
  });

  /* ---------- hero media opens to full bleed ---------- */
  $$('.ph__media').forEach(m => {
    gsap.to(m, { clipPath: 'inset(0px 0px round 0px)', ease: 'none', scrollTrigger: { trigger: m, start: 'top 85%', end: 'top 12%', scrub: true } });
    gsap.fromTo($('img', m), { yPercent: -8 }, { yPercent: 4, ease: 'none', scrollTrigger: { trigger: m, start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from(m, { opacity: 0, y: 60, duration: 1.4, delay: 1 });
  });
  // image reveals + parallax inside rounded frames
  $$('[data-reveal]').forEach(el => {
    gsap.fromTo(el, { clipPath: 'inset(14% 0% 0% 0% round 20px)' }, { clipPath: 'inset(0% 0% 0% 0% round 20px)', duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    const img = $('img', el);
    img && gsap.fromTo(img, { yPercent: -9 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  /* ---------- sticky indexes follow the reader ---------- */
  const track = (sections, linkFor) => sections.forEach(sec => ScrollTrigger.create({ trigger: sec, start: 'top 45%', end: 'bottom 45%',
    onToggle: s => { const a = linkFor(sec); if (a && s.isActive) { a.parentElement.querySelectorAll('a').forEach(x => x.classList.remove('on')); a.classList.add('on');
      if (a.parentElement.scrollWidth > a.parentElement.clientWidth) a.parentElement.scrollTo({ left: a.offsetLeft - 20, behavior: 'smooth' }); } } }));
  track($$('.svc'), s => $(`.svc-index a[href="#${s.id}"]`));
  track($$('.pv__sec'), s => $(`.pv__toc a[href="#${s.id}"]`));

  /* ---------- article reading progress ---------- */
  const prog = $('.progress');
  prog && gsap.to(prog, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.art-body', start: 'top 70%', end: 'bottom bottom', scrub: true } });

  /* ---------- team cards & offices: staggered arrival ---------- */
  ScrollTrigger.batch('.tm, .office, .incl li', { start: 'top 90%', once: true,
    onEnter: b => gsap.fromTo(b, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1.1, stagger: .07, overwrite: true }) });

  /* ---------- footer wordmark rises ---------- */
  gsap.from('.footer__mark', { yPercent: 40, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.footer', start: 'top bottom', end: 'bottom bottom', scrub: true } });

  /* ---------- deep links (e.g. tjenester.html#rekruttering) ---------- */
  addEventListener('load', () => {
    ScrollTrigger.refresh();
    const __h = window.__frHash || location.hash;
    if (__h && $(__h)) setTimeout(() => go($(__h), { immediate: true }), 60);
  });
})();

