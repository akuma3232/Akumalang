// Akumalang — Multilingual Keyboard Catalog & Layouts

(function () {
  const SCRIPTS = {
    latinExt: 'À Á Â Ã Ä Å Æ Ç È É Ê Ë Ì Í Î Ï Ð Ñ Ò Ó Ô Õ Ö Ø Ù Ú Û Ü Ý Þ ß à á â ã ä å æ ç è é ê ë ì í î ï ð ñ ò ó ô õ ö ø ù ú û ü ý þ ÿ',
    german: 'Ä Ö Ü ß ä ö ü € „ “ ‚ ‘ – —',
    french: 'À Â Æ Ç É È Ê Ë Î Ï Ô Œ Ù Û Ü Ÿ à â æ ç é è ê ë î ï ô œ ù û ü ÿ « » €',
    spanish: 'Á É Í Ñ Ó Ú Ü á é í ñ ó ú ü ¿ ¡ « » €',
    italian: 'À È É Ì Í Î Ò Ó Ù Ú à è é ì í î ò ó ù ú « » €',
    portuguese: 'Á Â Ã À Ç É Ê Í Ó Ô Õ Ú á â ã à ç é ê í ó ô õ ú ª º €',
    polish: 'Ą Ć Ę Ł Ń Ó Ś Ź Ż ą ć ę ł ń ó ś ź ż „ ”',
    czech: 'Á Č Ď É Ě Í Ň Ó Ř Š Ť Ú Ů Ý Ž á č ď é ě í ň ó ř š ť ú ů ý ž',
    turkish: 'Ç Ğ İ I Ö Ş Ü ç ğ i ı ö ş ü â î û ₺',
    nordic: 'Å Æ Ø Ä Ö Ð Þ å æ ø ä ö ð þ',
    cyrillic: 'А Б В Г Д Е Ё Ж З И Й К Л М Н О П Р С Т У Ф Х Ц Ч Ш Щ Ъ Ы Ь Э Ю Я а б в г д е ё ж з и й к л м н о п р с т у ф х ц ч ш щ ъ ы ь э ю я',
    ukrainian: 'А Б В Г Ґ Д Е Є Ж З И І Ї Й К Л М Н О П Р С Т У Ф Х Ц Ч Ш Щ Ь Ю Я а б в г ґ д е є ж з и і ї й к л м н о п р с т у ф х ц ч ш щ ь ю я ₴',
    greek: 'Α Β Γ Δ Ε Ζ Η Θ Ι Κ Λ Μ Ν Ξ Ο Π Ρ Σ Τ Υ Φ Χ Ψ Ω α β γ δ ε ζ η θ ι κ λ μ ν ξ ο π ρ σ ς τ υ φ χ ψ ω ά έ ή ί ό ύ ώ ΐ ΰ',
    hebrew: 'א ב ג ד ה ו ז ח ט י כ ך ל מ ם נ ן ס ע פ ף צ ץ ק ר ש ת ׳ ״ ₪',
    arabicExt: 'ا ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن ه و ي پ چ ژ گ ڤ ڨ ڭ ی ک ٹ ڈ ڑ ں ہ ے ء آ أ إ ؤ ئ ة ى',
    persian: 'ا ب پ ت ث ج چ ح خ د ذ ر ز ژ س ش ص ض ط ظ ع غ ف ق ک گ ل م ن و ه ی آ أ ئ ؤ ة ، ؛ ؟ ۰ ۱ ۲ ۳ ۴ ۵ ۶ ۷ ۸ ۹',
    urdu: 'ا آ ب پ ت ٹ ث ج چ ح خ د ڈ ذ ر ڑ ز ژ س ش ص ض ط ظ ع غ ف ق ک گ ل م ن ں و ہ ھ ء ی ے ، ؛ ؟ ۰ ۱ ۲ ۳ ۴ ۵ ۶ ۷ ۸ ۹',
    tifinagh: 'ⴰ ⴱ ⴲ ⴳ ⴴ ⴵ ⴶ ⴷ ⴸ ⴹ ⴺ ⴻ ⴼ ⴽ ⴾ ⴿ ⵀ ⵁ ⵂ ⵃ ⵄ ⵅ ⵆ ⵇ ⵈ ⵉ ⵊ ⵋ ⵌ ⵍ ⵎ ⵏ ⵐ ⵑ ⵒ ⵓ ⵔ ⵕ ⵖ ⵗ ⵘ ⵙ ⵚ ⵛ ⵜ ⵝ ⵞ ⵟ ⵠ ⵡ ⵢ ⵣ ⵤ ⵥ ⵦ ⵧ',
    amharic: 'ሀ ሁ ሂ ሃ ሄ ህ ሆ ለ ሉ ሊ ላ ሌ ል ሎ መ ሙ ሚ ማ ሜ ም ሞ ሰ ሱ ሲ ሳ ሴ ስ ሶ ረ ሩ ሪ ራ ሬ ር ሮ በ ቡ ቢ ባ ቤ ብ ቦ ተ ቱ ቲ ታ ቴ ት ቶ ነ ኑ ኒ ና ኔ ն ኖ አ ኡ ኢ ኣ ኤ እ ኦ',
    armenian: 'Ա Բ Գ Դ Ե Զ Է Ը Թ Ժ Ի Լ Խ Ծ Կ Հ Ձ Ղ Ճ Մ Յ Ն Շ Ո Չ Պ Ջ Ռ Ս Վ Տ Ր Ց Ւ Փ Ք Օ Ֆ ա բ գ դ ե զ է ը թ ժ ի լ խ ծ կ հ ձ ղ ճ մ յ ն շ ո չ պ ջ ռ ս վ տ ր ց ւ փ ք օ ֆ',
    georgian: 'ა ბ გ დ ე ვ ზ თ ი კ ლ მ ნ ო პ ჟ რ ს ტ უ ფ ქ ღ ყ შ ჩ ც ძ წ ჭ ხ ჯ ჰ',
    devanagari: 'अ आ इ ई उ ऊ ऋ ए ऐ ओ औ अं अः क ख ग घ ङ च छ ज झ ञ ट ठ ड ढ ण त थ द ध न प फ ब भ म य र ल व श ष स ह ा ि ी ु ू ृ े ै ो ौ ् ँ ं ः',
    bengali: 'অ আ ই ঈ উ ঊ ঋ এ ঐ ও ঔ ক খ গ ঘ ঙ চ ছ জ ঝ ঞ ট ঠ ড ঢ ণ ত থ দ ধ ন প ফ ব ভ ম য র ল শ ষ স হ া ি ী ু ূ ে ৈ ো ৌ ্ ং ঃ ঁ',
    tamil: 'அ ஆ இ ஈ உ ஊ எ ஏ ஐ ஒ ஓ ஔ க ங ச ஞ ட ண த ந ப ம ய ர ல வ ழ ள ற ன ஜ ஷ ஸ ஹ ா ி ீ ு ூ ெ ே ை ொ ோ ௌ ்',
    thai: 'ก ข ฃ ค ฅ ฆ ง จ ฉ ช ซ ฌ ญ ฎ ฏ ฐ ฑ ฒ ณ ด ต ถ ท ธ น บ ป ผ ฝ พ ฟ ภ ม ย ร ล ว ศ ษ ส ห ฬ อ ฮ ะ ั า ำ ิ ี ึ ื ุ ู เ แ โ ใ ไ ่ ้ ๊ ๋ ์',
    hangul: 'ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅅ ㅇ ㅈ ㅊ ㅋ ㅌ ㅍ ㅎ ㄲ ㄸ ㅃ ㅆ ㅉ ㅏ ㅑ ㅓ ㅕ ㅗ ㅛ ㅜ ㅠ ㅡ ㅣ ㅐ ㅔ ㅒ ㅖ ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ',
    hiragana: 'あ い う え お か き く け こ さ し す せ そ た ち つ て と な に ぬ ね の は ひ ふ へ ほ ま み む め も や ゆ よ ら り る れ ろ わ を ん が ぎ ぐ げ ご ざ じ ず ぜ ぞ だ ぢ づ で ど ば び ぶ べ ぼ ぱ ぴ ぷ ぺ ぽ ゃ ゅ ょ っ ー',
    katakana: 'ア イ ウ エ オ カ キ ク ケ コ サ シ ス セ ソ タ チ ツ テ ト ナ ニ ノ ネ ノ ハ ヒ フ ヘ ホ マ ミ ム メ モ Я ユ ヨ ラ リ ル レ ロ ワ ヲ ン ガ ギ グ ゲ ゴ ザ ジ ズ ゼ ゾ ダ ヂ ヅ デ ド バ ビ ブ ベ ボ パ ピ プ ペ ポ ャ ュ ョ ッ ー',
    ipa: 'p b t d ʈ ɖ c ɟ k ɡ q ɢ ʔ m ɱ n ɳ ɲ ŋ ɴ ʙ r ʀ ɾ ɽ ɸ β f v θ ð s z ʃ ʒ ʂ ʐ ç ʝ x ɣ χ ʁ ħ ʕ h ɦ ɬ ɮ ʋ ɹ ɻ j ɰ l ɭ ʎ ʟ i y ɨ ʉ ɯ u ɪ ʏ ʊ e ø ɘ ɵ ɤ o ə ɛ œ ɜ ɞ ʌ ɔ æ ɐ a ɶ ɑ ɒ ˈ ˌ ː ˑ ̃ ʰ ʷ ʲ',
    diacritics: '◌́ ◌̀ ◌̂ ◌̃ ◌̄ ◌̆ ◌̇ ◌̈ ◌̊ ◌̋ ◌̌ ◌̧ ◌̨ ◌̣ ◌̱ ◌̯ ◌͡ ◌͜ á à â ã ä å é è ê ë í ì î ï ó ò ô õ ö ú ù û ü ñ ç š č ž',
    vietnamese: 'À Á Â Ã È É Ê Ì Í Ò Ó Ô Õ Ù Ú Ý Ă Đ Ĩ Ũ Ơ Ư Ạ Ả Ấ Ầ Ẩ Ẫ Ậ Ắ Ằ Ẳ Ẵ Ặ Ẹ Ẻ Ẽ Ế Ề Ể Ễ Ệ Ỉ Ị Ọ Ỏ Ố Ồ Ổ Ỗ Ộ Ớ Ờ Ở Ỡ Ợ Ụ Ủ Ứ Ừ Ử Ữ Ự Ỳ Ỵ Ỷ Ỹ',
    pinyin: 'ā á ǎ à ē é ě è ī í ǐ ì ō ó ǒ ò ū ú ǔ ù ǖ ǘ ǚ ǜ ü',
    runes: 'ᚠ ᚢ ᚦ ᚨ ᚱ ᚲ ᚷ ᚹ ᚺ ᚾ ᛁ ᛃ ᛇ ᛈ ᛉ ᛊ ᛏ ᛒ ᛖ ᛗ ᛚ ᛜ ᛞ ᛟ',
    ogham: '  ᚁ ᚂ ᚃ ᚄ ᚅ ᚆ ᚇ ᚈ ᚉ ᚊ ᚋ ᚌ ᚍ ᚎ ᚏ ᚐ ᚑ ᚒ ᚓ ᚔ ᚕ ᚖ ᚗ ᚘ ᚙ ᚚ',
    syriac: 'ܐ ܒ ܓ ܕ ܗ ܘ ܙ ܚ ܛ ܝ ܟ ܠ ܡ ܢ ܣ ܥ ܦ ܨ ܩ ܪ ܫ ܬ',
    coptic: 'Ⲁ Ⲃ Ⲅ Ⲇ Ⲉ Ⲋ Ⲍ Ⲏ Ⲑ Ⲓ Ⲕ Ⲗ Ⲙ Ⲛ Ⲝ Ⲟ Ⲡ Ⲣ Ⲥ Ⲧ Ⲩ Ⲫ Ⲭ Ⲯ Ⲱ Ϣ Ϥ Ϧ Ϩ Ϫ Ϭ Ϯ',
    latinTranslit: 'ā ī ū ē ō ʾ ʿ ḥ ḫ ẖ ṣ ḍ ṭ ẓ ṯ ḏ š ǧ ġ ẗ Ā Ī Ū Ḥ Ṣ Ḍ Ṭ Ẓ Š Ǧ Ġ Ṯ Ḏ',
    braille: '⠁ ⠃ ⠉ ⠙ ⠑ ⠋ ⠛ ⠓ ⠊ ⠚ ⠅ ⠇ ⠍ ⠝ ⠕ ⠏ ⠟ ⠗ ⠎ ⠞ ⠥ ⠧ ⠺ ⠭ ⠽ ⠵ ⠼ ⠄ ⠤ ⠂ ⠆ ⠒ ⠲ ⠢ ⠖ ⠦ ⠔ ⠴',
    emoji: '😀 😃 😄 😁 😆 😅 😂 🤣 😊 😇 🙂 🙃 😉 😌 😍 🥰 😘 😗 😙 😚 😋 😛 😜 🤪 🤨 🧐 🤓 😎 🤩 🥳 👍 👎 👏 🙌 🤝 🙏 ❤️ 🧡 💛 💚 💙 💜 ✨ 🔥 ⭐ ✅ ❌ 🌍 📚 🕌 🌙'
  };

  // Explicit mapping for specialized pages and script groups
  const SPECIAL_URLS = {
    'arabe': 'arabe.html',
    'arabe_coranique': 'clavier-coranique.html',
    'arabe_latin': 'clavier-latin.html',
    'arabe_alphabet': 'clavier-alphabet-arabe.html'
  };

  const PRESETS = {
    api: { name: 'Alphabet phonétique API', chars: SCRIPTS.ipa, rtl: false },
    latin_alphabet: { name: 'Alphabets latins', chars: SCRIPTS.latinExt, rtl: false },
    cyrillique_alphabet: { name: 'Alphabets cyrilliques', chars: SCRIPTS.cyrillic, rtl: false },
    diacritiques: { name: 'Diacritiques', chars: SCRIPTS.diacritics, rtl: false },
    allemand: { name: 'Allemand', chars: SCRIPTS.german, rtl: false },
    francais: { name: 'Français', chars: SCRIPTS.french, rtl: false },
    espagnol: { name: 'Espagnol', chars: SCRIPTS.spanish, rtl: false },
    italien: { name: 'Italien', chars: SCRIPTS.italian, rtl: false },
    portugais: { name: 'Portugais', chars: SCRIPTS.portuguese, rtl: false },
    polski: { name: 'Polonais', chars: SCRIPTS.polish, rtl: false },
    tcheque: { name: 'Tchèque', chars: SCRIPTS.czech, rtl: false },
    turc: { name: 'Turc', chars: SCRIPTS.turkish, rtl: false },
    danois: { name: 'Danois', chars: SCRIPTS.nordic, rtl: false },
    norsk: { name: 'Norvégien', chars: SCRIPTS.nordic, rtl: false },
    suedois: { name: 'Suédois', chars: SCRIPTS.nordic, rtl: false },
    islandais: { name: 'Islandais', chars: SCRIPTS.nordic, rtl: false },
    russe: { name: 'Russe', chars: SCRIPTS.cyrillic, rtl: false },
    ukrainien: { name: 'Ukrainien', chars: SCRIPTS.ukrainian, rtl: false },
    bulgare: { name: 'Bulgare', chars: SCRIPTS.cyrillic, rtl: false },
    serbe: { name: 'Serbe (cyrillique)', chars: SCRIPTS.cyrillic + ' Ђ Ј Љ Њ Ћ Џ ђ ј љ њ ћ џ', rtl: false },
    grec_moderne: { name: 'Grec moderne', chars: SCRIPTS.greek, rtl: false },
    grec_ancien: { name: 'Grec ancien', chars: SCRIPTS.greek + ' Ἀ Ἐ Ἠ Ἰ Ὀ Ὑ Ὠ ἀ ἐ ἠ ἰ ὀ ὑ ὠ ᾶ ῆ ῖ ῦ ῶ', rtl: false },
    hebreu: { name: 'Hébreu', chars: SCRIPTS.hebrew, rtl: true },
    hebreu_biblique: { name: 'Hébreu biblique', chars: SCRIPTS.hebrew + ' ◌ְ ◌ֱ ◌ֲ ◌ֳ ◌ִ ◌ֵ ◌ֶ ◌ַ ◌ָ ◌ֹ ◌ֻ ◌ּ', rtl: true },
    persan: { name: 'Persan', chars: SCRIPTS.persian, rtl: true },
    ourdou: { name: 'Ourdou', chars: SCRIPTS.urdu, rtl: true },
    pashto: { name: 'Pachto', chars: SCRIPTS.persian + ' ټ ځ څ ډ ړ ږ ښ ګ ڼ ې ۍ', rtl: true },
    sorani: { name: 'Kurde sorani', chars: 'ئ ا ب پ ت ج چ ح خ د ر ڕ ز ژ س ش ع غ ف ڤ ق ک گ ل ڵ م ن ه ە و ۆ ی ێ', rtl: true },
    tamazight: { name: 'Berbère (Tifinagh)', chars: SCRIPTS.tifinagh, rtl: false },
    tifinagh: { name: 'Touareg (Tifinagh)', chars: SCRIPTS.tifinagh, rtl: false },
    geez: { name: 'Amharique (Geʽez)', chars: SCRIPTS.amharic, rtl: false },
    geez_tigrinya: { name: 'Tigrigna (Geʽez)', chars: SCRIPTS.amharic, rtl: false },
    armenien: { name: 'Arménien', chars: SCRIPTS.armenian, rtl: false },
    georgien: { name: 'Géorgien', chars: SCRIPTS.georgian, rtl: false },
    hindi: { name: 'Hindi (Devanagari)', chars: SCRIPTS.devanagari, rtl: false },
    sanskrit_devanagari: { name: 'Sanskrit (Devanagari)', chars: SCRIPTS.devanagari, rtl: false },
    bengali: { name: 'Bengali', chars: SCRIPTS.bengali, rtl: false },
    tamoul: { name: 'Tamoul', chars: SCRIPTS.tamil, rtl: false },
    thai: { name: 'Thaï', chars: SCRIPTS.thai, rtl: false },
    hangeul: { name: 'Coréen (Hangeul)', chars: SCRIPTS.hangul, rtl: false },
    hiragana: { name: 'Japonais (Hiragana)', chars: SCRIPTS.hiragana, rtl: false },
    katakana: { name: 'Japonais (Katakana)', chars: SCRIPTS.katakana, rtl: false },
    japonais: { name: 'Japonais (Kana)', chars: SCRIPTS.hiragana + ' ' + SCRIPTS.katakana, rtl: false },
    viet: { name: 'Vietnamien', chars: SCRIPTS.vietnamese, rtl: false },
    chinois_pinyin: { name: 'Chinois (Pinyin)', chars: SCRIPTS.pinyin, rtl: false },
    futhark: { name: 'Runes scandinaves', chars: SCRIPTS.runes, rtl: false },
    futhark_vieux: { name: 'Runes germaniques', chars: SCRIPTS.runes, rtl: false },
    futhorc: { name: 'Runes anglo-saxonnes', chars: SCRIPTS.runes, rtl: false },
    ogham: { name: 'Ogham', chars: SCRIPTS.ogham, rtl: false },
    syriaque: { name: 'Syriaque', chars: SCRIPTS.syriac, rtl: true },
    copte: { name: 'Copte', chars: SCRIPTS.coptic, rtl: false },
    braille: { name: 'Braille', chars: SCRIPTS.braille, rtl: false },
    emoji: { name: 'Émoji', chars: SCRIPTS.emoji, rtl: false },
    anglais: { name: 'Anglais (ancien)', chars: 'Æ Ǣ Ð Þ Ƿ Ȝ Ċ Ġ Œ æ ǣ ð þ ƿ ȝ ċ ġ œ', rtl: false },
    polonais: { name: 'Polonais', chars: SCRIPTS.polish, rtl: false },
    norvegien: { name: 'Norvégien', chars: SCRIPTS.nordic, rtl: false },
    kirghiz: { name: 'Kirghize', chars: SCRIPTS.cyrillic + ' Ң Ө Ү ң ө ү', rtl: false }
  };

  function inferPreset(slug, label) {
    if (PRESETS[slug]) return PRESETS[slug];
    const s = (slug + ' ' + label).toLowerCase();
    if (s.includes('cyrillique') || s.includes('bielorusse') || s.includes('macedonien') || s.includes('mongol') || s.includes('tadjik') || s.includes('kirgiz') || s.includes('kazakh') || s.includes('ossete') || s.includes('ingouche') || s.includes('tchetchene') || s.includes('bashkir') || s.includes('tatar')) {
      if (s.includes('arabe')) return { name: label, chars: SCRIPTS.arabicExt, rtl: true };
      if (s.includes('latin')) return { name: label, chars: SCRIPTS.latinExt, rtl: false };
      return { name: label, chars: SCRIPTS.cyrillic, rtl: false };
    }
    if (s.includes('arabe') || s.includes('ajami') || s.includes('jawi') || s.includes('shahmukhi') || s.includes('arebica') || s.includes('khowar') || s.includes('cachemiri') || s.includes('sindhi') || s.includes('uyghur') || s.includes('ottoman') || s.includes('torwali')) {
      return { name: label, chars: SCRIPTS.arabicExt, rtl: true };
    }
    if (s.includes('hebreu') || s.includes('yiddish')) return { name: label, chars: SCRIPTS.hebrew, rtl: true };
    if (s.includes('devanagari') || s.includes('marathi') || s.includes('nepalais') || s.includes('sanskrit')) return { name: label, chars: SCRIPTS.devanagari, rtl: false };
    if (s.includes('grec')) return { name: label, chars: SCRIPTS.greek, rtl: false };
    if (s.includes('latin')) return { name: label, chars: SCRIPTS.latinExt, rtl: false };
    return { name: label, chars: SCRIPTS.latinExt, rtl: false };
  }

  const CATALOG = [
    ['api', 'alphabet phonétique API'],
    ['latin_alphabet', 'alphabets latins'],
    ['cyrillique_alphabet', 'alphabets cyrilliques'],
    ['arabe_alphabet', 'alphabets arabes'],
    ['diacritiques', 'diacritiques'],
    ['abkhaze', 'abkhaze'],
    ['albanais', 'albanais'],
    ['elbasan', 'albanais (elbasan)'],
    ['allemand', 'allemand'],
    ['allemand_fraktur', 'allemand (fraktur)'],
    ['geez', 'amharique'],
    ['amharique_latin', 'amharique (latin)'],
    ['anatolien', 'anatolien (hiéroglyphes)'],
    ['english', 'anglais (ancien)'],
    ['arabe', 'arabe'],
    ['arabe_coranique', 'arabe coranique'],
    ['arabe_latin', 'arabe (latin)'],
    ['arabique_nord', 'arabique (nord)'],
    ['arabique_sud', 'arabique (sud)'],
    ['arameen', 'araméen'],
    ['armenien', 'arménien'],
    ['armenien_occidental', 'arménien occidental'],
    ['assamais', 'assamais'],
    ['avesta', 'avestique'],
    ['avestique_latin', 'avestique (latin)'],
    ['azeri', 'azéri'],
    ['azeri_cyrillique', 'azéri (cyrillique)'],
    ['bali', 'balinais'],
    ['bambara', 'bambara'],
    ['bamum', 'bamoum'],
    ['bashkir', 'bashkir'],
    ['batak_toba', 'batak'],
    ['bengali', 'bengali'],
    ['tamazight', 'berbère'],
    ['tamazight_latin', 'berbère (latin)'],
    ['bhojpuri', 'bhojpuri (devanagari)'],
    ['kaithi', 'bhojpuri (kaithi)'],
    ['bielorusse', 'biélorusse'],
    ['birman', 'birman'],
    ['bosniaque', 'bosniaque'],
    ['arebica', 'bosniaque (arabe)'],
    ['bugi', 'bouguinais'],
    ['brahmi', 'brahmi'],
    ['buhid', 'buhid'],
    ['bulgare', 'bulgare'],
    ['cachemiri_devanagari', 'cachemiri (devanagari)'],
    ['cachemiri', 'cachemiri (arabe)'],
    ['cachoube', 'cachoube'],
    ['cantonais', 'cantonais'],
    ['catalan', 'catalan'],
    ['chakma', 'chakma'],
    ['tsalagi', 'cherokee'],
    ['chinois', 'chinois (simplifié)'],
    ['chinois_traditionnel', 'chinois (traditionnel)'],
    ['han', 'chinois (han)'],
    ['chinois_pinyin', 'chinois (pinyin)'],
    ['bopomofo', 'chinois (bopomofo)'],
    ['copte', 'copte'],
    ['hangeul', 'coréen'],
    ['coreen_ancien', 'coréen (ancien)'],
    ['corse', 'corse'],
    ['creole', 'créole'],
    ['croate', 'croate'],
    ['danois', 'danois'],
    ['hieroglyphe', 'égyptien (hiéroglyphes)'],
    ['egyptien_latin', 'égyptien (latin)'],
    ['espagnol', 'espagnol'],
    ['esperanto', 'espéranto'],
    ['estonien', 'estonien'],
    ['etrusque', 'étrusque'],
    ['ewe', 'éwé'],
    ['feroien', 'féroïen'],
    ['suomi', 'finnois'],
    ['fon', 'fon'],
    ['francais', 'français'],
    ['gaelique_ecossais', 'gaélique écossais'],
    ['gaelique_irlandais', 'gaélique irlandais'],
    ['galicien', 'galicien'],
    ['gallois', 'gallois'],
    ['georgien', 'géorgien'],
    ['georgien_ancien', 'géorgien (ancien)'],
    ['glagolitique', 'glagolitique'],
    ['gotique', 'gotique'],
    ['gotique_latin', 'gotique (latin)'],
    ['gujarati', 'goujarati'],
    ['grec_moderne', 'grec moderne'],
    ['grec_ancien', 'grec ancien'],
    ['chypriote', 'grec archaïque (chypriote)'],
    ['lineaire_b', 'grec archaïque (linéaire B)'],
    ['grec_latin', 'grec (latin)'],
    ['guarani', 'guarani'],
    ['hanunoo', 'hanunó\'o'],
    ['hausa', 'haoussa'],
    ['hausa_ajami', 'haoussa (arabe)'],
    ['hawai', 'hawaïen'],
    ['hebreu', 'hébreu'],
    ['hebreu_biblique', 'hébreu biblique'],
    ['hebreu_latin', 'hébreu (latin)'],
    ['hebreu_rachi', 'hébreu (rachi)'],
    ['hindi', 'hindi'],
    ['hongrois', 'hongrois'],
    ['rovas', 'hongrois (runes)'],
    ['indo_europeen', 'indo-européen'],
    ['ingouche_cyrillique', 'ingouche'],
    ['inuktitut', 'inuktitut'],
    ['nunavik', 'inuktitut nunavik'],
    ['islandais', 'islandais'],
    ['italien', 'italien'],
    ['italique', 'italique'],
    ['japonais', 'japonais (kanji & kana)'],
    ['hiragana', 'japonais (hiragana)'],
    ['katakana', 'japonais (katakana)'],
    ['jawa', 'javanais jawa'],
    ['kawi', 'javanais (vieux) kawi'],
    ['kabiye', 'kabiyè'],
    ['kannada', 'kannada'],
    ['kazakh', 'kazakh'],
    ['kazakh_latin', 'kazakh (latin)'],
    ['kazakh_arabe', 'kazakh (arabe)'],
    ['khmer', 'khmer'],
    ['khowar', 'khowar'],
    ['kirgiz', 'kirghize'],
    ['kurde', 'kurde'],
    ['sorani', 'kurde sorani'],
    ['kurde_cyrillique', 'kurde (cyrillique)'],
    ['lao', 'lao'],
    ['sami', 'lapon'],
    ['latin', 'latin'],
    ['lepcha', 'lepcha'],
    ['letton', 'letton'],
    ['letton_fraktur', 'letton (fraktur)'],
    ['lingala', 'lingala'],
    ['lisu', 'lissou'],
    ['lituanien', 'lituanien'],
    ['live', 'live'],
    ['lycien', 'lycien'],
    ['lydien', 'lydien'],
    ['makasar', 'macassar'],
    ['macedonien', 'macédonien'],
    ['mahajani', 'mahajani'],
    ['jawi', 'malais jawi'],
    ['malayalam', 'malayalam'],
    ['thaana', 'maldivien'],
    ['maltais', 'maltais'],
    ['mandeen', 'mandéen'],
    ['maori', 'maori'],
    ['marathi', 'marathi'],
    ['meitei', 'meitei'],
    ['mingrelien', 'mingrélien'],
    ['mongol_bitchig', 'mongol bitchig'],
    ['mongol', 'mongol (cyrillique)'],
    ['montenegrin', 'monténégrin'],
    ['nabateen', 'nabatéen'],
    ['neerlandais', 'néerlandais'],
    ['nepalais', 'népalais'],
    ['nko', 'n\'ko'],
    ['norrois', 'norrois (vieux)'],
    ['norsk', 'norvégien'],
    ['nushu', 'nüshu'],
    ['oc', 'occitan'],
    ['ogham', 'ogham'],
    ['odia', 'oriya'],
    ['ossete', 'ossète'],
    ['uyghur', 'ouïghour'],
    ['uyghur_ancien', 'ouïghour (ancien)'],
    ['ourdou', 'ourdou'],
    ['ouzbek', 'ouzbek'],
    ['ouzbek_latin', 'ouzbek (latin)'],
    ['pashto', 'pachto'],
    ['gurmukhi', 'panjabi'],
    ['shahmukhi', 'panjabi (arabe)'],
    ['persan', 'persan'],
    ['perse', 'perse (vieux)'],
    ['fulfulde', 'peul (latin)'],
    ['adlam', 'peul (adlam)'],
    ['phenicien', 'phénicien'],
    ['polski', 'polonais'],
    ['portugais', 'portugais'],
    ['rohingya', 'rohingya (arabe)'],
    ['rohingya_hanifi', 'rohingya (hanifi)'],
    ['roumain', 'roumain'],
    ['rromani', 'rromani'],
    ['futhark_vieux', 'runes germaniques'],
    ['futhark', 'runes scandinaves'],
    ['futhorc', 'runes anglo-saxonnes'],
    ['russe', 'russe'],
    ['russe_latin', 'russe (latin)'],
    ['samaritain', 'samaritain'],
    ['sanskrit_devanagari', 'sanskrit devanagari'],
    ['grantha', 'sanskrit grantha'],
    ['nandinagari', 'sanskrit nandinagari'],
    ['sanskrit_devanagari_uttara', 'sanskrit uttara'],
    ['sanskrit_vedique', 'sanskrit védique'],
    ['sanskrit_latin', 'sanskrit (latin)'],
    ['santali', 'santali ol chiki'],
    ['santali_latin', 'santali (latin)'],
    ['saurashtra', 'saurashtra'],
    ['serbe', 'serbe'],
    ['serbe_latin', 'serbe (latin)'],
    ['sharada', 'sharada'],
    ['siddham', 'siddham'],
    ['sindhi', 'sindhi (arabe)'],
    ['sindhi_devanagari', 'sindhi devanagari'],
    ['khudabadi', 'sindhi khudabadi'],
    ['sinhala', 'singhalais'],
    ['slave', 'slave (vieux)'],
    ['slovaque', 'slovaque'],
    ['slovene', 'slovène'],
    ['osmanya', 'somali osmanya'],
    ['sorabe', 'sorabe'],
    ['sunda', 'soundanais'],
    ['suedois', 'suédois'],
    ['swahili_ajami', 'swahili (arabe)'],
    ['syriaque', 'syriaque'],
    ['syriaque_latin', 'syriaque (latin)'],
    ['tadjik', 'tadjik'],
    ['baybayin', 'tagalog baybayin'],
    ['tagbanua', 'tagbanua'],
    ['tahiti', 'tahitien'],
    ['tamoul', 'tamoul'],
    ['brahmi_tamoul', 'tamoul (brahmi)'],
    ['tangoute', 'tangoute'],
    ['tatar', 'tatar'],
    ['tatar_latin', 'tatar (latin)'],
    ['tatar_crimee', 'tatar de Crimée'],
    ['tatar_crimee_latin', 'tatar de Crimée (latin)'],
    ['tatar_dobrogee', 'tatar de Dobrogée'],
    ['tcheque', 'tchèque'],
    ['tchetchene_cyrillique', 'tchétchène'],
    ['telugu', 'télougou'],
    ['thai', 'thaï'],
    ['tibetain', 'tibétain'],
    ['geez_tigrinya', 'tigrigna'],
    ['torwali', 'torwali'],
    ['tifinagh', 'touareg'],
    ['turc', 'turc'],
    ['turc_ottoman', 'turc ottoman'],
    ['orkhon', 'turc (vieux : Orkhon)'],
    ['turkmen_cyrillique', 'turkmène'],
    ['turkmen', 'turkmène (latin)'],
    ['ukrainien', 'ukrainien'],
    ['ukrainien_latin', 'ukrainien (latin)'],
    ['vai', 'vaï'],
    ['viet', 'vietnamien'],
    ['wolof', 'wolof'],
    ['wu', 'wu'],
    ['yezidi', 'yézidi'],
    ['yi', 'yi'],
    ['yiddish', 'yiddish'],
    ['braille', 'braille'],
    ['emoji', 'émoji'],
    ['yoruba', 'yoruba']
  ];

  function getKeyboardUrl(slug) {
    return SPECIAL_URLS[slug] || ('clavier.html?k=' + encodeURIComponent(slug));
  }

  function populateKeyboardSelect() {
    const select = document.getElementById('kb-select');
    if (!select) return;
    const isEn = document.documentElement.lang === 'en';
    const currentK = new URLSearchParams(window.location.search).get('k');

    select.innerHTML = '';
    const optDefault = document.createElement('option');
    optDefault.value = 'index.html';
    optDefault.textContent = isEn ? 'switch keyboard' : 'changer de clavier';
    optDefault.selected = true;
    select.appendChild(optDefault);

    const optIndex = document.createElement('option');
    optIndex.value = 'index.html';
    optIndex.textContent = 'index';
    select.appendChild(optIndex);

    CATALOG.slice(0, 5).forEach(([slug, label]) => {
      const opt = document.createElement('option');
      opt.value = getKeyboardUrl(slug);
      opt.textContent = label;
      if (currentK === slug) opt.selected = true;
      select.appendChild(opt);
    });

    const sep = document.createElement('option');
    sep.disabled = true;
    sep.textContent = '───';
    select.appendChild(sep);

    CATALOG.slice(5).forEach(([slug, label]) => {
      const opt = document.createElement('option');
      opt.value = getKeyboardUrl(slug);
      opt.textContent = label;
      if (currentK === slug) opt.selected = true;
      select.appendChild(opt);
    });
  }

  window.AKUMALANG_KEYBOARDS = {
    CATALOG,
    SCRIPTS,
    getKeyboardUrl,
    getKeyboardConfig(slug) {
      const entry = CATALOG.find(([id]) => id === slug);
      const label = entry ? entry[1] : slug;
      return inferPreset(slug, label);
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', populateKeyboardSelect);
  } else {
    populateKeyboardSelect();
  }
  document.addEventListener('akumalang:langchange', populateKeyboardSelect);
})();
