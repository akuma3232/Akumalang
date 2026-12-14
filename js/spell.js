// Akumalang

function bindAkumalangSpellcheck() {
  const languesNavigateur = (navigator.languages || [navigator.language])
    .map(l => l.toLowerCase());

  document.querySelectorAll('textarea[lang]').forEach(textarea => {
    const langueChamp = textarea.getAttribute('lang').toLowerCase().split('-')[0];
    const estSupportee = languesNavigateur.some(langNav =>
      langNav === langueChamp || langNav.startsWith(langueChamp + '-')
    );
    textarea.spellcheck = estSupportee;
  });
}

window.bindAkumalangSpellcheck = bindAkumalangSpellcheck;
document.addEventListener("DOMContentLoaded", bindAkumalangSpellcheck);
