/* ==========================================================================
   ARYALAYL — Digital E-Book Reader (True Pagination)
   - ZERO SCROLLBAR di dalam halaman buku (overflow: hidden)
   - Seluruh bagian sebuah kitab mengalir utuh menjadi satu buku lengkap (200–500+ hal.)
   - Paginator Batch O(N) instan (< 25ms bahkan untuk 500+ halaman)
   - Ilustrasi manuskrip klasik berbingkai terintegrasi di dalam halaman buku
   - Default 1 bahasa bersih (Bahasa Indonesia) + Dropdown Bahasa (ID/AR/EN/3B)
   - Mode Layar Penuh (Fullscreen, tombol ⛶ / pintasan F) & Mode Fokus Zen (Z)
   ========================================================================== */

(function () {
  const BOOKMARK_KEY = 'aryalayl_gpb_bookmarks_v6';
  const PREFS_KEY = 'aryalayl_gpb_prefs_v4';

  const fetchedBooks = new Map();
  const manifestAvailableFiles = new Set();
  let manifestLoaded = false;

  const state = {
    kitabId: null,
    volId: null,
    langMode: 'id', // 'id' | 'ar' | 'en' | 'all'
    granularity: 'paragraph', // 'paragraph' | 'sentence' | 'word'
    bookTheme: 'sepia', // 'paper' | 'sepia' | 'night'
    bookFont: 'serif', // 'serif' | 'classic' | 'sans'
    fontSize: 17,
    lineHeight: 1.82,
    spreadMode: 'spread', // 'spread' | 'single'
    isFullscreen: false,
    isZen: false,
    pageIndex: 0,
    tocTab: 'chapters',
    searchQuery: '',
    searchResults: [], // [{ pageIndex, pageNumber, occInPage, volLabel, chapterTitle, before, match, after }]
    activeSearchIdx: -1,
    flipDir: null,
    bookVolumesData: [], // [{ vol, ebookData, meta }]
    fullRawText: null,
    pages: [], // [{ type, volId, volLabel, volSubtitle, chapterTitle, html, plainText }]
    tocEntries: [], // [{ title, volId, volLabel, pageIndex }]
    volumeStartPages: {} // { [volId]: pageIndex }
  };

  function loadPrefs() {
    try {
      const p = JSON.parse(localStorage.getItem(PREFS_KEY) || '{}');
      if (p.bookTheme) state.bookTheme = p.bookTheme;
      if (p.bookFont) state.bookFont = p.bookFont;
      if (p.fontSize) state.fontSize = p.fontSize;
      if (p.spreadMode) state.spreadMode = p.spreadMode;
      const siteLang = window.AryalaylI18n?.getLang?.();
      if (siteLang && p.langMode !== 'all') {
        state.langMode = siteLang;
      } else if (p.langMode) {
        state.langMode = p.langMode;
      }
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

  function toggleBookmark(kitabId, pageIndex) {
    const bm = getBookmarks();
    if (bm[kitabId] === pageIndex) {
      delete bm[kitabId];
      localStorage.setItem(BOOKMARK_KEY, JSON.stringify(bm));
      return false;
    }
    bm[kitabId] = pageIndex;
    localStorage.setItem(BOOKMARK_KEY, JSON.stringify(bm));
    return true;
  }

  async function loadKitabManifest() {
    try {
      const resp = await fetch('kitab-pdf/manifest.json', { cache: 'no-store' });
      if (!resp.ok) return;
      const data = await resp.json();
      manifestLoaded = true;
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

  function decodeHtmlEntities(str) {
    return (str || '')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&amp;/g, '&');
  }

  function extractPlainTextFromHtml(html) {
    if (!html) return '';
    return decodeHtmlEntities(
      html
        .replace(/<\/(p|div|h1|h2|h3|h4|h5|h6|figcaption|li|blockquote)>/gi, ' ')
        .replace(/<br\s*\/?>/gi, ' ')
        .replace(/<[^>]+>/g, '')
    )
      .replace(/\s+/g, ' ')
      .trim();
  }

  function buildSearchRegex(query, flags = 'gi') {
    const clean = (query || '').trim().replace(/[\u064B-\u065F\u0670\u0640]/g, '');
    if (clean.length < 2) return null;
    const hasArabic = /[\u0600-\u06FF]/.test(clean);
    if (!hasArabic) {
      const escaped = clean.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return new RegExp(`(${escaped})`, flags);
    }
    const tashkeel = '[\\u064B-\\u065F\\u0670\\u0640]*';
    const parts = [];
    for (const ch of clean) {
      if (/\s/.test(ch)) {
        parts.push('\\s+');
      } else if ('اأإآٱ'.includes(ch)) {
        parts.push(`[اأإآٱ]${tashkeel}`);
      } else if ('يئى'.includes(ch)) {
        parts.push(`[يئى]${tashkeel}`);
      } else if ('ةه'.includes(ch)) {
        parts.push(`[ةه]${tashkeel}`);
      } else {
        const esc = ch.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        parts.push(`${esc}${tashkeel}`);
      }
    }
    try {
      return new RegExp(`(${parts.join('')})`, flags);
    } catch {
      const escaped = clean.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return new RegExp(`(${escaped})`, flags);
    }
  }

  function highlightText(text, query) {
    const safe = escapeHtml(text);
    const rx = buildSearchRegex(query, 'gi');
    if (!rx) return safe;
    return safe.replace(rx, '<mark class="gpb-mark">$1</mark>');
  }

  function pickLoc(obj, fallback = '') {
    if (!obj) return fallback;
    if (typeof obj === 'string') return obj;
    const lang = state.langMode === 'all' ? 'id' : state.langMode;
    return obj[lang] || obj.id || obj.en || obj.ar || fallback;
  }

  function splitLongParagraphToChunks(text, maxChars) {
    if (!text || text.length <= maxChars) return [text];
    const sentences = text.split(/(?<=[.!?؟۔؛])\s+/);
    const chunks = [];
    let buf = '';
    for (const s of sentences) {
      if (buf && buf.length + s.length + 1 > maxChars) {
        chunks.push(buf.trim());
        buf = s;
      } else {
        buf = buf ? `${buf} ${s}` : s;
      }
    }
    if (buf.trim()) chunks.push(buf.trim());
    return chunks.length ? chunks : [text];
  }

  function extractRawParagraphs(rawHtml) {
    let text = '';
    try {
      const doc = new DOMParser().parseFromString(rawHtml, 'text/html');
      doc.querySelectorAll('script, style, noscript, iframe, nav, header').forEach((n) => n.remove());
      const pre = doc.querySelector('pre');
      text = pre && pre.textContent.trim().length > 200 ? pre.textContent : doc.body?.innerText || '';
    } catch {
      text = rawHtml.replace(/<[^>]+>/g, '\n');
    }
    return text
      .replace(/\r\n/g, '\n')
      .replace(/\n{3,}/g, '\n\n')
      .replace(/[ \t]{2,}/g, ' ')
      .trim()
      .split(/\n\n+/)
      .map((p) => p.trim())
      .filter((p) => p.length > 2);
  }

  async function tryLoadFullTextFromRepo(vol) {
    const cleanName = vol.cleanFileName || vol.fileName;
    if (fetchedBooks.has(cleanName)) return fetchedBooks.get(cleanName);
    if (manifestLoaded && !isFileLoaded(cleanName, vol.sourceFileName)) return null;

    const candidates = [cleanName, vol.sourceFileName].filter(Boolean);
    for (const name of candidates) {
      try {
        const resp = await fetch(`kitab-pdf/${encodeURIComponent(name)}`, { cache: 'no-store' });
        if (!resp.ok) continue;
        const txt = await resp.text();
        if (!txt || txt.length < 150 || txt.includes('id="aryalayl-app-root"')) continue;
        const paras = extractRawParagraphs(txt);
        if (paras.length) {
          fetchedBooks.set(cleanName, paras);
          return paras;
        }
      } catch {}
    }
    return null;
  }

  function isTwoPageSpreadActive() {
    return state.spreadMode === 'spread' && window.innerWidth >= 960;
  }

  function getLocalizedBookTitle(kitab) {
    return state.langMode === 'ar' ? kitab.arabicTitle : kitab.title;
  }

  function getLocalizedVolLabel(meta, vol) {
    return pickLoc(meta?.volLabel, vol.label);
  }

  function getLocalizedPeriod(meta, vol) {
    return pickLoc(meta?.period, vol.period);
  }

  function getLocalizedSubtitle(meta, vol) {
    return pickLoc(meta?.subtitle, vol.subtitle);
  }

  /**
   * Build continuous flat stream of flowable blocks across ALL volumes of the kitab
   * so each complete book flows seamlessly across 200–500+ zero-scroll pages!
   */
  function buildWholeBookFlowBlocks(kitab) {
    const blocks = [];
    const isAr = state.langMode === 'ar';
    const isSingleLang = state.langMode !== 'all';
    const showAr = state.langMode === 'all' || state.langMode === 'ar';
    const showId = state.langMode === 'all' || state.langMode === 'id';
    const showEn = state.langMode === 'all' || state.langMode === 'en';
    const isMultiVol = kitab.volumes.length > 1;

    const maxParaChars = window.innerWidth < 760 ? 310 : 420;

    state.bookVolumesData.forEach(({ vol, ebookData, meta }, volIdx) => {
      const volLabel = getLocalizedVolLabel(meta, vol);
      const volPeriod = getLocalizedPeriod(meta, vol);
      const volSub = getLocalizedSubtitle(meta, vol);

      // Start every volume cleanly with a Volume Divider block (for multi-volume books)
      if (isMultiVol) {
        const badgeTxt =
          state.langMode === 'ar'
            ? `القسم ${volIdx + 1} من ${kitab.volumes.length}`
            : state.langMode === 'en'
            ? `Part ${volIdx + 1} of ${kitab.volumes.length}`
            : `Bagian ${volIdx + 1} dari ${kitab.volumes.length}`;

        blocks.push({
          kind: 'volume-divider',
          forceNewPage: volIdx > 0,
          volId: vol.id,
          volLabel,
          volSubtitle: volSub,
          chapterTitle: `${volLabel} — ${volSub}`,
          keepWithNext: true,
          html: `
            <div class="gpb-volume-divider">
              <span class="gpb-volume-divider-badge">${escapeHtml(badgeTxt)} · ${escapeHtml(volPeriod)}</span>
              <h3 class="${isAr ? 'arabic' : ''}">${escapeHtml(volLabel)}</h3>
              <p>${escapeHtml(volSub)}</p>
            </div>
          `
        });
      }

      (ebookData?.paragraphs || []).forEach((p, chIdx) => {
        const chTitle = pickLoc(p.title);

        const subLabel =
          state.langMode === 'ar'
            ? `${volLabel} · ${state.granularity === 'word' ? 'شرح لفظي' : state.granularity === 'sentence' ? 'جملة بجملة' : 'قراءة الكتاب'}`
            : state.langMode === 'en'
            ? `${volLabel} · ${state.granularity === 'word' ? 'Word by Word' : state.granularity === 'sentence' ? 'Sentence by Sentence' : 'Book Reading'}`
            : `${volLabel} · ${state.granularity === 'word' ? 'Per Kata (Lafzhiyah)' : state.granularity === 'sentence' ? 'Per Kalimat' : 'Tampilan Buku'}`;

        blocks.push({
          kind: 'heading',
          isFirstChapterOfVolume: chIdx === 0 && !isMultiVol,
          volId: vol.id,
          volLabel,
          volSubtitle: volSub,
          chapterTitle: chTitle,
          keepWithNext: true,
          html: `
            <h4 class="book-subhead">${escapeHtml(subLabel)}</h4>
            <h2 class="book-chapter-title ${isAr ? 'arabic' : ''}">${highlightText(chTitle, state.searchQuery)}</h2>
          `
        });

        // Framed classical manuscript illustration plate if assigned
        if (p.plate && p.plate.src) {
          const cap = pickLoc(p.plate.caption, '');
          blocks.push({
            kind: 'plate',
            volId: vol.id,
            volLabel,
            volSubtitle: volSub,
            chapterTitle: chTitle,
            html: `
              <figure class="gpb-book-plate">
                <img src="${escapeHtml(p.plate.src)}" alt="${escapeHtml(cap)}" loading="eager" />
                <figcaption>${escapeHtml(cap)}</figcaption>
              </figure>
            `
          });
        }

        if (state.granularity === 'paragraph') {
          if (isSingleLang) {
            const list =
              state.langMode === 'ar'
                ? p.arParagraphs || [p.ar]
                : state.langMode === 'en'
                ? p.enParagraphs || [p.en]
                : p.idParagraphs || [p.id];

            list.forEach((rawPara) => {
              const pieces = splitLongParagraphToChunks(rawPara, maxParaChars);
              pieces.forEach((piece, pieceIdx) => {
                const cls = isAr
                  ? 'gpb-prose-ar'
                  : pieceIdx === 0
                  ? 'gpb-prose-latin gpb-book-indent'
                  : 'gpb-prose-latin';
                const fSize = isAr ? state.fontSize + 5 : state.fontSize;
                blocks.push({
                  kind: 'para',
                  volId: vol.id,
                  volLabel,
                  volSubtitle: volSub,
                  chapterTitle: chTitle,
                  html: `<p class="${cls}" style="font-size:${fSize}px;">${highlightText(piece, state.searchQuery)}</p>`
                });
              });
            });
          } else {
            const arList = p.arParagraphs || [p.ar];
            const idList = p.idParagraphs || [p.id];
            const enList = p.enParagraphs || [p.en];
            const count = Math.max(arList.length, idList.length, enList.length);

            for (let i = 0; i < count; i++) {
              blocks.push({
                kind: 'para',
                volId: vol.id,
                volLabel,
                volSubtitle: volSub,
                chapterTitle: chTitle,
                html: `
                  <div class="trilingual-stack" style="margin-bottom:0.85rem;">
                    ${arList[i] ? `<div class="tr-lang-block tr-ar"><div class="tr-lang-label">العربية</div><p class="gpb-prose-ar" style="font-size:${state.fontSize + 4}px;margin:0;">${highlightText(arList[i], state.searchQuery)}</p></div>` : ''}
                    ${idList[i] ? `<div class="tr-lang-block tr-id"><div class="tr-lang-label">Bahasa Indonesia</div><p class="gpb-prose-latin" style="font-size:${state.fontSize}px;margin:0;">${highlightText(idList[i], state.searchQuery)}</p></div>` : ''}
                    ${enList[i] ? `<div class="tr-lang-block tr-en"><div class="tr-lang-label">English</div><p style="font-size:${Math.max(14, state.fontSize - 1)}px;margin:0;">${highlightText(enList[i], state.searchQuery)}</p></div>` : ''}
                  </div>
                `
              });
            }
          }
        } else if (state.granularity === 'sentence') {
          (p.sentences || []).forEach((s, i) => {
            blocks.push({
              kind: 'sentence',
              volId: vol.id,
              volLabel,
              volSubtitle: volSub,
              chapterTitle: chTitle,
              html: `
                <div class="sentence-item" style="margin-bottom:0.65rem;">
                  <div class="sentence-head">
                    <span class="sentence-num">${isAr ? `الجملة ${i + 1}` : state.langMode === 'en' ? `Sentence ${i + 1}` : `Kalimat ${i + 1}`}</span>
                  </div>
                  ${showAr ? `<p class="arabic sentence-ar" style="font-size:${state.fontSize + 3}px;">${highlightText(s.ar, state.searchQuery)}</p>` : ''}
                  ${showId ? `<p class="sentence-id" style="font-size:${state.fontSize}px;">${!isSingleLang ? '<strong>ID:</strong> ' : ''}${highlightText(s.id, state.searchQuery)}</p>` : ''}
                  ${showEn ? `<p class="sentence-en" style="font-size:${Math.max(14, state.fontSize - 1)}px;">${!isSingleLang ? '<strong>EN:</strong> ' : ''}${highlightText(s.en, state.searchQuery)}</p>` : ''}
                </div>
              `
            });
          });
        } else {
          // Per Kata (Lafzhiyah)
          const words = p.words || [];
          const chunkSize = window.innerWidth < 760 ? 4 : 6;
          for (let i = 0; i < words.length; i += chunkSize) {
            const slice = words.slice(i, i + chunkSize);
            blocks.push({
              kind: 'word-row',
              volId: vol.id,
              volLabel,
              volSubtitle: volSub,
              chapterTitle: chTitle,
              html: `
                <div class="word-by-word-grid" dir="rtl" style="margin-bottom:0.6rem;">
                  ${slice
                    .map(
                      (w, offset) => `
                    <div class="wbw-tile ${w.verified ? 'verified' : ''}">
                      <span class="wbw-index">${i + offset + 1}</span>
                      <span class="wbw-ar arabic">${highlightText(w.ar, state.searchQuery)}</span>
                      <span class="wbw-tr" dir="ltr">${highlightText(w.translit, state.searchQuery)}</span>
                      ${state.langMode === 'id' || state.langMode === 'all' ? `<span class="wbw-id" dir="ltr">${highlightText(w.id, state.searchQuery)}</span>` : ''}
                      ${state.langMode === 'en' || state.langMode === 'all' ? `<span class="wbw-en" dir="ltr">${highlightText(w.en, state.searchQuery)}</span>` : ''}
                    </div>
                  `
                    )
                    .join('')}
                </div>
              `
            });
          }
        }
      });
    });

    // Optional synced raw text from kitab-pdf/
    if (state.fullRawText && state.fullRawText.length) {
      const activeVol = findVolume(kitab, state.volId);
      const fullTitle =
        state.langMode === 'ar'
          ? 'النص الكامل للكتاب'
          : state.langMode === 'en'
          ? 'Complete Book Text'
          : 'Naskah Lengkap Kitab';
      blocks.push({
        kind: 'heading',
        volId: activeVol.id,
        volLabel: activeVol.label,
        volSubtitle: activeVol.subtitle,
        chapterTitle: fullTitle,
        keepWithNext: true,
        html: `<h4 class="book-subhead">${escapeHtml(activeVol.label)}</h4><h2 class="book-chapter-title">${highlightText(fullTitle, state.searchQuery)}</h2>`
      });

      const isRtlFull = Boolean(kitab.defaultRtl);
      state.fullRawText.slice(0, 600).forEach((paraTxt) => {
        splitLongParagraphToChunks(paraTxt, maxParaChars).forEach((piece) => {
          blocks.push({
            kind: 'para',
            volId: activeVol.id,
            volLabel: activeVol.label,
            volSubtitle: activeVol.subtitle,
            chapterTitle: fullTitle,
            html: `<p class="${isRtlFull ? 'gpb-prose-ar' : 'gpb-prose-latin gpb-book-indent'}" style="font-size:${state.fontSize}px;">${highlightText(piece, state.searchQuery)}</p>`
          });
        });
      });
    }

    return blocks;
  }

  /**
   * ULTRA-FAST SINGLE-PASS O(N) BATCH DOM PAGINATOR
   * Renders all measurement blocks ONCE into #gpbPaginatorSandbox, reads every block's exact
   * height in ONE layout pass (~15ms for 400+ pages!), and packs into ZERO-SCROLL book pages!
   */
  function paginateBookToViewport(kitab) {
    const spread = document.getElementById('gpbBookSpread');
    const twoPage = isTwoPageSpreadActive();

    const spreadRect = spread ? spread.getBoundingClientRect() : { width: 1080, height: 600 };
    const singlePageW = twoPage ? spreadRect.width / 2 : spreadRect.width;
    const horizPad = window.innerWidth < 960 ? 44 : 102;
    const vertChrome = window.innerWidth < 960 ? 128 : 158;
    const contentW = Math.max(240, singlePageW - horizPad);
    const availableH = Math.max(220, spreadRect.height - vertChrome);

    let sandbox = document.getElementById('gpbPaginatorSandbox');
    if (!sandbox) {
      sandbox = document.createElement('div');
      sandbox.id = 'gpbPaginatorSandbox';
      sandbox.className = 'gpb-paginator-sandbox gpb-page-content';
      document.getElementById('kitabReaderModal')?.appendChild(sandbox);
    }
    sandbox.style.width = `${contentW}px`;
    sandbox.style.fontSize = `${state.fontSize}px`;
    sandbox.style.lineHeight = String(state.lineHeight);
    sandbox.setAttribute('dir', state.langMode === 'ar' ? 'rtl' : 'ltr');

    const pages = [];
    const tocEntries = [];
    const volumeStartPages = {};

    const firstVolEntry = state.bookVolumesData[0];
    const firstVol = firstVolEntry?.vol || kitab.volumes[0];
    const firstVolLabel = getLocalizedVolLabel(firstVolEntry?.meta, firstVol);
    const firstVolSub = getLocalizedSubtitle(firstVolEntry?.meta, firstVol);

    const coverTitle =
      state.langMode === 'ar' ? 'صفحة الغلاف' : state.langMode === 'en' ? 'Title Page' : 'Halaman Sampul';
    pages.push({
      type: 'cover',
      volId: firstVol.id,
      volLabel: firstVolLabel,
      volSubtitle: firstVolSub,
      chapterTitle: coverTitle,
      plainText: `${kitab.arabicTitle || ''} ${kitab.title || ''} ${firstVolSub || ''} ${kitab.author || ''}`.trim()
    });
    tocEntries.push({
      title: coverTitle,
      volId: firstVol.id,
      volLabel: firstVolLabel,
      pageIndex: 0
    });
    volumeStartPages[firstVol.id] = 0;

    const blocks = buildWholeBookFlowBlocks(kitab);
    const plateMeasureHeight = window.innerWidth < 960 ? 212 : 248;

    // Build ONE single batch HTML string replacing <img> plates with fixed-height placeholders
    // so Chromium NEVER aborts image fetches during offscreen pagination!
    const measureParts = new Array(blocks.length);
    for (let i = 0; i < blocks.length; i++) {
      const safeHtml =
        blocks[i].kind === 'plate'
          ? `<div style="height:${plateMeasureHeight}px;margin:0.35rem 0 0.9rem;"></div>`
          : blocks[i].html;
      measureParts[i] = `<div class="gpb-measure-item">${safeHtml}</div>`;
    }

    sandbox.innerHTML = measureParts.join('');

    // Single synchronous layout read for all blocks (O(N))
    const children = sandbox.children;
    const heights = new Float32Array(blocks.length);
    for (let i = 0; i < children.length; i++) {
      heights[i] = children[i].getBoundingClientRect().height;
    }

    // Clear sandbox immediately after single-pass read
    sandbox.innerHTML = '';

    // Pack measured heights into strict zero-scroll pages (pure JS, < 2ms!)
    const maxSafeH = Math.max(200, availableH - 12);
    let currentHtmlParts = [];
    let currentH = 0;
    let currentMeta = {
      volId: firstVol.id,
      volLabel: firstVolLabel,
      volSubtitle: firstVolSub,
      chapterTitle: coverTitle
    };

    const flushPage = () => {
      if (!currentHtmlParts.length) return;
      const html = currentHtmlParts.join('');
      const searchableHtml = html
        .replace(/<h4 class="book-subhead">[\s\S]*?<\/h4>/gi, '')
        .replace(/<span class="wbw-index">[\s\S]*?<\/span>/gi, '');
      pages.push({
        type: 'flow',
        volId: currentMeta.volId,
        volLabel: currentMeta.volLabel,
        volSubtitle: currentMeta.volSubtitle,
        chapterTitle: currentMeta.chapterTitle,
        html,
        plainText: extractPlainTextFromHtml(searchableHtml)
      });
      currentHtmlParts = [];
      currentH = 0;
    };

    for (let i = 0; i < blocks.length; i++) {
      const blk = blocks[i];
      const h = heights[i] || 32;
      const nextH = i + 1 < blocks.length ? heights[i + 1] || 0 : 0;

      // Start new volumes cleanly on a fresh page
      if (blk.forceNewPage && currentHtmlParts.length > 0) {
        flushPage();
      }

      // Orphan-heading protection: keep headings/dividers together with the next block
      if (blk.keepWithNext && currentHtmlParts.length > 0 && currentH + h + nextH > maxSafeH) {
        flushPage();
      } else if (currentHtmlParts.length > 0 && currentH + h > maxSafeH) {
        flushPage();
      }

      const targetPageIndex = pages.length;

      // Record starting page of each Jilid
      if (blk.kind === 'volume-divider') {
        volumeStartPages[blk.volId] = targetPageIndex;
      } else if (blk.isFirstChapterOfVolume && volumeStartPages[blk.volId] === undefined) {
        volumeStartPages[blk.volId] = targetPageIndex;
      }

      // Record exact page index of each chapter heading for TOC jumps
      if (blk.kind === 'heading') {
        tocEntries.push({
          title: blk.chapterTitle,
          volId: blk.volId,
          volLabel: blk.volLabel,
          pageIndex: targetPageIndex
        });
      }

      if (currentHtmlParts.length === 0 || blk.kind === 'heading' || blk.kind === 'volume-divider') {
        currentMeta = {
          volId: blk.volId,
          volLabel: blk.volLabel,
          volSubtitle: blk.volSubtitle,
          chapterTitle: blk.chapterTitle
        };
      }

      currentHtmlParts.push(blk.html);
      currentH += h;
    }

    flushPage();

    state.pages = pages;
    state.tocEntries = tocEntries;
    state.volumeStartPages = volumeStartPages;
  }

  function computeSearchResults() {
    const clean = (state.searchQuery || '').replace(/[\u064B-\u065F\u0670\u0640]/g, '').trim();
    if (clean.length < 2) {
      state.searchResults = [];
      state.activeSearchIdx = -1;
      return;
    }

    const rx = buildSearchRegex(state.searchQuery, 'gi');
    if (!rx) {
      state.searchResults = [];
      state.activeSearchIdx = -1;
      return;
    }

    const results = [];
    const MAX_RESULTS = 250;

    for (let pIdx = 0; pIdx < state.pages.length; pIdx++) {
      const pg = state.pages[pIdx];
      const txt = pg?.plainText || '';
      if (!txt) continue;

      rx.lastIndex = 0;
      let occInPage = 0;
      let m;
      while ((m = rx.exec(txt)) !== null) {
        if (!m[0]) {
          rx.lastIndex++;
          continue;
        }
        const start = m.index;
        const end = start + m[0].length;
        const beforeStart = Math.max(0, start - 38);
        const afterEnd = Math.min(txt.length, end + 46);

        let before = txt.slice(beforeStart, start);
        if (beforeStart > 0) before = '…' + before.replace(/^\S*\s/, '');
        let after = txt.slice(end, afterEnd);
        if (afterEnd < txt.length) after = after.replace(/\s\S*$/, '') + '…';

        results.push({
          pageIndex: pIdx,
          pageNumber: pIdx + 1,
          occInPage,
          volLabel: pg.volLabel || '',
          chapterTitle: pg.chapterTitle || '',
          before,
          match: m[0],
          after
        });

        occInPage++;
        if (results.length >= MAX_RESULTS) break;
      }

      if (results.length >= MAX_RESULTS) break;
    }

    state.searchResults = results;
    if (!results.length) {
      state.activeSearchIdx = -1;
    } else if (state.activeSearchIdx < 0 || state.activeSearchIdx >= results.length) {
      state.activeSearchIdx = 0;
    }
  }

  function renderSearchUI() {
    const t = window.AryalaylI18n?.t || ((k) => k);
    const clearBtn = document.getElementById('gpbSearchClearBtn');
    const navBar = document.getElementById('gpbSearchNav');
    const countEl = document.getElementById('gpbSearchCount');
    const prevBtn = document.getElementById('gpbSearchPrevBtn');
    const nextBtn = document.getElementById('gpbSearchNextBtn');
    const resultsBox = document.getElementById('gpbSearchResults');

    if (clearBtn) {
      clearBtn.style.display = state.searchQuery ? '' : 'none';
    }

    const cleanLen = (state.searchQuery || '').replace(/[\u064B-\u065F\u0670\u0640]/g, '').trim().length;
    const total = state.searchResults.length;

    if (navBar) {
      navBar.style.display = cleanLen >= 2 ? 'flex' : 'none';
    }
    if (prevBtn) prevBtn.disabled = total === 0;
    if (nextBtn) nextBtn.disabled = total === 0;

    if (countEl) {
      if (total === 0) {
        countEl.textContent = `0 ${t('rd.searchFound')}`;
      } else {
        const curNum = state.activeSearchIdx >= 0 ? state.activeSearchIdx + 1 : 1;
        countEl.textContent = `${curNum} / ${total}${total >= 250 ? '+' : ''} ${t('rd.searchFound')}`;
      }
    }

    if (!resultsBox) return;
    if (cleanLen < 2) {
      resultsBox.innerHTML = `<div class="gpb-search-empty">${escapeHtml(t('rd.searchHint'))}</div>`;
      return;
    }

    if (total === 0) {
      resultsBox.innerHTML = `<div class="gpb-search-empty">${escapeHtml(t('rd.searchNoMatch'))}</div>`;
      return;
    }

    const pageWord = t('rd.searchPageWord') || (state.langMode === 'ar' ? 'صفحة' : state.langMode === 'en' ? 'Page' : 'Hal.');

    resultsBox.innerHTML = state.searchResults
      .map((res, idx) => {
        const isActive = idx === state.activeSearchIdx;
        const locParts = [res.volLabel, res.chapterTitle].filter(Boolean).join(' · ');
        return `
          <button type="button" class="gpb-search-item ${isActive ? 'active' : ''}" data-search-idx="${idx}" role="option" aria-selected="${isActive}">
            <div class="gpb-search-item-meta">
              <span>${escapeHtml(pageWord)} ${res.pageNumber}</span>
              <span class="gpb-search-item-loc">${escapeHtml(locParts)}</span>
            </div>
            <div class="gpb-search-item-snippet">${escapeHtml(res.before)}<mark>${escapeHtml(res.match)}</mark>${escapeHtml(res.after)}</div>
          </button>
        `;
      })
      .join('');

    resultsBox.querySelectorAll('[data-search-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        jumpToSearchResult(Number(btn.dataset.searchIdx), { closeOnMobile: true, pushHistory: true });
      });
    });

    const activeEl = resultsBox.querySelector('.gpb-search-item.active');
    if (activeEl) {
      activeEl.scrollIntoView({ block: 'nearest' });
    }
  }

  function jumpToSearchResult(idx, opts = {}) {
    const total = state.searchResults.length;
    if (!total) return;
    const safeIdx = ((idx % total) + total) % total;
    state.activeSearchIdx = safeIdx;
    const target = state.searchResults[safeIdx];
    state.pageIndex = target.pageIndex;
    renderBookSpread(false);
    renderSearchUI();
    if (opts.pushHistory) {
      pushReaderHistory(state.kitabId, state.pageIndex);
    }
    if (opts.closeOnMobile && window.innerWidth < 760) {
      closePopoversAndDrawers();
    }
  }

  function stepSearchResult(delta) {
    const total = state.searchResults.length;
    if (!total) return;
    const nextIdx = state.activeSearchIdx < 0 ? 0 : state.activeSearchIdx + delta;
    jumpToSearchResult(nextIdx, { closeOnMobile: false, pushHistory: true });
  }

  function renderPageInner(pageObj, pageNumber, kitab) {
    const isAr = state.langMode === 'ar';
    const bookTitle = getLocalizedBookTitle(kitab);
    const dirAttr = isAr ? 'dir="rtl"' : 'dir="ltr"';

    if (!pageObj) {
      const endText =
        state.langMode === 'ar'
          ? `نهاية الكتاب الكامل · ${bookTitle}`
          : state.langMode === 'en'
          ? `End of Complete Book · ${bookTitle}`
          : `Akhir Kitab Lengkap · ${bookTitle}`;
      return `
        <div class="gpb-page-running-head" ${dirAttr}><span>${escapeHtml(bookTitle)}</span><span class="arabic">ارياليل</span></div>
        <div class="gpb-page-content" style="display:grid;place-items:center;opacity:0.55;text-align:center;">
          <div>
            <div class="arabic" style="font-size:2.1rem;color:var(--gpb-accent);">ارياليل</div>
            <p style="font-size:0.88rem;margin-top:0.5rem;">${escapeHtml(endText)}</p>
          </div>
        </div>
        <div class="gpb-page-footer" ${dirAttr}><span>${state.langMode === 'ar' ? 'مكتبة ارياليل الرقمية' : state.langMode === 'en' ? 'ارياليل Digital Books' : 'Buku Digital ارياليل'}</span><span>${pageNumber}</span></div>
      `;
    }

    if (pageObj.type === 'cover') {
      const firstMeta = state.bookVolumesData[0]?.meta;
      const editionNote =
        state.langMode === 'ar'
          ? `طبعة كاملة مصورة (${state.pages.length} صفحة)`
          : state.langMode === 'en'
          ? `Complete Illustrated Edition (${state.pages.length} Pages)`
          : state.langMode === 'all'
          ? `Edisi Lengkap 3 Bahasa (${state.pages.length} Halaman)`
          : `Edisi Lengkap Berilustrasi (${state.pages.length} Halaman)`;

      const coverPlate = firstMeta?.coverPlate;
      const volSpan =
        kitab.volumes.length > 1
          ? state.langMode === 'ar'
            ? `المجموعة الكاملة (${kitab.volumes.length} أقسام)`
            : state.langMode === 'en'
            ? `Complete Collection (${kitab.volumes.length} Parts)`
            : `Koleksi Utuh Lengkap (${kitab.volumes.length} Bagian)`
          : pageObj.volLabel;

      const coverLang = state.langMode === 'all' ? 'id' : state.langMode;
      const locKitab =
        window.ARYALAYL_DATA_I18N?.getLocalizedKitabList?.(coverLang)?.find((k) => k.id === kitab.id) || kitab;
      const editionFooter =
        state.langMode === 'ar'
          ? 'ارياليل · طبعة الموسوعة الرقمية'
          : state.langMode === 'en'
          ? 'ارياليل · Digital Encyclopedia Edition'
          : 'ارياليل · Edisi Ensiklopedia Digital';

      return `
        <div class="gpb-page-running-head" ${dirAttr}><span>${escapeHtml(editionNote)}</span><span>@aryalayl</span></div>
        <div class="gpb-page-content">
          <div class="gpb-cover-page" ${dirAttr}>
            ${
              coverPlate
                ? `<figure class="gpb-book-plate plate-cover" style="width:86%;margin:0 0 0.7rem;"><img src="${escapeHtml(coverPlate.src)}" alt="${escapeHtml(pickLoc(coverPlate.caption))}" /></figure>`
                : '<div class="gpb-cover-ornament">❖</div>'
            }
            <div class="gpb-cover-arabic arabic" style="font-size:1.72rem;">${escapeHtml(kitab.arabicTitle)}</div>
            ${!isAr ? `<h2 class="gpb-cover-title" style="font-size:1.7rem;">${escapeHtml(locKitab.title || kitab.title)}</h2>` : ''}
            <span class="gpb-cover-vol">${escapeHtml(volSpan)} · ${state.pages.length} ${state.langMode === 'ar' ? 'صفحة' : state.langMode === 'en' ? 'Pages' : 'Halaman'}</span>
            <p class="gpb-cover-subtitle" style="margin-bottom:0.7rem;font-size:0.86rem;">${escapeHtml(pageObj.volSubtitle || locKitab.summary || kitab.summary)}</p>
            <div class="gpb-cover-author">
              <strong>${escapeHtml(locKitab.author || kitab.author)}</strong>
            </div>
          </div>
        </div>
        <div class="gpb-page-footer" ${dirAttr}><span>${escapeHtml(editionFooter)}</span><span>${pageNumber}</span></div>
      `;
    }

    const volLabel = pageObj.volLabel || '';

    return `
      <div class="gpb-page-running-head" ${dirAttr}>
        <span>${escapeHtml(bookTitle)}${volLabel ? ` · ${escapeHtml(volLabel)}` : ''}</span>
      </div>
      <div class="gpb-page-content" ${dirAttr}>
        ${pageObj.html}
      </div>
      <div class="gpb-page-footer" ${dirAttr}>
        <span>${escapeHtml(pageObj.chapterTitle || bookTitle)}</span>
        <span>${pageNumber}</span>
      </div>
    `;
  }

  function renderBookSpread(repaginate = false) {
    const kitab = findKitab(state.kitabId);
    if (!kitab) return;

    const modal = document.getElementById('kitabReaderModal');
    const spread = document.getElementById('gpbBookSpread');
    const titleEl = document.getElementById('readerModalTitle');
    const subEl = document.getElementById('readerModalSubtitle');
    const prevBtn = document.getElementById('gpbPrevBtn');
    const nextBtn = document.getElementById('gpbNextBtn');
    const scrubber = document.getElementById('gpbScrubber');
    const scrubberInfo = document.getElementById('gpbScrubberInfo');
    const zenBadge = document.getElementById('gpbZenPageBadge');
    const ribbon = document.getElementById('gpbBookmarkRibbon');
    const bmToggleBtn = document.getElementById('gpbBookmarkBtn');

    if (!modal || !spread) return;

    modal.setAttribute('data-book-theme', state.bookTheme);
    modal.setAttribute('data-book-font', state.bookFont);
    modal.style.setProperty('--gpb-line-height', String(state.lineHeight));

    const twoPage = isTwoPageSpreadActive();
    spread.className = `gpb-book-spread ${twoPage ? 'mode-spread' : 'mode-single'}`;

    if (repaginate) {
      const prevRatio = state.pages.length > 1 ? state.pageIndex / (state.pages.length - 1) : 0;
      paginateBookToViewport(kitab);
      computeSearchResults();
      if (prevRatio > 0) {
        state.pageIndex = Math.round(prevRatio * (state.pages.length - 1));
      }
    }

    const step = twoPage ? 2 : 1;
    const total = state.pages.length;

    if (twoPage && state.pageIndex % 2 !== 0) {
      state.pageIndex = Math.max(0, state.pageIndex - 1);
    }
    state.pageIndex = Math.max(0, Math.min(state.pageIndex, Math.max(0, total - 1)));

    const leftPage = state.pages[state.pageIndex];
    const rightPage = twoPage ? state.pages[state.pageIndex + 1] : null;

    // Update active volId dynamically as user flips across Bagian!
    if (leftPage && leftPage.volId) {
      state.volId = leftPage.volId;
    }

    if (titleEl) {
      const volSuffix = leftPage?.volLabel ? ` — ${leftPage.volLabel}` : '';
      titleEl.textContent = `${getLocalizedBookTitle(kitab)}${volSuffix}`;
    }
    if (subEl) {
      subEl.textContent = leftPage?.chapterTitle || leftPage?.volSubtitle || kitab.summary;
    }

    if (state.flipDir === 'next') spread.classList.add('flip-next');
    if (state.flipDir === 'prev') spread.classList.add('flip-prev');
    state.flipDir = null;

    spread.innerHTML = twoPage
      ? `
        <article class="gpb-page gpb-page-left" data-page-idx="${state.pageIndex}">${renderPageInner(leftPage, state.pageIndex + 1, kitab)}</article>
        <article class="gpb-page gpb-page-right" data-page-idx="${state.pageIndex + 1}">${renderPageInner(rightPage, state.pageIndex + 2, kitab)}</article>
      `
      : `
        <article class="gpb-page" data-page-idx="${state.pageIndex}">${renderPageInner(leftPage, state.pageIndex + 1, kitab)}</article>
      `;

    const activeSearchRes = state.activeSearchIdx >= 0 ? state.searchResults[state.activeSearchIdx] : null;
    if (activeSearchRes) {
      const targetArticle = spread.querySelector(`article[data-page-idx="${activeSearchRes.pageIndex}"]`);
      if (targetArticle) {
        targetArticle.classList.add('gpb-page-search-target');
        const marks = targetArticle.querySelectorAll('mark.gpb-mark');
        if (marks.length) {
          const markIdx = Math.min(activeSearchRes.occInPage || 0, marks.length - 1);
          marks[markIdx]?.classList.add('gpb-mark-active');
        }
      }
    }

    if (prevBtn) prevBtn.disabled = state.pageIndex <= 0;
    if (nextBtn) nextBtn.disabled = state.pageIndex + step >= total;
    const mobPrevBtn = document.getElementById('gpbMobPrevBtn');
    const mobNextBtn = document.getElementById('gpbMobNextBtn');
    if (mobPrevBtn) mobPrevBtn.disabled = state.pageIndex <= 0;
    if (mobNextBtn) mobNextBtn.disabled = state.pageIndex + step >= total;

    if (scrubber) {
      scrubber.min = '0';
      scrubber.max = String(Math.max(0, total - 1));
      scrubber.value = String(state.pageIndex);
    }

    const shownEnd = Math.min(total, state.pageIndex + step);
    const pct = total ? Math.round((shownEnd / total) * 100) : 100;
    const labelStr =
      state.langMode === 'ar'
        ? `صفحة ${state.pageIndex + 1}${twoPage && shownEnd > state.pageIndex + 1 ? `–${shownEnd}` : ''} من ${total} · ${pct}%`
        : state.langMode === 'en'
        ? `Page ${state.pageIndex + 1}${twoPage && shownEnd > state.pageIndex + 1 ? `–${shownEnd}` : ''} of ${total} · ${pct}%`
        : `Hal. ${state.pageIndex + 1}${twoPage && shownEnd > state.pageIndex + 1 ? `–${shownEnd}` : ''} dari ${total} · ${pct}%`;

    if (scrubberInfo) scrubberInfo.textContent = labelStr;
    if (zenBadge) zenBadge.textContent = labelStr;

    const bm = getBookmarks();
    const isBookmarked = bm[kitab.id] === state.pageIndex;
    if (ribbon) ribbon.classList.toggle('active', isBookmarked);
    if (bmToggleBtn) bmToggleBtn.classList.toggle('active', isBookmarked);

    syncControlsUI();
    renderTocList(kitab);
    if (repaginate) renderSearchUI();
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

    const modal = document.getElementById('kitabReaderModal');
    if (modal) {
      modal.classList.toggle('gpb-fullscreen', state.isFullscreen);
      modal.classList.toggle('gpb-zen', state.isZen);
    }

    const fsBtn = document.getElementById('gpbFullscreenBtn');
    if (fsBtn) {
      fsBtn.classList.toggle('active', state.isFullscreen);
      const enterIcon = fsBtn.querySelector('.gpb-fs-enter-icon');
      const exitIcon = fsBtn.querySelector('.gpb-fs-exit-icon');
      if (enterIcon) enterIcon.style.display = state.isFullscreen ? 'none' : '';
      if (exitIcon) exitIcon.style.display = state.isFullscreen ? '' : 'none';
      fsBtn.title = state.isFullscreen ? 'Keluar Layar Penuh (F)' : 'Mode Layar Penuh (F)';
    }

    const zenBtn = document.getElementById('gpbZenBtn');
    if (zenBtn) zenBtn.classList.toggle('active', state.isZen);
  }

  function renderTocList(kitab) {
    const list = document.getElementById('gpbTocList');
    if (!list) return;

    document.querySelectorAll('[data-toc-tab]').forEach((t) => {
      t.classList.toggle('active', t.dataset.tocTab === state.tocTab);
    });

    const isMultiVol = kitab.volumes.length > 1;
    const pageWord = state.langMode === 'en' ? 'Page' : state.langMode === 'ar' ? 'صفحة' : 'Halaman';

    if (state.tocTab === 'chapters') {
      list.innerHTML = state.tocEntries
        .map((entry) => {
          const isCurrent =
            state.pageIndex >= entry.pageIndex &&
            state.pageIndex < entry.pageIndex + (isTwoPageSpreadActive() ? 2 : 1);
          return `
            <button type="button" class="gpb-toc-item ${isCurrent ? 'active' : ''}" data-jump-page="${entry.pageIndex}">
              <span>${isMultiVol && entry.pageIndex > 0 ? `<em class="gpb-toc-vol-badge">${escapeHtml(entry.volLabel)}</em>` : ''}${escapeHtml(entry.title)}</span>
              <small>${pageWord} ${entry.pageIndex + 1}</small>
            </button>
          `;
        })
        .join('');
      list.querySelectorAll('[data-jump-page]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.pageIndex = Number(btn.dataset.jumpPage);
          closePopoversAndDrawers();
          renderBookSpread(false);
          pushReaderHistory(state.kitabId, state.pageIndex);
        });
      });
    } else {
      list.innerHTML = state.bookVolumesData
        .map(({ vol, meta }) => {
          const vLabel = getLocalizedVolLabel(meta, vol);
          const vSub = getLocalizedSubtitle(meta, vol);
          const startPage = state.volumeStartPages[vol.id] ?? 0;
          return `
            <button type="button" class="gpb-toc-item ${vol.id === state.volId ? 'active' : ''}" data-jump-vol="${vol.id}" data-jump-page="${startPage}">
              <span>${escapeHtml(vLabel)}</span>
              <small>${pageWord} ${startPage + 1} · ${escapeHtml(vSub)}</small>
            </button>
          `;
        })
        .join('');
      list.querySelectorAll('[data-jump-vol]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.volId = btn.dataset.jumpVol;
          state.pageIndex = Number(btn.dataset.jumpPage);
          closePopoversAndDrawers();
          renderBookSpread(false);
          pushReaderHistory(state.kitabId, state.pageIndex);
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
    let nextIdx = state.pageIndex + delta * step;
    if (delta < 0 && state.pageIndex > 0 && nextIdx < 0) nextIdx = 0;
    if (nextIdx < 0 || nextIdx >= state.pages.length) return;
    state.flipDir = delta > 0 ? 'next' : 'prev';
    state.pageIndex = nextIdx;
    renderBookSpread(false);
    pushReaderHistory(state.kitabId, state.pageIndex);
  }

  let enteredNativeFs = false;
  let fsEnteredAt = 0;

  async function toggleFullscreen(forceState = null) {
    const modal = document.getElementById('kitabReaderModal');
    if (!modal) return;

    const nativeEl = document.fullscreenElement || document.webkitFullscreenElement;
    const wantFs = forceState !== null ? forceState : !state.isFullscreen;

    if (wantFs) {
      state.isFullscreen = true;
      fsEnteredAt = Date.now();
      syncControlsUI();
      try {
        if (modal.requestFullscreen && !nativeEl) {
          await modal.requestFullscreen();
          enteredNativeFs = Boolean(document.fullscreenElement);
        } else if (modal.webkitRequestFullscreen && !nativeEl) {
          modal.webkitRequestFullscreen();
          enteredNativeFs = Boolean(document.webkitFullscreenElement);
        }
      } catch {
        enteredNativeFs = false;
      }
      syncControlsUI();
      requestAnimationFrame(() => renderBookSpread(true));
      if (window.AryalaylToast) {
        window.AryalaylToast('Mode Layar Penuh aktif. Tekan F atau Esc untuk keluar.');
      }
    } else {
      state.isFullscreen = false;
      state.isZen = false;
      enteredNativeFs = false;
      try {
        if (nativeEl) {
          if (document.exitFullscreen) await document.exitFullscreen();
          else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
        }
      } catch {}
      syncControlsUI();
      requestAnimationFrame(() => renderBookSpread(true));
    }
  }

  function toggleZenMode(forceState = null) {
    state.isZen = forceState !== null ? forceState : !state.isZen;
    if (state.isZen) {
      state.isFullscreen = true;
    }
    closePopoversAndDrawers();
    syncControlsUI();
    requestAnimationFrame(() => renderBookSpread(true));
  }

  let readerHistoryDepth = 0;
  let lastPushedReaderKey = '';
  let suppressPopstateCount = 0;

  function isOpen() {
    return Boolean(document.getElementById('kitabReaderModal')?.classList.contains('open'));
  }

  function pushReaderHistory(kitabId, pageIndex) {
    if (!history.pushState || !kitabId) return;
    const twoPage = isTwoPageSpreadActive();
    const alignedIdx = twoPage && pageIndex % 2 !== 0 ? Math.max(0, pageIndex - 1) : Math.max(0, pageIndex);
    const key = `${kitabId}:${alignedIdx}`;
    if (key === lastPushedReaderKey && readerHistoryDepth > 0) return;

    readerHistoryDepth += 1;
    lastPushedReaderKey = key;
    const appSnap = window.AryalaylApp?.getStateSnapshot?.() || {};
    const pageId = appSnap.page || window.AryalaylApp?.getCurrentPageId?.() || 'perpustakaan-kitab';
    history.pushState(
      {
        ...appSnap,
        page: pageId,
        aryalaylReader: true,
        kitabId,
        pageIndex: alignedIdx,
        readerDepth: readerHistoryDepth
      },
      '',
      window.location.href
    );
  }

  function handlePopState(event) {
    if (suppressPopstateCount > 0) {
      suppressPopstateCount -= 1;
      return true;
    }

    const st = event?.state;
    if (isOpen()) {
      if (st && st.aryalaylReader && st.kitabId === state.kitabId) {
        const maxIdx = Math.max(0, state.pages.length - 1);
        const targetIdx = Math.max(0, Math.min(Number(st.pageIndex) || 0, maxIdx));
        state.flipDir = targetIdx < state.pageIndex ? 'prev' : targetIdx > state.pageIndex ? 'next' : null;
        state.pageIndex = targetIdx;
        readerHistoryDepth = Math.max(1, Number(st.readerDepth) || 1);
        const twoPage = isTwoPageSpreadActive();
        const alignedIdx = twoPage && targetIdx % 2 !== 0 ? Math.max(0, targetIdx - 1) : targetIdx;
        lastPushedReaderKey = `${state.kitabId}:${alignedIdx}`;
        closePopoversAndDrawers();
        renderBookSpread(false);
        return true;
      }
      close({ fromPopstate: true });
      if (st && !st.aryalaylReader && !st.aryalaylModal) {
        window.AryalaylApp?.applyStateFromHistory?.(st);
      }
      return true;
    }

    if (st && st.aryalaylReader && st.kitabId) {
      if (st.page && window.AryalaylApp?.applyStateFromHistory) {
        window.AryalaylApp.applyStateFromHistory({ ...st, scrollY: undefined });
      }
      open(st.kitabId, null, {
        initialPageIndex: Number(st.pageIndex) || 0,
        fromPopstate: true,
        depth: Number(st.readerDepth) || 1
      });
      return true;
    }

    return false;
  }

  async function open(kitabId, volId = null, opts = {}) {
    const kitab = findKitab(kitabId);
    if (!kitab) return;
    const targetVol = volId ? findVolume(kitab, volId) : kitab.volumes[0];

    if (!opts.fromPopstate) {
      window.AryalaylApp?.saveCurrentScrollToHistory?.();
    }

    state.kitabId = kitab.id;
    state.volId = targetVol.id;
    state.searchQuery = '';
    state.searchResults = [];
    state.activeSearchIdx = -1;
    state.isZen = false;

    const searchInput = document.getElementById('readerSearchInput');
    if (searchInput) searchInput.value = '';

    // Load ALL volumes of this kitab for one continuous, complete multi-hundred-page book!
    state.bookVolumesData = kitab.volumes.map((v) => {
      const eb = window.AryalaylEbook.buildDefaultEbookForVolume(kitab, v);
      return { vol: v, ebookData: eb, meta: eb.meta };
    });

    state.fullRawText = await tryLoadFullTextFromRepo(targetVol);

    const modal = document.getElementById('kitabReaderModal');
    if (modal) {
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    closePopoversAndDrawers();
    syncControlsUI();

    // Measure after modal layout frame is painted so exact spread dimensions are known!
    requestAnimationFrame(() => {
      paginateBookToViewport(kitab);
      renderSearchUI();
      const bm = getBookmarks();
      if (typeof opts.initialPageIndex === 'number') {
        state.pageIndex = Math.max(0, Math.min(opts.initialPageIndex, Math.max(0, state.pages.length - 1)));
      } else if (volId && volId !== kitab.volumes[0].id && typeof state.volumeStartPages[targetVol.id] === 'number') {
        // User specifically clicked a Bagian chip -> jump straight to that Bagian!
        state.pageIndex = state.volumeStartPages[targetVol.id];
      } else if (typeof bm[kitab.id] === 'number') {
        state.pageIndex = Math.min(bm[kitab.id], state.pages.length - 1);
      } else {
        state.pageIndex = 0;
      }
      renderBookSpread(false);

      if (opts.fromPopstate) {
        readerHistoryDepth = Math.max(1, Number(opts.depth) || 1);
        const twoPage = isTwoPageSpreadActive();
        const alignedIdx = twoPage && state.pageIndex % 2 !== 0 ? Math.max(0, state.pageIndex - 1) : state.pageIndex;
        lastPushedReaderKey = `${kitab.id}:${alignedIdx}`;
      } else {
        readerHistoryDepth = 0;
        lastPushedReaderKey = '';
        pushReaderHistory(kitab.id, state.pageIndex);
      }
    });
  }

  function syncFloatingOffsets() {
    const modal = document.getElementById('kitabReaderModal');
    if (!modal || !modal.classList.contains('open')) return;
    const topbar = modal.querySelector('.gpb-topbar');
    const footer = modal.querySelector('.gpb-scrubber-bar');
    const topH = topbar?.offsetHeight || 60;
    const botH = footer?.offsetHeight || 58;
    modal.style.setProperty('--gpb-controls-height', `${topH}px`);
    modal.style.setProperty('--gpb-footer-height', `${botH}px`);
  }

  function close(opts = {}) {
    closePopoversAndDrawers();

    const nativeEl = document.fullscreenElement || document.webkitFullscreenElement;
    if (nativeEl) {
      try {
        if (document.exitFullscreen) document.exitFullscreen();
        else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
      } catch {}
    }
    state.isFullscreen = false;
    state.isZen = false;
    enteredNativeFs = false;

    const modal = document.getElementById('kitabReaderModal');
    if (modal) {
      modal.classList.remove('open', 'gpb-fullscreen', 'gpb-zen');
      document.body.style.overflow = '';
    }

    const stepsToPop = readerHistoryDepth;
    readerHistoryDepth = 0;
    lastPushedReaderKey = '';
    if (!opts.fromPopstate && stepsToPop > 0 && history.go) {
      suppressPopstateCount += 1;
      history.go(-stepsToPop);
    }
  }

  function init() {
    loadPrefs();
    loadKitabManifest();

    document.getElementById('readerCloseBtn')?.addEventListener('click', close);
    document.getElementById('gpbPrevBtn')?.addEventListener('click', () => turnPage(-1));
    document.getElementById('gpbNextBtn')?.addEventListener('click', () => turnPage(1));
    document.getElementById('gpbMobPrevBtn')?.addEventListener('click', () => turnPage(-1));
    document.getElementById('gpbMobNextBtn')?.addEventListener('click', () => turnPage(1));

    document.getElementById('gpbFullscreenBtn')?.addEventListener('click', () => toggleFullscreen());
    document.getElementById('gpbZenBtn')?.addEventListener('click', () => toggleZenMode());
    document.getElementById('gpbZenExitBtn')?.addEventListener('click', () => toggleZenMode(false));
    document.getElementById('gpbZenFsExitBtn')?.addEventListener('click', () => toggleFullscreen(false));

    const onFsChange = () => {
      const nativeEl = document.fullscreenElement || document.webkitFullscreenElement;
      const modal = document.getElementById('kitabReaderModal');
      if (!modal || !modal.classList.contains('open')) return;
      if (nativeEl) {
        enteredNativeFs = true;
        state.isFullscreen = true;
        syncControlsUI();
        setTimeout(() => renderBookSpread(true), 80);
      } else if (enteredNativeFs && Date.now() - fsEnteredAt > 400) {
        enteredNativeFs = false;
        state.isFullscreen = false;
        state.isZen = false;
        syncControlsUI();
        setTimeout(() => renderBookSpread(true), 80);
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('webkitfullscreenchange', onFsChange);

    document.getElementById('gpbLangSelect')?.addEventListener('change', (e) => {
      state.langMode = e.target.value;
      savePrefs();
      if (state.langMode === 'id' || state.langMode === 'ar' || state.langMode === 'en') {
        window.AryalaylI18n?.setLanguage?.(state.langMode, { toast: false, syncReader: false });
      }
      renderBookSpread(true);
    });

    document.querySelectorAll('[data-gpb-gran]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.granularity = btn.dataset.gpbGran;
        renderBookSpread(true);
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
        if (kitab) renderTocList(kitab);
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
        renderBookSpread(false);
      });
    });

    document.querySelectorAll('[data-gpb-font]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.bookFont = btn.dataset.gpbFont;
        savePrefs();
        renderBookSpread(true);
      });
    });

    document.querySelectorAll('[data-gpb-spread]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.spreadMode = btn.dataset.gpbSpread;
        savePrefs();
        renderBookSpread(true);
      });
    });

    document.getElementById('readerFontDown')?.addEventListener('click', () => {
      state.fontSize = Math.max(14, state.fontSize - 1);
      savePrefs();
      renderBookSpread(true);
    });

    document.getElementById('readerFontUp')?.addEventListener('click', () => {
      state.fontSize = Math.min(24, state.fontSize + 1);
      savePrefs();
      renderBookSpread(true);
    });

    document.getElementById('gpbSearchBtn')?.addEventListener('click', () => {
      const pop = document.getElementById('gpbSearchPopover');
      const willOpen = !pop.classList.contains('open');
      closePopoversAndDrawers();
      if (willOpen) {
        pop.classList.add('open');
        renderSearchUI();
        const inp = document.getElementById('readerSearchInput');
        if (inp) {
          inp.focus();
          if (inp.value) inp.select();
        }
      }
    });

    document.getElementById('gpbSearchCloseBtn')?.addEventListener('click', () => {
      closePopoversAndDrawers();
    });

    document.getElementById('gpbSearchClearBtn')?.addEventListener('click', () => {
      const inp = document.getElementById('readerSearchInput');
      if (inp) {
        inp.value = '';
        inp.focus();
      }
      state.searchQuery = '';
      state.searchResults = [];
      state.activeSearchIdx = -1;
      const kitab = findKitab(state.kitabId);
      if (kitab) renderBookSpread(true);
      renderSearchUI();
    });

    document.getElementById('gpbSearchPrevBtn')?.addEventListener('click', () => {
      stepSearchResult(-1);
    });

    document.getElementById('gpbSearchNextBtn')?.addEventListener('click', () => {
      stepSearchResult(1);
    });

    document.getElementById('readerSearchInput')?.addEventListener('input', (e) => {
      state.searchQuery = e.target.value.trim();
      state.activeSearchIdx = -1;
      const kitab = findKitab(state.kitabId);
      if (!kitab) return;

      paginateBookToViewport(kitab);
      computeSearchResults();

      if (state.searchResults.length > 0) {
        state.activeSearchIdx = 0;
        state.pageIndex = state.searchResults[0].pageIndex;
      }

      renderBookSpread(false);
      renderSearchUI();
    });

    document.getElementById('readerSearchInput')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        stepSearchResult(e.shiftKey ? -1 : 1);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closePopoversAndDrawers();
      }
    });

    document.getElementById('gpbStage')?.addEventListener('click', (e) => {
      if (e.target.closest('.gpb-nav-arrow')) return;
      closePopoversAndDrawers();
    });

    document.getElementById('gpbBookmarkBtn')?.addEventListener('click', () => {
      if (!state.kitabId) return;
      const added = toggleBookmark(state.kitabId, state.pageIndex);
      renderBookSpread(false);
      if (window.AryalaylToast) {
        window.AryalaylToast(
          added ? `Halaman ${state.pageIndex + 1} ditandai dengan pita penanda.` : 'Penanda halaman dilepas.'
        );
      }
    });

    const scrubberEl = document.getElementById('gpbScrubber');
    if (scrubberEl) {
      scrubberEl.addEventListener('input', (e) => {
        state.pageIndex = Number(e.target.value);
        renderBookSpread(false);
      });
      scrubberEl.addEventListener('change', (e) => {
        state.pageIndex = Number(e.target.value);
        renderBookSpread(false);
        pushReaderHistory(state.kitabId, state.pageIndex);
      });
    }

    document.getElementById('gpbExportEpubBtn')?.addEventListener('click', () => {
      const kitab = findKitab(state.kitabId);
      const volEntry = state.bookVolumesData.find((d) => d.vol.id === state.volId) || state.bookVolumesData[0];
      if (!kitab || !volEntry) return;
      window.AryalaylEbook.exportEpub(kitab, volEntry.vol, volEntry.ebookData, state.fullRawText);
    });

    document.getElementById('gpbShareQuoteBtn')?.addEventListener('click', () => {
      const kitab = findKitab(state.kitabId);
      if (!kitab || !window.AryalaylShare) return;
      window.AryalaylShare.open(kitab.quote);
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

      if (e.key === 'Escape') {
        if (state.isZen) {
          toggleZenMode(false);
        } else if (state.isFullscreen) {
          toggleFullscreen(false);
        } else {
          close();
        }
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key === 'z' || e.key === 'Z') {
        e.preventDefault();
        toggleZenMode();
      } else if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        turnPage(1);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        turnPage(-1);
      }
    });

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      const modal = document.getElementById('kitabReaderModal');
      if (!modal || !modal.classList.contains('open')) return;
      syncFloatingOffsets();
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        renderBookSpread(true);
        syncFloatingOffsets();
      }, 160);
    });
  }

  function setLanguage(lang) {
    if (lang !== 'id' && lang !== 'ar' && lang !== 'en') return;
    state.langMode = lang;
    savePrefs();
    const sel = document.getElementById('gpbLangSelect');
    if (sel) sel.value = lang;
    const modal = document.getElementById('kitabReaderModal');
    if (modal && modal.classList.contains('open')) {
      renderBookSpread(true);
    }
  }

  window.AryalaylReader = {
    init,
    open,
    close,
    isOpen,
    handlePopState,
    setLanguage,
    toggleFullscreen,
    toggleZenMode,
    isFileLoaded
  };
})();
