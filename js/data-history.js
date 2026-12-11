/* ==========================================================================
   ARYALAYL — Data Peta Perjalanan Sejarah & Lini Masa Peradaban Islam
   Koordinat dipetakan ke kanvas SVG Atlas Dunia Islam (viewBox 0 0 1100 540)
   ========================================================================== */

window.ARYALAYL_JOURNEYS = [
  {
    id: 'sirah-hijrah',
    name: 'Rute Sirah & Hijrah',
    subtitle: 'Jejak Dakwah Rasulullah ﷺ di Tanah Hijaz (610–632 M)',
    color: '#e5c98f',
    stops: [
      {
        id: 'makkah-wahyu',
        order: 1,
        city: 'Makkah & Gua Hira',
        arabic: 'مكة المكرمة — غار حراء',
        year: '610 M (13 SH)',
        x: 472,
        y: 325,
        labelDx: 14,
        labelDy: -6,
        labelAnchor: 'start',
        event: 'Turunnya Wahyu Pertama & Fase Dakwah Makkah',
        description:
          'Di puncak Jabal Nur, Malaikat Jibril menyampaikan lima ayat pertama Surah Al-‘Alaq ("Iqra’"). Selama 13 tahun di Makkah, Rasulullah ﷺ membina fondasi tauhid, keteguhan akhlak, dan pembebasan martabat manusia meski menghadapi boikot berat.',
        figures: 'Nabi Muhammad ﷺ, Khadijah RA, Abu Bakar RA, Ali RA',
        kitabRef: 'Sirah Nabawiyah & Al-Bidayah Bagian 3',
        kitabId: 'sirah-nabawiyah',
        volId: 'sn-full',
        quote: {
          category: 'Peta Sejarah · Makkah',
          arabic: 'اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ',
          text: 'Peradaban Islam lahir bukan dari gemerincing pedang, melainkan dari satu perintah langit di keheningan Gua Hira: Bacalah!',
          source: 'QS. Al-‘Alaq: 1 · Awal Risalah di Makkah',
          hashtags: '#Aryalayl #GuaHira #SirahNabawiyah #Iqra #SejarahIslam'
        }
      },
      {
        id: 'habasyah',
        order: 2,
        city: 'Habasyah (Aksum)',
        arabic: 'الحبشة',
        year: '615 M (8 SH)',
        x: 452,
        y: 410,
        labelDx: -14,
        labelDy: 16,
        labelAnchor: 'end',
        event: 'Hijrah Pertama ke Negeri Raja Najasyi yang Adil',
        description:
          'Menghindari penyiksaan Quraisy, Rasulullah ﷺ mengarahkan para sahabat menyeberangi Laut Merah menuju Habasyah—negeri raja yang adil. Di hadapan Najasyi, Ja’far bin Abi Thalib menyampaikan pidato indah tentang hakikat Islam dan keagungan Maryam.',
        figures: 'Ja’far bin Abi Thalib, Utsman bin Affan, Raja Najasyi',
        kitabRef: 'Al-Bidayah wa an-Nihayah Bagian 3',
        kitabId: 'al-bidayah',
        volId: 'bn-3',
        quote: {
          category: 'Peta Sejarah · Habasyah',
          arabic: 'إِنَّ بِهَا مَلِكًا لَا يُظْلَمُ عِنْدَهُ أَحَدٌ',
          text: 'Di mana pun keadilan ditegakkan, di sanalah cahaya kebenaran menemukan tempat bernaung.',
          source: 'Sabda Rasulullah ﷺ tentang Negeri Habasyah',
          hashtags: '#Aryalayl #HijrahHabasyah #KeadilanIslam #SirahNabawiyah'
        }
      },
      {
        id: 'quba-madinah',
        order: 3,
        city: 'Madinah Al-Munawwarah',
        arabic: 'المدينة المنورة',
        year: '622 M (1 H)',
        x: 458,
        y: 286,
        labelDx: 14,
        labelDy: -8,
        labelAnchor: 'start',
        event: 'Hijrah Agung, Masjid Nabawi & Piagam Madinah',
        description:
          'Perjalanan penuh siasat dari Gua Tsur menuju Quba dan Yatsrib menandai awal penanggalan Hijriah. Di Madinah, Nabi ﷺ mendirikan Masjid Nabawi, mempersaudarakan Muhajirin dan Anshar, serta merumuskan Piagam Madinah sebagai konstitusi masyarakat majemuk.',
        figures: 'Nabi Muhammad ﷺ, Abu Bakar RA, Kaum Muhajirin & Anshar',
        kitabRef: 'Sirah Nabawiyah & Al-Bidayah Bagian 3–4',
        kitabId: 'al-bidayah',
        volId: 'bn-3',
        quote: {
          category: 'Peta Sejarah · Hijrah Madinah',
          arabic: 'لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا',
          text: 'Jangan bersedih, sesungguhnya Allah bersama kita — kalimat ketenangan yang mengubah rasa takut di Gua Tsur menjadi fajar peradaban di Madinah.',
          source: 'QS. At-Taubah: 40 · Kisah Hijrah Agung',
          hashtags: '#Aryalayl #Hijrah #Madinah #LaTahzan #SirahNabawiyah'
        }
      },
      {
        id: 'badar',
        order: 4,
        city: 'Lembah Badar',
        arabic: 'بدر الكبرى',
        year: '624 M (2 H)',
        x: 440,
        y: 306,
        labelDx: -14,
        labelDy: 4,
        labelAnchor: 'end',
        event: 'Perang Badar Al-Kubra — Yaumul Furqan',
        description:
          'Dengan 313 sahabat berhadapan dengan lebih dari seribu pasukan Quraisy, Lembah Badar menjadi saksi pertolongan Allah dan keunggulan strategi musyawarah. Pasca Badar, tawanan yang terpelajar dibebaskan dengan syarat mengajarkan baca-tulis kepada anak-anak Madinah.',
        figures: 'Nabi Muhammad ﷺ, Hamzah RA, Hubab bin Al-Mundzir',
        kitabRef: 'Al-Bidayah wa an-Nihayah Bagian 4',
        kitabId: 'al-bidayah',
        volId: 'bn-4',
        quote: {
          category: 'Peta Sejarah · Badar',
          arabic: 'كَمْ مِنْ فِئَةٍ قَلِيلَةٍ غَلَبَتْ فِئَةً كَثِيرَةً بِإِذْنِ اللَّهِ',
          text: 'Kemenangan sejati tidak pernah diukur semata oleh bilangan pasukan, melainkan oleh kemurnian niat, musyawarah, dan kesungguhan memuliakan ilmu.',
          source: 'QS. Al-Baqarah: 249 · Ibrah Lembah Badar',
          hashtags: '#Aryalayl #PerangBadar #YaumulFurqan #SejarahIslam'
        }
      },
      {
        id: 'al-quds-isra',
        order: 5,
        city: 'Yerusalem (Al-Quds)',
        arabic: 'القدس الشريف — المسجد الأقصى',
        year: '621 M & 637 M',
        x: 422,
        y: 234,
        labelDx: -12,
        labelDy: -12,
        labelAnchor: 'end',
        event: 'Masjidil Aqsha: Kiblat Pertama & Titik Mi’raj',
        description:
          'Kota suci para nabi yang menjadi persinggahan malam Isra’ Nabi ﷺ sebelum naik ke Sidratul Muntaha menerima perintah shalat lima waktu. Enam belas tahun kemudian, Khalifah Umar bin Khattab menerima kunci kota ini dengan jaminan damai (Al-‘Uhda Al-‘Umariyyah).',
        figures: 'Nabi Muhammad ﷺ, Khalifah Umar bin Khattab RA',
        kitabRef: 'Al-Bidayah Bagian 3 & Bagian 7',
        kitabId: 'al-bidayah',
        volId: 'bn-7',
        quote: {
          category: 'Peta Sejarah · Al-Quds',
          arabic: 'سُبْحَانَ الَّذِي أَسْرَىٰ بِعَبْدِهِ لَيْلًا مِنَ الْمَسْجِدِ الْحَرَامِ إِلَى الْمَسْجِدِ الْأَقْصَى',
          text: 'Antara Masjidil Haram dan Masjidil Aqsha terbentang tali ruhani yang mengikat seluruh risalah para nabi dalam satu tauhid.',
          source: 'QS. Al-Isra’: 1 · Peristiwa Isra’ Mi’raj',
          hashtags: '#Aryalayl #AlQuds #IsraMiraj #MasjidilAqsha #SejarahIslam'
        }
      },
      {
        id: 'fathu-makkah',
        order: 6,
        city: 'Fathu Makkah & Arafah',
        arabic: 'فتح مكة — حجة الوداع',
        year: '630–632 M (8–10 H)',
        x: 484,
        y: 344,
        labelDx: 14,
        labelDy: 16,
        labelAnchor: 'start',
        event: 'Pembebasan Damai Makkah & Khutbah Haji Wada’',
        description:
          'Rasulullah ﷺ memasuki Makkah dengan kepala tertunduk penuh syukur, membersihkan Ka’bah dari berhala, dan memberi amnesti umum ("Pergilah, kalian bebas"). Dua tahun kemudian di Arafah, beliau menegaskan kesetaraan manusia tanpa sekat ras dan warna kulit.',
        figures: 'Nabi Muhammad ﷺ, Bilal bin Rabah RA, 100.000+ Sahabat',
        kitabRef: 'Sirah Nabawiyah & Al-Bidayah Bagian 4–5',
        kitabId: 'al-bidayah',
        volId: 'bn-5',
        quote: {
          category: 'Peta Sejarah · Fathu Makkah',
          arabic: 'اذْهَبُوا فَأَنْتُمُ الطُّلَقَاءُ',
          text: 'Puncak kekuatan seorang pemimpin bukan saat ia mampu membalas dendam, melainkan saat ia memilih memaafkan di puncak kemenangannya.',
          source: 'Sabda Rasulullah ﷺ pada Hari Fathu Makkah (8 H)',
          hashtags: '#Aryalayl #FathuMakkah #HajiWada #AkhlakNabi #Sirah'
        }
      }
    ]
  },
  {
    id: 'khilafah-peradaban',
    name: 'Bentang Kekhalifahan',
    subtitle: 'Dari Madinah ke Damaskus, Baghdad, Kairo hingga Cordoba (632–1517 M)',
    color: '#d9a44e',
    stops: [
      {
        id: 'damaskus',
        order: 1,
        city: 'Damaskus',
        arabic: 'دمشق الشام',
        year: '661–750 M (41–132 H)',
        x: 438,
        y: 218,
        labelDx: 0,
        labelDy: -16,
        labelAnchor: 'middle',
        event: 'Ibu Kota Umayyah & Masjid Agung Damaskus',
        description:
          'Damaskus menjadi pusat pemerintahan Islam lintas benua dari Spanyol hingga Sungai Indus. Di kota ini pula berdiri Masjid Agung Damaskus, sistem mata uang dinar Islam dicetak pertama kali, dan berabad kemudian Imam Ibnu Katsir menulis Al-Bidayah wa an-Nihayah.',
        figures: 'Khalifah Umar bin Abdul Aziz, Imam Ibnu Katsir',
        kitabRef: 'Al-Bidayah wa an-Nihayah Bagian 8–9',
        kitabId: 'al-bidayah',
        volId: 'bn-9',
        quote: {
          category: 'Peta Sejarah · Damaskus',
          arabic: 'الْعَدْلُ أَسَاسُ الْمُلْكِ وَبَرَكَةُ الدِّيَارِ',
          text: 'Sebarkan gandum di puncak-puncak gunung agar tidak dikatakan ada seekor burung pun yang kelaparan di negeri kaum muslimin.',
          source: 'Pesan Keadilan Khalifah Umar bin Abdul Aziz · Damaskus',
          hashtags: '#Aryalayl #Damaskus #UmarBinAbdulAziz #SejarahIslam'
        }
      },
      {
        id: 'baghdad',
        order: 2,
        city: 'Baghdad (Madinatus Salam)',
        arabic: 'بغداد — بيت الحكمة',
        year: '762–1258 M (145–656 H)',
        x: 506,
        y: 222,
        labelDx: 14,
        labelDy: 14,
        labelAnchor: 'start',
        event: 'Baitul Hikmah & Puncak Zaman Keemasan Islam',
        description:
          'Dirancang melingkar sebagai Kota Perdamaian, Baghdad melahirkan Baitul Hikmah—pusat penerjemahan, astronomi, matematika (Al-Khwarizmi), kedokteran, serta majelis besar Imam Abu Hanifah, Imam Syafi’i, dan Imam Ahmad bin Hanbal.',
        figures: 'Harun Ar-Rasyid, Al-Khwarizmi, Imam Ahmad, Imam Al-Ghazali',
        kitabRef: 'Al-Bidayah wa an-Nihayah Bagian 10–11',
        kitabId: 'al-bidayah',
        volId: 'bn-10',
        quote: {
          category: 'Peta Sejarah · Baghdad',
          arabic: 'مِدَادُ الْعُلَمَاءِ يَبْقَى بَعْدَ فَنَاءِ الْعُرُوشِ',
          text: 'Tinta para ulama dan ilmuwan di Baitul Hikmah menerangi dunia jauh melampaui usia istana yang menaunginya.',
          source: 'Refleksi Zaman Keemasan Baghdad · ارياليل',
          hashtags: '#Aryalayl #Baghdad #BaitulHikmah #GoldenAgeOfIslam'
        }
      },
      {
        id: 'kairo',
        order: 3,
        city: 'Kairo & Al-Azhar',
        arabic: 'القاهرة المعزية — الأزهر الشريف',
        year: '969–1517 M (358–923 H)',
        x: 386,
        y: 254,
        labelDx: -12,
        labelDy: 22,
        labelAnchor: 'end',
        event: 'Benteng Ilmu Al-Azhar, Ayyubiyah & Kesultanan Mamluk',
        description:
          'Kairo menjadi jantung keilmuan dan pertahanan dunia Islam pasca kejatuhan Baghdad. Dari Al-Azhar hingga kompleks Sultan Qalawun dan Qaitbay, seluruh dinamika kotanya direkam hari demi hari oleh Imam Ibnu Iyas dalam Bada’i az-Zuhur.',
        figures: 'Shalahuddin Al-Ayyubi, Sultan Qutuz, Ibnu Hajar, Ibnu Iyas',
        kitabRef: "Bada'i az-Zuhur Bagian 1–5 Lengkap",
        kitabId: 'badai-az-zuhur',
        volId: 'bz-05',
        quote: {
          category: 'Peta Sejarah · Kairo',
          arabic: 'الأَزْهَرُ مَنَارَةُ الْعِلْمِ الَّتِي لَمْ تَنْطَفِئْ مُنْذُ أَلْفِ عَامٍ',
          text: 'Ketika benteng-benteng batu runtuh oleh pergantian dinasti, halaqah ilmu di serambi Al-Azhar tetap menyala lebih dari seribu tahun.',
          source: "Khazanah Kairo · Bada'i az-Zuhur",
          hashtags: '#Aryalayl #Kairo #AlAzhar #BadaiAzZuhur #SejarahMamluk'
        }
      },
      {
        id: 'qairawan',
        order: 4,
        city: 'Qairawan & Fez',
        arabic: 'القيروان وفاس — القرويين',
        year: '670–859 M',
        x: 245,
        y: 204,
        event: 'Gerbang Maghrib & Universitas Al-Qarawiyyin',
        description:
          'Dari Masjid Agung Qairawan di Tunisia hingga Universitas Al-Qarawiyyin di Fez yang didirikan oleh Fatimah Al-Fihri pada 859 M, Afrika Utara menjadi jembatan emas madzhab Maliki dan sains Islam menuju Eropa.',
        figures: 'Uqbah bin Nafi’, Fatimah Al-Fihri, Imam Sahnun, Ibnu Khaldun',
        kitabRef: 'Al-Bidayah Bagian 8–10 & Fikih Madzhab Maliki',
        kitabId: 'fikih-empat-madzhab',
        volId: 'fm-1',
        quote: {
          category: 'Peta Sejarah · Fez & Qairawan',
          arabic: 'الْوَقْفُ لِلْعِلْمِ صَدَقَةٌ جَارِيَةٌ تَبْنِي الْأُمَمَ',
          text: 'Dengan harta warisan dan niat ikhlas, Fatimah Al-Fihri mewakafkan Al-Qarawiyyin—membuktikan bahwa perempuan adalah pilar utama peradaban ilmu Islam.',
          source: 'Sejarah Universitas Al-Qarawiyyin (859 M)',
          hashtags: '#Aryalayl #AlQarawiyyin #FatimahAlFihri #MaghribIslam'
        }
      },
      {
        id: 'cordoba',
        order: 5,
        city: 'Cordoba & Granada (Andalusia)',
        arabic: 'قرطبة وغرناطة — الأندلس',
        year: '711–1492 M',
        x: 190,
        y: 162,
        event: 'Permata Dunia di Andalusia & Perpustakaan 400.000 Kitab',
        description:
          'Di tepi Sungai Guadalquivir, Cordoba bersinar dengan jalanan berlampu malam, rumah sakit publik, dan perpustakaan raksasa Al-Hakam II. Dari Andalusia lahir karya bedah Az-Zahrawi, tafsir Al-Qurthubi, hingga arsitektur Alhambra di Granada.',
        figures: 'Abdurrahman Ad-Dakhil, Az-Zahrawi, Ibnu Rusyd, Al-Qurthubi',
        kitabRef: 'Al-Bidayah Bagian 9–11',
        kitabId: 'al-bidayah',
        volId: 'bn-9',
        quote: {
          category: 'Peta Sejarah · Andalusia',
          arabic: 'الْأَنْدَلُسُ نُورٌ سَطَعَ فِي لَيْلِ أُورُوبَّا بِالْعِلْمِ وَالْجَمَالِ',
          text: 'Andalusia mengajarkan dunia bahwa iman yang kokoh tidak pernah memusuhi keindahan seni, taman air, dan kedalaman akal.',
          source: 'Refleksi Peradaban Cordoba & Granada · ارياليل',
          hashtags: '#Aryalayl #Andalusia #Cordoba #Granada #SejarahIslam'
        }
      },
      {
        id: 'konstantinopel',
        order: 6,
        city: 'Konstantinopel (Istanbul)',
        arabic: 'القسطنطينية — إسطنبول',
        year: '1453 M (857 H)',
        x: 376,
        y: 160,
        event: 'Penaklukan Muhammad Al-Fatih & Kekhalifahan Utsmaniyah',
        description:
          'Pada usia 21 tahun, Sultan Muhammad Al-Fatih mewujudkan bisyarah Nabi ﷺ dan menjadikan kota dua benua ini pusat arsitektur Mimar Sinan, kaligrafi, serta pelindung Haramain setelah 1517 M sebagaimana dicatat Ibnu Iyas.',
        figures: 'Sultan Muhammad Al-Fatih, Sultan Selim I, Mimar Sinan',
        kitabRef: "Bada'i az-Zuhur Bagian 5",
        kitabId: 'badai-az-zuhur',
        volId: 'bz-05',
        quote: {
          category: 'Peta Sejarah · Istanbul',
          arabic: 'لَتُفْتَحَنَّ الْقُسْطَنْطِينِيَّةُ فَلَنِعْمَ الْأَمِيرُ أَمِيرُهَا',
          text: 'Visi besar yang ditanam sejak muda, dipadukan dengan disiplin ilmu dan tahajud malam, mampu menembus benteng tersulit dalam sejarah.',
          source: 'Bisyarah Nabawi & Teladan Muhammad Al-Fatih',
          hashtags: '#Aryalayl #AlFatih #Istanbul #Utsmaniyah #SejarahIslam'
        }
      }
    ]
  },
  {
    id: 'rihlah-ilmu',
    name: 'Rihlah Ilmu & Hadits',
    subtitle: 'Jalur Pengembaraan Para Imam Hadits, Fikih & Sains (Abad 2–6 H)',
    color: '#6ec4a7',
    stops: [
      {
        id: 'madinah-malik',
        order: 1,
        city: 'Madinah (Darul Hijrah)',
        arabic: 'المدينة — دار الهجرة',
        year: '93–179 H',
        x: 458,
        y: 292,
        event: 'Imam Malik bin Anas & Kitab Al-Muwaththa’',
        description:
          'Di dekat mimbar Rasulullah ﷺ, Imam Malik menyusun Al-Muwaththa’ selama 40 tahun dan merumuskan kaidah amal penduduk Madinah yang menjadi fondasi Madzhab Maliki.',
        figures: 'Imam Malik bin Anas, Imam Nafi’',
        kitabRef: 'Fikih Empat Madzhab Bagian 1–6',
        kitabId: 'fikih-empat-madzhab',
        volId: 'fm-1',
        quote: {
          category: 'Rihlah Ilmu · Imam Malik',
          arabic: 'لَيْسَ الْعِلْمُ بِكَثْرَةِ الرِّوَايَةِ، إِنَّمَا الْعِلْمُ نُورٌ يَقْذِفُهُ اللَّهُ فِي الْقَلْبِ',
          text: 'Ilmu bukanlah sekadar banyaknya hafalan riwayat, melainkan cahaya yang Allah tanamkan ke dalam hati yang bersih.',
          source: 'Imam Malik bin Anas rahimahullah',
          hashtags: '#Aryalayl #ImamMalik #RihlahIlmu #FikihEmpatMadzhab'
        }
      },
      {
        id: 'kufah-hanifah',
        order: 2,
        city: 'Kufah & Baghdad',
        arabic: 'الكوفة وبغداد',
        year: '80–241 H',
        x: 498,
        y: 235,
        event: 'Madrasah Ra’yi Imam Abu Hanifah & Musnad Imam Ahmad',
        description:
          'Kufah melahirkan Imam Abu Hanifah dengan majelis syura fikih yang cemerlang, sementara Baghdad menyaksikan keteguhan Imam Ahmad bin Hanbal yang merangkum lebih dari 27.000 hadits dalam Al-Musnad.',
        figures: 'Imam Abu Hanifah, Imam Abu Yusuf, Imam Ahmad bin Hanbal',
        kitabRef: 'Al-Bidayah Bagian 10 & Fikih 4 Madzhab',
        kitabId: 'al-bidayah',
        volId: 'bn-10',
        quote: {
          category: 'Rihlah Ilmu · Kufah & Baghdad',
          arabic: 'مَعَ الْمَحْبَرَةِ إِلَى الْمَقْبَرَةِ',
          text: 'Bersama tempat tinta hingga liang lahat — semboyan Imam Ahmad tentang kesetiaan menuntut ilmu sepanjang hayat.',
          source: 'Imam Ahmad bin Hanbal rahimahullah',
          hashtags: '#Aryalayl #ImamAhmad #ImamAbuHanifah #AdabMenuntutIlmu'
        }
      },
      {
        id: 'fustat-syafii',
        order: 3,
        city: 'Fustat (Kairo Lama)',
        arabic: 'الفسطاط — مصر',
        year: '199–204 H',
        x: 388,
        y: 262,
        event: 'Imam Asy-Syafi’i, Ar-Risalah & Qaul Jadid',
        description:
          'Setelah berguru kepada Imam Malik di Madinah dan murid Abu Hanifah di Irak, Imam Asy-Syafi’i menetap di Mesir, menyempurnakan ilmu Ushul Fikih (Ar-Risalah) dan mendiktekan Al-Umm.',
        figures: 'Imam Muhammad bin Idris Asy-Syafi’i, Ar-Rabi’ Al-Muradi',
        kitabRef: 'Fikih Empat Madzhab Bagian 1–6',
        kitabId: 'fikih-empat-madzhab',
        volId: 'fm-1',
        quote: {
          category: 'Rihlah Ilmu · Imam Asy-Syafi’i',
          arabic: 'مَنْ أَرَادَ الدُّنْيَا فَعَلَيْهِ بِالْعِلْمِ، وَمَنْ أَرَادَ الْآخِرَةَ فَعَلَيْهِ بِالْعِلْمِ',
          text: 'Barang siapa menginginkan kebaikan dunia hendaklah ia berilmu; barang siapa menginginkan akhirat hendaklah ia berilmu; dan barang siapa menginginkan keduanya hendaklah ia berilmu.',
          source: 'Imam Asy-Syafi’i rahimahullah',
          hashtags: '#Aryalayl #ImamSyafii #UshulFikih #IlmuIslam'
        }
      },
      {
        id: 'nishapur',
        order: 4,
        city: 'Nishapur (Khurasan)',
        arabic: 'نيسابور — خراسان',
        year: '206–505 H',
        x: 598,
        y: 204,
        event: 'Imam Muslim, Madrasah Nizhamiyah & Imam Al-Ghazali',
        description:
          'Permata Khurasan tempat Imam Muslim menyusun Shahih Muslim, Imam Al-Juwaini mengajar, dan Hujjatul Islam Imam Al-Ghazali menimba ilmu sebelum melahirkan Ihya’ Ulumuddin.',
        figures: 'Imam Muslim, Imam Al-Juwaini, Imam Al-Ghazali',
        kitabRef: 'Al-Bidayah wa an-Nihayah Bagian 11',
        kitabId: 'al-bidayah',
        volId: 'bn-11',
        quote: {
          category: 'Rihlah Ilmu · Nishapur',
          arabic: 'الْعِلْمُ بِلَا عَمَلٍ جُنُونٌ، وَالْعَمَلُ بِلَا عِلْمٍ لَا يَكُونُ',
          text: 'Ilmu yang tidak diamalkan ibarat pohon tak berbuah, dan amal tanpa ilmu berjalan dalam kegelapan.',
          source: 'Imam Al-Ghazali rahimahullah · Ayyuhal Walad',
          hashtags: '#Aryalayl #ImamAlGhazali #Nishapur #TazkiyatunNafs'
        }
      },
      {
        id: 'bukhara-samarkand',
        order: 5,
        city: 'Bukhara & Samarkand',
        arabic: 'بخارى وسمرقند — ما وراء النهر',
        year: '194–428 H',
        x: 654,
        y: 170,
        event: 'Imam Al-Bukhari, Ibnu Sina & Observatorium Samarkand',
        description:
          'Di jantung Asia Tengah lahir Imam Al-Bukhari yang melakukan perjalanan ribuan kilometer demi memverifikasi setiap sanad hadits, serta Ibnu Sina yang kitab Al-Qanun fi ath-Thibb-nya menjadi rujukan kedokteran dunia selama berabad-abad.',
        figures: 'Imam Al-Bukhari, Imam At-Tirmidzi, Ibnu Sina, Al-Biruni',
        kitabRef: 'Al-Bidayah wa an-Nihayah Bagian 11',
        kitabId: 'al-bidayah',
        volId: 'bn-11',
        quote: {
          category: 'Rihlah Ilmu · Bukhara',
          arabic: 'مَا وَضَعْتُ فِي كِتَابِ الصَّحِيحِ حَدِيثًا إِلَّا اغْتَسَلْتُ قَبْلَ ذَلِكَ وَصَلَّيْتُ رَكْعَتَيْنِ',
          text: 'Ketelitian ilmiah dan kesucian hati berjalan beriringan: setiap hadits dalam Shahih Bukhari ditimbang dengan disiplin sanad dan doa dua rakaat.',
          source: 'Imam Muhammad bin Ismail Al-Bukhari rahimahullah',
          hashtags: '#Aryalayl #ImamBukhari #Bukhara #Samarkand #IlmuHadits'
        }
      }
    ]
  },
  {
    id: 'dakwah-nusantara',
    name: 'Jalur Dakwah Nusantara',
    subtitle: 'Pelayaran Damai Islam dari Hadramaut & Gujarat hingga Samudra Pasai & Demak',
    color: '#e08e5a',
    stops: [
      {
        id: 'hadramaut',
        order: 1,
        city: 'Hadramaut & Yaman',
        arabic: 'حضرموت واليمن',
        year: 'Abad 7–15 M',
        x: 520,
        y: 365,
        event: 'Pelabuhan Dakwah, Ilmu & Pelayaran Samudra Hindia',
        description:
          'Para ulama, pedagang, dan ahli tasawwuf dari Hadramaut dan pesisir selatan Jazirah Arab berlayar mengikuti angin muson membawa adab, fikih Syafi’i, dan tradisi keilmuan menuju pesisir India dan Nusantara.',
        figures: 'Para Dai & Pedagang Hadrami, Ulama Yaman',
        kitabRef: 'Fikih Empat Madzhab (Madzhab Syafi’i)',
        kitabId: 'fikih-empat-madzhab',
        volId: 'fm-1',
        quote: {
          category: 'Jalur Nusantara · Hadramaut',
          arabic: 'ادْعُ إِلَىٰ سَبِيلِ رَبِّكَ بِالْحِكْمَةِ وَالْمَوْعِظَةِ الْحَسَنَةِ',
          text: 'Dakwah yang menempuh samudra luas selalu dimenangkan oleh keteladanan akhlak, kejujuran niaga, dan hikmah yang menyejukkan.',
          source: 'QS. An-Nahl: 125 · Semangat Dakwah Bahari',
          hashtags: '#Aryalayl #DakwahNusantara #Hadramaut #IslamDamai'
        }
      },
      {
        id: 'gujarat',
        order: 2,
        city: 'Gujarat & Malabar (India)',
        arabic: 'كجرات ومليبار',
        year: 'Abad 12–14 M',
        x: 682,
        y: 314,
        event: 'Simpul Niaga & Pertemuan Budaya Samudra Hindia',
        description:
          'Pelabuhan Cambay di Gujarat dan Calicut di Malabar menjadi persinggahan penting para saudagar Muslim Arab, Persia, dan India sebelum melayari Selat Malaka menuju kepulauan rempah.',
        figures: 'Saudagar & Ulama Pesisir Gujarat–Malabar',
        kitabRef: 'Kronik Samudra Hindia & Bada’i az-Zuhur Bagian 4',
        kitabId: 'badai-az-zuhur',
        volId: 'bz-04',
        quote: {
          category: 'Jalur Nusantara · Samudra Hindia',
          arabic: 'التَّاجِرُ الصَّدُوقُ الْأَمِينُ مَعَ النَّبِيِّينَ وَالصِّدِّيقِينَ وَالشُّهَدَاءِ',
          text: 'Kejujuran dalam perniagaan adalah khutbah paling fasih yang membuka pintu hati berbagai bangsa.',
          source: 'HR. At-Tirmidzi · Etika Perniagaan Muslim',
          hashtags: '#Aryalayl #EtikaNiaga #JalurRempah #SejarahIslam'
        }
      },
      {
        id: 'samudra-pasai',
        order: 3,
        city: 'Samudra Pasai (Aceh)',
        arabic: 'سلطنة سمودرا باساي',
        year: '1267 M (665 H)',
        x: 842,
        y: 422,
        event: 'Kesultanan Islam Pertama di Nusantara & Catatan Ibnu Batuthah',
        description:
          'Didirikan oleh Sultan Malik Ash-Shalih, Samudra Pasai berkembang menjadi pusat studi fikih Syafi’i yang dikagumi pengembara dunia Ibnu Batuthah pada 1345 M karena kecintaan sultannya pada majelis ulama.',
        figures: 'Sultan Malik Ash-Shalih, Ibnu Batuthah',
        kitabRef: 'Fikih Madzhab Syafi’i · Fikih 4 Madzhab',
        kitabId: 'fikih-empat-madzhab',
        volId: 'fm-2',
        quote: {
          category: 'Jalur Nusantara · Samudra Pasai',
          arabic: 'بِلَادُ جَاوَةَ عَامِرَةٌ بِمَحَبَّةِ الْعُلَمَاءِ وَالْفُقَهَاءِ',
          text: 'Di Serambi Makkah, Islam berakar dengan damai melalui majelis fikih, pendidikan pesantren, dan kemuliaan budi pekerti.',
          source: 'Kesaksian Rihlah Ibnu Batuthah di Samudra Pasai (1345 M)',
          hashtags: '#Aryalayl #SamudraPasai #SejarahIslamNusantara #IbnuBatuthah'
        }
      },
      {
        id: 'malaka',
        order: 4,
        city: 'Kesultanan Malaka',
        arabic: 'سلطنة ملقا',
        year: '1400–1511 M',
        x: 882,
        y: 438,
        event: 'Pusat Bahasa Melayu-Jawi & Penyebaran Islam Asia Tenggara',
        description:
          'Kesultanan Malaka menyatukan jalur perdagangan internasional sekaligus melahirkan tradisi literasi aksara Jawi, menerjemahkan kitab-kitab fikih, tafsir, dan tasawwuf ke bahasa Melayu.',
        figures: 'Sultan Mansur Syah, Ulama Istana Malaka',
        kitabRef: 'Tradisi Kitab Kuning Nusantara',
        kitabId: 'fikih-empat-madzhab',
        volId: 'fm-3',
        quote: {
          category: 'Jalur Nusantara · Malaka',
          arabic: 'الْعِلْمُ يَصِلُ الْقُلُوبَ وَإِنْ تَبَاعَدَتِ الْبِحَارُ',
          text: 'Aksara Jawi dan kitab-kitab ulama menyatukan kepulauan yang terpisah lautan dalam satu bahasa iman dan peradaban.',
          source: 'Khazanah Literasi Islam Asia Tenggara · ارياليل',
          hashtags: '#Aryalayl #KesultananMalaka #AksaraJawi #SejarahNusantara'
        }
      },
      {
        id: 'demak-walisongo',
        order: 5,
        city: 'Demak & Tanah Jawa (Walisongo)',
        arabic: 'دماك — الأولياء التسعة',
        year: '1478 M',
        x: 944,
        y: 484,
        event: 'Masjid Agung Demak & Dakwah Kultural Walisongo',
        description:
          'Walisongo menanamkan tauhid dengan kebijaksanaan budaya, arsitektur masjid beratap tumpang, pendidikan pesantren, dan kesantunan sosial tanpa menanggalkan jati diri kearifan lokal Nusantara.',
        figures: 'Raden Patah, Sunan Ampel, Sunan Kalijaga, Sunan Kudus',
        kitabRef: 'Sirah Nabawiyah & Fikih Dakwah',
        kitabId: 'sirah-nabawiyah',
        volId: 'sn-full',
        quote: {
          category: 'Jalur Nusantara · Walisongo',
          arabic: 'خَيْرُ النَّاسِ أَنْفَعُهُمْ لِلنَّاسِ',
          text: 'Sebagaimana teladan Walisongo, dakwah yang paling dalam adalah yang menyapa budaya dengan kasih sayang dan meneranginya dengan tauhid.',
          source: 'HR. Ahmad · Prinsip Dakwah Kultural Nusantara',
          hashtags: '#Aryalayl #Walisongo #Demak #IslamNusantara #DakwahBilHikmah'
        }
      }
    ]
  }
];

