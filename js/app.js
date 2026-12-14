// Akumalang — Single-Page Application Router & Scroll Reveal Orchestrator

(function () {
  const homeView = document.getElementById('home-view');
  const spaView = document.getElementById('spa-view');
  if (!homeView || !spaView) return;

  let revealObserver = null;

  function initScrollReveals(scope) {
    const root = scope || document;
    const targets = root.querySelectorAll('.reveal:not(.is-revealed)');
    if (!targets.length) return;

    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    if (revealObserver) {
      revealObserver.disconnect();
    }

    revealObserver = new IntersectionObserver(
      (entries, obs) => {
        let batchIdx = 0;
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.style.setProperty('--reveal-delay', Math.min(batchIdx * 45, 225) + 'ms');
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
          batchIdx += 1;
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -16px 0px' }
    );

    targets.forEach((el) => revealObserver.observe(el));
  }

  function parseRoute(rawHref) {
    const clean = (rawHref || '').replace(/^#/, '').trim();
    if (!clean || clean === 'index.html' || clean === 'home') {
      return { page: 'index.html', params: new URLSearchParams() };
    }
    const [pathPart, queryPart] = clean.split('?');
    return {
      page: pathPart.replace(/^\.\//, ''),
      params: new URLSearchParams(queryPart || '')
    };
  }

  function renderRoute(rawTarget, pushHash) {
    if (typeof window.hideAkumaTooltip === 'function') {
      window.hideAkumaTooltip();
    }
    if (typeof window.closeAkumaMobileNav === 'function') {
      window.closeAkumaMobileNav(false);
    }

    const { page, params } = parseRoute(rawTarget);
    const kb = window.AKUMALANG_KB_VIEWS;
    const tools = window.AKUMALANG_TOOL_VIEWS;
    let meta = null;

    if (page === 'index.html' || page === '') {
      spaView.innerHTML = '';
      spaView.hidden = true;
      homeView.hidden = false;
      meta = { titleFr: 'Clavier multilingue', titleEn: 'Multilingual Keyboard', crumbFr: '', crumbEn: '' };
      document.title = 'Clavier en ligne Akumalang : une vaste collection d\'alphabets & langues';
      if (window.AKUMALANG_FEATURES && typeof window.AKUMALANG_FEATURES.renderHomeQuickHistory === 'function') {
        window.AKUMALANG_FEATURES.renderHomeQuickHistory();
      }
      initScrollReveals(homeView);
    } else {
      homeView.hidden = true;
      spaView.hidden = false;
      spaView.innerHTML = '';

      if (page === 'arabe.html') meta = kb.arabe(spaView, params);
      else if (page === 'clavier-latin.html') meta = kb.clavierLatin(spaView, params);
      else if (page === 'clavier-alphabet-arabe.html') meta = kb.clavierAlphabetArabe(spaView, params);
      else if (page === 'clavier.html') meta = kb.dynamic(spaView, params.get('k') || 'francais', params);
      else if (page === 'conversion.html') meta = tools.conversion(spaView, params);
      else if (page === 'conversion-casse.html') meta = tools.conversionCasse(spaView, params);
      else if (page === 'morse.html') meta = tools.morse(spaView, params);
      else if (page === 'unicode.html') meta = tools.unicode(spaView, params);
      else if (page === 'dictionnaire.html') meta = tools.dictionnaire(spaView, params);
      else if (page === 'alphabet.html') meta = tools.alphabet(spaView, params);
      else if (page === 'test.html') meta = tools.test(spaView, params);
      else if (page === 'calendrier-romain.html') meta = tools.calendrierRomain(spaView, params);
      else if (page === 'calculatrice.html') meta = tools.calculatrice(spaView, params);
      else if (page === 'recherche.html') meta = tools.recherche(spaView, params);
      else if (page === 'nouveautes.html') meta = tools.nouveautes(spaView, params);
      else if (page === 'plan.html') meta = tools.plan(spaView, params);
      else if (page === 'presentation.html') meta = tools.presentation(spaView, params);
      else if (page === 'contact.html') meta = tools.contact(spaView, params);
      else meta = kb.dynamic(spaView, page.replace(/\.html$/, ''), params);

      if (meta) {
        document.title = (document.documentElement.lang === 'en' ? meta.titleEn : meta.titleFr) + ' • Akumalang';
      }

      if (!spaView.querySelector('.akuma-subnav')) {
        const nav = document.createElement('nav');
        nav.className = 'akuma-subnav';
        nav.setAttribute('aria-label', 'Navigation secondaire');
        nav.innerHTML = '<a class="akuma-back-btn" href="index.html" data-fr="← Tous les claviers" data-en="← All keyboards">← Tous les claviers</a>';
        spaView.prepend(nav);
      }
      initScrollReveals(spaView);
    }

    if (typeof window.renderAkumalangLayout === 'function' && meta) {
      window.renderAkumalangLayout(meta);
    }
    if (typeof window.populateAkumalangSelect === 'function') {
      window.populateAkumalangSelect();
    }
    const kbSelect = document.getElementById('kb-select');
    if (kbSelect && kbSelect.dataset.spaBound !== '1') {
      kbSelect.dataset.spaBound = '1';
      kbSelect.addEventListener('change', () => {
        if (kbSelect.value) {
          renderRoute(kbSelect.value, true);
        }
      });
    }
    if (typeof window.bindAkumalangModeControls === 'function') {
      window.bindAkumalangModeControls();
    }
    if (typeof window.bindAkumalangTextarea === 'function') {
      window.bindAkumalangTextarea();
    }
    if (typeof window.bindAkumalangTooltips === 'function') {
      window.bindAkumalangTooltips();
    }
    if (typeof window.bindAkumalangSpellcheck === 'function') {
      window.bindAkumalangSpellcheck();
    }
    if (typeof window.applyAkumalangI18n === 'function') {
      window.applyAkumalangI18n();
    }

    const bar = document.getElementById('bar');
    const charCount = document.getElementById('char-count');
    const wordCount = document.getElementById('word-count');
    if (bar && charCount && wordCount) {
      const updateStats = () => {
        const b = document.getElementById('bar');
        const cc = document.getElementById('char-count');
        const wc = document.getElementById('word-count');
        if (!b || !cc || !wc) return;
        const clean = b.value.replace(/\u200b/g, '');
        const chars = clean.length;
        const words = clean.trim() ? clean.trim().split(/\s+/).length : 0;
        const isEn = document.documentElement.lang === 'en';
        cc.textContent = chars + (isEn ? ' chars' : ' car.');
        wc.textContent = words + (isEn ? ' words' : ' mots');
      };
      bar.addEventListener('input', updateStats);
      bar.addEventListener('keyup', updateStats);
      if (spaView.dataset.statsBound !== '1') {
        spaView.dataset.statsBound = '1';
        spaView.addEventListener('click', (ev) => {
          if (ev.target.closest('.bt, .bf, .effa')) setTimeout(updateStats, 0);
        });
      }
      updateStats();
    }

    if (pushHash) {
      const targetHash = page === 'index.html' ? '#home' : ('#' + rawTarget.replace(/^#/, ''));
      if (window.location.hash !== targetHash) {
        history.pushState(null, '', targetHash);
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  window.akumaNavigate = function (href) {
    renderRoute(href, true);
  };
  window.initAkumaReveals = initScrollReveals;

  // Intercept all internal link clicks so nothing redirects away from index.html
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href]');
    if (!link) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const href = link.getAttribute('href');
    if (!href || href.startsWith('http://') || href.startsWith('https://') || href.startsWith('mailto:') || href.startsWith('#main')) return;
    if (href === '#') return;
    e.preventDefault();
    renderRoute(href, true);
  });

  window.addEventListener('hashchange', () => {
    renderRoute(window.location.hash || 'index.html', false);
  });

  document.addEventListener('akumalang:langchange', () => {
    if (typeof window.bindAkumalangModeControls === 'function') {
      window.bindAkumalangModeControls();
    }
  });

  if (window.location.hash && window.location.hash !== '#home') {
    renderRoute(window.location.hash, false);
  } else {
    if (window.AKUMALANG_FEATURES && typeof window.AKUMALANG_FEATURES.renderHomeQuickHistory === 'function') {
      window.AKUMALANG_FEATURES.renderHomeQuickHistory();
    }
    initScrollReveals(homeView);
  }
})();
