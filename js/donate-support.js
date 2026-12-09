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

  function open() {
    state.confirmed = false;
    const modal = document.getElementById('donateModal');
    if (modal) {
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    renderExternalChannels();
    syncDonateUI();
  }

  function close() {
    const modal = document.getElementById('donateModal');
    if (modal) {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  function init() {
    document.querySelectorAll('[data-open-donate]').forEach((btn) => {
      btn.addEventListener('click', () => open());
    });

    document.getElementById('donateCloseBtn')?.addEventListener('click', close);
    document.getElementById('donateModal')?.addEventListener('click', (e) => {
      if (e.target.id === 'donateModal') close();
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
    });

    document.getElementById('donateEditBackBtn')?.addEventListener('click', () => {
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
      const modal = document.getElementById('donateModal');
      if (e.key === 'Escape' && modal && modal.classList.contains('open')) close();
    });
  }

  document.addEventListener('DOMContentLoaded', init);

  function rerender() {
    renderExternalChannels();
    syncDonateUI();
  }

  window.AryalaylDonate = {
    open,
    close,
    rerender,
    config: ARYALAYL_DONATE_CONFIG
  };
})();
