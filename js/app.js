/* ==========================================================================
   ARYALAYL — Main Application Controller
   ========================================================================== */

(function () {
  let toastTimer = null;
  let heroQuoteIndex = 0;
  let activeTimelineFilter = 'semua';
  let activePemahamanId = null;
  let activeMadzhabTopicId = null;
  let activeQuotesFilter = 'semua';

  function t(key) {
    return window.AryalaylI18n?.t ? window.AryalaylI18n.t(key) : key;
  }

  function getQuotesList() {
    if (window.AryalaylDailyQuotes?.getAllQuotesForToday) {
      return window.AryalaylDailyQuotes.getAllQuotesForToday();
    }
    return window.ARYALAYL_DATA_I18N?.getLocalizedQuotes?.() || window.ARYALAYL_QUOTES || [];
  }

  function getTimelineList() {
    return window.ARYALAYL_DATA_I18N?.getLocalizedTimeline?.() || window.ARYALAYL_TIMELINE || [];
  }

  function getKitabList() {
    return window.ARYALAYL_DATA_I18N?.getLocalizedKitabList?.() || window.ARYALAYL_KITAB || [];
  }

  function getPemahamanList() {
    return window.ARYALAYL_DATA_I18N?.getLocalizedPemahaman?.() || window.ARYALAYL_PEMAHAMAN || [];
  }

  function getMadzhabList() {
    return window.ARYALAYL_DATA_I18N?.getLocalizedMadzhabTopics?.() || window.ARYALAYL_MADZHAB_TOPICS || [];
  }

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
    const quotes = getQuotesList();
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
        const list = getQuotesList();
        if (!list.length) return;
        heroQuoteIndex = (heroQuoteIndex + 1) % list.length;
        renderHeroQuote();
        pushStateSnapshot({ heroQuoteIndex });
      });
    }
    if (shareBtn) {
      shareBtn.addEventListener('click', () => {
        const list = getQuotesList();
        const q = list[heroQuoteIndex % list.length];
        if (q && window.AryalaylShare) window.AryalaylShare.open(q);
      });
    }
  }

  /* ---------- Historical Timeline Section ---------- */
  function renderTimeline(filter = activeTimelineFilter) {
    activeTimelineFilter = filter || 'semua';
    const grid = document.getElementById('timelineGrid');
    const timeline = getTimelineList();
    if (!grid || !timeline.length) return;

    const items =
      activeTimelineFilter === 'semua'
        ? timeline
        : timeline.filter((item) => item.eraGroup === activeTimelineFilter);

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
          <button type="button" class="era-kitab-ref" data-open-kitab="${era.kitabId}" data-open-vol="${era.volId}">
            📖 ${era.kitabRef}
          </button>
          <button type="button" class="btn-ghost-gold" data-share-era="${era.id}">
            ${t('tl.shareQuote')}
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
        const found = getTimelineList().find((e) => e.id === btn.dataset.shareEra);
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
        pushStateSnapshot({ timelineFilter: activeTimelineFilter });
      });
    });
  }

  /* ---------- Kitab Library Showcase (All 4 Works, 25 Volumes) ---------- */
  function renderKitabShowcase() {
    const container = document.getElementById('kitabShowcase');
    const kitabs = getKitabList();
    if (!container || !kitabs.length) return;

    container.innerHTML = kitabs
      .map((kitab) => {
        const chips = kitab.volumes
          .map((v) => {
            const loaded =
              window.AryalaylReader &&
              window.AryalaylReader.isFileLoaded(v.cleanFileName || v.fileName, v.sourceFileName);
            return `
            <button type="button" class="volume-chip" data-kitab="${kitab.id}" data-vol="${v.id}" title="${v.subtitle}">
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
              <div class="volume-chips-label">${t('lib.chooseVol')} (${kitab.volumes.length} ${t('lib.filesWord')})</div>
              <div class="volume-chips">${chips}</div>
            </div>
            <div class="kitab-card-actions">
              <button type="button" class="btn btn-dark" data-read-first="${kitab.id}">
                ${t('lib.openBookBtn')}
              </button>
              <button type="button" class="btn-ghost-gold" data-share-kitab="${kitab.id}">
                ${t('lib.quoteIgBtn')}
              </button>
            </div>
          </div>
        </article>
      `;
      })
      .join('');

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
        const k = getKitabList().find((item) => item.id === btn.dataset.shareKitab);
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
    const list = getPemahamanList();
    const topic = list.find((p) => p.id === topicId) || list[0];
    if (!panel || !topic) return;
    activePemahamanId = topic.id;

    panel.innerHTML = `
      <div class="pemahaman-panel-head">
        <div>
          <div class="arabic" style="font-size:1.5rem;color:#a6782e;">${topic.arabicTitle}</div>
          <h3>${topic.title}</h3>
          <p style="margin-top:0.65rem;color:var(--ink-secondary);max-width:66ch;">${topic.intro}</p>
        </div>
        <button type="button" class="btn-ghost-gold" id="pemahamanShareQuoteBtn">
          ${t('pem.shareQuote')}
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
    const list = getMadzhabList();
    const topic = list.find((tItem) => tItem.id === topicId) || list[0];
    if (!grid || !topic) return;
    activeMadzhabTopicId = topic.id;

    if (refLabel) refLabel.textContent = topic.kitabRef;
    grid.innerHTML = topic.views
      .map(
        (v) => `
      <div class="madzhab-col">
        <div class="madzhab-imam">${v.imam}</div>
        <h4>${t('pem.madzhabPrefix')} ${v.madzhab}</h4>
        <p>${v.ruling}</p>
        <div class="madzhab-dalil"><strong>${t('pem.dalilLabel')}</strong> ${v.dalil}</div>
      </div>
    `
      )
      .join('');
  }

  function renderPemahamanAll() {
    const nav = document.getElementById('pemahamanNav');
    const pemList = getPemahamanList();
    if (nav && pemList.length) {
      const targetId = activePemahamanId || pemList[0].id;
      nav.innerHTML = pemList
        .map(
          (item) => `
        <button type="button" class="pemahaman-tab ${item.id === targetId ? 'active' : ''}" data-pemahaman="${item.id}">
          <strong>${item.title}</strong>
          <span>${item.shortDesc}</span>
        </button>
      `
        )
        .join('');

      nav.querySelectorAll('.pemahaman-tab').forEach((btn) => {
        btn.addEventListener('click', () => {
          nav.querySelectorAll('.pemahaman-tab').forEach((b) => b.classList.toggle('active', b === btn));
          renderPemahamanPanel(btn.dataset.pemahaman);
          pushStateSnapshot({ pemahamanId: activePemahamanId });
        });
      });

      renderPemahamanPanel(targetId);
    }

    const pills = document.getElementById('madzhabTopicPills');
    const madzhabList = getMadzhabList();
    if (pills && madzhabList.length) {
      const targetTopicId = activeMadzhabTopicId || madzhabList[0].id;
      pills.innerHTML = madzhabList
        .map(
          (tItem) => `
        <button type="button" class="filter-chip ${tItem.id === targetTopicId ? 'active' : ''}" data-madzhab-topic="${tItem.id}">
          ${tItem.label}
        </button>
      `
        )
        .join('');

      pills.querySelectorAll('[data-madzhab-topic]').forEach((btn) => {
        btn.addEventListener('click', () => {
          pills.querySelectorAll('[data-madzhab-topic]').forEach((b) => b.classList.toggle('active', b === btn));
          renderMadzhabComparator(btn.dataset.madzhabTopic);
          pushStateSnapshot({ madzhabTopicId: activeMadzhabTopicId });
        });
      });

      renderMadzhabComparator(targetTopicId);
    }
  }

  function initPemahaman() {
    renderPemahamanAll();
  }

  /* ---------- Quotes Gallery & Daily Relatable Youth Spotlight ---------- */
  function renderDailyQuoteSpotlight() {
    const box = document.getElementById('dailyQuoteSpotlight');
    const dailyApi = window.AryalaylDailyQuotes;
    if (!box || !dailyApi) return;

    const q = dailyApi.getDailyYouthQuote();
    const dateStr = dailyApi.getFormattedToday();
    const editionNum = dailyApi.getDailyEditionNumber();
    const totalEd = (window.ARYALAYL_DAILY_QUOTES_BANK || []).length || 31;

    box.innerHTML = `
      <div class="daily-quote-top">
        <div class="daily-quote-badges">
          <span class="daily-badge-primary">✦ ${t('qt.dailyBadge')}</span>
          <span class="daily-badge-meta">${t('qt.dailyEdition')} #${editionNum}/${totalEd} · ${dateStr}</span>
        </div>
        <span class="daily-refresh-pill">↻ ${t('qt.dailyRefreshNote')}</span>
      </div>

      <div class="daily-quote-body">
        <div class="daily-quote-arabic arabic">${q.arabic}</div>
        <p class="daily-quote-text">“${q.text}”</p>
        <div class="daily-quote-source">— ${q.source} · <em>${q.category}</em></div>
      </div>

      <div class="daily-quote-actions">
        <button type="button" class="btn btn-primary" id="dailyQuoteShareBtn">
          ${t('qt.designShare')}
        </button>
        <button type="button" class="btn-ghost-light" id="dailyQuoteCopyBtn">
          ${t('qt.copy')}
        </button>
      </div>
    `;

    document.getElementById('dailyQuoteShareBtn')?.addEventListener('click', () => {
      if (window.AryalaylShare) window.AryalaylShare.open(q);
    });
    document.getElementById('dailyQuoteCopyBtn')?.addEventListener('click', () => {
      const txt = `${q.arabic}\n\n“${q.text}”\n— ${q.source}\n\n${q.hashtags}`;
      navigator.clipboard?.writeText(txt).then(() => showToast(t('qt.copiedToast')));
    });
  }

  function renderQuotes(componentFilter = activeQuotesFilter) {
    activeQuotesFilter = componentFilter || 'semua';
    renderDailyQuoteSpotlight();

    const grid = document.getElementById('quotesGrid');
    const allQuotes = getQuotesList();
    if (!grid || !allQuotes.length) return;

    const list =
      activeQuotesFilter === 'semua'
        ? allQuotes
        : allQuotes.filter((q) => q.component === activeQuotesFilter);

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
            ${t('qt.designShare')}
          </button>
          <button type="button" class="btn-ghost-light" data-quick-copy="${q.id}">
            ${t('qt.copy')}
          </button>
        </div>
      </article>
    `
      )
      .join('');

    grid.querySelectorAll('[data-open-ig-quote]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const q = getQuotesList().find((item) => item.id === btn.dataset.openIgQuote);
        if (q && window.AryalaylShare) window.AryalaylShare.open(q);
      });
    });

    grid.querySelectorAll('[data-quick-copy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const q = getQuotesList().find((item) => item.id === btn.dataset.quickCopy);
        if (!q) return;
        const txt = `${q.arabic}\n\n“${q.text}”\n— ${q.source}\n\n${q.hashtags}`;
        navigator.clipboard?.writeText(txt).then(() => showToast(t('qt.copiedToast')));
      });
    });
  }

  function initQuotes() {
    renderQuotes('semua');
    document.querySelectorAll('[data-quote-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-quote-filter]').forEach((b) => b.classList.toggle('active', b === btn));
        renderQuotes(btn.dataset.quoteFilter);
        pushStateSnapshot({ quotesFilter: activeQuotesFilter });
      });
    });

    const openCustomStudioBtn = document.getElementById('openQuoteStudioCta');
    if (openCustomStudioBtn) {
      openCustomStudioBtn.addEventListener('click', () => {
        const list = getQuotesList();
        if (list.length && window.AryalaylShare) window.AryalaylShare.open(list[0]);
      });
    }

    const uploadPhotoCtaBtn = document.getElementById('uploadQuotePhotoCta');
    if (uploadPhotoCtaBtn) {
      uploadPhotoCtaBtn.addEventListener('click', () => {
        const daily = window.AryalaylDailyQuotes?.getDailyYouthQuote?.();
        const fallback = daily || getQuotesList()[0];
        if (fallback && window.AryalaylShare?.triggerPhotoUpload) {
          window.AryalaylShare.triggerPhotoUpload(fallback);
        }
      });
    }

    const headerShareBtn = document.getElementById('headerShareStudioBtn');
    if (headerShareBtn) {
      headerShareBtn.addEventListener('click', () => {
        const list = getQuotesList();
        if (list.length && window.AryalaylShare) {
          window.AryalaylShare.open(list[heroQuoteIndex % list.length]);
        }
      });
    }
  }

  /* ---------- Multi-Page Router, Unified History & Navigation ---------- */
  const PAGE_IDS = ['beranda', 'peta-sejarah', 'lini-masa', 'perpustakaan-kitab', 'pemahaman-islam', 'studio-kutipan'];

  function getPageMeta() {
    return PAGE_IDS.map((id) => ({
      id,
      short: t(`page.${id}.short`),
      label: t(`page.${id}.label`)
    }));
  }

  let currentPageId = 'beranda';
  let lastSnapshotSignature = '';

  function getStateSnapshot() {
    const mapState = window.AryalaylMap?.getState?.() || { journeyIndex: 0, stopIndex: 0 };
    return {
      page: currentPageId,
      heroQuoteIndex,
      timelineFilter: activeTimelineFilter,
      pemahamanId: activePemahamanId,
      madzhabTopicId: activeMadzhabTopicId,
      quotesFilter: activeQuotesFilter,
      journeyIndex: mapState.journeyIndex,
      stopIndex: mapState.stopIndex
    };
  }

  function buildStateSignature(st) {
    return JSON.stringify({
      page: st.page || 'beranda',
      heroQuoteIndex: Number(st.heroQuoteIndex) || 0,
      timelineFilter: st.timelineFilter || 'semua',
      pemahamanId: st.pemahamanId || '',
      madzhabTopicId: st.madzhabTopicId || '',
      quotesFilter: st.quotesFilter || 'semua',
      journeyIndex: Number(st.journeyIndex) || 0,
      stopIndex: Number(st.stopIndex) || 0,
      aryalaylModal: st.aryalaylModal || '',
      donateConfirmed: Boolean(st.donateConfirmed),
      aryalaylReader: Boolean(st.aryalaylReader),
      kitabId: st.kitabId || '',
      pageIndex: typeof st.pageIndex === 'number' ? st.pageIndex : -1
    });
  }

  function saveCurrentScrollToHistory() {
    if (!history.replaceState) return;
    const base = getStateSnapshot();
    const prev = history.state && typeof history.state === 'object' ? history.state : {};
    const merged = {
      ...base,
      ...prev,
      scrollY: window.scrollY
    };
    try {
      history.replaceState(merged, '', window.location.href);
    } catch {}
  }

  function pushStateSnapshot(overrides = {}, targetHash = null) {
    if (!history.pushState) return;
    saveCurrentScrollToHistory();
    const base = getStateSnapshot();
    const nextPage = overrides.page && PAGE_IDS.includes(overrides.page) ? overrides.page : base.page;
    const isPageSwitch = nextPage !== currentPageId || (targetHash && targetHash !== window.location.hash);
    const nextState = {
      ...base,
      ...overrides,
      page: nextPage,
      scrollY: isPageSwitch ? 0 : window.scrollY
    };
    const sig = buildStateSignature(nextState);
    if (sig === lastSnapshotSignature && !isPageSwitch) return;
    lastSnapshotSignature = sig;
    const url = targetHash || `#${nextPage}`;
    history.pushState(nextState, '', url);
  }

  function resolveInitialPage() {
    const params = new URLSearchParams(window.location.search);
    const qPage = (params.get('page') || '').trim();
    const hPage = (window.location.hash || '').replace(/^#/, '').trim();
    const candidate = qPage || hPage;
    if (PAGE_IDS.includes(candidate)) return candidate;
    return 'beranda';
  }

  function renderPageStepper(activeId) {
    const bar = document.getElementById('pageStepperBar');
    if (!bar) return;
    const pages = getPageMeta();
    const idx = pages.findIndex((p) => p.id === activeId);
    const prev = idx > 0 ? pages[idx - 1] : null;
    const next = idx < pages.length - 1 ? pages[idx + 1] : null;

    bar.innerHTML = `
      <div class="container page-stepper-inner">
        <button type="button" class="page-stepper-btn" ${prev ? `data-step-page="${prev.id}"` : 'disabled'}>
          ← ${prev ? prev.short : t('page.firstPage')}
        </button>

        <div class="page-stepper-pills" role="navigation" aria-label="Pindah Halaman">
          ${pages
            .map(
              (p) => `
            <button type="button" class="page-step-pill ${p.id === activeId ? 'active' : ''}" data-step-page="${p.id}">
              ${p.label}
            </button>
          `
            )
            .join('')}
        </div>

        <button type="button" class="page-stepper-btn" ${next ? `data-step-page="${next.id}"` : 'data-step-page="beranda"'}>
          ${next ? `${next.short} →` : `${t('page.backHome')} →`}
        </button>
      </div>
    `;

    bar.querySelectorAll('[data-step-page]').forEach((btn) => {
      btn.addEventListener('click', () => {
        navigateToPage(btn.dataset.stepPage);
      });
    });
  }

  function updateDocumentTitle(validPageId) {
    const pageShort = t(`page.${validPageId}.short`);
    document.title =
      validPageId === 'beranda' || !pageShort
        ? t('doc.homeTitle')
        : `${pageShort} — ارياليل`;
  }

  function navigateToPage(pageId, optsOrUpdateHash = true) {
    const opts =
      typeof optsOrUpdateHash === 'boolean'
        ? { updateHash: optsOrUpdateHash }
        : optsOrUpdateHash || {};
    const updateHash = opts.updateHash !== false;
    const valid = PAGE_IDS.includes(pageId) ? pageId : 'beranda';
    const isPageSwitch = valid !== currentPageId;

    if (updateHash && !opts.skipHistoryPush) {
      saveCurrentScrollToHistory();
    }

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

    updateDocumentTitle(valid);

    if (updateHash && !opts.skipHistoryPush) {
      if (isPageSwitch || window.location.hash !== `#${valid}`) {
        pushStateSnapshot({ page: valid }, `#${valid}`);
      }
    }

    const navLinks = document.getElementById('navLinks');
    const mobileBtn = document.getElementById('mobileMenuBtn');
    navLinks?.classList.remove('open');
    mobileBtn?.setAttribute('aria-expanded', 'false');

    renderPageStepper(valid);
    if (!opts.skipScroll) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    if (valid === 'peta-sejarah') {
      requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
    }
  }

  function applyStateFromHistory(st) {
    if (!st) return;
    const prevPage = currentPageId;
    const targetPage = PAGE_IDS.includes(st.page) ? st.page : resolveInitialPage();
    const isSamePage = targetPage === prevPage;

    if (typeof st.heroQuoteIndex === 'number' && st.heroQuoteIndex !== heroQuoteIndex) {
      heroQuoteIndex = st.heroQuoteIndex;
      renderHeroQuote();
    }

    if (st.timelineFilter && st.timelineFilter !== activeTimelineFilter) {
      activeTimelineFilter = st.timelineFilter;
      document.querySelectorAll('[data-era-filter]').forEach((c) => {
        c.classList.toggle('active', c.dataset.eraFilter === activeTimelineFilter);
      });
      renderTimeline(activeTimelineFilter);
    }

    if (st.pemahamanId && st.pemahamanId !== activePemahamanId) {
      activePemahamanId = st.pemahamanId;
      document.querySelectorAll('.pemahaman-tab').forEach((b) => {
        b.classList.toggle('active', b.dataset.pemahaman === activePemahamanId);
      });
      renderPemahamanPanel(activePemahamanId);
    }

    if (st.madzhabTopicId && st.madzhabTopicId !== activeMadzhabTopicId) {
      activeMadzhabTopicId = st.madzhabTopicId;
      document.querySelectorAll('[data-madzhab-topic]').forEach((b) => {
        b.classList.toggle('active', b.dataset.madzhabTopic === activeMadzhabTopicId);
      });
      renderMadzhabComparator(activeMadzhabTopicId);
    }

    if (st.quotesFilter && st.quotesFilter !== activeQuotesFilter) {
      activeQuotesFilter = st.quotesFilter;
      document.querySelectorAll('[data-quote-filter]').forEach((b) => {
        b.classList.toggle('active', b.dataset.quoteFilter === activeQuotesFilter);
      });
      renderQuotes(activeQuotesFilter);
    }

    if (typeof st.journeyIndex === 'number' || typeof st.stopIndex === 'number') {
      window.AryalaylMap?.applyHistoryState?.(st);
    }

    const hasSavedScroll = typeof st.scrollY === 'number';
    if (!isSamePage) {
      navigateToPage(targetPage, {
        updateHash: false,
        skipHistoryPush: true,
        skipScroll: hasSavedScroll
      });
    }

    if (hasSavedScroll) {
      requestAnimationFrame(() => {
        window.scrollTo({ top: st.scrollY, behavior: 'instant' });
      });
    }

    lastSnapshotSignature = buildStateSignature(getStateSnapshot());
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

    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[data-page-link]');
      if (!link) return;
      e.preventDefault();
      navigateToPage(link.dataset.pageLink);
    });

    window.addEventListener('hashchange', () => {
      const target = (window.location.hash || '').replace(/^#/, '').trim();
      if (PAGE_IDS.includes(target) && target !== currentPageId) {
        if (window.AryalaylDonate?.isShareSiteOpen?.()) {
          window.AryalaylDonate.closeShareSite({ fromPopstate: true });
        }
        if (window.AryalaylDonate?.isDonateOpen?.()) {
          window.AryalaylDonate.close({ fromPopstate: true });
        }
        if (window.AryalaylShare?.isOpen?.()) {
          window.AryalaylShare.close({ fromPopstate: true });
        }
        if (window.AryalaylReader?.isOpen?.()) {
          window.AryalaylReader.close({ fromPopstate: true });
        }
        navigateToPage(target, false);
      }
    });

    window.addEventListener('popstate', (e) => {
      if (window.AryalaylDonate?.handlePopState?.(e)) return;
      if (window.AryalaylShare?.handlePopState?.(e)) return;
      if (window.AryalaylReader?.handlePopState?.(e)) return;

      const st = e?.state;
      if (st && st.page) {
        applyStateFromHistory(st);
      } else {
        const target = resolveInitialPage();
        applyStateFromHistory({ page: target, scrollY: 0 });
      }
    });

    navigateToPage(resolveInitialPage(), { updateHash: false, skipHistoryPush: true });
    if (history.replaceState) {
      const existing = history.state && typeof history.state === 'object' ? history.state : {};
      const initialSnap = {
        ...getStateSnapshot(),
        ...existing,
        page: currentPageId,
        scrollY: typeof existing.scrollY === 'number' ? existing.scrollY : window.scrollY
      };
      history.replaceState(initialSnap, '', window.location.href);
      lastSnapshotSignature = buildStateSignature(initialSnap);
    }
  }

  function startDailyQuoteWatcher() {
    if (!window.AryalaylDailyQuotes?.getLocalDateKey) return;
    let lastDateKey = window.AryalaylDailyQuotes.getLocalDateKey();

    const checkDayRollover = () => {
      const nowKey = window.AryalaylDailyQuotes.getLocalDateKey();
      if (nowKey !== lastDateKey) {
        lastDateKey = nowKey;
        heroQuoteIndex = 0;
        renderHeroQuote();
        renderQuotes(activeQuotesFilter);
        showToast(t('qt.dailyUpdatedToast'));
      }
    };

    setInterval(checkDayRollover, 30000);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) checkDayRollover();
    });
  }

  function rerenderAll() {
    renderHeroQuote();
    renderTimeline(activeTimelineFilter);
    renderKitabShowcase();
    renderPemahamanAll();
    renderQuotes(activeQuotesFilter);
    renderPageStepper(currentPageId);
    updateDocumentTitle(currentPageId);
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHeroQuote();
    if (window.AryalaylMap) window.AryalaylMap.init();
    initTimeline();
    renderKitabShowcase();
    initPemahaman();
    initQuotes();
    startDailyQuoteWatcher();
    initNavigation();
    if (window.AryalaylReader) window.AryalaylReader.init();
    if (window.AryalaylShare) window.AryalaylShare.init();
  });

  window.AryalaylApp = {
    refreshKitabIndicators: renderKitabShowcase,
    rerenderAll,
    navigateToPage,
    getCurrentPageId: () => currentPageId,
    getStateSnapshot,
    saveCurrentScrollToHistory,
    pushStateSnapshot,
    applyStateFromHistory
  };
})();