window.ARYALAYL_TIMELINE = [
  {
    id: 'era-badai-penciptaan',
    eraGroup: 'pra571',
    years: 'Awal Penciptaan – Banjir Besar (Pra-571 M)',
    title: 'Awal Penciptaan, Nabi Adam AS & Banjir Besar Nuh',
    arabic: 'بدء المخلوقات وقصص آدم وإدريس ونوح',
    summary:
      'Pembukaan kronik Bada’i az-Zuhur karya Imam Ibnu Iyas sebelum era 571 M: penciptaan Arsy, langit, bumi, lautan, serta keajaiban Sungai Nil; turunnya Nabi Adam AS, risalah Nabi Syits dan Idris AS, hingga penyelamatan umat beriman pada Banjir Besar Nabi Nuh AS.',
    highlights: [
      'Penciptaan langit, bumi, lautan & keunikan Sungai Nil',
      'Nabi Adam AS, Syits AS & pelopor tulisan-ilmu falak Nabi Idris AS',
      'Bahtera Nabi Nuh AS & awal persebaran anak keturunan manusia'
    ],
    kitabRef: "Bada'i az-Zuhur Muqaddimah",
    kitabId: 'badai-az-zuhur',
    volId: 'bz-00',
    quote: {
      category: 'Lini Masa · Bada’i az-Zuhur (Pra-571 M)',
      arabic: 'وَلَقَدْ كَرَّمْنَا بَنِي آدَمَ وَحَمَلْنَاهُمْ فِي الْبَرِّ وَالْبَحْرِ',
      text: 'Sejarah manusia dalam Bada’i az-Zuhur bermula dari kemuliaan ilmu dan amanah khalifah sejak zaman Nabi Adam dan Idris alaihimassalam.',
      source: 'QS. Al-Isra’: 70 · Mukadimah Bada’i az-Zuhur — Ibnu Iyas',
      hashtags: '#Aryalayl #BadaiAzZuhur #SejarahPra571 #KisahParaNabi'
    }
  },
  {
    id: 'era-badai-mesir-kuno',
    eraGroup: 'pra571',
    years: 'Sekitar 3000 – 1200 SM (Pra-571 M)',
    title: 'Mesir Kuno, Piramida Giza & Jejak Nabi Ibrahim–Musa',
    arabic: 'ملوك مصر القدماء والأهرام وقصص إبراهيم ويوسف وموسى',
    summary:
      'Ibnu Iyas merekam riwayat raja-raja awal Mesir (Naqrawus, Surid bin Sahluk pembangun Piramida sebelum banjir besar, dan Misraim pasca-banjir), persinggahan Nabi Ibrahim AS bersama Hajar, kebijakan lumbung pangan Nabi Yusuf AS di Fayyum, hingga risalah Nabi Musa & Harun AS.',
    highlights: [
      'Raja Naqrawus, Surid, Piramida Giza & kota kuno Manf',
      'Nabi Ibrahim–Hajar & tata kelola gandum Nabi Yusuf AS pada masa Raja Ar-Rayyan',
      'Risalah Nabi Musa & Harun AS menghadapi kekuasaan Fir’aun'
    ],
    kitabRef: "Bada'i az-Zuhur Bagian 1 (Awal)",
    kitabId: 'badai-az-zuhur',
    volId: 'bz-01a',
    quote: {
      category: 'Lini Masa · Mesir Kuno dalam Bada’i az-Zuhur',
      arabic: 'ادْخُلُوا مِصْرَ إِن شَاءَ اللَّهُ آمِنِينَ',
      text: 'Dari lumbung gandum Nabi Yusuf hingga keteguhan Nabi Musa, bumi Mesir merekam pelajaran abadi bahwa keadilan adalah tiang tegaknya peradaban.',
      source: 'QS. Yusuf: 99 · Bada’i az-Zuhur Bagian 1 — Ibnu Iyas',
      hashtags: '#Aryalayl #BadaiAzZuhur #MesirKuno #NabiYusuf #NabiMusa'
    }
  },
  {
    id: 'era-badai-pra-fil',
    eraGroup: 'pra571',
    years: 'Abad 10 SM – 570 M (Pra-571 M)',
    title: 'Nabi Sulaiman, Iskandariyah, Nabi Isa AS & Pra-Tahun Gajah',
    arabic: 'من داود وسليمان وذي القرنين إلى عيسى وما قبل عام الفيل',
    summary:
      'Jejak sejarah dunia pra-Islam hingga menjelang 571 M dalam Bada’i az-Zuhur: kerajaan Nabi Dawud dan Sulaiman AS, hikmah Luqman, Dzulqarnain dan berdirinya Kota Iskandariyah beserta Mercusuar Pharos, kisah Ashhabul Kahfi dan Ashhabul Ukhdud, kelahiran Nabi Isa AS, serta peristiwa menjelang Tahun Gajah.',
    highlights: [
      'Kerajaan adil Nabi Dawud–Sulaiman AS & hikmah Luqman al-Hakim',
      'Iskandar Dzulqarnain, Kota Iskandariyah, Mercusuar Pharos & Ashhabul Kahfi',
      'Kelahiran Nabi Isa AS, Ashhabul Ukhdud & menjelang Tahun Gajah (570 M)'
    ],
    kitabRef: "Bada'i az-Zuhur Bagian 1 (Awal)",
    kitabId: 'badai-az-zuhur',
    volId: 'bz-01a',
    quote: {
      category: 'Lini Masa · Masa Fatrah (Pra-571 M)',
      arabic: 'فَإِذَا جَاءَ وَعْدُ رَبِّي جَعَلَهُ دَكَّاءَ وَكَانَ وَعْدُ رَبِّي حَقًّا',
      text: 'Menjelang fajar kenabian 571 Masehi, kisah Dzulqarnain, Ashhabul Kahfi, dan Nabi Isa dalam Bada’i az-Zuhur menegaskan bahwa setiap kekuasaan duniawi tunduk pada janji Allah.',
      source: 'QS. Al-Kahfi: 98 · Bada’i az-Zuhur Bagian 1 — Ibnu Iyas',
      hashtags: '#Aryalayl #BadaiAzZuhur #Pra571M #Dzulqarnain #AshhabulKahfi'
    }
  },
  {
    id: 'era-kenabian',
    eraGroup: 'awal',
    years: '571 – 632 M · 53 SH – 11 H',
    title: 'Era Kenabian & Sirah Nabawiyah',
    arabic: 'عصر النبوة والسيرة الشريفة',
    summary:
      'Lahirnya risalah terakhir di Makkah, turunnya Al-Qur’an secara bertahap selama 23 tahun, Hijrah ke Madinah, penyusunan Piagam Madinah, hingga penyempurnaan agama pada Haji Wada’.',
    highlights: [
      'Wahyu pertama di Gua Hira (610 M) & pembinaan tauhid',
      'Hijrah ke Madinah (1 H) & pendirian Masjid Nabawi',
      'Fathu Makkah tanpa pertumpahan darah (8 H)'
    ],
    kitabRef: 'Sirah Nabawiyah & Al-Bidayah Bagian 3–5',
    kitabId: 'sirah-nabawiyah',
    volId: 'sn-full',
    quote: {
      category: 'Lini Masa · Era Kenabian',
      arabic: 'إِنَّمَا بُعِثْتُ لِأُتَمِّمَ صَالِحَ الْأَخْلَاقِ',
      text: 'Sesungguhnya aku diutus semata-mata untuk menyempurnakan kemuliaan akhlak.',
      source: 'HR. Ahmad & Al-Bukhari dalam Al-Adab Al-Mufrad',
      hashtags: '#Aryalayl #SirahNabawiyah #AkhlakMulia #Rasulullah'
    }
  },
  {
    id: 'era-khulafa',
    eraGroup: 'awal',
    years: '632 – 661 M · 11 – 40 H',
    title: 'Khulafaur Rasyidin',
    arabic: 'عصر الخلفاء الراشدين',
    summary:
      'Masa kepemimpinan empat sahabat agung (Abu Bakar, Umar, Utsman, Ali RA) yang menjaga keutuhan Al-Qur’an dalam mushaf resmi, menata sistem pemerintahan adil, dan membentangkan Islam dari Persia hingga Mesir.',
    highlights: [
      'Kodifikasi Al-Qur’an (Abu Bakar) & penyatuan Mushaf Utsmani',
      'Penetapan kalender Hijriah & Baitul Mal (Umar bin Khattab)',
      'Pembebasan Damaskus, Al-Quds, Mesir, dan Persia'
    ],
    kitabRef: 'Al-Bidayah wa an-Nihayah Bagian 6–7',
    kitabId: 'al-bidayah',
    volId: 'bn-7',
    quote: {
      category: 'Lini Masa · Khulafaur Rasyidin',
      arabic: 'حَاسِبُوا أَنْفُسَكُمْ قَبْلَ أَنْ تُحَاسَبُوا',
      text: 'Hisablah diri kalian sebelum kalian dihisab, dan timbanglah amal kalian sebelum ditimbang.',
      source: 'Khalifah Umar bin Khattab RA',
      hashtags: '#Aryalayl #KhulafaurRasyidin #UmarBinKhattab #Muhasabah'
    }
  },
  {
    id: 'era-umayyah',
    eraGroup: 'klasik',
    years: '661 – 750 M · 41 – 132 H',
    title: 'Dinasti Umayyah & Andalusia',
    arabic: 'الدولة الأموية والأندلس',
    summary:
      'Ekspansi geografis terbesar abad pertengahan dari Iberia hingga Asia Tengah, lahirnya arsitektur Kubah Ash-Shakhrah dan Masjid Damaskus, serta pemerintahan reformis Khalifah Umar bin Abdul Aziz.',
    highlights: [
      'Pembebasan Andalusia (711 M) & perluasan hingga Transoxiana',
      'Arabisasi administrasi & pencetakan dinar Islam perdana',
      'Keadilan sosial & kodifikasi hadits resmi Umar bin Abdul Aziz'
    ],
    kitabRef: 'Al-Bidayah wa an-Nihayah Bagian 8–9',
    kitabId: 'al-bidayah',
    volId: 'bn-9',
    quote: {
      category: 'Lini Masa · Dinasti Umayyah',
      arabic: 'إِنَّ اللَّهَ بَعَثَ مُحَمَّدًا هَادِيًا وَلَمْ يَبْعَثْهُ جَابِيًا',
      text: 'Sesungguhnya Allah mengutus Muhammad ﷺ sebagai pembawa petunjuk, bukan sebagai pemungut upeti.',
      source: 'Khalifah Umar bin Abdul Aziz RA',
      hashtags: '#Aryalayl #UmarBinAbdulAziz #SejarahUmayyah #Keadilan'
    }
  },
  {
    id: 'era-abbasiyah',
    eraGroup: 'klasik',
    years: '750 – 1258 M · 132 – 656 H',
    title: 'Zaman Keemasan Abbasiyah',
    arabic: 'العصر الذهبي العباسي',
    summary:
      'Puncak keilmuan Islam di Baghdad, Samarkand, dan Kairo: berdirinya Baitul Hikmah, lahirnya 4 imam madzhab fikih, penyusunan Kutubus Sittah, serta terobosan aljabar, optik, dan kedokteran modern.',
    highlights: [
      'Baitul Hikmah & penemuan aljabar oleh Al-Khwarizmi',
      'Kodifikasi 4 Madzhab Fikih & Shahih Bukhari–Muslim',
      'Kedokteran Ibnu Sina, Optik Ibnu Al-Haitsam & Al-Qarawiyyin'
    ],
    kitabRef: 'Al-Bidayah Bagian 10–11 & Fikih 4 Madzhab',
    kitabId: 'al-bidayah',
    volId: 'bn-10',
    quote: {
      category: 'Lini Masa · Zaman Keemasan',
      arabic: 'الْبَاحِثُ عَنِ الْحَقِّ لَيْسَ هُوَ النَّاظِرُ فِي كُتُبِ الْمُتَقَدِّمِينَ فَحَسْبُ، بَلِ الْمُتَّهِمُ لِظَنِّهِ',
      text: 'Pencari kebenaran sejati tidak menelan mentah-mentah tulisan terdahulu, melainkan mengujinya dengan bukti dan ketelitian eksperimen.',
      source: 'Ibnu Al-Haitsam (Bapak Optik Modern · Abad ke-5 H)',
      hashtags: '#Aryalayl #IbnuAlHaitsam #SainsIslam #GoldenAge'
    }
  },
  {
    id: 'era-mamluk',
    eraGroup: 'pertengahan',
    years: '1171 – 1517 M · 567 – 923 H',
    title: 'Ayyubiyah & Kesultanan Mamluk',
    arabic: 'الأيوبيون وسلطنة المماليك',
    summary:
      'Era penyelamatan peradaban Islam dari Perang Salib dan invasi Mongol. Shalahuddin membebaskan Al-Quds, Sultan Qutuz menang di Ain Jalut, dan Kairo menjelma pusat madrasah, rumah sakit, dan kitab-kitab ensiklopedis.',
    highlights: [
      'Pembebasan Yerusalem (1187 M) & Pertempuran Ain Jalut (1260 M)',
      'Karya besar Ibnu Katsir, Ibnu Hajar, As-Suyuthi & Ibnu Khaldun',
      'Kronik saksi mata lengkap dalam Bada’i az-Zuhur oleh Ibnu Iyas'
    ],
    kitabRef: "Bada'i az-Zuhur Bagian 1–5 Lengkap",
    kitabId: 'badai-az-zuhur',
    volId: 'bz-01b',
    quote: {
      category: 'Lini Masa · Ayyubiyah & Mamluk',
      arabic: 'النَّصْرُ يُصْنَعُ فِي الْمَدَارِسِ قَبْلَ أَنْ يُكْتَبَ فِي الْمَيَادِينِ',
      text: 'Kemenangan sejarah selalu ditempa terlebih dahulu di majelis ilmu dan kesucian jiwa sebelum tertulis di medan perjuangan.',
      source: 'Refleksi Era Shalahuddin & Kesultanan Mamluk',
      hashtags: '#Aryalayl #Shalahuddin #AinJalut #BadaiAzZuhur'
    }
  },
  {
    id: 'era-utsmani-nusantara',
    eraGroup: 'pertengahan',
    years: '1267 – 1924 M · Abad 7–14 H',
    title: 'Utsmaniyah & Kesultanan Nusantara',
    arabic: 'الخلافة العثمانية وسلطنات الأرخبيل',
    summary:
      'Dari penaklukan Konstantinopel dan integrasi Haramain di bawah Utsmaniyah hingga tumbuhnya Samudra Pasai, Aceh Darussalam, Malaka, dan Demak yang menebar Islam damai di seluruh kepulauan Nusantara.',
    highlights: [
      'Penaklukan Konstantinopel (1453 M) & Transisi Mesir (1517 M)',
      'Kesultanan Samudra Pasai, Aceh, Demak, Ternate & Gowa',
      'Jaringan ulama Haramain–Nusantara (Al-Raniri, As-Singkili, Al-Banjari)'
    ],
    kitabRef: "Bada'i az-Zuhur Bagian 5 & Fikih 4 Madzhab",
    kitabId: 'badai-az-zuhur',
    volId: 'bz-05',
    quote: {
      category: 'Lini Masa · Utsmaniyah & Nusantara',
      arabic: 'الْإِسْلَامُ يَجْمَعُ الشُّعُوبَ عَلَى الْإِيمَانِ وَيَحْفَظُ جَمَالَ كُلِّ لِسَانٍ وَثَقَافَةٍ',
      text: 'Dari tepian Bosporus hingga kepulauan Nusantara, tauhid menyatukan hati umat sambil memuliakan keindahan setiap budaya.',
      source: 'Khazanah Sejarah Utsmaniyah & Nusantara · ارياليل',
      hashtags: '#Aryalayl #Utsmaniyah #IslamNusantara #SejarahPeradaban'
    }
  }
];
