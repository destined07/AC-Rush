/* AC-Rush effect layer: blue motion system + 3D language scene. Motion-off safe. */
(() => {
  'use strict';
  const d = document, html = d.documentElement;
  const $ = (s, c = d) => c.querySelector(s);
  const $$ = (s, c = d) => [...c.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const RM = matchMedia('(prefers-reduced-motion: reduce)');
  const FINE = matchMedia('(hover: hover) and (pointer: fine)');
  const reduced = () => RM.matches;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  let pageGo = null;

  html.classList.add('fx-ok');
  if (FINE.matches) html.classList.add('fx-tilt-on');

  /* ---------------- Injected chrome ---------------- */
  function injectChrome() {
    const prog = d.createElement('div');
    prog.className = 'scroll-progress';
    prog.setAttribute('aria-hidden', 'true');
    prog.innerHTML = '<span></span>';
    d.body.append(prog);

    const top = d.createElement('button');
    top.type = 'button';
    top.className = 'to-top';
    top.setAttribute('aria-label', 'Back to top');
    top.innerHTML = `
      <svg class="to-top-ring" viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="46"/><circle class="to-top-fill" cx="50" cy="50" r="46" pathLength="100"/>
      </svg>
      <svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 19V5M5 12l7-7 7 7"/>
      </svg>`;
    d.body.append(top);

    const dlg = d.createElement('dialog');
    dlg.className = 'palette';
    dlg.id = 'palette';
    dlg.setAttribute('aria-label', 'Command palette');
    dlg.innerHTML = `
      <div class="palette-search">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>
        </svg>
        <input id="palette-input" type="text" placeholder="Jump to a page or run a command..." autocomplete="off" spellcheck="false">
        <kbd>ESC</kbd>
      </div>
      <ul class="palette-list" id="palette-list" role="listbox"></ul>
      <div class="palette-foot">
        <span><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
        <span><kbd>↵</kbd> select</span>
        <span><kbd>⌘K</kbd> toggle</span>
      </div>`;
    d.body.append(dlg);
  }

  /* ---------------- Butter scroll ---------------- */
  const scroller = (() => {
    let target = window.scrollY, current = window.scrollY, raf = 0, active = false;
    const maxY = () => Math.max(0, d.documentElement.scrollHeight - innerHeight);
    function step() {
      raf = 0;
      const diff = target - current;
      if (Math.abs(diff) < 0.4) { current = target; window.scrollTo(0, current); active = false; return; }
      current += diff * 0.12;
      window.scrollTo(0, current);
      raf = requestAnimationFrame(step);
    }
    function to(y, instant) {
      target = clamp(y, 0, maxY());
      if (instant || reduced()) { current = target; window.scrollTo(0, target); return; }
      if (!active) { active = true; current = window.scrollY; raf = requestAnimationFrame(step); }
    }
    function sync() { if (!active) { target = current = window.scrollY; } }
    function nativeScroll(targetEl) {
      if (!targetEl || !targetEl.closest) return false;
      if (targetEl.closest('input, textarea, select, pre, code, [contenteditable="true"], .palette, dialog, [data-native-scroll], .modal-content, .output')) return true;
      let el = targetEl;
      while (el && el !== d.body && el !== d.documentElement) {
        if (el.scrollHeight > el.clientHeight + 2) {
          const oy = getComputedStyle(el).overflowY;
          if (oy === 'auto' || oy === 'scroll') return true;
        }
        el = el.parentElement;
      }
      return false;
    }
    addEventListener('wheel', e => {
      if (reduced() || e.ctrlKey) return;
      if (nativeScroll(e.target)) return;
      if (Math.abs(e.deltaY) < 1 && Math.abs(e.deltaX) < 1) return;
      e.preventDefault();
      const unit = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? innerHeight : 1;
      if (!active) current = window.scrollY;
      target = clamp(target + e.deltaY * unit, 0, maxY());
      if (!raf) raf = requestAnimationFrame(step);
      active = true;
    }, { passive: false });
    addEventListener('scroll', sync, { passive: true });
    addEventListener('resize', sync, { passive: true });
    addEventListener('keydown', e => {
      if (['PageDown', 'PageUp', 'Home', 'End', ' '].includes(e.key)) {
        if (e.target.closest && e.target.closest('input, textarea, select, [contenteditable]')) return;
        active = false;
      }
    });
    return { to, sync };
  })();

  function anchorOffset(id) {
    if (id === '#hero') return 0;
    if (id === '#problemsContainer' || id === '#problems') {
      const filter = $('.filters');
      if (filter) {
        const cs = getComputedStyle(filter);
        if (cs.position === 'sticky') {
          return (parseFloat(cs.top) || 0) + filter.offsetHeight + 10;
        }
      }
      return 20;
    }
    return 84;
  }

  function anchors() {
    d.addEventListener('click', e => {
      const a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href');
      if (!id || id === '#') return;
      let t;
      try { t = d.querySelector(id); } catch (_) { return; }
      if (!t) return;
      e.preventDefault();
      const top = t.getBoundingClientRect().top + scrollY - anchorOffset(id);
      scroller.to(top);
      history.replaceState(null, '', id);
    });
  }

  function initialHash() {
    const id = location.hash;
    if (!id || id === '#') return;
    let t;
    try { t = d.querySelector(id); } catch (_) { return; }
    if (!t) return;
    const jump = () => {
      const top = t.getBoundingClientRect().top + scrollY - anchorOffset(id);
      scroller.to(top, true);
    };
    if (id === '#problemsContainer' || id === '#problems') {
      let tries = 0;
      const timer = setInterval(() => {
        tries++;
        if (d.querySelector('#problemsContainer .problem-card, #problemsContainer .empty-state') || tries > 60) {
          clearInterval(timer);
          jump();
        }
      }, 50);
    } else {
      requestAnimationFrame(jump);
    }
  }

  /* ---------------- Page transitions ---------------- */
  function buildVeil(sub = 'loading next screen') {
    const veil = d.createElement('div');
    veil.className = 'page-veil';
    veil.setAttribute('aria-hidden', 'true');
    const letters = [...'AC-RUSH'].map((ch, i) =>
      `<span data-ch="${ch}" style="--i:${i}">${ch}</span>`
    ).join('');
    veil.innerHTML = `
      <span class="pv-half pv-top"></span>
      <span class="pv-half pv-bottom"></span>
      <span class="pv-glow"></span>
      <div class="pv-center">
        <div class="pv-logo">${letters}</div>
        <div class="pv-sub"><i></i>${sub}</div>
        <div class="pv-bar"><i></i></div>
      </div>`;
    return veil;
  }

  function pageTransitions() {
    const KEY = 'ac-nav';
    let leaving = false;
    let activeVeil = null;

    function leave(href) {
      if (leaving) return;
      if (reduced()) { window.location.href = href; return; }
      leaving = true;
      try { sessionStorage.setItem(KEY, '1'); } catch (_) {}
      const veil = buildVeil();
      activeVeil = veil;
      d.body.append(veil);
      void veil.offsetWidth;
      veil.classList.add('is-active');
      setTimeout(() => { window.location.href = href; }, 690);
    }
    pageGo = leave;
    window.__acGo = href => leave(href);

    /* Arrival: previous page set ac-nav; html.ac-arriving curtain is already painted */
    let navFlag = null;
    try { navFlag = sessionStorage.getItem(KEY); sessionStorage.removeItem(KEY); } catch (_) {}
    const arrived = html.classList.contains('ac-arriving') || navFlag === '1';
    if (arrived) {
      if (reduced()) {
        html.classList.remove('ac-arriving');
      } else {
        const veil = buildVeil();
        activeVeil = veil;
        veil.classList.add('is-active', 'is-arrived', 'is-ready-arrive');
        d.body.append(veil);
        void veil.offsetWidth;
        html.classList.remove('ac-arriving');
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            veil.classList.remove('is-arrived', 'is-ready-arrive');
            veil.classList.add('is-out');
            setTimeout(() => {
              if (veil.parentNode) veil.remove();
              if (activeVeil === veil) activeVeil = null;
            }, 820);
          });
        });
      }
    }

    /* Intercept same-origin link clicks */
    d.addEventListener('click', e => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest && e.target.closest('a[href]');
      if (!a) return;
      if (a.target && a.target !== '_self') return;
      if (a.hasAttribute('download')) return;
      const raw = a.getAttribute('href');
      if (!raw || raw.startsWith('#') || /^(mailto:|tel:|javascript:)/i.test(raw)) return;
      let url;
      try { url = new URL(a.href, location.href); } catch (_) { return; }
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname && url.search === location.search) return;
      e.preventDefault();
      leave(url.href);
    });

    addEventListener('pageshow', e => {
      if (!e.persisted) return;
      leaving = false;
      try { sessionStorage.removeItem(KEY); } catch (_) {}
      if (activeVeil) { activeVeil.remove(); activeVeil = null; }
      html.classList.remove('ac-arriving');
    });
  }

  /* ---------------- First-visit brand preloader ---------------- */
  function intro() {
    let seen = false;
    try { seen = sessionStorage.getItem('ac-intro') === '1'; } catch (_) {}
    if (reduced() || seen || location.search.includes('nointro')) {
      try { sessionStorage.setItem('ac-intro', '1'); } catch (_) {}
      html.classList.add('is-ready');
      return;
    }
    try { sessionStorage.setItem('ac-intro', '1'); } catch (_) {}
    const veil = buildVeil('loading ac-rush');
    veil.classList.add('brand-intro');
    d.body.append(veil);
    void veil.offsetWidth;
    veil.classList.add('is-active');
    const started = performance.now();
    const reveal = () => {
      if (veil.classList.contains('is-out')) return;
      html.classList.add('is-ready');
      veil.classList.add('is-out');
      setTimeout(() => { if (veil.parentNode) veil.remove(); }, 860);
    };
    const hold = () => {
      const left = Math.max(0, 1050 - (performance.now() - started));
      setTimeout(reveal, left);
    };
    if (d.readyState === 'complete') hold();
    else {
      const fallback = setTimeout(hold, 2000);
      addEventListener('load', () => { clearTimeout(fallback); hold(); }, { once: true });
    }
  }

  /* ---------------- Hero chars + typewriter ---------------- */
  function heroChars() {
    const h = $('#hero-title');
    if (!h || h.dataset.splitDone) return;
    const txt = h.textContent.trim().replace(/\s+/g, ' ');
    h.textContent = '';
    let i = 0;
    txt.split(' ').forEach((wordText, wi, arr) => {
      const word = d.createElement('span');
      word.className = 'word';
      [...wordText].forEach(ch => {
        const s = d.createElement('span');
        s.className = 'ch';
        s.textContent = ch;
        s.style.setProperty('--i', i++);
        word.append(s);
      });
      h.append(word);
      if (wi < arr.length - 1) h.append(d.createTextNode(' '));
    });
    h.dataset.splitDone = '1';
    h.setAttribute('aria-label', txt);
  }

  function typewriter() {
    const el = $('#hero-rotator');
    if (!el) return;
    const words = ['C++', 'Python', 'Java'];
    el.classList.add('tw-word');
    el.textContent = words[0];
    if (reduced()) return;
    let i = 0;
    (async () => {
      for (;;) {
        await wait(2400);
        if (d.hidden) continue;
        el.classList.add('is-busy');
        while (el.textContent.length) { el.textContent = el.textContent.slice(0, -1); await wait(46); }
        await wait(180);
        i = (i + 1) % words.length;
        for (const ch of words[i]) { el.textContent += ch; await wait(70 + Math.random() * 50); }
        el.classList.remove('is-busy');
        el.classList.remove('is-flash'); void el.offsetWidth; el.classList.add('is-flash');
      }
    })();
  }

  /* ---------------- 3D language scene ---------------- */
  function scene3d() {
    const scene = $('#langScene');
    if (!scene) return;
    const sky = $('.lang-sky', scene), tilt = $('.lang-tilt', scene);

    if (sky && !sky.childElementCount) {
      const n = innerWidth < 700 ? 16 : 30;
      for (let k = 0; k < n; k++) {
        const i = d.createElement('i');
        const sz = (1 + Math.random() * 2.1).toFixed(1);
        i.style.cssText = `left:${(Math.random() * 100).toFixed(1)}%;top:${(Math.random() * 100).toFixed(1)}%;width:${sz}px;height:${sz}px;animation-delay:-${(Math.random() * 6).toFixed(1)}s;animation-duration:${(2.4 + Math.random() * 2).toFixed(1)}s`;
        sky.append(i);
      }
    }

    $$('.lang-block', scene).forEach(block => {
      if (block.dataset.depthDone) return;
      const face = $('.lang-face span', block);
      const label = face ? face.textContent : '';
      const depth = Number(block.dataset.depth) || 10;
      for (let k = 1; k <= depth; k++) {
        const s = d.createElement('span');
        s.className = 'lang-side';
        s.setAttribute('aria-hidden', 'true');
        s.textContent = label;
        s.style.transform = `translateZ(${-k}px)`;
        block.append(s);
      }
      block.dataset.depthDone = '1';
    });

    if (!tilt) return;
    let r = null;
    scene.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse' || reduced()) return;
      if (!r) r = scene.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      tilt.style.setProperty('--rx', ((0.5 - y) * 20).toFixed(2) + 'deg');
      tilt.style.setProperty('--ry', ((x - 0.5) * 26).toFixed(2) + 'deg');
    }, { passive: true });
    const reset = () => { tilt.style.removeProperty('--rx'); tilt.style.removeProperty('--ry'); r = null; };
    scene.addEventListener('pointerleave', reset);
    scene.addEventListener('pointercancel', reset);
  }

  /* ---------------- Split words ---------------- */
  function splitWords() {
    const targets = $$('h2').filter(el => !el.closest('.palette') && !el.closest('.lang-scene') && el.textContent.trim().length > 2);
    targets.forEach(el => {
      if (el.dataset.fxSplit) return;
      el.dataset.fxSplit = '1';
      let i = 0;
      const walk = node => [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = d.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.append(part); return; }
            const w = d.createElement('span'); w.className = 'w';
            const wi = d.createElement('span'); wi.className = 'wi';
            wi.style.setProperty('--i', i++); wi.textContent = part;
            w.append(wi); frag.append(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== 'BR' && n.tagName !== 'SCRIPT') walk(n);
      });
      walk(el);
      el.classList.add('fx-reveal', 'from-b', 'fx-split');
      el.style.filter = 'none';
      el.style.transform = 'none';
      el.style.opacity = '1';
    });
  }

  /* ---------------- Ambient ---------------- */
  function ambient() {
    if (location.pathname.indexOf('/problem/') === 0) return;
    if (d.querySelector('.ax-side')) return;
    ['l', 'r'].forEach(s => {
      const b = d.createElement('div');
      b.className = 'ax-side ' + s;
      b.setAttribute('aria-hidden', 'true');
      d.body.append(b);
    });
    if (reduced()) return;
    const em = d.createElement('div');
    em.className = 'ax-embers';
    em.setAttribute('aria-hidden', 'true');
    const n = innerWidth < 760 ? 12 : 26;
    for (let k = 0; k < n; k++) {
      const i = d.createElement('i');
      i.style.left = (Math.random() * 100).toFixed(1) + '%';
      i.style.setProperty('--dx', (Math.random() * 120 - 60).toFixed(1) + 'px');
      const dur = (8 + Math.random() * 10).toFixed(2) + 's';
      const del = (-Math.random() * 18).toFixed(2) + 's';
      i.style.animationDuration = dur;
      i.style.animationDelay = del;
      const sz = (1.5 + Math.random() * 2.5).toFixed(1) + 'px';
      i.style.width = sz;
      i.style.height = sz;
      em.append(i);
    }
    d.body.prepend(em);
  }

  /* ---------------- Reveals (static + dynamic problem cards) ---------------- */
  let revealIO = null;
  function revealInit() {
    const staticEls = $$('.filters, .page-hero, .content-section, .profile-header, .auth-form-container, .inspire-content, .contact-info');
    staticEls.forEach(el => {
      if (el.dataset.fxReveal || el.closest('.lang-scene')) return;
      el.dataset.fxReveal = '1';
      el.classList.add('fx-reveal', 'from-b');
    });
    const manual = $$('[data-fx-reveal]');
    manual.forEach(el => { el.classList.add('fx-reveal', 'from-b'); });

    const all = () => $$('.fx-reveal:not([data-fx-observed])');
    if (!('IntersectionObserver' in window) || reduced() || location.search.includes('revealall')) {
      $$('.fx-reveal').forEach(e => e.classList.add('is-in'));
      revealIO = null;
      return;
    }
    revealIO = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add('is-in');
        revealIO.unobserve(en.target);
      }
    }), { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
    requestAnimationFrame(() => all().forEach(el => {
      el.dataset.fxObserved = '1';
      revealIO.observe(el);
    }));
  }

  function observeReveal(el) {
    if (!revealIO) { el.classList.add('is-in'); return; }
    if (el.dataset.fxObserved) return;
    el.dataset.fxObserved = '1';
    revealIO.observe(el);
  }

  function dynamicCards() {
    const grid = $('#problemsContainer');
    if (!grid) return;
    const decorate = () => {
      [...grid.children].forEach((c, i) => {
        if (!c.classList.contains('problem-card') || c.dataset.fxCard) return;
        c.dataset.fxCard = '1';
        c.classList.add('fx-reveal', 'from-b');
        c.style.transitionDelay = ((i % 6) * 45) + 'ms';
        observeReveal(c);
      });
    };
    new MutationObserver(decorate).observe(grid, { childList: true });
    decorate();
  }

  /* ---------------- Scroll chrome ---------------- */
  function scrollFx() {
    const bar = $('.scroll-progress span');
    const header = $('header');
    const toTop = $('.to-top');
    const ring = $('.to-top-fill');
    let lastY = scrollY, queued = false;
    function update() {
      queued = false;
      const y = Math.max(0, scrollY);
      const max = Math.max(1, html.scrollHeight - innerHeight);
      const p = clamp(y / max, 0, 1);
      if (bar) bar.style.transform = `scaleX(${p})`;
      if (ring) ring.style.strokeDashoffset = String(100 - p * 100);
      if (toTop) toTop.classList.toggle('is-on', y > 360);
      if (header) {
        header.classList.toggle('is-scrolled', y > 14);
        if (Math.abs(y - lastY) > 6) {
          const paletteOpen = $('.palette[open]');
          header.classList.toggle('is-hidden', y > lastY && y > 460 && !paletteOpen);
          lastY = y;
        }
      }
    }
    addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
    addEventListener('resize', update, { passive: true });
    if (header) header.addEventListener('focusin', () => header.classList.remove('is-hidden'));
    if (toTop) toTop.addEventListener('click', () => scroller.to(0));
    update();
  }

  /* ---------------- Side rail ---------------- */
  function sideRail() {
    const secs = $$('[data-rail]');
    if (secs.length < 2) return;
    const nav = d.createElement('nav');
    nav.className = 'side-rail';
    nav.setAttribute('aria-label', 'Page sections');
    nav.innerHTML = '<span class="side-rail-track" aria-hidden="true"><span class="side-rail-fill"></span></span>' +
      secs.map((s, i) => `<button type="button" data-i="${i}" aria-label="${s.dataset.rail}"><i aria-hidden="true"></i><span>${s.dataset.rail}</span></button>`).join('');
    d.body.append(nav);
    const fill = $('.side-rail-fill', nav), btns = $$('button', nav);
    let active = -1, queued = false;
    function update() {
      queued = false;
      const y = Math.max(0, scrollY), max = Math.max(1, html.scrollHeight - innerHeight);
      if (fill) fill.style.transform = `scaleY(${clamp(y / max, 0, 1)})`;
      let idx = 0;
      secs.forEach((s, i) => { if (s.getBoundingClientRect().top <= innerHeight * 0.42) idx = i; });
      if (idx !== active) {
        active = idx;
        btns.forEach((b, i) => b.setAttribute('aria-current', String(i === idx)));
      }
    }
    addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
    addEventListener('resize', update, { passive: true });
    btns.forEach(b => b.addEventListener('click', () => {
      const s = secs[+b.dataset.i];
      scroller.to(s.getBoundingClientRect().top + scrollY - 84);
    }));
    update();
  }

  /* ---------------- Magnetic + ripple ---------------- */
  function magnetic() {
    if (!FINE.matches || reduced()) return;
    const sel = '.btn, .nav-btn, .auth-submit-btn, .btn-run, .btn-submit, .btn-hint, .btn-explain, .back-btn, .to-top, .logo';
    $$(sel).forEach(el => {
      if (el.dataset.magBound) return;
      el.dataset.magBound = '1';
      let r = null;
      const k = 0.16;
      el.addEventListener('pointerenter', () => { r = el.getBoundingClientRect(); });
      el.addEventListener('pointermove', e => {
        if (!r) r = el.getBoundingClientRect();
        el.style.translate = `${((e.clientX - r.left - r.width / 2) * k).toFixed(2)}px ${((e.clientY - r.top - r.height / 2) * k).toFixed(2)}px`;
      });
      el.addEventListener('pointerleave', () => { el.style.translate = ''; r = null; });
    });
  }

  /* Interactive elements that receive the site-wide press ripple + unlock burst. */
  const PRESS_SEL = 'button, a.btn, a.nav-btn, a.back-btn, a.logo, header nav a, a.auth-alt-btn, a.auth-guest-link, .auth-switch a, .btn, .nav-btn, .back-btn, .auth-submit-btn, .btn-run, .btn-submit, .btn-hint, .btn-explain, .to-top, .copy-btn, .ws-reset, .problem-card, .problem-nav-link, .stat-card, .content-card, .contact-item, .solved-item';

  function pressTarget(e) {
    if (!e.target || !e.target.closest) return null;
    const t = e.target.closest(PRESS_SEL);
    if (!t || t.disabled) return null;
    if (e.target.closest('input, select, textarea, [contenteditable]')) return null;
    return t;
  }

  function ripples() {
    d.addEventListener('pointerdown', e => {
      if (reduced() || (e.button !== undefined && e.button !== 0)) return;
      const b = pressTarget(e);
      if (!b) return;
      const r = b.getBoundingClientRect(), size = Math.max(r.width, r.height) * 2.9;
      const s = d.createElement('span');
      s.className = 'ripple';
      const dur = clamp(size / 780, 0.85, 1.25).toFixed(2);
      s.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px;--dur:${dur}s`;
      if (getComputedStyle(b).position === 'static') b.style.position = 'relative';
      if (getComputedStyle(b).overflow === 'visible') b.style.overflow = 'hidden';
      b.append(s);
      s.addEventListener('animationend', () => s.remove());
    }, true);
  }

  /* ---------------- Cards: tilt, spotlight, unlock burst ---------------- */
  function cards() {
    if (!FINE.matches || reduced()) return;
    const CARD = '.problem-card, .content-card, .stat-card, .contact-item, .solved-item';
    d.addEventListener('pointermove', e => {
      const c = e.target.closest && e.target.closest(CARD);
      if (!c || c.classList.contains('ax-unlocking')) return;
      const r = c.getBoundingClientRect();
      const x = clamp((e.clientX - r.left) / r.width, 0, 1), y = clamp((e.clientY - r.top) / r.height, 0, 1);
      c.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
      c.style.setProperty('--my', (y * 100).toFixed(1) + '%');
      /* Problem cards stay flat — no 3D rotation/roll on hover or click. */
      if (c.classList.contains('problem-card')) return;
      c.style.transform = `perspective(900px) rotateX(${((0.5 - y) * 6).toFixed(2)}deg) rotateY(${((x - 0.5) * 7).toFixed(2)}deg) translateY(-4px)`;
    }, { passive: true });
    d.addEventListener('pointerout', e => {
      const c = e.target.closest && e.target.closest(CARD);
      if (c && (!e.relatedTarget || !c.contains(e.relatedTarget))) {
        c.style.transform = '';
        c.style.removeProperty('--mx');
        c.style.removeProperty('--my');
      }
    });
  }

  /* Same unlock burst on every button, nav control, stat card, and card link.
     Problem cards get the white ripple + expanding rings only — no sweep/spark lights. */
  function pressFx() {
    d.addEventListener('pointerdown', e => {
      if (reduced() || (e.button !== undefined && e.button !== 0)) return;
      const c = pressTarget(e);
      if (!c) return;
      play(c, e, c.classList.contains('problem-card'));
    }, true);
  }

  function play(c, e, rippleOnly = false) {
    const r = c.getBoundingClientRect();
    const x = clamp(e.clientX - r.left, 0, r.width), y = clamp(e.clientY - r.top, 0, r.height);
    if (getComputedStyle(c).position === 'static') c.style.position = 'relative';
    c.style.transform = '';
    c.classList.remove('ax-unlocking', 'is-soft'); void c.offsetWidth;
    c.classList.add('ax-unlocking');
    if (rippleOnly) c.classList.add('is-soft');
    const fx = [];
    ['a', 'b'].forEach(k => {
      const ring = d.createElement('span');
      ring.className = 'ax-ring ' + k;
      ring.style.setProperty('--x', x + 'px');
      ring.style.setProperty('--y', y + 'px');
      fx.push(ring);
    });
    if (!rippleOnly) {
      const scan = d.createElement('span');
      scan.className = 'ax-scan';
      fx.push(scan);
      for (let n = 0; n < 12; n++) {
        const s = d.createElement('span');
        const a = (n / 12) * Math.PI * 2, dist = 40 + Math.random() * 55;
        s.className = 'ax-spark';
        s.style.setProperty('--x', x + 'px');
        s.style.setProperty('--y', y + 'px');
        s.style.setProperty('--sx', Math.cos(a) * dist + 'px');
        s.style.setProperty('--sy', Math.sin(a) * dist + 'px');
        fx.push(s);
      }
    }
    fx.forEach(f => c.append(f));
    setTimeout(() => { fx.forEach(f => f.remove()); c.classList.remove('ax-unlocking', 'is-soft'); }, 900);
  }

  /* ---------------- Workspace split (LeetCode-style resizable panels) ---------------- */
  function splitter() {
    const ws = $('#workspace'), bar = $('#wsResizer'), reset = $('#wsReset');
    if (!ws || !bar) return;
    const KEY = 'ac-ws-split', MIN = 26, MAX = 72, DEFAULT = 48;
    const stacked = () => innerWidth <= 1024;
    const read = () => {
      const v = parseFloat(ws.style.getPropertyValue('--split'));
      return Number.isFinite(v) ? v : DEFAULT;
    };
    const apply = (pct, persist = true) => {
      const p = clamp(pct, MIN, MAX);
      ws.style.setProperty('--split', p.toFixed(2) + '%');
      bar.setAttribute('aria-valuenow', String(Math.round(p)));
      if (persist) { try { localStorage.setItem(KEY, p.toFixed(2)); } catch (_) {} }
    };
    try {
      const saved = parseFloat(localStorage.getItem(KEY));
      if (Number.isFinite(saved)) apply(saved, false);
    } catch (_) {}
    bar.setAttribute('aria-valuemin', String(MIN));
    bar.setAttribute('aria-valuemax', String(MAX));
    bar.setAttribute('aria-valuenow', String(Math.round(read())));

    let dragging = false;
    const pct = e => {
      const r = ws.getBoundingClientRect();
      return ((e.clientX - r.left - 7) / (r.width - 14)) * 100;
    };
    const stop = e => {
      if (!dragging) return;
      dragging = false;
      bar.classList.remove('is-dragging');
      html.classList.remove('is-resizing');
      if (e && e.pointerId != null) {
        try { if (bar.hasPointerCapture && bar.hasPointerCapture(e.pointerId)) bar.releasePointerCapture(e.pointerId); } catch (_) {}
      }
    };
    bar.addEventListener('pointerdown', e => {
      if (e.button !== 0 || stacked() || (e.target.closest && e.target.closest('.ws-reset'))) return;
      dragging = true;
      bar.classList.add('is-dragging');
      html.classList.add('is-resizing');
      try { bar.setPointerCapture(e.pointerId); } catch (_) {}
      e.preventDefault();
    });
    bar.addEventListener('pointermove', e => { if (dragging) apply(pct(e)); }, { passive: true });
    bar.addEventListener('pointerup', stop);
    bar.addEventListener('pointercancel', stop);
    bar.addEventListener('dblclick', e => {
      if (e.target.closest && e.target.closest('.ws-reset')) return;
      apply(DEFAULT);
      toast('SPLIT RESET 50 / 50');
    });
    if (reset) {
      const doReset = e => {
        e.stopPropagation();
        e.preventDefault();
        apply(DEFAULT);
        toast('SPLIT RESET 50 / 50');
      };
      reset.addEventListener('pointerdown', doReset);
      reset.addEventListener('click', doReset);
    }
    bar.addEventListener('keydown', e => {
      const cur = read();
      if (e.key === 'ArrowLeft') { e.preventDefault(); apply(cur - 2); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); apply(cur + 2); }
      else if (e.key === 'Home') { e.preventDefault(); apply(DEFAULT); }
      else if (e.key === 'End') { e.preventDefault(); apply(66); }
    });
  }

  /* ---------------- Toast ---------------- */
  let toastEl = null, toastTimer = 0;
  function toast(msg) {
    if (!toastEl) {
      toastEl = d.createElement('div');
      toastEl.className = 'toast';
      toastEl.setAttribute('role', 'status');
      d.body.append(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-on'), 2400);
  }

  /* ---------------- Decrypt overlay ---------------- */
  let decrypting = false;
  function decrypt(title) {
    if (reduced() || decrypting) return Promise.resolve();
    decrypting = true;
    const o = d.createElement('div');
    o.className = 'ax-open';
    o.setAttribute('aria-hidden', 'true');
    let slices = '';
    for (let n = 0; n < 7; n++) {
      slices += `<span class="ax-slice" style="top:${(Math.random() * 95).toFixed(1)}%;height:${(2 + Math.random() * 8).toFixed(1)}%;animation-delay:${n * 0.07}s"></span>`;
    }
    o.innerHTML = '<span class="ax-half t"></span><span class="ax-half b"></span>' + slices +
      '<div class="ax-core"><span class="ax-msg">DECRYPTING</span><b></b><div class="ax-bar"><i></i></div></div><span class="ax-flash"></span>';
    d.body.append(o);
    const b = $('b', o), msg = $('.ax-msg', o);
    const noise = '!<>-_\\/[]{}=+*^?#01%&';
    const name = String(title || '').toUpperCase();
    let step = 0;
    const tick = setInterval(() => {
      step++;
      b.textContent = Array.from(name, (ch, n) => n < step / 2 ? ch : noise[Math.floor(Math.random() * noise.length)]).join('');
      if (step / 2 >= name.length) { clearInterval(tick); b.textContent = name; msg.textContent = 'ACCESS GRANTED'; }
    }, 28);
    return new Promise(r => setTimeout(() => {
      clearInterval(tick);
      decrypting = false;
      o.remove();
      r();
    }, 900));
  }

  /* ---------------- Overdrive ---------------- */
  function setOverdrive(on) {
    html.classList.toggle('overdrive', on);
    if (on) {
      const f = d.createElement('div');
      f.className = 'overdrive-flash';
      d.body.append(f);
      f.addEventListener('animationend', () => f.remove());
    }
    toast(on ? 'OVERDRIVE ON — FULL VOLTAGE' : 'OVERDRIVE OFF');
  }
  function konami() {
    const K = ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'b', 'a'];
    let i = 0;
    addEventListener('keydown', e => {
      if (e.target.closest && e.target.closest('input, textarea, select, [contenteditable]')) return;
      const k = (e.key || '').toLowerCase();
      i = k === K[i] ? i + 1 : (k === K[0] ? 1 : 0);
      if (i < K.length) return;
      i = 0;
      setOverdrive(!html.classList.contains('overdrive'));
    });
  }

  /* ---------------- Command palette ---------------- */
  function palette() {
    const dlg = $('#palette');
    if (!dlg) return;
    const input = $('#palette-input'), list = $('#palette-list');
    const go = item => {
      close();
      if (item.action) { item.action(); return; }
      if (!item.href) return;
      if (item.href.startsWith('#')) {
        const t = d.querySelector(item.href);
        if (t) {
          scroller.to(t.getBoundingClientRect().top + scrollY - (item.href === '#hero' ? 0 : 84));
          history.replaceState(null, '', item.href);
        }
      } else if (item.href.startsWith('/')) {
        if (pageGo) pageGo(item.href); else window.location.href = item.href;
      } else {
        window.open(item.href, '_blank', 'noopener');
      }
    };

    function buildItems() {
      const items = [];
      const seen = new Set();
      $$('header a[href], footer a[href]').forEach(a => {
        const label = (a.textContent || '').trim().replace(/\s+/g, ' ');
        const href = a.getAttribute('href');
        if (!label || !href || href.startsWith('#')) return;
        if (/^(profile|logout)$/i.test(label) && !items.length) { /* keep natural order */ }
        const key = href + '|' + label;
        if (seen.has(key)) return;
        seen.add(key);
        const hint = a.closest('header') ? 'Navigate' : 'Link';
        items.push({ label, hint, href });
      });
      items.push({ label: 'Home / Problems', hint: 'Page', href: '/' });
      items.push({ label: 'About AC-Rush', hint: 'Page', href: '/about' });
      items.push({ label: 'Contact', hint: 'Page', href: '/contact' });
      if ($('#loginForm')) items.push({ label: 'Log in', hint: 'Page', href: '/login' });
      if ($('#signupForm') || location.pathname === '/signup') items.push({ label: 'Create account', hint: 'Page', href: '/signup' });

      const diff = $('#difficultyFilter');
      if (diff) {
        [...diff.options].forEach(opt => {
          const v = opt.value;
          items.push({
            label: v ? `Difficulty: ${v}` : 'Difficulty: All',
            hint: 'Filter',
            action: () => {
              diff.value = v;
              diff.dispatchEvent(new Event('change', { bubbles: true }));
              scroller.to(($('#problemsContainer') || $('#problemCount') || diff).getBoundingClientRect().top + scrollY - 100);
            }
          });
        });
      }
      const cat = $('#categoryFilter');
      if (cat) {
        [...cat.options].forEach(opt => {
          const v = opt.value;
          if (!v) return;
          items.push({
            label: `Category: ${v}`,
            hint: 'Filter',
            action: () => {
              cat.value = v;
              cat.dispatchEvent(new Event('change', { bubbles: true }));
              scroller.to(($('#problemsContainer') || $('#problemCount') || cat).getBoundingClientRect().top + scrollY - 100);
            }
          });
        });
      }
      const search = $('#searchInput');
      if (search) items.push({ label: 'Focus problem search', hint: 'Search', action: () => { scroller.to(search.getBoundingClientRect().top + scrollY - 140, true); search.focus(); } });
      if (diff || cat || search) items.push({
        label: 'Clear all filters',
        hint: 'Action',
        action: () => {
          [diff, cat].forEach(el => { if (el) { el.value = ''; el.dispatchEvent(new Event('change', { bubbles: true })); } });
          if (search) { search.value = ''; search.dispatchEvent(new Event('input', { bubbles: true })); }
          toast('FILTERS CLEARED');
        }
      });
      items.push({ label: 'Toggle overdrive', hint: 'Konami', action: () => setOverdrive(!html.classList.contains('overdrive')) });
      items.push({ label: 'Back to top', hint: 'Action', action: () => scroller.to(0) });
      items.push({ label: 'Reload page', hint: 'Action', action: () => location.reload() });
      return items;
    }

    let items = [], shown = [], sel = 0;
    function paint() {
      if (!shown.length) {
        list.innerHTML = '<li class="palette-empty">No match. Try "difficulty", "about", "search".</li>';
        return;
      }
      list.innerHTML = shown.map((it, i) => `<li role="option" data-i="${i}" aria-selected="${i === sel}"><span>${escapeHtml(it.label)}</span><small>${escapeHtml(it.hint)}</small></li>`).join('');
    }
    function escapeHtml(s) {
      return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }
    function filter(q) {
      const s = q.trim().toLowerCase();
      shown = !s ? items : items.filter(it => (it.label + ' ' + it.hint).toLowerCase().includes(s));
      sel = 0;
      paint();
    }
    function open() {
      if (dlg.open) return;
      items = buildItems();
      dlg.showModal();
      input.value = '';
      filter('');
      input.focus();
      const header = $('header');
      if (header) header.classList.remove('is-hidden');
      decrypt('QUICK FIND');
    }
    function close() { if (dlg.open) dlg.close(); }
    input.addEventListener('input', () => filter(input.value));
    input.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown') { e.preventDefault(); if (shown.length) { sel = Math.min(shown.length - 1, sel + 1); paint(); } }
      else if (e.key === 'ArrowUp') { e.preventDefault(); if (shown.length) { sel = Math.max(0, sel - 1); paint(); } }
      else if (e.key === 'Enter') { e.preventDefault(); if (shown[sel]) go(shown[sel]); }
      else if (e.key === 'Escape') { e.preventDefault(); close(); }
    });
    list.addEventListener('click', e => {
      const li = e.target.closest('li[data-i]');
      if (li && shown[+li.dataset.i]) go(shown[+li.dataset.i]);
    });
    list.addEventListener('pointermove', e => {
      const li = e.target.closest('li[data-i]');
      if (!li) return;
      const i = +li.dataset.i;
      if (i !== sel) {
        sel = i;
        $$('li', list).forEach(l => l.setAttribute('aria-selected', String(+l.dataset.i === sel)));
      }
    });
    dlg.addEventListener('click', e => { if (e.target === dlg) close(); });
    dlg.addEventListener('close', () => {
      const header = $('header');
      if (header) header.classList.remove('is-hidden');
    });
    addEventListener('keydown', e => {
      const typing = e.target && e.target.closest && e.target.closest('input, textarea, select, [contenteditable]');
      if ((e.metaKey || e.ctrlKey) && (e.key || '').toLowerCase() === 'k') { e.preventDefault(); dlg.open ? close() : open(); }
      else if (e.key === '/' && !dlg.open && !typing) { e.preventDefault(); open(); }
      else if (e.key === 'Escape' && dlg.open) close();
    });
  }

  /* ---------------- Boot ---------------- */
  injectChrome();
  heroChars();
  typewriter();
  scene3d();
  ambient();
  splitWords();
  pageTransitions();
  intro();
  anchors();
  initialHash();
  magnetic();
  ripples();
  scrollFx();
  sideRail();
  revealInit();
  dynamicCards();
  cards();
  pressFx();
  splitter();
  palette();
  konami();
})();
