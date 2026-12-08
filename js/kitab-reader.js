/* ==========================================================================
   ARYALAYL — Pembaca Kitab & E-Book 3 Bahasa (Arab · Indonesia · English)
   Fitur:
   1) Mode E-Book 3 Bahasa:
      - Terjemahan Per Paragraf (Parallel AR · ID · EN)
      - Terjemahan Per Kalimat (Interlinear + Audio TTS per bahasa)
      - Terjemahan Per Kata / Lafzhiyah (Kartu kata interaktif + Transliterasi)
      - Ekspor E-Book .EPUB (EPUB 3.0) & .HTML Offline
   2) Mode Naskah Asli (25 berkas kitab-pdf/ bernama rapi sesuai judul kitab):
      - Auto-fetch kitab-pdf/<cleanFileName> (dan fallback <sourceFileName>)
      - Drag-and-drop / pilih berkas lokal _djvu.html (mencocokkan nama asli maupun baru)
      - Terjemahkan halaman penuh langsung ke Mode E-Book 3 Bahasa!
   ========================================================================== */

(function () {
  const CHARS_PER_PAGE = 2600;
  const BOOKMARK_KEY = 'aryalayl_kitab_bookmarks_v2';

  const loadedFiles = new Map();
  const manifestAvailableFiles = new Set();
  const liveTranslatedPages = new Map(); // key: `${vol.id}|${page}` -> trilingual ebookData

  const state = {
    kitabId: null,
    volId: null,
    viewMode: 'ebook', // 'ebook' | 'naskah'
    granularity: 'paragraph', // 'paragraph' | 'sentence' | 'word'
    langs: { ar: true, id: true, en: true },
    page: 0,
    fontSize: 18,
    theme: 'night', // 'night' | 'sepia' | 'light'
    rtl: false,
    searchQuery: '',
    searchMatches: [],
    translatingPage: false
  };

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
      updateLocalSyncBadge();
      if (window.AryalaylApp && window.AryalaylApp.refreshKitabIndicators) {
        window.AryalaylApp.refreshKitabIndicators();
      }
    } catch {}
  }

  function getBookmarks() {
    try {
      return JSON.parse(localStorage.getItem(BOOKMARK_KEY) || '{}');
    } catch {
      return {};
    }
  }

  function saveBookmark(volId, page) {
    const bm = getBookmarks();
    bm[volId] = { page, updatedAt: new Date().toISOString() };
    localStorage.setItem(BOOKMARK_KEY, JSON.stringify(bm));
  }

  function findKitab(kitabId) {
    return (window.ARYALAYL_KITAB || []).find((k) => k.id === kitabId);
  }

  function findVolume(kitab, volId) {
    if (!kitab) return null;
    return kitab.volumes.find((v) => v.id === volId) || kitab.volumes[0];
  }

  function getVolumeLoadedEntry(vol) {
    if (!vol) return null;
    return (
      loadedFiles.get(vol.cleanFileName || vol.fileName) ||
      loadedFiles.get(vol.sourceFileName) ||
      null
    );
  }

  function isFileLoaded(fileName, sourceFileName = null) {
    return (
      loadedFiles.has(fileName) ||
      manifestAvailableFiles.has(fileName) ||
      (sourceFileName && (loadedFiles.has(sourceFileName) || manifestAvailableFiles.has(sourceFileName)))
    );
  }

  function parseDjvuHtmlToPages(rawHtml) {
    let text = '';
    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(rawHtml, 'text/html');
      doc.querySelectorAll('script, style, noscript, iframe, nav, header').forEach((n) => n.remove());
      const pre = doc.querySelector('pre');
      if (pre && pre.textContent.trim().length > 200) {
        text = pre.textContent;
      } else if (doc.body) {
        text = doc.body.innerText || doc.body.textContent || '';
      }
    } catch {
      text = rawHtml.replace(/<[^>]+>/g, '\n');
    }

    const cleaned = text
      .replace(/\r\n/g, '\n')
      .replace(/\n{3,}/g, '\n\n')
      .replace(/[ \t]{2,}/g, ' ')
      .trim();

    if (!cleaned) return ['Berkas berhasil dimuat, tetapi tidak ditemukan teks yang dapat dibaca.'];

    const paragraphs = cleaned.split(/\n\n+/);
    const pages = [];
    let buffer = '';

    for (const para of paragraphs) {
      const trimmed = para.trim();
      if (!trimmed) continue;
      if (buffer.length + trimmed.length + 2 > CHARS_PER_PAGE && buffer.length > 400) {
        pages.push(buffer.trim());
        buffer = trimmed;
      } else {
        buffer = buffer ? `${buffer}\n\n${trimmed}` : trimmed;
      }
    }
    if (buffer.trim()) pages.push(buffer.trim());
    return pages.length ? pages : [cleaned];
  }

  async function fetchSingleCandidate(candidateName) {
    if (!candidateName) return null;
    const encodedPath = `kitab-pdf/${encodeURIComponent(candidateName)}`;
    try {
      const resp = await fetch(encodedPath, { cache: 'no-store' });
      if (!resp.ok) return null;
      const rawText = await resp.text();
      if (!rawText || rawText.length < 120) return null;
      if (rawText.includes('id="aryalayl-app-root"')) return null;
      return {
        fileName: candidateName,
        pages: parseDjvuHtmlToPages(rawText),
        source: 'kitab-pdf',
        totalChars: rawText.length
      };
    } catch {
      return null;
    }
  }

  async function tryFetchFromKitabPdf(vol) {
    const existing = getVolumeLoadedEntry(vol);
    if (existing) return existing;

    const cleanName = vol.cleanFileName || vol.fileName;
    let entry = await fetchSingleCandidate(cleanName);
    if (!entry && vol.sourceFileName && vol.sourceFileName !== cleanName) {
      entry = await fetchSingleCandidate(vol.sourceFileName);
    }
    if (entry) {
      loadedFiles.set(cleanName, entry);
      updateLocalSyncBadge();
    }
    return entry;
  }

  async function ingestLocalFiles(fileList) {
    const files = Array.from(fileList || []);
    if (!files.length) return 0;

    const allVolumes = [];
    (window.ARYALAYL_KITAB || []).forEach((k) => {
      k.volumes.forEach((v) => allVolumes.push({ kitab: k, vol: v }));
    });

    let matchedCount = 0;

    for (const file of files) {
      const rawText = await file.text();
      const pages = parseDjvuHtmlToPages(rawText);
      const normUpload = file.name.normalize('NFC').toLowerCase().trim();

      let match = allVolumes.find((item) => {
        const c1 = (item.vol.cleanFileName || item.vol.fileName || '').normalize('NFC').toLowerCase().trim();
        const c2 = (item.vol.sourceFileName || '').normalize('NFC').toLowerCase().trim();
        return normUpload === c1 || normUpload === c2;
      });

      if (!match && files.length === 1 && state.kitabId && state.volId) {
        const k = findKitab(state.kitabId);
        const v = findVolume(k, state.volId);
        if (k && v) match = { kitab: k, vol: v };
      }

      const key = match ? match.vol.cleanFileName || match.vol.fileName : file.name;
      loadedFiles.set(key, {
        fileName: key,
        pages,
        source: 'local-upload',
        totalChars: rawText.length
      });
      matchedCount++;
    }

    updateLocalSyncBadge();
    if (window.AryalaylApp && window.AryalaylApp.refreshKitabIndicators) {
      window.AryalaylApp.refreshKitabIndicators();
    }

    const modal = document.getElementById('kitabReaderModal');
    if (modal && modal.classList.contains('open')) {
      state.page = 0;
      state.viewMode = 'naskah';
      renderReaderContent();
    }

    if (window.AryalaylToast) {
      window.AryalaylToast(`${matchedCount} berkas kitab berhasil dimuat & siap diterjemahkan (AR · ID · EN).`);
    }
    return matchedCount;
  }

  function updateLocalSyncBadge() {
    const badge = document.getElementById('localSyncBadge');
    if (!badge) return;
    let count = 0;
    (window.ARYALAYL_KITAB || []).forEach((k) => {
      k.volumes.forEach((v) => {
        if (isFileLoaded(v.cleanFileName || v.fileName, v.sourceFileName)) count++;
      });
    });
    badge.textContent =
      count > 0
        ? `${count} / 25 Berkas Naskah Penuh Terhubung · E-Book 3 Bahasa Aktif`
        : '25 Jilid E-Book 3 Bahasa Siap Baca · Siap Sinkronisasi Naskah';
  }

  function escapeHtml(str) {
    return (str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function highlightQuery(text, query) {
    const safe = escapeHtml(text);
    if (!query || query.trim().length < 2) return safe;
    const escapedQ = query.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(${escapedQ})`, 'gi');
    return safe.replace(regex, '<mark style="background:#e5c98f;color:#0b1c22;padding:0 2px;border-radius:3px;">$1</mark>');
  }

  function renderSidebar(kitab, activeVol) {
    const list = document.getElementById('readerVolList');
    if (!list || !kitab) return;

    list.innerHTML = kitab.volumes
      .map((v) => {
        const loaded = isFileLoaded(v.cleanFileName || v.fileName, v.sourceFileName);
        return `
          <button type="button" class="reader-vol-btn ${v.id === activeVol.id ? 'active' : ''}" data-vol="${v.id}">
            <span>${v.label}${loaded ? ' · Naskah ✓' : ' · E-Book 3B'}</span>
            <small>${v.subtitle}</small>
          </button>
        `;
      })
      .join('');

    list.querySelectorAll('.reader-vol-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchVolume(btn.dataset.vol));
    });
  }

  function renderEbookControlsBar(kitab, vol, loadedEntry) {
    const hasLiveTr = liveTranslatedPages.has(`${vol.id}|${state.page}`);
    return `
      <div class="ebook-mode-bar">
        <div class="ebook-tab-row">
          <button type="button" class="ebook-tab-btn ${state.viewMode === 'ebook' ? 'active' : ''}" data-view-mode="ebook">
            📖 E-Book 3 Bahasa (AR · ID · EN)
          </button>
          <button type="button" class="ebook-tab-btn ${state.viewMode === 'naskah' ? 'active' : ''}" data-view-mode="naskah">
            📜 Naskah Asli (${escapeHtml(vol.cleanFileName || vol.fileName)})
          </button>
        </div>

        <div class="ebook-export-row">
          <button type="button" class="btn-ghost-gold" id="readerExportEpubBtn" title="Unduh E-Book standar EPUB 3.0 untuk Apple Books / Kindle / Play Books">
            ⬇ Unduh E-Book (.EPUB)
          </button>
          <button type="button" class="btn-ghost-gold" id="readerExportHtmlBtn" title="Unduh E-Book interaktif HTML 3 bahasa untuk dibaca offline">
            ⬇ E-Book (.HTML)
          </button>
        </div>
      </div>

      ${
        state.viewMode === 'ebook'
          ? `
        <div class="ebook-subbar">
          <div class="ebook-granularity-group" role="group" aria-label="Tingkat Terjemahan">
            <button type="button" class="ebook-pill ${state.granularity === 'paragraph' ? 'active' : ''}" data-granularity="paragraph">
              Per Paragraf
            </button>
            <button type="button" class="ebook-pill ${state.granularity === 'sentence' ? 'active' : ''}" data-granularity="sentence">
              Per Kalimat
            </button>
            <button type="button" class="ebook-pill ${state.granularity === 'word' ? 'active' : ''}" data-granularity="word">
              Per Kata (Lafzhiyah)
            </button>
          </div>

          <div class="ebook-lang-toggles" role="group" aria-label="Bahasa yang Ditampilkan">
            <button type="button" class="lang-chip ${state.langs.ar ? 'active' : ''}" data-toggle-lang="ar">العربية (AR)</button>
            <button type="button" class="lang-chip ${state.langs.id ? 'active' : ''}" data-toggle-lang="id">Indonesia (ID)</button>
            <button type="button" class="lang-chip ${state.langs.en ? 'active' : ''}" data-toggle-lang="en">English (EN)</button>
          </div>
        </div>
        ${
          loadedEntry && !hasLiveTr
            ? `<div class="ebook-live-banner">
                 <span>Naskah penuh <strong>${escapeHtml(vol.cleanFileName || vol.fileName)}</strong> (Halaman ${state.page + 1}) tersedia.</span>
                 <button type="button" class="btn btn-primary" id="translateLoadedPageBtn" style="padding:0.45rem 0.9rem;font-size:0.82rem;" ${state.translatingPage ? 'disabled' : ''}>
                   ${state.translatingPage ? 'Menerjemahkan Halaman...' : 'Terjemahkan Halaman Naskah Ini (AR · ID · EN)'}
                 </button>
               </div>`
            : ''
        }`
          : ''
      }
    `;
  }

  function renderTrilingualEbookHtml(kitab, vol, ebookData) {
    const showAr = state.langs.ar;
    const showId = state.langs.id;
    const showEn = state.langs.en;

    return ebookData.paragraphs
      .map((para, pIdx) => {
        if (state.granularity === 'paragraph') {
          return `
            <div class="reader-chapter-card ebook-para-card">
              <div class="ebook-card-top">
                <span class="ebook-badge">${escapeHtml(para.title || `Paragraf ${pIdx + 1}`)} · Mode Per Paragraf</span>
                <div class="ebook-audio-actions">
                  ${showAr ? `<button type="button" class="ebook-mini-btn" data-speak-text="${escapeHtml(para.ar)}" data-speak-lang="ar-SA" title="Dengarkan Arab">🔊 AR</button>` : ''}
                  ${showId ? `<button type="button" class="ebook-mini-btn" data-speak-text="${escapeHtml(para.id)}" data-speak-lang="id-ID" title="Dengarkan Indonesia">🔊 ID</button>` : ''}
                  ${showEn ? `<button type="button" class="ebook-mini-btn" data-speak-text="${escapeHtml(para.en)}" data-speak-lang="en-US" title="Listen English">🔊 EN</button>` : ''}
                  <button type="button" class="ebook-mini-btn" data-quote-para="${pIdx}">IG Quote</button>
                </div>
              </div>

              <div class="trilingual-stack">
                ${
                  showAr
                    ? `<div class="tr-lang-block tr-ar">
                         <div class="tr-lang-label">العربية · Teks Arab</div>
                         <p class="arabic" style="font-size:${Math.max(21, state.fontSize + 5)}px;">${highlightQuery(para.ar, state.searchQuery)}</p>
                       </div>`
                    : ''
                }
                ${
                  showId
                    ? `<div class="tr-lang-block tr-id">
                         <div class="tr-lang-label">Bahasa Indonesia</div>
                         <p style="font-size:${state.fontSize}px;line-height:1.78;">${highlightQuery(para.id, state.searchQuery)}</p>
                       </div>`
                    : ''
                }
                ${
                  showEn
                    ? `<div class="tr-lang-block tr-en">
                         <div class="tr-lang-label">English Translation</div>
                         <p style="font-size:${Math.max(15, state.fontSize - 1)}px;line-height:1.72;">${highlightQuery(para.en, state.searchQuery)}</p>
                       </div>`
                    : ''
                }
              </div>
            </div>
          `;
        }

        if (state.granularity === 'sentence') {
          const sents = para.sentences || [];
          return `
            <div class="reader-chapter-card">
              <div class="ebook-card-top">
                <span class="ebook-badge">${escapeHtml(para.title || `Bagian ${pIdx + 1}`)} · Terjemahan Per Kalimat (${sents.length} Kalimat)</span>
              </div>
              <div class="sentence-list">
                ${sents
                  .map(
                    (s, sIdx) => `
                  <div class="sentence-item">
                    <div class="sentence-head">
                      <span class="sentence-num">Kalimat ${sIdx + 1}</span>
                      <div class="ebook-audio-actions">
                        ${showAr ? `<button type="button" class="ebook-mini-btn" data-speak-text="${escapeHtml(s.ar)}" data-speak-lang="ar-SA">🔊 AR</button>` : ''}
                        ${showId ? `<button type="button" class="ebook-mini-btn" data-speak-text="${escapeHtml(s.id)}" data-speak-lang="id-ID">🔊 ID</button>` : ''}
                        ${showEn ? `<button type="button" class="ebook-mini-btn" data-speak-text="${escapeHtml(s.en)}" data-speak-lang="en-US">🔊 EN</button>` : ''}
                      </div>
                    </div>
                    ${showAr ? `<p class="arabic sentence-ar" style="font-size:${Math.max(20, state.fontSize + 4)}px;">${highlightQuery(s.ar, state.searchQuery)}</p>` : ''}
                    ${showId ? `<p class="sentence-id" style="font-size:${state.fontSize}px;"><strong>ID:</strong> ${highlightQuery(s.id, state.searchQuery)}</p>` : ''}
                    ${showEn ? `<p class="sentence-en" style="font-size:${Math.max(15, state.fontSize - 1)}px;"><strong>EN:</strong> ${highlightQuery(s.en, state.searchQuery)}</p>` : ''}
                  </div>
                `
                  )
                  .join('')}
              </div>
            </div>
          `;
        }

        // Mode Per Kata (Lafzhiyah Interactive Word-by-Word Grid)
        const words = para.words || [];
        return `
          <div class="reader-chapter-card">
            <div class="ebook-card-top">
              <span class="ebook-badge">${escapeHtml(para.title || `Bagian ${pIdx + 1}`)} · Terjemahan Per Kata / Lafzhiyah (${words.length} Kata)</span>
              <span style="font-size:0.76rem;color:var(--ink-muted);">Klik kata untuk mendengarkan pelafalan Arab</span>
            </div>
            <div class="word-by-word-grid" dir="rtl">
              ${words
                .map(
                  (w, wIdx) => `
                <button
                  type="button"
                  class="wbw-tile ${w.verified ? 'verified' : ''}"
                  data-speak-text="${escapeHtml(w.ar)}"
                  data-speak-lang="ar-SA"
                  title="Klik untuk mendengarkan pelafalan ${escapeHtml(w.ar)}"
                >
                  <span class="wbw-index">${wIdx + 1}</span>
                  ${showAr ? `<span class="wbw-ar arabic">${escapeHtml(w.ar)}</span>` : ''}
                  <span class="wbw-tr" dir="ltr">${escapeHtml(w.translit)}</span>
                  ${showId ? `<span class="wbw-id" dir="ltr">${escapeHtml(w.id)}</span>` : ''}
                  ${showEn ? `<span class="wbw-en" dir="ltr">${escapeHtml(w.en)}</span>` : ''}
                </button>
              `
                )
                .join('')}
            </div>
          </div>
        `;
      })
      .join('');
  }

  async function renderReaderContent() {
    const kitab = findKitab(state.kitabId);
    const vol = findVolume(kitab, state.volId);
    if (!kitab || !vol) return;

    const titleEl = document.getElementById('readerModalTitle');
    const subEl = document.getElementById('readerModalSubtitle');
    if (titleEl) titleEl.textContent = `${kitab.title} — ${vol.label}`;
    if (subEl) subEl.textContent = `${kitab.arabicTitle} · ${vol.cleanFileName || vol.fileName}`;

    renderSidebar(kitab, vol);

    const pane = document.getElementById('readerContentPane');
    const article = document.getElementById('readerArticle');
    const pageInfo = document.getElementById('readerPageInfo');
    const prevPageBtn = document.getElementById('readerPrevPage');
    const nextPageBtn = document.getElementById('readerNextPage');
    if (!pane || !article) return;

    pane.classList.remove('theme-sepia', 'theme-night', 'theme-light-paper');
    if (state.theme === 'sepia') pane.classList.add('theme-sepia');
    else if (state.theme === 'night') pane.classList.add('theme-night');
    else pane.classList.add('theme-light-paper');

    let loadedEntry = getVolumeLoadedEntry(vol);
    if (!loadedEntry) {
      loadedEntry = await tryFetchFromKitabPdf(vol);
      if (loadedEntry) renderSidebar(kitab, vol);
    }

    const ebookData =
      liveTranslatedPages.get(`${vol.id}|${state.page}`) ||
      window.AryalaylEbook.buildDefaultEbookForVolume(kitab, vol);

    const controlsBar = renderEbookControlsBar(kitab, vol, loadedEntry);

    if (state.viewMode === 'ebook') {
      article.innerHTML = `${controlsBar}${renderTrilingualEbookHtml(kitab, vol, ebookData)}`;
      if (pageInfo) {
        pageInfo.textContent = `E-Book 3 Bahasa · ${vol.cleanFileName || vol.fileName} (${
          state.granularity === 'paragraph'
            ? 'Per Paragraf'
            : state.granularity === 'sentence'
            ? 'Per Kalimat'
            : 'Per Kata'
        })`;
      }
      if (prevPageBtn) prevPageBtn.disabled = !loadedEntry || state.page <= 0;
      if (nextPageBtn) nextPageBtn.disabled = !loadedEntry || state.page >= (loadedEntry?.pages?.length || 1) - 1;
    } else if (loadedEntry && loadedEntry.pages.length > 0) {
      const totalPages = loadedEntry.pages.length;
      state.page = Math.max(0, Math.min(state.page, totalPages - 1));
      const currentText = loadedEntry.pages[state.page];
      const savedBm = getBookmarks()[vol.id];

      article.innerHTML = `
        ${controlsBar}
        <div class="reader-chapter-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;margin-bottom:0.85rem;">
            <span class="ebook-badge">
              Naskah Penuh · ${escapeHtml(vol.cleanFileName || vol.fileName)}
            </span>
            <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
              <button type="button" class="btn-ghost-gold" id="translateThisPageToEbookBtn">
                🌐 Terjemahkan Halaman (AR · ID · EN)
              </button>
              <button type="button" class="btn-ghost-gold" id="readerBookmarkBtn">
                ${savedBm && savedBm.page === state.page ? 'Tertanda ★' : 'Tandai'}
              </button>
              <button type="button" class="btn-ghost-gold" id="readerQuoteSelectionBtn">
                Quote IG
              </button>
            </div>
          </div>
          <div class="reader-passage-text ${state.rtl ? 'rtl-mode' : ''}" style="font-size:${state.fontSize}px;">
            ${highlightQuery(currentText, state.searchQuery)}
          </div>
        </div>
      `;

      if (pageInfo) {
        const matchNote = state.searchQuery ? ` · ${state.searchMatches.length} halaman cocok` : '';
        pageInfo.textContent = `Halaman ${state.page + 1} dari ${totalPages}${matchNote}`;
      }
      if (prevPageBtn) prevPageBtn.disabled = state.page <= 0;
      if (nextPageBtn) nextPageBtn.disabled = state.page >= totalPages - 1;

      const bmBtn = document.getElementById('readerBookmarkBtn');
      if (bmBtn) {
        bmBtn.addEventListener('click', () => {
          saveBookmark(vol.id, state.page);
          bmBtn.textContent = 'Tertanda ★';
          if (window.AryalaylToast) {
            window.AryalaylToast(`Halaman ${state.page + 1} disimpan ke penanda.`);
          }
        });
      }

      const quoteBtn = document.getElementById('readerQuoteSelectionBtn');
      if (quoteBtn) {
        quoteBtn.addEventListener('click', () => {
          const selection = window.getSelection ? window.getSelection().toString().trim() : '';
          const snippet = selection || currentText.slice(0, 220).trim() + '…';
          if (window.AryalaylShare) {
            window.AryalaylShare.open({
              category: `${kitab.title} · ${vol.label}`,
              arabic: state.rtl ? snippet : vol.excerptArabic,
              text: state.rtl ? vol.summary : snippet,
              source: `${kitab.title} (${vol.label}) — ${kitab.author}`,
              hashtags: kitab.quote.hashtags
            });
          }
        });
      }

      const trPageBtn = document.getElementById('translateThisPageToEbookBtn');
      if (trPageBtn) {
        trPageBtn.addEventListener('click', () => triggerLivePageTranslation(kitab, vol, loadedEntry));
      }
    } else {
      article.innerHTML = `
        ${controlsBar}
        <div class="reader-dropzone" id="readerDropzone">
          <div>
            <strong style="display:block;margin-bottom:0.3rem;">Muat Naskah Penuh untuk ${vol.label}</strong>
            <p>
              Nama berkas terstandar di repositori: <code>kitab-pdf/${escapeHtml(vol.cleanFileName || vol.fileName)}</code><br/>
              Nama berkas asli Downloads: <code>${escapeHtml(vol.sourceFileName || vol.fileName)}</code><br/>
              Tarik &amp; lepas berkas dari Mac Anda ke sini, atau jalankan <code>bash scripts/sync-kitab.sh</code> agar otomatis diubah namanya &amp; diunggah ke GitHub/Vercel.
            </p>
          </div>
          <label class="btn btn-primary" style="cursor:pointer;">
            Pilih Berkas Kitab
            <input type="file" id="readerInlineFileInput" accept=".html,.htm,.txt" multiple hidden />
          </label>
        </div>

        <div class="reader-chapter-card">
          <h4>Peta Bab Utama (${vol.label})</h4>
          <ol style="padding-left:1.3rem;display:flex;flex-direction:column;gap:0.55rem;margin-top:0.75rem;font-size:${Math.max(15, state.fontSize - 1)}px;">
            ${vol.chapters.map((ch) => `<li>${ch}</li>`).join('')}
          </ol>
        </div>
      `;

      if (pageInfo) pageInfo.textContent = `Berkas target: kitab-pdf/${vol.cleanFileName || vol.fileName}`;
      if (prevPageBtn) prevPageBtn.disabled = true;
      if (nextPageBtn) nextPageBtn.disabled = true;

      const dropzone = document.getElementById('readerDropzone');
      const inlineInput = document.getElementById('readerInlineFileInput');
      if (inlineInput) inlineInput.addEventListener('change', (e) => ingestLocalFiles(e.target.files));
      if (dropzone) {
        ['dragenter', 'dragover'].forEach((ev) => {
          dropzone.addEventListener(ev, (e) => {
            e.preventDefault();
            dropzone.classList.add('dragover');
          });
        });
        ['dragleave', 'drop'].forEach((ev) => {
          dropzone.addEventListener(ev, (e) => {
            e.preventDefault();
            dropzone.classList.remove('dragover');
          });
        });
        dropzone.addEventListener('drop', (e) => {
          if (e.dataTransfer && e.dataTransfer.files) ingestLocalFiles(e.dataTransfer.files);
        });
      }
    }

    wireDynamicReaderEvents(kitab, vol, ebookData, loadedEntry);
    pane.scrollTop = 0;
  }

  async function triggerLivePageTranslation(kitab, vol, loadedEntry) {
    if (!loadedEntry || !loadedEntry.pages[state.page] || state.translatingPage) return;
    state.translatingPage = true;
    state.viewMode = 'ebook';
    renderReaderContent();
    if (window.AryalaylToast) {
      window.AryalaylToast('Menerjemahkan halaman naskah ke Arab, Indonesia & Inggris (per paragraf, kalimat & kata)...');
    }
    try {
      const translated = await window.AryalaylEbook.translateLoadedPage(
        loadedEntry.pages[state.page],
        Boolean(kitab.defaultRtl)
      );
      liveTranslatedPages.set(`${vol.id}|${state.page}`, translated);
    } finally {
      state.translatingPage = false;
      renderReaderContent();
    }
  }

  function wireDynamicReaderEvents(kitab, vol, ebookData, loadedEntry) {
    const article = document.getElementById('readerArticle');
    if (!article) return;

    article.querySelectorAll('[data-view-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.viewMode = btn.dataset.viewMode;
        renderReaderContent();
      });
    });

    article.querySelectorAll('[data-granularity]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.granularity = btn.dataset.granularity;
        renderReaderContent();
      });
    });

    article.querySelectorAll('[data-toggle-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const lang = btn.dataset.toggleLang;
        const activeCount = Object.values(state.langs).filter(Boolean).length;
        if (state.langs[lang] && activeCount === 1) return; // keep at least 1 language visible
        state.langs[lang] = !state.langs[lang];
        renderReaderContent();
      });
    });

    article.querySelectorAll('[data-speak-text]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.AryalaylEbook.speakText(btn.dataset.speakText, btn.dataset.speakLang || 'ar-SA');
      });
    });

    article.querySelectorAll('[data-quote-para]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = ebookData.paragraphs[Number(btn.dataset.quotePara)];
        if (p && window.AryalaylShare) {
          window.AryalaylShare.open({
            category: `${kitab.title} · ${vol.label}`,
            arabic: p.ar,
            text: p.id,
            source: `${kitab.title} (${vol.label}) — ${kitab.author}`,
            hashtags: kitab.quote.hashtags
          });
        }
      });
    });

    const epubBtn = document.getElementById('readerExportEpubBtn');
    if (epubBtn) {
      epubBtn.addEventListener('click', () => {
        window.AryalaylEbook.exportEpub(kitab, vol, ebookData, loadedEntry ? loadedEntry.pages : null);
      });
    }

    const htmlBtn = document.getElementById('readerExportHtmlBtn');
    if (htmlBtn) {
      htmlBtn.addEventListener('click', () => {
        window.AryalaylEbook.exportHtmlEbook(kitab, vol, ebookData, loadedEntry ? loadedEntry.pages : null);
      });
    }

    const trLoadedBtn = document.getElementById('translateLoadedPageBtn');
    if (trLoadedBtn) {
      trLoadedBtn.addEventListener('click', () => triggerLivePageTranslation(kitab, vol, loadedEntry));
    }
  }

  function switchVolume(volId) {
    const kitab = findKitab(state.kitabId);
    if (!kitab) return;
    state.volId = volId;
    const bm = getBookmarks()[volId];
    state.page = bm ? bm.page : 0;
    state.searchQuery = '';
    state.searchMatches = [];
    const searchInput = document.getElementById('readerSearchInput');
    if (searchInput) searchInput.value = '';
    renderReaderContent();
  }

  function runSearch(query) {
    state.searchQuery = query.trim();
    const kitab = findKitab(state.kitabId);
    const vol = findVolume(kitab, state.volId);
    const entry = getVolumeLoadedEntry(vol);
    state.searchMatches = [];

    if (entry && state.searchQuery.length >= 2) {
      const q = state.searchQuery.toLowerCase();
      entry.pages.forEach((p, idx) => {
        if (p.toLowerCase().includes(q)) state.searchMatches.push(idx);
      });
      if (state.searchMatches.length > 0) state.page = state.searchMatches[0];
    }
    renderReaderContent();
  }

  function open(kitabId, volId = null) {
    const kitab = findKitab(kitabId);
    if (!kitab) return;
    const vol = volId ? findVolume(kitab, volId) : kitab.volumes[0];

    state.kitabId = kitab.id;
    state.volId = vol.id;
    state.rtl = Boolean(kitab.defaultRtl);
    const bm = getBookmarks()[vol.id];
    state.page = bm ? bm.page : 0;
    state.searchQuery = '';

    const rtlBtn = document.getElementById('readerRtlToggle');
    if (rtlBtn) rtlBtn.textContent = state.rtl ? 'Arah: Arab (RTL)' : 'Arah: Latin (LTR)';

    const modal = document.getElementById('kitabReaderModal');
    if (modal) {
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    renderReaderContent();
  }

  function close() {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    const modal = document.getElementById('kitabReaderModal');
    if (modal) {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  function init() {
    loadKitabManifest();

    const closeBtn = document.getElementById('readerCloseBtn');
    const modal = document.getElementById('kitabReaderModal');
    if (closeBtn) closeBtn.addEventListener('click', close);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) close();
      });
    }

    const themeSelect = document.getElementById('readerThemeSelect');
    if (themeSelect) {
      themeSelect.addEventListener('change', (e) => {
        state.theme = e.target.value;
        renderReaderContent();
      });
    }

    const fontDown = document.getElementById('readerFontDown');
    const fontUp = document.getElementById('readerFontUp');
    if (fontDown) {
      fontDown.addEventListener('click', () => {
        state.fontSize = Math.max(14, state.fontSize - 2);
        renderReaderContent();
      });
    }
    if (fontUp) {
      fontUp.addEventListener('click', () => {
        state.fontSize = Math.min(30, state.fontSize + 2);
        renderReaderContent();
      });
    }

    const rtlBtn = document.getElementById('readerRtlToggle');
    if (rtlBtn) {
      rtlBtn.addEventListener('click', () => {
        state.rtl = !state.rtl;
        rtlBtn.textContent = state.rtl ? 'Arah: Arab (RTL)' : 'Arah: Latin (LTR)';
        renderReaderContent();
      });
    }

    const prevPage = document.getElementById('readerPrevPage');
    const nextPage = document.getElementById('readerNextPage');
    if (prevPage) {
      prevPage.addEventListener('click', () => {
        state.page = Math.max(0, state.page - 1);
        renderReaderContent();
      });
    }
    if (nextPage) {
      nextPage.addEventListener('click', () => {
        state.page += 1;
        renderReaderContent();
      });
    }

    const searchInput = document.getElementById('readerSearchInput');
    if (searchInput) {
      let timer = null;
      searchInput.addEventListener('input', (e) => {
        clearTimeout(timer);
        timer = setTimeout(() => runSearch(e.target.value), 260);
      });
    }

    const globalUpload = document.getElementById('globalKitabUpload');
    if (globalUpload) globalUpload.addEventListener('change', (e) => ingestLocalFiles(e.target.files));

    const toolbarUpload = document.getElementById('readerToolbarUpload');
    if (toolbarUpload) toolbarUpload.addEventListener('change', (e) => ingestLocalFiles(e.target.files));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal && modal.classList.contains('open')) close();
    });
  }

  window.AryalaylReader = {
    init,
    open,
    close,
    ingestLocalFiles,
    isFileLoaded
  };
})();
