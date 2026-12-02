/* Recoder Health Solutions · Karla Hernandez
   Small, dependency-free helpers. Everything degrades gracefully if this file fails to load.
   (Language switching itself lives in lang.js; the text here is the English / Spanish for messages
   that are created by script rather than written in the HTML.) */
(() => {
  'use strict';

  /* ------------------------------------------------------------------
     SETTINGS: the only things you need to touch
     ------------------------------------------------------------------ */
  // To get contact-form messages delivered straight to your inbox (instead of opening an email
  // draft), create a free form at formspree.io (or similar) and paste its URL here, e.g.
  //   const FORM_ENDPOINT = 'https://formspree.io/f/abcdwxyz';
  const FORM_ENDPOINT = '';
  const EMAIL = 'recoderhealth@gmail.com';
  const PHONE_DISPLAY = '832-366-4080';

  // The "Request a free quote" pop-up. It opens by itself a few seconds after a page loads, on every
  // page that uses this file (the home page and the blog). Its entries go the same way as the contact form.
  //   enabled       false switches it off everywhere
  //   delaySeconds  how long after the page has loaded
  //   quietDays     once a visitor has seen it, it stays away this many days
  //   desktop       'center' = in the middle with the page dimmed behind it
  //                 'corner' = a card in the bottom right corner, the page stays usable
  // On phones it is always a small panel at the bottom; the form opens when the visitor taps it.
  // A visitor who has sent a form or booked a call never gets it again (remembered in their own browser).
  const QUOTE_POPUP = { enabled: true, delaySeconds: 6, quietDays: 7, desktop: 'center' };
  const SITE_ROOT = document.currentScript ? new URL('.', document.currentScript.src).href : '';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- Text made by script (English / Español) ---------------- */
  const TEXT = {
    en: {
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      announceSpecial: 'Life changes? You may qualify for a Special Enrollment Period. Let’s check.',   // Jan 1 – Sep 30
      announceSoon: 'Marketplace Open Enrollment begins Nov 1. Book your free consultation early.',       // Oct 1 – Oct 31
      announceOpen: 'Open Enrollment is underway. Book a free call before your deadline.',                // Nov 1 – Dec 31
      formNeed: 'Please add your name and a valid email so Karla can reply.',
      sending: 'Sending…',
      sent: 'Thank you! Your message is on its way, and Karla will be in touch soon.',
      failed: 'That didn’t go through. Opening an email draft instead.',
      draftOpening: `Opening your email app. If nothing opens, email ${EMAIL} or call ${PHONE_DISPLAY}.`,
      subject: (name) => `Website inquiry from ${name}`,
      labels: { name: 'Name', phone: 'Phone', email: 'Email', topic: 'Interested in', language: 'Preferred language', consent: 'Agreed to be contacted', source: 'Sent from' },
      langName: 'English',
      // Quote pop-up. DRAFT WORDING: Karla, the title, the consent sentence and the Spanish are yours to approve.
      quote: {
        title: 'Request a <em>free</em> quote',
        lede: 'Leave your details and I’ll get back to you. No cost and no pressure.',
        first: 'First name',
        last: 'Last name',
        phone: 'Phone',
        email: 'Email',
        consent: 'I agree that Karla Hernandez of Recoder Health Solutions may contact me about my request by phone, text message or email.',
        send: 'Send request',
        start: 'Start my request',
        privacy: 'Privacy',
        close: 'Close',
        need: 'Please add a phone number with area code and a valid email so Karla can reach you.',
        needConsent: 'Please tick the box so Karla may contact you.',
        subject: (name) => (name ? `Quote request from ${name}` : 'Quote request from the website'),
        source: 'Quote pop-up'
      }
    },
    es: {
      menuOpen: 'Abrir menú',
      menuClose: 'Cerrar menú',
      announceSpecial: '¿Cambios en su vida? Podría calificar para un Período Especial de Inscripción. Revisémoslo.',
      announceSoon: 'La Inscripción Abierta del Marketplace comienza el 1 de nov. Reserve su consulta gratis con tiempo.',
      announceOpen: 'La Inscripción Abierta está en marcha. Reserve una llamada gratis antes de su fecha límite.',
      formNeed: 'Por favor, agregue su nombre y un correo electrónico válido para que Karla pueda responderle.',
      sending: 'Enviando…',
      sent: '¡Gracias! Su mensaje va en camino y Karla se comunicará con usted pronto.',
      failed: 'No se pudo enviar. Abriremos un borrador de correo en su lugar.',
      draftOpening: `Abriendo su aplicación de correo. Si no se abre, escriba a ${EMAIL} o llame al ${PHONE_DISPLAY}.`,
      subject: (name) => `Mensaje desde el sitio web de ${name}`,
      labels: { name: 'Nombre', phone: 'Teléfono', email: 'Correo', topic: 'Interesado(a) en', language: 'Idioma preferido', consent: 'Aceptó ser contactado(a)', source: 'Enviado desde' },
      langName: 'Español',
      quote: {
        title: 'Solicite una cotización <em>gratis</em>',
        lede: 'Déjeme sus datos y me comunicaré con usted. Sin costo y sin presión.',
        first: 'Nombre',
        last: 'Apellido',
        phone: 'Teléfono',
        email: 'Correo electrónico',
        consent: 'Acepto que Karla Hernandez, de Recoder Health Solutions, me contacte sobre mi solicitud por teléfono, mensaje de texto o correo electrónico.',
        send: 'Enviar solicitud',
        start: 'Iniciar mi solicitud',
        privacy: 'Privacidad',
        close: 'Cerrar',
        need: 'Por favor, agregue un teléfono con código de área y un correo electrónico válido para que Karla pueda comunicarse con usted.',
        needConsent: 'Por favor, marque la casilla para que Karla pueda contactarle.',
        subject: (name) => (name ? `Solicitud de cotización de ${name}` : 'Solicitud de cotización desde el sitio web'),
        source: 'Ventana de cotización'
      }
    }
  };
  const lang = () => (window.RHS_LANG ? window.RHS_LANG.get() : 'en');
  const tx = () => TEXT[lang()] || TEXT.en;

  /* ---------------- Footer year ---------------- */
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  /* ---------------- Seasonal announcement bar ----------------
     Swaps the message depending on the date so the site never looks stale.   */
  const renderAnnounce = () => {
    const el = $('#announceText');
    if (!el) return;
    const now = new Date();
    const day = (now.getMonth() + 1) * 100 + now.getDate();   // Oct 15 -> 1015
    const t = tx();
    el.textContent = day >= 1101 ? t.announceOpen : day >= 1001 ? t.announceSoon : t.announceSpecial;
  };
  renderAnnounce();

  /* ---------------- Header: scrolled state + mobile menu ---------------- */
  const header = $('.site-header');
  const onScroll = () => header && header.classList.toggle('scrolled', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const toggle = $('#navToggle');
  const menuLabel = () => {
    if (toggle) toggle.setAttribute('aria-label', toggle.getAttribute('aria-expanded') === 'true' ? tx().menuClose : tx().menuOpen);
  };
  const setMenu = (open) => {
    if (!header || !toggle) return;
    header.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    menuLabel();
  };
  if (toggle) {
    menuLabel();
    toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
    $$('#nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('click', (e) => { if (header && !header.contains(e.target)) setMenu(false); });
  }

  /* ---------------- Scroll reveal (with stagger inside grids) ---------------- */
  $$('[data-stagger]').forEach((group) => {
    $$('.reveal', group).forEach((el, i) => el.style.setProperty('--rd', `${i * 0.09}s`));
  });
  const revealEls = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
  }

  /* ---------------- Current-section highlight in the nav ---------------- */
  (() => {
    if (!('IntersectionObserver' in window)) return;
    const links = new Map($$('#nav a[href^="#"]').map((a) => [a.getAttribute('href').slice(1), a]));
    const sections = [...links.keys()].map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        const a = links.get(en.target.id);
        if (a && en.isIntersecting) { links.forEach((l) => l.classList.remove('is-current')); a.classList.add('is-current'); }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => io.observe(s));
  })();

  /* ---------------- Gentle parallax on the hero (desktop, pointer only) ---------------- */
  (() => {
    const visual = $('.hero-visual');
    if (!visual || reduceMotion || !window.matchMedia('(hover: hover) and (min-width: 961px)').matches) return;
    const layers = $$('[data-depth]', visual);
    let raf = 0;
    visual.closest('.hero').addEventListener('pointermove', (e) => {
      const r = visual.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) / r.width;
      const y = (e.clientY - (r.top + r.height / 2)) / r.height;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => layers.forEach((l) => {
        const k = parseFloat(l.dataset.depth);
        l.style.translate = `${(x * k).toFixed(1)}px ${(y * k).toFixed(1)}px`;
      }));
    });
  })();

  /* ---------------- Contact tabs (Book a call / Send a message) ---------------- */
  const tabs = $$('.tab');
  const panels = { schedule: $('#panel-schedule'), message: $('#panel-message') };
  const selectTab = (name, focus = false) => {
    tabs.forEach((t) => {
      const on = t.dataset.tab === name;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      if (on && focus) t.focus();
    });
    Object.entries(panels).forEach(([k, p]) => { if (p) p.hidden = k !== name; });
    if (name === 'schedule') loadCalendly();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => selectTab(t.dataset.tab));
    t.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        selectTab(tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length].dataset.tab, true);
      }
    });
  });
  // Any link with data-tab (e.g. "Book a free call") jumps to the contact section on that tab.
  $$('a[data-tab]').forEach((a) => a.addEventListener('click', () => selectTab(a.dataset.tab)));

  /* ---------------- Calendly (loaded only when the contact area is near) ---------------- */
  let calendlyLoaded = false;
  function loadCalendly() {
    if (calendlyLoaded) return;
    calendlyLoaded = true;
    const s = document.createElement('script');
    s.src = 'https://assets.calendly.com/assets/external/widget.js';
    s.async = true;
    document.head.appendChild(s);
  }
  const contact = $('#contact');
  if (contact && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { loadCalendly(); io.disconnect(); }
    }, { rootMargin: '900px 0px' });
    io.observe(contact);
  } else if (contact) {
    loadCalendly();
  }   // pages without the contact section (blog) never load Calendly

  /* ---------------- What this site remembers in the visitor's own browser ----------------
     Only two things besides the language: that a form was sent (or a call booked), and when the quote
     pop-up was last shown. Nothing leaves the browser.                                              */
  const SENT_KEY = 'rhs-form-sent';
  const SEEN_KEY = 'rhs-quote-seen';
  const recall = (key) => { try { return localStorage.getItem(key); } catch (e) { return null; } };
  const remember = (key, value) => { try { localStorage.setItem(key, value); return true; } catch (e) { return false; } };
  const markSent = () => remember(SENT_KEY, '1');

  // A call booked in the Calendly calendar counts as "already in touch" too.
  window.addEventListener('message', (e) => {
    if (e.origin === 'https://calendly.com' && e.data && e.data.event === 'calendly.event_scheduled') markSent();
  });

  /* ---------------- Sending an entry (the contact form and the quote pop-up share this) ----------------
     With FORM_ENDPOINT set, the entry is posted there. Without it, or when the post fails, the visitor's
     own email app opens with the entry written out and addressed to EMAIL.
     Returns 'sent' (posted) or 'draft' (email draft opened).                                          */
  const sendEntry = async ({ data, subject, lines, say, button }) => {
    const openEmailDraft = () => {
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
      say(tx().draftOpening);
      markSent();
      return 'draft';
    };

    if (!FORM_ENDPOINT) return openEmailDraft();

    button.disabled = true;
    say(tx().sending);
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error(String(res.status));
      markSent();
      return 'sent';
    } catch (err) {
      say(tx().failed, true);
      return openEmailDraft();
    } finally {
      button.disabled = false;
    }
  };

  /* ---------------- Contact form ---------------- */
  const form = $('#contactForm');
  const status = $('#formStatus');
  if (form) {
    const say = (text, isError = false) => {
      status.textContent = text;
      status.classList.toggle('error', isError);
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      say('');
      if (form.elements.website && form.elements.website.value) return;       // honeypot: bots only

      const data = Object.fromEntries(new FormData(form).entries());
      delete data.website;
      data.language = tx().langName;           // lets Karla see which language the visitor was reading

      let ok = true;
      ['name', 'email'].forEach((n) => {
        const input = form.elements[n];
        const bad = !input.value.trim() || (n === 'email' && !input.checkValidity());
        input.closest('.field').classList.toggle('invalid', bad);
        if (bad && ok) { input.focus(); ok = false; }
      });
      if (!ok) { say(tx().formNeed, true); return; }

      const t = tx();
      const outcome = await sendEntry({
        data,
        subject: t.subject(data.name),
        lines: [
          `${t.labels.name}: ${data.name}`,
          `${t.labels.phone}: ${data.phone || '-'}`,
          `${t.labels.email}: ${data.email}`,
          `${t.labels.topic}: ${data.topic}`,
          `${t.labels.language}: ${data.language}`,
          '',
          data.message || ''
        ],
        say,
        button: form.querySelector('button[type="submit"]')
      });
      if (outcome === 'sent') { form.reset(); say(tx().sent); }
    });

    form.addEventListener('input', (e) => {
      const f = e.target.closest('.field');
      if (f) f.classList.remove('invalid');
    });
  }

  /* ---------------- Quote pop-up ----------------
     Built here rather than in the HTML, so every page gets it without carrying a copy.
     Settings: QUOTE_POPUP at the top of this file. Wording: the "quote" blocks in TEXT.          */
  (() => {
    const works = typeof document.createElement('dialog').showModal === 'function';
    // If the browser can't remember that it was shown, it would nag on every page: leave it off.
    if (!QUOTE_POPUP.enabled || !works || !remember('rhs-probe', '1')) return;
    try { localStorage.removeItem('rhs-probe'); } catch (e) { /* nothing to tidy */ }

    const due = () => {
      if (recall(SENT_KEY)) return false;
      const seen = Number(recall(SEEN_KEY)) || 0;
      return Date.now() - seen >= QUOTE_POPUP.quietDays * 86400000;
    };
    if (!due()) return;

    const X = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><line x1="5" y1="5" x2="19" y2="19"/><line x1="19" y1="5" x2="5" y2="19"/></svg>';
    const ARROW = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>';
    const isPhone = () => window.matchMedia('(max-width: 680px)').matches;
    let dialog = null;
    let teaser = null;
    let modal = true;

    // Write (or refresh) every piece of text in the current language.
    const fill = (root) => {
      const q = tx().quote;
      $$('[data-q]', root).forEach((el) => {
        if (el.dataset.q === 'title') el.innerHTML = q.title; else el.textContent = q[el.dataset.q];
      });
      $$('[data-q-label]', root).forEach((el) => el.setAttribute('aria-label', q[el.dataset.qLabel]));
      $$('[data-q-thanks]', root).forEach((el) => { el.textContent = tx().sent; });
    };

    const buildDialog = () => {
      const d = document.createElement('dialog');
      d.className = 'quote-dialog';
      d.setAttribute('aria-labelledby', 'quoteTitle');
      d.innerHTML = `
        <div class="quote-head">
          <img src="${SITE_ROOT}assets/logo-medallion-sm.png" alt="" width="46" height="46">
          <h2 id="quoteTitle" data-q="title" tabindex="-1"></h2>
          <p data-q="lede"></p>
          <button type="button" class="quote-close" data-q-label="close" data-q-close>${X}</button>
        </div>
        <form class="form quote-form" novalidate>
          <div class="field-row quote-names">
            <label class="field"><span data-q="first"></span><input type="text" name="first_name" autocomplete="given-name"></label>
            <label class="field"><span data-q="last"></span><input type="text" name="last_name" autocomplete="family-name"></label>
          </div>
          <div class="field-row">
            <label class="field"><span><span data-q="phone"></span> <b aria-hidden="true">*</b></span><input type="tel" name="phone" autocomplete="tel" inputmode="tel" required></label>
            <label class="field"><span><span data-q="email"></span> <b aria-hidden="true">*</b></span><input type="email" name="email" autocomplete="email" required></label>
          </div>
          <label class="quote-consent"><input type="checkbox" name="consent" required><span data-q="consent"></span></label>
          <div class="hp" aria-hidden="true"><label>Leave this empty <input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
          <button class="btn btn-gold btn-lg btn-block" type="submit"><span data-q="send"></span> ${ARROW}</button>
          <p class="form-status" role="status" aria-live="polite"></p>
          <p class="form-fine"><a href="${SITE_ROOT}privacy.html" data-q="privacy"></a></p>
        </form>
        <div class="quote-done" hidden>
          <p role="status" data-q-thanks></p>
          <button type="button" class="btn btn-dark" data-q-close><span data-q="close"></span></button>
        </div>`;

      const f = $('form', d);
      const note = $('.form-status', d);
      const say = (text, isError = false) => {
        note.textContent = text;
        note.classList.toggle('error', isError);
      };

      f.addEventListener('submit', async (e) => {
        e.preventDefault();
        say('');
        if (f.elements.website.value) return;                    // honeypot: bots only

        const t = tx();
        const q = t.quote;
        const val = (n) => f.elements[n].value.trim();
        const bad = {
          phone: val('phone').replace(/\D/g, '').length < 10,
          email: !val('email') || !f.elements.email.checkValidity()
        };
        let firstBad = null;
        ['phone', 'email'].forEach((n) => {
          f.elements[n].closest('.field').classList.toggle('invalid', bad[n]);
          if (bad[n] && !firstBad) firstBad = f.elements[n];
        });
        if (firstBad) { firstBad.focus(); say(q.need, true); return; }

        const box = f.elements.consent;
        box.closest('.quote-consent').classList.toggle('invalid', !box.checked);
        if (!box.checked) { box.focus(); say(q.needConsent, true); return; }

        const name = [val('first_name'), val('last_name')].filter(Boolean).join(' ');
        const data = {
          name,
          first_name: val('first_name'),
          last_name: val('last_name'),
          phone: val('phone'),
          email: val('email'),
          consent: q.consent,                                    // the exact sentence the visitor ticked
          language: t.langName,
          source: `${q.source} (${location.pathname})`
        };
        const outcome = await sendEntry({
          data,
          subject: q.subject(name),
          lines: [
            `${t.labels.name}: ${name || '-'}`,
            `${t.labels.phone}: ${data.phone}`,
            `${t.labels.email}: ${data.email}`,
            `${t.labels.language}: ${data.language}`,
            `${t.labels.consent}: ${data.consent}`,
            `${t.labels.source}: ${data.source}`
          ],
          say,
          button: f.querySelector('button[type="submit"]')
        });
        if (outcome === 'sent') {
          f.hidden = true;
          $('.quote-done', d).hidden = false;
          fill(d);
        }
      });

      f.addEventListener('input', (e) => {
        const w = e.target.closest('.field, .quote-consent');
        if (w) w.classList.remove('invalid');
      });

      // Ways out: the X, the Close button, Esc, and a click on the dimmed page around it.
      $$('[data-q-close]', d).forEach((b) => b.addEventListener('click', () => d.close()));
      const outside = (e) => {
        const r = d.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      d.addEventListener('pointerdown', (e) => { pressedOutside = e.target === d && outside(e); });
      d.addEventListener('click', (e) => { if (modal && pressedOutside && e.target === d && outside(e)) d.close(); });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && d.open && !modal) d.close(); });

      document.body.appendChild(d);
      return d;
    };

    const openDialog = (asModal) => {
      if (!dialog) dialog = buildDialog();
      if (dialog.open) return;
      modal = asModal;
      fill(dialog);
      dialog.classList.toggle('is-corner', !modal);
      if (modal) dialog.showModal(); else dialog.show();
      $('h2', dialog).focus({ preventScroll: true });            // read out the title; no keyboard pops up on phones
    };

    const closeTeaser = () => {
      if (!teaser) return;
      const old = teaser;
      teaser = null;
      old.classList.remove('is-in');
      setTimeout(() => old.remove(), 700);
    };

    const openTeaser = () => {
      const a = document.createElement('aside');
      a.className = 'quote-teaser';
      a.setAttribute('aria-labelledby', 'quoteTeaserTitle');
      a.innerHTML = `
        <button type="button" class="quote-close" data-q-label="close" data-q-close>${X}</button>
        <h2 id="quoteTeaserTitle" data-q="title"></h2>
        <p data-q="lede"></p>
        <button type="button" class="btn btn-gold btn-block" data-q-start><span data-q="start"></span> ${ARROW}</button>`;
      $('[data-q-close]', a).addEventListener('click', closeTeaser);
      $('[data-q-start]', a).addEventListener('click', () => { closeTeaser(); openDialog(true); });
      fill(a);
      document.body.appendChild(a);
      teaser = a;
      requestAnimationFrame(() => requestAnimationFrame(() => a.classList.add('is-in')));
    };

    // Don't interrupt: a hidden tab, an open menu, someone typing, or someone already at the contact section.
    const busy = () => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || '');
      const r = contact ? contact.getBoundingClientRect() : null;
      const atContact = !!r && r.top < window.innerHeight && r.bottom > 0;
      return document.hidden || typing || atContact || (header && header.classList.contains('nav-open')) || !!$('dialog[open]');
    };

    let tries = 0;
    const appear = () => {
      if (!due()) return;                                        // sent a form, or saw it in another tab, meanwhile
      if (busy()) { if (++tries < 12) setTimeout(appear, 5000); return; }
      remember(SEEN_KEY, String(Date.now()));
      if (isPhone()) openTeaser(); else openDialog(QUOTE_POPUP.desktop !== 'corner');
    };
    setTimeout(appear, QUOTE_POPUP.delaySeconds * 1000);

    window.addEventListener('langchange', () => {
      if (teaser) fill(teaser);
      if (dialog) {
        fill(dialog);
        const note = $('.form-status', dialog);
        note.textContent = '';
        note.classList.remove('error');
      }
    });
  })();

  /* ---------------- Language change: refresh the text this script owns ---------------- */
  window.addEventListener('langchange', () => {
    renderAnnounce();
    menuLabel();
    if (status) { status.textContent = ''; status.classList.remove('error'); }
  });
})();
