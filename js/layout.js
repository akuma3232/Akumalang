// Akumalang — Shared Header (with favicon.svg & Responsive Nav Drawer), Footer & FR/EN Switcher

(function () {
  const LANG_KEY = 'akumalang_lang';

  const translations = {
    fr: {
      navClavier: 'Clavier',
      navArabic: 'Arabe',
      navConverter: 'Conversion',
      navDict: 'Dictionnaire',
      navUnicode: 'Unicode',
      navQuiz: 'Test',
      cmdkTitle: 'Accès rapide (Ctrl+K)',
      menuOpen: 'Ouvrir le menu',
      menuClose: 'Fermer le menu',
      searchTitle: 'Recherche Akumalang',
      langSwitchBtn: 'EN',
      langSwitchTitle: 'Switch to English',
      sizeLabel: 'taille\u202f:',
      copy: 'copier',
      save: 'enregistrer',
      saveTitle: 'enregistrer dans un fichier .txt',
      file: 'fichier',
      fileTitle: 'ouvrir un fichier .txt',
      dict: 'dictionnaire',
      dictTitle: 'recherche & traduction',
      space: 'espace',
      expand: 'déployer',
      collapse: 'replier',
      clearTitle: 'effacer',
      copiedMsg: 'Copié dans le presse-papier',
      listen: 'écouter',
      history: 'historique',
      share: 'partager',
      home: 'Accueil',
      keyboards: 'Claviers',
      search: 'Recherche',
      news: 'Nouveautés',
      sitemap: 'Plan du site',
      about: 'Présentation',
      contact: 'Contact',
      latinKb: 'clavier latin',
      conversion: 'conversion',
      arabicDict: 'dictionnaire arabe',
      selectDefault: 'changer de clavier'
    },
    en: {
      navClavier: 'Keyboard',
      navArabic: 'Arabic',
      navConverter: 'Converter',
      navDict: 'Dictionary',
      navUnicode: 'Unicode',
      navQuiz: 'Quiz',
      cmdkTitle: 'Quick switcher (Ctrl+K)',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
      searchTitle: 'Search Akumalang',
      langSwitchBtn: 'FR',
      langSwitchTitle: 'Passer en français',
      sizeLabel: 'size:',
      copy: 'copy',
      save: 'save',
      saveTitle: 'save to a .txt file',
      file: 'open file',
      fileTitle: 'open a .txt file',
      dict: 'dictionary',
      dictTitle: 'search & translation',
      space: 'space',
      expand: 'expand',
      collapse: 'collapse',
      clearTitle: 'clear',
      copiedMsg: 'Copied to clipboard',
      listen: 'listen',
      history: 'history',
      share: 'share',
      home: 'Home',
      keyboards: 'Keyboards',
      search: 'Search',
      news: 'What’s new',
      sitemap: 'Site map',
      about: 'About',
      contact: 'Contact',
      latinKb: 'Latin keyboard',
      conversion: 'conversion',
      arabicDict: 'Arabic dictionary',
      selectDefault: 'switch keyboard'
    }
  };

  function getStoredLang() {
    const saved = localStorage.getItem(LANG_KEY);
    return saved === 'en' ? 'en' : 'fr';
  }

  function closeMobileNav(restoreFocus) {
    const drawer = document.getElementById('akuma-mobile-drawer');
    const btn = document.getElementById('mobile-menu-btn');
    if (drawer && !drawer.hidden) {
      drawer.hidden = true;
      if (btn) {
        btn.setAttribute('aria-expanded', 'false');
        if (restoreFocus) btn.focus();
      }
    }
  }

  function renderHeaderFooter() {
    const lang = getStoredLang();
    document.documentElement.lang = lang;
    const t = translations[lang];

    const header = document.getElementById('akuma-header');
    if (header) {
      const titleFr = header.dataset.titleFr || header.dataset.title || 'Clavier multilingue';
      const titleEn = header.dataset.titleEn || titleFr;
      const subAr = header.dataset.subAr || '';
      const crumbFr = header.dataset.crumbFr !== undefined ? header.dataset.crumbFr : '';
      const crumbEn = header.dataset.crumbEn !== undefined ? header.dataset.crumbEn : crumbFr;
      const parentHref = header.dataset.parentHref || 'index.html';
      const parentFr = header.dataset.parentFr || t.navClavier;
      const parentEn = header.dataset.parentEn || parentFr;

      const title = lang === 'en' ? titleEn : titleFr;
      const crumb = lang === 'en' ? crumbEn : crumbFr;
      const parentLabel = lang === 'en' ? parentEn : parentFr;
      const breadcrumbHtml = crumb
        ? '<nav class="akuma-breadcrumb" aria-label="Fil d\'Ariane"><a href="' + parentHref + '">' + parentLabel + '</a> <span aria-hidden="true">/</span> <span>' + crumb + '</span></nav>'
        : '<p class="akuma-breadcrumb akuma-tagline">' + (lang === 'en' ? '240+ World Scripts' : '240+ écritures du monde') + '</p>';

      header.className = 'akuma-header';
      header.innerHTML =
        '<div class="akuma-header-bar">' +
          '<div class="akuma-header-left">' +
            '<a class="akuma-brand" href="index.html">' +
              '<img src="images/favicon.svg" alt="Akumalang" class="akuma-logo" width="32" height="32">' +
              '<span>Akumalang</span>' +
            '</a>' +
            breadcrumbHtml +
          '</div>' +
          '<div class="akuma-header-center">' +
            '<h1>' + title + '</h1>' +
            (subAr ? '<span class="lar" lang="ar">' + subAr + '</span>' : '') +
          '</div>' +
          '<div class="akuma-header-right">' +
            '<nav class="akuma-top-nav" aria-label="Navigation rapide">' +
              '<a href="arabe.html">' + t.navArabic + '</a>' +
              '<a href="conversion.html">' + t.navConverter + '</a>' +
              '<a href="dictionnaire.html">' + t.navDict + '</a>' +
              '<a href="unicode.html">' + t.navUnicode + '</a>' +
              '<a href="test.html?lang=arabe">' + t.navQuiz + '</a>' +
            '</nav>' +
            '<button type="button" class="akuma-cmdk-btn" id="header-cmdk-btn" title="' + t.cmdkTitle + '" aria-label="' + t.cmdkTitle + '"><kbd>⌘K</kbd></button>' +
            '<button type="button" class="uiverse-sky-switch" id="header-theme-switch" role="switch" aria-checked="true">' +
              '<span class="sky-stars" aria-hidden="true"><span></span><span></span><span></span></span>' +
              '<span class="sky-clouds" aria-hidden="true"></span>' +
              '<span class="sky-orb" aria-hidden="true"></span>' +
              '<span class="theme-switch-label sr-only">' + (lang === 'en' ? 'Light' : 'Clair') + '</span>' +
            '</button>' +
            '<a class="bousc" title="' + t.searchTitle + '" aria-label="' + t.searchTitle + '" href="recherche.html">' +
              '<svg class="loupe" viewBox="0 0 24 24" aria-hidden="true">' +
                '<circle cx="11" cy="11" r="7.5"></circle>' +
                '<line x1="16.5" y1="16.5" x2="21" y2="21"></line>' +
              '</svg>' +
            '</a>' +
            '<button type="button" class="lang-switch" id="lang-toggle" title="' + t.langSwitchTitle + '">' + t.langSwitchBtn + '</button>' +
            '<button type="button" class="akuma-menu-btn" id="mobile-menu-btn" aria-expanded="false" aria-controls="akuma-mobile-drawer" aria-label="' + t.menuOpen + '">' +
              '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">' +
                '<line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/>' +
              '</svg>' +
            '</button>' +
          '</div>' +
        '</div>' +
        '<nav id="akuma-mobile-drawer" class="akuma-mobile-drawer" aria-label="Menu mobile" hidden>' +
          '<a href="index.html">' + t.home + '</a>' +
          '<a href="arabe.html">' + t.navArabic + '</a>' +
          '<a href="conversion.html">' + t.navConverter + '</a>' +
          '<a href="dictionnaire.html">' + t.navDict + '</a>' +
          '<a href="unicode.html">' + t.navUnicode + '</a>' +
          '<a href="alphabet.html">Alphabet</a>' +
          '<a href="test.html?lang=arabe">' + t.navQuiz + '</a>' +
          '<a href="recherche.html">' + t.search + '</a>' +
        '</nav>';

      const cmdkBtn = document.getElementById('header-cmdk-btn');
      if (cmdkBtn) {
        cmdkBtn.addEventListener('click', () => {
          if (window.AKUMALANG_FEATURES && typeof window.AKUMALANG_FEATURES.openCommandPalette === 'function') {
            window.AKUMALANG_FEATURES.openCommandPalette();
          }
        });
      }

      const menuBtn = document.getElementById('mobile-menu-btn');
      const drawer = document.getElementById('akuma-mobile-drawer');
      if (menuBtn && drawer) {
        menuBtn.addEventListener('click', () => {
          const isOpen = !drawer.hidden;
          drawer.hidden = isOpen;
          menuBtn.setAttribute('aria-expanded', String(!isOpen));
          menuBtn.setAttribute('aria-label', isOpen ? t.menuOpen : t.menuClose);
        });
      }
    }

    const footer = document.getElementById('akuma-footer');
    if (footer) {
      footer.className = 'footer';
      footer.innerHTML =
        '<nav aria-label="Pied de page">' +
          '<a href="index.html">' + t.home + '</a>' +
          '<span class="sep" aria-hidden="true">•</span>' +
          '<a href="arabe.html">Arabe</a>' +
          '<span class="sep" aria-hidden="true">•</span>' +
          '<a href="recherche.html">' + t.search + '</a>' +
          '<span class="sep" aria-hidden="true">•</span>' +
          '<a href="nouveautes.html">' + t.news + '</a>' +
          '<span class="sep" aria-hidden="true">•</span>' +
          '<a href="plan.html">' + t.sitemap + '</a>' +
          '<span class="sep" aria-hidden="true">•</span>' +
          '<a href="presentation.html">' + t.about + '</a>' +
          '<span class="sep" aria-hidden="true">•</span>' +
          '<a class="b" href="contact.html">' +
            '<svg class="icon-footer" viewBox="0 0 24 24" aria-hidden="true">' +
              '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>' +
              '<polyline points="22,6 12,13 2,6"></polyline>' +
            '</svg> ' + t.contact +
          '</a>' +
        '</nav>' +
        '<p class="akuma-copyright"><a class="co" href="contact.html">© Akumalang 2026</a></p>';
    }

    applyI18nNodes(lang);

    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        const nextLang = getStoredLang() === 'fr' ? 'en' : 'fr';
        localStorage.setItem(LANG_KEY, nextLang);
        document.documentElement.lang = nextLang;
        renderHeaderFooter();
        if (typeof window.updateAkumalangThemeLabels === 'function') {
          window.updateAkumalangThemeLabels();
        }
        const sw = document.getElementById('header-theme-switch');
        if (sw && typeof window.toggleAkumalangTheme === 'function') {
          sw.addEventListener('click', window.toggleAkumalangTheme);
        }
        document.dispatchEvent(new CustomEvent('akumalang:langchange', { detail: { lang: nextLang } }));
      });
    }
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMobileNav(true);
    }
  });

  function applyI18nNodes(lang) {
    const t = translations[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (t[key] !== undefined) {
        if (el.tagName === 'INPUT' && (el.type === 'button' || el.type === 'submit')) {
          el.value = t[key];
        } else {
          el.textContent = t[key];
        }
      }
    });
    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const key = el.getAttribute('data-i18n-title');
      if (t[key] !== undefined) {
        el.title = t[key];
      }
    });
    document.querySelectorAll('[data-fr][data-en]').forEach((el) => {
      el.textContent = lang === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-fr');
    });
  }

  window.akumalangGetLang = getStoredLang;
  window.closeAkumaMobileNav = closeMobileNav;
  window.renderAkumalangLayout = function (meta) {
    const header = document.getElementById('akuma-header');
    if (header && meta) {
      header.dataset.titleFr = meta.titleFr || 'Clavier multilingue';
      header.dataset.titleEn = meta.titleEn || header.dataset.titleFr;
      header.dataset.subAr = meta.subAr || '';
      header.dataset.crumbFr = meta.crumbFr !== undefined ? meta.crumbFr : '';
      header.dataset.crumbEn = meta.crumbEn !== undefined ? meta.crumbEn : header.dataset.crumbFr;
    }
    renderHeaderFooter();
    if (typeof window.bindAkumalangModeControls === 'function') {
      window.bindAkumalangModeControls();
    }
  };
  window.applyAkumalangI18n = function () {
    applyI18nNodes(getStoredLang());
  };
  renderHeaderFooter();
})();
