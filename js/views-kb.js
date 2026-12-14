// Akumalang — SPA Keyboard Views (BiDi, Pin, Drafts, History, TTS, Shape Inspector, Share)

(function () {
  function inferSpeechLang(slug, langAttr) {
    if (langAttr === 'ar' || slug === 'arabe' || slug === 'arabe_alphabet') return 'ar-SA';
    const s = (slug || '').toLowerCase();
    if (s.includes('persan')) return 'fa-IR';
    if (s.includes('ourdou')) return 'ur-PK';
    if (s.includes('russe')) return 'ru-RU';
    if (s.includes('ukrainien')) return 'uk-UA';
    if (s.includes('grec')) return 'el-GR';
    if (s.includes('hebreu')) return 'he-IL';
    if (s.includes('japon') || s === 'hiragana' || s === 'katakana') return 'ja-JP';
    if (s.includes('hangeul') || s.includes('coreen')) return 'ko-KR';
    if (s.includes('chinois') || s === 'wu' || s === 'cantonais') return 'zh-CN';
    if (s.includes('hindi') || s.includes('sanskrit')) return 'hi-IN';
    if (s.includes('turc')) return 'tr-TR';
    if (s.includes('allemand')) return 'de-DE';
    if (s.includes('espagnol')) return 'es-ES';
    if (s.includes('italien')) return 'it-IT';
    if (s.includes('portugais')) return 'pt-PT';
    if (s.includes('polski') || s.includes('polonais')) return 'pl-PL';
    if (s.includes('francais')) return 'fr-FR';
    return 'en-US';
  }

  function renderSubnav(linksHtml) {
    return (
      '<nav class="akuma-subnav" aria-label="Navigation clavier">' +
        '<a class="akuma-back-btn" href="index.html" data-fr="← Tous les claviers" data-en="← All keyboards">← Tous les claviers</a>' +
        '<div class="cg">' + linksHtml + '</div>' +
      '</nav>'
    );
  }

  function renderToolbar(opts, extraKeysHtml) {
    const dictBtn = opts.showDict
      ? '<a class="bf" href="dictionnaire.html" data-i18n="dict" data-i18n-title="dictTitle" title="recherche &amp; traduction">dictionnaire</a>'
      : '';
    const langAttr = opts.lang ? ' lang="' + opts.lang + '"' : '';
    const isRtl = opts.rtl !== false;
    const dirAttr = isRtl ? ' dir="rtl"' : ' dir="ltr"';
    const fontClass = isRtl ? '' : ' cadr-ltr';
    const areaLabel = opts.lang === 'ar' ? 'Zone de saisie arabe' : 'Zone de saisie du clavier virtuel';
    const shapeHtml = opts.showShapeInspector
      ? '<div id="arabic-shape-inspector" class="akuma-shape-inspector" aria-live="polite"></div>'
      : '';

    return (
      '<section class="akuma-kb-shell center notranslate" translate="no" aria-label="Espace de saisie">' +
        '<div class="supca">' +
          '<div class="entete">' +
            '<label for="curseur" data-i18n="sizeLabel">taille&#x202F;:</label>' +
            '<input type="range" id="curseur" min="1" max="3" step="0.1" value="1.8">' +
            '<span class="akuma-size-badge" id="size-badge" aria-live="polite">1.8 rem</span>' +
          '</div>' +
          '<div class="akuma-supca-right">' +
            '<button type="button" class="bf akuma-pin-btn" id="kb-pin-btn" aria-pressed="false" title="Épingler ce clavier">☆ Épingler</button>' +
            '<div class="akuma-select-wrap">' +
              '<label for="kb-select" class="sr-only" data-fr="Changer de clavier" data-en="Switch keyboard">Changer de clavier</label>' +
              '<select id="kb-select" class="bf akuma-select"></select>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="akuma-textarea-wrap">' +
          '<label for="bar" class="sr-only">' + areaLabel + '</label>' +
          '<textarea autofocus autocomplete="off" spellcheck="false" id="bar" rows="4" class="cadr' + fontClass + '"' + langAttr + dirAttr + '></textarea>' +
          '<div class="akuma-textarea-footer">' +
            '<div class="akuma-bidi-strip" aria-label="Contrôles bidirectionnels">' +
              '<button type="button" class="akuma-mini-btn" id="btn-dir-toggle" title="Inverser sens RTL / LTR">' + (isRtl ? 'RTL ⇄ LTR' : 'LTR ⇄ RTL') + '</button>' +
              '<button type="button" class="akuma-mini-btn akuma-bidi-mark" data-mark="\u200F" title="Right-to-Left Mark (RLM U+200F)">RLM</button>' +
              '<button type="button" class="akuma-mini-btn akuma-bidi-mark" data-mark="\u200E" title="Left-to-Right Mark (LRM U+200E)">LRM</button>' +
              '<button type="button" class="akuma-mini-btn akuma-bidi-mark" data-mark="\u200D" title="Zero Width Joiner (ZWJ U+200D)">ZWJ</button>' +
              '<button type="button" class="akuma-mini-btn akuma-bidi-mark" data-mark="\u200C" title="Zero Width Non-Joiner (ZWNJ U+200C)">ZWNJ</button>' +
            '</div>' +
            '<div class="akuma-char-stats" aria-live="polite"><span id="char-count">0 car.</span><span id="word-count">0 mots</span></div>' +
          '</div>' +
        '</div>' +
        shapeHtml +
        '<div class="akuma-toolbar" role="toolbar" aria-label="Actions du clavier">' +
          '<button type="button" class="bf bf-primary" onclick="copy()" data-i18n="copy">copier</button>' +
          '<button type="button" class="bf" id="btn-speak-kb" title="Lire à voix haute">🔊 <span data-i18n="listen">écouter</span></button>' +
          '<button type="button" class="bf" id="btn-history-kb" title="Historique de saisie">🕘 <span data-i18n="history">historique</span></button>' +
          '<button type="button" class="bf" id="btn-share-kb" title="Copier un lien avec votre texte">🔗 <span data-i18n="share">partager</span></button>' +
          '<button type="button" class="bf" id="btn-unicode-kb" title="Analyser les codes Unicode">U+ Unicode</button>' +
          '<button type="button" class="bf" onclick="savetext()" data-i18n="save" data-i18n-title="saveTitle" title="enregistrer dans un fichier .txt">enregistrer</button>' +
          '<button type="button" class="bf" data-i18n="file" data-i18n-title="fileTitle" title="ouvrir un fichier .txt" onclick="document.getElementById(\'file-input\').click();">fichier</button>' +
          '<input type="file" id="file-input" class="sr-only" accept=".txt" aria-label="Importer un fichier texte" onchange="openFile(this)">' +
          dictBtn +
          '<button type="button" class="bf" onclick="alfa(\' \')" data-i18n="space">espace</button>' +
          '<button type="button" class="bf" id="btnExpand" aria-expanded="false" onclick="toggleExpand()" data-i18n="expand">déployer</button>' +
          '<button type="button" class="bf" id="theme-toggle" data-fr="mode sombre" data-en="Dark mode">mode sombre</button>' +
          '<button type="button" id="btn-effa" class="effa" onclick="reset_all()" data-i18n-title="clearTitle" title="effacer" aria-label="Effacer">' +
            '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>' +
          '</button>' +
        '</div>' +
        '<div id="copymes" role="status" aria-live="polite" aria-atomic="true" data-i18n="copiedMsg">Copié dans le presse-papier</div>' +
        (extraKeysHtml || '') +
      '</section>'
    );
  }

  function wireKeyboardEnhancements(root, opts) {
    const feat = window.AKUMALANG_FEATURES;
    const bar = document.getElementById('bar');
    if (!bar || !feat) return;

    const routeUrl = opts.routeUrl;
    const label = opts.label;
    const speechLang = inferSpeechLang(opts.slug, opts.lang);
    const isEn = document.documentElement.lang === 'en';

    feat.recordRecent(routeUrl, label);

    // Prefill from ?text= or saved draft
    const sharedText = opts.params && opts.params.get('text');
    if (sharedText !== null && sharedText !== undefined && sharedText !== '') {
      bar.value = sharedText;
    } else {
      const saved = feat.loadDraft(routeUrl);
      if (saved) bar.value = saved;
    }

    const shapeHost = document.getElementById('arabic-shape-inspector');
    const syncState = () => {
      feat.saveDraft(routeUrl, bar.value);
      if (shapeHost) feat.renderArabicShapeInspector(bar.value, shapeHost);
    };

    bar.addEventListener('input', syncState);
    bar.addEventListener('keyup', syncState);
    root.addEventListener('click', (ev) => {
      if (ev.target.closest('.bt, .bf, .effa, .akuma-bidi-mark')) {
        setTimeout(syncState, 0);
      }
    });
    syncState();

    // Pin button
    const pinBtn = document.getElementById('kb-pin-btn');
    function updatePinBtn() {
      if (!pinBtn) return;
      const pinned = feat.isPinned(routeUrl);
      pinBtn.setAttribute('aria-pressed', String(pinned));
      pinBtn.classList.toggle('is-pinned', pinned);
      pinBtn.textContent = pinned
        ? (isEn ? '★ Pinned' : '★ Épinglé')
        : (isEn ? '☆ Pin' : '☆ Épingler');
    }
    if (pinBtn) {
      updatePinBtn();
      pinBtn.addEventListener('click', () => {
        feat.togglePin(routeUrl, label);
        updatePinBtn();
      });
    }

    // RTL / LTR toggle & BiDi invisible marks
    const dirBtn = document.getElementById('btn-dir-toggle');
    if (dirBtn) {
      dirBtn.addEventListener('click', () => {
        const nextRtl = bar.dir !== 'rtl';
        bar.dir = nextRtl ? 'rtl' : 'ltr';
        bar.classList.toggle('cadr-ltr', !nextRtl);
        dirBtn.textContent = nextRtl ? 'RTL ⇄ LTR' : 'LTR ⇄ RTL';
        bar.focus();
      });
    }
    root.querySelectorAll('.akuma-bidi-mark').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (typeof alfa === 'function') alfa(btn.getAttribute('data-mark') || '');
      });
    });

    // TTS, History, Share, Unicode
    document.getElementById('btn-speak-kb')?.addEventListener('click', () => feat.speakText(bar.value, speechLang));
    document.getElementById('btn-history-kb')?.addEventListener('click', () => feat.openHistoryDialog('bar'));
    document.getElementById('btn-share-kb')?.addEventListener('click', () => feat.copyShareLink(routeUrl, bar.value));
    document.getElementById('btn-unicode-kb')?.addEventListener('click', () => {
      const txt = bar.value.replace(/\u200b/g, '').trim();
      window.akumaNavigate('unicode.html' + (txt ? ('?text=' + encodeURIComponent(txt)) : ''));
    });
  }

  function buildButtons(container, items, opts) {
    if (!container) return;
    items.forEach((entry) => {
      const ch = Array.isArray(entry) ? entry[0] : entry;
      const tip = Array.isArray(entry) ? (entry[1] || '') : '';
      const keyHint = Array.isArray(entry) ? (entry[2] || '') : '';
      const wrap = document.createElement('div');
      wrap.className = 'as';
      if (keyHint) {
        const hint = document.createElement('span');
        hint.className = 'akuma-key-hint';
        hint.textContent = keyHint;
        hint.setAttribute('aria-hidden', 'true');
        wrap.appendChild(hint);
      }
      const btn = document.createElement('input');
      btn.type = 'button';
      btn.className = 'bt';
      btn.value = ch;
      if (tip) btn.title = tip;
      if (opts && opts.nonArabicFont) {
        btn.classList.add('bt-latin');
      }
      btn.addEventListener('click', () => alfa(btn.value));
      wrap.appendChild(btn);
      container.appendChild(wrap);
    });
  }

  const ARABIC_GUIDE_HTML = `
<section class="pa reveal" aria-labelledby="arabic-guide-title">
  <h2 id="arabic-guide-title" class="akuma-section-title" data-fr="Mode d'emploi" data-en="Typing Guide">Mode d'emploi</h2>
  <p data-fr="Pour écrire directement avec le clavier d'ordinateur :" data-en="Type directly with your physical keyboard:">Pour écrire directement avec le clavier d'ordinateur&#x202F;:</p>
  <ul>
    <li>Pour les lettres emphatiques, écrire en majuscule&#x202F;: <span class="x">H, S, D, T, Z</span></li>
    <li>Pour ajouter un diacritique, taper une apostrophe&#x202F;: <span class="x">t', H', d', s', S', T', g'</span></li>
    <li>Taper <span class="x">=a, =i, =u</span> pour ajouter un signe de vocalisation&#x202F;; taper <span class="x">==a, ==i, ==u</span> pour un <i>tanwīn</i></li>
    <li>Taper <span class="x">=w</span> pour un <i>šadda</i>, <span class="x">=o</span> pour un <i>sukūn</i>, et <span class="x">=</span> après un chiffre pour le chiffre arabe oriental (ex.&#x202F;: <span class="x">1=, 2=</span>)</li>
  </ul>
  <div class="akuma-guide-grid">
    <div class="akuma-table-wrap">
      <table class="tabl">
        <thead><tr><th colspan="2">Caractère</th><th>Taper</th></tr></thead>
        <tbody>
          <tr><td>hamza</td><td class="x-arabe" lang="ar">ء</td><td>- (tiret)</td></tr>
          <tr><td>&#xA0;</td><td class="x-arabe" lang="ar">ئ</td><td>y--</td></tr>
          <tr><td>&#xA0;</td><td class="x-arabe" lang="ar">ؤ</td><td>w--</td></tr>
          <tr><td>&#xA0;</td><td class="x-arabe" lang="ar">إ</td><td>a--</td></tr>
          <tr><td>&#xA0;</td><td class="x-arabe" lang="ar">أ</td><td>-a</td></tr>
          <tr><td>&#xA0;</td><td class="x-arabe" lang="ar">ءا</td><td>--a</td></tr>
          <tr><td>&#xA0;</td><td class="x-arabe" lang="ar">آ</td><td>aa</td></tr>
          <tr><td>ʾalif maqṣūra</td><td class="x-arabe" lang="ar">ى</td><td>Y</td></tr>
          <tr><td>tāʾ marbūṭa</td><td class="x-arabe" lang="ar">ة</td><td>h'</td></tr>
          <tr><td>&#xA0;</td><td class="x-arabe" lang="ar">لا</td><td>la</td></tr>
        </tbody>
      </table>
    </div>
    <div class="akuma-table-wrap">
      <table class="tabl">
        <thead><tr><th colspan="3">Équivalences (g, p, v, ch)</th><th>Taper</th></tr></thead>
        <tbody>
          <tr><td>Algérie, Tunisie</td><td>g</td><td class="x-arabe" lang="ar">ڨ</td><td>q'</td></tr>
          <tr><td>Maroc</td><td>g</td><td class="x-arabe" lang="ar">ڭ</td><td>k'</td></tr>
          <tr><td>&#xA0;</td><td>p</td><td class="x-arabe" lang="ar">پ</td><td>p ou b'</td></tr>
          <tr><td>Algérie, Tunisie</td><td>v</td><td class="x-arabe" lang="ar">ڢ</td><td>v</td></tr>
          <tr><td>Maroc</td><td>v</td><td class="x-arabe" lang="ar">ڤ</td><td>f'</td></tr>
          <tr><td>&#xA0;</td><td>ch</td><td class="x-arabe" lang="ar">چ</td><td>c ou j'</td></tr>
        </tbody>
      </table>
    </div>
  </div>
  <p class="akuma-note">
    <strong>Notes&#x202F;:</strong> Les caractères arabes changent de forme au début, au milieu ou à la fin d'un mot. Copier [Ctrl]+[C] &amp; Coller [Ctrl]+[V].
  </p>
</section>
<section class="akuma-feature-grid reveal" aria-label="Outils associés">
  <a class="akuma-feature-card" href="alphabet.html"><span class="akuma-feature-title" data-fr="Alphabet arabe →" data-en="Arabic Alphabet →">Alphabet arabe →</span><span class="akuma-feature-desc" data-fr="Graphie des lettres & prononciation" data-en="Letter shapes & pronunciation">Graphie des lettres &amp; prononciation</span></a>
  <a class="akuma-feature-card" href="test.html?lang=arabe"><span class="akuma-feature-title" data-fr="Test en ligne →" data-en="Online Quiz →">Test en ligne →</span><span class="akuma-feature-desc" data-fr="Reconnaître les 28 lettres arabes" data-en="Recognize the 28 Arabic letters">Reconnaître les 28 lettres arabes</span></a>
  <a class="akuma-feature-card" href="conversion.html?lang=arabizi"><span class="akuma-feature-title" data-fr="Arabizi (3, 7, 5) →" data-en="Arabizi (3, 7, 5) →">Arabizi (3, 7, 5) →</span><span class="akuma-feature-desc" data-fr="Convertir le chat arabe latinisé en écriture arabe" data-en="Convert chat Arabic into proper Arabic script">Convertir le chat arabe latinisé en écriture arabe</span></a>
  <a class="akuma-feature-card" href="unicode.html"><span class="akuma-feature-title" data-fr="Inspecteur Unicode →" data-en="Unicode Inspector →">Inspecteur Unicode →</span><span class="akuma-feature-desc" data-fr="Codepoints UTF-8 et entités HTML" data-en="UTF-8 codepoints and HTML entities">Codepoints UTF-8 et entités HTML</span></a>
</section>`;

  window.AKUMALANG_KB_VIEWS = {
    arabe(root, params) {
      const keysMarkup =
        '<div class="kb-groups">' +
          '<div class="kb-group">' +
            '<p class="kb-group-title" data-fr="Lettres arabes" data-en="Arabic letters">Lettres arabes</p>' +
            '<div class="kb-row rtl" id="ar-row-1"></div>' +
            '<div class="kb-row rtl kb-row-spaced" id="ar-row-2"></div>' +
          '</div>' +
          '<div class="kb-group kb-group-diac">' +
            '<p class="kb-group-title" data-fr="Voyelles & diacritiques (ḥarakāt)" data-en="Vowels & diacritics">Voyelles &amp; diacritiques (ḥarakāt)</p>' +
            '<div class="kb-row rtl" id="ar-row-diac"></div>' +
          '</div>' +
          '<div class="kb-group">' +
            '<p class="kb-group-title" data-fr="Formes spéciales, ponctuation & chiffres" data-en="Special forms, punctuation & numerals">Formes spéciales, ponctuation &amp; chiffres</p>' +
            '<div class="kb-row rtl" id="ar-row-special"></div>' +
            '<div class="kb-row rtl kb-row-spaced" id="ar-row-digits"></div>' +
          '</div>' +
        '</div>';

      root.innerHTML =
        renderSubnav('<a href="clavier-latin.html" data-i18n="latinKb">clavier latin</a><a href="conversion.html" data-i18n="conversion">conversion</a><a href="dictionnaire.html" data-i18n="arabicDict">dictionnaire arabe</a>') +
        renderToolbar({ lang: 'ar', rtl: true, showDict: true, showShapeInspector: true }, keysMarkup) +
        ARABIC_GUIDE_HTML;

      buildButtons(document.getElementById('ar-row-1'), [
        ['ا','al-ʾalif','a'],['ب','al-bāʾ','b'],['ت','al-tāʾ','t'],['ث','al-thāʾ',"'t"],
        ['ج','al-jīm','j'],['ح','al-ḥāʾ','Ḥ'],['خ','al-khāʾ',"'H"],['د','al-dāl','d'],
        ['ذ','al-dhāl',"'d"],['ر','al-rāʾ','r'],['ز','al-zāy','z'],['س','al-sīn','s'],
        ['ش','al-shīn',"'s"]
      ]);
      buildButtons(document.getElementById('ar-row-2'), [
        ['ص','al-ṣād','S'],['ض','al-ḍād','D'],['ط','al-ṭāʾ','T'],['ظ','al-ẓāʾ','Z'],
        ['ع','al-ʿayn','g'],['غ','al-ghayn',"'g"],['ف','al-fāʾ','f'],['ق','al-qāf','q'],
        ['ك','al-kāf','k'],['ل','al-lām','l'],['م','al-mīm','m'],['ن','al-nūn','n'],
        ['ه','al-hāʾ','h'],['و','al-wāw','w'],['ي','al-yāʾ','y'],['ء','al-hamza','-']
      ]);
      buildButtons(document.getElementById('ar-row-diac'), [
        ['◌َ','al-fatḥa'],['◌ً','tanwīn al-fatḥ'],['◌ُ','al-ḍamma'],['◌ٌ','tanwīn al-ḍamm'],
        ['◌ِ','al-kasra'],['◌ٍ','tanwīn al-kasr'],['◌ّ','al-šadda'],['◌ْ','al-sukūn'],
        ['◌ٰ','al-ʾalif al-khanjariyya'],['◌ٖ','ʾalif souscrit'],['◌ٗ','ḍamma inversée']
      ]);
      buildButtons(document.getElementById('ar-row-special'), [
        ['آ','ʾalif madda'],['ٱ','ʾalif waṣla'],['أ','hamza ʿalā ʾalif (supérieure)'],
        ['إ','hamza ʿalā ʾalif (inférieure)'],['ؤ','hamza ʿalā wāw'],['ئ','hamza ʿalā yāʾ'],
        ['ة','tāʾ marbūṭa'],['ى','ʾalif maqṣūra'],['،','al-fāṣila (virgule)'],
        ['؛','al-fāṣila al-manqūṭa (point-virgule)'],['؟','ʿalāmat al-ʾistifhām (point d’interrogation)'],
        ['«','guillemet ouvrant'],['»','guillemet fermant'],['ـ','al-taṭwīl']
      ]);
      buildButtons(document.getElementById('ar-row-digits'), [
        ['٠','raqum ṣifr','0'],['١','raqum wāḥid','1'],['٢','raqum ithnān','2'],['٣','raqum thalātha','3'],
        ['٤','raqum arbaʿa','4'],['٥','raqum khamsa','5'],['٦','raqum sitta','6'],['٧','raqum sabʿa','7'],
        ['٨','raqum thamāniya','8'],['٩','raqum tisʿa','9'],['٫','séparateur décimal'],['٬','séparateur de milliers'],['٪','pourcentage']
      ]);

      const dictBtn = root.querySelector('a.bf[href^="dictionnaire.html"]');
      if (dictBtn) {
        dictBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          const q = (document.getElementById('bar')?.value || '').trim();
          window.akumaNavigate('dictionnaire.html?q=' + encodeURIComponent(q));
        });
      }
      if (typeof window.bindArabicInput === 'function') window.bindArabicInput(document.getElementById('bar'));
      wireKeyboardEnhancements(root, { routeUrl: 'arabe.html', label: 'Clavier arabe', slug: 'arabe', lang: 'ar', params });
      return { titleFr: 'Clavier arabe', titleEn: 'Arabic Keyboard', subAr: 'العربية', crumbFr: 'arabe', crumbEn: 'arabic' };
    },

    clavierLatin(root, params) {
      root.innerHTML =
        renderSubnav('<a href="arabe.html">clavier arabe</a><a href="conversion.html">conversion</a><a href="dictionnaire.html">dictionnaire arabe</a>') +
        renderToolbar({ rtl: false, showDict: false }, '<div class="kb-group"><div class="kb-row" id="latin-keys"></div></div>');
      const keys = [
        ['ā','alif / a long'],['ī','yāʾ / i long'],['ū','wāw / u long'],['ē','e long'],['ō','o long'],
        ['ʾ','hamza'],['ʿ','ʿayn'],['ḥ','ḥāʾ'],['ḫ','khāʾ (DIN)'],['ẖ','khāʾ'],
        ['ṯ','thāʾ'],['ḏ','dhāl'],['š','shīn'],['ǧ','jīm'],['ġ','ghayn'],
        ['ṣ','ṣād'],['ḍ','ḍād'],['ṭ','ṭāʾ'],['ẓ','ẓāʾ'],['ẗ','tāʾ marbūṭa'],
        ['Ā','A long'],['Ī','I long'],['Ū','U long'],['Ḥ','Ḥāʾ'],['Ṣ','Ṣād'],['Ḍ','Ḍād'],['Ṭ','Ṭāʾ'],['Ẓ','Ẓāʾ'],['Š','Shīn'],['Ǧ','Jīm'],['Ġ','Ghayn'],['Ṯ','Thāʾ'],['Ḏ','Dhāl']
      ];
      buildButtons(document.getElementById('latin-keys'), keys, { nonArabicFont: true });
      wireKeyboardEnhancements(root, { routeUrl: 'clavier-latin.html', label: 'Arabe latin', slug: 'arabe_latin', lang: 'fr', params });
      return { titleFr: 'Clavier arabe translittéré', titleEn: 'Arabic Latin Keyboard', crumbFr: 'arabe latin', crumbEn: 'arabic latin' };
    },

    clavierAlphabetArabe(root, params) {
      root.innerHTML =
        renderSubnav('<a href="arabe.html">clavier arabe</a><a href="index.html">tous les claviers</a>') +
        renderToolbar({ lang: 'ar', rtl: true, showDict: false, showShapeInspector: true }, '<div class="kb-group"><div class="kb-row rtl" id="ext-keys"></div></div>');
      const letters = 'ا ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن ه و ي ء آ أ إ ؤ ئ ة ى پ چ ژ گ ک ی ڤ ڨ ڭ ٹ ڈ ڑ ں ہ ے ۆ ێ ڵ ڕ ە'.split(' ');
      buildButtons(document.getElementById('ext-keys'), letters);
      wireKeyboardEnhancements(root, { routeUrl: 'clavier-alphabet-arabe.html', label: 'Arabe étendu', slug: 'arabe_alphabet', lang: 'ar', params });
      return { titleFr: 'Clavier alphabet arabe étendu', titleEn: 'Extended Arabic Keyboard', subAr: 'الحروف الإضافية', crumbFr: 'alphabets arabes', crumbEn: 'arabic scripts' };
    },

    dynamic(root, slug, params) {
      const safeSlug = slug || 'francais';
      const cfg = window.AKUMALANG_KEYBOARDS.getKeyboardConfig(safeSlug);
      const routeUrl = 'clavier.html?k=' + encodeURIComponent(safeSlug);
      root.innerHTML =
        renderSubnav('<a href="arabe.html">clavier arabe</a><a href="index.html">tous les claviers</a>') +
        renderToolbar({ rtl: cfg.rtl, showDict: false }, '<div class="kb-group"><div class="kb-row' + (cfg.rtl ? ' rtl' : '') + '" id="dynamic-keys"></div></div>');
      const tokens = cfg.chars.trim().split(/\s+/);
      buildButtons(document.getElementById('dynamic-keys'), tokens, { nonArabicFont: !cfg.rtl });
      wireKeyboardEnhancements(root, { routeUrl, label: cfg.name, slug: safeSlug, lang: cfg.rtl ? 'ar' : '', params });
      return { titleFr: 'Clavier ' + cfg.name, titleEn: cfg.name + ' Keyboard', crumbFr: cfg.name, crumbEn: cfg.name };
    }
  };
})();
