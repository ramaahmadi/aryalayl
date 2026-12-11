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
      'header.donate': 'Jariyah Ilmu',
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
        'ارياليل menghimpun peta perjalanan sejarah Islam lintas benua, pembaca kitab klasik lengkap—dari <em>Al-Bidayah wa an-Nihayah</em>, <em>Bada’i az-Zuhur</em>, <em>Fikih Empat Madzhab</em>, hingga <em>Sirah Nabawiyah</em>—serta studio kutipan Islami yang selaras dengan nuansa malam <strong>@aryalayl</strong>, adaptif di Mobile, Tablet, dan Desktop.',
      'hero.ctaMap': 'Buka Halaman Peta Sejarah',
      'hero.ctaLibrary': 'Buka Halaman Kitab (25 Bagian)',
      'hero.m1': 'Bagian Kitab Klasik',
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
      'dir.title': 'Direktori Halaman ارياليل',
      'dir.subtitle': 'Pilih ruang baca atau topik yang ingin Anda kunjungi secara fokus pada halaman tersendiri.',
      'dir.c2num': 'Halaman 02 · Atlas Kartografi',
      'dir.c2title': 'Peta Perjalanan Sejarah',
      'dir.c2desc': 'Telusuri 4 rute dakwah & peradaban dari Makkah, Madinah, Baghdad, Kairo, Cordoba hingga Nusantara.',
      'dir.c3num': 'Halaman 03 · Kronologi',
      'dir.c3title': 'Lini Masa Sejarah Islam',
      'dir.c3desc': 'Filter era Kenabian, Khulafaur Rasyidin, Umayyah–Abbasiyah, Mamluk, Utsmani & Nusantara.',
      'dir.c4num': 'Halaman 04 · Perpustakaan E-Book',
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
      'support.eyebrow': 'Ruang Jariyah & Apresiasi',
      'support.title': 'Menanam Cahaya Ilmu Bersama ارياليل',
      'support.descHtml':
        'Seluruh kitab, peta perjalanan sejarah, dan kutipan di sini hadir terbuka sebagai taman belajar bersama. Dukung website ini dengan membagikan tautannya kepada sahabat, atau titipkan hadiah kebaikan seikhlasnya lewat <strong>WhatsApp 08999700096</strong>.',
      'support.cta': '✦ Titipkan Hadiah Ilmu',
      'support.shareSite': '↗ Bagikan Website Ini',

      // Page 2: Map
      'map.bc': 'Halaman 2 · Peta Perjalanan Sejarah',
      'map.eyebrow': 'Atlas Kartografi Interaktif',
      'map.title': 'Peta Perjalanan Sejarah Islam',
      'map.subtitle':
        'Ikuti lintasan dakwah dari Makkah dan Madinah menuju Damaskus, Baghdad, Kairo, Cordoba, Samarkand, hingga Samudra Pasai dan Demak. Klik setiap kota atau gunakan panah untuk menjelajahi kronik setiap titik.',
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
        'Rangkaian era besar yang membentuk wajah dunia Islam—terhubung langsung ke bagian rujukan dalam Al-Bidayah wa an-Nihayah, Bada’i az-Zuhur, dan Sirah Nabawiyah.',
      'tl.fAll': 'Semua Era',
      'tl.fPra571': 'Pra-571 M (Bada’i az-Zuhur)',
      'tl.fAwal': 'Kenabian & Khulafa',
      'tl.fKlasik': 'Umayyah & Abbasiyah',
      'tl.fPertengahan': 'Mamluk, Utsmani & Nusantara',
      'tl.shareQuote': 'Bagikan Quote',

      // Page 4: Library
      'lib.bc': 'Halaman 4 · Perpustakaan Kitab Klasik',
      'lib.eyebrow': 'Perpustakaan Digital Terkurasi',
      'lib.title': 'Khazanah Empat Kitab Monumental',
      'lib.subtitleHtml':
        'Seluruh 4 karya klasik utama tersusun rapi dalam 25 bagian bacaan: Al-Bidayah wa an-Nihayah (11 bagian), Bada’i az-Zuhur (7 bagian), Fikih Empat Madzhab (6 bagian), dan Sirah Nabawiyah lengkap.',
      'lib.bannerTitle': 'Membaca Buku Digital 3 Bahasa (Arab · Indonesia · English)',
      'lib.bannerDescHtml':
        'Nikmati pengalaman membaca buku digital dengan bentangan 2 halaman buku, pilihan tema kertas (<em>Kertas, Sepia, Malam</em>), pengatur tipografi <strong>Aa</strong>, pita penanda halaman, mode <strong>Layar Penuh</strong>, serta pilihan <strong>3 Bahasa</strong> lengkap dengan terjemahan <strong>Per Paragraf</strong>, <strong>Per Kalimat</strong>, dan <strong>Per Kata (Lafzhiyah)</strong>.',
      'lib.openBtn': 'Buka Pembaca E-Book 3 Bahasa',
      'lib.badge': '25 Bagian · Ruang Baca Digital · العربية · Indonesia · English',
      'lib.chooseVol': 'Pilih Bagian Bacaan (3 Bahasa)',
      'lib.filesWord': 'Bagian',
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
        'Setiap komponen ارياليل—Sejarah, Peta Perjalanan, Kitab Klasik, Fikih 4 Madzhab, dan Sirah—hadir bersama kutipan Islami yang dapat langsung diubah menjadi kartu Instagram Story (9:16), Feed (4:5), atau Square (1:1) beresolusi tinggi dengan identitas <strong>@aryalayl</strong>.',
      'qt.igBadge': 'Akun Instagram Resmi',
      'qt.igDescHtml':
        'Ikuti akun resmi Instagram <strong>@aryalayl</strong> untuk kajian visual sejarah Islam, kutipan kitab klasik, dan bagikan ulang kartu kutipan Anda dengan menandai <strong>@aryalayl</strong>.',
      'qt.followBtn': 'Ikuti @aryalayl di Instagram',
      'qt.createBtn': 'Buat Kartu Quote 1080p',
      'qt.uploadPhotoCta': '📷 Pakai Foto Sendiri',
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
        'Seluruh kartu kutipan ارياليل hadir dalam tema Layl Indigo, Manuskrip Kuno, Zamrud Cordoba, dan Senja Hijaz—siap diunduh sebagai PNG 1080p, dilengkapi caption &amp; tag <strong>@aryalayl</strong>, atau dibagikan langsung ke WhatsApp, X, Telegram, Facebook, dan Threads.',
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
      'ft.colKitab': 'Koleksi Kitab (25 Bagian)',
      'ft.k1': 'Al-Bidayah wa an-Nihayah (11 Bagian)',
      'ft.k2': 'Bada’i az-Zuhur (7 Bagian)',
      'ft.k3': 'Fikih Empat Madzhab (6 Bagian)',
      'ft.k4': 'Sirah Nabawiyah Lengkap',
      'ft.colTheme': 'Tampilan & Perangkat',
      'ft.ayah': '“Dan katakanlah: Ya Tuhanku, tambahkanlah kepadaku ilmu pengetahuan.” (QS. Thaha: 114)',
      'ft.themeNight': 'Tema: Malam @aryalayl',
      'ft.themeDay': 'Tema: Manuskrip',
      'ft.donateBtn': '✦ Jariyah Ilmu',
      'ft.shareSiteBtn': '↗ Bagikan Web Ini',
      'ft.copy': '© 2026 ارياليل (@aryalayl). Khazanah Sejarah, Kitab & Pemahaman Islam.',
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
      'doc.homeTitle': 'ارياليل — Atlas Sejarah, Khazanah Kitab Klasik & Pemahaman Islam',

      // Share Studio Modal
      'sh.title': 'Studio Kutipan & Share Instagram',
      'sh.sub': 'ارياليل · @aryalayl · Export 1080p PNG untuk Story, Feed & Media Sosial',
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
      'sh.s2Photo': 'Latar Foto Sendiri (Opsional)',
      'sh.uploadBtn': '📷 Unggah Foto',
      'sh.changePhoto': 'Ganti Foto',
      'sh.removePhoto': 'Hapus',
      'sh.usePhotoAgain': 'Aktifkan Foto',
      'sh.photoDropHint': 'Pilih atau seret foto (JPG, PNG, WEBP) untuk latar kutipan',
      'sh.overlayTone': 'Nuansa Lapisan',
      'sh.toneDark': 'Gelap Elegan',
      'sh.toneLayl': 'Malam Layl',
      'sh.toneWarm': 'Senja Hangat',
      'sh.photoFocus': 'Posisi Foto',
      'sh.focusTop': 'Atas',
      'sh.focusMid': 'Tengah',
      'sh.focusBot': 'Bawah',
      'sh.overlayOpacity': 'Kegelapan Latar',
      'sh.photoBlur': 'Blur Latar',
      'sh.goldFrame': 'Tampilkan Bingkai Emas Klasik',
      'sh.photoLoadedToast': 'Foto latar berhasil dipasang pada kartu kutipan!',
      'sh.photoInvalidToast': 'Mohon pilih berkas gambar yang valid (JPG, PNG, atau WEBP).',

      // Donate Modal
      'dn.title': 'Titipan Kebaikan & Jariyah Ilmu',
      'dn.sub': 'Ketulusan Tanpa Batas · Bebas Menentukan Cara & Nilai Berbagi',
      'dn.s2': 'Bentuk atau Nilai Titipan (Opsional — Seikhlasnya)',
      'dn.amountPh': 'Kosongkan atau tulis seikhlasnya (tanpa batas)',
      'dn.nameLbl': 'Nama / Inisial (Opsional)',
      'dn.namePh': 'Hamba Allah / Ahmad',
      'dn.noteLbl': 'Doa atau Pesan Baik (Opsional)',
      'dn.notePh': 'Titipkan doa untuk penuntut ilmu...',
      'dn.proceed': 'Siapkan Salam Kebaikan →',
      'dn.thanks': 'Terima Kasih atas Ketulusan Hati Anda',
      'dn.confirmDescHtml':
        'Sampaikan salam titipan di bawah langsung melalui <strong>WhatsApp 08999700096</strong>, lalu simpan Kartu Apresiasi Sahabat Ilmu Anda.',
      'dn.copyMsg': 'Salin Salam',
      'dn.dlBadge': 'Simpan Kartu Sahabat Ilmu (PNG)',
      'dn.backBtn': '← Sunting Catatan',
      'dn.chTitle': 'Pintu Salam Kebaikan ارياليل',
      'dn.chDescHtml':
        'Sampaikan niat baik dan titipan Anda langsung melalui <strong>WhatsApp</strong>:',
      'dn.waTitle': 'WhatsApp Resmi ارياليل',
      'dn.copyWa': 'Salin Nomor',
      'dn.chatWa': 'Sapa via WA ↗',

      // Share Website Modal & Inline Box
      'ss.title': 'Bagikan Website ارياليل',
      'ss.sub': 'Dukung penyebaran cahaya ilmu dengan mengajak sahabat mengunjungi ارياليل',
      'ss.supportHeading': 'Mengapa Berbagi Sangat Berarti?',
      'ss.supportNote':
        'Setiap tautan website yang Anda bagikan membuka jalan bagi lebih banyak pembaca untuk mengenal sejarah peradaban Islam, kitab klasik 3 bahasa, dan kutipan kebaikan—sebagai dukungan jariyah ilmu tanpa batas.',
      'ss.urlLbl': 'Tautan Resmi Website ارياليل',
      'ss.copyUrl': 'Salin Tautan',
      'ss.msgLbl': 'Pesan Ajakan (Siap Bagikan)',
      'ss.nativeBtn': '↗ Bagikan Langsung',
      'ss.copyMsgBtn': 'Salin Pesan & Link',
      'ss.platformsLbl': 'Bagikan Melalui Media Sosial & Pesan',
      'ss.inlineTitle': 'Dukung Juga dengan Membagikan Website Ini',
      'ss.inlineDesc':
        'Mengajak sahabat membaca peta sejarah dan kitab klasik di ارياليل juga merupakan dukungan jariyah ilmu yang amat berharga.',
      'ss.inlineMoreBtn': 'Opsi Lengkap ↗',

      // Reader UI
      'rd.title': 'Pembaca E-Book ارياليل',
      'rd.granP': 'Paragraf',
      'rd.granS': 'Kalimat',
      'rd.granW': 'Per Kata',
      'rd.tocChapters': 'Daftar Bab',
      'rd.tocVolumes': 'Pilih Bagian',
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
      'rd.searchPrev': 'Seb.',
      'rd.searchNext': 'Ber.',
      'rd.searchClear': '✕',
      'rd.searchHint': 'Ketik minimal 2 huruf untuk menelusuri seluruh lokasi & halaman di dalam kitab ini.',
      'rd.searchNoMatch': 'Kata kunci tidak ditemukan di dalam kitab ini.',
      'rd.searchFound': 'lokasi ditemukan',
      'rd.searchPageWord': 'Hal.',
      'rd.zenShowBars': 'Tampilkan Bilah',
      'rd.zenExitFs': 'Keluar Layar Penuh',
      'rd.exportBook': 'Unduh Buku'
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
      'header.donate': 'غرسُ العلم',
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
      'hero.ctaLibrary': 'افتح مكتبة الكتب (25 قسماً)',
      'hero.m1': 'أقسام الكتب التراثية',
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
      'dir.c4num': 'الصفحة 04 · مكتبة الكتب الرقمية',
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
      'support.eyebrow': 'مساحة العطاء والمعرفة',
      'support.title': 'شارك في غرسِ نور العلم مع أرياليل',
      'support.descHtml':
        'تُفتح هذه الواحة من الكتب والخرائط والآثار للجميع رحابةً وودّاً. ادعم استمرار هذا الموقع بمشاركة رابطه مع الأحبة، أو إهداء مساهمةٍ علميةٍ عن طيب نفسٍ عبر <strong>واتساب 08999700096</strong>.',
      'support.cta': '✦ إهداء مساهمة علمية',
      'support.shareSite': '↗ شارك هذا الموقع',

      // Page 2: Map
      'map.bc': 'الصفحة 2 · خريطة رحلات التاريخ',
      'map.eyebrow': 'أطلس جغرافي تفاعلي',
      'map.title': 'خريطة مسارات التاريخ الإسلامي',
      'map.subtitle':
        'تتبع مسارات الدعوة والحضارة من مكة والمدينة نحو دمشق وبغداد والقاهرة وقرطبة وسمرقند إلى سامودرا باساي ودماك.',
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
        'الحقب الكبرى التي صاغت تاريخ الأمة الإسلامية — مرتبطة مباشرة بأقسام البداية والنهاية وبدائع الزهور والسيرة النبوية.',
      'tl.fAll': 'جميع العصور',
      'tl.fPra571': 'ما قبل 571م (بدائع الزهور)',
      'tl.fAwal': 'النبوة والخلفاء الراشدون',
      'tl.fKlasik': 'الأمويون والعباسيون',
      'tl.fPertengahan': 'المماليك والعثمانيون والأرخبيل',
      'tl.shareQuote': 'مشاركة الاقتباس',

      // Page 4: Library
      'lib.bc': 'الصفحة 4 · مكتبة الكتب التراثية',
      'lib.eyebrow': 'المكتبة الرقمية المحققة',
      'lib.title': 'خزانة أربعة كتب موسوعية كبرى',
      'lib.subtitleHtml':
        'أربع موسوعات تراثية كبرى مرتبة في 25 قسماً كاملاً: البداية والنهاية (11 قسماً)، وبدائع الزهور (7 أقسام)، والفقه على المذاهب الأربعة (6 أقسام)، والسيرة النبوية كاملة.',
      'lib.bannerTitle': 'قراءة الكتب الرقمية بـ3 لغات (العربية · الإندونيسية · الإنجليزية)',
      'lib.bannerDescHtml':
        'استمتع بقراءة الكتب الرقمية الكاملة بتصميم عرض صفحتين، وسمات الورق (<em>ورق أبيض، سيبيا، ليلي</em>)، وضبط الخطوط <strong>Aa</strong>، وشريط العلامة المرجعية، ووضع <strong>ملء الشاشة</strong>، والترجمة الفورية <strong>فقرةً وجملةً وكلمةً بكلمة</strong>.',
      'lib.openBtn': 'افتح قارئ الكتب ثلاثي اللغات',
      'lib.badge': '25 قسماً · وضع القراءة الرقمي · العربية · Indonesia · English',
      'lib.chooseVol': 'اختر القسم للقراءة ثلاثية اللغات',
      'lib.filesWord': 'أقسام',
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
      'qt.uploadPhotoCta': '📷 استخدم صورتك الخاصة',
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
      'ft.colKitab': 'موسوعات المكتبة (25 قسماً)',
      'ft.k1': 'البداية والنهاية (11 قسماً)',
      'ft.k2': 'بدائع الزهور (7 أقسام)',
      'ft.k3': 'الفقه على المذاهب الأربعة (6 أقسام)',
      'ft.k4': 'السيرة النبوية الكاملة',
      'ft.colTheme': 'المظهر والأجهزة',
      'ft.ayah': '﴿وَقُل رَّبِّ زِدْنِي عِلْمًا﴾ (سورة طه: 114)',
      'ft.themeNight': 'السمة: ليل @aryalayl',
      'ft.themeDay': 'السمة: مخطوطة مضيئة',
      'ft.donateBtn': '✦ غرسُ العلم',
      'ft.shareSiteBtn': '↗ مشاركة الموقع',
      'ft.copy': '© 2026 أرياليل (@aryalayl). خزانة التاريخ والكتب والعلوم الإسلامية.',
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
      'doc.homeTitle': 'أرياليل — أطلس التاريخ الإسلامي ومكتبة الكتب التراثية والعلوم الشرعية',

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
      'sh.s2Photo': 'خلفية من صورتك الخاصة (اختياري)',
      'sh.uploadBtn': '📷 رفع صورة',
      'sh.changePhoto': 'تغيير الصورة',
      'sh.removePhoto': 'إزالة',
      'sh.usePhotoAgain': 'تفعيل الصورة',
      'sh.photoDropHint': 'اختر أو اسحب صورة (JPG أو PNG أو WEBP) كخلفية للاقتباس',
      'sh.overlayTone': 'لون التعتيم',
      'sh.toneDark': 'داكن أنيق',
      'sh.toneLayl': 'ليل أرياليل',
      'sh.toneWarm': 'شفق دافئ',
      'sh.photoFocus': 'موضع الصورة',
      'sh.focusTop': 'أعلى',
      'sh.focusMid': 'وسط',
      'sh.focusBot': 'أسفل',
      'sh.overlayOpacity': 'درجة التعتيم',
      'sh.photoBlur': 'تمويه الخلفية',
      'sh.goldFrame': 'إظهار الإطار الذهبي الكلاسيكي',
      'sh.photoLoadedToast': 'تم تعيين صورتك خلفيةً لبطاقة الاقتباس بنجاح!',
      'sh.photoInvalidToast': 'يرجى اختيار ملف صورة صالح (JPG أو PNG أو WEBP).',

      // Donate Modal
      'dn.title': 'إهداءُ خيرٍ ووقفُ معرفة',
      'dn.sub': 'عطاءٌ بلا قيود · حرّية كاملة في القدر والطريقة عن طيب نفس',
      'dn.s2': 'صيغة الإهداء أو قدره (اختياري — بما تجود به النفس)',
      'dn.amountPh': 'اتركه فارغاً أو اكتب ما تشاء بكل حرية دون أي حدٍّ أدنى',
      'dn.nameLbl': 'الاسم أو الكنية (اختياري)',
      'dn.namePh': 'مثال: محبّ للعلم / أحمد',
      'dn.noteLbl': 'دعاء أو كلمة طيبة (اختياري)',
      'dn.notePh': 'اكتب دعوةً جميلة لأهل العلم والقراءة...',
      'dn.proceed': 'تجهيز رسالة الودّ والسلام →',
      'dn.thanks': 'جزاكم الله خيراً على صفاء نيتكم',
      'dn.confirmDescHtml':
        'أرسل رسالة السلام أدناه مباشرة عبر <strong>واتساب 08999700096</strong>، واحفظ بطاقة تقدير صديق العلم.',
      'dn.copyMsg': 'نسخ الرسالة',
      'dn.dlBadge': 'حفظ بطاقة صديق العلم (PNG)',
      'dn.backBtn': '← تعديل الملاحظة',
      'dn.chTitle': 'بوابة التواصل والإهداء المباشر',
      'dn.chDescHtml': 'للتواصل وتقديم أي هديةٍ أو مساهمةٍ علمية بكل يسر عبر <strong>واتساب</strong>:',
      'dn.waTitle': 'واتساب أرياليل المباشر',
      'dn.copyWa': 'نسخ الرقم',
      'dn.chatWa': 'مراسلة واتساب ↗',

      // Share Website Modal & Inline Box
      'ss.title': 'مشاركة موقع أرياليل',
      'ss.sub': 'ادعم نشر نور العلم عبر دعوة أصدقائك لزيارة أرياليل',
      'ss.supportHeading': 'لماذا تُعدّ المشاركة دعماً عظيماً؟',
      'ss.supportNote':
        'كل رابطٍ تشاركه يفتح الباب لقارئٍ جديد للتعرف على تاريخ الحضارة الإسلامية والكتب التراثية باللغات الثلاث — وهي صدقةٌ جاريةٌ في نشر المعرفة.',
      'ss.urlLbl': 'الرابط الرسمي لموقع أرياليل',
      'ss.copyUrl': 'نسخ الرابط',
      'ss.msgLbl': 'رسالة الدعوة (جاهزة للمشاركة)',
      'ss.nativeBtn': '↗ مشاركة مباشرة',
      'ss.copyMsgBtn': 'نسخ الرسالة والرابط',
      'ss.platformsLbl': 'المشاركة عبر منصات التواصل والرسائل',
      'ss.inlineTitle': 'ادعمنا أيضاً بمشاركة هذا الموقع',
      'ss.inlineDesc':
        'مشاركة أرياليل مع الأهل والأصدقاء مساهمةٌ جميلة لنشر العلم والتاريخ الإسلامي.',
      'ss.inlineMoreBtn': 'خيارات كاملة ↗',

      // Reader UI
      'rd.title': 'قارئ الكتب الرقمي أرياليل',
      'rd.granP': 'فقرة',
      'rd.granS': 'جملة',
      'rd.granW': 'كلمة بكلمة',
      'rd.tocChapters': 'فهرس الأبواب',
      'rd.tocVolumes': 'اختيار القسم',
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
      'rd.searchPrev': 'السابق',
      'rd.searchNext': 'التالي',
      'rd.searchClear': '✕',
      'rd.searchHint': 'اكتب حرفين على الأقل لتصفح جميع المواضع والصفحات داخل هذا الكتاب.',
      'rd.searchNoMatch': 'لم يتم العثور على هذه الكلمة داخل هذا الكتاب.',
      'rd.searchFound': 'موضعاً مطابقاً',
      'rd.searchPageWord': 'صفحة',
      'rd.zenShowBars': 'إظهار الأشرطة',
      'rd.zenExitFs': 'إنهاء ملء الشاشة',
      'rd.exportBook': 'تنزيل الكتاب'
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
      'header.donate': 'Shared Light',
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
        'ارياليل brings together transcontinental Islamic historical journey maps, a complete digital classical library—from <em>Al-Bidayah wa an-Nihayah</em>, <em>Bada’i az-Zuhur</em>, and <em>Fiqh of the Four Madhabs</em> to the complete <em>Sirah Nabawiyah</em>—and an Islamic quote card studio styled in the nocturnal theme of <strong>@aryalayl</strong> across Mobile, Tablet, and Desktop.',
      'hero.ctaMap': 'Open Historical Atlas',
      'hero.ctaLibrary': 'Open Library (25 Parts)',
      'hero.m1': 'Classical Book Parts',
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
      'dir.title': 'ارياليل Page Directory',
      'dir.subtitle': 'Choose a reading room or discipline to explore in dedicated full-page focus.',
      'dir.c2num': 'Page 02 · Interactive Cartography',
      'dir.c2title': 'Historical Journey Map',
      'dir.c2desc': 'Follow 4 civilizational & da‘wah routes from Mecca, Medina, Baghdad, Cairo, and Cordoba to Nusantara.',
      'dir.c3num': 'Page 03 · Chronology',
      'dir.c3title': 'Islamic History Timeline',
      'dir.c3desc': 'Filter eras across Prophethood, Rightly Guided Caliphs, Umayyads–Abbasids, Mamluks & Ottomans.',
      'dir.c4num': 'Page 04 · E-Book Library',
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
      'support.eyebrow': 'Sanctuary of Generosity',
      'support.title': 'Plant a Seed of Shared Light with ارياليل',
      'support.descHtml':
        'Every book, map, and reflection here stays open as a shared garden of learning. Support this sanctuary by sharing the website link with friends, or offer a freewill gift via <strong>WhatsApp 08999700096</strong>.',
      'support.cta': '✦ Offer a Freewill Gift',
      'support.shareSite': '↗ Share This Website',

      // Page 2: Map
      'map.bc': 'Page 2 · Historical Journey Map',
      'map.eyebrow': 'Interactive Historical Cartography',
      'map.title': 'Islamic Historical Journey Map',
      'map.subtitle':
        'Trace scholarly and da‘wah routes from Mecca and Medina to Damascus, Baghdad, Cairo, Cordoba, Samarkand, Samudra Pasai, and Demak. Click any city or use the arrows to explore its historical chronicle.',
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
        'Major eras shaping the Muslim world—linked directly to reference sections in Al-Bidayah wa an-Nihayah, Bada’i az-Zuhur, and Sirah Nabawiyah.',
      'tl.fAll': 'All Eras',
      'tl.fPra571': 'Pre-571 CE (Bada’i az-Zuhur)',
      'tl.fAwal': 'Prophethood & Caliphs',
      'tl.fKlasik': 'Umayyads & Abbasids',
      'tl.fPertengahan': 'Mamluks, Ottomans & Nusantara',
      'tl.shareQuote': 'Share Quote',

      // Page 4: Library
      'lib.bc': 'Page 4 · Classical Book Library',
      'lib.eyebrow': 'Curated Digital Library',
      'lib.title': 'Treasury of Four Monumental Works',
      'lib.subtitleHtml':
        'All four classical masterpieces curated into 25 complete parts: Al-Bidayah wa an-Nihayah (11 parts), Bada’i az-Zuhur (7 parts), Fiqh of the Four Madhabs (6 parts), and complete Sirah Nabawiyah.',
      'lib.bannerTitle': 'Trilingual Digital Reading (Arabic · Indonesian · English)',
      'lib.bannerDescHtml':
        'Read every classical work in a spacious two-page spread—with paper themes (<em>Paper, Sepia, Night</em>), <strong>Aa</strong> typography settings, gold bookmark ribbon, <strong>Fullscreen</strong> mode, and <strong>3-language</strong> views by <strong>Paragraph</strong>, <strong>Sentence</strong>, and <strong>Word-by-Word</strong>.',
      'lib.openBtn': 'Open Trilingual E-Book Reader',
      'lib.badge': '25 Parts · Digital Book Reader · العربية · Indonesia · English',
      'lib.chooseVol': 'Select Reading Part (Trilingual)',
      'lib.filesWord': 'Parts',
      'lib.openBookBtn': 'Open Trilingual E-Book',
      'lib.quoteIgBtn': 'Instagram Quote',

      // Page 5: Pemahaman Islam
      'pem.bc': 'Page 5 · Islamic Studies & 4 Madhabs',
      'pem.eyebrow': 'Treasury of Sacred Disciplines',
      'pem.title': 'Understanding Islam & Its Sciences',
      'pem.subtitle':
        'A balanced exploration spanning Aqidah, Qur’an & Hadith sciences, Comparative Fiqh of the Four Madhabs, Tazkiyat al-Nafs, and Islamic Scientific Civilization.',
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
        'Every ارياليل section includes curated Islamic quotes you can turn into high-resolution Instagram Story (9:16), Feed (4:5), or Square (1:1) cards branded with <strong>@aryalayl</strong>.',
      'qt.igBadge': 'Official Instagram Account',
      'qt.igDescHtml':
        'Follow our official Instagram <strong>@aryalayl</strong> for visual Islamic history studies and classical excerpts, and tag <strong>@aryalayl</strong> when sharing your cards.',
      'qt.followBtn': 'Follow @aryalayl on Instagram',
      'qt.createBtn': 'Create 1080p Quote Card',
      'qt.uploadPhotoCta': '📷 Use Your Own Photo',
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
        'Every ارياليل quote card comes in Layl Indigo, Ancient Manuscript, Cordoba Emerald, and Hijaz Dusk themes—ready to download as 1080p PNG or share via WhatsApp, X, Telegram, Facebook, and Threads.',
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
      'ft.colKitab': 'Book Collection (25 Parts)',
      'ft.k1': 'Al-Bidayah wa an-Nihayah (11 Parts)',
      'ft.k2': 'Bada’i az-Zuhur (7 Parts)',
      'ft.k3': 'Fiqh of the Four Madhabs (6 Parts)',
      'ft.k4': 'Complete Sirah Nabawiyah',
      'ft.colTheme': 'Appearance & Devices',
      'ft.ayah': '“And say: My Lord, increase me in knowledge.” (Qur’an 20:114)',
      'ft.themeNight': 'Theme: Night @aryalayl',
      'ft.themeDay': 'Theme: Manuscript',
      'ft.donateBtn': '✦ Share in Light',
      'ft.shareSiteBtn': '↗ Share Website',
      'ft.copy': '© 2026 ارياليل (@aryalayl). History, Classical Books & Islamic Studies.',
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
      'doc.homeTitle': 'ارياليل — Islamic History Atlas, Classical Books & Sacred Studies',

      // Share Studio Modal
      'sh.title': 'Quote Card & Instagram Share Studio',
      'sh.sub': 'ارياليل · @aryalayl · Export 1080p PNG for Story, Feed & Social Media',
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
      'sh.s2Photo': 'Custom Photo Background (Optional)',
      'sh.uploadBtn': '📷 Upload Photo',
      'sh.changePhoto': 'Change Photo',
      'sh.removePhoto': 'Remove',
      'sh.usePhotoAgain': 'Use Photo',
      'sh.photoDropHint': 'Choose or drag a photo (JPG, PNG, WEBP) as quote background',
      'sh.overlayTone': 'Overlay Tone',
      'sh.toneDark': 'Deep Charcoal',
      'sh.toneLayl': 'Layl Indigo',
      'sh.toneWarm': 'Warm Dusk',
      'sh.photoFocus': 'Photo Focus',
      'sh.focusTop': 'Top',
      'sh.focusMid': 'Center',
      'sh.focusBot': 'Bottom',
      'sh.overlayOpacity': 'Backdrop Dim',
      'sh.photoBlur': 'Backdrop Blur',
      'sh.goldFrame': 'Show Classic Gold Frame',
      'sh.photoLoadedToast': 'Custom photo applied to your quote card!',
      'sh.photoInvalidToast': 'Please choose a valid image file (JPG, PNG, or WEBP).',

      // Donate Modal
      'dn.title': 'Gift of Light & Shared Knowledge',
      'dn.sub': 'Sincere & Unbounded · Give Freely in Any Measure You Wish',
      'dn.s2': 'Form or Measure of Sharing (Optional — Completely Freewill)',
      'dn.amountPh': 'Leave blank or share any gift freely',
      'dn.nameLbl': 'Name / Initial (Optional)',
      'dn.namePh': 'Servant of Allah / Ahmad',
      'dn.noteLbl': 'Prayer or Kind Wish (Optional)',
      'dn.notePh': 'Leave a heartfelt prayer...',
      'dn.proceed': 'Compose Warm Greeting →',
      'dn.thanks': 'Jazakumullahu Khairan for Your Noble Heart',
      'dn.confirmDescHtml':
        'Send the greeting below directly via <strong>WhatsApp 08999700096</strong>, then save your Companion of Knowledge Card.',
      'dn.copyMsg': 'Copy Greeting',
      'dn.dlBadge': 'Save Companion Card (PNG)',
      'dn.backBtn': '← Edit Note',
      'dn.chTitle': 'Direct Sanctuary Channel ارياليل',
      'dn.chDescHtml':
        'Share any freewill gift or goodwill directly via <strong>WhatsApp:</strong>',
      'dn.waTitle': 'Official ارياليل WhatsApp',
      'dn.copyWa': 'Copy Number',
      'dn.chatWa': 'Message on WA ↗',

      // Share Website Modal & Inline Box
      'ss.title': 'Share ارياليل Website',
      'ss.sub': 'Support spreading beneficial knowledge by inviting friends to ارياليل',
      'ss.supportHeading': 'Why Sharing Matters',
      'ss.supportNote':
        'Every website link you share opens the door for more readers to explore Islamic civilization maps, trilingual classical books, and dignified reflections—as lasting sadaqah jariyah in knowledge.',
      'ss.urlLbl': 'Official ارياليل Website Link',
      'ss.copyUrl': 'Copy Link',
      'ss.msgLbl': 'Invitation Message (Ready to Share)',
      'ss.nativeBtn': '↗ Share Directly',
      'ss.copyMsgBtn': 'Copy Message & Link',
      'ss.platformsLbl': 'Share via Social Media & Messaging',
      'ss.inlineTitle': 'Support Also by Sharing This Website',
      'ss.inlineDesc':
        'Inviting friends to explore historical maps and classical books on ارياليل is a meaningful form of shared light.',
      'ss.inlineMoreBtn': 'Full Options ↗',

      // Reader UI
      'rd.title': 'ارياليل E-Book Reader',
      'rd.granP': 'Paragraph',
      'rd.granS': 'Sentence',
      'rd.granW': 'Word-by-Word',
      'rd.tocChapters': 'Chapters',
      'rd.tocVolumes': 'Parts',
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
      'rd.searchPrev': 'Prev',
      'rd.searchNext': 'Next',
      'rd.searchClear': '✕',
      'rd.searchHint': 'Type at least 2 characters to browse all matching locations & pages inside this book.',
      'rd.searchNoMatch': 'No matching keywords found inside this book.',
      'rd.searchFound': 'matches found',
      'rd.searchPageWord': 'Page',
      'rd.zenShowBars': 'Show Toolbars',
      'rd.zenExitFs': 'Exit Fullscreen',
      'rd.exportBook': 'Save Book'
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
