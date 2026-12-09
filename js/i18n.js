/* ==========================================================================
   ARYALAYL — Global Site-Wide Trilingual Localization Engine (ID · AR · EN)
   Mengatur bahasa seluruh antarmuka web (Beranda, Peta Sejarah, Lini Masa,
   Perpustakaan Kitab, Pemahaman & 4 Madzhab, Quotes & IG Studio, Donasi,
   Footer, Navigasi Mobile & Pembaca E-Book) serta arah tata letak LTR/RTL.
   ========================================================================== */

(function () {
  const SITE_LANG_KEY = 'aryalayl_site_lang_v1';

  const STRINGS = {
    id: {
      // Header & Nav
      'brand.tagline': 'Sejarah · Kitab · Pemahaman Islam',
      'nav.home': 'Beranda',
      'nav.map': 'Peta Perjalanan',
      'nav.timeline': 'Sejarah',
      'nav.library': 'Perpustakaan Kitab',
      'nav.pemahaman': 'Pemahaman Islam',
      'nav.quotes': 'Quotes & IG',
      'header.donate': 'Donasi',
      'header.studioIg': 'Studio IG',
      'header.langLabel': 'Bahasa Website',
      'mobile.home': 'Beranda',
      'mobile.map': 'Peta',
      'mobile.kitab': 'Kitab',
      'mobile.ilmu': 'Ilmu',
      'mobile.quotes': 'Quotes IG',

      // Hero & Portal Directory
      'hero.kicker': 'Khazanah Peradaban & Keilmuan Islam',
      'hero.title': 'Menyusuri Cahaya Sejarah & Kitab di Keheningan Malam',
      'hero.igConnected': 'Terhubung dengan akun resmi',
      'hero.igLink': '@aryalayl di Instagram ↗',
      'hero.leadHtml':
        'Aryalayl menghimpun peta perjalanan sejarah Islam lintas benua, pembaca kitab klasik lengkap—dari <em>Al-Bidayah wa an-Nihayah</em>, <em>Bada’i az-Zuhur</em>, <em>Fikih Empat Madzhab</em>, hingga <em>Sirah Nabawiyah</em>—serta studio kutipan Islami yang selaras dengan nuansa malam <strong>@aryalayl</strong>, adaptif di Mobile, Tablet, dan Desktop.',
      'hero.ctaMap': 'Buka Halaman Peta Sejarah',
      'hero.ctaLibrary': 'Buka Halaman Kitab (25 Jilid)',
      'hero.m1': 'Berkas & Jilid Kitab',
      'hero.m2Val': '4 Rute',
      'hero.m2': 'Atlas Perjalanan Sejarah',
      'hero.m3Val': '4 Madzhab',
      'hero.m3': 'Perbandingan Fikih',
      'hero.m4Val': '6 Halaman',
      'hero.m4': 'Portal Terstruktur',
      'hero.quoteNext': 'Kutipan Lain →',
      'hero.quoteWatermark': 'Watermark @aryalayl · 9:16 & 4:5',
      'hero.quoteShare': 'Bagikan ke Instagram',
      'dir.eyebrow': 'Jelajahi Bagian Website',
      'dir.title': 'Direktori Halaman Aryalayl',
      'dir.subtitle': 'Pilih ruang baca atau topik yang ingin Anda kunjungi secara fokus pada halaman tersendiri.',
      'dir.c2num': 'Halaman 02 · Atlas Kartografi',
      'dir.c2title': 'Peta Perjalanan Sejarah',
      'dir.c2desc': 'Telusuri 4 rute dakwah & peradaban dari Makkah, Madinah, Baghdad, Kairo, Cordoba hingga Nusantara.',
      'dir.c3num': 'Halaman 03 · Kronologi',
      'dir.c3title': 'Lini Masa Sejarah Islam',
      'dir.c3desc': 'Filter era Kenabian, Khulafaur Rasyidin, Umayyah–Abbasiyah, Mamluk, Utsmani & Nusantara.',
      'dir.c4num': 'Halaman 04 · 25 Jilid E-Book',
      'dir.c4title': 'Perpustakaan Kitab Klasik',
      'dir.c4desc': 'Baca 4 kitab monumental (421–665+ halaman per kitab) dalam bahasa Arab, Indonesia & Inggris.',
      'dir.c5num': 'Halaman 05 · Disiplin Ilmu',
      'dir.c5title': 'Pemahaman & 4 Madzhab',
      'dir.c5desc': 'Pelajari Aqidah, Ulumul Qur’an–Hadits, Tasawuf serta matriks perbandingan fikih empat madzhab.',
      'dir.c6num': 'Halaman 06 · @aryalayl',
      'dir.c6title': 'Quotes & Studio Instagram',
      'dir.c6desc': 'Galeri kutipan Islami pilihan & generator kartu 1080p untuk Story, Feed, dan media sosial.',
      'dir.openPage': 'Buka Halaman →',

      // Support Banner
      'support.eyebrow': 'Wakaf & Dukungan Komunitas',
      'support.title': 'Dukung Keberlanjutan Aryalayl (ارياليل)',
      'support.descHtml':
        'Seluruh kitab klasik (25 jilid), peta sejarah, dan studio kutipan ini disediakan gratis tanpa iklan. Donasi dukungan dapat dikirim melalui <strong>WhatsApp 08999700096</strong> atau <strong>DM Instagram @aryalayl</strong>.',
      'support.p25': 'Rp 25rb',
      'support.p50': 'Rp 50rb',
      'support.p100': 'Rp 100rb',
      'support.cta': '♥ Donasi & Support Web',

      // Page 2: Map
      'map.bc': 'Halaman 2 · Peta Perjalanan Sejarah',
      'map.eyebrow': 'Atlas Kartografi Interaktif',
      'map.title': 'Peta Perjalanan Sejarah Islam',
      'map.subtitle':
        'Ikuti lintasan dakwah dari Makkah dan Madinah menuju Damaskus, Baghdad, Kairo, Cordoba, Samarkand, hingga Samudra Pasai dan Demak. Klik setiap kota atau putar narasi kronologisnya.',
      'map.play': 'Putar Perjalanan',
      'map.pause': 'Jeda Perjalanan',
      'map.stop': 'Hentikan',
      'map.audioOn': 'Audio Jalur: Aktif',
      'map.audioOff': 'Audio Nonaktif',
      'map.audioBadge': '🎧 Audio Jalur',
      'map.audioReady': 'Siap mendengarkan jalur perjalanan',
      'map.audioPlaying': 'Memutar narasi jalur',
      'map.audioPaused': 'Narasi jalur dijeda',
      'map.audioDone': 'Narasi jalur selesai diputar',
      'map.voiceLabel': 'Suara Narasi:',
      'map.listenStop': '🎧 Dengarkan Titik Ini',
      'map.legendHint': 'Klik kota atau gunakan panah untuk membuka kronik',
      'map.point': 'Titik',
      'map.figuresLabel': 'Tokoh Utama',
      'map.refLabel': 'Rujukan Kitab',
      'map.readKitab': 'Baca Rujukan Kitab',
      'map.shareQuote': 'Bagikan ke Instagram',
      'map.seaMed': 'Laut Mediterania',
      'map.seaRed': 'Laut Merah',
      'map.seaIndian': 'Samudra Hindia',
      'map.seaPersia': 'Persia & Khurasan',
      'map.compassN': 'U',

      // Page 3: Timeline
      'tl.bc': 'Halaman 3 · Lini Masa Sejarah Islam',
      'tl.eyebrow': 'Kronologi Peradaban',
      'tl.title': 'Lini Masa Sejarah Islam',
      'tl.subtitle':
        'Rangkaian era besar yang membentuk wajah dunia Islam—terhubung langsung ke jilid rujukan dalam Al-Bidayah wa an-Nihayah, Bada’i az-Zuhur, dan Sirah Nabawiyah.',
      'tl.fAll': 'Semua Era',
      'tl.fAwal': 'Kenabian & Khulafa',
      'tl.fKlasik': 'Umayyah & Abbasiyah',
      'tl.fPertengahan': 'Mamluk, Utsmani & Nusantara',
      'tl.shareQuote': 'Bagikan Quote',

      // Page 4: Library
      'lib.bc': 'Halaman 4 · Perpustakaan Kitab Klasik',
      'lib.eyebrow': 'Perpustakaan Digital Terkurasi',
      'lib.title': 'Khazanah Empat Kitab Monumental',
      'lib.subtitleHtml':
        'Seluruh 25 jilid & berkas <code>_djvu.html</code> terindeks rapi: 11 Jilid Al-Bidayah wa an-Nihayah, 7 berkas Bada’i az-Zuhur, 6 Jilid Fikih Empat Madzhab, dan Sirah Nabawiyah lengkap.',
      'lib.bannerTitle': 'Membaca Buku Digital 3 Bahasa (Arab · Indonesia · English)',
      'lib.bannerDescHtml':
        'Nikmati pengalaman membaca seluruh 25 jilid kitab layaknya <strong>Google Play Books</strong>—dengan bentangan 2 halaman buku, pilihan tema kertas (<em>Putih, Sepia, Malam</em>), pengatur tipografi <strong>Aa</strong>, <strong>Audiobook</strong> dengan <strong>pilihan suara &amp; tombol pause</strong>, pita penanda halaman, mode <strong>Layar Penuh</strong>, serta pilihan <strong>3 Bahasa</strong> lengkap dengan terjemahan <strong>Per Paragraf</strong>, <strong>Per Kalimat</strong>, <strong>Per Kata (Lafzhiyah)</strong>, dan unduh <strong>.EPUB</strong>.',
      'lib.openBtn': 'Buka Pembaca E-Book & Audiobook',
      'lib.badge': '25 Jilid · 🎧 Audiobook · العربية · Indonesia · English',
      'lib.chooseVol': 'Pilih Jilid E-Book 3 Bahasa & Naskah',
      'lib.filesWord': 'Berkas',
      'lib.openBookBtn': 'Buka E-Book 3 Bahasa & Kitab',
      'lib.quoteIgBtn': 'Quote Instagram',

      // Page 5: Pemahaman Islam
      'pem.bc': 'Halaman 5 · Pemahaman Islam & 4 Madzhab',
      'pem.eyebrow': 'Khazanah Disiplin Ilmu',
      'pem.title': 'Berbagai Pemahaman Tentang Islam',
      'pem.subtitle':
        'Memahami Islam secara utuh dan seimbang: dari keteguhan Aqidah, kedalaman Ulumul Qur’an dan Hadits, keluasan Fikih Empat Madzhab, kelembutan Tazkiyatun Nafs, hingga warisan Sains Peradaban.',
      'pem.shareQuote': 'Bagikan Quote ke Instagram',
      'pem.mEyebrow': 'Komparasi Interaktif · Rujukan Syaikh Abdurrahman Al-Juzairi',
      'pem.mTitle': 'Matriks Perbandingan Fikih Empat Madzhab',
      'pem.madzhabPrefix': 'Madzhab',
      'pem.dalilLabel': 'Landasan:',

      // Page 6: Quotes & IG Studio
      'qt.bc': 'Halaman 6 · Studio Quotes & Instagram @aryalayl',
      'qt.eyebrow': 'Studio Kutipan & Media Sosial',
      'qt.title': 'Quotes Islami Siap Bagikan ke Instagram',
      'qt.subtitleHtml':
        'Setiap komponen Aryalayl—Sejarah, Peta Perjalanan, Kitab Klasik, Fikih 4 Madzhab, dan Sirah—hadir bersama kutipan Islami yang dapat langsung diubah menjadi kartu Instagram Story (9:16), Feed (4:5), atau Square (1:1) beresolusi tinggi dengan identitas <strong>@aryalayl</strong>.',
      'qt.igBadge': 'Akun Instagram Resmi',
      'qt.igDescHtml':
        'Ikuti akun resmi Instagram <strong>@aryalayl</strong> untuk kajian visual sejarah Islam, kutipan kitab klasik, dan bagikan ulang kartu kutipan Anda dengan menandai <strong>@aryalayl</strong>.',
      'qt.followBtn': 'Ikuti @aryalayl di Instagram',
      'qt.createBtn': 'Buat Kartu Quote 1080p',
      'qt.fAll': 'Semua Komponen',
      'qt.fYouth': 'Remaja Islami',
      'qt.fSirah': 'Sirah Nabawiyah',
      'qt.fKitab': 'Kitab Klasik',
      'qt.fFikih': 'Fikih 4 Madzhab',
      'qt.fSejarah': 'Peta Sejarah',
      'qt.fPemahaman': 'Pemahaman Islam',
      'qt.designShare': 'Desain & Share Instagram',
      'qt.copy': 'Salin',
      'qt.copiedToast': 'Kutipan Islami berhasil disalin!',
      'qt.dailyBadge': 'Quote Harian Remaja Islami',
      'qt.dailyRefreshNote': 'Diperbarui otomatis 1× sehari',
      'qt.dailyEdition': 'Edisi Hari Ini',
      'qt.dailyUpdatedToast': 'Quote Harian Remaja Islami telah diperbarui untuk hari ini!',
      'qt.interludeTitle': 'Sebarkan Ilmu dengan Estetika yang Bermartabat',
      'qt.interludeDescHtml':
        'Seluruh kartu kutipan Aryalayl hadir dalam tema Layl Indigo, Manuskrip Kuno, Zamrud Cordoba, dan Senja Hijaz—siap diunduh sebagai PNG 1080p, dilengkapi caption &amp; tag <strong>@aryalayl</strong>, atau dibagikan langsung ke WhatsApp, X, Telegram, Facebook, dan Threads.',
      'qt.visitIg': 'Kunjungi Instagram @aryalayl ↗',

      // Footer
      'ft.desc':
        'Ruang belajar modern yang mempertemukan keindahan tradisi manuskrip Islam, peta perjalanan sejarah peradaban, dan khazanah kitab para ulama muktabar.',
      'ft.colPages': 'Halaman Website',
      'ft.p1': 'Beranda Utama',
      'ft.p2': 'Atlas Peta Perjalanan',
      'ft.p3': 'Lini Masa Sejarah Islam',
      'ft.p4': 'Pemahaman & 4 Madzhab',
      'ft.p5': 'Studio Quotes Instagram',
      'ft.colKitab': 'Koleksi Kitab (25 Berkas)',
      'ft.k1': 'Al-Bidayah wa an-Nihayah (11 Jilid)',
      'ft.k2': 'Bada’i az-Zuhur (7 Berkas)',
      'ft.k3': 'Fikih Empat Madzhab (6 Jilid)',
      'ft.k4': 'Sirah Nabawiyah Lengkap',
      'ft.colTheme': 'Tampilan & Perangkat',
      'ft.ayah': '“Dan katakanlah: Ya Tuhanku, tambahkanlah kepadaku ilmu pengetahuan.” (QS. Thaha: 114)',
      'ft.themeNight': 'Tema: Malam @aryalayl',
      'ft.themeDay': 'Tema: Manuskrip',
      'ft.donateBtn': '♥ Dukung & Donasi',
      'ft.copy': '© 2026 Aryalayl (ارياليل · @aryalayl). Khazanah Sejarah, Kitab & Pemahaman Islam.',
      'ft.devices': 'Adaptif untuk Mobile, Tablet, Laptop & Desktop.',

      // Page Stepper & Titles
      'page.beranda.short': 'Beranda',
      'page.beranda.label': '1. Beranda',
      'page.peta-sejarah.short': 'Peta Perjalanan',
      'page.peta-sejarah.label': '2. Peta',
      'page.lini-masa.short': 'Lini Masa Sejarah',
      'page.lini-masa.label': '3. Sejarah',
      'page.perpustakaan-kitab.short': 'Perpustakaan Kitab',
      'page.perpustakaan-kitab.label': '4. Kitab',
      'page.pemahaman-islam.short': 'Pemahaman Islam',
      'page.pemahaman-islam.label': '5. Ilmu',
      'page.studio-kutipan.short': 'Quotes & Studio IG',
      'page.studio-kutipan.label': '6. Quotes IG',
      'page.firstPage': 'Halaman Awal',
      'page.backHome': 'Kembali ke Beranda',
      'doc.homeTitle': 'Aryalayl (ارياليل) — Atlas Sejarah, Khazanah Kitab Klasik & Pemahaman Islam',

      // Share Studio Modal
      'sh.title': 'Studio Kutipan & Share Instagram',
      'sh.sub': 'Aryalayl (ارياليل · @aryalayl) · Export 1080p PNG untuk Story, Feed & Media Sosial',
      'sh.previewNote': 'Pratinjau langsung beresolusi penuh (1080px) dengan watermark @aryalayl',
      'sh.s1': '1. Pilih Rasio Instagram',
      'sh.s2': '2. Pilih Tema Visual Islami',
      'sh.s3': '3. Caption & Hashtag (@aryalayl)',
      'sh.s4': '4. Aksi Khusus Instagram @aryalayl',
      'sh.dlPng': 'Unduh PNG Instagram',
      'sh.shareNative': 'Bagikan Langsung (IG/HP)',
      'sh.copyCap': 'Salin Caption & Tag',
      'sh.openIg': 'Buka @aryalayl ↗',
      'sh.s5': '5. Bagikan ke Media Sosial Lainnya',
      'sh.copyLink': 'Salin Tautan',

      // Donate Modal
      'dn.title': 'Dukung & Wakaf Pengembangan Aryalayl',
      'dn.sub': 'Jariyah Ilmu · Menjaga 25 Kitab Klasik, Atlas Sejarah & Konten Gratis Tanpa Iklan',
      'dn.s2': '1. Pilih Nominal Donasi',
      'dn.otherAmount': 'Nominal Lain',
      'dn.s3': '2. Fokus Alokasi Donasi',
      'dn.p1': 'Server & 25 Kitab',
      'dn.p2': 'Riset & Terjemahan',
      'dn.p3': 'Ilustrasi & Peta',
      'dn.p4': 'Pengembangan Umum',
      'dn.nameLbl': 'Nama / Inisial (Opsional)',
      'dn.namePh': 'Contoh: Hamba Allah / Ahmad',
      'dn.noteLbl': 'Doa atau Pesan Dukungan (Opsional)',
      'dn.notePh': 'Semoga bermanfaat bagi umat...',
      'dn.proceed': 'Lanjutkan & Buat Konfirmasi Donasi →',
      'dn.thanks': 'Terima Kasih atas Niat Mulia Anda',
      'dn.confirmDescHtml':
        'Kirim pesan konfirmasi di bawah langsung ke <strong>WhatsApp 08999700096</strong> atau <strong>DM Instagram @aryalayl</strong>, lalu unduh Kartu Apresiasi Sahabat Ilmu Anda.',
      'dn.sendIg': 'Kirim ke DM @aryalayl ↗',
      'dn.copyMsg': 'Salin Pesan',
      'dn.dlBadge': 'Unduh Kartu Sahabat Ilmu (PNG)',
      'dn.backBtn': '← Ubah Nominal',
      'dn.chTitle': 'Saluran Donasi & Konfirmasi Resmi Aryalayl',
      'dn.chDescHtml':
        'Donasi dan konfirmasi dukungan dapat dikirim langsung melalui <strong>WhatsApp</strong> atau <strong>DM Instagram</strong> resmi berikut:',
      'dn.waTitle': 'WhatsApp Resmi Aryalayl',
      'dn.copyWa': 'Salin No. WA',
      'dn.chatWa': 'Chat WA ↗',
      'dn.igTitle': 'DM Instagram Resmi',
      'dn.openDm': 'Buka DM IG ↗',

      // Reader & Audiobook UI
      'rd.title': 'Pembaca E-Book Aryalayl',
      'rd.granP': 'Paragraf',
      'rd.granS': 'Kalimat',
      'rd.granW': 'Per Kata',
      'rd.audioTitle': '🎧 Audiobook',
      'rd.audioReady': 'Siap dibacakan',
      'rd.audioPlay': 'Putar',
      'rd.audioResume': 'Lanjut',
      'rd.audioPause': 'Pause',
      'rd.audioPaused': 'Dijeda',
      'rd.audioStop': 'Stop',
      'rd.voiceLabel': 'Pilihan Suara:',
      'rd.tocChapters': 'Daftar Bab',
      'rd.tocVolumes': 'Pilih Jilid',
      'rd.aaTheme': 'Warna Kertas & Tema',
      'rd.aaPaper': 'Kertas',
      'rd.aaSepia': 'Sepia',
      'rd.aaNight': 'Malam',
      'rd.aaFont': 'Jenis Huruf Buku',
      'rd.aaClassic': 'Klasik',
      'rd.aaModern': 'Modern',
      'rd.aaSize': 'Ukuran Huruf',
      'rd.fontDown': 'A − Perkecil',
      'rd.fontUp': 'A + Perbesar',
      'rd.aaSpread': 'Tata Letak Halaman',
      'rd.spread2': '2 Halaman (Buku)',
      'rd.spread1': '1 Halaman',
      'rd.searchLbl': 'Cari Kata dalam Buku',
      'rd.searchPh': 'Ketik kata Arab, Indonesia, atau Inggris...',
      'rd.zenShowBars': 'Tampilkan Bilah',
      'rd.zenExitFs': 'Keluar Layar Penuh'
    },

    ar: {
      // Header & Nav
      'brand.tagline': 'التاريخ · الكتب التراثية · العلوم الإسلامية',
      'nav.home': 'الرئيسية',
      'nav.map': 'خريطة الرحلات',
      'nav.timeline': 'الخط الزمني',
      'nav.library': 'مكتبة الكتب',
      'nav.pemahaman': 'العلوم الشرعية',
      'nav.quotes': 'الاقتباسات وإنستغرام',
      'header.donate': 'تبرع',
      'header.studioIg': 'استوديو IG',
      'header.langLabel': 'لغة الموقع',
      'mobile.home': 'الرئيسية',
      'mobile.map': 'الخريطة',
      'mobile.kitab': 'الكتب',
      'mobile.ilmu': 'العلوم',
      'mobile.quotes': 'اقتباسات',

      // Hero & Portal Directory
      'hero.kicker': 'تراث الحضارة والعلوم الإسلامية',
      'hero.title': 'استلهام أنوار التاريخ والكتب في سكون الليل',
      'hero.igConnected': 'متصل بالحساب الرسمي',
      'hero.igLink': '@aryalayl على إنستغرام ↗',
      'hero.leadHtml':
        'تجمع منصة أرياليل أطلس الرحلات التاريخية عبر القارات، وقارئ الكتب التراثية الكاملة — من <em>البداية والنهاية</em> و<em>بدائع الزهور</em> و<em>الفقه على المذاهب الأربعة</em> إلى <em>السيرة النبوية</em> — مع استوديو البطاقات الدعوية المتناغم مع أجواء ليل <strong>@aryalayl</strong> على الجوال والتابلت وسطح المكتب.',
      'hero.ctaMap': 'افتح خريطة التاريخ',
      'hero.ctaLibrary': 'افتح مكتبة الكتب (25 مجلداً)',
      'hero.m1': 'ملفاً ومجلداً تراثياً',
      'hero.m2Val': '4 مسارات',
      'hero.m2': 'أطلس الرحلات التاريخية',
      'hero.m3Val': '4 مذاهب',
      'hero.m3': 'الفقه المقارن',
      'hero.m4Val': '6 صفحات',
      'hero.m4': 'بوابة معرفية متكاملة',
      'hero.quoteNext': 'اقتباس آخر →',
      'hero.quoteWatermark': 'توقيع @aryalayl · 9:16 و4:5',
      'hero.quoteShare': 'شارك إلى إنستغرام',
      'dir.eyebrow': 'استكشف أقسام الموقع',
      'dir.title': 'دليل صفحات أرياليل',
      'dir.subtitle': 'اختر قاعة القراءة أو القسم العلمي الذي ترغب في تصفحه بتركيز في صفحة مستقلة.',
      'dir.c2num': 'الصفحة 02 · الأطلس التفاعلي',
      'dir.c2title': 'خريطة رحلات التاريخ',
      'dir.c2desc': 'تتبع 4 مسارات للدعوة والحضارة من مكة والمدينة وبغداد والقاهرة وقرطبة حتى الأرخبيل.',
      'dir.c3num': 'الصفحة 03 · التسلسل الزمني',
      'dir.c3title': 'الخط الزمني للتاريخ الإسلامي',
      'dir.c3desc': 'تصفح عصور النبوة والخلفاء الراشدين والأمويين والعباسيين والمماليك والعثمانيين.',
      'dir.c4num': 'الصفحة 04 · 25 مجلداً رقمياً',
      'dir.c4title': 'مكتبة الكتب التراثية',
      'dir.c4desc': 'اقرأ 4 موسوعات كبرى (421–665+ صفحة لكل كتاب) بالعربية والإندونيسية والإنجليزية.',
      'dir.c5num': 'الصفحة 05 · العلوم الشرعية',
      'dir.c5title': 'العلوم الإسلامية والمذاهب الأربعة',
      'dir.c5desc': 'تعلّم العقيدة وعلوم القرآن والحديث والتزكية مع جدول مقارنة الفقه على المذاهب الأربعة.',
      'dir.c6num': 'الصفحة 06 · @aryalayl',
      'dir.c6title': 'الاقتباسات واستوديو إنستغرام',
      'dir.c6desc': 'معرض الحكم الإسلامية ومولد بطاقات 1080p للنشر في الستوري والمنشورات.',
      'dir.openPage': 'افتح الصفحة →',

      // Support Banner
      'support.eyebrow': 'الوقف الرقمي ودعم المجتمع',
      'support.title': 'ساهم في استمرارية منصة أرياليل (ارياليل)',
      'support.descHtml':
        'تُقدَّم جميع الكتب (25 مجلداً) والخرائط واستوديو الاقتباسات مجاناً دون إعلانات. يمكن إرسال الدعم عبر <strong>واتساب 08999700096</strong> أو <strong>رسائل إنستغرام @aryalayl</strong>.',
      'support.p25': '25 ألف روبية',
      'support.p50': '50 ألف روبية',
      'support.p100': '100 ألف روبية',
      'support.cta': '♥ التبرع ودعم الموقع',

      // Page 2: Map
      'map.bc': 'الصفحة 2 · خريطة رحلات التاريخ',
      'map.eyebrow': 'أطلس جغرافي تفاعلي',
      'map.title': 'خريطة مسارات التاريخ الإسلامي',
      'map.subtitle':
        'تتبع مسارات الدعوة والحضارة من مكة والمدينة نحو دمشق وبغداد والقاهرة وقرطبة وسمرقند إلى سامودرا باساي ودماك.',
      'map.play': 'تشغيل المسار',
      'map.pause': 'إيقاف مؤقت',
      'map.stop': 'إيقاف',
      'map.audioOn': 'الصوت: مفعّل',
      'map.audioOff': 'الصوت: صامت',
      'map.audioBadge': '🎧 سرد المسار',
      'map.audioReady': 'جاهز للاستماع إلى مسار الرحلة',
      'map.audioPlaying': 'جاري سرد محطة المسار',
      'map.audioPaused': 'تم إيقاف سرد المسار مؤقتاً',
      'map.audioDone': 'اكتمل سرد مسار الرحلة',
      'map.voiceLabel': 'صوت الراوي:',
      'map.listenStop': '🎧 استمع لهذه المحطة',
      'map.legendHint': 'انقر على أي مدينة أو استخدم الأسهم لعرض السجل التاريخي',
      'map.point': 'محطة',
      'map.figuresLabel': 'أبرز الشخصيات',
      'map.refLabel': 'المرجع في الكتب',
      'map.readKitab': 'اقرأ في الكتاب المرجعي',
      'map.shareQuote': 'شارك في إنستغرام',
      'map.seaMed': 'البحر الأبيض المتوسط',
      'map.seaRed': 'البحر الأحمر',
      'map.seaIndian': 'المحيط الهندي',
      'map.seaPersia': 'فارس وخراسان',
      'map.compassN': 'ش',

      // Page 3: Timeline
      'tl.bc': 'الصفحة 3 · الخط الزمني للتاريخ الإسلامي',
      'tl.eyebrow': 'تسلسل الحضارة عبر العصور',
      'tl.title': 'الخط الزمني للتاريخ الإسلامي',
      'tl.subtitle':
        'الحقب الكبرى التي صاغت تاريخ الأمة الإسلامية — مرتبطة مباشرة بمجلدات البداية والنهاية وبدائع الزهور والسيرة النبوية.',
      'tl.fAll': 'جميع العصور',
      'tl.fAwal': 'النبوة والخلفاء الراشدون',
      'tl.fKlasik': 'الأمويون والعباسيون',
      'tl.fPertengahan': 'المماليك والعثمانيون والأرخبيل',
      'tl.shareQuote': 'مشاركة الاقتباس',

      // Page 4: Library
      'lib.bc': 'الصفحة 4 · مكتبة الكتب التراثية',
      'lib.eyebrow': 'المكتبة الرقمية المحققة',
      'lib.title': 'خزانة أربعة كتب موسوعية كبرى',
      'lib.subtitleHtml':
        'جميع الـ 25 مجلداً وملفاً مفهرسة بدقة: 11 مجلداً من البداية والنهاية، و7 ملفات من بدائع الزهور، و6 مجلدات من الفقه على المذاهب الأربعة، والسيرة النبوية كاملة.',
      'lib.bannerTitle': 'قراءة الكتب الرقمية بـ3 لغات (العربية · الإندونيسية · الإنجليزية)',
      'lib.bannerDescHtml':
        'استمتع بقراءة الـ 25 مجلداً بتصميم شبيه بـ <strong>Google Play Books</strong> مع عرض صفحتين، وسمات الورق (<em>أبيض، سيبيا، ليلي</em>)، وضبط الخطوط <strong>Aa</strong>، و<strong>الكتاب الصوتي</strong> مع <strong>اختيار الصوت وزر الإيقاف المؤقت</strong>، وشريط العلامة المرجعية، ووضع <strong>ملء الشاشة</strong>، والترجمة الفورية <strong>فقرةً وجملةً وكلمةً بكلمة</strong> وتنزيل <strong>EPUB</strong>.',
      'lib.openBtn': 'افتح قارئ الكتب والكتاب الصوتي',
      'lib.badge': '25 مجلداً · 🎧 كتاب صوتي · العربية · Indonesia · English',
      'lib.chooseVol': 'اختر مجلداً للقراءة ثلاثية اللغات',
      'lib.filesWord': 'ملفات',
      'lib.openBookBtn': 'فتح الكتاب والترجمة ثلاثية اللغات',
      'lib.quoteIgBtn': 'اقتباس إنستغرام',

      // Page 5: Pemahaman Islam
      'pem.bc': 'الصفحة 5 · العلوم الإسلامية والمذاهب الأربعة',
      'pem.eyebrow': 'كنوز المعرفة الإسلامية',
      'pem.title': 'فهم الإسلام والعلوم الشرعية',
      'pem.subtitle':
        'منهج متوازن يجمع بين صفاء العقيدة، وعلوم القرآن والحديث، وسعة الفقه على المذاهب الأربعة، وتزكية النفس، وإنجازات الحضارة العلمية.',
      'pem.shareQuote': 'شارك الاقتباس لإنستغرام',
      'pem.mEyebrow': 'مقارنة فقهية تفاعلية · مرجع الشيخ عبد الرحمن الجزيري',
      'pem.mTitle': 'جدول مقارنة الفقه على المذاهب الأربعة',
      'pem.madzhabPrefix': 'المذهب',
      'pem.dalilLabel': 'الدليل والمستند:',

      // Page 6: Quotes & IG Studio
      'qt.bc': 'الصفحة 6 · استوديو الاقتباسات وإنستغرام @aryalayl',
      'qt.eyebrow': 'استوديو البطاقات والتواصل الاجتماعي',
      'qt.title': 'حكم واقتباسات إسلامية جاهزة لإنستغرام',
      'qt.subtitleHtml':
        'كل قسم في أرياليل مزوّد باقتباسات مختارة يمكن تحويلها فوراً إلى بطاقات إنستغرام ستوري (9:16) أو منشورات (4:5 و1:1) بدقة عالية مع شعار <strong>@aryalayl</strong>.',
      'qt.igBadge': 'الحساب الرسمي على إنستغرام',
      'qt.igDescHtml':
        'تابع الحساب الرسمي <strong>@aryalayl</strong> لبطاقات التاريخ والكتب التراثية، وشارك تصميمك مع الإشارة إلى <strong>@aryalayl</strong>.',
      'qt.followBtn': 'تابع @aryalayl على إنستغرام',
      'qt.createBtn': 'أنشئ بطاقة اقتباس 1080p',
      'qt.fAll': 'جميع الأقسام',
      'qt.fYouth': 'شباب الإسلام',
      'qt.fSirah': 'السيرة النبوية',
      'qt.fKitab': 'الكتب التراثية',
      'qt.fFikih': 'الفقه 4 مذاهب',
      'qt.fSejarah': 'خريطة التاريخ',
      'qt.fPemahaman': 'العلوم الشرعية',
      'qt.designShare': 'تصميم ومشاركة إنستغرام',
      'qt.copy': 'نسخ',
      'qt.copiedToast': 'تم نسخ الاقتباس الإسلامي بنجاح!',
      'qt.dailyBadge': 'اقتباس اليوم للشباب المسلم',
      'qt.dailyRefreshNote': 'يتجدد تلقائياً مرة كل يوم',
      'qt.dailyEdition': 'إصدار اليوم',
      'qt.dailyUpdatedToast': 'تم تحديث اقتباس اليوم للشباب المسلم!',
      'qt.interludeTitle': 'انشر العلم بجمال يليق بحضارة الإسلام',
      'qt.interludeDescHtml':
        'تتوفر بطاقات أرياليل بأربع سمات فنية راقية جاهزة للتنزيل بدقة 1080p أو المشاركة المباشرة عبر واتساب وإكس وتيليغرام وفيسبوك.',
      'qt.visitIg': 'زيارة إنستغرام @aryalayl ↗',

      // Footer
      'ft.desc': 'فضاء معرفي معاصر يجمع بين جمال المخطوطات الإسلامية وخرائط التاريخ التفاعلية وكنوز أمهات الكتب.',
      'ft.colPages': 'صفحات الموقع',
      'ft.p1': 'الصفحة الرئيسية',
      'ft.p2': 'أطلس الرحلات التاريخية',
      'ft.p3': 'الخط الزمني للتاريخ الإسلامي',
      'ft.p4': 'العلوم الإسلامية والمذاهب الأربعة',
      'ft.p5': 'استوديو اقتباسات إنستغرام',
      'ft.colKitab': 'موسوعات المكتبة (25 ملفاً)',
      'ft.k1': 'البداية والنهاية (11 مجلداً)',
      'ft.k2': 'بدائع الزهور (7 ملفات)',
      'ft.k3': 'الفقه على المذاهب الأربعة (6 مجلدات)',
      'ft.k4': 'السيرة النبوية الكاملة',
      'ft.colTheme': 'المظهر والأجهزة',
      'ft.ayah': '﴿وَقُل رَّبِّ زِدْنِي عِلْمًا﴾ (سورة طه: 114)',
      'ft.themeNight': 'السمة: ليل @aryalayl',
      'ft.themeDay': 'السمة: مخطوطة مضيئة',
      'ft.donateBtn': '♥ ادعم وتبرع',
      'ft.copy': '© 2026 أرياليل (Aryalayl · @aryalayl). خزانة التاريخ والكتب والعلوم الإسلامية.',
      'ft.devices': 'متجاوب مع الجوال والتابلت واللابتوب وسطح المكتب.',

      // Page Stepper & Titles
      'page.beranda.short': 'الرئيسية',
      'page.beranda.label': '1. الرئيسية',
      'page.peta-sejarah.short': 'خريطة الرحلات',
      'page.peta-sejarah.label': '2. الخريطة',
      'page.lini-masa.short': 'الخط الزمني',
      'page.lini-masa.label': '3. التاريخ',
      'page.perpustakaan-kitab.short': 'مكتبة الكتب',
      'page.perpustakaan-kitab.label': '4. الكتب',
      'page.pemahaman-islam.short': 'العلوم الإسلامية',
      'page.pemahaman-islam.label': '5. العلوم',
      'page.studio-kutipan.short': 'الاقتباسات وIG',
      'page.studio-kutipan.label': '6. اقتباسات',
      'page.firstPage': 'البداية',
      'page.backHome': 'العودة للرئيسية',
      'doc.homeTitle': 'أرياليل (Aryalayl) — أطلس التاريخ الإسلامي ومكتبة الكتب التراثية والعلوم الشرعية',

      // Share Studio Modal
      'sh.title': 'استوديو الاقتباسات ومشاركة إنستغرام',
      'sh.sub': 'أرياليل (@aryalayl) · تصدير PNG عالي الدقة 1080p للستوري والمنشورات',
      'sh.previewNote': 'معاينة فورية بدقة 1080px مع توقيع @aryalayl',
      'sh.s1': '1. اختر أبعاد إنستغرام',
      'sh.s2': '2. اختر التصميم البصري الإسلامي',
      'sh.s3': '3. النص المصاحب والوسوم (@aryalayl)',
      'sh.s4': '4. إجراءات إنستغرام الخاصة',
      'sh.dlPng': 'تنزيل صورة PNG',
      'sh.shareNative': 'مشاركة مباشرة',
      'sh.copyCap': 'نسخ الوصف والوسوم',
      'sh.openIg': 'فتح @aryalayl ↗',
      'sh.s5': '5. المشاركة على المنصات الأخرى',
      'sh.copyLink': 'نسخ الرابط',

      // Donate Modal
      'dn.title': 'دعم ووقف تطوير منصة أرياليل',
      'dn.sub': 'علم ينتفع به · لحفظ 25 كتاباً تراثياً وأطلس التاريخ مجاناً بلا إعلانات',
      'dn.s2': '1. اختر قيمة التبرع',
      'dn.otherAmount': 'مبلغ آخر',
      'dn.s3': '2. مجال توجيه التبرع',
      'dn.p1': 'الخوادم و25 كتاباً',
      'dn.p2': 'البحث والترجمة',
      'dn.p3': 'الرسوم والخرائط',
      'dn.p4': 'التطوير العام',
      'dn.nameLbl': 'الاسم أو الكنية (اختياري)',
      'dn.namePh': 'مثال: فاعل خير / أحمد',
      'dn.noteLbl': 'دعاء أو رسالة دعم (اختياري)',
      'dn.notePh': 'بارك الله في جهودكم ونفع بها الأمة...',
      'dn.proceed': 'متابعة وتجهيز رسالة التأكيد →',
      'dn.thanks': 'جزاكم الله خيراً على نيتكم الطيبة',
      'dn.confirmDescHtml':
        'أرسل رسالة التأكيد أدناه مباشرة إلى <strong>واتساب 08999700096</strong> أو <strong>رسائل إنستغرام @aryalayl</strong>، ثم حمّل بطاقة التقدير الخاصة بك.',
      'dn.sendIg': 'إرسال عبر رسائل @aryalayl ↗',
      'dn.copyMsg': 'نسخ الرسالة',
      'dn.dlBadge': 'تنزيل بطاقة صديق العلم (PNG)',
      'dn.backBtn': '← تعديل المبلغ',
      'dn.chTitle': 'قنوات الدعم والتأكيد الرسمية لأرياليل',
      'dn.chDescHtml': 'يمكن إرسال الدعم والتأكيد مباشرة عبر <strong>واتساب</strong> أو <strong>رسائل إنستغرام</strong> الرسمية:',
      'dn.waTitle': 'واتساب أرياليل الرسمي',
      'dn.copyWa': 'نسخ الرقم',
      'dn.chatWa': 'محادثة واتساب ↗',
      'dn.igTitle': 'رسائل إنستغرام الرسمية',
      'dn.openDm': 'فتح الرسائل ↗',

      // Reader & Audiobook UI
      'rd.title': 'قارئ الكتب الرقمي أرياليل',
      'rd.granP': 'فقرة',
      'rd.granS': 'جملة',
      'rd.granW': 'كلمة بكلمة',
      'rd.audioTitle': '🎧 الكتاب الصوتي',
      'rd.audioReady': 'جاهز للقراءة الصوتية',
      'rd.audioPlay': 'تشغيل',
      'rd.audioResume': 'استئناف',
      'rd.audioPause': 'إيقاف مؤقت',
      'rd.audioPaused': 'متوقف مؤقتاً',
      'rd.audioStop': 'إيقاف',
      'rd.voiceLabel': 'اختيار الصوت:',
      'rd.tocChapters': 'فهرس الأبواب',
      'rd.tocVolumes': 'اختيار المجلد',
      'rd.aaTheme': 'لون الورق والسمة',
      'rd.aaPaper': 'ورق أبيض',
      'rd.aaSepia': 'سيبيا',
      'rd.aaNight': 'ليلي',
      'rd.aaFont': 'نوع الخط',
      'rd.aaClassic': 'كلاسيكي',
      'rd.aaModern': 'عصري',
      'rd.aaSize': 'حجم الخط',
      'rd.fontDown': 'أ − تصغير',
      'rd.fontUp': 'أ + تكبير',
      'rd.aaSpread': 'تخطيط الصفحات',
      'rd.spread2': 'صفحتان (كتاب)',
      'rd.spread1': 'صفحة واحدة',
      'rd.searchLbl': 'ابحث داخل الكتاب',
      'rd.searchPh': 'اكتب كلمة بالعربية أو الإندونيسية أو الإنجليزية...',
      'rd.zenShowBars': 'إظهار الأشرطة',
      'rd.zenExitFs': 'إنهاء ملء الشاشة'
    },

    en: {
      // Header & Nav
      'brand.tagline': 'History · Classical Books · Islamic Studies',
      'nav.home': 'Home',
      'nav.map': 'Journey Map',
      'nav.timeline': 'History',
      'nav.library': 'Library',
      'nav.pemahaman': 'Islamic Studies',
      'nav.quotes': 'Quotes & IG',
      'header.donate': 'Donate',
      'header.studioIg': 'IG Studio',
      'header.langLabel': 'Website Language',
      'mobile.home': 'Home',
      'mobile.map': 'Map',
      'mobile.kitab': 'Books',
      'mobile.ilmu': 'Studies',
      'mobile.quotes': 'Quotes IG',

      // Hero & Portal Directory
      'hero.kicker': 'Treasury of Islamic Civilization & Scholarship',
      'hero.title': 'Tracing the Light of History & Classical Books in Night’s Stillness',
      'hero.igConnected': 'Connected to official account',
      'hero.igLink': '@aryalayl on Instagram ↗',
      'hero.leadHtml':
        'Aryalayl brings together transcontinental Islamic historical journey maps, a complete digital classical library—from <em>Al-Bidayah wa an-Nihayah</em>, <em>Bada’i az-Zuhur</em>, and <em>Fiqh of the Four Madhabs</em> to the complete <em>Sirah Nabawiyah</em>—and an Islamic quote card studio styled in the nocturnal theme of <strong>@aryalayl</strong> across Mobile, Tablet, and Desktop.',
      'hero.ctaMap': 'Open Historical Atlas',
      'hero.ctaLibrary': 'Open Library (25 Volumes)',
      'hero.m1': 'Files & Classical Volumes',
      'hero.m2Val': '4 Routes',
      'hero.m2': 'Historical Journey Atlas',
      'hero.m3Val': '4 Madhabs',
      'hero.m3': 'Comparative Jurisprudence',
      'hero.m4Val': '6 Pages',
      'hero.m4': 'Structured Learning Portal',
      'hero.quoteNext': 'Next Quote →',
      'hero.quoteWatermark': 'Watermark @aryalayl · 9:16 & 4:5',
      'hero.quoteShare': 'Share to Instagram',
      'dir.eyebrow': 'Explore Website Sections',
      'dir.title': 'Aryalayl Page Directory',
      'dir.subtitle': 'Choose a reading room or discipline to explore in dedicated full-page focus.',
      'dir.c2num': 'Page 02 · Interactive Cartography',
      'dir.c2title': 'Historical Journey Map',
      'dir.c2desc': 'Follow 4 civilizational & da‘wah routes from Mecca, Medina, Baghdad, Cairo, and Cordoba to Nusantara.',
      'dir.c3num': 'Page 03 · Chronology',
      'dir.c3title': 'Islamic History Timeline',
      'dir.c3desc': 'Filter eras across Prophethood, Rightly Guided Caliphs, Umayyads–Abbasids, Mamluks & Ottomans.',
      'dir.c4num': 'Page 04 · 25 E-Book Volumes',
      'dir.c4title': 'Classical Book Library',
      'dir.c4desc': 'Read 4 monumental works (421–665+ pages per book) in Arabic, Indonesian & English.',
      'dir.c5num': 'Page 05 · Sacred Disciplines',
      'dir.c5title': 'Islamic Studies & 4 Madhabs',
      'dir.c5desc': 'Study Aqidah, Qur’an & Hadith sciences, Tasawwuf, and the comparative Four Madhabs matrix.',
      'dir.c6num': 'Page 06 · @aryalayl',
      'dir.c6title': 'Quotes & Instagram Studio',
      'dir.c6desc': 'Curated Islamic quote gallery & 1080p card generator for Story, Feed, and social sharing.',
      'dir.openPage': 'Open Page →',

      // Support Banner
      'support.eyebrow': 'Community Endowment & Support',
      'support.title': 'Support Aryalayl (ارياليل) Sustainability',
      'support.descHtml':
        'All 25 classical volumes, interactive historical maps, and quote studio tools are free and ad-free. Support donations may be sent via <strong>WhatsApp 08999700096</strong> or <strong>Instagram DM @aryalayl</strong>.',
      'support.p25': 'Rp 25k',
      'support.p50': 'Rp 50k',
      'support.p100': 'Rp 100k',
      'support.cta': '♥ Donate & Support',

      // Page 2: Map
      'map.bc': 'Page 2 · Historical Journey Map',
      'map.eyebrow': 'Interactive Historical Cartography',
      'map.title': 'Islamic Historical Journey Map',
      'map.subtitle':
        'Trace scholarly and da‘wah routes from Mecca and Medina to Damascus, Baghdad, Cairo, Cordoba, Samarkand, Samudra Pasai, and Demak. Click any city or play the timeline.',
      'map.play': 'Play Journey',
      'map.pause': 'Pause Journey',
      'map.stop': 'Stop',
      'map.audioOn': 'Route Audio: On',
      'map.audioOff': 'Audio Muted',
      'map.audioBadge': '🎧 Route Audio',
      'map.audioReady': 'Ready to listen to the journey route',
      'map.audioPlaying': 'Narrating route stop',
      'map.audioPaused': 'Route narration paused',
      'map.audioDone': 'Route narration complete',
      'map.voiceLabel': 'Narrator Voice:',
      'map.listenStop': '🎧 Listen to Stop',
      'map.legendHint': 'Click a city or use arrows to open its historical chronicle',
      'map.point': 'Stop',
      'map.figuresLabel': 'Key Figures',
      'map.refLabel': 'Book Reference',
      'map.readKitab': 'Read Book Reference',
      'map.shareQuote': 'Share to Instagram',
      'map.seaMed': 'Mediterranean Sea',
      'map.seaRed': 'Red Sea',
      'map.seaIndian': 'Indian Ocean',
      'map.seaPersia': 'Persia & Khurasan',
      'map.compassN': 'N',

      // Page 3: Timeline
      'tl.bc': 'Page 3 · Islamic History Timeline',
      'tl.eyebrow': 'Chronology of Civilization',
      'tl.title': 'Timeline of Islamic History',
      'tl.subtitle':
        'Major eras shaping the Muslim world—linked directly to reference volumes in Al-Bidayah wa an-Nihayah, Bada’i az-Zuhur, and Sirah Nabawiyah.',
      'tl.fAll': 'All Eras',
      'tl.fAwal': 'Prophethood & Caliphs',
      'tl.fKlasik': 'Umayyads & Abbasids',
      'tl.fPertengahan': 'Mamluks, Ottomans & Nusantara',
      'tl.shareQuote': 'Share Quote',

      // Page 4: Library
      'lib.bc': 'Page 4 · Classical Book Library',
      'lib.eyebrow': 'Curated Digital Library',
      'lib.title': 'Treasury of Four Monumental Works',
      'lib.subtitleHtml':
        'All 25 volumes & <code>_djvu.html</code> archives indexed cleanly: 11 Vols. Al-Bidayah wa an-Nihayah, 7 Bada’i az-Zuhur files, 6 Vols. Four Madhabs Fiqh, and complete Sirah Nabawiyah.',
      'lib.bannerTitle': 'Trilingual Digital Reading (Arabic · Indonesian · English)',
      'lib.bannerDescHtml':
        'Read all 25 volumes in a <strong>Google Play Books</strong>–inspired spread—with paper themes (<em>White, Sepia, Night</em>), <strong>Aa</strong> typography settings, <strong>Audiobook</strong> with <strong>voice selection &amp; pause controls</strong>, gold bookmark ribbon, <strong>Fullscreen</strong> mode, and <strong>3-language</strong> views by <strong>Paragraph</strong>, <strong>Sentence</strong>, <strong>Word-by-Word</strong> plus <strong>.EPUB</strong> export.',
      'lib.openBtn': 'Open E-Book & Audiobook Reader',
      'lib.badge': '25 Volumes · 🎧 Audiobook · العربية · Indonesia · English',
      'lib.chooseVol': 'Select Trilingual Volume & Manuscript',
      'lib.filesWord': 'Files',
      'lib.openBookBtn': 'Open Trilingual E-Book',
      'lib.quoteIgBtn': 'Instagram Quote',

      // Page 5: Pemahaman Islam
      'pem.bc': 'Page 5 · Islamic Studies & 4 Madhabs',
      'pem.eyebrow': 'Treasury of Sacred Disciplines',
      'pem.title': 'Understanding Islam & Its Sciences',
      'pem.subtitle':
        'A balanced exploration spanning Aqidah, Qur’anic & Hadith sciences, Comparative Fiqh of the Four Madhabs, Tazkiyat al-Nafs, and Islamic Scientific Civilization.',
      'pem.shareQuote': 'Share Quote to Instagram',
      'pem.mEyebrow': 'Interactive Comparison · Reference: Shaykh Abd al-Rahman al-Jaziri',
      'pem.mTitle': 'Comparative Matrix of the Four Fiqh Madhabs',
      'pem.madzhabPrefix': 'Madhab',
      'pem.dalilLabel': 'Evidence:',

      // Page 6: Quotes & IG Studio
      'qt.bc': 'Page 6 · Quotes & Instagram Studio @aryalayl',
      'qt.eyebrow': 'Quote & Social Media Studio',
      'qt.title': 'Islamic Quotes Ready for Instagram',
      'qt.subtitleHtml':
        'Every Aryalayl section includes curated Islamic quotes you can turn into high-resolution Instagram Story (9:16), Feed (4:5), or Square (1:1) cards branded with <strong>@aryalayl</strong>.',
      'qt.igBadge': 'Official Instagram Account',
      'qt.igDescHtml':
        'Follow our official Instagram <strong>@aryalayl</strong> for visual Islamic history studies and classical excerpts, and tag <strong>@aryalayl</strong> when sharing your cards.',
      'qt.followBtn': 'Follow @aryalayl on Instagram',
      'qt.createBtn': 'Create 1080p Quote Card',
      'qt.fAll': 'All Categories',
      'qt.fYouth': 'Muslim Youth',
      'qt.fSirah': 'Sirah Nabawiyah',
      'qt.fKitab': 'Classical Books',
      'qt.fFikih': '4 Madhabs Fiqh',
      'qt.fSejarah': 'Journey Map',
      'qt.fPemahaman': 'Islamic Studies',
      'qt.designShare': 'Design & Share on IG',
      'qt.copy': 'Copy',
      'qt.copiedToast': 'Islamic quote copied to clipboard!',
      'qt.dailyBadge': 'Daily Relatable Youth Quote',
      'qt.dailyRefreshNote': 'Auto-updated once every day',
      'qt.dailyEdition': 'Today’s Edition',
      'qt.dailyUpdatedToast': 'Today’s Islamic youth quote has been refreshed!',
      'qt.interludeTitle': 'Share Knowledge with Dignified Aesthetics',
      'qt.interludeDescHtml':
        'Every Aryalayl quote card comes in Layl Indigo, Ancient Manuscript, Cordoba Emerald, and Hijaz Dusk themes—ready to download as 1080p PNG or share via WhatsApp, X, Telegram, Facebook, and Threads.',
      'qt.visitIg': 'Visit @aryalayl on Instagram ↗',

      // Footer
      'ft.desc':
        'A modern learning sanctuary uniting classical Islamic manuscript beauty, interactive historical maps, and works of renowned scholars.',
      'ft.colPages': 'Website Pages',
      'ft.p1': 'Home Portal',
      'ft.p2': 'Historical Journey Atlas',
      'ft.p3': 'Islamic History Timeline',
      'ft.p4': 'Islamic Studies & 4 Madhabs',
      'ft.p5': 'Instagram Quote Studio',
      'ft.colKitab': 'Book Collection (25 Files)',
      'ft.k1': 'Al-Bidayah wa an-Nihayah (11 Vols)',
      'ft.k2': 'Bada’i az-Zuhur (7 Files)',
      'ft.k3': 'Fiqh of the Four Madhabs (6 Vols)',
      'ft.k4': 'Complete Sirah Nabawiyah',
      'ft.colTheme': 'Appearance & Devices',
      'ft.ayah': '“And say: My Lord, increase me in knowledge.” (Qur’an 20:114)',
      'ft.themeNight': 'Theme: Night @aryalayl',
      'ft.themeDay': 'Theme: Manuscript',
      'ft.donateBtn': '♥ Support & Donate',
      'ft.copy': '© 2026 Aryalayl (ارياليل · @aryalayl). History, Classical Books & Islamic Studies.',
      'ft.devices': 'Adaptive across Mobile, Tablet, Laptop & Desktop.',

      // Page Stepper & Titles
      'page.beranda.short': 'Home',
      'page.beranda.label': '1. Home',
      'page.peta-sejarah.short': 'Journey Map',
      'page.peta-sejarah.label': '2. Map',
      'page.lini-masa.short': 'History Timeline',
      'page.lini-masa.label': '3. History',
      'page.perpustakaan-kitab.short': 'Book Library',
      'page.perpustakaan-kitab.label': '4. Books',
      'page.pemahaman-islam.short': 'Islamic Studies',
      'page.pemahaman-islam.label': '5. Studies',
      'page.studio-kutipan.short': 'Quotes & IG',
      'page.studio-kutipan.label': '6. Quotes IG',
      'page.firstPage': 'First Page',
      'page.backHome': 'Back to Home',
      'doc.homeTitle': 'Aryalayl (ارياليل) — Islamic History Atlas, Classical Books & Sacred Studies',

      // Share Studio Modal
      'sh.title': 'Quote Card & Instagram Share Studio',
      'sh.sub': 'Aryalayl (ارياليل · @aryalayl) · Export 1080p PNG for Story, Feed & Social Media',
      'sh.previewNote': 'Live full-resolution preview (1080px) with @aryalayl watermark',
      'sh.s1': '1. Choose Instagram Aspect Ratio',
      'sh.s2': '2. Choose Visual Theme',
      'sh.s3': '3. Caption & Hashtags (@aryalayl)',
      'sh.s4': '4. Instagram Actions @aryalayl',
      'sh.dlPng': 'Download Instagram PNG',
      'sh.shareNative': 'Share Directly',
      'sh.copyCap': 'Copy Caption & Tags',
      'sh.openIg': 'Open @aryalayl ↗',
      'sh.s5': '5. Share to Other Platforms',
      'sh.copyLink': 'Copy Link',

      // Donate Modal
      'dn.title': 'Support & Endow Aryalayl Development',
      'dn.sub': 'Sadaqah Jariyah · Sustaining 25 Classical Volumes & Historical Atlas Ad-Free',
      'dn.s2': '1. Choose Donation Amount',
      'dn.otherAmount': 'Custom Amount',
      'dn.s3': '2. Allocation Focus',
      'dn.p1': 'Servers & 25 Books',
      'dn.p2': 'Research & Translation',
      'dn.p3': 'Illustrations & Maps',
      'dn.p4': 'General Development',
      'dn.nameLbl': 'Name / Initial (Optional)',
      'dn.namePh': 'Example: Servant of Allah / Ahmad',
      'dn.noteLbl': 'Prayer or Support Note (Optional)',
      'dn.notePh': 'May this benefit the community...',
      'dn.proceed': 'Continue & Generate Confirmation →',
      'dn.thanks': 'Jazakumullahu Khairan for Your Kind Intention',
      'dn.confirmDescHtml':
        'Send the confirmation message below directly to <strong>WhatsApp 08999700096</strong> or <strong>Instagram DM @aryalayl</strong>, then download your Patron Appreciation Card.',
      'dn.sendIg': 'Send via DM @aryalayl ↗',
      'dn.copyMsg': 'Copy Message',
      'dn.dlBadge': 'Download Patron Card (PNG)',
      'dn.backBtn': '← Change Amount',
      'dn.chTitle': 'Official Aryalayl Donation & Confirmation Channels',
      'dn.chDescHtml':
        'Contributions and confirmations can be sent directly via official <strong>WhatsApp</strong> or <strong>Instagram DM</strong>:',
      'dn.waTitle': 'Official Aryalayl WhatsApp',
      'dn.copyWa': 'Copy Number',
      'dn.chatWa': 'Chat on WA ↗',
      'dn.igTitle': 'Official Instagram DM',
      'dn.openDm': 'Open IG DM ↗',

      // Reader & Audiobook UI
      'rd.title': 'Aryalayl E-Book Reader',
      'rd.granP': 'Paragraph',
      'rd.granS': 'Sentence',
      'rd.granW': 'Word-by-Word',
      'rd.audioTitle': '🎧 Audiobook',
      'rd.audioReady': 'Ready to read aloud',
      'rd.audioPlay': 'Play',
      'rd.audioResume': 'Resume',
      'rd.audioPause': 'Pause',
      'rd.audioPaused': 'Paused',
      'rd.audioStop': 'Stop',
      'rd.voiceLabel': 'Voice:',
      'rd.tocChapters': 'Chapters',
      'rd.tocVolumes': 'Volumes',
      'rd.aaTheme': 'Paper Color & Theme',
      'rd.aaPaper': 'Paper',
      'rd.aaSepia': 'Sepia',
      'rd.aaNight': 'Night',
      'rd.aaFont': 'Book Font',
      'rd.aaClassic': 'Classic',
      'rd.aaModern': 'Modern',
      'rd.aaSize': 'Font Size',
      'rd.fontDown': 'A − Smaller',
      'rd.fontUp': 'A + Larger',
      'rd.aaSpread': 'Page Layout',
      'rd.spread2': '2 Pages (Book)',
      'rd.spread1': '1 Page',
      'rd.searchLbl': 'Search Inside Book',
      'rd.searchPh': 'Type Arabic, Indonesian, or English words...',
      'rd.zenShowBars': 'Show Toolbars',
      'rd.zenExitFs': 'Exit Fullscreen'
    }
  };

  let currentLang = 'id';
  try {
    const saved = localStorage.getItem(SITE_LANG_KEY);
    if (saved === 'id' || saved === 'ar' || saved === 'en') currentLang = saved;
  } catch {}

  const listeners = new Set();

  function getLang() {
    return currentLang;
  }

  function t(key) {
    return STRINGS[currentLang]?.[key] || STRINGS.id?.[key] || key;
  }

  function pick(idVal, arVal, enVal) {
    if (currentLang === 'ar') return arVal ?? idVal;
    if (currentLang === 'en') return enVal ?? idVal;
    return idVal;
  }

  function applyStaticTranslations() {
    document.documentElement.setAttribute('lang', currentLang);
    document.documentElement.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('data-site-lang', currentLang);

    const siteSelect = document.getElementById('siteLangSelect');
    if (siteSelect && siteSelect.value !== currentLang) {
      siteSelect.value = currentLang;
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const val = t(el.dataset.i18n);
      if (val) el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const val = t(el.dataset.i18nHtml);
      if (val) el.innerHTML = val;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const val = t(el.dataset.i18nPlaceholder);
      if (val) el.setAttribute('placeholder', val);
    });

    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const val = t(el.dataset.i18nTitle);
      if (val) el.setAttribute('title', val);
    });
  }

  function setLanguage(lang, opts = {}) {
    const valid = lang === 'ar' || lang === 'en' ? lang : 'id';
    currentLang = valid;
    try {
      localStorage.setItem(SITE_LANG_KEY, valid);
    } catch {}

    applyStaticTranslations();

    if (opts.syncReader !== false && window.AryalaylReader?.setLanguage) {
      window.AryalaylReader.setLanguage(valid);
    }

    listeners.forEach((fn) => {
      try {
        fn(valid);
      } catch {}
    });

    window.AryalaylDeviceUX?.refreshLabels?.();
    window.AryalaylMap?.rerender?.();
    window.AryalaylApp?.rerenderAll?.();
    window.AryalaylDonate?.rerender?.();
    window.AryalaylShare?.rerender?.();

    if (opts.toast !== false && window.AryalaylToast) {
      const toastMsg =
        valid === 'ar'
          ? 'تم تحويل لغة الموقع بالكامل إلى العربية'
          : valid === 'en'
          ? 'Website language switched to English'
          : 'Bahasa website diatur ke Bahasa Indonesia';
      window.AryalaylToast(toastMsg);
    }
  }

  function subscribe(fn) {
    if (typeof fn !== 'function') return () => {};
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  function init() {
    applyStaticTranslations();
    const siteSelect = document.getElementById('siteLangSelect');
    if (siteSelect) {
      siteSelect.value = currentLang;
      siteSelect.addEventListener('change', (e) => {
        setLanguage(e.target.value, { toast: true, syncReader: true });
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.AryalaylI18n = {
    getLang,
    setLanguage,
    t,
    pick,
    applyStaticTranslations,
    subscribe
  };
})();
