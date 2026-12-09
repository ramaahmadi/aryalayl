/* ==========================================================================
   ARYALAYL — Main Application Controller
   ========================================================================== */

(function () {
  let toastTimer = null;
  let heroQuoteIndex = 0;

  function showToast(message) {
    const el = document.getElementById('aryalaylToast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 3600);
  }

  window.AryalaylToast = showToast;

  /* ---------- Hero Quote Rotator ---------- */
  function renderHeroQuote() {
    const quotes = window.ARYALAYL_QUOTES || [];
    if (!quotes.length) return;
    const q = quotes[heroQuoteIndex % quotes.length];

    const tag = document.getElementById('heroQuoteTag');
    const arabic = document.getElementById('heroQuoteArabic');
    const text = document.getElementById('heroQuoteText');
    const source = document.getElementById('heroQuoteSource');

    if (tag) tag.textContent = q.category;
    if (arabic) arabic.textContent = q.arabic;
    if (text) text.textContent = `“${q.text}”`;
    if (source) source.textContent = `— ${q.source}`;
  }

  function initHeroQuote() {
    renderHeroQuote();
    const nextBtn = document.getElementById('heroQuoteNextBtn');
    const shareBtn = document.getElementById('heroQuoteShareBtn');

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        heroQuoteIndex = (heroQuoteIndex + 1) % window.ARYALAYL_QUOTES.length;
        renderHeroQuote();
      });
    }
    if (shareBtn) {
      shareBtn.addEventListener('click', () => {
        const q = window.ARYALAYL_QUOTES[heroQuoteIndex % window.ARYALAYL_QUOTES.length];
        if (window.AryalaylShare) window.AryalaylShare.open(q);
      });
    }
  }

  /* ---------- Historical Timeline Section ---------- */
  function renderTimeline(filter = 'semua') {
    const grid = document.getElementById('timelineGrid');
    if (!grid || !window.ARYALAYL_TIMELINE) return;

    const items =
      filter === 'semua'
        ? window.ARYALAYL_TIMELINE
        : window.ARYALAYL_TIMELINE.filter((item) => item.eraGroup === filter);

    grid.innerHTML = items
      .map(
        (era) => `
      <article class="era-card">
        <div>
          <div class="era-years">
            <span>${era.years}</span>
          </div>
          <h3 class="era-title">${era.title}</h3>
          <div class="era-arabic arabic">${era.arabic}</div>
          <p class="era-summary">${era.summary}</p>
          <ul class="era-highlights">
            ${era.highlights.map((h) => `<li>${h}</li>`).join('')}
          </ul>
        </div>

        <div class="era-card-footer">
          <button type="button" class="era-kitab-ref" data-open-kitab="${era.kitabId}" data-open-vol="${era.volId}" title="Buka rujukan kitab">
            📖 ${era.kitabRef}
          </button>
          <button type="button" class="btn-ghost-gold" data-share-era="${era.id}">
            Bagikan Quote
          </button>
        </div>
      </article>
    `
      )
      .join('');

    grid.querySelectorAll('[data-open-kitab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (window.AryalaylReader) {
          window.AryalaylReader.open(btn.dataset.openKitab, btn.dataset.openVol);
        }
      });
    });

    grid.querySelectorAll('[data-share-era]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const found = window.ARYALAYL_TIMELINE.find((e) => e.id === btn.dataset.shareEra);
        if (found && window.AryalaylShare) window.AryalaylShare.open(found.quote);
      });
    });
  }

  function initTimeline() {
    renderTimeline('semua');
    document.querySelectorAll('[data-era-filter]').forEach((chip) => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('[data-era-filter]').forEach((c) => c.classList.toggle('active', c === chip));
        renderTimeline(chip.dataset.eraFilter);
      });
    });
  }

  /* ---------- Kitab Library Showcase (All 4 Works, 25 Volumes) ---------- */
  function renderKitabShowcase() {
    const container = document.getElementById('kitabShowcase');
    if (!container || !window.ARYALAYL_KITAB) return;

    container.innerHTML = window.ARYALAYL_KITAB.map((kitab) => {
      const chips = kitab.volumes
        .map((v) => {
          const loaded =
            window.AryalaylReader &&
            window.AryalaylReader.isFileLoaded(v.cleanFileName || v.fileName, v.sourceFileName);
          return `
            <button type="button" class="volume-chip" data-kitab="${kitab.id}" data-vol="${v.id}" title="${v.subtitle} (${v.cleanFileName || v.fileName})">
              ${loaded ? '<span class="loaded-dot" aria-hidden="true"></span>' : ''}
              ${v.label}
            </button>
          `;
        })
        .join('');

      return `
        <article class="kitab-card">
          <div class="kitab-card-spine ${kitab.theme}">
            <div class="kitab-spine-top">
              <span>${kitab.category}</span>
              <span>${kitab.totalVolumesLabel}</span>
            </div>
            <div class="kitab-arabic-title arabic">${kitab.arabicTitle}</div>
            <h3 class="kitab-title">${kitab.title}</h3>
            <div class="kitab-author">${kitab.author}</div>
          </div>

          <div class="kitab-card-body">
            <p class="kitab-desc">${kitab.description}</p>
            <div>
              <div class="volume-chips-label">Pilih Jilid E-Book 3 Bahasa &amp; Naskah (${kitab.volumes.length} Berkas)</div>
              <div class="volume-chips">${chips}</div>
            </div>
            <div class="kitab-card-actions">
              <button type="button" class="btn btn-dark" data-read-first="${kitab.id}">
                Buka E-Book 3 Bahasa &amp; Kitab
              </button>
              <button type="button" class="btn-ghost-gold" data-share-kitab="${kitab.id}">
                Quote Instagram
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    container.querySelectorAll('.volume-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (window.AryalaylReader) window.AryalaylReader.open(btn.dataset.kitab, btn.dataset.vol);
      });
    });

    container.querySelectorAll('[data-read-first]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (window.AryalaylReader) window.AryalaylReader.open(btn.dataset.readFirst);
      });
    });

    container.querySelectorAll('[data-share-kitab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const k = window.ARYALAYL_KITAB.find((item) => item.id === btn.dataset.shareKitab);
        if (k && window.AryalaylShare) window.AryalaylShare.open(k.quote);
      });
    });

    const openFeaturedBtn = document.getElementById('openFeaturedEbookBtn');
    if (openFeaturedBtn && !openFeaturedBtn.dataset.bound) {
      openFeaturedBtn.dataset.bound = '1';
      openFeaturedBtn.addEventListener('click', () => {
        if (window.AryalaylReader) window.AryalaylReader.open('al-bidayah', 'bn-1');
      });
    }
  }

  /* ---------- Pemahaman Islam Tabs & 4-Madzhab Comparator ---------- */
  function renderPemahamanPanel(topicId) {
    const panel = document.getElementById('pemahamanPanel');
    const topic = (window.ARYALAYL_PEMAHAMAN || []).find((p) => p.id === topicId);
    if (!panel || !topic) return;

    panel.innerHTML = `
      <div class="pemahaman-panel-head">
        <div>
          <div class="arabic" style="font-size:1.5rem;color:#a6782e;">${topic.arabicTitle}</div>
          <h3>${topic.title}</h3>
          <p style="margin-top:0.65rem;color:var(--ink-secondary);max-width:66ch;">${topic.intro}</p>
        </div>
        <button type="button" class="btn-ghost-gold" id="pemahamanShareQuoteBtn">
          Bagikan Quote ke Instagram
        </button>
      </div>

      <div class="pemahaman-pillars">
        ${topic.pillars
          .map(
            (p) => `
          <div class="pillar-item">
            <h4>${p.name}</h4>
            <p>${p.desc}</p>
          </div>
        `
          )
          .join('')}
      </div>

      <div style="padding:1.2rem 1.4rem;border-radius:var(--radius-md);background:var(--bg-night);color:var(--ink-on-dark);display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap;">
        <div>
          <div class="arabic" style="font-size:1.3rem;color:var(--gold-300);">${topic.quote.arabic}</div>
          <p style="font-family:var(--font-display);font-style:italic;font-size:1.15rem;margin-top:0.35rem;">“${topic.quote.text}”</p>
          <small style="color:var(--ink-on-dark-muted);">— ${topic.quote.source}</small>
        </div>
      </div>
    `;

    const shareBtn = document.getElementById('pemahamanShareQuoteBtn');
    if (shareBtn) {
      shareBtn.addEventListener('click', () => {
        if (window.AryalaylShare) window.AryalaylShare.open(topic.quote);
      });
    }
  }

  function renderMadzhabComparator(topicId) {
    const grid = document.getElementById('madzhabGrid');
    const refLabel = document.getElementById('madzhabRefLabel');
    const topic = (window.ARYALAYL_MADZHAB_TOPICS || []).find((t) => t.id === topicId);
    if (!grid || !topic) return;

    if (refLabel) refLabel.textContent = topic.kitabRef;
    grid.innerHTML = topic.views
      .map(
        (v) => `
      <div class="madzhab-col">
        <div class="madzhab-imam">${v.imam}</div>
        <h4>Madzhab ${v.madzhab}</h4>
        <p>${v.ruling}</p>
        <div class="madzhab-dalil"><strong>Landasan:</strong> ${v.dalil}</div>
      </div>
    `
      )
      .join('');
  }

  function initPemahaman() {
    const nav = document.getElementById('pemahamanNav');
    if (nav && window.ARYALAYL_PEMAHAMAN) {
      nav.innerHTML = window.ARYALAYL_PEMAHAMAN.map(
        (item, idx) => `
        <button type="button" class="pemahaman-tab ${idx === 0 ? 'active' : ''}" data-pemahaman="${item.id}">
          <strong>${item.title}</strong>
          <span>${item.shortDesc}</span>
        </button>
      `
      ).join('');

      nav.querySelectorAll('.pemahaman-tab').forEach((btn) => {
        btn.addEventListener('click', () => {
          nav.querySelectorAll('.pemahaman-tab').forEach((b) => b.classList.toggle('active', b === btn));
          renderPemahamanPanel(btn.dataset.pemahaman);
        });
      });

      renderPemahamanPanel(window.ARYALAYL_PEMAHAMAN[0].id);
    }

    const pills = document.getElementById('madzhabTopicPills');
    if (pills && window.ARYALAYL_MADZHAB_TOPICS) {
      pills.innerHTML = window.ARYALAYL_MADZHAB_TOPICS.map(
        (t, idx) => `
        <button type="button" class="filter-chip ${idx === 0 ? 'active' : ''}" data-madzhab-topic="${t.id}">
          ${t.label}
        </button>
      `
      ).join('');

      pills.querySelectorAll('[data-madzhab-topic]').forEach((btn) => {
        btn.addEventListener('click', () => {
          pills.querySelectorAll('[data-madzhab-topic]').forEach((b) => b.classList.toggle('active', b === btn));
          renderMadzhabComparator(btn.dataset.madzhabTopic);
        });
      });

      renderMadzhabComparator(window.ARYALAYL_MADZHAB_TOPICS[0].id);
    }
  }

  /* ---------- Quotes Gallery Section ---------- */
  function renderQuotes(componentFilter = 'semua') {
    const grid = document.getElementById('quotesGrid');
    if (!grid || !window.ARYALAYL_QUOTES) return;

    const list =
      componentFilter === 'semua'
        ? window.ARYALAYL_QUOTES
        : window.ARYALAYL_QUOTES.filter((q) => q.component === componentFilter);

    grid.innerHTML = list
      .map(
        (q) => `
      <article class="quote-card">
        <div>
          <div class="quote-card-category">${q.category}</div>
          <div class="quote-card-arabic arabic">${q.arabic}</div>
          <p class="quote-card-text">“${q.text}”</p>
          <div class="quote-card-source">— ${q.source}</div>
        </div>
        <div class="quote-card-footer">
          <button type="button" class="btn-ghost-light" data-open-ig-quote="${q.id}">
            Desain & Share Instagram
          </button>
          <button type="button" class="btn-ghost-light" data-quick-copy="${q.id}" title="Salin teks kutipan">
            Salin
          </button>
        </div>
      </article>
    `
      )
      .join('');

    grid.querySelectorAll('[data-open-ig-quote]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const q = window.ARYALAYL_QUOTES.find((item) => item.id === btn.dataset.openIgQuote);
        if (q && window.AryalaylShare) window.AryalaylShare.open(q);
      });
    });

    grid.querySelectorAll('[data-quick-copy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const q = window.ARYALAYL_QUOTES.find((item) => item.id === btn.dataset.quickCopy);
        if (!q) return;
        const txt = `${q.arabic}\n\n“${q.text}”\n— ${q.source}\n\n${q.hashtags}`;
        navigator.clipboard?.writeText(txt).then(() => showToast('Kutipan Islami berhasil disalin!'));
      });
    });
  }

  function initQuotes() {
    renderQuotes('semua');
    document.querySelectorAll('[data-quote-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-quote-filter]').forEach((b) => b.classList.toggle('active', b === btn));
        renderQuotes(btn.dataset.quoteFilter);
      });
    });

    const openCustomStudioBtn = document.getElementById('openQuoteStudioCta');
    if (openCustomStudioBtn) {
      openCustomStudioBtn.addEventListener('click', () => {
        if (window.AryalaylShare) window.AryalaylShare.open(window.ARYALAYL_QUOTES[0]);
      });
    }

    const headerShareBtn = document.getElementById('headerShareStudioBtn');
    if (headerShareBtn) {
      headerShareBtn.addEventListener('click', () => {
        if (window.AryalaylShare) window.AryalaylShare.open(window.ARYALAYL_QUOTES[heroQuoteIndex % window.ARYALAYL_QUOTES.length]);
      });
    }
  }

  /* ---------- Multi-Page Router, Navigation & Reveal ---------- */
  const PAGE_META = [
    { id: 'beranda', short: 'Beranda', label: '1. Beranda' },
    { id: 'peta-sejarah', short: 'Peta Perjalanan', label: '2. Peta' },
    { id: 'lini-masa', short: 'Lini Masa Sejarah', label: '3. Sejarah' },
    { id: 'perpustakaan-kitab', short: 'Perpustakaan Kitab', label: '4. Kitab' },
    { id: 'pemahaman-islam', short: 'Pemahaman Islam', label: '5. Ilmu' },
    { id: 'studio-kutipan', short: 'Quotes & Studio IG', label: '6. Quotes IG' }
  ];

  let currentPageId = 'beranda';

  function resolveInitialPage() {
    const params = new URLSearchParams(window.location.search);
    const qPage = (params.get('page') || '').trim();
    const hPage = (window.location.hash || '').replace(/^#/, '').trim();
    const candidate = qPage || hPage;
    if (PAGE_META.some((p) => p.id === candidate)) return candidate;
    return 'beranda';
  }

  function renderPageStepper(activeId) {
    const bar = document.getElementById('pageStepperBar');
    if (!bar) return;
    const idx = PAGE_META.findIndex((p) => p.id === activeId);
    const prev = idx > 0 ? PAGE_META[idx - 1] : null;
    const next = idx < PAGE_META.length - 1 ? PAGE_META[idx + 1] : null;

    bar.innerHTML = `
      <div class="container page-stepper-inner">
        <button type="button" class="page-stepper-btn" ${prev ? `data-step-page="${prev.id}"` : 'disabled'}>
          ← ${prev ? prev.short : 'Halaman Awal'}
        </button>

        <div class="page-stepper-pills" role="navigation" aria-label="Pindah Halaman">
          ${PAGE_META.map(
            (p) => `
            <button type="button" class="page-step-pill ${p.id === activeId ? 'active' : ''}" data-step-page="${p.id}">
              ${p.label}
            </button>
          `
          ).join('')}
        </div>

        <button type="button" class="page-stepper-btn" ${next ? `data-step-page="${next.id}"` : 'data-step-page="beranda"'}>
          ${next ? `${next.short} →` : 'Kembali ke Beranda →'}
        </button>
      </div>
    `;

    bar.querySelectorAll('[data-step-page]').forEach((btn) => {
      btn.addEventListener('click', () => {
        navigateToPage(btn.dataset.stepPage);
      });
    });
  }

  function navigateToPage(pageId, updateHash = true) {
    const valid = PAGE_META.some((p) => p.id === pageId) ? pageId : 'beranda';
    currentPageId = valid;

    document.querySelectorAll('.app-page').forEach((sec) => {
      const isMatch = sec.dataset.page === valid;
      sec.classList.toggle('active', isMatch);
      if (isMatch) {
        sec.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
      }
    });

    document.querySelectorAll('[data-page-link]').forEach((link) => {
      link.classList.toggle('active', link.dataset.pageLink === valid);
    });

    document.querySelectorAll('.mobile-bottom-item[data-section]').forEach((item) => {
      item.classList.toggle('active', item.dataset.section === valid);
    });

    const activeSection = document.querySelector(`.app-page[data-page="${valid}"]`);
    const pageTitle = activeSection?.dataset?.pageTitle;
    document.title =
      valid === 'beranda' || !pageTitle
        ? 'Aryalayl (ارياليل) — Atlas Sejarah, Khazanah Kitab Klasik & Pemahaman Islam'
        : `${pageTitle} — Aryalayl (ارياليل)`;

    if (updateHash && window.location.hash !== `#${valid}`) {
      if (history.pushState) {
        history.pushState({ page: valid }, '', `#${valid}`);
      } else {
        window.location.hash = valid;
      }
    }

    const navLinks = document.getElementById('navLinks');
    const mobileBtn = document.getElementById('mobileMenuBtn');
    navLinks?.classList.remove('open');
    mobileBtn?.setAttribute('aria-expanded', 'false');

    renderPageStepper(valid);
    window.scrollTo({ top: 0, behavior: 'instant' });

    if (valid === 'peta-sejarah') {
      requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
    }
  }

  function initNavigation() {
    const header = document.getElementById('siteHeader');
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');

    window.addEventListener(
      'scroll',
      () => {
        if (header) header.classList.toggle('scrolled', window.scrollY > 30);
      },
      { passive: true }
    );

    if (mobileBtn && navLinks) {
      mobileBtn.addEventListener('click', () => {
        const expanded = navLinks.classList.toggle('open');
        mobileBtn.setAttribute('aria-expanded', String(expanded));
      });
    }

    // Intercept all internal page navigation links
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[data-page-link]');
      if (!link) return;
      e.preventDefault();
      navigateToPage(link.dataset.pageLink);
    });

    window.addEventListener('hashchange', () => {
      const target = (window.location.hash || '').replace(/^#/, '').trim();
      if (PAGE_META.some((p) => p.id === target) && target !== currentPageId) {
        navigateToPage(target, false);
      }
    });

    window.addEventListener('popstate', () => {
      const target = resolveInitialPage();
      if (target !== currentPageId) {
        navigateToPage(target, false);
      }
    });

    // Activate initial page from URL (?page=... or #...)
    navigateToPage(resolveInitialPage(), false);
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHeroQuote();
    if (window.AryalaylMap) window.AryalaylMap.init();
    initTimeline();
    renderKitabShowcase();
    initPemahaman();
    initQuotes();
    initNavigation();
    if (window.AryalaylReader) window.AryalaylReader.init();
    if (window.AryalaylShare) window.AryalaylShare.init();
  });

  window.AryalaylApp = {
    refreshKitabIndicators: renderKitabShowcase,
    navigateToPage
  };
})();
