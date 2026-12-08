/* ==========================================================================
   ARYALAYL — Multi-Device Adaptation Engine
   - Harmonized Theme Toggle (Malam @aryalayl <-> Manuskrip Klasik)
   - Smart TV Auto-Detection (Tizen, WebOS, Android TV, Fire TV, SmartTV)
   - Smart TV Remote / D-Pad Spatial Arrow-Key Focus Navigation
   - Mobile Bottom Navigation Scrollspy
   ========================================================================== */

(function () {
  const THEME_KEY = 'aryalayl_theme_v2';
  const TV_MODE_KEY = 'aryalayl_tv_mode_v1';

  function detectSmartTvUA() {
    const ua = navigator.userAgent || '';
    return /(SMART-TV|SmartTV|Tizen|Web0S|WebOS|Android TV|BRAVIA|AFTB|AFTT|AFTS|AFTM|CrKey|AppleTV|Xbox|PlayStation|HbbTV|NetCast|Viera)/i.test(
      ua
    );
  }

  /* ---------- Theme Management ---------- */
  function applyTheme(theme) {
    const valid = theme === 'parchment' ? 'parchment' : 'night';
    document.documentElement.setAttribute('data-theme', valid);
    try {
      localStorage.setItem(THEME_KEY, valid);
    } catch {}

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', valid === 'night' ? '#09161b' : '#f7f3ea');
    }

    document.querySelectorAll('[data-toggle-theme]').forEach((btn) => {
      const isNight = valid === 'night';
      btn.setAttribute('aria-pressed', String(isNight));
      btn.setAttribute(
        'title',
        isNight ? 'Ganti ke Tema Manuskrip Terang' : 'Ganti ke Tema Malam @aryalayl'
      );
      const label = btn.querySelector('.theme-btn-label');
      if (label) label.textContent = isNight ? 'Tema: Malam @aryalayl' : 'Tema: Manuskrip';
    });
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'night';
    const next = current === 'night' ? 'parchment' : 'night';
    applyTheme(next);
    if (window.AryalaylToast) {
      window.AryalaylToast(
        next === 'night'
          ? 'Tema Malam @aryalayl aktif — nyaman untuk OLED, Desktop & Smart TV.'
          : 'Tema Manuskrip Klasik aktif.'
      );
    }
  }

  /* ---------- Smart TV 10-Foot UI Mode ---------- */
  function applyTvMode(enabled, notify = false) {
    document.body.classList.toggle('tv-mode', enabled);
    try {
      localStorage.setItem(TV_MODE_KEY, enabled ? '1' : '0');
    } catch {}

    if (enabled) {
      // Ensure dark living-room theme in TV mode for glare-free viewing
      applyTheme('night');
    }

    document.querySelectorAll('[data-toggle-tv]').forEach((btn) => {
      btn.classList.toggle('active', enabled);
      btn.setAttribute('aria-pressed', String(enabled));
      const label = btn.querySelector('.tv-btn-label');
      if (label) label.textContent = enabled ? 'Mode Smart TV: Aktif' : 'Mode Smart TV';
    });

    if (notify && window.AryalaylToast) {
      window.AryalaylToast(
        enabled
          ? 'Mode Smart TV aktif — gunakan tombol panah remote/D-Pad & Enter untuk bernavigasi.'
          : 'Mode Smart TV dinonaktifkan.'
      );
    }
  }

  /* ---------- Spatial D-Pad / Arrow-Key Navigation for Smart TVs ---------- */
  function getFocusableElements() {
    const openModal = document.querySelector('.modal-backdrop.open');
    const root = openModal || document.body;
    const selector =
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

    return Array.from(root.querySelectorAll(selector)).filter((el) => {
      const rect = el.getBoundingClientRect();
      const style = window.getComputedStyle(el);
      return (
        rect.width > 0 &&
        rect.height > 0 &&
        style.visibility !== 'hidden' &&
        style.display !== 'none'
      );
    });
  }

  function findNextSpatialTarget(current, direction) {
    const candidates = getFocusableElements().filter((el) => el !== current);
    if (!candidates.length) return null;

    const curRect = current.getBoundingClientRect();
    const cx = curRect.left + curRect.width / 2;
    const cy = curRect.top + curRect.height / 2;

    let best = null;
    let bestScore = Infinity;

    for (const el of candidates) {
      const r = el.getBoundingClientRect();
      const tx = r.left + r.width / 2;
      const ty = r.top + r.height / 2;
      const dx = tx - cx;
      const dy = ty - cy;

      let primary = 0;
      let orthogonal = 0;

      if (direction === 'ArrowRight') {
        if (dx <= 10) continue;
        primary = dx;
        orthogonal = Math.abs(dy);
      } else if (direction === 'ArrowLeft') {
        if (dx >= -10) continue;
        primary = -dx;
        orthogonal = Math.abs(dy);
      } else if (direction === 'ArrowDown') {
        if (dy <= 10) continue;
        primary = dy;
        orthogonal = Math.abs(dx);
      } else if (direction === 'ArrowUp') {
        if (dy >= -10) continue;
        primary = -dy;
        orthogonal = Math.abs(dx);
      }

      // Strongly prefer aligned elements along the movement axis
      const score = primary + orthogonal * 2.4;
      if (score < bestScore) {
        bestScore = score;
        best = el;
      }
    }

    return best;
  }

  function initSpatialNavigation() {
    document.addEventListener('keydown', (e) => {
      const activeTag = document.activeElement?.tagName?.toLowerCase();
      const isTyping = activeTag === 'input' || activeTag === 'textarea' || activeTag === 'select';

      // Track keyboard/remote navigation for enhanced focus rings
      if (e.key === 'Tab' || e.key.startsWith('Arrow')) {
        document.body.classList.add('keyboard-nav');
      }

      // Handle Smart TV Back keys (XF86Back / GoBack / BrowserBack / Backspace outside input)
      if (
        !isTyping &&
        (e.key === 'GoBack' || e.key === 'BrowserBack' || e.key === 'XF86Back')
      ) {
        if (window.AryalaylReader) window.AryalaylReader.close();
        if (window.AryalaylShare) window.AryalaylShare.close();
        return;
      }

      // Spatial D-Pad arrow navigation active in TV mode (or Alt+Arrow on desktop)
      const isTvActive = document.body.classList.contains('tv-mode');
      if (!isTyping && (isTvActive || e.altKey) && ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        const current = document.activeElement && document.activeElement !== document.body
          ? document.activeElement
          : getFocusableElements()[0];
        if (!current) return;

        const next = findNextSpatialTarget(current, e.key);
        if (next) {
          e.preventDefault();
          next.focus({ preventScroll: true });
          next.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
        }
      }
    });

    document.addEventListener('pointerdown', () => {
      document.body.classList.remove('keyboard-nav');
    });
  }

  /* ---------- Mobile Bottom Navigation Scrollspy ---------- */
  function initMobileBottomNav() {
    const items = Array.from(document.querySelectorAll('.mobile-bottom-item[data-section]'));
    if (!items.length || !('IntersectionObserver' in window)) return;

    const sectionMap = new Map();
    items.forEach((item) => {
      const sec = document.getElementById(item.dataset.section);
      if (sec) sectionMap.set(sec, item);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeItem = sectionMap.get(entry.target);
            if (activeItem) {
              items.forEach((i) => i.classList.toggle('active', i === activeItem));
            }
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );

    sectionMap.forEach((_, sec) => observer.observe(sec));
  }

  function init() {
    // Default to harmonized nocturnal @aryalayl theme unless user saved 'parchment'
    let savedTheme = 'night';
    try {
      savedTheme = localStorage.getItem(THEME_KEY) || 'night';
    } catch {}
    applyTheme(savedTheme);

    // Auto-detect Smart TVs or restore saved TV mode
    let savedTv = null;
    try {
      savedTv = localStorage.getItem(TV_MODE_KEY);
    } catch {}
    const shouldEnableTv = savedTv === '1' || (savedTv === null && detectSmartTvUA());
    applyTvMode(shouldEnableTv, false);

    document.querySelectorAll('[data-toggle-theme]').forEach((btn) => {
      btn.addEventListener('click', toggleTheme);
    });

    document.querySelectorAll('[data-toggle-tv]').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyTvMode(!document.body.classList.contains('tv-mode'), true);
      });
    });

    initSpatialNavigation();
    initMobileBottomNav();
  }

  document.addEventListener('DOMContentLoaded', init);

  window.AryalaylDeviceUX = {
    toggleTheme,
    applyTvMode
  };
})();
