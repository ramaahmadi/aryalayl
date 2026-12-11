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

  const PHOTO_TONES = {
    dark: 'rgba(8, 14, 18, ALPHA)',
    layl: 'rgba(8, 24, 31, ALPHA)',
    warm: 'rgba(42, 22, 14, ALPHA)'
  };

  const state = {
    quote: null,
    format: 'story',
    theme: 'layl',
    photoImg: null,
    photoUrl: '',
    photoName: '',
    useCustomPhoto: false,
    photoTone: 'dark',
    photoOverlay: 0.56,
    photoFocus: 'center',
    photoBlur: 0,
    photoFrame: true,
    pendingFallbackQuote: null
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

  function drawCoverPhoto(ctx, img, W, H, focusMode, blurPx) {
    const iw = img.naturalWidth || img.width || W;
    const ih = img.naturalHeight || img.height || H;
    const scale = Math.max(W / iw, H / ih);
    const drawW = iw * scale;
    const drawH = ih * scale;
    const focusY = focusMode === 'top' ? 0.14 : focusMode === 'bottom' ? 0.86 : 0.5;
    const dx = (W - drawW) / 2;
    const dy = (H - drawH) * focusY;

    ctx.save();
    if (blurPx > 0) {
      const bleed = blurPx * 2.5;
      ctx.filter = `blur(${blurPx * 1.6}px)`;
      ctx.drawImage(img, dx - bleed, dy - bleed, drawW + bleed * 2, drawH + bleed * 2);
    } else {
      ctx.drawImage(img, dx, dy, drawW, drawH);
    }
    ctx.restore();
  }

  function renderInstagramCanvas() {
    const canvas = document.getElementById('igPreviewCanvas');
    if (!canvas || !state.quote) return;

    const fmt = FORMATS[state.format] || FORMATS.story;
    const baseTheme = THEMES[state.theme] || THEMES.layl;
    const hasPhoto = Boolean(state.useCustomPhoto && state.photoImg);

    const th = hasPhoto
      ? {
          accent: '#e5c98f',
          accentSoft: 'rgba(229, 201, 143, 0.38)',
          textMain: '#ffffff',
          textArabic: '#f5dfb0',
          textMuted: '#e3e8e9'
        }
      : baseTheme;

    canvas.width = fmt.width;
    canvas.height = fmt.height;
    const ctx = canvas.getContext('2d');
    const W = fmt.width;
    const H = fmt.height;

    if (hasPhoto) {
      drawCoverPhoto(ctx, state.photoImg, W, H, state.photoFocus, state.photoBlur);

      const toneTpl = PHOTO_TONES[state.photoTone] || PHOTO_TONES.dark;
      ctx.fillStyle = toneTpl.replace('ALPHA', state.photoOverlay.toFixed(2));
      ctx.fillRect(0, 0, W, H);

      // Gentle vignette so text block stays crisp regardless of photo highlights
      const vignette = ctx.createLinearGradient(0, 0, 0, H);
      vignette.addColorStop(0, 'rgba(0, 0, 0, 0.28)');
      vignette.addColorStop(0.5, 'rgba(0, 0, 0, 0.08)');
      vignette.addColorStop(1, 'rgba(0, 0, 0, 0.36)');
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, W, H);
    } else {
      // Background gradient
      const grad = ctx.createLinearGradient(0, 0, W * 0.35, H);
      grad.addColorStop(0, baseTheme.bgTop);
      grad.addColorStop(1, baseTheme.bgBottom);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      // Soft radial lantern glow near top-center
      const glow = ctx.createRadialGradient(W / 2, H * 0.22, 20, W / 2, H * 0.22, W * 0.65);
      glow.addColorStop(0, baseTheme.accentSoft);
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);
    }

    // Double classical manuscript frame (always on gradient themes, toggleable on photo)
    const pad = 64;
    if (!hasPhoto || state.photoFrame) {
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
    }

    if (hasPhoto) {
      ctx.save();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.52)';
      ctx.shadowBlur = 12;
      ctx.shadowOffsetY = 2;
    }

    // Top Emblem & Category
    const isStory = state.format === 'story';
    const isSquare = state.format === 'square';
    const topY = isStory ? 235 : isSquare ? 155 : 175;
    drawCrescent(ctx, W / 2, topY - 46, 20, th.accent);

    ctx.textAlign = 'center';
    ctx.fillStyle = th.accent;
    ctx.font = '600 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText((state.quote.category || 'ارياليل · KHAZANAH ISLAM').toUpperCase(), W / 2, topY + 14);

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

    // Bottom Brand Footer (ارياليل · @aryalayl) safely inside inner frame
    const footerY = H - (isStory ? 242 : 216);
    drawGeometricOrnament(ctx, W / 2, footerY - 34, 7, th.accent);

    ctx.fillStyle = th.textArabic;
    ctx.font = '700 44px "Amiri", serif';
    ctx.fillText('ارياليل', W / 2, footerY + 26);

    ctx.fillStyle = th.textMuted;
    ctx.font = '500 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('@aryalayl · instagram.com/aryalayl · Sejarah & Khazanah Islam', W / 2, footerY + 72);

    if (hasPhoto) {
      ctx.restore();
    }
  }

  const CAPTION_REFLECTIONS = {
    tawakal: {
      id: [
        'Kadang yang membuat hati terasa penuh sesak bukanlah beratnya kenyataan hari ini, melainkan skenario kekhawatiran tentang hari esok yang belum tentu terjadi. Tenang saja—kamu tidak diminta mengendalikan seluruh hasil akhir, cukup tunaikan bagian terbaikmu hari ini dengan niat yang lurus.',
        'Melalui pengingat lembut ini, mari belajar meletakkan rasa cemas di tempat yang semestinya: dalam doa dan tawakal yang tenang kepada Sang Pemilik Takdir. Tarik napas dalam, perbaiki langkah kecilmu malam ini, lalu biarkan Allah menjaga sisanya.'
      ],
      ar: [
        'غالباً لا يُتعب القلب ثقلُ اللحظة الحاضرة بقدر ما تُتعبه مخاوف الغد وتوقعاته المرهقة. لم يُطلب منك أن تضمن النتائج كاملة، بل أن تسعى بصدق اليوم وتُحسن الظن بربك.',
        'اترك مساحةً للسكينة في قلبك هذه الليلة، وافتح نافذةً للرجاء والدعاء، واثقاً أن تدبير الله لك ألطف وأحكم مما تتصوّر.'
      ],
      en: [
        'Most of the exhaustion we carry comes not from today’s real weight, but from replaying tomorrow’s anxieties before they even arrive. You are only asked to show up with sincere effort today and leave outcomes in wiser hands.',
        'Take a quiet breath tonight, release the urge to control every detail, and trust that the One who guided you this far knows exactly how to carry you through.'
      ]
    },
    ketenangan: {
      id: [
        'Di tengah derasnya linimasa yang tak pernah berhenti bergerak, jiwa kita diam-diam merindukan ruang jeda yang hening dan jujur. Terlalu sering menatap pencapaian orang lain hanya membuat kita lupa mensyukuri perjalanan indah yang sedang Allah rangkai untuk kita.',
        'Luangkan beberapa menit sebelum terlelap untuk meletakkan layar, menenangkan pikiran, dan menyapa Allah lewat dzikir yang pelan. Ketenangan yang sejati selalu tumbuh dari hati yang ingat kepada Penciptanya.'
      ],
      ar: [
        'وسط ضجيج المنصات وسرعة الأخبار اليومية، يشتاق القلب إلى لحظة صدقٍ وسكون بعيداً عن المقارنات المتعبة. كثيراً ما تنبع الطمأنينة حين نتوقف عن الركض ونعود بقلوبنا إلى ذكر الله.',
        'امنح نفسك دقائق هادئة بعيداً عن الشاشة الليلة، واستعد توازن روحك بدعاءٍ صادق يملأ صدرك سكينةً ورضا.'
      ],
      en: [
        'Amid endless feeds and curated highlights, our souls quietly ache for stillness and honesty. Comparing your behind-the-scenes chapter to someone else’s highlight reel only drains gratitude.',
        'Step back from the screen for a few minutes tonight, breathe slowly, and reconnect your heart with remembrance and quiet prayer.'
      ]
    },
    lelah: {
      id: [
        'Ada hari-hari ketika tugas kuliah, pekerjaan, dan tanggung jawab hidup terasa menumpuk di waktu yang bersamaan. Wajar jika raga merasa letih—bahkan para pejuang terbaik pun butuh waktu untuk menarik napas sebelum melangkah lagi.',
        'Yang perlu selalu kita ingat adalah bahwa setiap keringat, rasa penat, dan sabar yang dijalani di jalan yang halal sedang dihitung oleh Allah sebagai amal baik. Istirahatkan dirimu secukupnya, lalu lanjutkan dengan hati yang lebih lapang.'
      ],
      ar: [
        'تمرّ أيام تتزاحم فيها مسؤوليات الدراسة والعمل حتى يشعر المرء بضيق الوقت وثقل الطريق. والتعب البشري طبيعي، لكن الأجمل أن يتحوّل هذا الجهد بالنية الصالحة إلى عبادةٍ وأجر.',
        'خذ قسطاً من الراحة، وجدّد نيتك لله، وتذكّر أن الله لا يضيع تعب من أحسن السعي وصبر.'
      ],
      en: [
        'Some seasons pile study, work, and responsibilities onto the same week, leaving both mind and shoulders heavy. Feeling tired does not mean you are failing; it simply means you are human.',
        'Remember that every honest effort made with pure intention carries lasting worth with Allah. Rest briefly, renew your purpose, and keep stepping forward gently.'
      ]
    },
    ikhlaskan: {
      id: [
        'Tidak semua hal yang kita inginkan ternyata cocok untuk menjaga keutuhan hati dan masa depan kita. Ketika satu pintu tertutup atau rencana yang disusun rapi berbelok arah, di balik layar ada kasih sayang Allah yang sedang melindungi langkah kita.',
        'Belajar mengikhlaskan memang tidak pernah instan, tetapi kepercayaan kepada hikmah Allah selalu memberi ruang bagi harapan baru yang jauh lebih menenangkan.'
      ],
      ar: [
        'ليست كل الأشياء التي نتمناها خيرًا لقلوبنا ومستقبلنا؛ فكثيراً ما يحمل المنع في طيّاته حفظاً ولطفاً خفياً لا ندركه إلا بعد حين.',
        'حين تتسع ثقتك بحكمة الله، يصبح الرضا باباً للطمأنينة وبدايةً لأقدار أجمل مما خطّطت له.'
      ],
      en: [
        'Not everything we hope for is meant to stay, because sometimes what walks away was quietly protecting our peace. When doors close or plans shift unexpectedly, unseen mercy is often at work.',
        'Letting go takes patience, yet trusting Allah’s broader view slowly clears the ache and makes room for what truly fits your soul.'
      ]
    },
    bangkit: {
      id: [
        'Setiap manusia pernah tergelincir, menunda kebaikan, atau merasa jauh dari versi terbaik dirinya sendiri. Namun pintu kembali kepada Allah tidak pernah dikunci selama kita masih mau mengetuknya dengan penyesalan yang jujur.',
        'Jangan biarkan rasa bersalah menghentikan langkah hijrahmu. Mulailah lagi hari ini dari satu amalan ringan yang konsisten, karena rahmat Allah selalu jauh lebih luas daripada masa lalu kita.'
      ],
      ar: [
        'كل إنسان معرّض للتعثر والفتور، لكن أجمل ما في رحلة الإيمان أن باب العودة إلى الله مفتوح دائماً لمن أقبل بصدق وندم.',
        'لا تدع أخطاء الأمس تقعدك عن البداية الجديدة؛ خطوة صادقة اليوم قد تغيّر مسار حياتك كله نحو النور.'
      ],
      en: [
        'Everyone stumbles, drifts, or feels miles away from their best intentions at times. What matters most is never letting shame keep you from returning to the One who loves sincere repentance.',
        'Begin again today with one honest step—no past chapter is too heavy for Allah’s mercy to rewrite with light.'
      ]
    },
    sahabat: {
      id: [
        'Lingkungan dan teman terdekat perlahan membentuk cara kita berpikir, berbicara, hingga memandang arah hidup. Di usia muda yang penuh persimpangan, memiliki sahabat yang berani mengingatkan kita saat mulai lalai adalah rezeki yang tak ternilai.',
        'Mari terus menjadi teman yang membawa kesejukan sekaligus menjaga hati bersama-sama dalam kebaikan—baik di dunia nyata maupun di ruang digital.'
      ],
      ar: [
        'الصحبة الصالحة تصنع أثراً عميقاً في ثبات القلب واستقامة الفكر، ووجود صديق يذكّرك بالخير عند الغفلة نعمةٌ لا تُقدّر بثمن.',
        'احرص على أن تكون قريباً ممن يرفعون همتك نحو العلم والعمل الصالح، وكن أنت أيضاً ذلك الصديق المضيء لغيرك.'
      ],
      en: [
        'The company you keep quietly shapes your habits, your standards, and the direction of your heart. Having even a small circle that pulls you gently toward goodness is a priceless blessing.',
        'Strive to walk alongside friends who remind you of purpose, and be that steady, uplifting presence for the people around you too.'
      ]
    },
    waktuTakdir: {
      id: [
        'Fase usia dua puluhan dan pencarian jati diri sering membuat kita cemas saat melihat pencapaian orang lain tampak lebih cepat. Padahal setiap orang berjalan di jalur dan jam takdir yang berbeda, yang dirancang khusus sesuai kebutuhannya masing-masing.',
        'Fokuslah mematangkan diri, merawat doa, dan mengerjakan amanah di depan mata—sebab apa yang sudah ditakdirkan untukmu tak akan pernah tersesat mencari waktunya.'
      ],
      ar: [
        'المقارنة بتوقيت الآخرين تسرق بهجة السعي؛ فلكل شخص مسارٌ وزمنٌ كتبه الله له بحكمة بالغة، وما قُدّر لك لن يسبقه أحد إليك.',
        'ركّز على بناء نفسك اليوم وإتقان ما بين يديك، فالأرزاق والفرص تأتي في وقتها الأجمل لا قبل أوانها.'
      ],
      en: [
        'Your twenties and seasons of transition easily tempt you to measure your pace against someone else’s calendar. Yet every soul unfolds on a timeline tailored by divine wisdom.',
        'Keep nurturing your skills, prayer, and character right where you are—what is truly written for you will never miss its appointed moment.'
      ]
    },
    malam: {
      id: [
        'Nama ارياليل terinspirasi dari keheningan malam—waktu ketika hiruk-pikuk dunia mereda dan doa terasa begitu dekat ke langit. Di saat mata dunia terpejam, sujud serta munajat yang lirih sering kali menjadi awal ketenangan jiwa.',
        'Simpan catatan kecil malam ini untuk berbincang dengan Allah tanpa perlu merangkai kata yang indah, cukup sampaikan seluruh harap dan lelahmu dengan tulus.'
      ],
      ar: [
        'اسم «أرياليل» يستلهم من سكون الليل حين تهدأ الأصوات وتصفو القلوب لمناجاة رب العالمين. في تلك اللحظات الخالصة يجد التعبُ راحته والقلقُ سكينته.',
        'اجعل لك خلوةً قصيرة مع الله هذه الليلة، وابثث فيها دعاءك بصدق؛ فالدعوات الصامتة في جوف الليل تفتح أبواب الفرج.'
      ],
      en: [
        'The name ارياليل draws from the quiet stillness of night—the hour when worldly noise fades and heartfelt prayer rises unobstructed. In those peaceful moments, weary hearts rediscover clarity and strength.',
        'Set aside a few unhurried minutes tonight to speak candidly with Allah; sincere whispers in the dark often become tomorrow’s answered light.'
      ]
    },
    sirah: {
      id: [
        'Perjalanan Sirah Nabawiyah mengajarkan bahwa keteguhan iman bukan berarti bebas dari rintangan, melainkan keberanian melangkah bersama keyakinan penuh kepada pertolongan Allah. Dari lembah Makkah hingga cahaya Madinah, setiap fase penuh dengan keteladanan strategis sekaligus kelembutan akhlak.',
        'Pelajari kronologi lengkap hijrah dan perjalanan dakwah Nabi ﷺ pada peta interaktif dan ensiklopedia kitab di ارياليل agar sejarah tidak sekadar terbaca, tetapi hidup di hati kita.'
      ],
      ar: [
        'تعلّمنا السيرة النبوية أن الثبات على الحق لا يعني غياب التحديات، بل يعني اليقين بمعية الله ولطفه في أشد الساعات، كما ظهر في رحلة الهجرة من مكة إلى المدينة.',
        'تأمّل محطات السيرة على الخريطة التفاعلية وفي صفحات المكتبة الرقمية بأرياليل لتستلهم من هدي النبوة نوراً لخطواتك اليوم.'
      ],
      en: [
        'The Prophetic Sirah shows us that steadfast faith is not the absence of hardship, but unwavering trust in Allah’s company through every narrow pass—from Makkah to the flourishing society of Madinah.',
        'Explore the full journey across our interactive historical atlas and multi-volume Sirah library on ارياليل.'
      ]
    },
    sejarah: {
      id: [
        'Membaca sejarah peradaban Islam membuka cakrawala berpikir kita agar tidak terjebak pada pandangan sesaat. Karya para sejarawan besar seperti Imam Ibnu Katsir dan Ibnu Iyas merangkai pelajaran dari kebangkitan hingga kejatuhan negeri-negeri terdahulu sebagai cermin kebijaksanaan.',
        'Jadikan kisah masa lalu sebagai kompas masa depan: ambillah hikmah ketekunan para ulama, keikhlasan para perintis, dan kerendahan hati menghadapi putaran zaman.'
      ],
      ar: [
        'قراءة التاريخ الإسلامي توسّع مدارك العقل وتمنح البصيرة عمقاً في فهم سنن الله في الأمم والدول، كما دوّنها كبار المؤرخين كابن كثير وابن إياس.',
        'تصفّح موسوعة البداية والنهاية وبدائع الزهور كاملة في أرياليل لتستخلص العبر وتستنير بتجارب الحضارة الإسلامية.'
      ],
      en: [
        'Studying Islamic history widens our perspective beyond fleeting headlines, letting us trace patterns of rise, resilience, and renewal recorded by masters like Ibn Kathir and Ibn Iyas.',
        'Browse complete historical chronicles and route maps on ارياليل so past wisdom becomes clarity for the road ahead.'
      ]
    },
    fikih: {
      id: [
        'Keindahan khazanah Fikih Empat Madzhab menunjukkan betapa luasnya keluasan ilmu dan adab para ulama salaf dalam memahami wahyu. Perbedaan pendapat dalam cabang ibadah bukan ruang perpecahan, melainkan kekayaan metodologi yang melatih sikap lapang dada dan saling menghormati.',
        'Dengan memahami dalil di balik setiap pandangan madzhab Hanafi, Maliki, Syafi’i, dan Hanbali, ibadah kita menjadi lebih tenang, berilmu, dan penuh adab.'
      ],
      ar: [
        'تُبرز دراسة الفقه على المذاهب الأربعة سعةَ أفق علمائنا الأجلاء وأدبهم الرفيع في الاستنباط ومراعاة الدليل، حيث يغدو الاختلاف المعتبر رحمةً وتيسيراً لا سبباً للتفرقة.',
        'تعمّق في كتاب الفقه على المذاهب الأربعة في أرياليل لتؤدي عبادتك على بصيرة وعلم وخشوع.'
      ],
      en: [
        'Exploring Comparative Fiqh across the four classical schools reveals the intellectual rigor and deep humility of our scholars. Respectful difference in legal details is a legacy of breadth and mercy, never division.',
        'Read the full 6-volume Jurisprudence of the Four Madhhabs on ارياليل to worship with deeper understanding and grace.'
      ]
    },
    ilmu: {
      id: [
        'Menuntut ilmu adalah perjalanan seumur hidup yang memuliakan akal sekaligus melembutkan hati. Dari rihlah para pencari hadits melintasi gurun dan lautan hingga kesungguhan kita membaca hari ini, niat yang tulus selalu mengubah proses belajar menjadi tangga menuju keberkahan.',
        'Jangan berkecil hati jika kemajuanmu terasa pelan—teruslah membaca, menyimak audio kajian, dan mengamalkan ilmu sedikit demi sedikit secara konsisten.'
      ],
      ar: [
        'طلبُ العلم رحلةٌ ممتدة مدى الحياة تُنير العقل وتُزكّي الروح، ومن صدق في سلوكه يسّر الله له أبواب الفهم والبركة.',
        'واصل القراءة والتعلم والاستماع بانتظام في أرياليل، ولو بخطوات يسيرة يومياً؛ فإن قليل العلم الدائم يثمر أثراً عظيماً.'
      ],
      en: [
        'Seeking beneficial knowledge is a lifelong journey that sharpens the mind while softening the heart. Every sincere step toward learning transforms ordinary effort into lasting barakah.',
        'Stay steady in reading, reflecting, and practicing one insight at a time—consistency always outlasts rushed intensity.'
      ]
    },
    adabAkhlak: {
      id: [
        'Pada akhirnya, kedalaman ilmu dan banyaknya ibadah paling tampak melalui kelembutan akhlak, kejujuran hati, serta cara kita memperlakukan sesama. Kemampuan menahan amarah, memilih kata yang baik di media sosial, serta menjaga ketulusan di ruang sepi adalah cermin kedewasaan iman.',
        'Semoga Allah menghiasi lisan kita dengan tutur kata yang meneduhkan dan menjaga hati kita agar senantiasa bersih dari kesombongan.'
      ],
      ar: [
        'الغاية الكبرى من العلم والعبادة هي تزكية النفس وحسن الخلق، فيظهر أثر الإيمان في لين الكلمة، وضبط الغضب، ومراقبة الله في السر والعلن.',
        'نسأل الله أن يجمّل أخلاقنا، ويطهر قلوبنا من الكبر والغل، ويجعلنا مفاتيح للخير أينما حللنا.'
      ],
      en: [
        'Ultimately, the fruit of faith and knowledge shines through character: gentle speech, patience under pressure, and quiet integrity when nobody is watching.',
        'Ask Allah to refine our hearts, guard our tongues online and offline, and make our presence a source of calm for others.'
      ]
    },
    remaja: {
      id: [
        'Masa muda adalah fase paling berharga untuk menanam benih kebiasaan baik, keberanian bermimpi besar, dan kedekatan yang akrab dengan Al-Qur’an. Tidak apa-apa jika saat ini kamu masih merintis dari nol—yang terpenting adalah arah langkahmu terus mengarah pada rida Allah.',
        'Jadikan setiap langkah hari ini bernilai ibadah dan manfaat seluas mungkin bagi keluarga serta sekitarmu. Simpan dan bagikan pengingat harian ini kepada teman perjuanganmu.'
      ],
      ar: [
        'مرحلة الشباب هي أنفسُ سنوات العمر لبناء العادات الصالحة، وترسيخ الهمة العالية، وربط القلب بالقرآن والعلم النافع.',
        'لا تستصغر ما تبدأ به اليوم؛ فبذور الخير التي تغرسها في شبابك ستؤتي أكلها نوراً وبركة في حياتك كلها.'
      ],
      en: [
        'Youth is a golden window to plant steady habits, nurture noble ambitions, and anchor your life around purpose. You do not need everything figured out today—simply keep walking in the right direction.',
        'Turn today’s energy into meaningful growth and quiet service, and share this daily reminder with someone walking a similar path.'
      ]
    }
  };

  function resolveCaptionThemeKey(q) {
    const id = String(q.id || '').toLowerCase();
    const textBlob = `${q.category || ''} ${q.source || ''} ${q.component || ''}`.toLowerCase();

    const byId = {
      'qy-01': 'tawakal',
      'qy-02': 'ketenangan',
      'qy-03': 'lelah',
      'qy-04': 'ikhlaskan',
      'qy-05': 'bangkit',
      'qy-06': 'sahabat',
      'qy-07': 'waktuTakdir',
      'qy-08': 'adabAkhlak',
      'qy-09': 'malam',
      'qy-10': 'adabAkhlak',
      'qy-11': 'ilmu',
      'qy-12': 'adabAkhlak',
      'qy-13': 'waktuTakdir',
      'qy-14': 'tawakal',
      'qy-15': 'malam',
      'qy-16': 'lelah',
      'qy-17': 'ikhlaskan',
      'qy-18': 'ketenangan',
      'qy-19': 'adabAkhlak',
      'qy-20': 'waktuTakdir',
      'qy-21': 'remaja',
      'qy-22': 'ketenangan',
      'qy-23': 'adabAkhlak',
      'qy-24': 'remaja',
      'qy-25': 'tawakal',
      'qy-26': 'remaja',
      'qy-27': 'remaja',
      'qy-28': 'bangkit',
      'qy-29': 'bangkit',
      'qy-30': 'ketenangan',
      'qy-31': 'malam',
      'q-aryalayl-1': 'malam',
      'q-sirah-1': 'sirah',
      'q-bidayah-1': 'sejarah',
      'q-badai-1': 'sejarah',
      'q-fikih-1': 'fikih',
      'q-peta-1': 'ilmu',
      'q-pemahaman-1': 'adabAkhlak',
      'q-fikih-2': 'fikih',
      'q-sejarah-2': 'sirah'
    };
    if (byId[id]) return byId[id];

    if (textBlob.includes('sirah') || textBlob.includes('hijrah') || textBlob.includes('fathu') || textBlob.includes('السيرة')) return 'sirah';
    if (textBlob.includes('fikih') || textBlob.includes('madzhab') || textBlob.includes('syafi') || textBlob.includes('الفقه')) return 'fikih';
    if (textBlob.includes('bidayah') || textBlob.includes('badai') || textBlob.includes('bada\'i') || textBlob.includes('sejarah') || textBlob.includes('التاريخ')) return 'sejarah';
    if (textBlob.includes('malam') || textBlob.includes('tahajud') || textBlob.includes('aryalayl') || textBlob.includes('الليل')) return 'malam';
    if (textBlob.includes('ilmu') || textBlob.includes('rihlah') || textBlob.includes('العلم')) return 'ilmu';
    if (textBlob.includes('pemahaman') || textBlob.includes('tazkiyatun') || textBlob.includes('hati') || textBlob.includes('adab')) return 'adabAkhlak';
    if (textBlob.includes('remaja') || textBlob.includes('شباب') || textBlob.includes('youth')) return 'remaja';
    return 'ilmu';
  }

  function buildCaption() {
    if (!state.quote) return '';
    const lang = window.AryalaylI18n?.getLang?.() || 'id';
    const themeKey = resolveCaptionThemeKey(state.quote);
    const themePack = CAPTION_REFLECTIONS[themeKey] || CAPTION_REFLECTIONS.ilmu;
    const paras = themePack[lang] || themePack.id;
    const cleanCat = (state.quote.category || 'ارياليل · Renungan Islami').trim();
    const sourceLine = state.quote.source ? state.quote.source.trim() : 'ارياليل';
    const rawOrigin = typeof window !== 'undefined' ? window.location.origin : '';
    const siteUrl =
      /^https?:\/\//i.test(rawOrigin) && !/localhost|127\.0\.0\.1/i.test(rawOrigin)
        ? rawOrigin
        : 'https://aryalayl.vercel.app';

    const parts = [];
    if (lang === 'ar') {
      parts.push(`✨ تأملات أرياليل | ${cleanCat}`);
      parts.push('');
      parts.push(paras[0]);
      parts.push('');
      parts.push(paras[1]);
      parts.push('');
      parts.push(`📖 المرجع الملهم: ${sourceLine}`);
      parts.push('🌙 اكتشف الخرائط التاريخية وموسوعة الـ 25 كتاباً عبر أرياليل · @aryalayl');
      parts.push(`🔗 ${siteUrl}`);
    } else if (lang === 'en') {
      parts.push(`✨ ارياليل Evening Reflection | ${cleanCat}`);
      parts.push('');
      parts.push(paras[0]);
      parts.push('');
      parts.push(paras[1]);
      parts.push('');
      parts.push(`📖 Inspired by: ${sourceLine}`);
      parts.push('🌙 Explore the interactive Islamic atlas & 25-volume classic library on ارياليل · @aryalayl');
      parts.push(`🔗 ${siteUrl}`);
    } else {
      parts.push(`✨ Renungan Malam ارياليل | ${cleanCat}`);
      parts.push('');
      parts.push(paras[0]);
      parts.push('');
      parts.push(paras[1]);
      parts.push('');
      parts.push(`📖 Terinspirasi dari: ${sourceLine}`);
      parts.push('🌙 Simpan, amalkan & jelajahi peta sejarah serta khazanah kitab klasik lengkap di ارياليل · @aryalayl');
      parts.push(`🔗 ${siteUrl}`);
    }

    parts.push('');
    parts.push(state.quote.hashtags || '#Aryalayl #RenunganIslami #SejarahIslam #KitabKlasik');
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
            title: 'ارياليل — Kutipan Islami',
            text: caption,
            files: [file]
          });
          return;
        }
        await navigator.share({
          title: 'ارياليل — Kutipan Islami',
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

  let shareHistoryPushed = false;
  let suppressSharePopstate = false;

  function isOpen() {
    return Boolean(document.getElementById('shareStudioModal')?.classList.contains('open'));
  }

  function open(quoteObj, opts = {}) {
    state.quote = {
      id: quoteObj.id || quoteObj.quoteId || '',
      component: quoteObj.component || '',
      category: quoteObj.category || 'ارياليل · Kutipan Islami',
      arabic: quoteObj.arabic || '',
      text: quoteObj.text || '',
      source: quoteObj.source || 'ارياليل',
      hashtags: quoteObj.hashtags || '#Aryalayl #QuotesIslami #SejarahIslam'
    };

    if (!opts.fromPopstate) {
      window.AryalaylApp?.saveCurrentScrollToHistory?.();
    }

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

    if (!opts.fromPopstate && history.pushState) {
      if (!shareHistoryPushed) {
        const curState = history.state && typeof history.state === 'object' ? history.state : {};
        const appSnap = window.AryalaylApp?.getStateSnapshot?.() || {};
        shareHistoryPushed = true;
        history.pushState(
          {
            ...appSnap,
            ...curState,
            aryalaylModal: 'share',
            shareQuote: state.quote
          },
          '',
          window.location.href
        );
      } else {
        const curState = history.state && typeof history.state === 'object' ? history.state : {};
        history.replaceState({ ...curState, aryalaylModal: 'share', shareQuote: state.quote }, '', window.location.href);
      }
    } else if (opts.fromPopstate) {
      shareHistoryPushed = true;
    }
  }

  function close(opts = {}) {
    const modal = document.getElementById('shareStudioModal');
    if (modal) {
      modal.classList.remove('open');
      if (!window.AryalaylReader?.isOpen?.()) {
        document.body.style.overflow = '';
      }
    }

    const hadHistory = shareHistoryPushed;
    shareHistoryPushed = false;
    if (!opts.fromPopstate && hadHistory && history.back) {
      suppressSharePopstate = true;
      history.back();
    }
  }

  function handlePopState(event) {
    if (suppressSharePopstate) {
      suppressSharePopstate = false;
      return true;
    }

    const st = event?.state;
    if (isOpen()) {
      if (st && st.aryalaylModal === 'share' && st.shareQuote) {
        open(st.shareQuote, { fromPopstate: true });
        return true;
      }
      close({ fromPopstate: true });
      if (st && !st.aryalaylReader && !st.aryalaylModal) {
        window.AryalaylApp?.applyStateFromHistory?.(st);
      }
      return true;
    }

    if (st && st.aryalaylModal === 'share' && st.shareQuote) {
      if (st.aryalaylReader && st.kitabId && window.AryalaylReader && !window.AryalaylReader.isOpen()) {
        window.AryalaylReader.open(st.kitabId, null, {
          initialPageIndex: Number(st.pageIndex) || 0,
          fromPopstate: true,
          depth: Number(st.readerDepth) || 1
        });
      }
      open(st.shareQuote, { fromPopstate: true });
      return true;
    }

    return false;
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
        <button type="button" class="pill-option ${!state.useCustomPhoto && key === state.theme ? 'active' : ''}" data-theme="${key}">
          ${themeLabels[key] || val.label}
        </button>
      `
        )
        .join('');
      themeWrap.querySelectorAll('.pill-option').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.theme = btn.dataset.theme;
          state.useCustomPhoto = false;
          themeWrap.querySelectorAll('.pill-option').forEach((b) => b.classList.toggle('active', b === btn));
          syncPhotoControlsUI();
          renderInstagramCanvas();
        });
      });
    }
  }

  function syncPhotoControlsUI() {
    const emptyRow = document.getElementById('igPhotoEmptyRow');
    const activeBar = document.getElementById('igPhotoActiveBar');
    const fineControls = document.getElementById('igPhotoFineControls');
    const thumb = document.getElementById('igPhotoThumb');
    const nameEl = document.getElementById('igPhotoFilename');
    const toggleBtn = document.getElementById('igToggleUsePhotoBtn');
    const overlayRange = document.getElementById('igOverlayRange');
    const overlayVal = document.getElementById('igOverlayVal');
    const blurRange = document.getElementById('igBlurRange');
    const blurVal = document.getElementById('igBlurVal');
    const frameToggle = document.getElementById('igPhotoFrameToggle');

    const hasLoaded = Boolean(state.photoImg && state.photoUrl);
    if (emptyRow) emptyRow.style.display = hasLoaded ? 'none' : 'flex';
    if (activeBar) activeBar.style.display = hasLoaded ? 'flex' : 'none';
    if (fineControls) fineControls.style.display = hasLoaded && state.useCustomPhoto ? 'flex' : 'none';

    if (thumb && state.photoUrl) thumb.src = state.photoUrl;
    if (nameEl) nameEl.textContent = state.photoName || 'photo.jpg';

    if (toggleBtn) {
      const t = window.AryalaylI18n?.t || ((k) => k);
      toggleBtn.classList.toggle('active', Boolean(state.useCustomPhoto));
      toggleBtn.textContent = state.useCustomPhoto
        ? (window.AryalaylI18n?.pick?.('Sedang Dipakai ✓', 'مفعّلة الآن ✓', 'Active ✓') || 'Active ✓')
        : (t('sh.usePhotoAgain') || 'Aktifkan Foto');
    }

    if (overlayRange) overlayRange.value = String(Math.round(state.photoOverlay * 100));
    if (overlayVal) overlayVal.textContent = `${Math.round(state.photoOverlay * 100)}%`;
    if (blurRange) blurRange.value = String(state.photoBlur);
    if (blurVal) blurVal.textContent = `${state.photoBlur}px`;
    if (frameToggle) frameToggle.checked = Boolean(state.photoFrame);

    document.querySelectorAll('#igPhotoTonePills .pill-option').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.photoTone === state.photoTone);
    });
    document.querySelectorAll('#igPhotoFocusPills .pill-option').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.photoFocus === state.photoFocus);
    });
    document.querySelectorAll('#igThemePills .pill-option').forEach((btn) => {
      btn.classList.toggle('active', !state.useCustomPhoto && btn.dataset.theme === state.theme);
    });
  }

  function loadPhotoFile(file) {
    const t = window.AryalaylI18n?.t || ((k) => k);
    if (!file || !file.type || !file.type.startsWith('image/')) {
      if (window.AryalaylToast) {
        window.AryalaylToast(t('sh.photoInvalidToast') || 'Mohon pilih berkas gambar yang valid.');
      }
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      const img = new Image();
      img.onload = () => {
        state.photoImg = img;
        state.photoUrl = dataUrl;
        state.photoName = file.name || 'foto-latar.jpg';
        state.useCustomPhoto = true;

        if (!state.quote && state.pendingFallbackQuote) {
          open(state.pendingFallbackQuote);
        } else if (state.pendingFallbackQuote && !document.getElementById('shareStudioModal')?.classList.contains('open')) {
          open(state.pendingFallbackQuote);
        }
        state.pendingFallbackQuote = null;

        syncPhotoControlsUI();
        renderInstagramCanvas();
        if (window.AryalaylToast) {
          window.AryalaylToast(t('sh.photoLoadedToast') || 'Foto latar berhasil dipasang!');
        }
      };
      img.onerror = () => {
        if (window.AryalaylToast) {
          window.AryalaylToast(t('sh.photoInvalidToast') || 'Mohon pilih berkas gambar yang valid.');
        }
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  }

  function clearCustomPhoto() {
    state.photoImg = null;
    state.photoUrl = '';
    state.photoName = '';
    state.useCustomPhoto = false;
    const input = document.getElementById('igPhotoInput');
    if (input) input.value = '';
    syncPhotoControlsUI();
    renderInstagramCanvas();
  }

  function triggerPhotoUpload(fallbackQuote) {
    if (fallbackQuote) {
      open(fallbackQuote);
    }
    const dropzone = document.getElementById('igPhotoDropzone');
    if (dropzone) {
      dropzone.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }
    const input = document.getElementById('igPhotoInput');
    if (input) input.click();
  }

  function initPhotoControls() {
    const input = document.getElementById('igPhotoInput');
    const uploadBtn = document.getElementById('igUploadPhotoBtn');
    const changeBtn = document.getElementById('igChangePhotoBtn');
    const resetBtn = document.getElementById('igResetPhotoBtn');
    const toggleBtn = document.getElementById('igToggleUsePhotoBtn');
    const dropzone = document.getElementById('igPhotoDropzone');
    const previewStage = document.querySelector('.ig-preview-stage');
    const overlayRange = document.getElementById('igOverlayRange');
    const blurRange = document.getElementById('igBlurRange');
    const frameToggle = document.getElementById('igPhotoFrameToggle');

    if (uploadBtn && input) uploadBtn.addEventListener('click', () => input.click());
    if (changeBtn && input) changeBtn.addEventListener('click', () => input.click());

    if (input) {
      input.addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (file) loadPhotoFile(file);
      });
    }

    if (resetBtn) resetBtn.addEventListener('click', clearCustomPhoto);

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        if (!state.photoImg) return;
        state.useCustomPhoto = !state.useCustomPhoto;
        syncPhotoControlsUI();
        renderInstagramCanvas();
      });
    }

    document.querySelectorAll('#igPhotoTonePills .pill-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.photoTone = btn.dataset.photoTone || 'dark';
        syncPhotoControlsUI();
        renderInstagramCanvas();
      });
    });

    document.querySelectorAll('#igPhotoFocusPills .pill-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.photoFocus = btn.dataset.photoFocus || 'center';
        syncPhotoControlsUI();
        renderInstagramCanvas();
      });
    });

    if (overlayRange) {
      overlayRange.addEventListener('input', () => {
        const pct = Math.max(15, Math.min(85, Number(overlayRange.value) || 56));
        state.photoOverlay = pct / 100;
        const valEl = document.getElementById('igOverlayVal');
        if (valEl) valEl.textContent = `${pct}%`;
        renderInstagramCanvas();
      });
    }

    if (blurRange) {
      blurRange.addEventListener('input', () => {
        const px = Math.max(0, Math.min(12, Number(blurRange.value) || 0));
        state.photoBlur = px;
        const valEl = document.getElementById('igBlurVal');
        if (valEl) valEl.textContent = `${px}px`;
        renderInstagramCanvas();
      });
    }

    if (frameToggle) {
      frameToggle.addEventListener('change', () => {
        state.photoFrame = Boolean(frameToggle.checked);
        renderInstagramCanvas();
      });
    }

    [dropzone, previewStage].forEach((zone) => {
      if (!zone) return;
      zone.addEventListener('dragover', (e) => {
        e.preventDefault();
        zone.classList.add('drag-over');
      });
      zone.addEventListener('dragleave', () => zone.classList.remove('drag-over'));
      zone.addEventListener('drop', (e) => {
        e.preventDefault();
        zone.classList.remove('drag-over');
        const file = e.dataTransfer?.files?.[0];
        if (file) loadPhotoFile(file);
      });
    });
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
    initPhotoControls();
    syncPhotoControlsUI();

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
    syncPhotoControlsUI();
    if (state.quote) {
      syncCaptionBox();
      renderInstagramCanvas();
    }
  }

  window.AryalaylShare = {
    init,
    open,
    close,
    isOpen,
    handlePopState,
    rerender,
    triggerPhotoUpload
  };
})();
