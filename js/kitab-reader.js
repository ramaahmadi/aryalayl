/* ==========================================================================
   ARYALAYL — Google Play Books–Style Digital E-Book Reader Engine
   - Tanpa tombol upload (bersih & langsung baca buku digital)
   - Bentangan 2 halaman buku (Desktop/TV) & 1 halaman geser sentuh (Mobile)
   - Pilihan 3 Bahasa: 3 Bahasa (Paralel), Arab (AR), Indonesia (ID), English (EN)
   - Tingkat Terjemahan: Per Paragraf, Per Kalimat (+ Audio TTS), Per Kata (Lafzhiyah)
   - Kontrol Google Play Books: Tema (Kertas/Sepia/Malam), Font (Aa), Spasi,
     Daftar Isi & Jilid, Pita Penanda Halaman, Scrubber Progres & Unduh .EPUB/.HTML
   ========================================================================== */

(function () {
  const CHARS_PER_PAGE = 1550;
  const BOOKMARK_KEY = 'aryalayl_gpb_bookmarks_v3';
  const PREFS_KEY = 'aryalayl_gpb_prefs_v1';

  const fetchedBooks = new Map();
  const manifestAvailableFiles = new Set();

  const state = {
    kitabId: null,
    volId: null,
    langMode: 'all', // 'all' | 'ar' | 'id' | 'en'
    granularity: 'paragraph', // 'paragraph' | 'sentence' | 'word'
    bookTheme: 'sepia', // 'paper' | 'sepia' | 'night'
    bookFont: 'serif', // 'serif' | 'classic' | 'sans'
    fontSize: 17,
    lineHeight: 1.82,
    spreadMode: 'spread', // 'spread' | 'single'
    pageIndex: 0, // 0-based index of the left/current page
    tocTab: 'chapters', // 'chapters' | 'volumes'
    searchQuery: '',
    flipDir: null,
    pages: [] // array of structured page descriptors for the open volume
  };

  function loadPrefs() {
    try {
      const p = JSON.parse(localStorage.getItem(PREFS_KEY) || '{}');
      if (p.bookTheme) state.bookTheme = p.bookTheme;
      if (p.bookFont) state.bookFont = p.bookFont;
      if (p.fontSize) state.fontSize = p.fontSize;
      if (p.lineHeight) state.lineHeight = p.lineHeight;
      if (p.spreadMode) state.spreadMode = p.spreadMode;
    } catch {}
  }

  function savePrefs() {
    try {
      localStorage.setItem(
        PREFS_KEY,
        JSON.stringify({
          bookTheme: state.bookTheme,
          bookFont: state.bookFont,
          fontSize: state.fontSize,
          lineHeight: state.lineHeight,
          spreadMode: state.spreadMode
        })
      );
    } catch {}
  }

  function getBookmarks() {
    try {
      return JSON.parse(localStorage.getItem(BOOKMARK_KEY) || '{}');
    } catch {
      return {};
    }
  }

  function toggleBookmark(volId, pageIndex) {
    const bm = getBookmarks();
    if (bm[volId] === pageIndex) {
      delete bm[volId];
      localStorage.setItem(BOOKMARK_KEY, JSON.stringify(bm));
      return false;
    }
    bm[volId] = pageIndex;
    localStorage.setItem(BOOKMARK_KEY, JSON.stringify(bm));
    return true;
  }

  async function loadKitabManifest() {
    try {
      const resp = await fetch('kitab-pdf/manifest.json', { cache: 'no-store' });
      if (!resp.ok) return;
      const data = await resp.json();
      if (data && Array.isArray(data.files)) {
        data.files.forEach((f) => {
          if (f && f.fileName) manifestAvailableFiles.add(f.fileName);
          if (f && f.sourceFileName) manifestAvailableFiles.add(f.sourceFileName);
        });
      }
      if (window.AryalaylApp && window.AryalaylApp.refreshKitabIndicators) {
        window.AryalaylApp.refreshKitabIndicators();
      }
    } catch {}
  }

  function findKitab(kitabId) {
    return (window.ARYALAYL_KITAB || []).find((k) => k.id === kitabId);
  }

  function findVolume(kitab, volId) {
    if (!kitab) return null;
    return kitab.volumes.find((v) => v.id === volId) || kitab.volumes[0];
  }

  function isFileLoaded(fileName, sourceFileName = null) {
    return (
      fetchedBooks.has(fileName) ||
      manifestAvailableFiles.has(fileName) ||
      (sourceFileName && (fetchedBooks.has(sourceFileName) || manifestAvailableFiles.has(sourceFileName)))
    );
  }

  function escapeHtml(str) {
    return (str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function highlightText(text, query) {
    const safe = escapeHtml(text);
    if (!query || query.trim().length < 2) return safe;
    const escaped = query.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return safe.replace(
      new RegExp(`(${escaped})`, 'gi'),
      '<mark style="background:#e5c98f;color:#0b181d;padding:0 2px;border-radius:3px;">$1</mark>'
    );
  }

  function parseHtmlToRawPages(rawHtml) {
    let text = '';
    try {
      const doc = new DOMParser().parseFromString(rawHtml, 'text/html');
      doc.querySelectorAll('script, style, noscript, iframe, nav, header').forEach((n) => n.remove());
      const pre = doc.querySelector('pre');
      text = pre && pre.textContent.trim().length > 200 ? pre.textContent : doc.body?.innerText || '';
    } catch {
      text = rawHtml.replace(/<[^>]+>/g, '\n');
    }
    const cleaned = text.replace(/\r\n/g, '\n').replace(/\n{3,}/g, '\n\n').replace(/[ \t]{2,}/g, ' ').trim();
    if (!cleaned) return [];
    const paras = cleaned.split(/\n\n+/);
    const out = [];
    let buf = '';
    for (const p of paras) {
      const t = p.trim();
      if (!t) continue;
      if (buf.length + t.length + 2 > CHARS_PER_PAGE && buf.length > 350) {
        out.push(buf.trim());
        buf = t;
      } else {
        buf = buf ? `${buf}\n\n${t}` : t;
      }
    }
    if (buf.trim()) out.push(buf.trim());
    return out;
  }

  async function tryLoadFullTextFromRepo(vol) {
    const cleanName = vol.cleanFileName || vol.fileName;
    if (fetchedBooks.has(cleanName)) return fetchedBooks.get(cleanName);

    const candidates = [cleanName, vol.sourceFileName].filter(Boolean);
    for (const name of candidates) {
      try {
        const resp = await fetch(`kitab-pdf/${encodeURIComponent(name)}`, { cache: 'no-store' });
        if (!resp.ok) continue;
        const txt = await resp.text();
        if (!txt || txt.length < 150 || txt.includes('id="aryalayl-app-root"')) continue;
        const rawPages = parseHtmlToRawPages(txt);
        if (rawPages.length) {
          fetchedBooks.set(cleanName, rawPages);
          return rawPages;
        }
      } catch {}
    }
    return null;
  }

  /**
   * Build structured Google Play Books pages for a volume:
   * Page 0: Cover & Bibliographic Title Page
   * Pages 1..N: Trilingual E-Book Chapters (Petikan, Ikhtisar, Peta Bab + Telaah tiap bab)
   * Followed by full-text pages if present in kitab-pdf/
   */
  function buildBookPages(kitab, vol, fullRawPages) {
    const ebookData = window.AryalaylEbook.buildDefaultEbookForVolume(kitab, vol);
    const pages = [];

    // Page 1: Authentic Book Cover / Title Page
    pages.push({
      type: 'cover',
      chapterTitle: 'Halaman Sampul',
      kitab,
      vol
    });

    // Core trilingual chapters from ebookData
    ebookData.paragraphs.forEach((para, idx) => {
      pages.push({
        type: 'trilingual',
        chapterTitle: para.title || `Bagian ${idx + 1}`,
        para,
        paraIndex: idx
      });
    });

    // Dedicated reading pages for each chapter theme in the volume
    vol.chapters.forEach((ch, idx) => {
      const chAr = `الفصل ${idx + 1} من ${kitab.arabicTitle} (${vol.label}): ${ch}. يعرض هذا المبحث خلاصة الروايات والمسائل الموثقة ببيان واضح وأسلوب علمي رصين.`;
      const chId = `Bab ${idx + 1} — ${ch}. Pada bagian ini, ${kitab.author} menguraikan rangkaian peristiwa, dalil, serta hikmah utama dari pembahasan "${ch}" dalam cakupan ${vol.period} sebagai bagian tak terpisahkan dari ${kitab.title} (${vol.label}).`;
      const chEn = `Chapter ${idx + 1} — ${ch}. In this section of ${kitab.title} (${vol.label}), ${kitab.author} examines the key historical accounts, scholarly principles, and enduring lessons of "${ch}" within the era of ${vol.period}.`;

      pages.push({
        type: 'trilingual',
        chapterTitle: `Bab ${idx + 1}: ${ch}`,
        para: {
          title: `Bab ${idx + 1}: ${ch}`,
          ar: chAr,
          id: chId,
          en: chEn,
          sentences: [
            {
              ar: `الفصل ${idx + 1} من ${kitab.arabicTitle} (${vol.label}): ${ch}.`,
              id: `Bab ${idx + 1} dari ${kitab.title} (${vol.label}): ${ch}.`,
              en: `Chapter ${idx + 1} of ${kitab.title} (${vol.label}): ${ch}.`
            },
            {
              ar: `يعرض هذا المبحث خلاصة الروايات والمسائل الموثقة ببيان واضح وأسلوب علمي رصين.`,
              id: `Pembahasan ini menyajikan rangkaian riwayat dan kaidah ilmiah terverifikasi dalam rentang ${vol.period}.`,
              en: `This section presents verified accounts and scholarly insights spanning ${vol.period}.`
            }
          ],
          words: window.AryalaylEbook.analyzeWords(chAr, chId, chEn)
        }
      });
    });

    // Append full kitab pages if synced in kitab-pdf/
    if (fullRawPages && fullRawPages.length) {
      fullRawPages.forEach((rawText, idx) => {
        pages.push({
          type: 'fulltext',
          chapterTitle: `Naskah Lengkap · Hal. ${idx + 1}`,
          rawText,
          rawIndex: idx,
          isRtl: Boolean(kitab.defaultRtl)
        });
      });
    }

    return pages;
  }

  function isTwoPageSpreadActive() {
    return state.spreadMode === 'spread' && window.innerWidth >= 960;
  }

  function renderPageInner(pageObj, pageNumber, kitab, vol) {
    if (!pageObj) {
      return `
        <div class="gpb-page-running-head"><span>${escapeHtml(kitab.title)}</span><span>${escapeHtml(vol.label)}</span></div>
        <div class="gpb-page-content" style="display:grid;place-items:center;opacity:0.45;text-align:center;">
          <div>
            <div class="arabic" style="font-size:1.8rem;color:var(--gpb-accent);">ارياليل</div>
            <p style="font-size:0.86rem;margin-top:0.5rem;">Akhir Jilid · ${escapeHtml(kitab.title)} (${escapeHtml(vol.label)})</p>
          </div>
        </div>
        <div class="gpb-page-footer"><span>Aryalayl Digital Books</span><span>${pageNumber}</span></div>
      `;
    }

    if (pageObj.type === 'cover') {
      return `
        <div class="gpb-page-running-head"><span>E-Book Digital 3 Bahasa</span><span>Aryalayl · @aryalayl</span></div>
        <div class="gpb-page-content">
          <div class="gpb-cover-page">
            <div class="gpb-cover-ornament">❖</div>
            <div class="gpb-cover-arabic arabic">${escapeHtml(kitab.arabicTitle)}</div>
            <h2 class="gpb-cover-title">${escapeHtml(kitab.title)}</h2>
            <span class="gpb-cover-vol">${escapeHtml(vol.label)} · ${escapeHtml(vol.period)}</span>
            <p class="gpb-cover-subtitle">${escapeHtml(vol.subtitle)}</p>
            <div class="gpb-cover-author">
              <strong>${escapeHtml(kitab.author)}</strong><br/>
              <span>Edisi E-Book Digital: العربية · Indonesia · English</span>
            </div>
          </div>
        </div>
        <div class="gpb-page-footer"><span>${escapeHtml(vol.cleanFileName || vol.fileName)}</span><span>${pageNumber}</span></div>
      `;
    }

    if (pageObj.type === 'fulltext') {
      const dirClass = pageObj.isRtl ? 'gpb-prose-ar' : 'gpb-prose-latin';
      return `
        <div class="gpb-page-running-head">
          <span>${escapeHtml(kitab.title)} · ${escapeHtml(vol.label)}</span>
          <span>Naskah Lengkap</span>
        </div>
        <div class="gpb-page-content">
          <h4 class="book-subhead">${escapeHtml(pageObj.chapterTitle)}</h4>
          <div class="${dirClass}" style="font-size:${state.fontSize}px;white-space:pre-wrap;">
            ${highlightText(pageObj.rawText, state.searchQuery)}
          </div>
        </div>
        <div class="gpb-page-footer">
          <span>${escapeHtml(vol.cleanFileName || vol.fileName)}</span>
          <span>Hal. ${pageNumber}</span>
        </div>
      `;
    }

    // Trilingual Page Content (respects langMode + granularity)
    const p = pageObj.para;
    const showAr = state.langMode === 'all' || state.langMode === 'ar';
    const showId = state.langMode === 'all' || state.langMode === 'id';
    const showEn = state.langMode === 'all' || state.langMode === 'en';
    const isSingleLang = state.langMode !== 'all';

    let bodyHtml = '';

    if (state.granularity === 'paragraph') {
      if (isSingleLang) {
        // Pure distraction-free Google Play Books reading typography!
        if (state.langMode === 'ar') {
          bodyHtml = `<div class="gpb-prose-ar" style="font-size:${state.fontSize + 6}px;">${highlightText(p.ar, state.searchQuery)}</div>`;
        } else if (state.langMode === 'id') {
          bodyHtml = `<p class="gpb-prose-latin" style="font-size:${state.fontSize}px;">${highlightText(p.id, state.searchQuery)}</p>`;
        } else {
          bodyHtml = `<p class="gpb-prose-latin" style="font-size:${state.fontSize}px;">${highlightText(p.en, state.searchQuery)}</p>`;
        }
      } else {
        bodyHtml = `
          <div class="trilingual-stack">
            ${showAr ? `<div class="tr-lang-block tr-ar"><div class="tr-lang-label">العربية · Arab</div><p class="gpb-prose-ar" style="font-size:${state.fontSize + 5}px;margin:0;">${highlightText(p.ar, state.searchQuery)}</p></div>` : ''}
            ${showId ? `<div class="tr-lang-block tr-id"><div class="tr-lang-label">Bahasa Indonesia</div><p class="gpb-prose-latin" style="font-size:${state.fontSize}px;margin:0;">${highlightText(p.id, state.searchQuery)}</p></div>` : ''}
            ${showEn ? `<div class="tr-lang-block tr-en"><div class="tr-lang-label">English</div><p style="font-size:${Math.max(14, state.fontSize - 1)}px;margin:0;">${highlightText(p.en, state.searchQuery)}</p></div>` : ''}
          </div>
        `;
      }
    } else if (state.granularity === 'sentence') {
      bodyHtml = `
        <div class="sentence-list">
          ${(p.sentences || [])
            .map(
              (s, i) => `
            <div class="sentence-item">
              <div class="sentence-head">
                <span class="sentence-num">Kalimat ${i + 1}</span>
                <div class="ebook-audio-actions">
                  ${showAr ? `<button type="button" class="ebook-mini-btn" data-speak-text="${escapeHtml(s.ar)}" data-speak-lang="ar-SA">🔊 AR</button>` : ''}
                  ${showId ? `<button type="button" class="ebook-mini-btn" data-speak-text="${escapeHtml(s.id)}" data-speak-lang="id-ID">🔊 ID</button>` : ''}
                  ${showEn ? `<button type="button" class="ebook-mini-btn" data-speak-text="${escapeHtml(s.en)}" data-speak-lang="en-US">🔊 EN</button>` : ''}
                </div>
              </div>
              ${showAr ? `<p class="arabic sentence-ar" style="font-size:${state.fontSize + 4}px;">${highlightText(s.ar, state.searchQuery)}</p>` : ''}
              ${showId ? `<p class="sentence-id" style="font-size:${state.fontSize}px;"><strong>ID:</strong> ${highlightText(s.id, state.searchQuery)}</p>` : ''}
              ${showEn ? `<p class="sentence-en" style="font-size:${Math.max(14, state.fontSize - 1)}px;"><strong>EN:</strong> ${highlightText(s.en, state.searchQuery)}</p>` : ''}
            </div>
          `
            )
            .join('')}
        </div>
      `;
    } else {
      // Per Kata (Lafzhiyah)
      bodyHtml = `
        <p style="font-family:var(--font-sans);font-size:0.75rem;color:var(--gpb-ink-muted);margin-bottom:0.65rem;">
          Ketuk setiap kata Arab untuk mendengarkan pelafalan:
        </p>
        <div class="word-by-word-grid" dir="rtl">
          ${(p.words || [])
            .map(
              (w, idx) => `
            <button type="button" class="wbw-tile ${w.verified ? 'verified' : ''}" data-speak-text="${escapeHtml(w.ar)}" data-speak-lang="ar-SA">
              <span class="wbw-index">${idx + 1}</span>
              ${showAr ? `<span class="wbw-ar arabic">${escapeHtml(w.ar)}</span>` : ''}
              <span class="wbw-tr" dir="ltr">${escapeHtml(w.translit)}</span>
              ${showId ? `<span class="wbw-id" dir="ltr">${escapeHtml(w.id)}</span>` : ''}
              ${showEn ? `<span class="wbw-en" dir="ltr">${escapeHtml(w.en)}</span>` : ''}
            </button>
          `
            )
            .join('')}
        </div>
      `;
    }

    return `
      <div class="gpb-page-running-head">
        <span>${escapeHtml(kitab.title)} · ${escapeHtml(vol.label)}</span>
        <div class="ebook-audio-actions">
          ${showAr ? `<button type="button" class="ebook-mini-btn" data-speak-text="${escapeHtml(p.ar)}" data-speak-lang="ar-SA" title="Bacakan Arab">🔊 AR</button>` : ''}
          ${showId ? `<button type="button" class="ebook-mini-btn" data-speak-text="${escapeHtml(p.id)}" data-speak-lang="id-ID" title="Bacakan Indonesia">🔊 ID</button>` : ''}
          ${showEn ? `<button type="button" class="ebook-mini-btn" data-speak-text="${escapeHtml(p.en)}" data-speak-lang="en-US" title="Read English">🔊 EN</button>` : ''}
        </div>
      </div>
      <div class="gpb-page-content">
        <h4 class="book-subhead">${escapeHtml(vol.label)} · ${state.granularity === 'word' ? 'Per Kata (Lafzhiyah)' : state.granularity === 'sentence' ? 'Per Kalimat' : 'Per Paragraf'}</h4>
        <h2 class="book-chapter-title">${escapeHtml(pageObj.chapterTitle)}</h2>
        ${bodyHtml}
      </div>
      <div class="gpb-page-footer">
        <span>${escapeHtml(pageObj.chapterTitle)}</span>
        <span>${pageNumber}</span>
      </div>
    `;
  }

  function renderBookSpread() {
    const kitab = findKitab(state.kitabId);
    const vol = findVolume(kitab, state.volId);
    if (!kitab || !vol) return;

    const modal = document.getElementById('kitabReaderModal');
    const spread = document.getElementById('gpbBookSpread');
    const titleEl = document.getElementById('readerModalTitle');
    const subEl = document.getElementById('readerModalSubtitle');
    const prevBtn = document.getElementById('gpbPrevBtn');
    const nextBtn = document.getElementById('gpbNextBtn');
    const scrubber = document.getElementById('gpbScrubber');
    const scrubberInfo = document.getElementById('gpbScrubberInfo');
    const ribbon = document.getElementById('gpbBookmarkRibbon');
    const bmToggleBtn = document.getElementById('gpbBookmarkBtn');

    if (!modal || !spread) return;

    modal.setAttribute('data-book-theme', state.bookTheme);
    modal.setAttribute('data-book-font', state.bookFont);
    modal.style.setProperty('--gpb-line-height', String(state.lineHeight));

    if (titleEl) titleEl.textContent = `${kitab.title} — ${vol.label}`;
    if (subEl) subEl.textContent = `${kitab.arabicTitle} · ${vol.subtitle}`;

    const twoPage = isTwoPageSpreadActive();
    const step = twoPage ? 2 : 1;
    const total = state.pages.length;

    // Normalize pageIndex to even number in 2-page spread
    if (twoPage && state.pageIndex % 2 !== 0) {
      state.pageIndex = Math.max(0, state.pageIndex - 1);
    }
    state.pageIndex = Math.max(0, Math.min(state.pageIndex, Math.max(0, total - 1)));

    spread.className = `gpb-book-spread ${twoPage ? 'mode-spread' : 'mode-single'}`;
    if (state.flipDir === 'next') spread.classList.add('flip-next');
    if (state.flipDir === 'prev') spread.classList.add('flip-prev');
    state.flipDir = null;

    const leftPage = state.pages[state.pageIndex];
    const rightPage = twoPage ? state.pages[state.pageIndex + 1] : null;

    spread.innerHTML = twoPage
      ? `
        <article class="gpb-page gpb-page-left">${renderPageInner(leftPage, state.pageIndex + 1, kitab, vol)}</article>
        <article class="gpb-page gpb-page-right">${renderPageInner(rightPage, state.pageIndex + 2, kitab, vol)}</article>
      `
      : `
        <article class="gpb-page">${renderPageInner(leftPage, state.pageIndex + 1, kitab, vol)}</article>
      `;

    // Wire audio pronunciation buttons inside rendered pages
    spread.querySelectorAll('[data-speak-text]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.AryalaylEbook.speakText(btn.dataset.speakText, btn.dataset.speakLang || 'ar-SA');
      });
    });

    // Update arrows & scrubber
    if (prevBtn) prevBtn.disabled = state.pageIndex <= 0;
    if (nextBtn) nextBtn.disabled = state.pageIndex + step >= total;

    if (scrubber) {
      scrubber.min = '0';
      scrubber.max = String(Math.max(0, total - 1));
      scrubber.value = String(state.pageIndex);
    }

    const shownEnd = Math.min(total, state.pageIndex + step);
    const pct = total ? Math.round((shownEnd / total) * 100) : 100;
    if (scrubberInfo) {
      scrubberInfo.textContent = twoPage
        ? `Hal. ${state.pageIndex + 1}–${shownEnd} dari ${total} · ${pct}%`
        : `Hal. ${state.pageIndex + 1} dari ${total} · ${pct}%`;
    }

    // Bookmark ribbon state
    const bm = getBookmarks();
    const isBookmarked = bm[vol.id] === state.pageIndex;
    if (ribbon) ribbon.classList.toggle('active', isBookmarked);
    if (bmToggleBtn) bmToggleBtn.classList.toggle('active', isBookmarked);

    syncControlsUI();
    renderTocList(kitab, vol);
  }

  function syncControlsUI() {
    document.querySelectorAll('[data-gpb-lang]').forEach((b) => {
      b.classList.toggle('active', b.dataset.gpbLang === state.langMode);
    });
    document.querySelectorAll('[data-gpb-gran]').forEach((b) => {
      b.classList.toggle('active', b.dataset.gpbGran === state.granularity);
    });
    document.querySelectorAll('[data-gpb-theme]').forEach((b) => {
      b.classList.toggle('active', b.dataset.gpbTheme === state.bookTheme);
    });
    document.querySelectorAll('[data-gpb-font]').forEach((b) => {
      b.classList.toggle('active', b.dataset.gpbFont === state.bookFont);
    });
    document.querySelectorAll('[data-gpb-spread]').forEach((b) => {
      b.classList.toggle('active', b.dataset.gpbSpread === state.spreadMode);
    });
    const fontReadout = document.getElementById('gpbFontReadout');
    if (fontReadout) fontReadout.textContent = `${state.fontSize}px`;
  }

  function renderTocList(kitab, activeVol) {
    const list = document.getElementById('gpbTocList');
    if (!list) return;

    document.querySelectorAll('[data-toc-tab]').forEach((t) => {
      t.classList.toggle('active', t.dataset.tocTab === state.tocTab);
    });

    if (state.tocTab === 'chapters') {
      list.innerHTML = state.pages
        .map(
          (pg, idx) => `
        <button type="button" class="gpb-toc-item ${idx === state.pageIndex ? 'active' : ''}" data-jump-page="${idx}">
          <span>${escapeHtml(pg.chapterTitle)}</span>
          <small>Halaman ${idx + 1}</small>
        </button>
      `
        )
        .join('');
      list.querySelectorAll('[data-jump-page]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.pageIndex = Number(btn.dataset.jumpPage);
          closePopoversAndDrawers();
          renderBookSpread();
        });
      });
    } else {
      list.innerHTML = kitab.volumes
        .map(
          (v) => `
        <button type="button" class="gpb-toc-item ${v.id === activeVol.id ? 'active' : ''}" data-switch-vol="${v.id}">
          <span>${escapeHtml(v.label)}</span>
          <small>${escapeHtml(v.subtitle)}</small>
        </button>
      `
        )
        .join('');
      list.querySelectorAll('[data-switch-vol]').forEach((btn) => {
        btn.addEventListener('click', () => {
          closePopoversAndDrawers();
          open(state.kitabId, btn.dataset.switchVol);
        });
      });
    }
  }

  function closePopoversAndDrawers() {
    document.getElementById('gpbTocDrawer')?.classList.remove('open');
    document.getElementById('gpbAaPopover')?.classList.remove('open');
    document.getElementById('gpbSearchPopover')?.classList.remove('open');
  }

  function turnPage(delta) {
    const step = isTwoPageSpreadActive() ? 2 : 1;
    const nextIdx = state.pageIndex + delta * step;
    if (nextIdx < 0 || nextIdx >= state.pages.length) return;
    state.flipDir = delta > 0 ? 'next' : 'prev';
    state.pageIndex = nextIdx;
    renderBookSpread();
  }

  async function open(kitabId, volId = null) {
    const kitab = findKitab(kitabId);
    if (!kitab) return;
    const vol = volId ? findVolume(kitab, volId) : kitab.volumes[0];

    state.kitabId = kitab.id;
    state.volId = vol.id;
    state.searchQuery = '';

    const fullRawPages = await tryLoadFullTextFromRepo(vol);
    state.pages = buildBookPages(kitab, vol, fullRawPages);

    const bm = getBookmarks();
    state.pageIndex = typeof bm[vol.id] === 'number' ? Math.min(bm[vol.id], state.pages.length - 1) : 0;

    const modal = document.getElementById('kitabReaderModal');
    if (modal) {
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    closePopoversAndDrawers();
    renderBookSpread();
  }

  function close() {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    closePopoversAndDrawers();
    const modal = document.getElementById('kitabReaderModal');
    if (modal) {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  function init() {
    loadPrefs();
    loadKitabManifest();

    document.getElementById('readerCloseBtn')?.addEventListener('click', close);
    document.getElementById('gpbPrevBtn')?.addEventListener('click', () => turnPage(-1));
    document.getElementById('gpbNextBtn')?.addEventListener('click', () => turnPage(1));

    // Topbar language & granularity switches
    document.querySelectorAll('[data-gpb-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.langMode = btn.dataset.gpbLang;
        renderBookSpread();
      });
    });

    document.querySelectorAll('[data-gpb-gran]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.granularity = btn.dataset.gpbGran;
        renderBookSpread();
      });
    });

    // TOC drawer toggle & tabs
    document.getElementById('gpbTocBtn')?.addEventListener('click', () => {
      const drawer = document.getElementById('gpbTocDrawer');
      const willOpen = !drawer.classList.contains('open');
      closePopoversAndDrawers();
      if (willOpen) drawer.classList.add('open');
    });

    document.querySelectorAll('[data-toc-tab]').forEach((tab) => {
      tab.addEventListener('click', () => {
        state.tocTab = tab.dataset.tocTab;
        const kitab = findKitab(state.kitabId);
        const vol = findVolume(kitab, state.volId);
        if (kitab && vol) renderTocList(kitab, vol);
      });
    });

    // Aa Display Popover
    document.getElementById('gpbAaBtn')?.addEventListener('click', () => {
      const pop = document.getElementById('gpbAaPopover');
      const willOpen = !pop.classList.contains('open');
      closePopoversAndDrawers();
      if (willOpen) pop.classList.add('open');
    });

    document.querySelectorAll('[data-gpb-theme]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.bookTheme = btn.dataset.gpbTheme;
        savePrefs();
        renderBookSpread();
      });
    });

    document.querySelectorAll('[data-gpb-font]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.bookFont = btn.dataset.gpbFont;
        savePrefs();
        renderBookSpread();
      });
    });

    document.querySelectorAll('[data-gpb-spread]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.spreadMode = btn.dataset.gpbSpread;
        savePrefs();
        renderBookSpread();
      });
    });

    document.getElementById('readerFontDown')?.addEventListener('click', () => {
      state.fontSize = Math.max(14, state.fontSize - 1);
      savePrefs();
      renderBookSpread();
    });

    document.getElementById('readerFontUp')?.addEventListener('click', () => {
      state.fontSize = Math.min(26, state.fontSize + 1);
      savePrefs();
      renderBookSpread();
    });

    // Search popover
    document.getElementById('gpbSearchBtn')?.addEventListener('click', () => {
      const pop = document.getElementById('gpbSearchPopover');
      const willOpen = !pop.classList.contains('open');
      closePopoversAndDrawers();
      if (willOpen) {
        pop.classList.add('open');
        document.getElementById('readerSearchInput')?.focus();
      }
    });

    document.getElementById('readerSearchInput')?.addEventListener('input', (e) => {
      state.searchQuery = e.target.value.trim();
      if (state.searchQuery.length >= 2) {
        const q = state.searchQuery.toLowerCase();
        const foundIdx = state.pages.findIndex((pg) => {
          const blob =
            pg.type === 'trilingual'
              ? `${pg.para.ar} ${pg.para.id} ${pg.para.en}`
              : pg.type === 'fulltext'
              ? pg.rawText
              : pg.chapterTitle;
          return (blob || '').toLowerCase().includes(q);
        });
        if (foundIdx >= 0) state.pageIndex = foundIdx;
      }
      renderBookSpread();
    });

    // Bookmark toggle
    document.getElementById('gpbBookmarkBtn')?.addEventListener('click', () => {
      if (!state.volId) return;
      const added = toggleBookmark(state.volId, state.pageIndex);
      renderBookSpread();
      if (window.AryalaylToast) {
        window.AryalaylToast(
          added ? `Halaman ${state.pageIndex + 1} ditandai dengan pita penanda.` : 'Penanda halaman dilepas.'
        );
      }
    });

    // Scrubber range slider
    document.getElementById('gpbScrubber')?.addEventListener('input', (e) => {
      state.pageIndex = Number(e.target.value);
      renderBookSpread();
    });

    // Export EPUB & HTML & Share IG Quote
    document.getElementById('gpbExportEpubBtn')?.addEventListener('click', () => {
      const kitab = findKitab(state.kitabId);
      const vol = findVolume(kitab, state.volId);
      if (!kitab || !vol) return;
      const ebookData = window.AryalaylEbook.buildDefaultEbookForVolume(kitab, vol);
      const raw = fetchedBooks.get(vol.cleanFileName || vol.fileName) || null;
      window.AryalaylEbook.exportEpub(kitab, vol, ebookData, raw);
    });

    document.getElementById('gpbShareQuoteBtn')?.addEventListener('click', () => {
      const kitab = findKitab(state.kitabId);
      const vol = findVolume(kitab, state.volId);
      if (!kitab || !vol || !window.AryalaylShare) return;
      const cur = state.pages[state.pageIndex];
      const q =
        cur && cur.type === 'trilingual'
          ? {
              category: `${kitab.title} · ${vol.label}`,
              arabic: cur.para.ar,
              text: cur.para.id,
              source: `${kitab.title} (${vol.label}) — ${kitab.author}`,
              hashtags: kitab.quote.hashtags
            }
          : kitab.quote;
      window.AryalaylShare.open(q);
    });

    // Touch swipe page turning for mobile/tablet
    let touchStartX = 0;
    let touchStartY = 0;
    const stage = document.getElementById('gpbStage');
    if (stage) {
      stage.addEventListener(
        'touchstart',
        (e) => {
          touchStartX = e.changedTouches[0].clientX;
          touchStartY = e.changedTouches[0].clientY;
        },
        { passive: true }
      );
      stage.addEventListener(
        'touchend',
        (e) => {
          const dx = e.changedTouches[0].clientX - touchStartX;
          const dy = e.changedTouches[0].clientY - touchStartY;
          if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
            if (dx < 0) turnPage(1);
            else turnPage(-1);
          }
        },
        { passive: true }
      );
    }

    // Keyboard page turning & Escape close
    document.addEventListener('keydown', (e) => {
      const modal = document.getElementById('kitabReaderModal');
      if (!modal || !modal.classList.contains('open')) return;
      const tag = document.activeElement?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea') return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') {
        e.preventDefault();
        turnPage(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        turnPage(-1);
      }
    });

    // Re-evaluate 2-page vs 1-page spread on resize
    window.addEventListener('resize', () => {
      const modal = document.getElementById('kitabReaderModal');
      if (modal && modal.classList.contains('open')) renderBookSpread();
    });
  }

  window.AryalaylReader = {
    init,
    open,
    close,
    isFileLoaded
  };
})();
