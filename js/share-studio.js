/* ==========================================================================
   ARYALAYL — Instagram Card Studio & Multi-Social Share Engine
   Menghasilkan kartu kutipan Islami resolusi tinggi (1080x1920 Story,
   1080x1350 Feed Portrait, 1080x1080 Square) siap unggah ke Instagram
   serta berbagi langsung ke WhatsApp, X, Facebook, Telegram & Threads.
   ========================================================================== */

(function () {
  const FORMATS = {
    story: { label: 'IG Story (9:16)', width: 1080, height: 1920 },
    portrait: { label: 'IG Feed (4:5)', width: 1080, height: 1350 },
    square: { label: 'IG Square (1:1)', width: 1080, height: 1080 }
  };

  const THEMES = {
    layl: {
      label: 'Layl Indigo',
      bgTop: '#08171d',
      bgBottom: '#13323d',
      accent: '#e5c98f',
      accentSoft: 'rgba(229, 201, 143, 0.28)',
      textMain: '#faf6ee',
      textArabic: '#f5dfb0',
      textMuted: '#b9c8c9'
    },
    manuskrip: {
      label: 'Manuskrip',
      bgTop: '#f8f2e4',
      bgBottom: '#eadcc3',
      accent: '#9c6e26',
      accentSoft: 'rgba(156, 110, 38, 0.28)',
      textMain: '#1b2324',
      textArabic: '#6e4518',
      textMuted: '#575249'
    },
    zamrud: {
      label: 'Zamrud Cordoba',
      bgTop: '#0d261f',
      bgBottom: '#194639',
      accent: '#dfbe7c',
      accentSoft: 'rgba(223, 190, 124, 0.3)',
      textMain: '#f5f2e9',
      textArabic: '#f2d9a2',
      textMuted: '#b8cdc4'
    },
    senja: {
      label: 'Senja Hijaz',
      bgTop: '#2b1812',
      bgBottom: '#4b2a1e',
      accent: '#ebb974',
      accentSoft: 'rgba(235, 185, 116, 0.3)',
      textMain: '#fbf4ea',
      textArabic: '#f7d59c',
      textMuted: '#d6bfb0'
    }
  };

  const state = {
    quote: null,
    format: 'story',
    theme: 'layl'
  };

  function wrapLines(ctx, text, maxWidth) {
    const words = (text || '').split(/\s+/);
    const lines = [];
    let current = '';
    for (const w of words) {
      const test = current ? `${current} ${w}` : w;
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = w;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function drawGeometricOrnament(ctx, cx, cy, r, color) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    // 8-point Islamic star (Rub el Hizb)
    ctx.strokeRect(-r, -r, r * 2, r * 2);
    ctx.rotate(Math.PI / 4);
    ctx.strokeRect(-r, -r, r * 2, r * 2);
    ctx.restore();
  }

  function drawCrescent(ctx, cx, cy, r, color) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0.28 * Math.PI, 1.72 * Math.PI, false);
    ctx.arc(cx + r * 0.42, cy, r * 0.82, 1.62 * Math.PI, 0.38 * Math.PI, true);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function renderInstagramCanvas() {
    const canvas = document.getElementById('igPreviewCanvas');
    if (!canvas || !state.quote) return;

    const fmt = FORMATS[state.format] || FORMATS.story;
    const th = THEMES[state.theme] || THEMES.layl;

    canvas.width = fmt.width;
    canvas.height = fmt.height;
    const ctx = canvas.getContext('2d');
    const W = fmt.width;
    const H = fmt.height;

    // Background gradient
    const grad = ctx.createLinearGradient(0, 0, W * 0.35, H);
    grad.addColorStop(0, th.bgTop);
    grad.addColorStop(1, th.bgBottom);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Soft radial lantern glow near top-center
    const glow = ctx.createRadialGradient(W / 2, H * 0.22, 20, W / 2, H * 0.22, W * 0.65);
    glow.addColorStop(0, th.accentSoft);
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    // Double classical manuscript frame
    const pad = 64;
    ctx.strokeStyle = th.accentSoft;
    ctx.lineWidth = 2.5;
    ctx.strokeRect(pad, pad, W - pad * 2, H - pad * 2);

    ctx.strokeStyle = th.accent;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(pad + 18, pad + 18, W - (pad + 18) * 2, H - (pad + 18) * 2);

    // Corner 8-point geometric ornaments
    drawGeometricOrnament(ctx, pad + 18, pad + 18, 12, th.accent);
    drawGeometricOrnament(ctx, W - pad - 18, pad + 18, 12, th.accent);
    drawGeometricOrnament(ctx, pad + 18, H - pad - 18, 12, th.accent);
    drawGeometricOrnament(ctx, W - pad - 18, H - pad - 18, 12, th.accent);

    // Top Emblem & Category
    const isStory = state.format === 'story';
    const isSquare = state.format === 'square';
    const topY = isStory ? 235 : isSquare ? 155 : 175;
    drawCrescent(ctx, W / 2, topY - 46, 20, th.accent);

    ctx.textAlign = 'center';
    ctx.fillStyle = th.accent;
    ctx.font = '600 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText((state.quote.category || 'ARYALAYL · KHAZANAH ISLAM').toUpperCase(), W / 2, topY + 14);

    // Thin divider
    ctx.strokeStyle = th.accentSoft;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(W / 2 - 140, topY + 42);
    ctx.lineTo(W / 2 + 140, topY + 42);
    ctx.stroke();

    // Measure & vertically center Arabic + Indonesian text + Source
    const maxTextW = W - 220;

    const arabicSize = isStory ? 54 : isSquare ? 40 : 44;
    const quoteSize = isStory ? 44 : isSquare ? 33 : 36;
    const arabicLH = isStory ? 86 : isSquare ? 64 : 70;
    const quoteLH = isStory ? 62 : isSquare ? 46 : 50;

    ctx.font = `${arabicSize}px "Amiri", Georgia, serif`;
    const arabicLines = state.quote.arabic ? wrapLines(ctx, state.quote.arabic, maxTextW) : [];

    ctx.font = `italic 500 ${quoteSize}px "Cormorant Garamond", Georgia, serif`;
    const quoteLines = wrapLines(ctx, `“${state.quote.text}”`, maxTextW);

    ctx.font = '500 24px "Plus Jakarta Sans", sans-serif';
    const sourceLines = wrapLines(ctx, `— ${state.quote.source}`, maxTextW);
    const sourceLH = 36;

    const totalBlockH =
      arabicLines.length * arabicLH +
      (arabicLines.length ? 36 : 0) +
      quoteLines.length * quoteLH +
      36 +
      sourceLines.length * sourceLH;

    const safeCenterY = (topY + 60 + (H - (isStory ? 270 : isSquare ? 215 : 230))) / 2;
    let cursorY = safeCenterY - totalBlockH / 2 + 24;

    // Draw Arabic
    if (arabicLines.length) {
      ctx.fillStyle = th.textArabic;
      ctx.font = `${arabicSize}px "Amiri", Georgia, serif`;
      ctx.direction = 'rtl';
      for (const line of arabicLines) {
        ctx.fillText(line, W / 2, cursorY);
        cursorY += arabicLH;
      }
      ctx.direction = 'ltr';
      cursorY += 26;
    }

    // Draw Indonesian Quote
    ctx.fillStyle = th.textMain;
    ctx.font = `italic 500 ${quoteSize}px "Cormorant Garamond", Georgia, serif`;
    for (const line of quoteLines) {
      ctx.fillText(line, W / 2, cursorY);
      cursorY += quoteLH;
    }

    cursorY += 24;

    // Draw Source
    ctx.fillStyle = th.textMuted;
    ctx.font = '500 24px "Plus Jakarta Sans", sans-serif';
    for (const line of sourceLines) {
      ctx.fillText(line, W / 2, cursorY);
      cursorY += sourceLH;
    }

    // Bottom Brand Footer (Aryalayl — ارياليل · @aryalayl) safely inside inner frame
    const footerY = H - (isStory ? 242 : 216);
    drawGeometricOrnament(ctx, W / 2, footerY - 34, 7, th.accent);

    ctx.fillStyle = th.accent;
    ctx.font = '600 35px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('ARYALAYL · @aryalayl', W / 2, footerY + 14);

    ctx.fillStyle = th.textArabic;
    ctx.font = '30px "Amiri", serif';
    ctx.fillText('ارياليل', W / 2, footerY + 50);

    ctx.fillStyle = th.textMuted;
    ctx.font = '500 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('instagram.com/aryalayl · Sejarah & Khazanah Islam', W / 2, footerY + 82);
  }

  function buildCaption() {
    if (!state.quote) return '';
    const parts = [];
    if (state.quote.arabic) parts.push(state.quote.arabic);
    parts.push(`“${state.quote.text}”`);
    parts.push(`— ${state.quote.source}`);
    parts.push('');
    parts.push('Dibagikan dari Aryalayl (ارياليل) · Follow & tag @aryalayl');
    parts.push('https://www.instagram.com/aryalayl?fqnt=MWRhN3BuanVkYjVpeA==');
    parts.push(state.quote.hashtags || '#Aryalayl #QuotesIslami #SejarahIslam #KitabKlasik');
    return parts.join('\n');
  }

  function syncCaptionBox() {
    const box = document.getElementById('igCaptionBox');
    if (box) box.value = buildCaption();
  }

  function downloadInstagramPng() {
    const canvas = document.getElementById('igPreviewCanvas');
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `aryalayl-${state.format}-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png', 1.0);
    link.click();
    if (window.AryalaylToast) {
      window.AryalaylToast(`Kartu ${FORMATS[state.format].label} berhasil diunduh! Siap diunggah ke Instagram.`);
    }
  }

  async function shareNativeWithImage() {
    const canvas = document.getElementById('igPreviewCanvas');
    const caption = document.getElementById('igCaptionBox')?.value || buildCaption();

    if (navigator.share && canvas) {
      try {
        const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
        const file = new File([blob], `aryalayl-quote-${state.format}.png`, { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: 'Aryalayl (ارياليل) — Kutipan Islami',
            text: caption,
            files: [file]
          });
          return;
        }
        await navigator.share({
          title: 'Aryalayl (ارياليل) — Kutipan Islami',
          text: caption,
          url: window.location.href
        });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }

    // Fallback: download PNG + copy caption for Instagram desktop users
    downloadInstagramPng();
    await copyCaption(false);
    if (window.AryalaylToast) {
      window.AryalaylToast('PNG diunduh & caption disalin! Buka Instagram untuk langsung mengunggah.');
    }
  }

  async function copyCaption(showToast = true) {
    const caption = document.getElementById('igCaptionBox')?.value || buildCaption();
    try {
      await navigator.clipboard.writeText(caption);
      if (showToast && window.AryalaylToast) {
        window.AryalaylToast('Caption & hashtag Instagram disalin ke clipboard.');
      }
    } catch {
      const box = document.getElementById('igCaptionBox');
      if (box) {
        box.select();
        document.execCommand('copy');
        if (showToast && window.AryalaylToast) {
          window.AryalaylToast('Caption berhasil disalin.');
        }
      }
    }
  }

  function shareToPlatform(platform) {
    const text = document.getElementById('igCaptionBox')?.value || buildCaption();
    const url = window.location.href;
    const encodedText = encodeURIComponent(text);
    const encodedUrl = encodeURIComponent(url);

    let target = '';
    switch (platform) {
      case 'whatsapp':
        target = `https://wa.me/?text=${encodedText}%0A${encodedUrl}`;
        break;
      case 'x':
        target = `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`;
        break;
      case 'telegram':
        target = `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`;
        break;
      case 'facebook':
        target = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedText}`;
        break;
      case 'threads':
        target = `https://www.threads.net/intent/post?text=${encodedText}`;
        break;
      case 'copy-link':
        navigator.clipboard
          ?.writeText(`${text}\n${url}`)
          .then(() => window.AryalaylToast && window.AryalaylToast('Kutipan dan tautan berhasil disalin!'));
        return;
      default:
        return;
    }

    window.open(target, '_blank', 'noopener,noreferrer');
  }

  function open(quoteObj) {
    state.quote = {
      category: quoteObj.category || 'Aryalayl · Kutipan Islami',
      arabic: quoteObj.arabic || '',
      text: quoteObj.text || '',
      source: quoteObj.source || 'Aryalayl (ارياليل)',
      hashtags: quoteObj.hashtags || '#Aryalayl #QuotesIslami #SejarahIslam'
    };

    const modal = document.getElementById('shareStudioModal');
    if (modal) {
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    syncCaptionBox();
    // Wait for fonts if still loading, then draw crisp canvas
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(renderInstagramCanvas);
    }
    renderInstagramCanvas();
  }

  function close() {
    const modal = document.getElementById('shareStudioModal');
    if (modal) {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  function renderFormatAndThemePills() {
    const pick = window.AryalaylI18n?.pick || ((a) => a);
    const fmtLabels = {
      story: pick('IG Story (9:16)', 'ستوري إنستغرام (9:16)', 'IG Story (9:16)'),
      portrait: pick('IG Feed (4:5)', 'منشور إنستغرام (4:5)', 'IG Feed (4:5)'),
      square: pick('IG Square (1:1)', 'مربع إنستغرام (1:1)', 'IG Square (1:1)')
    };
    const themeLabels = {
      layl: pick('Layl Indigo', 'ليل أرياليل', 'Layl Indigo'),
      manuskrip: pick('Manuskrip', 'مخطوطة', 'Manuscript'),
      zamrud: pick('Zamrud Cordoba', 'زمرد قرطبة', 'Cordoba Emerald'),
      senja: pick('Senja Hijaz', 'شفق الحجاز', 'Hijaz Dusk')
    };

    const fmtWrap = document.getElementById('igFormatPills');
    if (fmtWrap) {
      fmtWrap.innerHTML = Object.entries(FORMATS)
        .map(
          ([key, val]) => `
        <button type="button" class="pill-option ${key === state.format ? 'active' : ''}" data-format="${key}">
          ${fmtLabels[key] || val.label}
        </button>
      `
        )
        .join('');
      fmtWrap.querySelectorAll('.pill-option').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.format = btn.dataset.format;
          fmtWrap.querySelectorAll('.pill-option').forEach((b) => b.classList.toggle('active', b === btn));
          renderInstagramCanvas();
        });
      });
    }

    const themeWrap = document.getElementById('igThemePills');
    if (themeWrap) {
      themeWrap.innerHTML = Object.entries(THEMES)
        .map(
          ([key, val]) => `
        <button type="button" class="pill-option ${key === state.theme ? 'active' : ''}" data-theme="${key}">
          ${themeLabels[key] || val.label}
        </button>
      `
        )
        .join('');
      themeWrap.querySelectorAll('.pill-option').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.theme = btn.dataset.theme;
          themeWrap.querySelectorAll('.pill-option').forEach((b) => b.classList.toggle('active', b === btn));
          renderInstagramCanvas();
        });
      });
    }
  }

  function init() {
    const modal = document.getElementById('shareStudioModal');
    const closeBtn = document.getElementById('shareCloseBtn');
    if (closeBtn) closeBtn.addEventListener('click', close);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) close();
      });
    }

    renderFormatAndThemePills();

    // Primary IG buttons
    const dlBtn = document.getElementById('igDownloadPngBtn');
    const nativeBtn = document.getElementById('igShareNativeBtn');
    const copyCapBtn = document.getElementById('igCopyCaptionBtn');
    if (dlBtn) dlBtn.addEventListener('click', downloadInstagramPng);
    if (nativeBtn) nativeBtn.addEventListener('click', shareNativeWithImage);
    if (copyCapBtn) copyCapBtn.addEventListener('click', () => copyCaption(true));

    // Social platform buttons
    document.querySelectorAll('[data-social-share]').forEach((btn) => {
      btn.addEventListener('click', () => shareToPlatform(btn.dataset.socialShare));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal && modal.classList.contains('open')) {
        close();
      }
    });
  }

  function rerender() {
    renderFormatAndThemePills();
    if (state.quote) {
      renderInstagramCanvas();
    }
  }

  window.AryalaylShare = {
    init,
    open,
    close,
    rerender
  };
})();
