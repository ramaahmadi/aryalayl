/* ==========================================================================
   ARYALAYL — Support & Donation System (Dukung Keberlanjutan Ilmu)
   - Konfigurasi terpusat di ARYALAYL_DONATE_CONFIG agar pemilik web mudah
     menambahkan QRIS, Saweria, Trakteer, Ko-fi, atau Rekening Bank Syariah.
   - Tanpa mengarang nomor rekening palsu: jika saluran pembayaran belum diisi,
     donatur diarahkan ke konfirmasi resmi langsung melalui @aryalayl Instagram
     + mendapat Kartu Apresiasi "Sahabat Ilmu Aryalayl" yang bisa diunduh.
   ========================================================================== */

(function () {
  // Pemilik web dapat mengisi tautan / rekening resmi di sini kapan saja:
  const ARYALAYL_DONATE_CONFIG = {
    whatsappNumber: '08999700096',
    whatsappDisplay: '0899-9700-096',
    whatsappBaseUrl: 'https://wa.me/628999700096',
    instagramUrl: 'https://www.instagram.com/aryalayl?fqnt=MWRhN3BuanVkYjVpeA==',
    instagramDmUrl: 'https://ig.me/m/aryalayl',
    instagramHandle: '@aryalayl',
    qrisImageUrl: '',
    saweriaUrl: '',
    trakteerUrl: '',
    kofiUrl: '',
    bankAccounts: []
  };

  const state = {
    amountIdr: 50000,
    purpose: 'Operasional Server & Pustaka 25 Kitab',
    donorName: '',
    donorNote: '',
    confirmed: false
  };

  function formatIdr(num) {
    const val = Math.max(1000, Number(num) || 0);
    return `Rp ${val.toLocaleString('id-ID')}`;
  }

  function formatUsdApprox(idr) {
    const usd = Math.max(1, Math.round((Number(idr) || 0) / 16000));
    return `≈ US$${usd}`;
  }

  function localizedPurpose(purpose) {
    const map = {
      'Operasional Server & Pustaka 25 Kitab': {
        ar: 'تشغيل الخوادم ومكتبة الـ25 كتاباً',
        en: 'Server Operations & 25-Volume Library'
      },
      'Riset Terjemahan 3 Bahasa': {
        ar: 'أبحاث الترجمة ثلاثية اللغات',
        en: 'Trilingual Translation Research'
      },
      'Ilustrasi & Peta Sejarah': {
        ar: 'الرسوم التوضيحية وخرائط التاريخ',
        en: 'Illustrations & Historical Maps'
      },
      'Pengembangan Umum Aryalayl': {
        ar: 'التطوير العام لمنصة أرياليل',
        en: 'General Aryalayl Development'
      }
    };
    const lang = window.AryalaylI18n?.getLang?.() || 'id';
    return map[purpose]?.[lang] || purpose;
  }

  function buildConfirmationText() {
    const lang = window.AryalaylI18n?.getLang?.() || 'id';
    const purp = localizedPurpose(state.purpose);
    const note = state.donorNote.trim();
    if (lang === 'ar') {
      const sender = state.donorName.trim() || 'فاعل خير';
      const noteLine = note ? `\nالدعاء / الرسالة: "${note}"` : '';
      return (
        `السلام عليكم ورحمة الله إدارة أرياليل،\n` +
        `أرغب (${sender}) في التبرع لدعم تطوير موقع أرياليل (ارياليل):\n` +
        `• القيمة: ${formatIdr(state.amountIdr)} (${formatUsdApprox(state.amountIdr)})\n` +
        `• التخصيص: ${purp}${noteLine}\n\n` +
        `يرجى تزويدي بوسيلة التحويل الرسمية. جزاكم الله خيراً كثيراً.`
      );
    }
    if (lang === 'en') {
      const sender = state.donorName.trim() || 'Servant of Allah';
      const noteLine = note ? `\nPrayer / Note: "${note}"` : '';
      return (
        `Assalamu'alaikum Aryalayl Admin,\n` +
        `I (${sender}) would like to make a donation to support Aryalayl (ارياليل):\n` +
        `• Amount: ${formatIdr(state.amountIdr)} (${formatUsdApprox(state.amountIdr)})\n` +
        `• Focus: ${purp}${noteLine}\n\n` +
        `Please share the official transfer / QRIS details. Jazakumullahu khairan katsiran.`
      );
    }
    const sender = state.donorName.trim() || 'Hamba Allah';
    const noteLine = note ? `\nDoa / Pesan: "${note}"` : '';
    return (
      `Assalamu'alaikum Admin Aryalayl,\n` +
      `Saya (${sender}) ingin berdonasi untuk pengembangan website Aryalayl (ارياليل):\n` +
      `• Nominal: ${formatIdr(state.amountIdr)} (${formatUsdApprox(state.amountIdr)})\n` +
      `• Fokus: ${state.purpose}${noteLine}\n\n` +
      `Mohon info metode transfer/QRIS tujuan resminya. Jazakumullahu khairan katsiran.`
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
          <img src="${ARYALAYL_DONATE_CONFIG.qrisImageUrl}" alt="QRIS Resmi Aryalayl" />
          <small>QRIS ${ARYALAYL_DONATE_CONFIG.instagramHandle}</small>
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
          <div class="donate-bank-item">
            <div>
              <strong>${t('dn.igTitle')}</strong>
              <span>${ARYALAYL_DONATE_CONFIG.instagramHandle} · ig.me/m/aryalayl</span>
            </div>
            <a href="${ARYALAYL_DONATE_CONFIG.instagramDmUrl}" id="donateIgQuickLink" target="_blank" rel="noopener noreferrer" class="btn-ghost-gold">${t('dn.openDm')}</a>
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

    box.querySelector('#donateIgQuickLink')?.addEventListener('click', copyForDirectInstagramDm);
  }

  function copyForDirectInstagramDm() {
    const pick = window.AryalaylI18n?.pick || ((a) => a);
    const msg = buildConfirmationText();
    try {
      navigator.clipboard?.writeText(msg).catch(() => {});
    } catch {}
    if (window.AryalaylToast) {
      window.AryalaylToast(
        pick(
          'Pesan donasi disalin! Membuka chat DM @aryalayl — tinggal tempel (Paste) lalu kirim.',
          'تم نسخ رسالة التبرع! جارٍ فتح محادثة @aryalayl المباشرة — الصق الرسالة وأرسلها.',
          'Donation message copied! Opening @aryalayl DM chat — just paste and send.'
        )
      );
    }
  }

  function syncDonateUI() {
    const pick = window.AryalaylI18n?.pick || ((a) => a);

    const presetVals = [25000, 50000, 100000, 250000, 500000];
    document.querySelectorAll('[data-donate-amount]').forEach((btn) => {
      const val = Number(btn.dataset.donateAmount);
      btn.classList.toggle('active', val === state.amountIdr);
    });
    const customBtn = document.getElementById('donateCustomTrigger');
    if (customBtn) {
      customBtn.classList.toggle('active', !presetVals.includes(state.amountIdr));
    }

    document.querySelectorAll('[data-donate-purpose]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.donatePurpose === state.purpose);
    });

    const customInput = document.getElementById('donateCustomInput');
    if (customInput && Number(customInput.value) !== state.amountIdr) {
      customInput.value = String(state.amountIdr);
    }

    const summaryEl = document.getElementById('donateSummaryLive');
    if (summaryEl) {
      const donateShort = pick('Donasi Aryalayl', 'تبرع أرياليل', 'Aryalayl Donation');
      summaryEl.innerHTML = `
        <span>${donateShort}</span>
        <strong>${formatIdr(state.amountIdr)} <small>(${formatUsdApprox(state.amountIdr)})</small></strong>
      `;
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

    const igConfirmBtn = document.getElementById('donateIgConfirmBtn');
    if (igConfirmBtn) {
      igConfirmBtn.href = ARYALAYL_DONATE_CONFIG.instagramDmUrl;
    }

    const igQuickLink = document.getElementById('donateIgQuickLink');
    if (igQuickLink) {
      igQuickLink.href = ARYALAYL_DONATE_CONFIG.instagramDmUrl;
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
    ctx.fillText('KARTU APRESIASI · SAHABAT ILMU ARYALAYL', 540, 265);

    ctx.fillStyle = '#ffffff';
    ctx.font = '700 54px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('Jazakumullahu Khairan Katsiran', 540, 395);

    const supporter = state.donorName.trim() || 'Sahabat Ilmu Aryalayl';
    ctx.fillStyle = '#e5c98f';
    ctx.font = '700 44px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(supporter, 540, 480);

    ctx.fillStyle = '#dcd5c6';
    ctx.font = '400 28px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`Donasi Ilmu · ${formatIdr(state.amountIdr)}`, 540, 565);
    ctx.fillStyle = '#9db2b5';
    ctx.font = '400 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`Fokus: ${state.purpose}`, 540, 615);

    ctx.fillStyle = '#e5c98f';
    ctx.font = '400 44px "Amiri", Georgia, serif';
    ctx.fillText('خَيْرُ النَّاسِ أَنْفَعُهُمْ لِلنَّاسِ', 540, 760);

    ctx.fillStyle = '#c4d0d1';
    ctx.font = 'italic 24px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('“Sebaik-baik manusia adalah yang paling bermanfaat bagi manusia lainnya.”', 540, 825);

    ctx.fillStyle = '#e5c98f';
    ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('aryalayl.vercel.app  ·  WA 08999700096  ·  @aryalayl', 540, 955);

    const a = document.createElement('a');
    a.download = `sahabat-ilmu-aryalayl-${Date.now()}.png`;
    a.href = canvas.toDataURL('image/png');
    a.click();
    if (window.AryalaylToast) window.AryalaylToast('Kartu Sahabat Ilmu @aryalayl berhasil diunduh!');
  }

  function open(presetAmount = null) {
    if (presetAmount) state.amountIdr = Number(presetAmount) || 50000;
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
      btn.addEventListener('click', () => {
        const amt = btn.dataset.openDonate ? Number(btn.dataset.openDonate) : null;
        open(amt || null);
      });
    });

    document.getElementById('donateCloseBtn')?.addEventListener('click', close);
    document.getElementById('donateModal')?.addEventListener('click', (e) => {
      if (e.target.id === 'donateModal') close();
    });

    document.querySelectorAll('[data-donate-amount]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.amountIdr = Number(btn.dataset.donateAmount) || 50000;
        syncDonateUI();
      });
    });

    document.getElementById('donateCustomTrigger')?.addEventListener('click', () => {
      document.getElementById('donateCustomInput')?.focus();
    });

    document.getElementById('donateCustomInput')?.addEventListener('input', (e) => {
      const raw = Number(String(e.target.value).replace(/[^\d]/g, ''));
      if (raw >= 1000) state.amountIdr = raw;
      syncDonateUI();
    });

    document.querySelectorAll('[data-donate-purpose]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.purpose = btn.dataset.donatePurpose;
        syncDonateUI();
      });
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

    document.getElementById('donateIgConfirmBtn')?.addEventListener('click', copyForDirectInstagramDm);

    document.getElementById('donateCopyConfirmBtn')?.addEventListener('click', () => {
      navigator.clipboard?.writeText(buildConfirmationText()).then(() => {
        if (window.AryalaylToast) {
          window.AryalaylToast('Pesan konfirmasi donasi disalin — siap dikirim ke WhatsApp 08999700096 atau DM @aryalayl!');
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
