
/* FIRSTRATE — prototype v3 · immersive motion layer
   GSAP 3.13 + ScrollTrigger + Lenis smooth scroll */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ok = typeof gsap !== 'undefined' && !reduce;
  root.classList.add(ok ? 'js' : 'reduced');
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  // easter egg for the curious
  console.log('%cfr%c  Firstrate — the right leadership changes everything.', 'background:#003328;color:#cbb68e;font:600 16px sans-serif;padding:4px 10px;border-radius:4px', 'color:#89795b;font:14px sans-serif');
  if (!(window.__frHash || location.hash)) scrollTo(0, 0);
  // client logos are in the HTML once; duplicate them here for the seamless marquee loop
  const track = $('.logos-strip__track');
  if (track) { const dup = document.createElement('span'); dup.style.display = 'contents'; dup.setAttribute('aria-hidden', 'true'); [...track.children].forEach(i => { const n = i.cloneNode(true); n.alt = ''; dup.appendChild(n); }); track.appendChild(dup); }
  const desktop = () => matchMedia('(min-width: 901px)').matches;
  const fine = matchMedia('(pointer: fine)').matches;

  /* ---------------- lazy video: load + play only near the viewport ---------------- */
  const vids = $$('video');
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) {
      if (v.dataset.src && !v.src) { v.src = v.dataset.src; }
      if (!reduce) v.play().catch(() => {});
    } else v.pause();
  }), { rootMargin: '300px 0px' });
  vids.forEach(v => io.observe(v));

  /* ---------------- mobile menu ---------------- */
  const burger = $('.nav__burger'), mmenu = $('#mmenu');
  const setMenu = open => { if (!mmenu) return; mmenu.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); document.body.style.overflow = open ? 'hidden' : ''; };
  burger && burger.addEventListener('click', () => setMenu(!mmenu.classList.contains('open')));
  $$('#mmenu a').forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* ---------------- basic UI ---------------- */
  const nav = $('#nav'), mbar = $('.mbar');
  let lastY = 0;
  const onScroll = y => {
    nav.classList.toggle('is-scrolled', y > 20);
    nav.classList.toggle('is-hidden', y > lastY + 2 && y > 500);
    if (y < lastY - 2) nav.classList.remove('is-hidden');
    mbar.classList.toggle('is-on', y > innerHeight * .6);
    lastY = y;
  };
  $$('[data-service]').forEach(b => b.addEventListener('click', () => {
    const r = $(`#enquiry input[value="${b.dataset.service}"]`); if (r) r.checked = true;
  }));
  $('#enquiry').addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target; let good = true;
    ['name', 'email'].forEach(n => {
      const el = f.elements[n];
      const bad = !el.value.trim() || (n === 'email' && !/^\S+@\S+\.\S+$/.test(el.value));
      el.classList.toggle('err', bad); if (bad) good = false;
    });
    if (!good) return;
    $('.form__done', f).hidden = false; $('.form__send', f).hidden = true;
  });

  if (!ok) {
    addEventListener('scroll', () => onScroll(scrollY), { passive: true });
    $$('.w').forEach(w => w.classList.add('ink'));
    $$('.caps__list a').forEach(a => a.classList.add('on'));
    return;
  }

  gsap.defaults({ ease: 'expo.out' });
  root.style.overflow = 'hidden'; // scroll stays locked until the scroll layer (ScrollTrigger + Lenis) is ready

  /* ---------------- Lenis smooth scroll (created in initScenes, once the scroll layer has loaded) ---------------- */
  let lenis = null, loaderDone = false;
  const startLenis = () => {
    if (typeof Lenis !== 'undefined') {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true, easing: t => 1 - Math.pow(1 - t, 4) });
      window.__lenis = lenis;
      lenis.on('scroll', e => { ScrollTrigger.update(); onScroll(e.scroll); });
      gsap.ticker.add(t => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
      if (!loaderDone) lenis.stop();
    } else addEventListener('scroll', () => onScroll(scrollY), { passive: true });
    root.style.overflow = '';
  };

  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href'); if (id.length < 2) return;
    const t = $(id); if (!t) return;
    e.preventDefault();
    lenis ? lenis.scrollTo(t, { offset: -70, duration: 1.6 }) : t.scrollIntoView({ behavior: 'smooth' });
  }));

  /* ---------------- custom cursor (ref 1 "Play reel" / ref 2 labels) ---------------- */
  if (fine) {
    const cur = $('.cursor'), lab = $('.cursor__label');
    const qx = gsap.quickTo(cur, 'x', { duration: .45, ease: 'power3' }), qy = gsap.quickTo(cur, 'y', { duration: .45, ease: 'power3' });
    addEventListener('pointermove', e => { qx(e.clientX); qy(e.clientY); });
    $$('[data-cursor]').forEach(el => {
      el.addEventListener('pointerenter', () => { lab.textContent = el.dataset.cursor; cur.classList.add('is-label'); });
      el.addEventListener('pointerleave', () => cur.classList.remove('is-label'));
    });
    // easter egg: over the logo, the cursor becomes the "fr" mark
    $$('.nav__logo, .footer__mark').forEach(el => {
      el.addEventListener('pointerenter', () => cur.classList.add('is-mark'));
      el.addEventListener('pointerleave', () => cur.classList.remove('is-mark'));
    });
    $$('.moments, .contact__box, .panel').forEach(el => {
      el.addEventListener('pointerenter', () => cur.classList.add('is-light'));
      el.addEventListener('pointerleave', () => cur.classList.remove('is-light'));
    });

  }

  /* ---------------- loader → hero intro ---------------- */
  gsap.set('.hero2__l > span', { yPercent: 110 });
  gsap.set(['.hero2__sub', '.nav', '.badge'], { opacity: 0, y: 16 });
  gsap.set('.hero2', { scale: 1.08 });

  const loadTl = gsap.timeline();
  loadTl.to('.loader__bar i', { scaleX: 1, duration: 1.1, ease: 'power2.inOut' })
    .to('.loader img', { opacity: 0, y: -10, duration: .4 }, '-=.1')
    .to('.loader', { yPercent: -100, duration: 1.1, ease: 'expo.inOut' }, '-=.15')
    .add(() => { $('.loader').style.display = 'none'; loaderDone = true; lenis && lenis.start(); })
    .to('.hero2', { scale: 1, duration: 2.2, ease: 'expo.out' }, '-=.9')
    .to('.hero2__l > span', { yPercent: 0, duration: 1.4, stagger: .12 }, '-=2')
    .to('.hero2__sub', { opacity: .9, y: 0, duration: 1.1 }, '-=1')
    .to(['.nav', '.badge'], { opacity: 1, y: 0, duration: 1, stagger: .1 }, '-=.9');

  /* Everything below needs ScrollTrigger and Lenis. Those two scripts (and the scene set-up, which is the heaviest work on the page)
     are loaded only after the loader and the hero intro have started, so the first paint and the hero text are not held up behind them. */
  const initScenes = () => {
  gsap.registerPlugin(ScrollTrigger);
  startLenis();

  /* =====================================================================
     OPENING SCROLL (v4 reference): the colour field dissolves into cream,
     then photographs pop in small + blurred near the vanishing point and
     fly toward the viewer past the edges (true 3D: perspective + translateZ),
     while the statement fades in among them and greys out at the end.
     ===================================================================== */
  const mm = gsap.matchMedia();
  mm.add({ desktop: '(min-width: 761px)', mobile: '(max-width: 760px)' }, ctx => {
    const mob = ctx.conditions.mobile;
    const tns = $$('.tn');
    // [x vw, y vh, width vw, height/width] — scattered around the centre, never on it
    const L = mob
      ? [[-22,-16,30,1.25],[20,-22,34,.75],[-24,18,28,1.25],[22,14,26,1.25],[-6,-30,34,.72],[8,28,28,1.25],[-30,-2,24,1.25],[26,-34,30,.72],[-16,32,24,1.25],[30,4,26,1.25],[12,-8,30,.85],[-28,-28,22,1.25],[24,32,32,.75],[-10,12,28,.85]]
      : [[-24,-14,11,1.25],[22,-18,15,.75],[-30,16,12,1.25],[28,12,10,1.25],[-7,-28,16,.7],[10,26,11,1.25],[-40,-3,10,1.25],[34,-30,14,.7],[-18,30,10,1.25],[40,4,11,1.25],[15,-7,12,.85],[-34,-26,9,1.25],[30,30,15,.75],[-13,12,12,.85]];
    tns.forEach((el, i) => {
      const [x, y, w, r] = L[i % L.length];
      gsap.set(el, { width: w + 'vw', height: w * r + 'vw', xPercent: -50, yPercent: -50,
        x: () => x * innerWidth / 100, y: () => y * innerHeight / 100, z: -2600, opacity: 0, filter: 'blur(10px)' });
    });
    gsap.set('.tunnel__copy', { xPercent: -50, yPercent: -50, x: 0, opacity: 0, y: 30 });

    // depth order: far photos sit behind the statement, near ones pass in front of it
    const depth = () => tns.forEach(el => { el.style.zIndex = gsap.getProperty(el, 'z') > 0 ? 30 : 10; });
    const tl = gsap.timeline({ defaults: { ease: 'none' }, onUpdate: depth,
      scrollTrigger: { trigger: '.intro', start: 'top top', end: mob ? '+=320%' : '+=400%', pin: '.intro__stage', scrub: 1, invalidateOnRefresh: true } });

    // 1 · colour field dissolves into cream
    tl.to('.hero2__content', { y: -60, opacity: 0, duration: .08, ease: 'power1.in' }, 0)
      .to('.hero2', { opacity: 0, scale: 1.04, duration: .12, ease: 'power1.inOut' }, .02);

    // 2 · photographs pop in and fly past
    // Each photo: fades in far away → sharpens → accelerates toward the viewer,
    // drifts further outward, and fades out as it passes the camera, so every
    // photo has fully left the frame before the section releases.
    const S = .1, STEP = .045, D = .34;
    tns.forEach((el, i) => {
      const s = S + i * STEP;
      const [x, y] = L[i % L.length];
      tl.to(el, { opacity: 1, duration: D * .16 }, s)
        .to(el, { filter: 'blur(0px)', duration: D * .45, ease: 'power1.out' }, s)
        .to(el, { z: 820, duration: D, ease: 'power1.in' }, s)
        .to(el, { x: () => x * innerWidth / 100 * 1.6, y: () => y * innerHeight / 100 * 1.6, duration: D * .45, ease: 'power1.in' }, s + D * .55)
        .to(el, { opacity: 0, duration: D * .22, ease: 'power1.in' }, s + D * .78)
        .set(el, { visibility: 'hidden' }, s + D);
    });

    // 3 · the statement arrives among them, then greys out once the last photo has gone
    const end = S + (tns.length - 1) * STEP + D;
    tl.to('.tunnel__copy', { opacity: 1, y: 0, duration: .08, ease: 'power2.out' }, .3)
      .to('.tunnel__copy', { opacity: .25, duration: .08 }, end - .04)
      .to({}, { duration: .06 }, end);
  });

  /* =====================================================================
     THREE PROMISES — one pinned scene, three acts.
     Act 1: the statement inks in word by word while a role slot rolls to "Chief Executive Officer".
     Act 2: an interim timeline fills from Day 1 to "Your decision" — no permanent commitment.
     Act 3: three cards pop up in sequence, stacked: leadership thinking, development, coaching.
     ===================================================================== */
  mm.add('(min-width: 901px)', () => {
    const acts = $$('.act'), steps = $$('.promise__steps li'), bars = $$('.promise__steps b');
    const actWords = acts.map(a => $$('.pw', a));
    const roles = $$('.seat__roles li'), rolesList = $('.seat__roles');
    const fill = $('.bridge__fill'), dot = $('.bridge__dot'), phaseT = $('.bridge__phase span'), phaseB = $('.bridge__phase b'), choices = $$('.bridge__choices span');
    const cards = $$('.fan__card');
    const I18N = JSON.parse(document.getElementById("home-i18n").textContent);
    const phases = I18N.phases;
    let lastPhase = -1;

    gsap.set(acts.slice(1), { autoAlpha: 0 });
    gsap.set(choices, { autoAlpha: 0, y: 10 });
    const clamp = v => Math.max(0, Math.min(1, v));

    const render = P => {                       // P runs 0 → 3 across the scene
      const a = Math.min(2, Math.floor(P)), l = P - a;
      steps.forEach((s, i) => s.classList.toggle('on', i <= a));
      bars.forEach((b, i) => gsap.set(b, { scaleX: clamp(P - i) }));
      actWords.forEach((ws, i) => {             // ink the statement during the first 55% of its act
        const k = i < a ? 1 : i > a ? 0 : clamp(l / .55);
        const n = Math.round(k * ws.length);
        ws.forEach((w, j) => w.classList.toggle('on', j < n));
      });
      // act 1 — role slot
      const r0 = clamp(P / .8) * (roles.length - 1), ri = Math.round(r0);
      gsap.set(rolesList, { y: -(r0 - 1) * roles[0].offsetHeight });
      roles.forEach((li, j) => li.classList.toggle('on', j === ri));
      // act 2 — interim bridge
      const b = clamp((P - 1) / .8);
      gsap.set(fill, { scaleX: b }); gsap.set(dot, { left: b * 100 + '%' });
      const ph = Math.min(3, Math.floor(b * 3.999));
      if (ph !== lastPhase) { lastPhase = ph; phaseT.textContent = phases[ph][0]; phaseB.textContent = phases[ph][1]; gsap.fromTo(phaseB, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: .4, ease: 'power2.out', overwrite: true }); }
      choices.forEach((c, j) => gsap.to(c, { autoAlpha: b > .85 ? 1 : 0, y: b > .85 ? 0 : 10, duration: .4, delay: b > .85 ? j * .08 : 0, overwrite: true }));
      // act 3 — original fanned layout; the cards pop in one after another, each overlapping the previous
      const fin = [{ x: -95, y: -50, r: -5, dy: 14, s: 1 }, { x: -50, y: -56, r: 0, dy: 0, s: 1.04 }, { x: -5, y: -50, r: 5, dy: 14, s: 1 }];
      cards.forEach((c, i) => {
        const e = gsap.parseEase('power3.out')(clamp((P - 2.05 - i * .26) / .2));
        const f = fin[i];
        gsap.set(c, { zIndex: i + 1, autoAlpha: e, xPercent: f.x, yPercent: f.y, rotate: f.r * e, y: f.dy * e + (1 - e) * 40, scale: f.s * (.88 + .12 * e) });
      });
    };

    const tl = gsap.timeline({
      defaults: { ease: 'power2.inOut' },
      onUpdate: () => render(tl.progress() * 3),
      scrollTrigger: { trigger: '.promise', start: 'top top', end: () => '+=' + innerHeight * 4.2, pin: '.promise__stage', scrub: 1.1, invalidateOnRefresh: true }
    });
    tl.to({}, { duration: 3 }, 0);              // timeline spans 0 → 3
    [0, 1].forEach(i => {                       // hand-off between acts
      const out = acts[i], inn = acts[i + 1], at = i + .86;
      tl.to($('.act__text', out), { y: -60, autoAlpha: 0, duration: .14 }, at)
        .to($('.act__viz', out), { scale: .9, autoAlpha: 0, duration: .14 }, at)
        .set(out, { autoAlpha: 0 }, at + .14)
        .set(inn, { autoAlpha: 1 }, at + .02)
        .fromTo($('.act__text', inn), { y: 70, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .14 }, at + .04)
        .fromTo($('.act__viz', inn), { scale: 1.08, autoAlpha: 0, clipPath: 'inset(18% 0% 0% 0% round 22px)' }, { scale: 1, autoAlpha: 1, clipPath: 'inset(0% 0% 0% 0% round 22px)', duration: .16 }, at + .04);
    });
    render(0);
    return () => { gsap.set([...acts, '.act__text', '.act__viz', ...cards, rolesList, choices], { clearProps: 'all' }); };
  });
  mm.add('(max-width: 900px)', () => {
    $$('.act').forEach(a => gsap.from($$('.act__text > *, .act__viz', a), { y: 40, opacity: 0, duration: 1, stagger: .08, scrollTrigger: { trigger: a, start: 'top 80%', once: true } }));
    $$('.seat__roles li').forEach((li, j, all) => li.classList.toggle('on', j === all.length - 1));
    gsap.set('.seat__roles', { y: () => -($$('.seat__roles li').length - 2) * $('.seat__roles li').offsetHeight });
  });

  /* =====================================================================
     THE MATCH — a scroll-driven film (motion reference v5)
     1 word drum · 2 search bar · 3 notifications · 4 photo cut · 5 logo reveal
     ===================================================================== */
  (() => {
    if (!$('.mf')) return;
    const words = $$('.mf-drum__words li'), n = words.length;
    const q = JSON.parse(document.getElementById("home-i18n").textContent).q;
    const qEl = $('.mf-search__q'), pill = $('.mf-search__pill');
    const st = { c: 0, t: 0 };
    // Words sit on a tilted drum: the active one is sharp beside the arrow, neighbours curve away,
    // blur and fade. For smoothness, nothing is re-rasterised while scrolling: each word carries a
    // sharp copy and a pre-blurred copy (static filter, painted once) and we only move them and
    // cross-fade their opacity — transform + opacity stay on the GPU compositor.
    const layers = words.map(w => {
      const t = w.textContent;
      w.innerHTML = `<span class="w-s">${t}</span><span class="w-b" aria-hidden="true">${t}</span>`;
      return { s: w.firstChild, b: w.lastChild, on: false };
    });
    let size = 0, lh = 0, R = 0;
    const measureDrum = () => { size = parseFloat(getComputedStyle(words[0]).fontSize); lh = size * 1.1; R = lh * 3.4; };
    measureDrum(); addEventListener('resize', () => { measureDrum(); drawDrum(); });
    const drawDrum = () => {
      const c = st.c;                                   // continuous — scrub + Lenis provide the easing
      words.forEach((w, i) => {
        const d = i - c, ad = Math.abs(d);
        if (ad > 4.2) { if (w.style.opacity !== '0') w.style.opacity = '0'; return; }   // off the drum: skip work
        const ang = d * 16, rad = ang * Math.PI / 180;
        const x = ad * size * .08 + ad * ad * size * .05;
        w.style.transform = `translate3d(${x.toFixed(1)}px,${(Math.sin(rad) * R).toFixed(1)}px,${((Math.cos(rad) - 1) * R).toFixed(1)}px) rotateX(${(-ang).toFixed(2)}deg) rotateZ(${(-d * 2.5).toFixed(2)}deg)`;
        w.style.opacity = Math.max(0, 1 - ad * .2).toFixed(3);
        const k = Math.min(1, ad / 1.1);                // 0 = sharp, 1 = fully blurred
        layers[i].s.style.opacity = (1 - k).toFixed(3);
        layers[i].b.style.opacity = k.toFixed(3);
        const on = ad < .5;
        if (on !== layers[i].on) { layers[i].on = on; w.classList.toggle('on', on); }
      });
    };
    const typeIt = () => { qEl.textContent = q.slice(0, Math.round(st.t * q.length)); };
    drawDrum();

    const nts = $$('.nt'), pieces = $$('.mf-mark__svg path');
    const tl = gsap.timeline({ defaults: { ease: 'power2.out' },
      scrollTrigger: { trigger: '.mf', start: 'top top', end: () => '+=' + innerHeight * 7, pin: '.mf__stage', scrub: 1, invalidateOnRefresh: true } });
    tl.to(st, { c: n - 1, duration: 4, ease: 'none', onUpdate: drawDrum }, 0)
      .to('.mf-drum', { opacity: 0, scale: .92, duration: .35, ease: 'power2.in' }, 4.05)
      // 2 · a dot grows into a search bar and the client's question types itself
      .to(pill, { opacity: 1, scale: 1, duration: .25, ease: 'back.out(2)' }, 4.35)
      .to(pill, { width: () => Math.min(640, innerWidth * .86), duration: .4, ease: 'power3.inOut' }, 4.6)
      .to(st, { t: 1, duration: 1, ease: 'none', onUpdate: typeIt }, 5)
      .to(pill, { y: -60, opacity: 0, scale: .9, duration: .3, ease: 'power2.in' }, 6.1);
    // 3 · the search, told as notifications
    nts.forEach((el, i) => tl.to(el, { opacity: 1, y: 0, scale: 1, duration: .3, ease: 'back.out(1.4)' }, 6.3 + i * .42));
    tl.to(nts, { y: -40, opacity: 0, duration: .3, stagger: .04, ease: 'power2.in' }, 8.2)
      // 4 · hard cut to the photograph
      .to('.mf-photo', { opacity: 1, duration: .05 }, 8.35)
      .to('.mf-photo', { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: .6, ease: 'power3.inOut' }, 8.35)
      .to('.mf-photo img', { scale: 1, duration: .9 }, 8.35)
      .from('.mf-photo figcaption', { y: 40, opacity: 0, duration: .3 }, 8.75)
      .to('.mf-photo', { opacity: 0, duration: .3 }, 9.45)
      // 5 · the mark assembles, the cursor clicks it, the wordmark lands
      .fromTo(pieces[1], { opacity: 0, y: -60 }, { opacity: 1, y: 0, duration: .3, ease: 'power3.out' }, 9.6)
      .fromTo(pieces[0], { opacity: 0, x: -80 }, { opacity: 1, x: 0, duration: .3, ease: 'power3.out' }, 9.72)
      .fromTo(pieces[2], { opacity: 0, x: 80 }, { opacity: 1, x: 0, duration: .3, ease: 'power3.out' }, 9.82)
      .fromTo('.mf-cursor', { opacity: 0, x: 60, y: 60 }, { opacity: 1, x: 0, y: 0, duration: .25 }, 10)
      .to('.mf-cursor', { scale: .82, duration: .06, yoyo: true, repeat: 1, transformOrigin: '0% 0%' }, 10.27)
      .to('.mf-mark', { scale: 1.08, duration: .08, yoyo: true, repeat: 1 }, 10.27)
      .to(['.mf-word', '.mf-cta'], { opacity: 1, y: 0, duration: .25, stagger: .08 }, 10.35)
      .to({}, { duration: .4 });
  })();

  /* ---------------- moments: slot list + synced media (ref 3) ---------------- */
  mm.add('(min-width: 901px)', () => {
    const sec = $('.moments'), list = $('.moments__list'), items = $$('li', list);
    const wrap = $('.moments__listwrap'), media = $('.moments__media'), col = $('.moments__col'), figs = $$('figure', col);
    const n = items.length, gap = 16;
    let H = 0, MH = 0, ys = [];
    const measure = () => {
      MH = media.clientHeight; figs.forEach(f => f.style.height = MH + 'px');
      H = wrap.clientHeight;
      ys = items.map(li => H / 2 - (li.offsetTop + li.offsetHeight / 2));
    };
    measure();
    const setActive = i => items.forEach((li, k) => li.classList.toggle('on', k === i));
    gsap.set(list, { y: ys[0] }); setActive(0);
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut', duration: 1 },
      scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + (n - 1) * innerHeight * .75, pin: true, scrub: .8,
        snap: { snapTo: 1 / (n - 1), duration: .5, ease: 'power2.inOut' },
        invalidateOnRefresh: true, onRefreshInit: measure,
        onUpdate: s => setActive(Math.round(s.progress * (n - 1))) } });
    for (let i = 1; i < n; i++) {
      tl.to(list, { y: () => ys[i] }, i - 1).to(col, { y: () => -i * (MH + gap) }, i - 1);
    }
    gsap.from('.moments__box', { scale: .94, borderRadius: 60, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'top top', scrub: true } });
  });

  /* ---------------- people: horizontal scroll ---------------- */
  mm.add('(min-width: 901px)', () => {
    const sec = $('.people'), track = $('.people__track'), count = $('.people__count b'), bar = $('.people__bar i');
    const n = $$('.person', track).length;
    const dist = () => Math.max(0, track.scrollWidth - innerWidth);
    gsap.to(track, { x: () => -dist(), ease: 'none',
      scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: .8, invalidateOnRefresh: true,
        onUpdate: s => { count.textContent = String(Math.min(n, Math.round(s.progress * (n - 1)) + 1)).padStart(2, '0'); bar.style.transform = `scaleX(${Math.max(1 / n, s.progress)})`; } } });
    gsap.from('.person', { y: 80, opacity: 0, duration: 1.3, stagger: .07, scrollTrigger: { trigger: sec, start: 'top 75%', once: true } });
  });
  gsap.from('.people__h', { y: 60, opacity: 0, duration: 1.3, scrollTrigger: { trigger: '.people', start: 'top 80%', once: true } });

  /* ---------------- numbers ---------------- */
  $$('[data-count]').forEach(b => {
    const end = +b.dataset.count, o = { v: end > 100 ? end - 25 : 0 };
    gsap.to(o, { v: end, duration: 2, ease: 'power3.out', onUpdate: () => b.textContent = Math.round(o.v), scrollTrigger: { trigger: b, start: 'top 88%', once: true } });
  });

  /* ---------------- contact + footer ---------------- */
  gsap.from('.contact__box', { y: 80, scale: .96, opacity: 0, duration: 1.4, scrollTrigger: { trigger: '.contact', start: 'top 85%', once: true } });
  gsap.from('.footer__mark', { yPercent: 40, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.footer', start: 'top bottom', end: 'bottom bottom', scrub: true } });

  /* ---------------- active nav pill ---------------- */
  ['services', 'match', 'moments', 'people'].forEach(id => ScrollTrigger.create({ trigger: '#' + id, start: 'top 50%', end: 'bottom 50%',
    onToggle: s => { const a = $(`.nav__links a[href="#${id}"]`); a && a.classList.toggle('is-active', s.isActive); } }));

  ScrollTrigger.refresh();
  document.fonts.ready.then(() => ScrollTrigger.refresh());
  };

  const V = (document.currentScript && new URL(document.currentScript.src).search) || '';
  const loadJs = src => new Promise(res => { const el = document.createElement('script'); el.src = src + V; el.onload = el.onerror = res; document.body.appendChild(el); });
  const boot = () => Promise.all([loadJs('/assets/vendor/ScrollTrigger.min.js'), loadJs('/assets/vendor/lenis.min.js')]).then(() => {
    if (typeof ScrollTrigger === 'undefined') { root.style.overflow = ''; addEventListener('scroll', () => onScroll(scrollY), { passive: true }); return; }
    initScenes();
    // deep link (e.g. /#contact): the browser scrolled before the pinned scenes existed, so go to the target again now the layout is final
    if (location.hash.length > 1) {
      let t = null; try { t = $(location.hash); } catch (e) {}
      if (t) requestAnimationFrame(() => { ScrollTrigger.refresh(); lenis && lenis.resize(); lenis ? lenis.scrollTo(t, { immediate: true, force: true }) : t.scrollIntoView(); });
    }
  });
  // deep links need the scenes straight away; otherwise start while the loader bar is still filling, so the scenes are ready when the loader leaves
  (window.__frHash || location.hash) ? boot() : gsap.delayedCall(1.4, boot);

})();

