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
    const toggleButton = document.getElementById('theme-toggle');
    const headerSwitch = document.getElementById('header-theme-switch');
    if (toggleButton) {
      const nextText = isDark
        ? (isEn ? 'Light mode' : 'mode clair')
        : (isEn ? 'Dark mode' : 'mode sombre');
      if (toggleButton.tagName === 'INPUT') {
        toggleButton.value = nextText;
      } else {
        toggleButton.textContent = nextText;
      }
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
    const themeName = isDark ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', themeName);
    body.classList.toggle('dark-theme', isDark);
    localStorage.setItem('theme', themeName);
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

  function bindThemeControls() {
    const btn = document.getElementById('theme-toggle');
    if (btn && btn.dataset.themeBound !== '1') {
      btn.dataset.themeBound = '1';
      btn.addEventListener('click', () => {
        setTheme(!body.classList.contains('dark-theme'));
      });
    }
    const sw = document.getElementById('header-theme-switch');
    if (sw && sw.dataset.themeBound !== '1') {
      sw.dataset.themeBound = '1';
      sw.addEventListener('click', () => {
        setTheme(!body.classList.contains('dark-theme'));
      });
    }
    updateThemeUI(body.classList.contains('dark-theme'));
  }

  function bindFontSlider() {
    const slider = document.getElementById('curseur');
    const badge = document.getElementById('size-badge');
    const racine = document.documentElement;
    const STORAGE_KEY = 'clavier_taille_caracteres';
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      racine.style.setProperty('--size-car', saved + 'rem');
    }
    if (badge) {
      badge.textContent = (saved || (slider ? slider.value : '1.8')) + ' rem';
    }
    if (slider) {
      if (saved) slider.value = saved;
      if (slider.dataset.sliderBound !== '1') {
        slider.dataset.sliderBound = '1';
        slider.addEventListener('input', (evenement) => {
          const nouvelleTaille = evenement.target.value;
          racine.style.setProperty('--size-car', nouvelleTaille + 'rem');
          localStorage.setItem(STORAGE_KEY, nouvelleTaille);
          if (badge) badge.textContent = nouvelleTaille + ' rem';
        });
      }
    }
  }

  window.bindAkumalangModeControls = function () {
    bindThemeControls();
    bindFontSlider();
  };

  bindThemeControls();
  bindFontSlider();
})();
