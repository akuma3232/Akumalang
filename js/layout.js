// Akumalang — Shared logo-free header, footer, and FR/EN UI language switcher

(function () {
  const LANG_KEY = 'akumalang_lang';

  const translations = {
    fr: {
      navClavier: 'Clavier',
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
      copiedMsg: '\u2705 copié dans le presse-papier\u202f!',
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
      copiedMsg: '\u2705 copied to clipboard!',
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

  function renderHeaderFooter() {
    const lang = getStoredLang();
    document.documentElement.lang = lang;
    const t = translations[lang];

    const header = document.getElementById('akuma-header');
    if (header) {
      const titleFr = header.dataset.titleFr || header.dataset.title || 'Clavier arabe';
      const titleEn = header.dataset.titleEn || titleFr;
      const subAr = header.dataset.subAr || '';
      const crumbFr = header.dataset.crumbFr !== undefined ? header.dataset.crumbFr : 'arabe';
      const crumbEn = header.dataset.crumbEn !== undefined ? header.dataset.crumbEn : crumbFr;
      const parentHref = header.dataset.parentHref || 'index.html';
      const parentFr = header.dataset.parentFr || t.navClavier;
      const parentEn = header.dataset.parentEn || parentFr;

      const title = lang === 'en' ? titleEn : titleFr;
      const crumb = lang === 'en' ? crumbEn : crumbFr;
      const parentLabel = lang === 'en' ? parentEn : parentFr;
      const breadcrumbHtml = crumb
        ? '<p class="akuma-breadcrumb"><a href="' + parentHref + '">' + parentLabel + '</a> &gt; ' + crumb + '</p>'
        : '<p class="akuma-breadcrumb"><a href="' + parentHref + '">' + parentLabel + '</a></p>';

      header.className = 'akuma-header';
      header.innerHTML =
        '<div class="akuma-header-left">' +
          '<a class="akuma-brand" href="index.html">Akumalang</a>' +
          breadcrumbHtml +
        '</div>' +
        '<div class="akuma-header-center">' +
          '<h1>' + title + '</h1>' +
          (subAr ? '<span class="lar" lang="ar">' + subAr + '</span>' : '') +
        '</div>' +
        '<div class="akuma-header-right">' +
          '<button type="button" class="theme-switch" id="header-theme-switch" role="switch" aria-checked="true">' +
            '<span class="theme-switch-track" aria-hidden="true"><span class="theme-switch-thumb"></span></span>' +
            '<span class="theme-switch-label">' + (lang === 'en' ? 'Light' : 'Clair') + '</span>' +
          '</button>' +
          '<a class="bousc" title="' + t.searchTitle + '" href="recherche.html">' +
            '<svg class="loupe" viewBox="0 0 24 24" aria-hidden="true">' +
              '<circle cx="14" cy="10" r="8"></circle>' +
              '<line x1="8.35" y1="15.65" x2="2" y2="22"></line>' +
            '</svg>' +
          '</a>' +
          '<button type="button" class="lang-switch" id="lang-toggle" title="' + t.langSwitchTitle + '">' + t.langSwitchBtn + '</button>' +
        '</div>';
    }

    const footer = document.getElementById('akuma-footer');
    if (footer) {
      footer.className = 'footer';
      footer.innerHTML =
        '<nav>' +
          '<a href="index.html">' + t.home + '</a>' +
          '<span class="sep">•</span>' +
          '<a href="arabe.html">Arabe</a>' +
          '<span class="sep">•</span>' +
          '<a href="recherche.html">' + t.search + '</a>' +
          '<span class="sep">•</span>' +
          '<a href="nouveautes.html">' + t.news + '</a>' +
          '<span class="sep">•</span>' +
          '<a href="plan.html">' + t.sitemap + '</a>' +
          '<span class="sep">•</span>' +
          '<a href="presentation.html">' + t.about + '</a>' +
          '<span class="sep">•</span>' +
          '<a class="b" href="contact.html">' +
            '<svg class="icon-footer" viewBox="0 0 24 24" aria-hidden="true">' +
              '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>' +
              '<polyline points="22,6 12,13 2,6"></polyline>' +
            '</svg> ' + t.contact +
          '</a>' +
        '</nav>' +
        '<p><a class="co" href="contact.html">© Akumalang 2026</a></p>';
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
        // Re-bind header theme switch click after header re-render
        const sw = document.getElementById('header-theme-switch');
        if (sw && typeof window.toggleAkumalangTheme === 'function') {
          sw.addEventListener('click', window.toggleAkumalangTheme);
        }
        document.dispatchEvent(new CustomEvent('akumalang:langchange', { detail: { lang: nextLang } }));
      });
    }
  }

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
  renderHeaderFooter();
})();
