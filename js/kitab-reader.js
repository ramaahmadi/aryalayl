/* ==========================================================================
   ARYALAYL — Google Play Books–Style Digital E-Book Reader Engine
   - Default menampilkan SATU bahasa bersih (Bahasa Indonesia) dengan Dropdown
     Pilihan Bahasa: Bahasa Indonesia | العربية (Arab) | English | 3 Bahasa Paralel
   - Nol pencampuran bahasa (judul, tajuk berjalan, isi paragraf murni per bahasa)
   - Bab mendalam dan panjang untuk seluruh 25 jilid
   - Bentangan 2 halaman buku (Desktop/TV) & 1 halaman geser (Mobile)
   - Kontrol Google Play Books: Tema (Kertas/Sepia/Malam), Font (Aa), Daftar Isi,
     Pita Penanda Halaman, Scrubber Progres, Audio TTS & Unduh .EPUB
   ========================================================================== */

(function () {
  const CHARS_PER_PAGE = 1550;
  const BOOKMARK_KEY = 'aryalayl_gpb_bookmarks_v4';
  const PREFS_KEY = 'aryalayl_gpb_prefs_v2';

  const fetchedBooks = new Map();
  const manifestAvailableFiles = new Set();

  const state = {
    kitabId: null,
    volId: null,
    langMode: 'id', // Default: 'id' (single clean language! Options: 'id' | 'ar' | 'en' | 'all')
    granularity: 'paragraph', // 'paragraph' | 'sentence' | 'word'
    bookTheme: 'sepia', // 'paper' | 'sepia' | 'night'
    bookFont: 'serif', // 'serif' | 'classic' | 'sans'
    fontSize: 17,
    lineHeight: 1.85,
    spreadMode: 'spread', // 'spread' | 'single'
    pageIndex: 0,
    tocTab: 'chapters',
    searchQuery: '',
    flipDir: null,
    bookMeta: null,
    pages: []
  };

  function loadPrefs() {
    try {
      const p = JSON.parse(localStorage.getItem(PREFS_KEY) || '{}');
      if (p.bookTheme) state.bookTheme = p.bookTheme;
      if (p.bookFont) state.bookFont = p.bookFont;
      if (p.fontSize) state.fontSize = p.fontSize;
      if (p.spreadMode) state.spreadMode = p.spreadMode;
      if (p.langMode) state.langMode = p.langMode;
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
          spreadMode: state.spreadMode,
          langMode: state.langMode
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

  function pickLoc(obj, fallback = '') {
    if (!obj) return fallback;
    if (typeof obj === 'string') return obj;
    const lang = state.langMode === 'all' ? 'id' : state.langMode;
    return obj[lang] || obj.id || obj.en || obj.ar || fallback;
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

  function buildBookPages(kitab, vol, fullRawPages) {
    const ebookData = window.AryalaylEbook.buildDefaultEbookForVolume(kitab, vol);
    state.bookMeta = ebookData.meta;
    const pages = [];

    // Page 1: Localized Book Cover Page
    pages.push({
      type: 'cover',
      chapterTitle: { id: 'Halaman Sampul', ar: 'صفحة الغلاف', en: 'Title Page' },
      kitab,
      vol,
      meta: ebookData.meta
    });

    // Deep multi-paragraph chapter pages (pure ID, AR, EN)
    ebookData.paragraphs.forEach((para, idx) => {
      pages.push({
        type: 'trilingual',
        chapterTitle: para.title,
        para,
        paraIndex: idx
      });
    });

    // Full text pages if synced in kitab-pdf/
    if (fullRawPages && fullRawPages.length) {
      fullRawPages.forEach((rawText, idx) => {
        pages.push({
          type: 'fulltext',
          chapterTitle: {
            id: `Naskah Lengkap · Hal. ${idx + 1}`,
            ar: `النص الكامل · صفحة ${idx + 1}`,
            en: `Full Manuscript · Page ${idx + 1}`
          },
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

  function getLocalizedBookTitle(kitab) {
    if (state.langMode === 'ar') return kitab.arabicTitle;
    return kitab.title;
  }

  function getLocalizedVolLabel(vol) {
    return pickLoc(state.bookMeta?.volLabel, vol.label);
  }

  function getLocalizedPeriod(vol) {
    return pickLoc(state.bookMeta?.period, vol.period);
  }

  function getLocalizedSubtitle(vol) {
    return pickLoc(state.bookMeta?.subtitle, vol.subtitle);
  }

  function renderPageInner(pageObj, pageNumber, kitab, vol) {
    const isAr = state.langMode === 'ar';
    const bookTitle = getLocalizedBookTitle(kitab);
    const volLabel = getLocalizedVolLabel(vol);
    const dirAttr = isAr ? 'dir="rtl"' : 'dir="ltr"';

    if (!pageObj) {
      const endText =
        state.langMode === 'ar'
          ? `نهاية ${volLabel} · ${bookTitle}`
          : state.langMode === 'en'
          ? `End of ${volLabel} · ${bookTitle}`
          : `Akhir ${volLabel} · ${bookTitle}`;
      return `
        <div class="gpb-page-running-head" ${dirAttr}><span>${escapeHtml(bookTitle)}</span><span>${escapeHtml(volLabel)}</span></div>
        <div class="gpb-page-content" style="display:grid;place-items:center;opacity:0.5;text-align:center;">
          <div>
            <div class="arabic" style="font-size:2rem;color:var(--gpb-accent);">ارياليل</div>
            <p style="font-size:0.88rem;margin-top:0.5rem;">${escapeHtml(endText)}</p>
          </div>
        </div>
        <div class="gpb-page-footer" ${dirAttr}><span>Aryalayl Digital Books</span><span>${pageNumber}</span></div>
      `;
    }

    if (pageObj.type === 'cover') {
      const editionNote =
        state.langMode === 'ar'
          ? 'طبعة رقمية محققة — مكتبة أرياليل'
          : state.langMode === 'en'
          ? 'Digital Book Edition — Aryalayl Library'
          : state.langMode === 'all'
          ? 'Edisi Belajar 3 Bahasa (العربية · Indonesia · English)'
          : 'Edisi Buku Digital — Perpustakaan Aryalayl';

      return `
        <div class="gpb-page-running-head" ${dirAttr}><span>${escapeHtml(editionNote)}</span><span>@aryalayl</span></div>
        <div class="gpb-page-content">
          <div class="gpb-cover-page" ${dirAttr}>
            <div class="gpb-cover-ornament">❖</div>
            <div class="gpb-cover-arabic arabic">${escapeHtml(kitab.arabicTitle)}</div>
            ${!isAr ? `<h2 class="gpb-cover-title">${escapeHtml(kitab.title)}</h2>` : ''}
            <span class="gpb-cover-vol">${escapeHtml(volLabel)} · ${escapeHtml(getLocalizedPeriod(vol))}</span>
            <p class="gpb-cover-subtitle">${escapeHtml(getLocalizedSubtitle(vol))}</p>
            <div class="gpb-cover-author">
              <strong>${escapeHtml(kitab.author)}</strong><br/>
              <span>${escapeHtml(editionNote)}</span>
            </div>
          </div>
        </div>
        <div class="gpb-page-footer" ${dirAttr}><span>${escapeHtml(vol.cleanFileName || vol.fileName)}</span><span>${pageNumber}</span></div>
      `;
    }

    if (pageObj.type === 'fulltext') {
      const dirClass = pageObj.isRtl ? 'gpb-prose-ar' : 'gpb-prose-latin';
      const chTitle = pickLoc(pageObj.chapterTitle);
      return `
        <div class="gpb-page-running-head" ${dirAttr}>
          <span>${escapeHtml(bookTitle)} · ${escapeHtml(volLabel)}</span>
          <span>${escapeHtml(chTitle)}</span>
        </div>
        <div class="gpb-page-content">
          <h4 class="book-subhead">${escapeHtml(chTitle)}</h4>
          <div class="${dirClass}" style="font-size:${state.fontSize}px;white-space:pre-wrap;">
            ${highlightText(pageObj.rawText, state.searchQuery)}
          </div>
        </div>
        <div class="gpb-page-footer" ${dirAttr}>
          <span>${escapeHtml(vol.cleanFileName || vol.fileName)}</span>
          <span>${pageNumber}</span>
        </div>
      `;
    }

    // Chapter Content — Pure Single Language by Default, or Optional Parallel 3-Language Study Mode
    const p = pageObj.para;
    const chTitle = pickLoc(pageObj.chapterTitle);
    const showAr = state.langMode === 'all' || state.langMode === 'ar';
    const showId = state.langMode === 'all' || state.langMode === 'id';
    const showEn = state.langMode === 'all' || state.langMode === 'en';
    const isSingleLang = state.langMode !== 'all';

    let bodyHtml = '';

    if (state.granularity === 'paragraph') {
      if (isSingleLang) {
        if (state.langMode === 'ar') {
          const arParas = p.arParagraphs || [p.ar];
          bodyHtml = arParas
            .map(
              (paraTxt) =>
                `<p class="gpb-prose-ar" style="font-size:${state.fontSize + 6}px;">${highlightText(paraTxt, state.searchQuery)}</p>`
            )
            .join('');
        } else if (state.langMode === 'id') {
          const idParas = p.idParagraphs || [p.id];
          bodyHtml = idParas
            .map(
              (paraTxt) =>
                `<p class="gpb-prose-latin gpb-book-indent" style="font-size:${state.fontSize}px;">${highlightText(paraTxt, state.searchQuery)}</p>`
            )
            .join('');
        } else {
          const enParas = p.enParagraphs || [p.en];
          bodyHtml = enParas
            .map(
              (paraTxt) =>
                `<p class="gpb-prose-latin gpb-book-indent" style="font-size:${state.fontSize}px;">${highlightText(paraTxt, state.searchQuery)}</p>`
            )
            .join('');
        }
      } else {
        // Explicit 3-Language Parallel Mode (only when user picks '3 Bahasa Paralel' from dropdown)
        const arBlock = (p.arParagraphs || [p.ar])
          .map((t) => `<p class="gpb-prose-ar" style="font-size:${state.fontSize + 4}px;margin-bottom:0.55rem;">${highlightText(t, state.searchQuery)}</p>`)
          .join('');
        const idBlock = (p.idParagraphs || [p.id])
          .map((t) => `<p class="gpb-prose-latin" style="font-size:${state.fontSize}px;margin-bottom:0.55rem;">${highlightText(t, state.searchQuery)}</p>`)
          .join('');
        const enBlock = (p.enParagraphs || [p.en])
          .map((t) => `<p style="font-size:${Math.max(14, state.fontSize - 1)}px;margin-bottom:0.5rem;">${highlightText(t, state.searchQuery)}</p>`)
          .join('');

        bodyHtml = `
          <div class="trilingual-stack">
            <div class="tr-lang-block tr-ar"><div class="tr-lang-label">العربية</div>${arBlock}</div>
            <div class="tr-lang-block tr-id"><div class="tr-lang-label">Bahasa Indonesia</div>${idBlock}</div>
            <div class="tr-lang-block tr-en"><div class="tr-lang-label">English</div>${enBlock}</div>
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
                <span class="sentence-num">${isAr ? `الجملة ${i + 1}` : state.langMode === 'en' ? `Sentence ${i + 1}` : `Kalimat ${i + 1}`}</span>
                <div class="ebook-audio-actions">
                  ${showAr ? `<button type="button" class="ebook-mini-btn" data-speak-text="${escapeHtml(s.ar)}" data-speak-lang="ar-SA">🔊 AR</button>` : ''}
                  ${showId ? `<button type="button" class="ebook-mini-btn" data-speak-text="${escapeHtml(s.id)}" data-speak-lang="id-ID">🔊 ID</button>` : ''}
                  ${showEn ? `<button type="button" class="ebook-mini-btn" data-speak-text="${escapeHtml(s.en)}" data-speak-lang="en-US">🔊 EN</button>` : ''}
                </div>
              </div>
              ${showAr ? `<p class="arabic sentence-ar" style="font-size:${state.fontSize + 4}px;">${highlightText(s.ar, state.searchQuery)}</p>` : ''}
              ${showId ? `<p class="sentence-id" style="font-size:${state.fontSize}px;">${!isSingleLang ? '<strong>ID:</strong> ' : ''}${highlightText(s.id, state.searchQuery)}</p>` : ''}
              ${showEn ? `<p class="sentence-en" style="font-size:${Math.max(14, state.fontSize - 1)}px;">${!isSingleLang ? '<strong>EN:</strong> ' : ''}${highlightText(s.en, state.searchQuery)}</p>` : ''}
            </div>
          `
            )
            .join('')}
        </div>
      `;
    } else {
      // Per Kata (Lafzhiyah) — always shows Arabic root word + transliteration + chosen language gloss
      const hint =
        state.langMode === 'ar'
          ? 'انقر على أي كلمة للاستماع إلى نطقها ومعناها:'
          : state.langMode === 'en'
          ? 'Tap any Arabic word to hear its pronunciation and word-by-word gloss:'
          : 'Ketuk kata Arab untuk mendengarkan pelafalan dan arti per kata:';
      bodyHtml = `
        <p style="font-family:var(--font-sans);font-size:0.76rem;color:var(--gpb-ink-muted);margin-bottom:0.65rem;" ${dirAttr}>
          ${hint}
        </p>
        <div class="word-by-word-grid" dir="rtl">
          ${(p.words || [])
            .map(
              (w, idx) => `
            <button type="button" class="wbw-tile ${w.verified ? 'verified' : ''}" data-speak-text="${escapeHtml(w.ar)}" data-speak-lang="ar-SA">
              <span class="wbw-index">${idx + 1}</span>
              <span class="wbw-ar arabic">${escapeHtml(w.ar)}</span>
              <span class="wbw-tr" dir="ltr">${escapeHtml(w.translit)}</span>
              ${state.langMode === 'id' || state.langMode === 'all' ? `<span class="wbw-id" dir="ltr">${escapeHtml(w.id)}</span>` : ''}
              ${state.langMode === 'en' || state.langMode === 'all' ? `<span class="wbw-en" dir="ltr">${escapeHtml(w.en)}</span>` : ''}
            </button>
          `
            )
            .join('')}
        </div>
      `;
    }

    const audioBtn =
      state.langMode === 'ar'
        ? `<button type="button" class="ebook-mini-btn" data-speak-text="${escapeHtml(p.ar)}" data-speak-lang="ar-SA">🔊 استماع</button>`
        : state.langMode === 'en'
        ? `<button type="button" class="ebook-mini-btn" data-speak-text="${escapeHtml(p.en)}" data-speak-lang="en-US">🔊 Listen</button>`
        : state.langMode === 'id'
        ? `<button type="button" class="ebook-mini-btn" data-speak-text="${escapeHtml(p.id)}" data-speak-lang="id-ID">🔊 Dengarkan</button>`
        : `<button type="button" class="ebook-mini-btn" data-speak-text="${escapeHtml(p.ar)}" data-speak-lang="ar-SA">🔊 AR</button>
           <button type="button" class="ebook-mini-btn" data-speak-text="${escapeHtml(p.id)}" data-speak-lang="id-ID">🔊 ID</button>
           <button type="button" class="ebook-mini-btn" data-speak-text="${escapeHtml(p.en)}" data-speak-lang="en-US">🔊 EN</button>`;

    const subLabel =
      state.langMode === 'ar'
        ? `${volLabel} · ${state.granularity === 'word' ? 'شرح لفظي' : state.granularity === 'sentence' ? 'جملة بجملة' : 'قراءة الكتاب'}`
        : state.langMode === 'en'
        ? `${volLabel} · ${state.granularity === 'word' ? 'Word by Word' : state.granularity === 'sentence' ? 'Sentence by Sentence' : 'Book Reading'}`
        : `${volLabel} · ${state.granularity === 'word' ? 'Per Kata (Lafzhiyah)' : state.granularity === 'sentence' ? 'Per Kalimat' : 'Tampilan Buku'}`;

    return `
      <div class="gpb-page-running-head" ${dirAttr}>
        <span>${escapeHtml(bookTitle)} · ${escapeHtml(volLabel)}</span>
        <div class="ebook-audio-actions">${audioBtn}</div>
      </div>
      <div class="gpb-page-content" ${dirAttr}>
        <h4 class="book-subhead">${escapeHtml(subLabel)}</h4>
        <h2 class="book-chapter-title ${isAr ? 'arabic' : ''}">${escapeHtml(chTitle)}</h2>
        ${bodyHtml}
      </div>
      <div class="gpb-page-footer" ${dirAttr}>
        <span>${escapeHtml(chTitle)}</span>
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

    if (titleEl) titleEl.textContent = `${getLocalizedBookTitle(kitab)} — ${getLocalizedVolLabel(vol)}`;
    if (subEl) subEl.textContent = getLocalizedSubtitle(vol);

    const twoPage = isTwoPageSpreadActive();
    const step = twoPage ? 2 : 1;
    const total = state.pages.length;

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

    spread.querySelectorAll('[data-speak-text]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.AryalaylEbook.speakText(btn.dataset.speakText, btn.dataset.speakLang || 'ar-SA');
      });
    });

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
      scrubberInfo.textContent =
        state.langMode === 'ar'
          ? `صفحة ${state.pageIndex + 1}${twoPage ? `–${shownEnd}` : ''} من ${total} · ${pct}%`
          : state.langMode === 'en'
          ? `Page ${state.pageIndex + 1}${twoPage ? `–${shownEnd}` : ''} of ${total} · ${pct}%`
          : `Hal. ${state.pageIndex + 1}${twoPage ? `–${shownEnd}` : ''} dari ${total} · ${pct}%`;
    }

    const bm = getBookmarks();
    const isBookmarked = bm[vol.id] === state.pageIndex;
    if (ribbon) ribbon.classList.toggle('active', isBookmarked);
    if (bmToggleBtn) bmToggleBtn.classList.toggle('active', isBookmarked);

    syncControlsUI();
    renderTocList(kitab, vol);
  }

  function syncControlsUI() {
    const langSelect = document.getElementById('gpbLangSelect');
    if (langSelect) langSelect.value = state.langMode;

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
          <span>${escapeHtml(pickLoc(pg.chapterTitle))}</span>
          <small>${state.langMode === 'en' ? 'Page' : state.langMode === 'ar' ? 'صفحة' : 'Halaman'} ${idx + 1}</small>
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
        .map((v) => {
          const deep = (window.ARYALAYL_CHAPTERS || {})[v.id];
          const vLabel = pickLoc(deep?.volLabel, v.label);
          const vSub = pickLoc(deep?.subtitle, v.subtitle);
          return `
            <button type="button" class="gpb-toc-item ${v.id === activeVol.id ? 'active' : ''}" data-switch-vol="${v.id}">
              <span>${escapeHtml(vLabel)}</span>
              <small>${escapeHtml(vSub)}</small>
            </button>
          `;
        })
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

    // Language Dropdown Selector (clean single-language reading by default!)
    document.getElementById('gpbLangSelect')?.addEventListener('change', (e) => {
      state.langMode = e.target.value;
      savePrefs();
      renderBookSpread();
    });

    document.querySelectorAll('[data-gpb-gran]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.granularity = btn.dataset.gpbGran;
        renderBookSpread();
      });
    });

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
              : pickLoc(pg.chapterTitle);
          return (blob || '').toLowerCase().includes(q);
        });
        if (foundIdx >= 0) state.pageIndex = foundIdx;
      }
      renderBookSpread();
    });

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

    document.getElementById('gpbScrubber')?.addEventListener('input', (e) => {
      state.pageIndex = Number(e.target.value);
      renderBookSpread();
    });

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

    document.addEventListener('keydown', (e) => {
      const modal = document.getElementById('kitabReaderModal');
      if (!modal || !modal.classList.contains('open')) return;
      const tag = document.activeElement?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') {
        e.preventDefault();
        turnPage(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        turnPage(-1);
      }
    });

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
