// Akumalang — SPA Tool & Information Views (Converters, Unicode, Dictionary, Quiz & Flashcards)

(function () {
  function detectUnicodeBlock(cp) {
    if (cp === 0x200C || cp === 0x200D || cp === 0x200E || cp === 0x200F || (cp >= 0x202A && cp <= 0x202E) || (cp >= 0x2066 && cp <= 0x2069)) return 'BiDi / Format';
    if (cp <= 0x007F) return 'Basic Latin';
    if (cp <= 0x024F) return 'Latin Extended';
    if (cp >= 0x0370 && cp <= 0x03FF) return 'Greek & Coptic';
    if (cp >= 0x0400 && cp <= 0x04FF) return 'Cyrillic';
    if (cp >= 0x0590 && cp <= 0x05FF) return 'Hebrew';
    if (cp >= 0x0600 && cp <= 0x06FF) return 'Arabic';
    if (cp >= 0x0750 && cp <= 0x077F) return 'Arabic Supplement';
    if (cp >= 0x0900 && cp <= 0x097F) return 'Devanagari';
    if (cp >= 0x3040 && cp <= 0x309F) return 'Hiragana';
    if (cp >= 0x30A0 && cp <= 0x30FF) return 'Katakana';
    if (cp >= 0x4E00 && cp <= 0x9FFF) return 'CJK Unified';
    if (cp >= 0xAC00 && cp <= 0xD7AF) return 'Hangul Syllables';
    if (cp >= 0x1F300 && cp <= 0x1FAFF) return 'Emoji & Pictographs';
    return 'Unicode';
  }

  function formatGlyphDisplay(ch, cp) {
    if (cp === 0x0020) return '[SPACE]';
    if (cp === 0x000A) return '[LF]';
    if (cp === 0x200E) return '[LRM]';
    if (cp === 0x200F) return '[RLM]';
    if (cp === 0x200D) return '[ZWJ]';
    if (cp === 0x200C) return '[ZWNJ]';
    if ((cp >= 0x064B && cp <= 0x065F) || cp === 0x0670 || (cp >= 0x0300 && cp <= 0x036F)) return '◌' + ch;
    return ch;
  }

  window.AKUMALANG_TOOL_VIEWS = {
    conversion(root, params) {
      root.innerHTML =
        '<div class="page-wrap"><section class="akuma-card" aria-labelledby="conv-heading">' +
          '<div class="akuma-card-head">' +
            '<h2 id="conv-heading" class="akuma-section-title" data-fr="Conversion bidirectionnelle" data-en="Bidirectional Converter">Conversion bidirectionnelle</h2>' +
            '<div class="akuma-select-wrap">' +
              '<label for="conv-lang" class="sr-only" data-fr="Langue ou système d\'écriture" data-en="Language or script">Langue ou système d\'écriture</label>' +
              '<select id="conv-lang" class="bf akuma-select"></select>' +
            '</div>' +
          '</div>' +
          '<div class="akuma-two-col">' +
            '<div class="akuma-field-col">' +
              '<label for="bar1" class="akuma-field-label"><strong id="label-src">Arabe</strong></label>' +
              '<textarea id="bar1" rows="5" class="cadr akuma-field-box"></textarea>' +
              '<div class="akuma-field-actions">' +
                '<button type="button" class="bf bf-primary" onclick="copy1()" data-i18n="copy">copier</button>' +
                '<button type="button" class="bf" id="conv-speak-1" title="Écouter">🔊</button>' +
              '</div>' +
            '</div>' +
            '<div class="akuma-field-col">' +
              '<label for="bar2" class="akuma-field-label"><strong id="label-dst">Latin</strong></label>' +
              '<textarea id="bar2" rows="5" class="cadr cadr-ltr akuma-field-box" dir="ltr"></textarea>' +
              '<div class="akuma-field-actions">' +
                '<button type="button" class="bf bf-primary" onclick="copy2()" data-i18n="copy">copier</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="akuma-card-actions">' +
            '<button type="button" class="bf" onclick="reset_cnv()" data-fr="tout effacer" data-en="clear all">tout effacer</button>' +
            '<button type="button" class="bf" id="conv-share-btn" data-fr="🔗 partager" data-en="🔗 share">🔗 partager</button>' +
          '</div>' +
          '<div id="copymes" role="status" aria-live="polite" aria-atomic="true" data-i18n="copiedMsg">Copié dans le presse-papier</div>' +
        '</section></div>';

      const TABLES = {
        arabe: {
          name: 'Arabe ↔ Latin', srcLabel: 'Arabe', dstLabel: 'Latin', rtl: true, speechLang: 'ar-SA',
          toLat: [['لا','lā'],['آ','ā'],['أ','ʾa'],['إ','ʾi'],['ؤ','ʾ'],['ئ','ʾ'],['ء','ʾ'],['ا','a'],['ب','b'],['ت','t'],['ث','ṯ'],['ج','ǧ'],['ح','ḥ'],['خ','ḫ'],['د','d'],['ذ','ḏ'],['ر','r'],['ز','z'],['س','s'],['ش','š'],['ص','ṣ'],['ض','ḍ'],['ط','ṭ'],['ظ','ẓ'],['ع','ʿ'],['غ','ġ'],['ف','f'],['ق','q'],['ك','k'],['ل','l'],['م','m'],['ن','n'],['ه','h'],['ة','ẗ'],['و','w'],['ي','y'],['ى','ā'],['َ','a'],['ِ','i'],['ُ','u'],['ً','an'],['ٍ','in'],['ٌ','un'],['ْ',''],['،',','],['؛',';'],['؟','?']],
          toSrc: [['lā','لا'],['ā','ا'],['ī','ي'],['ū','و'],['th','ث'],['kh','خ'],['dh','ذ'],['sh','ش'],['gh','غ'],['ṯ','ث'],['ḫ','خ'],['ẖ','خ'],['ḏ','ذ'],['š','ش'],['ǧ','ج'],['ġ','غ'],['ḥ','ح'],['ṣ','ص'],['ḍ','ض'],['ṭ','ط'],['ẓ','ظ'],['ʿ','ع'],['ʾ','ء'],['ẗ','ة'],['a','ا'],['b','ب'],['t','ت'],['j','ج'],['H','ح'],['d','د'],['r','ر'],['z','ز'],['s','س'],['S','ص'],['D','ض'],['T','ط'],['Z','ظ'],['g','ع'],['f','ف'],['q','ق'],['k','ك'],['l','ل'],['m','م'],['n','ن'],['h','ه'],['w','و'],['u','و'],['y','ي'],['i','ي'],[',','،'],[';','؛'],['?','؟']]
        },
        arabizi: {
          name: 'Arabizi (3, 7, 5) ↔ Arabe', srcLabel: 'Arabizi (ex : mar7aba, 3arabi)', dstLabel: 'Arabe (العربية)', rtl: false, dstRtl: true, speechLang: 'ar-SA',
          toLat: [['sh','ش'],['ch','ش'],['kh','خ'],['gh','غ'],['th','ث'],['dh','ذ'],['ou','و'],['ee','ي'],['oo','و'],['aa','ا'],['3\'','غ'],['7\'','خ'],['9\'','ض'],['6\'','ظ'],['2','ء'],['3','ع'],['5','خ'],['6','ط'],['7','ح'],['8','غ'],['9','ق'],['a','ا'],['b','ب'],['t','ت'],['j','ج'],['d','د'],['r','ر'],['z','ز'],['s','س'],['f','ف'],['q','ق'],['k','ك'],['l','ل'],['m','م'],['n','ن'],['h','ه'],['w','و'],['u','و'],['y','ي'],['i','ي'],['e','ي'],['o','و'],[',','،'],['?','؟']],
          toSrc: [['ش','sh'],['خ','5'],['غ','8'],['ث','th'],['ذ','dh'],['ع','3'],['ح','7'],['ط','6'],['ق','9'],['ء','2'],['أ','a'],['إ','i'],['آ','aa'],['ا','a'],['ب','b'],['ت','t'],['ج','j'],['د','d'],['ر','r'],['ز','z'],['س','s'],['ص','s'],['ض','9\''],['ظ','6\''],['ف','f'],['ك','k'],['ل','l'],['م','m'],['ن','n'],['ه','h'],['ة','a'],['و','w'],['ي','y'],['ى','a'],['،',','],['؟','?']]
        },
        russe: {
          name: 'Cyrillique (Russe) ↔ Latin', srcLabel: 'Cyrillique', dstLabel: 'Latin', rtl: false, speechLang: 'ru-RU',
          toLat: [['Щ','Shch'],['щ','shch'],['Ж','Zh'],['ж','zh'],['Х','Kh'],['х','kh'],['Ц','Ts'],['ц','ts'],['Ч','Ch'],['ч','ch'],['Ш','Sh'],['ш','sh'],['Ю','Yu'],['ю','yu'],['Я','Ya'],['я','ya'],['Ё','Yo'],['ё','yo'],['А','A'],['а','a'],['Б','B'],['б','b'],['В','V'],['в','v'],['Г','G'],['г','g'],['Д','D'],['д','d'],['Е','E'],['е','e'],['З','Z'],['з','z'],['И','I'],['и','i'],['Й','Y'],['й','y'],['К','K'],['к','k'],['Л','L'],['л','l'],['М','M'],['м','m'],['Н','N'],['н','n'],['О','O'],['о','o'],['П','P'],['п','p'],['Р','R'],['р','r'],['С','S'],['с','s'],['Т','T'],['т','t'],['У','U'],['у','u'],['Ф','F'],['ф','f'],['Ъ',''],['ъ',''],['Ы','Y'],['ы','y'],['Ь','’'],['ь','’'],['Э','E'],['э','e']],
          toSrc: [['shch','щ'],['zh','ж'],['kh','х'],['ts','ц'],['ch','ч'],['sh','ш'],['yu','ю'],['ya','я'],['yo','ё'],['a','а'],['b','б'],['v','в'],['g','г'],['d','д'],['e','е'],['z','з'],['i','и'],['y','й'],['k','к'],['l','л'],['m','м'],['n','н'],['o','о'],['p','п'],['r','р'],['s','с'],['t','т'],['u','у'],['f','ф']]
        },
        grec: {
          name: 'Grec ↔ Latin', srcLabel: 'Grec', dstLabel: 'Latin', rtl: false, speechLang: 'el-GR',
          toLat: [['Θ','Th'],['θ','th'],['Φ','Ph'],['φ','ph'],['Χ','Kh'],['χ','kh'],['Ψ','Ps'],['ψ','ps'],['Α','A'],['α','a'],['ά','á'],['Β','B'],['β','b'],['Γ','G'],['γ','g'],['Δ','D'],['δ','d'],['Ε','E'],['ε','e'],['έ','é'],['Ζ','Z'],['ζ','z'],['Η','Ê'],['η','ê'],['ή','ḗ'],['Ι','I'],['ι','i'],['ί','í'],['Κ','K'],['κ','k'],['Λ','L'],['λ','l'],['Μ','M'],['μ','m'],['Ν','N'],['ν','n'],['Ξ','X'],['ξ','x'],['Ο','O'],['ο','o'],['ό','ó'],['Π','P'],['π','p'],['Ρ','R'],['ρ','r'],['Σ','S'],['σ','s'],['ς','s'],['Τ','T'],['τ','t'],['Υ','Y'],['υ','y'],['Ω','Ô'],['ω','ô'],['ώ','ṓ']],
          toSrc: [['th','θ'],['ph','φ'],['kh','χ'],['ps','ψ'],['a','α'],['b','β'],['g','γ'],['d','δ'],['e','ε'],['z','ζ'],['ê','η'],['i','ι'],['k','κ'],['l','λ'],['m','μ'],['n','ν'],['x','ξ'],['o','ο'],['p','π'],['r','ρ'],['s','σ'],['t','τ'],['y','υ'],['ô','ω']]
        },
        hiragana: {
          name: 'Japonais Hiragana ↔ Rōmaji', srcLabel: 'Hiragana', dstLabel: 'Rōmaji', rtl: false, speechLang: 'ja-JP',
          toLat: [['きゃ','kya'],['きゅ','kyu'],['きょ','kyo'],['しゃ','sha'],['しゅ','shu'],['しょ','sho'],['ちゃ','cha'],['ちゅ','chu'],['ちょ','cho'],['あ','a'],['い','i'],['う','u'],['え','e'],['お','o'],['か','ka'],['き','ki'],['く','ku'],['け','ke'],['こ','ko'],['さ','sa'],['し','shi'],['す','su'],['せ','se'],['そ','so'],['た','ta'],['ち','chi'],['つ','tsu'],['て','te'],['と','to'],['な','na'],['に','ni'],['ぬ','nu'],['ね','ne'],['の','no'],['は','ha'],['ひ','hi'],['ふ','fu'],['へ','he'],['ほ','ho'],['ま','ma'],['み','mi'],['む','mu'],['め','me'],['も','mo'],['や','ya'],['ゆ','yu'],['よ','yo'],['ら','ra'],['り','ri'],['る','ru'],['れ','re'],['ろ','ro'],['わ','wa'],['を','wo'],['ん','n']],
          toSrc: [['sha','しゃ'],['shu','しゅ'],['sho','しょ'],['cha','ちゃ'],['chu','ちゅ'],['cho','ちょ'],['shi','し'],['chi','ち'],['tsu','つ'],['ka','か'],['ki','き'],['ku','く'],['ke','け'],['ko','こ'],['sa','さ'],['su','す'],['se','せ'],['so','そ'],['ta','た'],['te','て'],['to','と'],['na','な'],['ni','に'],['nu','ぬ'],['ne','ね'],['no','の'],['ha','は'],['hi','ひ'],['fu','ふ'],['he','へ'],['ho','ほ'],['ma','ま'],['mi','み'],['mu','む'],['me','め'],['mo','も'],['ya','や'],['yu','ゆ'],['yo','よ'],['ra','ら'],['ri','り'],['ru','る'],['re','れ'],['ro','ろ'],['wa','わ'],['wo','を'],['n','ん'],['a','あ'],['i','い'],['u','う'],['e','え'],['o','お']]
        },
        katakana: {
          name: 'Japonais Katakana ↔ Rōmaji', srcLabel: 'Katakana', dstLabel: 'Rōmaji', rtl: false, speechLang: 'ja-JP',
          toLat: [['ア','a'],['イ','i'],['ウ','u'],['エ','e'],['オ','o'],['カ','ka'],['キ','ki'],['ク','ku'],['ケ','ke'],['コ','ko'],['サ','sa'],['シ','shi'],['ス','su'],['セ','se'],['ソ','so'],['タ','ta'],['チ','chi'],['ツ','tsu'],['テ','te'],['ト','to'],['ナ','na'],['ニ','ni'],['ヌ','nu'],['ネ','ne'],['ノ','no'],['ハ','ha'],['ヒ','hi'],['フ','fu'],['ヘ','he'],['ホ','ho'],['マ','ma'],['ミ','mi'],['ム','mu'],['メ','me'],['モ','mo'],['ヤ','ya'],['ユ','yu'],['ヨ','yo'],['ラ','ra'],['リ','ri'],['ル','ru'],['レ','re'],['ロ','ro'],['ワ','wa'],['ヲ','wo'],['ン','n']],
          toSrc: [['shi','シ'],['chi','チ'],['tsu','ツ'],['ka','カ'],['ki','キ'],['ku','ク'],['ke','ケ'],['ko','コ'],['sa','サ'],['su','ス'],['se','セ'],['so','ソ'],['ta','タ'],['te','テ'],['to','ト'],['na','ナ'],['ni','ニ'],['nu','ヌ'],['ne','ネ'],['no','ノ'],['ha','ハ'],['hi','ヒ'],['fu','フ'],['he','ヘ'],['ho','ホ'],['ma','マ'],['mi','ミ'],['mu','ム'],['me','メ'],['mo','モ'],['ya','ヤ'],['yu','ユ'],['yo','ヨ'],['ra','ラ'],['ri','リ'],['ru','ル'],['re','レ'],['ro','ロ'],['wa','ワ'],['wo','ヲ'],['n','ン'],['a','ア'],['i','イ'],['u','ウ'],['e','エ'],['o','オ']]
        },
        braille: {
          name: 'Braille ↔ Alphabet latin', srcLabel: 'Braille', dstLabel: 'Latin', rtl: false, speechLang: 'fr-FR',
          toLat: [['⠁','a'],['⠃','b'],['⠉','c'],['⠙','d'],['⠑','e'],['⠋','f'],['⠛','g'],['⠓','h'],['⠊','i'],['⠚','j'],['⠅','k'],['⠇','l'],['⠍','m'],['⠝','n'],['⠕','o'],['⠏','p'],['⠟','q'],['⠗','r'],['⠎','s'],['⠞','t'],['⠥','u'],['⠧','v'],['⠺','w'],['⠭','x'],['⠽','y'],['⠵','z']],
          toSrc: [['a','⠁'],['b','⠃'],['c','⠉'],['d','⠙'],['e','⠑'],['f','⠋'],['g','⠛'],['h','⠓'],['i','⠊'],['j','⠚'],['k','⠅'],['l','⠇'],['m','⠍'],['n','⠝'],['o','⠕'],['p','⠏'],['q','⠟'],['r','⠗'],['s','⠎'],['t','⠞'],['u','⠥'],['v','⠧'],['w','⠺'],['x','⠭'],['y','⠽'],['z','⠵']]
        },
        pinyin: {
          name: 'Pinyin chiffres ↔ accents', srcLabel: 'Pinyin (chiffres)', dstLabel: 'Pinyin (accents)', rtl: false, speechLang: 'zh-CN',
          toLat: [['a1','ā'],['a2','á'],['a3','ǎ'],['a4','à'],['e1','ē'],['e2','é'],['e3','ě'],['e4','è'],['i1','ī'],['i2','í'],['i3','ǐ'],['i4','ì'],['o1','ō'],['o2','ó'],['o3','ǒ'],['o4','ò'],['u1','ū'],['u2','ú'],['u3','ǔ'],['u4','ù'],['v1','ǖ'],['v2','ǘ'],['v3','ǚ'],['v4','ǜ']],
          toSrc: [['ā','a1'],['á','a2'],['ǎ','a3'],['à','a4'],['ē','e1'],['é','e2'],['ě','e3'],['è','e4'],['ī','i1'],['í','i2'],['ǐ','i3'],['ì','i4'],['ō','o1'],['ó','o2'],['ǒ','o3'],['ò','o4'],['ū','u1'],['ú','u2'],['ǔ','u3'],['ù','u4'],['ǖ','v1'],['ǘ','v2'],['ǚ','v3'],['ǜ','v4']]
        }
      };

      const ALIASES = {
        azeri:'russe', bielorusse:'russe', bulgare:'russe', kazakh:'russe', macedonien:'russe',
        mongol:'russe', ouzbek:'russe', serbe:'russe', tadjik:'russe', turkmen:'russe', ukrainien:'russe',
        grec_ancien:'grec', grec_moderne:'grec', coreen:'hiragana', kurde:'arabe', amharique:'arabe',
        sanskrit:'grec', yiddish:'grec', armenien:'grec', georgien:'grec', mingrelien:'grec', albanais:'grec',
        meitei:'grec', avestique:'arabe', ol_chiki:'grec', tsalagi:'grec', adlam:'arabe',
        inuktitut:'grec', nunavik:'grec', chinois:'pinyin', nushu:'pinyin', yi:'pinyin'
      };

      const select = document.getElementById('conv-lang');
      const bar1 = document.getElementById('bar1');
      const bar2 = document.getElementById('bar2');
      const labelSrc = document.getElementById('label-src');
      const labelDst = document.getElementById('label-dst');

      Object.entries(TABLES).forEach(([id, cfg]) => {
        const opt = document.createElement('option');
        opt.value = id;
        opt.textContent = cfg.name;
        select.appendChild(opt);
      });

      const qLang = (params.get('lang') || 'arabe').toLowerCase();
      select.value = TABLES[qLang] ? qLang : (ALIASES[qLang] || 'arabe');
      const initText = params.get('text');
      if (initText) bar1.value = initText;

      function convert(text, table, isArToLat) {
        let out = isArToLat ? text.replace(/(.)ّ/g, '$1$1') : text;
        for (const [s, d] of table) out = out.split(s).join(d);
        return out;
      }

      function applyConfig() {
        const cfg = TABLES[select.value] || TABLES.arabe;
        labelSrc.textContent = cfg.srcLabel;
        labelDst.textContent = cfg.dstLabel;
        bar1.dir = cfg.rtl ? 'rtl' : 'ltr';
        bar1.classList.toggle('cadr-ltr', !cfg.rtl);
        bar2.dir = cfg.dstRtl ? 'rtl' : 'ltr';
        bar2.classList.toggle('cadr-ltr', !cfg.dstRtl);
        bar2.value = convert(bar1.value, cfg.toLat, select.value === 'arabe');
      }

      bar1.addEventListener('input', () => {
        const cfg = TABLES[select.value] || TABLES.arabe;
        bar2.value = convert(bar1.value, cfg.toLat, select.value === 'arabe');
      });
      bar2.addEventListener('input', () => {
        const cfg = TABLES[select.value] || TABLES.arabe;
        bar1.value = convert(bar2.value, cfg.toSrc, false);
      });
      select.addEventListener('change', applyConfig);

      document.getElementById('conv-speak-1').addEventListener('click', () => {
        const cfg = TABLES[select.value] || TABLES.arabe;
        const txt = select.value === 'arabizi' ? bar2.value : bar1.value;
        window.AKUMALANG_FEATURES?.speakText(txt, cfg.speechLang || 'ar-SA');
      });
      document.getElementById('conv-share-btn').addEventListener('click', () => {
        window.AKUMALANG_FEATURES?.copyShareLink('conversion.html?lang=' + encodeURIComponent(select.value), bar1.value);
      });

      applyConfig();

      return { titleFr: 'Conversion en alphabet latin', titleEn: 'Script ↔ Latin Converter', crumbFr: 'conversion', crumbEn: 'conversion' };
    },

    conversionCasse(root, params) {
      root.innerHTML =
        '<div class="page-wrap"><section class="akuma-card" aria-labelledby="case-heading">' +
          '<h2 id="case-heading" class="akuma-section-title" data-fr="Transformation de la casse" data-en="Case Transformation">Transformation de la casse</h2>' +
          '<label class="akuma-checkbox-row"><input type="checkbox" id="turk-mode"> <span data-fr="Mode langues turques (i ↔ İ, ı ↔ I)" data-en="Turkish locale rules (i ↔ İ, ı ↔ I)">Mode langues turques (i ↔ İ, ı ↔ I)</span></label>' +
          '<label for="bar" class="sr-only" data-fr="Texte à convertir" data-en="Text to convert">Texte à convertir</label>' +
          '<textarea id="bar" rows="5" class="cadr cadr-ltr akuma-field-box" dir="ltr" placeholder="Saisissez votre texte ici..."></textarea>' +
          '<div class="akuma-card-actions">' +
            '<button type="button" class="bf" id="btn-upper">MAJUSCULES</button>' +
            '<button type="button" class="bf" id="btn-lower">minuscules</button>' +
            '<button type="button" class="bf" id="btn-title">Majuscule Initiale</button>' +
            '<button type="button" class="bf" id="btn-invert">iNVERSER</button>' +
            '<button type="button" class="bf bf-primary" onclick="copy()" data-i18n="copy">copier</button>' +
            '<button type="button" class="bf" id="btn-case-clear" data-fr="effacer" data-en="clear">effacer</button>' +
          '</div>' +
          '<div id="copymes" role="status" aria-live="polite" aria-atomic="true" data-i18n="copiedMsg">Copié dans le presse-papier</div>' +
        '</section></div>';

      const turkBox = document.getElementById('turk-mode');
      if (params.get('mode') === 'turc') turkBox.checked = true;
      const convertCase = (type) => {
        const el = document.getElementById('bar');
        const locale = turkBox.checked ? 'tr-TR' : undefined;
        const val = el.value;
        if (type === 'upper') el.value = locale ? val.toLocaleUpperCase(locale) : val.toUpperCase();
        else if (type === 'lower') el.value = locale ? val.toLocaleLowerCase(locale) : val.toLowerCase();
        else if (type === 'title') {
          const lower = locale ? val.toLocaleLowerCase(locale) : val.toLowerCase();
          el.value = lower.replace(/(^|\s)(\S)/g, (_, sp, ch) => sp + (locale ? ch.toLocaleUpperCase(locale) : ch.toUpperCase()));
        } else if (type === 'invert') {
          el.value = Array.from(val).map((ch) => {
            const up = locale ? ch.toLocaleUpperCase(locale) : ch.toUpperCase();
            const lo = locale ? ch.toLocaleLowerCase(locale) : ch.toLowerCase();
            return ch === up ? lo : up;
          }).join('');
        }
        el.focus();
      };
      document.getElementById('btn-upper').addEventListener('click', () => convertCase('upper'));
      document.getElementById('btn-lower').addEventListener('click', () => convertCase('lower'));
      document.getElementById('btn-title').addEventListener('click', () => convertCase('title'));
      document.getElementById('btn-invert').addEventListener('click', () => convertCase('invert'));
      document.getElementById('btn-case-clear').addEventListener('click', () => {
        const el = document.getElementById('bar');
        el.value = '';
        el.focus();
      });

      return { titleFr: 'Conversion majuscules ↔ minuscules', titleEn: 'Case Converter', crumbFr: 'casse', crumbEn: 'case' };
    },

    morse(root, params) {
      root.innerHTML =
        '<div class="page-wrap"><section class="akuma-card" aria-labelledby="morse-heading">' +
          '<h2 id="morse-heading" class="akuma-section-title" data-fr="Convertisseur code morse" data-en="Morse Code Converter">Convertisseur code morse</h2>' +
          '<div class="akuma-two-col">' +
            '<div class="akuma-field-col">' +
              '<label for="bar1" class="akuma-field-label"><strong data-fr="Texte" data-en="Text">Texte</strong></label>' +
              '<textarea id="bar1" rows="5" class="cadr cadr-ltr akuma-field-box" dir="ltr" placeholder="SOS AKUMALANG"></textarea>' +
              '<div class="akuma-field-actions"><button type="button" class="bf bf-primary" onclick="copy1()" data-i18n="copy">copier</button></div>' +
            '</div>' +
            '<div class="akuma-field-col">' +
              '<label for="bar2" class="akuma-field-label"><strong data-fr="Code morse" data-en="Morse code">Code morse</strong></label>' +
              '<textarea id="bar2" rows="5" class="cadr cadr-mono akuma-field-box" dir="ltr" placeholder="... --- ..."></textarea>' +
              '<div class="akuma-field-actions"><button type="button" class="bf bf-primary" onclick="copy2()" data-i18n="copy">copier</button></div>' +
            '</div>' +
          '</div>' +
          '<div class="akuma-card-actions">' +
            '<button type="button" class="bf" onclick="reset_cnv()" data-fr="tout effacer" data-en="clear all">tout effacer</button>' +
            '<button type="button" class="bf" id="morse-share-btn" data-fr="🔗 partager" data-en="🔗 share">🔗 partager</button>' +
          '</div>' +
          '<div id="copymes" role="status" aria-live="polite" aria-atomic="true" data-i18n="copiedMsg">Copié dans le presse-papier</div>' +
        '</section></div>';

      const MORSE = { A:'.-',B:'-...',C:'-.-.',D:'-..',E:'.',F:'..-.',G:'--.',H:'....',I:'..',J:'.---',K:'-.-',L:'.-..',M:'--',N:'-.',O:'---',P:'.--.',Q:'--.-',R:'.-.',S:'...',T:'-',U:'..-',V:'...-',W:'.--',X:'-..-',Y:'-.--',Z:'--..','0':'-----','1':'.----','2':'..---','3':'...--','4':'....-','5':'.....','6':'-....','7':'--...','8':'---..','9':'----.','.':'.-.-.-',',':'--..--','?':'..--..','/':'-..-.','-':'-....-' };
      const REV = Object.fromEntries(Object.entries(MORSE).map(([k, v]) => [v, k]));
      const bar1 = document.getElementById('bar1');
      const bar2 = document.getElementById('bar2');
      const toMorse = (t) => t.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/\s+/).filter(Boolean).map((w) => Array.from(w).map((c) => MORSE[c] || c).join(' ')).join(' / ');
      if (params && params.get('text')) {
        bar1.value = params.get('text');
        bar2.value = toMorse(bar1.value);
      }
      bar1.addEventListener('input', () => { bar2.value = toMorse(bar1.value); });
      bar2.addEventListener('input', () => {
        bar1.value = bar2.value.trim().split(/\s*\/\s*/).map((w) => w.trim().split(/\s+/).map((c) => REV[c] || c).join('')).join(' ');
      });
      document.getElementById('morse-share-btn').addEventListener('click', () => {
        window.AKUMALANG_FEATURES?.copyShareLink('morse.html', bar1.value);
      });

      return { titleFr: 'Conversion en code morse', titleEn: 'Morse Code Converter', crumbFr: 'morse', crumbEn: 'morse' };
    },

    unicode(root, params) {
      root.innerHTML =
        '<div class="page-wrap"><section class="akuma-card" aria-labelledby="uni-heading">' +
          '<div class="akuma-card-head">' +
            '<h2 id="uni-heading" class="akuma-section-title" data-fr="Inspecteur Unicode & Codepoints" data-en="Unicode & Codepoint Inspector">Inspecteur Unicode &amp; Codepoints</h2>' +
            '<div class="akuma-field-actions">' +
              '<button type="button" class="bf uni-sample" data-sample="سَلَامٌ 🌍">Ex: العربية + 🌍</button>' +
              '<button type="button" class="bf uni-sample" data-sample="Akumalang \u200Fعربي\u200E">Ex: BiDi</button>' +
              '<button type="button" class="bf" id="uni-share-btn">🔗 Partager</button>' +
            '</div>' +
          '</div>' +
          '<label for="uni-input" class="sr-only">Texte à inspecter</label>' +
          '<textarea id="uni-input" rows="3" class="cadr cadr-ltr akuma-field-box" dir="auto" placeholder="Collez ou tapez n\'importe quel texte multilingue pour analyser ses points de code Unicode..."></textarea>' +
          '<p id="uni-summary" class="akuma-meta-line" aria-live="polite"></p>' +
          '<div id="copymes" role="status" aria-live="polite" aria-atomic="true">Copié dans le presse-papier</div>' +
          '<div class="akuma-table-wrap"><table class="akuma-table"><thead><tr><th scope="col">Glyphe</th><th scope="col">Codepoint</th><th scope="col">Bloc Unicode</th><th scope="col">UTF-8 (hex)</th><th scope="col">Entité HTML</th></tr></thead><tbody id="uni-body"></tbody></table></div>' +
        '</section></div>';

      const input = document.getElementById('uni-input');
      const tbody = document.getElementById('uni-body');
      const summary = document.getElementById('uni-summary');
      const encoder = typeof TextEncoder !== 'undefined' ? new TextEncoder() : null;

      function inspect(text) {
        const chars = Array.from(text || '');
        const totalBytes = encoder ? encoder.encode(text || '').length : chars.length;
        const isEn = document.documentElement.lang === 'en';
        summary.textContent = chars.length + (isEn ? ' codepoints • ' : ' points de code • ') + totalBytes + (isEn ? ' UTF-8 bytes' : ' octets UTF-8');
        tbody.innerHTML = '';

        chars.slice(0, 120).forEach((ch) => {
          const cp = ch.codePointAt(0);
          const hex = 'U+' + cp.toString(16).toUpperCase().padStart(4, '0');
          const utf8 = encoder
            ? Array.from(encoder.encode(ch)).map((b) => b.toString(16).toUpperCase().padStart(2, '0')).join(' ')
            : '—';
          const entity = '&#' + cp + ';';
          const row = document.createElement('tr');
          row.innerHTML =
            '<td class="uni-glyph">' + (window.AKUMALANG_FEATURES ? window.AKUMALANG_FEATURES.escapeHtml(formatGlyphDisplay(ch, cp)) : formatGlyphDisplay(ch, cp)) + '</td>' +
            '<td><button type="button" class="akuma-copy-cell uni-copy" data-val="' + hex + '">' + hex + '</button></td>' +
            '<td>' + detectUnicodeBlock(cp) + '</td>' +
            '<td><code>' + utf8 + '</code></td>' +
            '<td><button type="button" class="akuma-copy-cell uni-copy" data-val="' + entity.replace('&', '&amp;') + '"><code>' + entity.replace('&', '&amp;') + '</code></button></td>';
          row.querySelectorAll('.uni-copy').forEach((b, idx) => {
            const copyVal = idx === 0 ? hex : entity;
            b.addEventListener('click', async () => {
              try {
                await navigator.clipboard.writeText(copyVal);
                window.AKUMALANG_FEATURES?.showStatusToast((isEn ? 'Copied ' : 'Copié : ') + copyVal);
              } catch (e) {}
            });
          });
          tbody.appendChild(row);
        });
      }

      const initText = (params && params.get('text')) || 'العربية • Ω • あ';
      input.value = initText;
      inspect(initText);
      input.addEventListener('input', () => inspect(input.value));
      root.querySelectorAll('.uni-sample').forEach((b) => {
        b.addEventListener('click', () => {
          input.value = b.getAttribute('data-sample') || '';
          inspect(input.value);
          input.focus();
        });
      });
      document.getElementById('uni-share-btn').addEventListener('click', () => {
        window.AKUMALANG_FEATURES?.copyShareLink('unicode.html', input.value);
      });

      return { titleFr: 'Inspecteur Unicode', titleEn: 'Unicode Inspector', crumbFr: 'unicode', crumbEn: 'unicode' };
    },

    dictionnaire(root, params) {
      const CUSTOM_DICT_KEY = 'akuma_custom_dict_v1';
      root.innerHTML =
        '<div class="page-wrap">' +
          '<section class="akuma-card" aria-labelledby="dict-heading">' +
            '<div class="akuma-card-head">' +
              '<h2 id="dict-heading" class="akuma-section-title" data-fr="Rechercher un mot ou une racine" data-en="Search a word or root">Rechercher un mot ou une racine</h2>' +
              '<div class="akuma-field-actions">' +
                '<button type="button" class="bf" id="dict-export-json">⬇ JSON</button>' +
                '<button type="button" class="bf" id="dict-export-txt">⬇ TXT</button>' +
                '<button type="button" class="bf" id="dict-import-btn">⬆ Importer JSON</button>' +
                '<input type="file" id="dict-import-file" class="sr-only" accept=".json">' +
              '</div>' +
            '</div>' +
            '<label for="dict-search" class="sr-only" data-fr="Mot, racine ou traduction" data-en="Word, root, or translation">Mot, racine ou traduction</label>' +
            '<input type="search" id="dict-search" class="akuma-input" placeholder="Ex : سلام, كتاب, salām, livre...">' +
            '<p id="dict-count" class="akuma-meta-line" aria-live="polite"></p>' +
            '<div class="akuma-table-wrap"><table class="akuma-table"><thead><tr><th scope="col">Arabe</th><th scope="col">Audio</th><th scope="col">Translittération</th><th scope="col">Racine</th><th scope="col">Français</th><th scope="col">Anglais</th><th scope="col">Action</th></tr></thead><tbody id="dict-body"></tbody></table></div>' +
            '<div id="dict-empty" class="akuma-empty-state" hidden>' +
              '<p data-fr="Aucune entrée correspondante." data-en="No matching entries found.">Aucune entrée correspondante.</p>' +
              '<button type="button" class="bf" id="dict-reset-btn" data-fr="Afficher tout le lexique" data-en="Show all entries">Afficher tout le lexique</button>' +
            '</div>' +
          '</section>' +
          '<section class="akuma-card" aria-labelledby="dict-add-heading">' +
            '<h2 id="dict-add-heading" class="akuma-section-title" data-fr="Ajouter un mot personnel" data-en="Add a custom entry">Ajouter un mot personnel</h2>' +
            '<form id="dict-add-form" class="akuma-dict-form">' +
              '<div><label for="d-ar" class="akuma-field-label">Arabe</label><input id="d-ar" class="akuma-input" dir="rtl" required placeholder="مثال"></div>' +
              '<div><label for="d-tr" class="akuma-field-label">Translittération</label><input id="d-tr" class="akuma-input" required placeholder="miṯāl"></div>' +
              '<div><label for="d-rt" class="akuma-field-label">Racine</label><input id="d-rt" class="akuma-input" dir="rtl" placeholder="م ث ل"></div>' +
              '<div><label for="d-fr" class="akuma-field-label">Français</label><input id="d-fr" class="akuma-input" required placeholder="exemple"></div>' +
              '<div><label for="d-en" class="akuma-field-label">Anglais</label><input id="d-en" class="akuma-input" placeholder="example"></div>' +
              '<div class="akuma-dict-submit"><button type="submit" class="bf bf-primary" data-fr="+ Ajouter au lexique" data-en="+ Add entry">+ Ajouter au lexique</button></div>' +
            '</form>' +
          '</section>' +
        '</div>';

      const BUILTIN = [
        ['سلام','salām','س ل م','paix, salut','peace, greeting'],['كتاب','kitāb','ك ت ب','livre','book'],
        ['مكتبة','maktaba','ك ت ب','bibliothèque','library'],['قلم','qalam','ق ل م','stylo, calame','pen'],
        ['علم','ʿilm','ع ل م','science, savoir','knowledge, science'],['لغة','luġa','ل غ و','langue','language'],
        ['عربية','ʿarabiyya','ع ر ب','arabe','Arabic'],['ماء','māʾ','م و ه','eau','water'],
        ['شمس','šams','ش م س','soleil','sun'],['قمر','qamar','ق م ر','lune','moon'],
        ['بيت','bayt','ب ي ت','maison','house'],['قلب','qalb','ق ل ب','cœur','heart'],
        ['نور','nūr','ن و ر','lumière','light'],['حياة','ḥayāh','ح ي ي','vie','life'],
        ['حب','ḥubb','ح ب ب','amour','love'],['شكرا','šukran','ش ك ر','merci','thank you'],
        ['مرحبا','marḥaban','ر ح ب','bienvenue, bonjour','welcome, hello']
      ];

      function getCustom() {
        try { return JSON.parse(localStorage.getItem(CUSTOM_DICT_KEY) || '[]'); } catch (e) { return []; }
      }
      function setCustom(arr) {
        try { localStorage.setItem(CUSTOM_DICT_KEY, JSON.stringify(arr)); } catch (e) {}
      }

      const input = document.getElementById('dict-search');
      const tbody = document.getElementById('dict-body');
      const countEl = document.getElementById('dict-count');
      const emptyEl = document.getElementById('dict-empty');
      const resetBtn = document.getElementById('dict-reset-btn');
      const norm = (s) => (s || '').replace(/[\u064B-\u065F\u0670]/g, '').toLowerCase();

      function render(q) {
        const nq = norm(q.trim());
        const customRows = getCustom().map((r, i) => [...r, i]);
        const builtinRows = BUILTIN.map((r) => [...r, -1]);
        const all = [...customRows, ...builtinRows];
        const rows = all.filter((r) => !nq || r.slice(0, 5).some((c) => norm(c).includes(nq)));
        tbody.innerHTML = '';
        const isEn = document.documentElement.lang === 'en';
        countEl.textContent = rows.length + (isEn ? ' entries shown' : ' entrées affichées');
        emptyEl.hidden = rows.length > 0;
        const esc = window.AKUMALANG_FEATURES ? window.AKUMALANG_FEATURES.escapeHtml : (x) => x;

        rows.forEach(([ar, tr, rt, fr, en, customIdx]) => {
          const row = document.createElement('tr');
          row.innerHTML =
            '<td class="ar-cell" lang="ar">' + esc(ar) + '</td>' +
            '<td><button type="button" class="akuma-copy-cell dict-tts" aria-label="Écouter ' + esc(tr) + '">🔊</button></td>' +
            '<td>' + esc(tr) + '</td>' +
            '<td class="ar-cell ar-cell-sm" lang="ar">' + esc(rt) + '</td>' +
            '<td>' + esc(fr) + '</td>' +
            '<td>' + esc(en) + '</td>' +
            '<td>' + (customIdx >= 0 ? '<button type="button" class="effb dict-del" data-idx="' + customIdx + '" aria-label="Supprimer">✕</button>' : '<span class="akuma-meta-line">—</span>') + '</td>';
          row.querySelector('.dict-tts').addEventListener('click', () => {
            window.AKUMALANG_FEATURES?.speakText(ar, 'ar-SA');
          });
          const del = row.querySelector('.dict-del');
          if (del) {
            del.addEventListener('click', () => {
              const cur = getCustom();
              cur.splice(customIdx, 1);
              setCustom(cur);
              render(input.value);
            });
          }
          tbody.appendChild(row);
        });
      }

      document.getElementById('dict-add-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const entry = [
          document.getElementById('d-ar').value.trim(),
          document.getElementById('d-tr').value.trim(),
          document.getElementById('d-rt').value.trim() || '—',
          document.getElementById('d-fr').value.trim(),
          document.getElementById('d-en').value.trim() || '—'
        ];
        const cur = getCustom();
        cur.unshift(entry);
        setCustom(cur);
        e.target.reset();
        render(input.value);
      });

      function downloadBlob(content, filename, mime) {
        const blob = new Blob([content], { type: mime });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = filename;
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }

      document.getElementById('dict-export-json').addEventListener('click', () => {
        const all = [...getCustom(), ...BUILTIN];
        downloadBlob(JSON.stringify(all, null, 2), 'akumalang_dictionary.json', 'application/json;charset=utf-8');
      });
      document.getElementById('dict-export-txt').addEventListener('click', () => {
        const lines = [...getCustom(), ...BUILTIN].map((r) => r.join('\t')).join('\n');
        downloadBlob('\ufeff' + lines, 'akumalang_dictionary.txt', 'text/plain;charset=utf-8');
      });
      document.getElementById('dict-import-btn').addEventListener('click', () => document.getElementById('dict-import-file').click());
      document.getElementById('dict-import-file').addEventListener('change', (ev) => {
        const file = ev.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (e) => {
          try {
            const parsed = JSON.parse(e.target.result);
            if (Array.isArray(parsed)) {
              const valid = parsed.filter((r) => Array.isArray(r) && r.length >= 4).map((r) => [String(r[0]), String(r[1]), String(r[2] || '—'), String(r[3]), String(r[4] || '—')]);
              setCustom([...valid, ...getCustom()].slice(0, 200));
              render(input.value);
            }
          } catch (err) {}
          ev.target.value = '';
        };
        reader.readAsText(file, 'UTF-8');
      });

      const qInit = params.get('q') || '';
      input.value = qInit;
      input.addEventListener('input', () => render(input.value));
      resetBtn.addEventListener('click', () => { input.value = ''; render(''); input.focus(); });
      render(qInit);

      return { titleFr: 'Dictionnaire arabe', titleEn: 'Arabic Dictionary', subAr: 'القاموس العربي', crumbFr: 'dictionnaire', crumbEn: 'dictionary' };
    },

    alphabet(root) {
      root.innerHTML =
        '<div class="page-wrap"><section class="akuma-card" aria-labelledby="alpha-heading">' +
          '<h2 id="alpha-heading" class="akuma-section-title" data-fr="Les 28 lettres de l\'alphabet arabe" data-en="The 28 Arabic Alphabet Letters">Les 28 lettres de l\'alphabet arabe</h2>' +
          '<p class="akuma-lead" data-fr="Formes selon la position dans le mot. Cliquez sur une lettre pour la copier ou sur 🔊 pour l\'écouter." data-en="Contextual shapes in a word. Click any letter to copy or 🔊 to hear it.">Formes selon la position dans le mot. Cliquez sur une lettre pour la copier ou sur 🔊 pour l\'écouter.</p>' +
          '<div id="copymes" role="status" aria-live="polite" aria-atomic="true" data-i18n="copiedMsg">Copié dans le presse-papier</div>' +
          '<div class="akuma-table-wrap"><table class="akuma-table"><thead><tr><th scope="col">Nom</th><th scope="col">Audio</th><th scope="col">Translitt.</th><th scope="col">Isolée</th><th scope="col">Initiale</th><th scope="col">Médiane</th><th scope="col">Finale</th><th scope="col">Prononciation</th></tr></thead><tbody id="alpha-body"></tbody></table></div>' +
        '</section></div>';

      const letters = [
        ['ʾalif','ā / ʾ','ا','ا','ـا','ـا','voyelle longue ā / support de hamza'],['bāʾ','b','ب','بـ','ـبـ','ـب','b comme dans « bol »'],
        ['tāʾ','t','ت','تـ','ـتـ','ـت','t dentale'],['thāʾ','ṯ','ث','ثـ','ـثـ','ـث','th anglais de « think »'],
        ['jīm','ǧ','ج','جـ','ـجـ','ـج','dj / j'],['ḥāʾ','ḥ','ح','حـ','ـحـ','ـح','h expiré profond'],
        ['khāʾ','ḫ','خ','خـ','ـخـ','ـخ','jota espagnole / ch allemand'],['dāl','d','د','د','ـد','ـد','d doux'],
        ['dhāl','ḏ','ذ','ذ','ـذ','ـذ','th anglais de « this »'],['rāʾ','r','ر','ر','ـر','ـر','r roulé'],
        ['zāy','z','ز','ز','ـز','ـز','z'],['sīn','s','س','سـ','ـسـ','ـس','s sourd'],
        ['shīn','š','ش','شـ','ـشـ','ـش','ch français'],['ṣād','ṣ','ص','صـ','ـصـ','ـص','s emphatique'],
        ['ḍād','ḍ','ض','ضـ','ـضـ','ـض','d emphatique'],['ṭāʾ','ṭ','ط','طـ','ـطـ','ـط','t emphatique'],
        ['ẓāʾ','ẓ','ظ','ظـ','ـظـ','ـظ','z emphatique'],['ʿayn','ʿ','ع','عـ','ـعـ','ـع','pharyngale sonore'],
        ['ghayn','ġ','غ','غـ','ـغـ','ـغ','r grasseyé'],['fāʾ','f','ف','فـ','ـفـ','ـف','f'],
        ['qāf','q','ق','قـ','ـقـ','ـق','k uvulaire'],['kāf','k','ك','كـ','ـكـ','ـك','k'],
        ['lām','l','ل','لـ','ـلـ','ـل','l'],['mīm','m','م','مـ','ـمـ','ـم','m'],
        ['nūn','n','ن','نـ','ـنـ','ـن','n'],['hāʾ','h','ه','هـ','ـهـ','ـه','h léger'],
        ['wāw','w / ū','و','و','ـو','ـو','w / ou long'],['yāʾ','y / ī','ي','يـ','ـيـ','ـي','y / i long']
      ];
      const tbody = document.getElementById('alpha-body');
      const msg = document.getElementById('copymes');
      let timer = null;
      letters.forEach(([name, tr, iso, ini, med, fin, pron]) => {
        const row = document.createElement('tr');
        row.innerHTML =
          '<td><strong>' + name + '</strong></td>' +
          '<td><button type="button" class="akuma-copy-cell alpha-tts" aria-label="Écouter ' + name + '">🔊</button></td>' +
          '<td>' + tr + '</td>' +
          '<td class="ar-cell" lang="ar"><button type="button" class="akuma-copy-cell alpha-copy" aria-label="Copier ' + name + ' (' + iso + ')">' + iso + '</button></td>' +
          '<td class="ar-cell" lang="ar">' + ini + '</td>' +
          '<td class="ar-cell" lang="ar">' + med + '</td>' +
          '<td class="ar-cell" lang="ar">' + fin + '</td>' +
          '<td class="akuma-cell-left">' + pron + '</td>';
        row.querySelector('.alpha-tts').addEventListener('click', () => {
          window.AKUMALANG_FEATURES?.speakText(iso, 'ar-SA');
        });
        row.querySelector('.alpha-copy').addEventListener('click', async () => {
          try {
            await navigator.clipboard.writeText(iso);
            msg.classList.add('visible');
            clearTimeout(timer);
            timer = setTimeout(() => msg.classList.remove('visible'), 1600);
          } catch (e) {}
        });
        tbody.appendChild(row);
      });

      return { titleFr: 'Alphabet arabe', titleEn: 'Arabic Alphabet', subAr: 'الأبجدية العربية', crumbFr: 'alphabet arabe', crumbEn: 'arabic alphabet' };
    },

    test(root, params) {
      const STATS_KEY = 'akuma_quiz_stats_v1';
      const langKey = (params.get('lang') || 'arabe').toLowerCase();
      root.innerHTML =
        '<div class="page-wrap"><section class="akuma-card center" aria-labelledby="quiz-heading">' +
          '<div class="akuma-quiz-nav" role="navigation" aria-label="Choix de l\'alphabet">' +
            '<a class="bf' + (langKey === 'arabe' ? ' bf-primary' : '') + '" href="test.html?lang=arabe">Arabe</a>' +
            '<a class="bf' + (langKey === 'cyrillique' ? ' bf-primary' : '') + '" href="test.html?lang=cyrillique">Cyrillique</a>' +
            '<a class="bf' + (langKey === 'hebreu' ? ' bf-primary' : '') + '" href="test.html?lang=hebreu">Hébreu</a>' +
            '<a class="bf' + (langKey === 'grec' ? ' bf-primary' : '') + '" href="test.html?lang=grec">Grec</a>' +
            '<a class="bf' + (langKey === 'hiragana' ? ' bf-primary' : '') + '" href="test.html?lang=hiragana">Hiragana</a>' +
            '<a class="bf' + (langKey === 'katakana' ? ' bf-primary' : '') + '" href="test.html?lang=katakana">Katakana</a>' +
            '<a class="bf' + (langKey === 'hangul' ? ' bf-primary' : '') + '" href="test.html?lang=hangul">Hangul</a>' +
            '<a class="bf' + (langKey === 'devanagari' ? ' bf-primary' : '') + '" href="test.html?lang=devanagari">Devanāgarī</a>' +
          '</div>' +
          '<div class="akuma-quiz-meta-bar">' +
            '<span id="quiz-score" class="akuma-score-pill">Score : 0 / 0</span>' +
            '<span id="quiz-best" class="akuma-score-pill">Meilleur : 0</span>' +
            '<span id="quiz-streak" class="akuma-score-pill">Série : 0 🔥</span>' +
            '<div class="akuma-filter-tabs" role="tablist" aria-label="Mode d\'apprentissage">' +
              '<button type="button" role="tab" aria-selected="true" class="akuma-tab active" id="mode-quiz-btn">Quiz</button>' +
              '<button type="button" role="tab" aria-selected="false" class="akuma-tab" id="mode-flash-btn">Cartes mémoire</button>' +
            '</div>' +
          '</div>' +
          '<h2 id="quiz-heading" class="akuma-quiz-prompt" data-fr="Quelle est cette lettre ?" data-en="Which letter is this?">Quelle est cette lettre ?</h2>' +
          '<div id="quiz-stage">' +
            '<div id="quiz-letter" class="quiz-letter" aria-live="polite"></div>' +
            '<p id="quiz-form" class="akuma-meta-line"></p>' +
            '<div class="akuma-quiz-audio"><button type="button" class="bf" id="quiz-speak-btn">🔊 Écouter</button></div>' +
            '<div id="quiz-options" class="quiz-options"></div>' +
            '<div id="flashcard-controls" class="quiz-options" hidden>' +
              '<button type="button" class="bf bf-primary" id="flash-flip-btn">Révéler la réponse</button>' +
              '<button type="button" class="bf" id="flash-know-btn" hidden>✓ Je connais</button>' +
              '<button type="button" class="bf" id="flash-review-btn" hidden>↻ À revoir</button>' +
            '</div>' +
            '<p id="quiz-feedback" class="akuma-quiz-feedback" role="status" aria-live="polite"></p>' +
            '<button type="button" class="bf bf-primary" id="quiz-next" data-fr="lettre suivante" data-en="next letter">lettre suivante</button>' +
          '</div>' +
        '</section></div>';

      const SETS = {
        arabe: { title: 'Test : lettres arabes', speech: 'ar-SA', forms: ['isolée','initiale','médiane','finale'], items: [['ʾalif',['ا','ا','ـا','ـا']],['bāʾ',['ب','بـ','ـبـ','ـب']],['tāʾ',['ت','تـ','ـتـ','ـت']],['thāʾ',['ث','ثـ','ـثـ','ـث']],['jīm',['ج','جـ','ـجـ','ـج']],['ḥāʾ',['ح','حـ','ـحـ','ـح']],['khāʾ',['خ','خـ','ـخـ','ـخ']],['dāl',['د','د','ـد','ـد']],['dhāl',['ذ','ذ','ـذ','ـذ']],['rāʾ',['ر','ر','ـر','ـر']],['zāy',['ز','ز','ـز','ـز']],['sīn',['س','سـ','ـسـ','ـس']],['shīn',['ش','شـ','ـشـ','ـش']],['ṣād',['ص','صـ','ـصـ','ـص']],['ḍād',['ض','ضـ','ـضـ','ـض']],['ṭāʾ',['ط','طـ','ـطـ','ـط']],['ẓāʾ',['ظ','ظـ','ـظـ','ـظ']],['ʿayn',['ع','عـ','ـعـ','ـع']],['ghayn',['غ','غـ','ـغـ','ـغ']],['fāʾ',['ف','فـ','ـفـ','ـف']],['qāf',['ق','قـ','ـقـ','ـق']],['kāf',['ك','كـ','ـكـ','ـك']],['lām',['ل','لـ','ـلـ','ـل']],['mīm',['م','مـ','ـمـ','ـم']],['nūn',['ن','نـ','ـنـ','ـن']],['hāʾ',['ه','هـ','ـهـ','ـه']],['wāw',['و','و','ـو','ـو']],['yāʾ',['ي','يـ','ـيـ','ـي']]] },
        cyrillique: { title: 'Test : alphabet cyrillique', speech: 'ru-RU', forms: ['majuscule','minuscule'], items: [['a',['А','а']],['be',['Б','б']],['ve',['В','в']],['gue',['Г','г']],['de',['Д','д']],['je',['Ж','ж']],['ze',['З','з']],['i',['И','и']],['ka',['К','к']],['el',['Л','л']],['em',['М','м']],['en',['Н','н']],['pe',['П','п']],['er',['Р','р']],['es',['С','с']],['te',['Т','т']],['ou',['У','у']],['ef',['Ф','ф']],['kha',['Х','х']],['tse',['Ц','ц']],['tche',['Ч','ч']],['cha',['Ш','ш']],['you',['Ю','ю']],['ya',['Я','я']]] },
        hebreu: { title: 'Test : alphabet hébreu', speech: 'he-IL', forms: ['lettre'], items: [['alef',['א']],['bet',['ב']],['guimel',['ג']],['dalet',['ד']],['he',['ה']],['vav',['ו']],['zayin',['ז']],['het',['ח']],['tet',['ט']],['yod',['י']],['kaf',['כ']],['lamed',['ל']],['mem',['מ']],['noun',['נ']],['samekh',['ס']],['ayin',['ע']],['pe',['פ']],['tsade',['צ']],['qof',['ק']],['resh',['ר']],['shin',['ש']],['tav',['ת']]] },
        grec: { title: 'Test : alphabet grec', speech: 'el-GR', forms: ['majuscule','minuscule'], items: [['alpha',['Α','α']],['bêta',['Β','β']],['gamma',['Γ','γ']],['delta',['Δ','δ']],['epsilon',['Ε','ε']],['zêta',['Ζ','ζ']],['êta',['Η','η']],['thêta',['Θ','θ']],['iota',['Ι','ι']],['kappa',['Κ','κ']],['lambda',['Λ','λ']],['mu',['Μ','μ']],['nu',['Ν','ν']],['xi',['Ξ','ξ']],['omicron',['Ο','ο']],['pi',['Π','π']],['rhô',['Ρ','ρ']],['sigma',['Σ','σ']],['tau',['Τ','τ']],['upsilon',['Υ','υ']],['phi',['Φ','φ']],['chi',['Χ','χ']],['psi',['Ψ','ψ']],['oméga',['Ω','ω']]] },
        hiragana: { title: 'Test : hiragana', speech: 'ja-JP', forms: ['hiragana'], items: [['a',['あ']],['i',['い']],['u',['う']],['e',['え']],['o',['お']],['ka',['か']],['ki',['き']],['ku',['く']],['ke',['け']],['ko',['こ']],['sa',['さ']],['shi',['し']],['su',['す']],['se',['せ']],['so',['そ']],['ta',['た']],['chi',['ち']],['tsu',['つ']],['te',['て']],['to',['と']],['na',['な']],['ni',['に']],['nu',['ぬ']],['ne',['ね']],['no',['の']],['ha',['は']],['hi',['ひ']],['fu',['ふ']],['he',['へ']],['ho',['ほ']],['ma',['ま']],['ya',['や']],['ra',['ら']],['wa',['わ']],['n',['ん']]] },
        katakana: { title: 'Test : katakana', speech: 'ja-JP', forms: ['katakana'], items: [['a',['ア']],['i',['イ']],['u',['ウ']],['e',['エ']],['o',['オ']],['ka',['カ']],['ki',['キ']],['ku',['ク']],['ke',['ケ']],['ko',['コ']],['sa',['サ']],['shi',['シ']],['su',['ス']],['se',['セ']],['so',['ソ']],['ta',['タ']],['chi',['チ']],['tsu',['ツ']],['te',['テ']],['to',['ト']],['na',['ナ']],['ni',['ニ']],['nu',['ヌ']],['ne',['ネ']],['no',['ノ']],['ma',['マ']],['ya',['ヤ']],['ra',['ラ']],['wa',['ワ']],['n',['ン']]] },
        hangul: { title: 'Test : hangeul (coréen)', speech: 'ko-KR', forms: ['jamo'], items: [['g / k',['ㄱ']],['n',['ㄴ']],['d / t',['ㄷ']],['r / l',['ㄹ']],['m',['ㅁ']],['b / p',['ㅂ']],['s',['ㅅ']],['ng / ∅',['ㅇ']],['j',['ㅈ']],['ch',['ㅊ']],['k',['ㅋ']],['t',['ㅌ']],['p',['ㅍ']],['h',['ㅎ']],['a',['ㅏ']],['eo',['ㅓ']],['o',['ㅗ']],['u',['ㅜ']],['eu',['ㅡ']],['i',['ㅣ']]] },
        devanagari: { title: 'Test : devanāgarī', speech: 'hi-IN', forms: ['caractère'], items: [['a',['अ']],['ā',['आ']],['i',['इ']],['u',['उ']],['e',['ए']],['o',['ओ']],['ka',['क']],['kha',['ख']],['ga',['ग']],['ca',['च']],['ja',['ज']],['ta',['त']],['da',['द']],['na',['न']],['pa',['प']],['ba',['ब']],['ma',['म']],['ya',['य']],['ra',['र']],['la',['ल']],['va',['व']],['sa',['स']],['ha',['ह']]] }
      };

      let stats = { best: {}, streak: 0, lastDay: '' };
      try { stats = Object.assign(stats, JSON.parse(localStorage.getItem(STATS_KEY) || '{}')); } catch (e) {}
      const today = new Date().toISOString().slice(0, 10);

      function recordDayActivity() {
        if (stats.lastDay !== today) {
          const yest = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
          stats.streak = stats.lastDay === yest ? (stats.streak || 0) + 1 : 1;
          stats.lastDay = today;
          try { localStorage.setItem(STATS_KEY, JSON.stringify(stats)); } catch (e) {}
        }
      }

      const activeSet = SETS[langKey] || SETS.arabe;
      let score = 0, total = 0, answered = false, current = null, flashMode = false;
      let reviewPool = [];
      const scoreEl = document.getElementById('quiz-score');
      const bestEl = document.getElementById('quiz-best');
      const streakEl = document.getElementById('quiz-streak');
      const letterEl = document.getElementById('quiz-letter');
      const formEl = document.getElementById('quiz-form');
      const optionsEl = document.getElementById('quiz-options');
      const flashControls = document.getElementById('flashcard-controls');
      const flipBtn = document.getElementById('flash-flip-btn');
      const knowBtn = document.getElementById('flash-know-btn');
      const reviewBtn = document.getElementById('flash-review-btn');
      const feedbackEl = document.getElementById('quiz-feedback');
      const nextBtn = document.getElementById('quiz-next');

      function updateMetaPills() {
        scoreEl.textContent = 'Score : ' + score + ' / ' + total;
        bestEl.textContent = 'Meilleur : ' + (stats.best[langKey] || 0);
        streakEl.textContent = 'Série : ' + (stats.streak || 0) + ' 🔥';
      }

      function nextQ() {
        answered = false;
        feedbackEl.textContent = '';
        feedbackEl.className = 'akuma-quiz-feedback';
        const pool = (flashMode && reviewPool.length && Math.random() < 0.55) ? reviewPool : activeSet.items;
        current = pool[Math.floor(Math.random() * pool.length)];
        const fIdx = Math.floor(Math.random() * current[1].length);
        letterEl.textContent = current[1][fIdx];
        letterEl.classList.toggle('quiz-letter-ltr', langKey !== 'arabe');
        formEl.textContent = activeSet.forms.length > 1 ? ('Forme : ' + activeSet.forms[fIdx]) : '';

        if (flashMode) {
          optionsEl.hidden = true;
          nextBtn.hidden = true;
          flashControls.hidden = false;
          flipBtn.hidden = false;
          knowBtn.hidden = true;
          reviewBtn.hidden = true;
        } else {
          optionsEl.hidden = false;
          nextBtn.hidden = false;
          flashControls.hidden = true;
          const choices = new Set([current[0]]);
          while (choices.size < 4) choices.add(activeSet.items[Math.floor(Math.random() * activeSet.items.length)][0]);
          optionsEl.innerHTML = '';
          Array.from(choices).sort(() => Math.random() - 0.5).forEach((name) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'bf akuma-quiz-option';
            b.textContent = name;
            b.addEventListener('click', () => {
              if (answered) return;
              answered = true;
              total += 1;
              recordDayActivity();
              if (name === current[0]) {
                score += 1;
                if (score > (stats.best[langKey] || 0)) {
                  stats.best[langKey] = score;
                  try { localStorage.setItem(STATS_KEY, JSON.stringify(stats)); } catch (e) {}
                }
                b.classList.add('is-correct');
                feedbackEl.classList.add('is-success');
                feedbackEl.textContent = 'Bravo ! ' + current[0];
              } else {
                b.classList.add('is-wrong');
                feedbackEl.classList.add('is-error');
                feedbackEl.textContent = 'Incorrect — réponse : ' + current[0];
              }
              updateMetaPills();
            });
            optionsEl.appendChild(b);
          });
        }
      }

      document.getElementById('quiz-speak-btn').addEventListener('click', () => {
        window.AKUMALANG_FEATURES?.speakText(letterEl.textContent, activeSet.speech || 'ar-SA');
      });

      flipBtn.addEventListener('click', () => {
        feedbackEl.className = 'akuma-quiz-feedback is-success';
        feedbackEl.textContent = 'Réponse : ' + current[0] + (formEl.textContent ? ' (' + formEl.textContent + ')' : '');
        flipBtn.hidden = true;
        knowBtn.hidden = false;
        reviewBtn.hidden = false;
      });
      knowBtn.addEventListener('click', () => {
        reviewPool = reviewPool.filter((it) => it[0] !== current[0]);
        score += 1; total += 1;
        recordDayActivity();
        if (score > (stats.best[langKey] || 0)) {
          stats.best[langKey] = score;
          try { localStorage.setItem(STATS_KEY, JSON.stringify(stats)); } catch (e) {}
        }
        updateMetaPills();
        nextQ();
      });
      reviewBtn.addEventListener('click', () => {
        if (!reviewPool.some((it) => it[0] === current[0])) reviewPool.push(current);
        total += 1;
        recordDayActivity();
        updateMetaPills();
        nextQ();
      });

      const qBtn = document.getElementById('mode-quiz-btn');
      const fBtn = document.getElementById('mode-flash-btn');
      qBtn.addEventListener('click', () => {
        flashMode = false;
        qBtn.classList.add('active'); qBtn.setAttribute('aria-selected', 'true');
        fBtn.classList.remove('active'); fBtn.setAttribute('aria-selected', 'false');
        nextQ();
      });
      fBtn.addEventListener('click', () => {
        flashMode = true;
        fBtn.classList.add('active'); fBtn.setAttribute('aria-selected', 'true');
        qBtn.classList.remove('active'); qBtn.setAttribute('aria-selected', 'false');
        nextQ();
      });

      nextBtn.addEventListener('click', nextQ);
      updateMetaPills();
      nextQ();

      return { titleFr: activeSet.title, titleEn: activeSet.title, crumbFr: 'test', crumbEn: 'quiz' };
    },

    calendrierRomain(root) {
      root.innerHTML =
        '<div class="page-wrap"><section class="akuma-card" aria-labelledby="roman-heading">' +
          '<h2 id="roman-heading" class="akuma-section-title" data-fr="Convertir une date grégorienne en date romaine" data-en="Convert a Gregorian date to a Roman date">Convertir une date grégorienne en date romaine</h2>' +
          '<div class="akuma-field-row">' +
            '<label for="greg-date" class="akuma-field-label" data-fr="Date grégorienne :" data-en="Gregorian date:">Date grégorienne&#x202F;:</label>' +
            '<input type="date" id="greg-date" class="akuma-input akuma-input-date">' +
          '</div>' +
          '<div class="akuma-result-panel" aria-live="polite">' +
            '<p id="roman-output" class="akuma-roman-main"></p>' +
            '<p id="roman-year" class="akuma-meta-line"></p>' +
          '</div>' +
        '</section></div>';

      const MONTHS_ACC = ['Ianuarias','Februarias','Martias','Apriles','Maias','Iunias','Iulias','Augustas','Septembres','Octobres','Novembres','Decembres'];
      const MONTHS_ABL = ['Ianuariis','Februariis','Martiis','Aprilibus','Maiis','Iuniis','Iuliis','Augustis','Septembribus','Octobribus','Novembribus','Decembribus'];
      const DIM = [31,28,31,30,31,30,31,31,30,31,30,31];
      function toRoman(n) {
        let out = '';
        for (const [v, s] of [[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']]) {
          while (n >= v) { out += s; n -= v; }
        }
        return out;
      }
      function convertDate(ds) {
        if (!ds) return;
        const [y, m, d] = ds.split('-').map(Number);
        const mi = m - 1, isLong = [2,4,6,9].includes(mi), nones = isLong ? 7 : 5, ides = isLong ? 15 : 13;
        let label = '';
        if (d === 1) label = 'Kalendis ' + MONTHS_ABL[mi];
        else if (d === nones) label = 'Nonis ' + MONTHS_ABL[mi];
        else if (d === ides) label = 'Idibus ' + MONTHS_ABL[mi];
        else if (d < nones) { const df = nones - d + 1; label = df === 2 ? 'Pridie Nonas ' + MONTHS_ACC[mi] : 'Ante diem ' + toRoman(df) + ' Nonas ' + MONTHS_ACC[mi]; }
        else if (d < ides) { const df = ides - d + 1; label = df === 2 ? 'Pridie Idus ' + MONTHS_ACC[mi] : 'Ante diem ' + toRoman(df) + ' Idus ' + MONTHS_ACC[mi]; }
        else {
          const nextMi = (mi + 1) % 12;
          const leap = (mi === 1 && ((y % 4 === 0 && y % 100 !== 0) || y % 400 === 0)) ? 1 : 0;
          const df = (DIM[mi] + leap - d) + 2;
          label = df === 2 ? 'Pridie Kalendas ' + MONTHS_ACC[nextMi] : 'Ante diem ' + toRoman(df) + ' Kalendas ' + MONTHS_ACC[nextMi];
        }
        document.getElementById('roman-output').textContent = label + ' (' + toRoman(y) + ')';
        document.getElementById('roman-year').textContent = 'Ab urbe condita (AUC) : ' + toRoman(y + 753) + ' (' + (y + 753) + ')';
      }
      const inp = document.getElementById('greg-date');
      inp.value = new Date().toISOString().slice(0, 10);
      convertDate(inp.value);
      inp.addEventListener('change', () => convertDate(inp.value));

      return { titleFr: 'Calendrier romain', titleEn: 'Roman Calendar', crumbFr: 'calendrier romain', crumbEn: 'roman calendar' };
    },

    calculatrice(root) {
      root.innerHTML =
        '<div class="page-wrap"><section class="akuma-card akuma-calc-card" aria-labelledby="calc-heading">' +
          '<h2 id="calc-heading" class="akuma-section-title" data-fr="Calculatrice scientifique rapide" data-en="Quick Calculator">Calculatrice scientifique rapide</h2>' +
          '<label for="calc-display" class="sr-only" data-fr="Écran de la calculatrice" data-en="Calculator display">Écran de la calculatrice</label>' +
          '<input type="text" id="calc-display" class="akuma-input akuma-calc-display" readonly value="0">' +
          '<div class="akuma-calc-pad" id="calc-pad"></div>' +
        '</section></div>';

      const disp = document.getElementById('calc-display');
      const pad = document.getElementById('calc-pad');
      let expr = '';
      const buttons = [
        ['C','C','Effacer'],['⌫','DEL','Supprimer'],['(','(','Parenthèse ouvrante'],[')',')','Parenthèse fermante'],
        ['7','7'],['8','8'],['9','9'],['÷','/','Diviser'],
        ['4','4'],['5','5'],['6','6'],['×','*','Multiplier'],
        ['1','1'],['2','2'],['3','3'],['−','-','Soustraire'],
        ['0','0'],['.','.','Virgule'],['=','=','Calculer'],['+','+','Additionner'],
        ['√','sqrt','Racine carrée'],['x²','sq','Carré'],['π','pi','Pi'],['%','pct','Pourcentage']
      ];
      buttons.forEach(([label, act, aria]) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'bf' + (act === '=' ? ' bf-primary' : act === 'C' ? ' akuma-calc-clear' : '');
        b.textContent = label;
        if (aria) b.setAttribute('aria-label', aria);
        b.addEventListener('click', () => {
          if (act === 'C') { expr = ''; disp.value = '0'; }
          else if (act === 'DEL') { expr = expr.slice(0, -1); disp.value = expr || '0'; }
          else if (act === '=') {
            if (!/^[0-9+\-*/().\s]+$/.test(expr)) { disp.value = 'Erreur'; expr = ''; return; }
            try { const r = Function('"use strict";return (' + expr + ')')(); expr = Number.isFinite(r) ? String(r) : ''; disp.value = expr || 'Erreur'; }
            catch (e) { disp.value = 'Erreur'; expr = ''; }
          } else if (act === 'sqrt' || act === 'sq' || act === 'pct') {
            const v = parseFloat(disp.value); if (Number.isNaN(v)) return;
            const r = act === 'sqrt' ? (v >= 0 ? Math.sqrt(v) : NaN) : act === 'sq' ? v * v : v / 100;
            expr = Number.isFinite(r) ? String(r) : ''; disp.value = expr || 'Erreur';
          } else if (act === 'pi') {
            expr += Math.PI.toFixed(6); disp.value = expr;
          } else {
            expr += act; disp.value = expr;
          }
        });
        pad.appendChild(b);
      });

      return { titleFr: 'Calculatrice en ligne', titleEn: 'Online Calculator', crumbFr: 'calculatrice', crumbEn: 'calculator' };
    },

    recherche(root) {
      root.innerHTML =
        '<div class="page-wrap"><section class="akuma-card" aria-labelledby="search-page-heading">' +
          '<h2 id="search-page-heading" class="akuma-section-title" data-fr="Rechercher sur Akumalang" data-en="Search Akumalang">Rechercher sur Akumalang</h2>' +
          '<div class="uiverse-search-wrap akuma-search-constrained">' +
            '<div class="akuma-search-row">' +
              '<span class="akuma-search-icon" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></span>' +
              '<div class="dif"><label for="site-search" class="sr-only" data-fr="Rechercher un clavier ou outil" data-en="Search a keyboard or tool">Rechercher un clavier ou outil</label><input type="search" id="site-search" class="iptb" placeholder="Ex : arabe, arabizi, unicode, dictionnaire, test..."></div>' +
            '</div>' +
          '</div>' +
          '<p id="search-count" class="akuma-meta-line" aria-live="polite"></p>' +
          '<div id="search-results" class="akuma-grid"></div>' +
          '<div id="search-empty" class="akuma-empty-state" hidden>' +
            '<p data-fr="Aucun outil ou clavier trouvé." data-en="No matching keyboard or tool found.">Aucun outil ou clavier trouvé.</p>' +
            '<button type="button" class="bf" id="search-reset-btn" data-fr="Réinitialiser la recherche" data-en="Reset search">Réinitialiser la recherche</button>' +
          '</div>' +
        '</section></div>';

      const PAGES = [
        { name: 'Clavier multilingue (Accueil)', url: 'index.html', tags: 'tous les claviers langues index' },
        { name: 'Clavier arabe', url: 'arabe.html', tags: 'clavier arabe translitteration voyelles' },
        { name: 'Clavier arabe latin', url: 'clavier-latin.html', tags: 'latin translitteration macron' },
        { name: 'Clavier alphabet arabe étendu', url: 'clavier-alphabet-arabe.html', tags: 'persan ourdou pachto kurde' },
        { name: 'Conversion en alphabet latin', url: 'conversion.html', tags: 'convertisseur translitteration' },
        { name: 'Conversion Arabizi (3, 7, 5) ↔ Arabe', url: 'conversion.html?lang=arabizi', tags: 'arabizi chat 3arabi mar7aba' },
        { name: 'Conversion majuscules ↔ minuscules', url: 'conversion-casse.html', tags: 'casse majuscule minuscule turc' },
        { name: 'Conversion en code morse', url: 'morse.html', tags: 'morse code' },
        { name: 'Inspecteur Unicode & Codepoints', url: 'unicode.html', tags: 'unicode utf8 codepoint entite html' },
        { name: 'Dictionnaire arabe', url: 'dictionnaire.html', tags: 'mots racines traduction lexique' },
        { name: 'Alphabet arabe', url: 'alphabet.html', tags: 'lettres formes prononciation' },
        { name: 'Test en ligne & Cartes mémoire', url: 'test.html', tags: 'quiz flashcards apprendre cyrillique hebreu hangul' },
        { name: 'Calendrier romain', url: 'calendrier-romain.html', tags: 'calendrier romain dates' },
        { name: 'Calculatrice en ligne', url: 'calculatrice.html', tags: 'calculatrice maths' }
      ];
      const input = document.getElementById('site-search');
      const results = document.getElementById('search-results');
      const countEl = document.getElementById('search-count');
      const emptyEl = document.getElementById('search-empty');
      const resetBtn = document.getElementById('search-reset-btn');
      const { CATALOG, getKeyboardUrl } = window.AKUMALANG_KEYBOARDS;

      function draw(q) {
        const lq = q.trim().toLowerCase();
        const pM = PAGES.filter((p) => !lq || p.name.toLowerCase().includes(lq) || p.tags.includes(lq));
        const kM = CATALOG.filter(([s, n]) => !lq || n.toLowerCase().includes(lq) || s.includes(lq)).slice(0, lq ? 40 : 12).map(([s, n]) => ({ name: 'Clavier : ' + n, url: getKeyboardUrl(s) }));
        const combined = [...pM, ...kM];
        results.innerHTML = '';
        const isEn = document.documentElement.lang === 'en';
        countEl.textContent = combined.length + (isEn ? ' results' : ' résultats');
        emptyEl.hidden = combined.length > 0;
        combined.forEach((it) => {
          const a = document.createElement('a');
          a.className = 'akuma-tile';
          a.href = it.url;
          a.textContent = it.name;
          results.appendChild(a);
        });
      }
      input.addEventListener('input', () => draw(input.value));
      resetBtn.addEventListener('click', () => { input.value = ''; draw(''); input.focus(); });
      draw('');

      return { titleFr: 'Recherche', titleEn: 'Search', crumbFr: 'recherche', crumbEn: 'search' };
    },

    nouveautes(root) {
      root.innerHTML =
        '<div class="page-wrap">' +
          '<section class="akuma-card" aria-labelledby="news-langs-heading">' +
            '<h2 id="news-langs-heading" class="akuma-section-title" data-fr="Nouvelles langues ajoutées" data-en="Newly Added Languages">Nouvelles langues ajoutées</h2>' +
            '<div class="akuma-grid">' +
              '<a class="akuma-tile" href="clavier.html?k=emoji"><strong>Émoji</strong> <span class="akuma-meta-line" style="display:block; margin-top:0.2rem;">Décembre 2026</span></a>' +
              '<a class="akuma-tile" href="clavier.html?k=elbasan"><strong>Albanais (elbasan)</strong> <span class="akuma-meta-line" style="display:block; margin-top:0.2rem;">Novembre 2026</span></a>' +
              '<a class="akuma-tile" href="clavier.html?k=live"><strong>Live</strong> <span class="akuma-meta-line" style="display:block; margin-top:0.2rem;">Octobre 2026</span></a>' +
              '<a class="akuma-tile" href="clavier.html?k=mandeen"><strong>Mandéen</strong> <span class="akuma-meta-line" style="display:block; margin-top:0.2rem;">Octobre 2026</span></a>' +
              '<a class="akuma-tile" href="clavier.html?k=tangoute"><strong>Tangoute</strong> <span class="akuma-meta-line" style="display:block; margin-top:0.2rem;">Octobre 2026</span></a>' +
              '<a class="akuma-tile" href="clavier.html?k=wu"><strong>Wu</strong> <span class="akuma-meta-line" style="display:block; margin-top:0.2rem;">Octobre 2026</span></a>' +
              '<a class="akuma-tile" href="clavier.html?k=sindhi_devanagari"><strong>Sindhi devanāgarī</strong> <span class="akuma-meta-line" style="display:block; margin-top:0.2rem;">Août 2026</span></a>' +
              '<a class="akuma-tile" href="clavier.html?k=khudabadi"><strong>Sindhi khudabadi</strong> <span class="akuma-meta-line" style="display:block; margin-top:0.2rem;">Août 2026</span></a>' +
              '<a class="akuma-tile" href="clavier.html?k=yi"><strong>Yi (nuosu)</strong> <span class="akuma-meta-line" style="display:block; margin-top:0.2rem;">Août 2026</span></a>' +
              '<a class="akuma-tile" href="clavier.html?k=etrusque"><strong>Étrusque</strong> <span class="akuma-meta-line" style="display:block; margin-top:0.2rem;">Juillet 2026</span></a>' +
              '<a class="akuma-tile" href="clavier.html?k=nushu"><strong>Nüshu</strong> <span class="akuma-meta-line" style="display:block; margin-top:0.2rem;">Juillet 2026</span></a>' +
              '<a class="akuma-tile" href="clavier.html?k=palmyre"><strong>Palmyrénien</strong> <span class="akuma-meta-line" style="display:block; margin-top:0.2rem;">Avril 2026</span></a>' +
            '</div>' +
          '</section>' +
          '<section class="akuma-card" aria-labelledby="news-features-heading">' +
            '<h2 id="news-features-heading" class="akuma-section-title" data-fr="Nouvelles fonctionnalités" data-en="New Features">Nouvelles fonctionnalités</h2>' +
            '<ul class="akuma-news-list">' +
              '<li><strong>Palette de commandes globale (Ctrl+K / ⌘K)</strong> — recherchez et ouvrez n’importe lequel des 240+ claviers et outils depuis n’importe quelle page.</li>' +
              '<li><strong>Favoris épinglés &amp; claviers récents</strong> — épinglez vos claviers favoris (☆ / ★) et retrouvez vos accès récents dès l’accueil.</li>' +
              '<li><strong>Sauvegarde automatique des brouillons &amp; historique</strong> — votre saisie reste mémorisée par clavier et les textes copiés restent accessibles dans l’historique.</li>' +
              '<li><strong>Contrôles bidirectionnels (RTL/LTR) &amp; marques Unicode</strong> — bascule RTL/LTR et insertion directe des marques RLM, LRM, ZWJ et ZWNJ.</li>' +
              '<li><strong>Prononciation vocale (Web Speech)</strong> — bouton 🔊 Écouter sur les claviers, le dictionnaire, l’alphabet et les tests.</li>' +
              '<li><strong>Inspecteur de formes arabes en direct</strong> — visualisation immédiate des formes isolée, initiale, médiane et finale du mot en cours de frappe.</li>' +
              '<li><strong>Convertisseur Arabizi (3, 7, 5) ↔ Arabe</strong> — conversion bidirectionnelle sur <a href="conversion.html?lang=arabizi">conversion Arabizi</a>.</li>' +
              '<li><strong>Inspecteur Unicode &amp; Codepoints</strong> — analyse U+XXXX, octets UTF-8, bloc Unicode et entités HTML sur <a href="unicode.html">Inspecteur Unicode</a>.</li>' +
              '<li><strong>Liens de partage pré-remplis</strong> — partagez un clavier ou convertisseur avec votre texte encodé directement dans l’URL.</li>' +
              '<li><strong>Dictionnaire personnalisable &amp; import/export</strong> — ajoutez vos propres mots et exportez ou importez votre lexique en JSON/TXT sur <a href="dictionnaire.html">dictionnaire</a>.</li>' +
              '<li><strong>Quiz élargi (8 écritures) &amp; Cartes mémoire</strong> — ajout du cyrillique, hébreu, katakana et hangul, mode Flashcards, meilleur score et série quotidienne sur <a href="test.html">test en ligne</a>.</li>' +
              '<li><strong>Interface moderne sur une page</strong> — thème clair/sombre synchronisé, interface bilingue FR/EN, infobulles ancrées et menus déroulants stables.</li>' +
            '</ul>' +
          '</section>' +
        '</div>';
      return { titleFr: 'Nouveautés', titleEn: 'What\'s New', crumbFr: 'nouveautés', crumbEn: 'news' };
    },

    plan(root) {
      root.innerHTML =
        '<div class="page-wrap"><section class="akuma-card" aria-labelledby="plan-heading">' +
          '<h2 id="plan-heading" class="akuma-section-title" data-fr="Plan du site Akumalang" data-en="Akumalang Site Map">Plan du site Akumalang</h2>' +
          '<div class="akuma-grid">' +
            '<a class="akuma-tile" href="index.html">Index des claviers multilingues</a>' +
            '<a class="akuma-tile" href="arabe.html">Clavier arabe</a>' +
            '<a class="akuma-tile" href="clavier-latin.html">Clavier arabe latin</a>' +
            '<a class="akuma-tile" href="clavier-alphabet-arabe.html">Clavier alphabet arabe étendu</a>' +
            '<a class="akuma-tile" href="conversion.html">Conversion en alphabet latin</a>' +
            '<a class="akuma-tile" href="conversion.html?lang=arabizi">Conversion Arabizi (3, 7, 5)</a>' +
            '<a class="akuma-tile" href="conversion-casse.html">Conversion majuscules ↔ minuscules</a>' +
            '<a class="akuma-tile" href="morse.html">Conversion en code morse</a>' +
            '<a class="akuma-tile" href="unicode.html">Inspecteur Unicode &amp; Codepoints</a>' +
            '<a class="akuma-tile" href="alphabet.html">Alphabet arabe &amp; prononciation</a>' +
            '<a class="akuma-tile" href="test.html">Test en ligne &amp; Cartes mémoire</a>' +
            '<a class="akuma-tile" href="dictionnaire.html">Dictionnaire arabe</a>' +
            '<a class="akuma-tile" href="calendrier-romain.html">Calendrier romain</a>' +
            '<a class="akuma-tile" href="calculatrice.html">Calculatrice en ligne</a>' +
            '<a class="akuma-tile" href="recherche.html">Recherche</a>' +
            '<a class="akuma-tile" href="nouveautes.html">Nouveautés</a>' +
            '<a class="akuma-tile" href="presentation.html">Présentation</a>' +
            '<a class="akuma-tile" href="contact.html">Contact</a>' +
          '</div>' +
        '</section></div>';
      return { titleFr: 'Plan du site', titleEn: 'Site Map', crumbFr: 'plan du site', crumbEn: 'site map' };
    },

    presentation(root) {
      root.innerHTML =
        '<div class="page-wrap"><article class="akuma-card" aria-labelledby="about-heading">' +
          '<h2 id="about-heading" class="akuma-section-title" data-fr="À propos d\'Akumalang" data-en="About Akumalang">À propos d\'Akumalang</h2>' +
          '<p>Akumalang est une plateforme web dédiée à la saisie multilingue, à la translittération et à l\'apprentissage de l\'alphabet arabe et des écritures du monde.</p>' +
          '<p>Tous les outils fonctionnent directement dans votre navigateur sur une seule page en HTML, CSS et JavaScript sans redirection ni dépendance externe.</p>' +
        '</article></div>';
      return { titleFr: 'Présentation', titleEn: 'About Akumalang', crumbFr: 'présentation', crumbEn: 'about' };
    },

    contact(root) {
      root.innerHTML =
        '<div class="page-wrap"><section class="akuma-card akuma-form-card" aria-labelledby="contact-heading">' +
          '<h2 id="contact-heading" class="akuma-section-title" data-fr="Contacter Akumalang" data-en="Contact Akumalang">Contacter Akumalang</h2>' +
          '<form id="contact-form">' +
            '<div class="akuma-form-group"><label for="c-name" class="akuma-field-label">Nom</label><input id="c-name" type="text" class="akuma-input" required></div>' +
            '<div class="akuma-form-group"><label for="c-email" class="akuma-field-label">Adresse e-mail</label><input id="c-email" type="email" class="akuma-input" required></div>' +
            '<div class="akuma-form-group"><label for="c-msg" class="akuma-field-label">Message</label><textarea id="c-msg" rows="5" class="akuma-input" required></textarea></div>' +
            '<button type="submit" class="bf bf-primary" data-fr="envoyer" data-en="send">envoyer</button>' +
            '<p id="c-status" class="akuma-status-msg" role="status" aria-live="polite"></p>' +
          '</form>' +
        '</section></div>';
      document.getElementById('contact-form').addEventListener('submit', function (e) {
        e.preventDefault();
        const st = document.getElementById('c-status');
        st.classList.add('is-success');
        st.textContent = document.documentElement.lang === 'en' ? 'Thank you! Your message has been recorded locally.' : 'Merci ! Votre message a bien été enregistré.';
        this.reset();
      });
      return { titleFr: 'Contact', titleEn: 'Contact', crumbFr: 'contact', crumbEn: 'contact' };
    }
  };
})();
