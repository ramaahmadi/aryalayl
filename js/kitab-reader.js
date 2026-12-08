/* ==========================================================================
   ARYALAYL — Kitab Reader & Full _djvu.html Parser / Local Sync Engine
   Mendukung 25 berkas _djvu.html:
   1) Auto-fetch dari folder kitab-pdf/<nama_file>
   2) Drag-and-drop atau pilih langsung berkas _djvu.html lokal di browser
   3) Ringkasan bab, kutipan kunci & teks Arab/Indonesia selalu tersedia
   ========================================================================== */

(function () {
  const CHARS_PER_PAGE = 2600;
  const BOOKMARK_KEY = 'aryalayl_kitab_bookmarks_v1';

  // Store loaded full-text pages keyed by exact fileName
  const loadedFiles = new Map();
  // Store filenames known to exist in kitab-pdf/ via manifest.json
  const manifestAvailableFiles = new Set();

  const state = {
    kitabId: null,
    volId: null,
    page: 0,
    fontSize: 18,
    theme: 'night', // 'night' | 'sepia' | 'light'
    rtl: false,
    searchQuery: '',
    searchMatches: []
  };

  async function loadKitabManifest() {
    try {
      const resp = await fetch('kitab-pdf/manifest.json', { cache: 'no-store' });
      if (!resp.ok) return;
      const data = await resp.json();
      if (data && Array.isArray(data.files)) {
        data.files.forEach((f) => {
          if (f && f.fileName) manifestAvailableFiles.add(f.fileName);
        });
      }
      updateLocalSyncBadge();
      if (window.AryalaylApp && window.AryalaylApp.refreshKitabIndicators) {
        window.AryalaylApp.refreshKitabIndicators();
      }
    } catch {
      // Manifest optional in file:// mode
    }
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

  /**
   * Parse Archive.org / DjVu OCR HTML cleanly into readable paginated chunks
   */
  function parseDjvuHtmlToPages(rawHtml) {
    let text = '';
    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(rawHtml, 'text/html');
      // Remove non-content tags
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

    // Normalize line breaks & collapse excessive whitespace
    const cleaned = text
      .replace(/\r\n/g, '\n')
      .replace(/\n{3,}/g, '\n\n')
      .replace(/[ \t]{2,}/g, ' ')
      .trim();

    if (!cleaned) return ['Berkas berhasil dimuat, tetapi tidak ditemukan teks yang dapat dibaca.'];

    // Split on paragraph boundaries into smooth ~CHARS_PER_PAGE chunks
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

  /**
   * Attempt to auto-load exact _djvu.html from kitab-pdf/ folder
   */
  async function tryFetchFromKitabPdf(fileName) {
    if (loadedFiles.has(fileName)) return loadedFiles.get(fileName);

    const encodedPath = `kitab-pdf/${encodeURIComponent(fileName)}`;
    try {
      const resp = await fetch(encodedPath, { cache: 'no-store' });
      if (!resp.ok) return null;
      const contentType = resp.headers.get('content-type') || '';
      const rawText = await resp.text();
      if (!rawText || rawText.length < 120) return null;
      // Avoid accidentally parsing a SPA fallback HTML that matches index.html
      if (rawText.includes('id="aryalayl-app-root"')) return null;
      if (!contentType.includes('html') && !contentType.includes('text') && !rawText.includes('<')) return null;

      const pages = parseDjvuHtmlToPages(rawText);
      const entry = {
        fileName,
        pages,
        source: 'kitab-pdf',
        totalChars: rawText.length
      };
      loadedFiles.set(fileName, entry);
      updateLocalSyncBadge();
      return entry;
    } catch {
      return null;
    }
  }

  /**
   * Handle user-selected or dropped local _djvu.html files (batch supported!)
   */
  async function ingestLocalFiles(fileList) {
    const files = Array.from(fileList || []);
    if (!files.length) return 0;

    // Build lookup map of all 25 expected filenames
    const allVolumes = [];
    (window.ARYALAYL_KITAB || []).forEach((k) => {
      k.volumes.forEach((v) => allVolumes.push({ kitab: k, vol: v }));
    });

    let matchedCount = 0;

    for (const file of files) {
      const rawText = await file.text();
      const pages = parseDjvuHtmlToPages(rawText);

      // Exact match first, then normalized fallback
      const normalizedUpload = file.name.normalize('NFC').toLowerCase().trim();
      let match = allVolumes.find(
        (item) => item.vol.fileName.normalize('NFC').toLowerCase().trim() === normalizedUpload
      );

      // If user dropped a single file while reading a specific volume and filename didn't match, bind to current open volume
      if (!match && files.length === 1 && state.kitabId && state.volId) {
        const k = findKitab(state.kitabId);
        const v = findVolume(k, state.volId);
        if (k && v) match = { kitab: k, vol: v };
      }

      const key = match ? match.vol.fileName : file.name;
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

    // Re-render current open volume if modal is open
    const modal = document.getElementById('kitabReaderModal');
    if (modal && modal.classList.contains('open')) {
      state.page = 0;
      renderReaderContent();
    }

    if (window.AryalaylToast) {
      window.AryalaylToast(`${matchedCount} berkas kitab _djvu.html berhasil dimuat dan siap dibaca penuh.`);
    }
    return matchedCount;
  }

  function updateLocalSyncBadge() {
    const badge = document.getElementById('localSyncBadge');
    if (!badge) return;
    const allReady = new Set([...loadedFiles.keys(), ...manifestAvailableFiles]);
    const count = allReady.size;
    badge.textContent =
      count > 0
        ? `${count} / 25 Berkas Teks Penuh Terhubung`
        : '25 Jilid Terindeks · Siap Sinkronisasi _djvu.html';
  }

  function isFileLoaded(fileName) {
    return loadedFiles.has(fileName) || manifestAvailableFiles.has(fileName);
  }

  function escapeHtml(str) {
    return str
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
        const loaded = isFileLoaded(v.fileName);
        return `
          <button type="button" class="reader-vol-btn ${v.id === activeVol.id ? 'active' : ''}" data-vol="${v.id}">
            <span>${v.label}${loaded ? ' · Teks Penuh ✓' : ''}</span>
            <small>${v.subtitle}</small>
          </button>
        `;
      })
      .join('');

    list.querySelectorAll('.reader-vol-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchVolume(btn.dataset.vol));
    });
  }

  async function renderReaderContent() {
    const kitab = findKitab(state.kitabId);
    const vol = findVolume(kitab, state.volId);
    if (!kitab || !vol) return;

    // Header title
    const titleEl = document.getElementById('readerModalTitle');
    const subEl = document.getElementById('readerModalSubtitle');
    if (titleEl) titleEl.textContent = `${kitab.title} — ${vol.label}`;
    if (subEl) subEl.textContent = `${kitab.arabicTitle} · ${vol.subtitle}`;

    renderSidebar(kitab, vol);

    const pane = document.getElementById('readerContentPane');
    const article = document.getElementById('readerArticle');
    const pageInfo = document.getElementById('readerPageInfo');
    const prevPageBtn = document.getElementById('readerPrevPage');
    const nextPageBtn = document.getElementById('readerNextPage');

    if (!pane || !article) return;

    // Apply theme classes
    pane.classList.remove('theme-sepia', 'theme-night', 'theme-light-paper');
    if (state.theme === 'sepia') pane.classList.add('theme-sepia');
    else if (state.theme === 'night') pane.classList.add('theme-night');
    else pane.classList.add('theme-light-paper');

    // Attempt auto-fetch from kitab-pdf/ if not yet loaded
    let loadedEntry = loadedFiles.get(vol.fileName);
    if (!loadedEntry) {
      loadedEntry = await tryFetchFromKitabPdf(vol.fileName);
      if (loadedEntry) renderSidebar(kitab, vol);
    }

    const bookmarks = getBookmarks();
    const savedBm = bookmarks[vol.id];

    if (loadedEntry && loadedEntry.pages.length > 0) {
      // Full _djvu.html mode!
      const totalPages = loadedEntry.pages.length;
      state.page = Math.max(0, Math.min(state.page, totalPages - 1));
      const currentText = loadedEntry.pages[state.page];

      article.innerHTML = `
        <div class="reader-chapter-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;margin-bottom:0.85rem;">
            <span style="font-size:0.76rem;letter-spacing:0.1em;text-transform:uppercase;color:#a6782e;font-weight:700;">
              Teks Penuh Terbaca (${loadedEntry.source === 'kitab-pdf' ? 'Folder kitab-pdf/' : 'Berkas Lokal'})
            </span>
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
              <button type="button" class="btn-ghost-gold" id="readerBookmarkBtn">
                ${savedBm && savedBm.page === state.page ? 'Tertanda ★' : 'Tandai Halaman'}
              </button>
              <button type="button" class="btn-ghost-gold" id="readerQuoteSelectionBtn">
                Jadikan Quote Instagram
              </button>
            </div>
          </div>
          <div class="reader-passage-text ${state.rtl ? 'rtl-mode' : ''}" style="font-size:${state.fontSize}px;">
            ${highlightQuery(currentText, state.searchQuery)}
          </div>
        </div>
      `;

      if (pageInfo) {
        const matchNote = state.searchQuery
          ? ` · ${state.searchMatches.length} halaman cocok`
          : '';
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
            window.AryalaylToast(`Halaman ${state.page + 1} pada ${kitab.title} ${vol.label} disimpan ke penanda.`);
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
    } else {
      // Rich Scholarly Study Mode + Smart Dropzone for full _djvu.html
      article.innerHTML = `
        <div class="reader-dropzone" id="readerDropzone">
          <div>
            <strong style="display:block;margin-bottom:0.25rem;">Muat Naskah Penuh _djvu.html untuk ${vol.label}</strong>
            <p>
              Tarik & lepas berkas <code>${escapeHtml(vol.fileName)}</code> (atau pilih sekaligus seluruh 25 berkas dari folder Downloads Anda), atau salin ke folder <code>kitab-pdf/</code> agar otomatis terbaca penuh dengan pencarian dan penanda halaman.
            </p>
          </div>
          <label class="btn btn-primary" style="cursor:pointer;">
            Pilih Berkas _djvu.html
            <input type="file" id="readerInlineFileInput" accept=".html,.htm,.txt" multiple hidden />
          </label>
        </div>

        <div class="reader-chapter-card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.65rem;">
            <span style="font-size:0.75rem;text-transform:uppercase;letter-spacing:0.12em;color:#a6782e;font-weight:700;">
              ${vol.period} · Ikhtisar Ilmiah ${vol.label}
            </span>
            <button type="button" class="btn-ghost-gold" id="readerShareSummaryQuote">
              Bagikan Kutipan ke Instagram
            </button>
          </div>
          <h4>${vol.subtitle}</h4>
          <p class="arabic" style="font-size:${Math.max(20, state.fontSize + 4)}px;margin:1rem 0;padding:1rem 1.2rem;background:rgba(198,151,73,0.1);border-radius:8px;">
            ${vol.excerptArabic}
          </p>
          <p class="reader-passage-text" style="font-size:${state.fontSize}px;">
            ${vol.summary}
          </p>
        </div>

        <div class="reader-chapter-card">
          <h4>Peta Bab & Pembahasan Utama (${vol.label})</h4>
          <ol style="padding-left:1.3rem;display:flex;flex-direction:column;gap:0.55rem;margin-top:0.75rem;font-size:${Math.max(15, state.fontSize - 1)}px;">
            ${vol.chapters.map((ch) => `<li>${ch}</li>`).join('')}
          </ol>
        </div>
      `;

      if (pageInfo) pageInfo.textContent = `Mode Ikhtisar · Siap memuat berkas: ${vol.fileName}`;
      if (prevPageBtn) prevPageBtn.disabled = true;
      if (nextPageBtn) nextPageBtn.disabled = true;

      // Wire dropzone & inline file picker
      const dropzone = document.getElementById('readerDropzone');
      const inlineInput = document.getElementById('readerInlineFileInput');
      if (inlineInput) {
        inlineInput.addEventListener('change', (e) => ingestLocalFiles(e.target.files));
      }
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
          if (e.dataTransfer && e.dataTransfer.files) {
            ingestLocalFiles(e.dataTransfer.files);
          }
        });
      }

      const shareSumBtn = document.getElementById('readerShareSummaryQuote');
      if (shareSumBtn) {
        shareSumBtn.addEventListener('click', () => {
          if (window.AryalaylShare) {
            window.AryalaylShare.open({
              category: `${kitab.title} · ${vol.label}`,
              arabic: vol.excerptArabic,
              text: vol.summary,
              source: `${kitab.title} (${vol.label}) — ${kitab.author}`,
              hashtags: kitab.quote.hashtags
            });
          }
        });
      }
    }

    pane.scrollTop = 0;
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
    const entry = vol ? loadedFiles.get(vol.fileName) : null;
    state.searchMatches = [];

    if (entry && state.searchQuery.length >= 2) {
      const q = state.searchQuery.toLowerCase();
      entry.pages.forEach((p, idx) => {
        if (p.toLowerCase().includes(q)) state.searchMatches.push(idx);
      });
      if (state.searchMatches.length > 0) {
        state.page = state.searchMatches[0];
      }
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
    if (globalUpload) {
      globalUpload.addEventListener('change', (e) => ingestLocalFiles(e.target.files));
    }

    const toolbarUpload = document.getElementById('readerToolbarUpload');
    if (toolbarUpload) {
      toolbarUpload.addEventListener('change', (e) => ingestLocalFiles(e.target.files));
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal && modal.classList.contains('open')) {
        close();
      }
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
