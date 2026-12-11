/* ==========================================================================
   ARYALAYL — Ruang Jariyah & Apresiasi Ilmu (Tanpa Patokan, Seikhlas Hati)
   - Bebas menentukan bentuk dan nilai titipan tanpa batas minimum maupun USD.
   - Saluran konfirmasi langsung melalui WhatsApp resmi 08999700096
     + Kartu Apresiasi "Sahabat Ilmu ارياليل" yang bisa diunduh.
   ========================================================================== */

(function () {
  const ARYALAYL_DONATE_CONFIG = {
    whatsappNumber: '08999700096',
    whatsappDisplay: '0899-9700-096',
    whatsappBaseUrl: 'https://wa.me/628999700096',
    qrisImageUrl: '',
    saweriaUrl: '',
    trakteerUrl: '',
    kofiUrl: '',
    bankAccounts: []
  };

  const state = {
    giftNote: '',
    donorName: '',
    donorNote: '',
    confirmed: false
  };

  function buildConfirmationText() {
    const lang = window.AryalaylI18n?.getLang?.() || 'id';
    const gift = state.giftNote.trim();
    const note = state.donorNote.trim();

    if (lang === 'ar') {
      const sender = state.donorName.trim() || 'محبّ للعلم';
      const giftLine = gift ? `\n• صيغة الإهداء: ${gift}` : '';
      const noteLine = note ? `\n• دعاء أو كلمة: "${note}"` : '';
      return (
        `السلام عليكم ورحمة الله إخوتي في أرياليل،\n` +
        `يسعدني (${sender}) أن أشارككم بغرسٍ من الخير وصدقةٍ جاريةٍ في واحة العلم بما تيسّر عن طيب نفس.` +
        `${giftLine}${noteLine}\n\n` +
        `بارك الله في المسعى وجمعنا على نور المعرفة.`
      );
    }

    if (lang === 'en') {
      const sender = state.donorName.trim() || 'Servant of Allah';
      const giftLine = gift ? `\n• Gift Note: ${gift}` : '';
      const noteLine = note ? `\n• Prayer / Wish: "${note}"` : '';
      return (
        `Assalamu'alaikum Friends at ارياليل,\n` +
        `I (${sender}) would love to share a freewill gift toward the ارياليل sanctuary of learning, in whatever measure feels easeful for me.` +
        `${giftLine}${noteLine}\n\n` +
        `May Allah place lasting light and barakah in this shared path of knowledge.`
      );
    }

    const sender = state.donorName.trim() || 'Hamba Allah';
    const giftLine = gift ? `\n• Catatan Titipan: ${gift}` : '';
    const noteLine = note ? `\n• Doa / Pesan: "${note}"` : '';
    return (
      `Assalamu'alaikum Sahabat ارياليل,\n` +
      `Saya (${sender}) ingin menitipkan hadiah kebaikan / jariyah ilmu di taman belajar ارياليل secara tulus dan seikhlasnya.` +
      `${giftLine}${noteLine}\n\n` +
      `Semoga menjadi amal jariyah yang menerangi langkah bersama. Silakan kabari cara penyaluran yang paling nyaman.`
    );
  }

  function buildWhatsappConfirmUrl() {
    return `${ARYALAYL_DONATE_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(buildConfirmationText())}`;
  }

  function renderExternalChannels() {
    const box = document.getElementById('donateChannelsBox');
    if (!box) return;
    const t = window.AryalaylI18n?.t || ((k) => k);
    const pick = window.AryalaylI18n?.pick || ((a) => a);

    const links = [];
    if (ARYALAYL_DONATE_CONFIG.saweriaUrl) {
      links.push(`<a href="${ARYALAYL_DONATE_CONFIG.saweriaUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">Saweria ↗</a>`);
    }
    if (ARYALAYL_DONATE_CONFIG.trakteerUrl) {
      links.push(`<a href="${ARYALAYL_DONATE_CONFIG.trakteerUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">Trakteer ↗</a>`);
    }
    if (ARYALAYL_DONATE_CONFIG.kofiUrl) {
      links.push(`<a href="${ARYALAYL_DONATE_CONFIG.kofiUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">Ko-fi / Global ↗</a>`);
    }

    const qrisHtml = ARYALAYL_DONATE_CONFIG.qrisImageUrl
      ? `
        <div class="donate-qris-wrap">
          <img src="${ARYALAYL_DONATE_CONFIG.qrisImageUrl}" alt="QRIS Resmi ارياليل" />
          <small>QRIS Resmi ارياليل</small>
        </div>
      `
      : '';

    const banksHtml = ARYALAYL_DONATE_CONFIG.bankAccounts.length
      ? `
        <div class="donate-bank-list">
          ${ARYALAYL_DONATE_CONFIG.bankAccounts
            .map(
              (b) => `
            <div class="donate-bank-item">
              <div>
                <strong>${b.bank}</strong>
                <span>${b.number} · a.n. ${b.holder}</span>
              </div>
              <button type="button" class="btn-ghost-gold" data-copy-bank="${b.number}">${t('qt.copy')}</button>
            </div>
          `
            )
            .join('')}
        </div>
      `
      : '';

    box.innerHTML = `
      ${qrisHtml}
      ${banksHtml}
      <div class="donate-direct-ig-note">
        <strong>${t('dn.chTitle')}</strong>
        <p style="margin-bottom:0.65rem;">${t('dn.chDescHtml')}</p>
        <div class="donate-bank-list">
          <div class="donate-bank-item">
            <div>
              <strong>${t('dn.waTitle')}</strong>
              <span>${ARYALAYL_DONATE_CONFIG.whatsappNumber} (${ARYALAYL_DONATE_CONFIG.whatsappDisplay})</span>
            </div>
            <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
              <button type="button" class="btn-ghost-gold" data-copy-bank="${ARYALAYL_DONATE_CONFIG.whatsappNumber}">${t('dn.copyWa')}</button>
              <a href="${buildWhatsappConfirmUrl()}" id="donateWaQuickLink" target="_blank" rel="noopener noreferrer" class="btn-ghost-gold">${t('dn.chatWa')}</a>
            </div>
          </div>
        </div>
      </div>
      ${links.length ? `<div class="donate-ext-links" style="margin-top:0.65rem;">${links.join('')}</div>` : ''}
    `;

    box.querySelectorAll('[data-copy-bank]').forEach((btn) => {
      btn.addEventListener('click', () => {
        navigator.clipboard?.writeText(btn.dataset.copyBank).then(() => {
          if (window.AryalaylToast) window.AryalaylToast(`${pick('Disalin', 'تم النسخ', 'Copied')}: ${btn.dataset.copyBank}`);
        });
      });
    });
  }

  function syncDonateUI() {
    const giftInput = document.getElementById('donateGiftInput');
    if (giftInput && giftInput.value !== state.giftNote) {
      giftInput.value = state.giftNote;
    }

    const msgBox = document.getElementById('donateConfirmMessage');
    if (msgBox) {
      msgBox.value = buildConfirmationText();
    }

    const waConfirmBtn = document.getElementById('donateWaConfirmBtn');
    if (waConfirmBtn) {
      waConfirmBtn.href = buildWhatsappConfirmUrl();
    }

    const waQuickLink = document.getElementById('donateWaQuickLink');
    if (waQuickLink) {
      waQuickLink.href = buildWhatsappConfirmUrl();
    }

    const resultCard = document.getElementById('donateConfirmStage');
    const formStage = document.getElementById('donateFormStage');
    if (resultCard && formStage) {
      formStage.style.display = state.confirmed ? 'none' : 'flex';
      resultCard.style.display = state.confirmed ? 'flex' : 'none';
    }
  }

  function downloadThankYouBadge() {
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1080;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const grad = ctx.createRadialGradient(540, 380, 40, 540, 540, 760);
    grad.addColorStop(0, '#163541');
    grad.addColorStop(0.65, '#0b1e25');
    grad.addColorStop(1, '#061014');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 1080);

    // Double ornamental gold border
    ctx.strokeStyle = 'rgba(229, 201, 143, 0.5)';
    ctx.lineWidth = 4;
    ctx.strokeRect(42, 42, 996, 996);
    ctx.strokeStyle = 'rgba(229, 201, 143, 0.25)';
    ctx.lineWidth = 2;
    ctx.strokeRect(60, 60, 960, 960);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#e5c98f';
    ctx.font = '700 76px "Amiri", Georgia, serif';
    ctx.fillText('ارياليل', 540, 205);

    ctx.fillStyle = '#c4d0d1';
    ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('KARTU APRESIASI · SAHABAT ILMU', 540, 265);

    ctx.fillStyle = '#ffffff';
    ctx.font = '700 54px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('Jazakumullahu Khairan Katsiran', 540, 395);

    const supporter = state.donorName.trim() || 'Sahabat Ilmu ارياليل';
    ctx.fillStyle = '#e5c98f';
    ctx.font = '700 44px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(supporter, 540, 480);

    ctx.fillStyle = '#dcd5c6';
    ctx.font = '400 28px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Titipan Kebaikan · Jariyah Cahaya Ilmu', 540, 565);

    if (state.giftNote.trim()) {
      ctx.fillStyle = '#9db2b5';
      ctx.font = '400 24px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(state.giftNote.trim().slice(0, 52), 540, 615);
    }

    ctx.fillStyle = '#e5c98f';
    ctx.font = '400 44px "Amiri", Georgia, serif';
    ctx.fillText('خَيْرُ النَّاسِ أَنْفَعُهُمْ لِلنَّاسِ', 540, 760);

    ctx.fillStyle = '#c4d0d1';
    ctx.font = 'italic 24px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('“Sebaik-baik manusia adalah yang paling bermanfaat bagi manusia lainnya.”', 540, 825);

    ctx.fillStyle = '#e5c98f';
    ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('aryalayl.vercel.app  ·  WhatsApp 08999700096', 540, 955);

    const a = document.createElement('a');
    a.download = `sahabat-ilmu-aryalayl-${Date.now()}.png`;
    a.href = canvas.toDataURL('image/png');
    a.click();
    if (window.AryalaylToast) window.AryalaylToast('Kartu Sahabat Ilmu berhasil diunduh!');
  }

  function getShareSiteUrl() {
    const rawOrigin = typeof window !== 'undefined' ? window.location.origin : '';
    if (/^https?:\/\//i.test(rawOrigin) && !/localhost|127\.0\.0\.1/i.test(rawOrigin)) {
      return rawOrigin;
    }
    return 'https://aryalayl.vercel.app';
  }

  function buildSiteShareText(langOverride = null) {
    const lang = langOverride || window.AryalaylI18n?.getLang?.() || 'id';
    const url = getShareSiteUrl();
    if (lang === 'ar') {
      return (
        `🌙 أرياليل (@aryalayl) — واحة معرفية لاستكشاف التاريخ الإسلامي وأمهات الكتب\n\n` +
        `تصفح خريطة مسارات الحضارة الإسلامية التفاعلية، واقرأ الكتب التراثية الكبرى باللغات الثلاث (العربية والإندونيسية والإنجليزية) مع جدول مقارنة الفقه على المذاهب الأربعة واستوديو البطاقات الإسلامية.\n\n` +
        `🔗 تفضل بزيارة الموقع ومشاركته لنشر العلم:\n${url}`
      );
    }
    if (lang === 'en') {
      return (
        `🌙 ارياليل (@aryalayl) — Interactive Sanctuary of Islamic History & Classical Knowledge\n\n` +
        `Explore the transcontinental Islamic journey atlas, read monumental classical works in Arabic, Indonesian & English, study the Four Madhabs matrix, and create shareable Islamic quote cards.\n\n` +
        `🔗 Visit & share this website to support spreading beneficial knowledge:\n${url}`
      );
    }
    return (
      `🌙 ارياليل (@aryalayl) — Portal Interaktif Sejarah, Kitab Klasik & Pemahaman Islam\n\n` +
      `Jelajahi peta perjalanan peradaban Islam, baca lengkap Al-Bidayah wa an-Nihayah, Bada'i az-Zuhur, Fikih Empat Madzhab & Sirah Nabawiyah dalam 3 bahasa, serta bagikan kutipan Islami bermartabat.\n\n` +
      `🔗 Kunjungi & bantu bagikan website ini sebagai dukungan jariyah ilmu:\n${url}`
    );
  }

  async function copyShareSiteText(text, toastMsg) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    if (window.AryalaylToast && toastMsg) {
      window.AryalaylToast(toastMsg);
    }
  }

  async function triggerNativeSiteShare(customMessage = null) {
    const lang = window.AryalaylI18n?.getLang?.() || 'id';
    const url = getShareSiteUrl();
    const message = (customMessage || buildSiteShareText(lang)).trim();
    const title =
      lang === 'ar'
        ? 'أرياليل — أطلس التاريخ الإسلامي ومكتبة الكتب التراثية'
        : lang === 'en'
        ? 'ارياليل — Islamic History Atlas & Classical Library'
        : 'ارياليل — Sejarah, Kitab Klasik & Pemahaman Islam';

    if (navigator.share) {
      try {
        await navigator.share({ title, text: message, url });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }

    const copiedToast =
      lang === 'ar'
        ? 'تم نسخ رسالة الدعوة ورابط الموقع للمشاركة!'
        : lang === 'en'
        ? 'Invitation message & website link copied for sharing!'
        : 'Pesan ajakan & tautan website disalin — siap dibagikan!';
    await copyShareSiteText(message, copiedToast);
  }

  function openSiteSharePlatform(platform, customMessage = null) {
    const lang = window.AryalaylI18n?.getLang?.() || 'id';
    const url = getShareSiteUrl();
    const text = (customMessage || buildSiteShareText(lang)).trim();
    const encUrl = encodeURIComponent(url);
    const encText = encodeURIComponent(text);

    if (platform === 'whatsapp') {
      window.open(`https://wa.me/?text=${encText}`, '_blank', 'noopener,noreferrer');
    } else if (platform === 'telegram') {
      window.open(`https://t.me/share/url?url=${encUrl}&text=${encText}`, '_blank', 'noopener,noreferrer');
    } else if (platform === 'x') {
      window.open(`https://twitter.com/intent/tweet?text=${encText}`, '_blank', 'noopener,noreferrer');
    } else if (platform === 'threads') {
      window.open(`https://www.threads.net/intent/post?text=${encText}`, '_blank', 'noopener,noreferrer');
    } else if (platform === 'facebook') {
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${encUrl}&quote=${encText}`, '_blank', 'noopener,noreferrer');
    } else if (platform === 'instagram') {
      const igToast =
        lang === 'ar'
          ? 'تم نسخ رابط الموقع ورسالة الدعم! الصقها في ستوري أو منشور إنستغرام @aryalayl.'
          : lang === 'en'
          ? 'Website link & message copied! Paste it in your Instagram Story or post and tag @aryalayl.'
          : 'Tautan & pesan ajakan website disalin! Tempelkan di Story atau Bio Instagram lalu tag @aryalayl.';
      copyShareSiteText(text, igToast);
      window.open('https://www.instagram.com/aryalayl?fqnt=MWRhN3BuanVkYjVpeA==', '_blank', 'noopener,noreferrer');
    }
  }

  function renderDonateShareSiteBox() {
    const box = document.getElementById('donateShareSiteBox');
    if (!box) return;
    const t = window.AryalaylI18n?.t || ((k) => k);
    const pick = window.AryalaylI18n?.pick || ((a) => a);

    box.innerHTML = `
      <div class="donate-share-site-head">
        <strong>↗ ${t('ss.inlineTitle')}</strong>
        <button type="button" class="btn-ghost-gold" id="donateOpenShareModalBtn">${t('ss.inlineMoreBtn')}</button>
      </div>
      <p class="donate-share-site-desc">${t('ss.inlineDesc')}</p>
      <div class="share-site-quick-pills">
        <button type="button" class="btn-ghost-gold" id="donateQuickNativeShareBtn">${t('ss.nativeBtn')}</button>
        <button type="button" class="btn-ghost-gold" id="donateQuickCopyUrlBtn">${t('ss.copyUrl')}</button>
        <button type="button" class="btn-ghost-gold" data-quick-site-platform="whatsapp">WhatsApp</button>
        <button type="button" class="btn-ghost-gold" data-quick-site-platform="telegram">Telegram</button>
        <button type="button" class="btn-ghost-gold" data-quick-site-platform="x">X</button>
        <button type="button" class="btn-ghost-gold" data-quick-site-platform="threads">Threads</button>
        <button type="button" class="btn-ghost-gold" data-quick-site-platform="facebook">Facebook</button>
      </div>
    `;

    document.getElementById('donateOpenShareModalBtn')?.addEventListener('click', () => {
      close({ keepHistory: true });
      openShareSite({ fromDonate: true });
    });
    document.getElementById('donateQuickNativeShareBtn')?.addEventListener('click', () => {
      triggerNativeSiteShare();
    });
    document.getElementById('donateQuickCopyUrlBtn')?.addEventListener('click', () => {
      const url = getShareSiteUrl();
      copyShareSiteText(url, `${pick('Tautan website disalin', 'تم نسخ رابط الموقع', 'Website link copied')}: ${url}`);
    });
    box.querySelectorAll('[data-quick-site-platform]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openSiteSharePlatform(btn.dataset.quickSitePlatform);
      });
    });
  }

  function syncShareSiteModal() {
    const urlInput = document.getElementById('shareSiteUrlInput');
    if (urlInput) urlInput.value = getShareSiteUrl();

    const msgBox = document.getElementById('shareSiteMessageBox');
    if (msgBox) msgBox.value = buildSiteShareText();
  }

  let donateHistoryDepth = 0;
  let shareSiteHistoryDepth = 0;
  let suppressDonateModalPopstate = false;

  function isDonateOpen() {
    return Boolean(document.getElementById('donateModal')?.classList.contains('open'));
  }

  function isShareSiteOpen() {
    return Boolean(document.getElementById('shareSiteModal')?.classList.contains('open'));
  }

  function openShareSite(opts = {}) {
    if (!opts.fromPopstate) {
      window.AryalaylApp?.saveCurrentScrollToHistory?.();
    }
    syncShareSiteModal();
    const modal = document.getElementById('shareSiteModal');
    if (modal) {
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    if (!opts.fromPopstate && history.pushState) {
      shareSiteHistoryDepth += 1;
      const appSnap = window.AryalaylApp?.getStateSnapshot?.() || {};
      history.pushState(
        {
          ...appSnap,
          aryalaylModal: 'shareSite',
          shareSiteFromDonate: Boolean(opts.fromDonate)
        },
        '',
        window.location.href
      );
    }
  }

  function closeShareSite(opts = {}) {
    const modal = document.getElementById('shareSiteModal');
    if (modal) {
      modal.classList.remove('open');
      if (!isDonateOpen() && !window.AryalaylShare?.isOpen?.() && !window.AryalaylReader?.isOpen?.()) {
        document.body.style.overflow = '';
      }
    }
    if (!opts.fromPopstate) {
      const steps = shareSiteHistoryDepth + donateHistoryDepth;
      shareSiteHistoryDepth = 0;
      donateHistoryDepth = 0;
      if (steps > 0 && history.go) {
        suppressDonateModalPopstate = true;
        history.go(-steps);
      }
    } else {
      shareSiteHistoryDepth = 0;
    }
  }

  function open(opts = {}) {
    if (!opts.fromPopstate) {
      window.AryalaylApp?.saveCurrentScrollToHistory?.();
    }
    state.confirmed = typeof opts.confirmed === 'boolean' ? opts.confirmed : false;
    const modal = document.getElementById('donateModal');
    if (modal) {
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    renderExternalChannels();
    renderDonateShareSiteBox();
    syncDonateUI();

    if (!opts.fromPopstate && history.pushState) {
      donateHistoryDepth = 1;
      const appSnap = window.AryalaylApp?.getStateSnapshot?.() || {};
      history.pushState(
        {
          ...appSnap,
          aryalaylModal: 'donate',
          donateConfirmed: Boolean(state.confirmed)
        },
        '',
        window.location.href
      );
    }
  }

  function close(opts = {}) {
    const modal = document.getElementById('donateModal');
    if (modal) {
      modal.classList.remove('open');
      if (!isShareSiteOpen() && !window.AryalaylShare?.isOpen?.() && !window.AryalaylReader?.isOpen?.()) {
        document.body.style.overflow = '';
      }
    }
    if (opts.keepHistory) return;

    const steps = donateHistoryDepth;
    donateHistoryDepth = 0;
    if (!opts.fromPopstate && steps > 0 && history.go) {
      suppressDonateModalPopstate = true;
      history.go(-steps);
    }
  }

  function handlePopState(event) {
    if (suppressDonateModalPopstate) {
      suppressDonateModalPopstate = false;
      return true;
    }

    const st = event?.state;
    if (isShareSiteOpen()) {
      if (st && st.aryalaylModal === 'shareSite') return true;
      closeShareSite({ fromPopstate: true });
      if (st && st.aryalaylModal === 'donate') {
        donateHistoryDepth = st.donateConfirmed ? 2 : 1;
        open({ fromPopstate: true, confirmed: Boolean(st.donateConfirmed) });
      } else {
        donateHistoryDepth = 0;
        if (st && !st.aryalaylReader && !st.aryalaylModal) {
          window.AryalaylApp?.applyStateFromHistory?.(st);
        }
      }
      return true;
    }

    if (isDonateOpen()) {
      if (st && st.aryalaylModal === 'donate') {
        state.confirmed = Boolean(st.donateConfirmed);
        donateHistoryDepth = state.confirmed ? 2 : 1;
        syncDonateUI();
        return true;
      }
      close({ fromPopstate: true });
      if (st && !st.aryalaylReader && !st.aryalaylModal) {
        window.AryalaylApp?.applyStateFromHistory?.(st);
      }
      return true;
    }

    if (st && st.aryalaylModal === 'shareSite') {
      shareSiteHistoryDepth = 1;
      donateHistoryDepth = st.shareSiteFromDonate ? 1 : 0;
      openShareSite({ fromPopstate: true, fromDonate: Boolean(st.shareSiteFromDonate) });
      return true;
    }

    if (st && st.aryalaylModal === 'donate') {
      donateHistoryDepth = st.donateConfirmed ? 2 : 1;
      open({ fromPopstate: true, confirmed: Boolean(st.donateConfirmed) });
      return true;
    }

    return false;
  }

  function init() {
    document.querySelectorAll('[data-open-donate]').forEach((btn) => {
      btn.addEventListener('click', () => open());
    });

    document.querySelectorAll('[data-open-share-site]').forEach((btn) => {
      btn.addEventListener('click', () => openShareSite());
    });

    document.getElementById('donateCloseBtn')?.addEventListener('click', close);
    document.getElementById('donateModal')?.addEventListener('click', (e) => {
      if (e.target.id === 'donateModal') close();
    });

    document.getElementById('shareSiteCloseBtn')?.addEventListener('click', closeShareSite);
    document.getElementById('shareSiteModal')?.addEventListener('click', (e) => {
      if (e.target.id === 'shareSiteModal') closeShareSite();
    });

    document.getElementById('shareSiteCopyUrlBtn')?.addEventListener('click', () => {
      const pick = window.AryalaylI18n?.pick || ((a) => a);
      const url = getShareSiteUrl();
      copyShareSiteText(url, `${pick('Tautan website disalin', 'تم نسخ رابط الموقع', 'Website link copied')}: ${url}`);
    });

    document.getElementById('shareSiteCopyMsgBtn')?.addEventListener('click', () => {
      const pick = window.AryalaylI18n?.pick || ((a) => a);
      const msg = document.getElementById('shareSiteMessageBox')?.value || buildSiteShareText();
      copyShareSiteText(
        msg,
        pick('Pesan ajakan & tautan website disalin!', 'تم نسخ رسالة الدعوة ورابط الموقع!', 'Invitation message & link copied!')
      );
    });

    document.getElementById('shareSiteNativeBtn')?.addEventListener('click', () => {
      const msg = document.getElementById('shareSiteMessageBox')?.value || buildSiteShareText();
      triggerNativeSiteShare(msg);
    });

    document.querySelectorAll('[data-share-site-platform]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const msg = document.getElementById('shareSiteMessageBox')?.value || buildSiteShareText();
        openSiteSharePlatform(btn.dataset.shareSitePlatform, msg);
      });
    });

    document.getElementById('donateGiftInput')?.addEventListener('input', (e) => {
      state.giftNote = e.target.value;
      syncDonateUI();
    });

    document.getElementById('donateNameInput')?.addEventListener('input', (e) => {
      state.donorName = e.target.value;
      syncDonateUI();
    });

    document.getElementById('donateNoteInput')?.addEventListener('input', (e) => {
      state.donorNote = e.target.value;
      syncDonateUI();
    });

    document.getElementById('donateProceedBtn')?.addEventListener('click', () => {
      state.confirmed = true;
      syncDonateUI();
      if (history.pushState) {
        donateHistoryDepth += 1;
        const appSnap = window.AryalaylApp?.getStateSnapshot?.() || {};
        history.pushState(
          {
            ...appSnap,
            aryalaylModal: 'donate',
            donateConfirmed: true
          },
          '',
          window.location.href
        );
      }
    });

    document.getElementById('donateEditBackBtn')?.addEventListener('click', () => {
      if (donateHistoryDepth > 1 && history.back) {
        history.back();
        return;
      }
      state.confirmed = false;
      syncDonateUI();
    });

    document.getElementById('donateCopyConfirmBtn')?.addEventListener('click', () => {
      navigator.clipboard?.writeText(buildConfirmationText()).then(() => {
        if (window.AryalaylToast) {
          window.AryalaylToast('Salam kebaikan disalin — siap dikirim ke WhatsApp 08999700096!');
        }
      });
    });

    document.getElementById('donateDownloadBadgeBtn')?.addEventListener('click', downloadThankYouBadge);

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      const shareM = document.getElementById('shareSiteModal');
      if (shareM && shareM.classList.contains('open')) {
        closeShareSite();
        return;
      }
      const donateM = document.getElementById('donateModal');
      if (donateM && donateM.classList.contains('open')) close();
    });
  }

  document.addEventListener('DOMContentLoaded', init);

  function rerender() {
    renderExternalChannels();
    renderDonateShareSiteBox();
    syncDonateUI();
    syncShareSiteModal();
  }

  window.AryalaylDonate = {
    open,
    close,
    openShareSite,
    closeShareSite,
    isDonateOpen,
    isShareSiteOpen,
    handlePopState,
    rerender,
    config: ARYALAYL_DONATE_CONFIG
  };
})();
