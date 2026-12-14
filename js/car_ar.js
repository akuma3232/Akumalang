// Akumalang

(function() {
    const textarea = document.getElementById("bar");

    const replacements = [
[/==a/g, "ً"],
[/==i/g, "ٍ"],
[/==u/g, "ٌ"],
[/=a/g, "َ"],
[/=i/g, "ِ"],
[/=u/g, "ُ"],
[/=w/g, "ّ"],
[/=o/g, "ْ"],

// hamza
[/ء\u200b-/g, "ءء"],
[/\u200b-/g, ""],
[/-/g, "ء\u200b"],
[/ʾ/g, "ء"],
[/ء\u200b[aâàā]/g, "أ"],
[/\u200b([^aâàā])/g, "$1"],
[/\u200b\s/g, ""],

[/وءء/g, "ؤ"],
[/يءء/g, "ئ"],
[/اءء/g, "إ"],
[/[IA]/g, "إ"],


[/’/g, "\'"],
[/[aâàā]/g, "ا"],
[/اا/g, "آ"],
[/b/g, "ب"],
[/ب'/g, "پ"],
[/p/g, "پ"],
[/پ'/g, "ب"],
[/t/g, "ت"],
[/ت'/g, "ث"],
[/ث'/g, "ت"],
[/ṯ/g, "ث"],
[/[jǧ]/g, "ج"],
[/ج'/g, "چ"],
[/c/g, "چ"],
[/چ'/g, "ح"],
[/[HḥḤ]/g, "ح"],
[/ح'/g, "خ"],
[/[xẖK]/g, "خ"],
[/خ'/g, "ج"],
[/d/g, "د"],
[/د'/g, "ذ"],
[/ذ'/g, "د"],
[/ḏ/g, "ذ"],
[/r/g, "ر"],
[/ر'/g, "ز"],
[/ز'/g, "ر"],
[/z/g, "ز"],
[/s/g, "س"],
[/س'/g, "ش"],
[/ش'/g, "س"],
[/š/g, "ش"],
[/[Sṣ]/g, "ص"],
[/ص'/g, "ض"],
[/ض'/g, "ص"],
[/[Dḍ]/g, "ض"],
[/[Tṭ]/g, "ط"],
[/ط'/g, "ظ"],
[/ظ'/g, "ط"],
[/[Zẓ]/g, "ظ"],
[/[gʿ]/g, "ع"],
[/ع'/g, "غ"],
[/غ'/g, "ع"],
[/ġ/g, "غ"],
[/f/g, "ف"],
[/ف'/g, "ڤ"],
[/ڤ'/g, "ف"],
[/v/g, "ڢ"],
[/q/g, "ق"],
[/ق'/g, "ڨ"],
[/ڨ'/g, "ق"],
[/k/g, "ك"],
[/ك'/g, "ڭ"],
[/ڭ'/g, "ك"],
[/l/g, "ل"],
[/m/g, "م"],
[/n/g, "ن"],
[/h/g, "ه"],
[/ه'/g, "ة"],
[/ة'/g, "ه"],
[/[wouôûōū]/g, "و"],
[/و'/g, "ؤ"],
[/ؤ'/g, "و"],
[/ẗ/g, "ة"], 
[/[yieîī]/g, "ي"],
[/[YIE]/g, "ى"],
[/ي'/g, "ى"],
[/ى'/g, "ئ"],
[/ئ'/g, "ي"],

[/_/g, "ـ"],
[/\?/g, "؟"],
[/;/g, "؛"],
[/,/g, "،"],

[/0=/g, "٠"],
[/1=/g, "١"],
[/2=/g, "٢"],
[/3=/g, "٣"],
[/4=/g, "٤"],
[/5=/g, "٥"],
[/6=/g, "٦"],
[/7=/g, "٧"],
[/8=/g, "٨"],
[/9=/g, "٩"],
[/%=/g, "٪"],
];

    const transform = (txt) => {
        let result = txt;
        for (const [regex, replacement] of replacements) {
            result = result.replace(regex, replacement);
        }
        return result;
    };

    function bindArabicInput(target) {
        const el = target || document.getElementById("bar");
        if (!el || el.dataset.arabicBound === "1") return;
        el.dataset.arabicBound = "1";

        el.addEventListener("beforeinput", (e) => {
            if (e.inputType !== "insertText" || !e.data) {
                return;
            }

            e.preventDefault();

            const start = el.selectionStart;
            const end = el.selectionEnd;
            const scrollTop = el.scrollTop;
            const originalText = el.value;

            const textWithNewChar = originalText.substring(0, start) + e.data + originalText.substring(end);
            el.value = transform(textWithNewChar);

            const beforeCursorOriginal = originalText.substring(0, start) + e.data;
            const beforeCursorTransformed = transform(beforeCursorOriginal);

            el.selectionStart = el.selectionEnd = beforeCursorTransformed.length;
            el.scrollTop = scrollTop;
        });

        el.addEventListener("keyup", () => {
            setTimeout(() => {
                el.value = transform(el.value);
            }, 0);
        });
    }

    window.bindArabicInput = bindArabicInput;
    if (textarea) bindArabicInput(textarea);

})();