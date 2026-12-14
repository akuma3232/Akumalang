// Akumalang — Power Features: Command Palette (Ctrl+K), Pins & Recents,
// Draft Auto-Save, Snippet History, Web Speech TTS, Arabic Shape Inspector, Share Links

(function () {
  const PINS_KEY = 'akuma_pins_v1';
  const RECENTS_KEY = 'akuma_recents_v1';
  const DRAFTS_KEY = 'akuma_drafts_v1';
  const HISTORY_KEY = 'akuma_history_v1';

  const NON_CONNECTING_RIGHT = new Set([
    'ا', 'أ', 'إ', 'آ', 'ٱ', 'د', 'ذ', 'ر', 'ز', 'و', 'ؤ', 'ة', 'ى', 'ء'
  ]);
  const ARABIC_DIACRITICS_RE = /[\u064B-\u065F\u0670\u06D6-\u06ED]/;
  const ARABIC_LETTER_RE = /[\u0621-\u064A\u0671-\u06D3]/;

  const TOOL_PAGES = [
    { name: 'Clavier multilingue (Accueil)', nameEn: 'Multilingual Keyboard (Home)', url: 'index.html', tag: 'Accueil' },
    { name: 'Clavier arabe', nameEn: 'Arabic Keyboard', url: 'arabe.html', tag: 'Clavier' },
    { name: 'Clavier arabe translittéré', nameEn: 'Arabic Latin Keyboard', url: 'clavier-latin.html', tag: 'Clavier' },
    { name: 'Clavier alphabet arabe étendu', nameEn: 'Extended Arabic Keyboard', url: 'clavier-alphabet-arabe.html', tag: 'Clavier' },
    { name: 'Conversion en alphabet latin & Arabizi', nameEn: 'Script ↔ Latin & Arabizi Converter', url: 'conversion.html', tag: 'Outil' },
    { name: 'Conversion Arabizi (3, 7, 5) ↔ Arabe', nameEn: 'Arabizi (3, 7, 5) ↔ Arabic', url: 'conversion.html?lang=arabizi', tag: 'Outil' },
    { name: 'Conversion majuscules ↔ minuscules', nameEn: 'Case Converter', url: 'conversion-casse.html', tag: 'Outil' },
    { name: 'Conversion en code morse', nameEn: 'Morse Code Converter', url: 'morse.html', tag: 'Outil' },
    { name: 'Inspecteur Unicode & Codepoints', nameEn: 'Unicode & Codepoint Inspector', url: 'unicode.html', tag: 'Outil' },
    { name: 'Dictionnaire arabe & lexique personnel', nameEn: 'Arabic Dictionary & Custom Words', url: 'dictionnaire.html', tag: 'Apprendre' },
    { name: 'Alphabet arabe & prononciation', nameEn: 'Arabic Alphabet & Shapes', url: 'alphabet.html', tag: 'Apprendre' },
    { name: 'Test en ligne & Cartes mémoire', nameEn: 'Quiz & Flashcards', url: 'test.html?lang=arabe', tag: 'Apprendre' },
    { name: 'Calendrier romain', nameEn: 'Roman Calendar', url: 'calendrier-romain.html', tag: 'Outil' },
    { name: 'Calculatrice en ligne', nameEn: 'Online Calculator', url: 'calculatrice.html', tag: 'Outil' },
    { name: 'Nouveautés', nameEn: "What's New", url: 'nouveautes.html', tag: 'Info' },
    { name: 'Plan du site', nameEn: 'Site Map', url: 'plan.html', tag: 'Info' },
    { name: 'Recherche', nameEn: 'Search', url: 'recherche.html', tag: 'Info' },
    { name: 'Présentation', nameEn: 'About', url: 'presentation.html', tag: 'Info' },
    { name: 'Contact', nameEn: 'Contact', url: 'contact.html', tag: 'Info' }
  ];

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {}
  }

  function normalizeSearch(s) {
    return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[-–—]/g, ' ');
  }

  // ---- Pinned Favorites & Recent Keyboards ----
  function getPins() {
    return readJson(PINS_KEY, []);
  }

  function isPinned(url) {
    return getPins().some((p) => p.url === url);
  }

  function togglePin(url, label) {
    let pins = getPins();
    const exists = pins.some((p) => p.url === url);
    if (exists) {
      pins = pins.filter((p) => p.url !== url);
    } else {
      pins.unshift({ url, label });
      pins = pins.slice(0, 12);
    }
    writeJson(PINS_KEY, pins);
    renderHomeQuickHistory();
    return !exists;
  }

  function getRecents() {
    return readJson(RECENTS_KEY, []);
  }

  function recordRecent(url, label) {
    if (!url || url === 'index.html') return;
    let recents = getRecents().filter((r) => r.url !== url);
    recents.unshift({ url, label });
    writeJson(RECENTS_KEY, recents.slice(0, 6));
    renderHomeQuickHistory();
  }

  function renderHomeQuickHistory() {
    const host = document.getElementById('home-pins-recents');
    if (!host) return;
    const pins = getPins();
    const recents = getRecents().filter((r) => !pins.some((p) => p.url === r.url));
    if (!pins.length && !recents.length) {
      host.hidden = true;
      host.innerHTML = '';
      return;
    }
    const isEn = document.documentElement.lang === 'en';
    host.hidden = false;
    let html = '<div class="akuma-pr-wrap">';
    if (pins.length) {
      html += '<div class="akuma-pr-group"><span class="akuma-pr-label">' + (isEn ? '★ Pinned' : '★ Épinglés') + '</span><div class="akuma-chip-list">';
      pins.forEach((p) => {
        html += '<a class="akuma-chip akuma-chip-pin" href="' + escapeAttr(p.url) + '">★ ' + escapeHtml(p.label) + '</a>';
      });
      html += '</div></div>';
    }
    if (recents.length) {
      html += '<div class="akuma-pr-group"><span class="akuma-pr-label">' + (isEn ? 'Recent' : 'Récents') + '</span><div class="akuma-chip-list">';
      recents.forEach((r) => {
        html += '<a class="akuma-chip" href="' + escapeAttr(r.url) + '">' + escapeHtml(r.label) + '</a>';
      });
      html += '</div></div>';
    }
    html += '</div>';
    host.innerHTML = html;
  }

  // ---- Draft Auto-Save & Snippet History ----
  function saveDraft(routeKey, text) {
    if (!routeKey) return;
    const drafts = readJson(DRAFTS_KEY, {});
    if (!text || !text.trim()) {
      delete drafts[routeKey];
    } else {
      drafts[routeKey] = text.slice(0, 20000);
    }
    writeJson(DRAFTS_KEY, drafts);
  }

  function loadDraft(routeKey) {
    if (!routeKey) return '';
    const drafts = readJson(DRAFTS_KEY, {});
    return drafts[routeKey] || '';
  }

  function getHistory() {
    return readJson(HISTORY_KEY, []);
  }

  function saveHistorySnippet(text) {
    const clean = (text || '').replace(/\u200b/g, '').trim();
    if (!clean) return;
    let list = getHistory().filter((item) => item.text !== clean);
    list.unshift({ text: clean.slice(0, 600), at: Date.now() });
    writeJson(HISTORY_KEY, list.slice(0, 15));
  }

  function openHistoryDialog(targetTextareaId) {
    const isEn = document.documentElement.lang === 'en';
    let dlg = document.getElementById('akuma-history-dialog');
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.id = 'akuma-history-dialog';
      dlg.className = 'akuma-dialog';
      dlg.setAttribute('aria-labelledby', 'hist-dialog-title');
      document.body.appendChild(dlg);
      dlg.addEventListener('click', (e) => {
        if (e.target === dlg) dlg.close('backdrop');
      });
    }

    const items = getHistory();
    let listHtml = '';
    if (!items.length) {
      listHtml = '<p class="akuma-meta-line">' + (isEn ? 'No saved snippets yet. Copying text adds it to history.' : 'Aucun extrait enregistré pour le moment. Copier un texte l’ajoute ici.') + '</p>';
    } else {
      listHtml = '<div class="akuma-hist-list">';
      items.forEach((it, idx) => {
        listHtml +=
          '<div class="akuma-hist-item">' +
            '<span class="akuma-hist-text">' + escapeHtml(it.text) + '</span>' +
            '<button type="button" class="bf akuma-hist-use" data-idx="' + idx + '">' + (isEn ? 'Insert' : 'Insérer') + '</button>' +
          '</div>';
      });
      listHtml += '</div>';
    }

    dlg.innerHTML =
      '<div class="akuma-dialog-head">' +
        '<h2 id="hist-dialog-title">' + (isEn ? 'Typing History' : 'Historique de saisie') + '</h2>' +
        '<button type="button" class="effb" id="hist-close-btn" aria-label="' + (isEn ? 'Close' : 'Fermer') + '">✕</button>' +
      '</div>' +
      '<div class="akuma-dialog-body">' +
        listHtml +
        (items.length ? '<div style="margin-top:0.85rem; text-align:right;"><button type="button" class="bf" id="hist-clear-btn">' + (isEn ? 'Clear history' : 'Vider l’historique') + '</button></div>' : '') +
      '</div>';

    const opener = document.activeElement;
    dlg.querySelector('#hist-close-btn').addEventListener('click', () => dlg.close());
    dlg.querySelectorAll('.akuma-hist-use').forEach((btn) => {
      btn.addEventListener('click', () => {
        const entry = items[Number(btn.dataset.idx)];
        const bar = document.getElementById(targetTextareaId || 'bar');
        if (entry && bar) {
          bar.value += (bar.value ? ' ' : '') + entry.text;
          bar.dispatchEvent(new Event('input', { bubbles: true }));
          bar.focus();
        }
        dlg.close();
      });
    });
    const clearBtn = dlg.querySelector('#hist-clear-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        writeJson(HISTORY_KEY, []);
        openHistoryDialog(targetTextareaId);
      });
    }
    dlg.addEventListener('close', () => opener?.focus?.(), { once: true });
    if (typeof dlg.showModal === 'function') dlg.showModal();
  }

  // ---- Web Speech Pronunciation ----
  function speakText(text, langCode) {
    const clean = (text || '').replace(/\u200b/g, '').trim();
    const isEn = document.documentElement.lang === 'en';
    if (!clean) {
      showStatusToast(isEn ? 'Nothing to read aloud yet.' : 'Saisissez du texte avant d’écouter.');
      return;
    }
    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
      showStatusToast(isEn ? 'Speech synthesis is not supported by this browser.' : 'La synthèse vocale n’est pas disponible sur ce navigateur.');
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(clean);
      utt.lang = langCode || 'ar-SA';
      utt.rate = 0.92;
      window.speechSynthesis.speak(utt);
    } catch (e) {
      showStatusToast(isEn ? 'Unable to play speech.' : 'Lecture vocale indisponible.');
    }
  }

  // ---- Live Arabic Word-Shape Inspector ----
  function analyzeArabicShapes(text) {
    const clean = (text || '').replace(/\u200b/g, '').trim();
    if (!clean) return [];
    const tokens = clean.split(/\s+/).filter(Boolean);
    const lastWord = tokens[tokens.length - 1] || '';
    const letters = Array.from(lastWord).filter((ch) => ARABIC_LETTER_RE.test(ch) && !ARABIC_DIACRITICS_RE.test(ch));
    const len = letters.length;
    if (!len) return [];

    return letters.map((ch, i) => {
      const prev = i > 0 ? letters[i - 1] : null;
      const next = i < len - 1 ? letters[i + 1] : null;
      const prevConnectsAfter = prev !== null && !NON_CONNECTING_RIGHT.has(prev);
      const currConnectsAfter = !NON_CONNECTING_RIGHT.has(ch) && next !== null;

      let formKey = 'isolated';
      let rendered = ch;
      if (prevConnectsAfter && currConnectsAfter) {
        formKey = 'medial';
        rendered = 'ـ' + ch + 'ـ';
      } else if (prevConnectsAfter) {
        formKey = 'final';
        rendered = 'ـ' + ch;
      } else if (currConnectsAfter) {
        formKey = 'initial';
        rendered = ch + 'ـ';
      }
      return { base: ch, formKey, rendered };
    });
  }

  function renderArabicShapeInspector(text, container) {
    if (!container) return;
    const isEn = document.documentElement.lang === 'en';
    const items = analyzeArabicShapes(text);
    const labels = isEn
      ? { isolated: 'Isolated', initial: 'Initial', medial: 'Medial', final: 'Final' }
      : { isolated: 'Isolée', initial: 'Initiale', medial: 'Médiane', final: 'Finale' };

    if (!items.length) {
      container.innerHTML =
        '<span class="akuma-shape-empty">' +
          (isEn ? 'Type an Arabic word to inspect Isolated / Initial / Medial / Final letter shapes.' : 'Tapez un mot arabe pour voir la forme de chaque lettre (isolée / initiale / médiane / finale).') +
        '</span>';
      return;
    }

    container.innerHTML =
      '<div class="akuma-shape-header">' + (isEn ? 'Last word breakdown:' : 'Décomposition du dernier mot :') + '</div>' +
      '<div class="akuma-shape-row" dir="rtl">' +
      items.map((it) =>
        '<div class="akuma-shape-pill">' +
          '<span class="akuma-shape-glyph" lang="ar">' + escapeHtml(it.rendered) + '</span>' +
          '<span class="akuma-shape-meta">' + labels[it.formKey] + '</span>' +
        '</div>'
      ).join('') +
      '</div>';
  }

  // ---- Shareable URL ----
  async function copyShareLink(routePath, text) {
    const clean = (text || '').replace(/\u200b/g, '').trim();
    const isEn = document.documentElement.lang === 'en';
    const base = window.location.href.split('#')[0];
    const [pathOnly, queryOnly] = (routePath || 'index.html').split('?');
    const qp = new URLSearchParams(queryOnly || '');
    if (clean) qp.set('text', clean);
    else qp.delete('text');
    const qs = qp.toString();
    const fullUrl = base + '#' + pathOnly + (qs ? '?' + qs : '');
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(fullUrl);
      }
      showStatusToast(isEn ? 'Shareable link copied to clipboard!' : 'Lien de partage copié !');
    } catch (e) {
      showStatusToast(isEn ? 'Share link updated in address bar.' : 'Lien prêt.');
      history.replaceState(null, '', '#' + pathOnly + (qs ? '?' + qs : ''));
    }
  }

  function showStatusToast(msg) {
    const el = document.getElementById('copymes');
    if (el) {
      el.textContent = msg;
      el.classList.add('visible');
      clearTimeout(el._toastTimer);
      el._toastTimer = setTimeout(() => el.classList.remove('visible'), 2200);
    }
  }

  // ---- Global Command Palette (Ctrl+K / Cmd+K) ----
  let cmdkActiveIdx = 0;
  let cmdkMatches = [];

  function ensureCmdkDialog() {
    let dlg = document.getElementById('akuma-cmdk-dialog');
    if (dlg) return dlg;
    dlg = document.createElement('dialog');
    dlg.id = 'akuma-cmdk-dialog';
    dlg.className = 'akuma-dialog akuma-cmdk-dialog';
    dlg.setAttribute('aria-labelledby', 'cmdk-title');
    dlg.innerHTML =
      '<div class="akuma-dialog-head">' +
        '<h2 id="cmdk-title" data-fr="Accès rapide (240+ scripts & outils)" data-en="Quick Switcher (240+ scripts & tools)">Accès rapide (240+ scripts &amp; outils)</h2>' +
        '<button type="button" class="effb" id="cmdk-close" aria-label="Fermer">✕</button>' +
      '</div>' +
      '<div class="akuma-dialog-body">' +
        '<label for="cmdk-input" class="sr-only">Rechercher un clavier ou outil</label>' +
        '<input type="search" id="cmdk-input" class="akuma-input" autocomplete="off" placeholder="Taper une langue ou un outil (ex : arabe, unicode, arabizi, grec...)">' +
        '<div id="cmdk-results" class="akuma-cmdk-results" role="listbox"></div>' +
      '</div>';
    document.body.appendChild(dlg);

    const input = dlg.querySelector('#cmdk-input');
    const results = dlg.querySelector('#cmdk-results');
    const closeBtn = dlg.querySelector('#cmdk-close');

    function renderList(q) {
      const nq = normalizeSearch(q.trim());
      const kbApi = window.AKUMALANG_KEYBOARDS;
      const kbItems = kbApi ? kbApi.CATALOG.map(([slug, label]) => ({
        name: label,
        nameEn: label,
        url: kbApi.getKeyboardUrl(slug),
        tag: 'Clavier'
      })) : [];
      const all = [...TOOL_PAGES, ...kbItems];
      const seen = new Set();
      cmdkMatches = all.filter((it) => {
        if (seen.has(it.url)) return false;
        const ok = !nq || normalizeSearch(it.name + ' ' + (it.nameEn || '') + ' ' + it.tag).includes(nq);
        if (ok) seen.add(it.url);
        return ok;
      }).slice(0, 18);

      cmdkActiveIdx = 0;
      paintList();
    }

    function paintList() {
      const isEn = document.documentElement.lang === 'en';
      if (!cmdkMatches.length) {
        results.innerHTML = '<p class="akuma-meta-line">' + (isEn ? 'No matching keyboards or tools.' : 'Aucun clavier ou outil trouvé.') + '</p>';
        return;
      }
      results.innerHTML = cmdkMatches.map((it, i) =>
        '<a href="' + escapeAttr(it.url) + '" class="akuma-cmdk-item' + (i === cmdkActiveIdx ? ' is-selected' : '') + '" role="option" aria-selected="' + (i === cmdkActiveIdx) + '" data-idx="' + i + '">' +
          '<span>' + escapeHtml(isEn && it.nameEn ? it.nameEn : it.name) + '</span>' +
          '<span class="akuma-cmdk-tag">' + escapeHtml(it.tag) + '</span>' +
        '</a>'
      ).join('');
    }

    input.addEventListener('input', () => renderList(input.value));
    input.addEventListener('keydown', (e) => {
      if (!cmdkMatches.length) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        cmdkActiveIdx = (cmdkActiveIdx + 1) % cmdkMatches.length;
        paintList();
        results.querySelector('.is-selected')?.scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        cmdkActiveIdx = (cmdkActiveIdx - 1 + cmdkMatches.length) % cmdkMatches.length;
        paintList();
        results.querySelector('.is-selected')?.scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const chosen = cmdkMatches[cmdkActiveIdx];
        if (chosen && typeof window.akumaNavigate === 'function') {
          dlg.close();
          window.akumaNavigate(chosen.url);
        }
      }
    });

    results.addEventListener('click', () => dlg.close());
    closeBtn.addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', (e) => {
      if (e.target === dlg) dlg.close('backdrop');
    });
    dlg._renderList = renderList;
    return dlg;
  }

  function openCommandPalette() {
    const dlg = ensureCmdkDialog();
    const opener = document.activeElement;
    const input = dlg.querySelector('#cmdk-input');
    input.value = '';
    dlg._renderList('');
    dlg.addEventListener('close', () => opener?.focus?.(), { once: true });
    if (typeof dlg.showModal === 'function') {
      dlg.showModal();
      input.focus();
    }
  }

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openCommandPalette();
    }
  });

  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function escapeAttr(s) {
    return escapeHtml(s);
  }

  window.AKUMALANG_FEATURES = {
    TOOL_PAGES,
    getPins,
    isPinned,
    togglePin,
    getRecents,
    recordRecent,
    renderHomeQuickHistory,
    saveDraft,
    loadDraft,
    saveHistorySnippet,
    openHistoryDialog,
    speakText,
    renderArabicShapeInspector,
    copyShareLink,
    openCommandPalette,
    showStatusToast,
    escapeHtml
  };
})();
