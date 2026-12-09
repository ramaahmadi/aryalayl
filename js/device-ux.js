/* ==========================================================================
   ARYALAYL — Multi-Device & Theme Adaptation Engine
   - Harmonized Theme Toggle (Malam @aryalayl <-> Manuskrip Klasik)
   - Theme-Aware Background Images (Hero & Courtyard match Malam / Terang)
   - Keyboard Navigation Focus Accessibility
   - Mobile Bottom Navigation Multi-Page Sync
   ========================================================================== */

(function () {
  const THEME_KEY = 'aryalayl_theme_v2';

  /* ---------- Theme Management ---------- */
  function applyTheme(theme) {
    const valid = theme === 'parchment' ? 'parchment' : 'night';
    const isNight = valid === 'night';
    document.documentElement.setAttribute('data-theme', valid);
    try {
      localStorage.setItem(THEME_KEY, valid);
    } catch {}

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isNight ? '#09161b' : '#f7f3ea');
    }

    // Swap Hero & Courtyard background images to match active Aryalayl theme
    const heroImg = document.getElementById('heroBgImage');
    if (heroImg) {
      heroImg.src = isNight ? 'assets/images/hero-aryalayl.jpg' : 'assets/images/hero-aryalayl-day.jpg';
      heroImg.alt = isNight
        ? 'Perpustakaan dan pelataran arsitektur Islam klasik Aryalayl di bawah langit malam bertabur bintang dan bulan sabit'
        : 'Perpustakaan manuskrip klasik Islam Aryalayl bermandikan cahaya pagi dan halaman lengkung Andalusia';
    }

    const courtyardImg = document.getElementById('courtyardInterludeImage');
    if (courtyardImg) {
      courtyardImg.src = isNight ? 'assets/images/hero-aryalayl.jpg' : 'assets/images/scholarly-courtyard.jpg';
    }

    document.querySelectorAll('[data-toggle-theme]').forEach((btn) => {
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
          ? 'Tema Malam @aryalayl aktif — nyaman untuk OLED, Mobile & Desktop.'
          : 'Tema Manuskrip Klasik aktif dengan latar halaman pagi.'
      );
    }
  }

  /* ---------- Keyboard Navigation Focus Accessibility ---------- */
  function initFocusAccessibility() {
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
      }
    });

    document.addEventListener('pointerdown', () => {
      document.body.classList.remove('keyboard-nav');
    });
  }

  /* ---------- Mobile Bottom Navigation Multi-Page Sync ---------- */
  function initMobileBottomNav() {
    const items = Array.from(document.querySelectorAll('.mobile-bottom-item[data-section]'));
    if (!items.length) return;
    items.forEach((item) => {
      item.addEventListener('click', (e) => {
        const targetPage = item.dataset.pageLink || item.dataset.section;
        if (targetPage && window.AryalaylApp && window.AryalaylApp.navigateToPage) {
          e.preventDefault();
          window.AryalaylApp.navigateToPage(targetPage);
        }
      });
    });
  }

  function init() {
    document.body.classList.remove('tv-mode');

    let savedTheme = 'night';
    try {
      savedTheme = localStorage.getItem(THEME_KEY) || 'night';
    } catch {}
    applyTheme(savedTheme);

    document.querySelectorAll('[data-toggle-theme]').forEach((btn) => {
      btn.addEventListener('click', toggleTheme);
    });

    initFocusAccessibility();
    initMobileBottomNav();
  }

  document.addEventListener('DOMContentLoaded', init);

  window.AryalaylDeviceUX = {
    toggleTheme
  };
})();
