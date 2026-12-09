/* ==========================================================================
   ARYALAYL — Google Play Books–Style Digital E-Book Reader (True Pagination)
   - ZERO SCROLLBAR di dalam halaman buku (overflow: hidden)
   - Bab panjang mengalir otomatis lintas banyak halaman (TIDAK 1 bab = 1 hal!)
   - Ilustrasi manuskrip klasik berbingkai terintegrasi di dalam halaman buku
   - Default 1 bahasa bersih (Bahasa Indonesia) + Dropdown Bahasa (ID/AR/EN/3B)
   - Re-paginasi otomatis real-time saat ubah ukuran huruf, bahasa, atau ukuran layar
   ========================================================================== */

(function () {
  const BOOKMARK_KEY = 'aryalayl_gpb_bookmarks_v5';
  const PREFS_KEY = 'aryalayl_gpb_prefs_v3';

  const fetchedBooks = new Map();
  const manifestAvailableFiles = new Set();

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
    pageIndex: 0,
    tocTab: 'chapters',
    searchQuery: '',
    flipDir: null,
    bookMeta: null,
    ebookData: null,
    fullRawText: null,
    pages: [], // dynamically measured zero-scroll pages: [{ type, chapterTitle, audioText, audioLang, html }]
    tocEntries: [] // [{ title, pageIndex }]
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

  function splitLongParagraphToChunks(text, maxChars) {
    if (!text || text.length <= maxChars) return [text];
    const sentences = text.split(/(?<=[.!?؟۔؛])\s+/);
    const chunks = [];
    let buf = '';
    for (const s of sentences) {
      if (buf && (buf.length + s.length + 1) > maxChars) {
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

  function getLocalizedVolLabel(vol) {
    return pickLoc(state.bookMeta?.volLabel, vol.label);
  }

  function getLocalizedPeriod(vol) {
    return pickLoc(state.bookMeta?.period, vol.period);
  }

  function getLocalizedSubtitle(vol) {
    return pickLoc(state.bookMeta?.subtitle, vol.subtitle);
  }

  /**
   * Build flat stream of flowable blocks (headings, framed illustrations, paragraphs, sentences, word chunks)
   */
  function buildFlowBlocks(kitab, vol) {
    const blocks = [];
    const isAr = state.langMode === 'ar';
    const volLabel = getLocalizedVolLabel(vol);
    const isSingleLang = state.langMode !== 'all';
    const showAr = state.langMode === 'all' || state.langMode === 'ar';
    const showId = state.langMode === 'all' || state.langMode === 'id';
    const showEn = state.langMode === 'all' || state.langMode === 'en';

    const maxParaChars = window.innerWidth < 760 ? 340 : 480;

    (state.ebookData?.paragraphs || []).forEach((p, chapterIdx) => {
      const chTitle = pickLoc(p.title);
      const audioText =
        state.langMode === 'ar' ? p.ar : state.langMode === 'en' ? p.en : p.id;
      const audioLang =
        state.langMode === 'ar' ? 'ar-SA' : state.langMode === 'en' ? 'en-US' : 'id-ID';

      const subLabel =
        state.langMode === 'ar'
          ? `${volLabel} · ${state.granularity === 'word' ? 'شرح لفظي' : state.granularity === 'sentence' ? 'جملة بجملة' : 'قراءة الكتاب'}`
          : state.langMode === 'en'
          ? `${volLabel} · ${state.granularity === 'word' ? 'Word by Word' : state.granularity === 'sentence' ? 'Sentence by Sentence' : 'Book Reading'}`
          : `${volLabel} · ${state.granularity === 'word' ? 'Per Kata (Lafzhiyah)' : state.granularity === 'sentence' ? 'Per Kalimat' : 'Tampilan Buku'}`;

      blocks.push({
        kind: 'heading',
        chapterTitle: chTitle,
        audioText,
        audioLang,
        keepWithNext: true,
        html: `
          <h4 class="book-subhead">${escapeHtml(subLabel)}</h4>
          <h2 class="book-chapter-title ${isAr ? 'arabic' : ''}">${escapeHtml(chTitle)}</h2>
        `
      });

      // Framed classical manuscript illustration plate if this chapter has one!
      if (p.plate && p.plate.src) {
        const cap = pickLoc(p.plate.caption, '');
        blocks.push({
          kind: 'plate',
          chapterTitle: chTitle,
          audioText,
          audioLang,
          estimatedHeight: window.innerWidth < 960 ? 225 : 285,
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
                chapterTitle: chTitle,
                audioText: piece,
                audioLang,
                html: `<p class="${cls}" style="font-size:${fSize}px;">${highlightText(piece, state.searchQuery)}</p>`
              });
            });
          });
        } else {
          // 3 Bahasa (Paralel) — flow paragraph by paragraph cleanly across pages
          const arList = p.arParagraphs || [p.ar];
          const idList = p.idParagraphs || [p.id];
          const enList = p.enParagraphs || [p.en];
          const count = Math.max(arList.length, idList.length, enList.length);

          for (let i = 0; i < count; i++) {
            blocks.push({
              kind: 'para',
              chapterTitle: chTitle,
              audioText: idList[i] || arList[i] || '',
              audioLang: 'id-ID',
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
            chapterTitle: chTitle,
            audioText: state.langMode === 'ar' ? s.ar : state.langMode === 'en' ? s.en : s.id,
            audioLang,
            html: `
              <div class="sentence-item" style="margin-bottom:0.65rem;">
                <div class="sentence-head">
                  <span class="sentence-num">${isAr ? `الجملة ${i + 1}` : state.langMode === 'en' ? `Sentence ${i + 1}` : `Kalimat ${i + 1}`}</span>
                  <div class="ebook-audio-actions">
                    ${showAr ? `<button type="button" class="ebook-mini-btn" data-speak-text="${escapeHtml(s.ar)}" data-speak-lang="ar-SA">🔊 AR</button>` : ''}
                    ${showId ? `<button type="button" class="ebook-mini-btn" data-speak-text="${escapeHtml(s.id)}" data-speak-lang="id-ID">🔊 ID</button>` : ''}
                    ${showEn ? `<button type="button" class="ebook-mini-btn" data-speak-text="${escapeHtml(s.en)}" data-speak-lang="en-US">🔊 EN</button>` : ''}
                  </div>
                </div>
                ${showAr ? `<p class="arabic sentence-ar" style="font-size:${state.fontSize + 3}px;">${highlightText(s.ar, state.searchQuery)}</p>` : ''}
                ${showId ? `<p class="sentence-id" style="font-size:${state.fontSize}px;">${!isSingleLang ? '<strong>ID:</strong> ' : ''}${highlightText(s.id, state.searchQuery)}</p>` : ''}
                ${showEn ? `<p class="sentence-en" style="font-size:${Math.max(14, state.fontSize - 1)}px;">${!isSingleLang ? '<strong>EN:</strong> ' : ''}${highlightText(s.en, state.searchQuery)}</p>` : ''}
              </div>
            `
          });
        });
      } else {
        // Per Kata (Lafzhiyah) — group into tidy 6-word grid rows so they paginate with zero scroll!
        const words = p.words || [];
        const chunkSize = window.innerWidth < 760 ? 4 : 6;
        for (let i = 0; i < words.length; i += chunkSize) {
          const slice = words.slice(i, i + chunkSize);
          blocks.push({
            kind: 'word-row',
            chapterTitle: chTitle,
            audioText: p.ar,
            audioLang: 'ar-SA',
            html: `
              <div class="word-by-word-grid" dir="rtl" style="margin-bottom:0.6rem;">
                ${slice
                  .map(
                    (w, offset) => `
                  <button type="button" class="wbw-tile ${w.verified ? 'verified' : ''}" data-speak-text="${escapeHtml(w.ar)}" data-speak-lang="ar-SA">
                    <span class="wbw-index">${i + offset + 1}</span>
                    <span class="wbw-ar arabic">${escapeHtml(w.ar)}</span>
                    <span class="wbw-tr" dir="ltr">${escapeHtml(w.translit)}</span>
                    ${state.langMode === 'id' || state.langMode === 'all' ? `<span class="wbw-id" dir="ltr">${escapeHtml(w.id)}</span>` : ''}
                    ${state.langMode === 'en' || state.langMode === 'all' ? `<span class="wbw-en" dir="ltr">${escapeHtml(w.en)}</span>` : ''}
                  </button>
                `
                  )
                  .join('')}
              </div>
            `
          });
        }
      }
    });

    // Append full-text paragraphs if synced into kitab-pdf/
    if (state.fullRawText && state.fullRawText.length) {
      const fullTitle =
        state.langMode === 'ar'
          ? 'النص الكامل للكتاب'
          : state.langMode === 'en'
          ? 'Complete Book Text'
          : 'Naskah Lengkap Kitab';
      blocks.push({
        kind: 'heading',
        chapterTitle: fullTitle,
        audioText: state.fullRawText[0],
        audioLang: kitab.defaultRtl ? 'ar-SA' : 'id-ID',
        keepWithNext: true,
        html: `<h4 class="book-subhead">${escapeHtml(volLabel)}</h4><h2 class="book-chapter-title">${escapeHtml(fullTitle)}</h2>`
      });

      const isRtlFull = Boolean(kitab.defaultRtl);
      state.fullRawText.slice(0, 600).forEach((paraTxt) => {
        splitLongParagraphToChunks(paraTxt, maxParaChars).forEach((piece) => {
          blocks.push({
            kind: 'para',
            chapterTitle: fullTitle,
            audioText: piece,
            audioLang: isRtlFull ? 'ar-SA' : 'id-ID',
            html: `<p class="${isRtlFull ? 'gpb-prose-ar' : 'gpb-prose-latin gpb-book-indent'}" style="font-size:${state.fontSize}px;">${highlightText(piece, state.searchQuery)}</p>`
          });
        });
      });
    }

    return blocks;
  }

  /**
   * Measure the live exact inner page dimensions & pack flow blocks into ZERO-SCROLL book pages!
   */
  function paginateBookToViewport(kitab, vol) {
    const spread = document.getElementById('gpbBookSpread');
    const twoPage = isTwoPageSpreadActive();

    // Compute exact inner content width & height of one page inside the open spread
    const spreadRect = spread ? spread.getBoundingClientRect() : { width: 1080, height: 600 };
    const singlePageW = twoPage ? spreadRect.width / 2 : spreadRect.width;
    const horizPad = window.innerWidth < 960 ? 44 : 98;
    const vertChrome = window.innerWidth < 960 ? 126 : 154; // generous safety buffer for zero overflow
    const contentW = Math.max(240, singlePageW - horizPad);
    const availableH = Math.max(220, spreadRect.height - vertChrome);

    // Offscreen measurer inheriting exact reader typography & theme rules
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

    // Page 0: Cover / Title Page
    const coverTitle =
      state.langMode === 'ar' ? 'صفحة الغلاف' : state.langMode === 'en' ? 'Title Page' : 'Halaman Sampul';
    pages.push({
      type: 'cover',
      chapterTitle: coverTitle
    });
    tocEntries.push({ title: coverTitle, pageIndex: 0 });

    const blocks = buildFlowBlocks(kitab, vol);
    let currentBlocks = [];
    let currentHtml = '';
    let currentChapter = '';
    let currentAudio = { text: '', lang: 'id-ID' };

    const flushPage = () => {
      if (!currentBlocks.length) return;
      pages.push({
        type: 'flow',
        chapterTitle: currentChapter,
        audioText: currentAudio.text,
        audioLang: currentAudio.lang,
        html: currentHtml
      });
      currentBlocks = [];
      currentHtml = '';
    };

    const plateMeasureHeight = window.innerWidth < 960 ? 208 : 244;
    const measureHeight = (htmlStr) => {
      // Replace <img> plates with fixed-height placeholders during measurement so browser never aborts image fetches
      const safeHtml = htmlStr.replace(
        /<figure class="gpb-book-plate">[\s\S]*?<\/figure>/g,
        `<div style="height:${plateMeasureHeight}px;margin:0.35rem 0 0.85rem;"></div>`
      );
      sandbox.innerHTML = safeHtml;
      return sandbox.scrollHeight;
    };

    for (let i = 0; i < blocks.length; i++) {
      const blk = blocks[i];
      const nextBlk = blocks[i + 1];

      // Prevent orphan chapter heading: check if heading + first body block fits on current page
      if (blk.keepWithNext && nextBlk && currentBlocks.length > 0) {
        const testWithNext = `${currentHtml}${blk.html}${nextBlk.html}`;
        if (measureHeight(testWithNext) > availableH) {
          flushPage();
        }
      }

      const candidateHtml = `${currentHtml}${blk.html}`;
      const measuredH = measureHeight(candidateHtml);

      if (measuredH > availableH && currentBlocks.length > 0) {
        flushPage();
        currentBlocks.push(blk);
        currentHtml = blk.html;
        currentChapter = blk.chapterTitle;
        currentAudio = { text: blk.audioText, lang: blk.audioLang };
      } else {
        currentBlocks.push(blk);
        currentHtml = candidateHtml;
        if (!currentChapter) currentChapter = blk.chapterTitle;
        if (!currentAudio.text) currentAudio = { text: blk.audioText, lang: blk.audioLang };
      }

      // Record exact page index where each new chapter heading lands!
      if (blk.kind === 'heading') {
        tocEntries.push({
          title: blk.chapterTitle,
          pageIndex: pages.length // index of the page currently being built
        });
        currentChapter = blk.chapterTitle;
        currentAudio = { text: blk.audioText, lang: blk.audioLang };
      }
    }

    flushPage();
    sandbox.innerHTML = '';

    state.pages = pages;
    state.tocEntries = tocEntries;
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
          ? 'طبعة رقمية مصورة — مكتبة أرياليل'
          : state.langMode === 'en'
          ? 'Illustrated Digital Edition — Aryalayl Library'
          : state.langMode === 'all'
          ? 'Edisi Belajar 3 Bahasa (العربية · Indonesia · English)'
          : 'Edisi Buku Digital Berilustrasi — Aryalayl';
      const coverPlate = state.bookMeta?.coverPlate;

      return `
        <div class="gpb-page-running-head" ${dirAttr}><span>${escapeHtml(editionNote)}</span><span>@aryalayl</span></div>
        <div class="gpb-page-content">
          <div class="gpb-cover-page" ${dirAttr}>
            ${
              coverPlate
                ? `<figure class="gpb-book-plate plate-cover" style="width:86%;margin:0 0 0.8rem;"><img src="${escapeHtml(coverPlate.src)}" alt="${escapeHtml(pickLoc(coverPlate.caption))}" /></figure>`
                : '<div class="gpb-cover-ornament">❖</div>'
            }
            <div class="gpb-cover-arabic arabic" style="font-size:1.75rem;">${escapeHtml(kitab.arabicTitle)}</div>
            ${!isAr ? `<h2 class="gpb-cover-title" style="font-size:1.75rem;">${escapeHtml(kitab.title)}</h2>` : ''}
            <span class="gpb-cover-vol">${escapeHtml(volLabel)} · ${escapeHtml(getLocalizedPeriod(vol))}</span>
            <p class="gpb-cover-subtitle" style="margin-bottom:0.75rem;font-size:0.88rem;">${escapeHtml(getLocalizedSubtitle(vol))}</p>
            <div class="gpb-cover-author">
              <strong>${escapeHtml(kitab.author)}</strong>
            </div>
          </div>
        </div>
        <div class="gpb-page-footer" ${dirAttr}><span>${escapeHtml(vol.cleanFileName || vol.fileName)}</span><span>${pageNumber}</span></div>
      `;
    }

    const audioLabel =
      state.langMode === 'ar' ? '🔊 استماع' : state.langMode === 'en' ? '🔊 Listen' : '🔊 Dengarkan';

    return `
      <div class="gpb-page-running-head" ${dirAttr}>
        <span>${escapeHtml(bookTitle)} · ${escapeHtml(volLabel)}</span>
        ${
          pageObj.audioText
            ? `<button type="button" class="ebook-mini-btn" data-speak-text="${escapeHtml(pageObj.audioText)}" data-speak-lang="${pageObj.audioLang || 'id-ID'}">${audioLabel}</button>`
            : ''
        }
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

    const twoPage = isTwoPageSpreadActive();
    spread.className = `gpb-book-spread ${twoPage ? 'mode-spread' : 'mode-single'}`;

    if (repaginate) {
      const prevRatio = state.pages.length > 1 ? state.pageIndex / (state.pages.length - 1) : 0;
      paginateBookToViewport(kitab, vol);
      if (prevRatio > 0) {
        state.pageIndex = Math.round(prevRatio * (state.pages.length - 1));
      }
    }

    if (titleEl) titleEl.textContent = `${getLocalizedBookTitle(kitab)} — ${getLocalizedVolLabel(vol)}`;
    if (subEl) subEl.textContent = getLocalizedSubtitle(vol);

    const step = twoPage ? 2 : 1;
    const total = state.pages.length;

    if (twoPage && state.pageIndex % 2 !== 0) {
      state.pageIndex = Math.max(0, state.pageIndex - 1);
    }
    state.pageIndex = Math.max(0, Math.min(state.pageIndex, Math.max(0, total - 1)));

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
          ? `صفحة ${state.pageIndex + 1}${twoPage && shownEnd > state.pageIndex + 1 ? `–${shownEnd}` : ''} من ${total} · ${pct}%`
          : state.langMode === 'en'
          ? `Page ${state.pageIndex + 1}${twoPage && shownEnd > state.pageIndex + 1 ? `–${shownEnd}` : ''} of ${total} · ${pct}%`
          : `Hal. ${state.pageIndex + 1}${twoPage && shownEnd > state.pageIndex + 1 ? `–${shownEnd}` : ''} dari ${total} · ${pct}%`;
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
      list.innerHTML = state.tocEntries
        .map(
          (entry) => `
        <button type="button" class="gpb-toc-item ${entry.pageIndex === state.pageIndex ? 'active' : ''}" data-jump-page="${entry.pageIndex}">
          <span>${escapeHtml(entry.title)}</span>
          <small>${state.langMode === 'en' ? 'Page' : state.langMode === 'ar' ? 'صفحة' : 'Halaman'} ${entry.pageIndex + 1}</small>
        </button>
      `
        )
        .join('');
      list.querySelectorAll('[data-jump-page]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.pageIndex = Number(btn.dataset.jumpPage);
          closePopoversAndDrawers();
          renderBookSpread(false);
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
    renderBookSpread(false);
  }

  async function open(kitabId, volId = null) {
    const kitab = findKitab(kitabId);
    if (!kitab) return;
    const vol = volId ? findVolume(kitab, volId) : kitab.volumes[0];

    state.kitabId = kitab.id;
    state.volId = vol.id;
    state.searchQuery = '';
    state.ebookData = window.AryalaylEbook.buildDefaultEbookForVolume(kitab, vol);
    state.bookMeta = state.ebookData.meta;
    state.fullRawText = await tryLoadFullTextFromRepo(vol);

    const modal = document.getElementById('kitabReaderModal');
    if (modal) {
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    closePopoversAndDrawers();

    // Measure after modal layout frame is painted so exact box dimensions are known!
    requestAnimationFrame(() => {
      paginateBookToViewport(kitab, vol);
      const bm = getBookmarks();
      state.pageIndex = typeof bm[vol.id] === 'number' ? Math.min(bm[vol.id], state.pages.length - 1) : 0;
      renderBookSpread(false);
    });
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

    document.getElementById('gpbLangSelect')?.addEventListener('change', (e) => {
      state.langMode = e.target.value;
      savePrefs();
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
        document.getElementById('readerSearchInput')?.focus();
      }
    });

    document.getElementById('readerSearchInput')?.addEventListener('input', (e) => {
      state.searchQuery = e.target.value.trim();
      renderBookSpread(true);
      if (state.searchQuery.length >= 2) {
        const q = state.searchQuery.toLowerCase();
        const foundIdx = state.pages.findIndex((pg) => (pg.html || '').toLowerCase().includes(q));
        if (foundIdx >= 0) {
          state.pageIndex = foundIdx;
          renderBookSpread(false);
        }
      }
    });

    document.getElementById('gpbBookmarkBtn')?.addEventListener('click', () => {
      if (!state.volId) return;
      const added = toggleBookmark(state.volId, state.pageIndex);
      renderBookSpread(false);
      if (window.AryalaylToast) {
        window.AryalaylToast(
          added ? `Halaman ${state.pageIndex + 1} ditandai dengan pita penanda.` : 'Penanda halaman dilepas.'
        );
      }
    });

    document.getElementById('gpbScrubber')?.addEventListener('input', (e) => {
      state.pageIndex = Number(e.target.value);
      renderBookSpread(false);
    });

    document.getElementById('gpbExportEpubBtn')?.addEventListener('click', () => {
      const kitab = findKitab(state.kitabId);
      const vol = findVolume(kitab, state.volId);
      if (!kitab || !vol) return;
      window.AryalaylEbook.exportEpub(kitab, vol, state.ebookData, state.fullRawText);
    });

    document.getElementById('gpbShareQuoteBtn')?.addEventListener('click', () => {
      const kitab = findKitab(state.kitabId);
      const vol = findVolume(kitab, state.volId);
      if (!kitab || !vol || !window.AryalaylShare) return;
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
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') {
        e.preventDefault();
        turnPage(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        turnPage(-1);
      }
    });

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      const modal = document.getElementById('kitabReaderModal');
      if (!modal || !modal.classList.contains('open')) return;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => renderBookSpread(true), 160);
    });
  }

  window.AryalaylReader = {
    init,
    open,
    close,
    isFileLoaded
  };
})();
