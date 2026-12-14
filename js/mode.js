// Akumalang — Light / Dark Mode Switch & Font Size Persistence

(function () {
  const body = document.body;
  const toggleButton = document.getElementById('theme-toggle');
  const headerSwitch = document.getElementById('header-theme-switch');

  function getLang() {
    return document.documentElement.lang === 'en' ? 'en' : 'fr';
  }

  function updateThemeUI(isDark) {
    const isEn = getLang() === 'en';
    if (toggleButton) {
      toggleButton.value = isDark
        ? (isEn ? 'Light mode' : 'mode clair')
        : (isEn ? 'Dark mode' : 'mode sombre');
    }
    if (headerSwitch) {
      headerSwitch.setAttribute('aria-checked', String(!isDark));
      const labelEl = headerSwitch.querySelector('.theme-switch-label');
      if (labelEl) {
        labelEl.textContent = isDark
          ? (isEn ? 'Dark' : 'Sombre')
          : (isEn ? 'Light' : 'Clair');
      }
      headerSwitch.title = isDark
        ? (isEn ? 'Switch to light mode' : 'Passer en mode clair')
        : (isEn ? 'Switch to dark mode' : 'Passer en mode sombre');
    }
  }

  function setTheme(isDark) {
    body.classList.toggle('dark-theme', isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    updateThemeUI(isDark);
  }

  // Expose helpers for language toggle & dynamic headers
  window.updateAkumalangThemeLabels = function () {
    updateThemeUI(body.classList.contains('dark-theme'));
  };
  window.toggleAkumalangTheme = function () {
    setTheme(!body.classList.contains('dark-theme'));
  };

  let currentTheme = localStorage.getItem('theme');
  if (!currentTheme) {
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    currentTheme = prefersDark ? 'dark' : 'light';
    localStorage.setItem('theme', currentTheme);
  }

  setTheme(currentTheme === 'dark');

  if (toggleButton) {
    toggleButton.addEventListener('click', () => {
      setTheme(!body.classList.contains('dark-theme'));
    });
  }

  if (headerSwitch) {
    headerSwitch.addEventListener('click', () => {
      setTheme(!body.classList.contains('dark-theme'));
    });
  }

  // Font size slider
  const curseur = document.getElementById('curseur');
  const racine = document.documentElement;
  const STORAGE_KEY = 'clavier_taille_caracteres';

  if (curseur) {
    const valeurSauvegardee = localStorage.getItem(STORAGE_KEY);
    if (valeurSauvegardee) {
      racine.style.setProperty('--size-car', valeurSauvegardee + 'rem');
      curseur.value = valeurSauvegardee;
    }

    curseur.addEventListener('input', (evenement) => {
      const nouvelleTaille = evenement.target.value;
      racine.style.setProperty('--size-car', nouvelleTaille + 'rem');
      localStorage.setItem(STORAGE_KEY, nouvelleTaille);
    });
  }
})();
