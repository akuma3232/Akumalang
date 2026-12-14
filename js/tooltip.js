// Akumalang — Anchored Viewport Tooltip (fixes bottom-of-page offset & overflow clipping)

(function () {
  let activeBtn = null;

  function ensureTooltipEl() {
    let el = document.getElementById('akuma-tooltip');
    if (!el) {
      el = document.createElement('div');
      el.id = 'akuma-tooltip';
      el.setAttribute('role', 'tooltip');
      el.setAttribute('aria-hidden', 'true');
      document.body.appendChild(el);
    }
    return el;
  }

  function hideAkumaTooltip() {
    activeBtn = null;
    const el = document.getElementById('akuma-tooltip');
    if (!el) return;
    el.classList.remove('is-visible', 'is-below');
    el.setAttribute('aria-hidden', 'true');
  }

  function positionTooltip(btn, el) {
    const rect = btn.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) return;

    // Measure tooltip dimensions while keeping it invisible until positioned
    el.style.left = '0px';
    el.style.top = '0px';
    const tipWidth = el.offsetWidth;
    const tipHeight = el.offsetHeight;
    const pad = 10;
    const headerReserve = 76;

    const btnCenterX = rect.left + rect.width / 2;
    let left = btnCenterX - tipWidth / 2;
    left = Math.max(pad, Math.min(left, window.innerWidth - tipWidth - pad));

    let top = rect.top - tipHeight - 10;
    let below = false;
    if (top < headerReserve) {
      top = rect.bottom + 10;
      below = true;
    }

    const arrowX = Math.max(12, Math.min(btnCenterX - left, tipWidth - 12));
    el.style.setProperty('--tip-arrow-x', arrowX + 'px');
    el.style.left = Math.round(left) + 'px';
    el.style.top = Math.round(top) + 'px';
    el.classList.toggle('is-below', below);
  }

  function showTooltip(btn) {
    const text = btn.dataset.tip || '';
    if (!text) return;
    activeBtn = btn;
    const el = ensureTooltipEl();
    el.textContent = text;
    el.setAttribute('aria-hidden', 'false');
    positionTooltip(btn, el);
    el.classList.add('is-visible');
  }

  function bindAkumalangTooltips() {
    ensureTooltipEl();
    hideAkumaTooltip();
    const buttons = document.querySelectorAll('.bt');

    buttons.forEach((btn) => {
      if (btn.title && !btn.dataset.tip) {
        btn.dataset.tip = btn.title;
        btn.removeAttribute('title');
      }
      if (!btn.dataset.tip) return;
      if (!btn.getAttribute('aria-label')) {
        btn.setAttribute('aria-label', btn.value + ' — ' + btn.dataset.tip);
      }
      if (btn.dataset.tipBound === '1') return;
      btn.dataset.tipBound = '1';

      btn.addEventListener('mouseenter', () => showTooltip(btn));
      btn.addEventListener('mouseleave', hideAkumaTooltip);
      btn.addEventListener('focus', () => showTooltip(btn));
      btn.addEventListener('blur', hideAkumaTooltip);
      btn.addEventListener('pointerdown', hideAkumaTooltip);
    });
  }

  window.addEventListener('scroll', () => {
    if (activeBtn) {
      const el = document.getElementById('akuma-tooltip');
      if (el && el.classList.contains('is-visible')) {
        positionTooltip(activeBtn, el);
      }
    }
  }, { passive: true });

  window.addEventListener('resize', hideAkumaTooltip, { passive: true });
  window.hideAkumaTooltip = hideAkumaTooltip;
  window.bindAkumalangTooltips = bindAkumalangTooltips;
  document.addEventListener('DOMContentLoaded', bindAkumalangTooltips);
})();
