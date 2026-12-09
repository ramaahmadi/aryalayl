/* ==========================================================================
   ARYALAYL — Edisi Panjang Lengkap:
   1. Bada'i az-Zuhur fi Waqa'i ad-Duhur (7 Berkas) — Imam Ibnu Iyas
   2. Fikih Empat Madzhab (6 Jilid) — Syaikh Abdurrahman Al-Juzairi
   3. Sirah Nabawiyah Lengkap — Rujukan Sirah Ibnu Hisyam & Ar-Rahiq al-Makhtum
   ========================================================================== */

(function () {
  const store = (window.ARYALAYL_CHAPTERS = window.ARYALAYL_CHAPTERS || {});
  const P = window.ARYALAYL_PLATES || {};

  function appendChapters(volId, extraChapters) {
    if (!store[volId]) return;
    if (!Array.isArray(store[volId].chapters)) store[volId].chapters = [];
    store[volId].chapters.push(...extraChapters);
  }

  /* ==================== BADA'I AZ-ZUHUR EXPANSION ==================== */
  appendChapters('bz-00', [
    {
      title: {
        id: 'Bab 2: Metodologi Kronik Harian (Hauliyat) & Sumber Naskah Kairo–Istanbul',
        ar: 'الفصل الثاني: منهج الحوليات اليومية ومخطوطات القاهرة وإسطنبول',
        en: 'Chapter 2: Daily Chronicle Method & Cairo–Istanbul Manuscripts'
      },
      plate: P.manuscriptArchive,
      id: [
        'Dalam pengantar edisi tahqiq Dr. Muhammad Musthafa yang menjadi standar akademik dunia, dijelaskan bahwa kekuatan Bada’i az-Zuhur terletak pada pergeseran gayanya yang menakjubkan. Pada masa-masa lampau, Ibnu Iyas merangkum karya sejarawan besar sebelumnya seperti Al-Maqrizi (As-Suluk), Ibnu Taghribirdi (An-Nujum az-Zahirah), dan gurunya As-Suyuthi (Husn al-Muhadharah). Namun sejak dekade 870-an hingga 928 H, setiap kalimatnya lahir dari catatan langsung yang ia tulis setiap bulan dan pekan di Kairo.',
        'Manuskrip-manuskrip asli yang sebagian ditulis dengan tulisan tangan Ibnu Iyas sendiri tersimpan di Perpustakaan Darul Kutub Kairo, Perpustakaan Fatih di Istanbul, serta Leiden. Gaya bahasanya yang memadukan bahasa Arab klasik dengan ungkapan keseharian masyarakat Kairo abad ke-15 menjadikan kitab ini dokumen sosial-ekonomi yang tidak ternilai bagi sejarawan modern.'
      ],
      ar: [
        'يبين المحقق الدكتور محمد مصطفى في مقدمته العلمية أن كتاب بدائع الزهور يجمع بين خلاصة مؤرخي مصر الكبار كالمقريزي وابن تغري بردي والسيوطي في الأجزاء الأولى، وبين اليوميات الأصلية المباشرة التي سجلها ابن إياس بنفسه شهراً بشهر ويوماً بيوم حتى سنة 928 هـ.',
        'وتُحفظ نسخ المخطوط النادرة—وبعضها بخط المؤلف—في دار الكتب المصرية ومكتبة الفاتح بإسطنبول، وتمتاز بلغة حية تلتقط تفاصيل الحياة الاقتصادية والاجتماعية في القاهرة المملوكية.'
      ],
      en: [
        'In Dr. Muhammad Mustafa’s landmark critical edition, he notes that Bada’i al-Zuhur synthesizes masterworks by al-Maqrizi, Ibn Taghribirdi, and al-Suyuti for earlier centuries before transforming from the 870s AH onward into Ibn Iyas’s own vibrant weekly and daily diary of Cairo.',
        'Preserved in manuscripts—some autograph—across Dar al-Kutub in Cairo and Istanbul’s Fatih Library, his blending of classical prose with authentic Cairene idioms makes the work an irreplaceable socio-economic record.'
      ]
    }
  ]);

  appendChapters('bz-01a', [
    {
      title: {
        id: 'Bab 2: Kejayaan Al-Azhar, Dinasti Ayyubiyah & Pembebasan Baitul Maqdis (583 H)',
        ar: 'الفصل الثاني: الأزهر الشريف ونهضة صلاح الدين الأيوبي وتحرير القدس',
        en: 'Chapter 2: Rise of Al-Azhar, Ayyubid Renewal & Liberation of Jerusalem'
      },
      plate: P.courtyard,
      id: [
        'Ibnu Iyas mengabadikan kelahiran Kota Kairo (Al-Qahirah Al-Mu’izziyah) pada tahun 358 H dan Masjid Al-Azhar setahun kemudian, yang pada abad-abad berikutnya bertransformasi menjadi jantung pendidikan Sunni dunia. Ketika gelombang Perang Salib mengancam Syam dan Mesir, tampil panglima besar Shalahuddin Yusuf bin Ayyub yang memadukan kecerdasan militer dengan kebijakan pendidikan: ia membangun madrasah-madrasah empat madzhab, menghapus pajak tidak adil, dan membina persatuan ulama.',
        'Puncak heroisme era ini terjadi pada 27 Rajab 583 H (1187 M) pasca Pertempuran Hattin: Shalahuddin membebaskan Yerusalem dengan sikap ksatria yang menggetarkan bahkan para penulis sejarah Eropa—tidak ada pembantaian massal sebagaimana terjadi 88 tahun sebelumnya, melainkan jaminan keamanan jiwa, pembebasan tawanan miskin dengan biaya pribadinya, dan perlindungan penuh bagi tempat ibadah.'
      ],
      ar: [
        'يؤرخ ابن إياس لتأسيس القاهرة والجامع الأزهر ثم النهضة السنية الكبرى بقيادة السلطان صلاح الدين الأيوبي الذي أنشأ المدارس الفقهية وأبطل المكوس الجائرة، حتى توج مسيرته بتحرير بيت المقدس سنة 583 هـ بعفوٍ نبيل وشهامةٍ شهد بها القريب والبعيد.'
      ],
      en: [
        'Ibn Iyas chronicles the founding of Cairo and Al-Azhar followed by Sultan Salah al-Din al-Ayyubi’s sweeping renewal—founding madrasas, abolishing unjust levies, and culminating in the 583 AH (1187 CE) liberation of Jerusalem marked by celebrated chivalry and mercy.'
      ]
    }
  ]);

  appendChapters('bz-01b', [
    {
      title: {
        id: 'Bab 2: Kompleks Rumah Sakit Al-Manshuri Qalawun & Semarak Kairo Abad ke-8 H',
        ar: 'الفصل الثاني: البيمارستان المنصوري لقلاوون وازدهار القاهرة المملوكية',
        en: 'Chapter 2: Sultan Qalawun’s Mansuri Hospital & 8th-Century Cairo'
      },
      id: [
        'Salah satu permata sejarah peradaban yang dicatat Ibnu Iyas dalam jilid kesatu bagian kedua adalah pendirian Bimaristan Al-Manshuri oleh Sultan Al-Manshur Qalawun pada 683 H di jantung Jalan Al-Mu’izz, Kairo. Rumah sakit wakaf raksasa itu memiliki bangsal terpisah untuk penyakit dalam, bedah, mata, dan pemulihan jiwa, dilengkapi kebun obat, perpustakaan medis, dan pelayanan gratis bagi setiap penduduk tanpa memandang status sosial—bahkan pasien yang sembuh diberi santunan uang saku saat pulang agar dapat beristirahat sebelum kembali bekerja.',
        'Pada masa putranya, Sultan An-Nashir Muhammad bin Qalawun, Kairo tumbuh menjadi kota paling kosmopolitan di dunia dengan ratusan masjid, madrasah, kanal pengairan, dan jalur dagang rempah dari Samudra Hindia hingga Mediterania.'
      ],
      ar: [
        'يسجل ابن إياس إنشاء السلطان المنصور قلاوون للبيمارستان المنصوري سنة 683 هـ في قلب القاهرة؛ وهو مستشفى وقفي مجاني متكامل الأقسام الطبية، كان يُمنح فيه المريض عند شفائه نفقةً تعينه حتى يستعيد عافيته، مما عكس رقي الحضارة الوقفية الإسلامية.'
      ],
      en: [
        'Ibn Iyas records Sultan Qalawun’s founding of the Mansuri Hospital in 683 AH in the heart of Cairo—a fully endowed free public medical complex featuring specialized wards, a pharmacy, and discharge stipends so recovering patients could rest before returning to work.'
      ]
    }
  ]);

  appendChapters('bz-02', [
    {
      title: {
        id: 'Bab 2: Kehidupan Sosial Pasar Kairo, Pasang Surut Sungai Nil & Wafatnya Ulama Besar',
        ar: 'الفصل الثاني: أسواق القاهرة وفيضان النيل وتراجم أعلام القرن التاسع',
        en: 'Chapter 2: Cairo’s Markets, Nile Floods & 9th-Century Luminaries'
      },
      id: [
        'Kelebihan luar biasa Ibnu Iyas tampak jelas di Jilid 2: ia mencatat secara teliti upacara tahunan pengukuran tinggi air Sungai Nil (Wafa’ an-Nil) di Pulau Roda yang menentukan panen gandum dan stabilitas harga roti di pasar Kairo. Bila air Nil surut dan wabah melanda, Ibnu Iyas melukiskan doa istisqa’ berjamaah yang dipimpin para qadhi dan ulama di padang terbuka bersama rakyat jelata.',
        'Di tengah semua itu, jilid ini mengabadikan peran intelektual luar biasa para ulama agung yang hidup di Kairo abad ke-9 H: Al-Hafizh Ibnu Hajar Al-Asqalani yang menjabat Qadhi Agung dan menyelesaikan syarah Shahih Al-Bukhari (Fathul Bari) selama 25 tahun, serta sejarawan sosial besar Abdurrahman bin Khaldun.'
      ],
      ar: [
        'يمتاز الجزء الثاني بتوثيق مراسم وفاء النيل وأسعار الغلال وأحوال الأسواق القاهرية، إلى جانب تراجم عظماء القرن التاسع كالحافظ ابن حجر العسقلاني الذي أنجز فتح الباري في ربع قرن، والعلامة ابن خلدون قاضي المالكية بالقاهرة.'
      ],
      en: [
        'Volume 2 shines with vivid socio-economic reporting—recording the annual Nile flood ceremony (Wafa’ al-Nil) governing Cairo’s grain supply alongside towering 9th-century scholars including Chief Judge Ibn Hajar al-Asqalani (author of Fath al-Bari) and sociologist-historian Ibn Khaldun.'
      ]
    }
  ]);

  appendChapters('bz-03', [
    {
      title: {
        id: 'Bab 2: Kebakaran Masjid Nabawi 886 H & Gerakan Wakaf Pemugaran Sultan Qaitbay',
        ar: 'الفصل الثاني: حريق المسجد النبوي سنة 886 هـ وإعمار السلطان قايتباي للحرمين',
        en: 'Chapter 2: The 886 AH Mosque Fire & Sultan Qaitbay’s Restoration of Medina'
      },
      id: [
        'Salah satu kisah paling mengharukan di Jilid 3 adalah catatan Ibnu Iyas tentang sambaran petir yang memicu kebakaran besar di Masjid Nabawi pada Ramadhan 886 H (1481 M). Begitu kabar duka itu tiba di Kairo, Sultan Al-Asyraf Qaitbay segera menangguhkan berbagai urusan istana dan mengirimkan ratusan arsitek, tukang batu, tukang kayu, serta puluhan kapal bahan bangunan terbaik menuju Hijaz.',
        'Dalam waktu singkat, Masjid Nabawi dibangun kembali dengan kubah batu yang kokoh di atas kamar suci Rasulullah ﷺ, mimbar marmer yang indah, dan madrasah wakaf di sisi barat masjid—menjadi salah satu peninggalan arsitektur paling agung yang terus dikenang umat Islam hingga berabad kemudian.'
      ],
      ar: [
        'يروي ابن إياس بتأثر بالغ نبأ حريق المسجد النبوي في رمضان 886 هـ، وكيف بادر السلطان قايتباي فور وصول الخبر بإرسال أمهر المهندسين والبنّائين ومواد العمارة من مصر إلى المدينة المنورة لإعادة إعمار المسجد الشريف وتشييد القبة الحجرية والمنبر الرخامي.'
      ],
      en: [
        'One of Volume 3’s most moving chronicles is the 886 AH lightning fire at the Prophetic Mosque in Medina. Upon receiving word in Cairo, Sultan Qaitbay dispatched Egypt’s finest master architects, masons, and materials, rebuilding the sanctuary with a resilient stone dome and marble minbar celebrated for centuries.'
      ]
    }
  ]);

  appendChapters('bz-04', [
    {
      title: {
        id: 'Bab 2: Geopolitik Samudra Hindia, Pelabuhan Jeddah & Perang Diplomatik',
        ar: 'الفصل الثاني: جيوسياسة المحيط الهندي وحماية جدة والرسائل الدبلوماسية',
        en: 'Chapter 2: Indian Ocean Geopolitics, Defense of Jeddah & Diplomacy'
      },
      id: [
        'Jilid 4 memperlihatkan betapa terhubungnya dunia Islam awal abad ke-16 dengan Samudra Hindia dan Nusantara. Ketika armada Portugis memblokade jalur rempah dan mengancam pelayaran haji di Laut Merah, Sultan Al-Ghuri bekerja sama dengan Kesultanan Gujarat dan para ahli kapal membangun benteng kokoh di Jeddah serta mengerahkan armada laut ke Diu (India).',
        'Di saat yang sama, Ibnu Iyas merekam secara detail surat-menyurat diplomatik yang semakin tegang antara Kairo dan Istanbul, hingga tibanya kabar pergerakan pasukan Sultan Selim I yang memaksa Sultan Al-Ghuri yang telah berusia lanjut memimpin langsung ekspedisi ke Syam.'
      ],
      ar: [
        'يكشف الجزء الرابع ترابط العالم الإسلامي في مطلع القرن السادس عشر؛ حيث بنى الغوري أسوار جدة وأرسل الأسطول إلى المحيط الهندي لحماية طرق الحج والتجارة من البرتغاليين، بالتزامن مع تصاعد الرسائل المتوترة بين القاهرة وإسطنبول قبيل المسير إلى الشام.'
      ],
      en: [
        'Volume 4 illuminates the interconnected 16th-century Islamic world: Sultan al-Ghuri fortified Jeddah and sent naval fleets into the Indian Ocean alongside Gujarat to protect pilgrimage and spice routes, even as diplomatic letters between Cairo and Istanbul grew increasingly tense.'
      ]
    }
  ]);

  appendChapters('bz-05', [
    {
      title: {
        id: 'Bab 2: Wajah Baru Kairo Era Utsmaniyah & Penutup Kronik Saksi Mata Ibnu Iyas',
        ar: 'الفصل الثاني: ملامح القاهرة في مطلع العهد العثماني وخاتمة يوميات ابن إياس',
        en: 'Chapter 2: Cairo Under Early Ottoman Rule & the Close of Ibn Iyas’s Diary'
      },
      id: [
        'Setelah kemenangan Sultan Selim I dan wafatnya Thuman Bay dengan penuh kehormatan di Bab Zuwaila, Ibnu Iyas tetap tinggal di Kairo mencatat lima tahun pertama era Utsmaniyah (923–928 H). Ia menulis secara jujur baik sisi berat transisi—seperti dibawanya banyak pengrajin dan naskah ke Istanbul—maupun penataan kembali sistem hukum, pengangkatan gubernur, serta kunjungan Sultan Selim ke Masjid Al-Azhar dan Masjid Amr bin Al-Ash.',
        'Hingga napas terakhir penanya pada penghujung 928 H (1522 M), Ibnu Iyas meninggalkan warisan tak tergantikan: potret manusiawi tentang bagaimana sebuah kota besar dan umatnya bertahan, beradaptasi, dan menjaga cahaya ilmu melintasi pergantian imperium.'
      ],
      ar: [
        'يواصل ابن إياس يومياته خلال السنوات الخمس الأولى من العهد العثماني في مصر (923–928 هـ)، فيسجل بأمانة المؤرخ تحولات الإدارة والقضاء وزيارات السلطان سليم للأزهر، مختتماً عمله الموسوعي بشهادة إنسانية نادرة على صمود القاهرة وعلمائها عبر تعاقب الدول.'
      ],
      en: [
        'Remaining in Cairo through the first five years of Ottoman rule (923–928 AH), Ibn Iyas records with fearless honesty both the dislocations of transition and the reorganization of Cairo’s courts and institutions—closing his lifelong chronicle in 1522 CE with an unforgettable portrait of a resilient city.'
      ]
    }
  ]);

  /* ==================== FIKIH EMPAT MADZHAB EXPANSION ==================== */
  appendChapters('fm-1', [
    {
      title: {
        id: 'Bab 3: Perbandingan Rinci Shalat Musafir (Jama’ & Qashar) serta Shalat Jenazah',
        ar: 'الفصل الثالث: أحكام صلاة المسافر (القصر والجمع) وصلاة الجنازة مقارنةً',
        en: 'Chapter 3: Comparative Rules of Travel Prayer & Funeral Prayer'
      },
      id: [
        'Dalam bab shalat musafir, Syaikh Abdurrahman Al-Juzairi merinci jarak minimal safar yang membolehkan qashar (meringkas shalat empat rakaat menjadi dua rakaat): mayoritas ulama Maliki, Syafi’i, dan Hanbali menetapkan sekitar 81–89 km (empat burud), dan hukumnya sunnah/rukhshah yang dianjurkan, sedangkan Madzhab Hanafi menetapkan jarak perjalanan tiga hari jalan kaki dan memandang qashar sebagai kewajiban (azimah) bagi musafir.',
        'Begitu pula dalam bab shalat jenazah: keempat madzhab sepakat bahwa hukumnya fardhu kifayah dengan empat kali takbir tanpa rukuk dan sujud, membaca Al-Fatihah (wajib menurut Syafi’i dan Hanbali, sunnah menurut Hanafi dan Maliki dengan doa pujian), bershalawat kepada Nabi ﷺ setelah takbir kedua, mendoakan mayit setelah takbir ketiga, serta mengakhiri dengan salam.'
      ],
      ar: [
        'يفصل الجزيري أحكام صلاة المسافر؛ فيوضح مسافة القصر عند الجمهور (أربعة برد نحو 85 كم) وكونه رخصة مستحبة، مقابل مذهب الحنفية الذين عدّوه عزيمةً على المسافر، كما يبسط أركان صلاة الجنازة بتكبيراتها الأربع والدعاء للميت في المذاهب الأربعة.'
      ],
      en: [
        'Al-Jaziri details travel concessions across the four schools—contrasting the Maliki, Shafi’i, and Hanbali ~85 km threshold (a recommended concession) with the Hanafi view making shortening obligatory for travelers—followed by comparative rulings on the four-takbir funeral prayer.'
      ]
    }
  ]);

  appendChapters('fm-2', [
    {
      title: {
        id: 'Bab 3: Hikmah Puasa, Lailatul Qadar & Perbandingan Dam dalam Ibadah Haji',
        ar: 'الفصل الثالث: مقاصد الصيام وليلة القدر وأحكام الدماء في الحج',
        en: 'Chapter 3: Wisdom of Fasting, Laylat al-Qadr & Hajj Expiatory Rulings'
      },
      id: [
        'Selain rincian hukum lahiriah, Jilid 2 menguraikan rahasia ibadah puasa sebagai latihan takwa dan kepekaan sosial, keutamaan i’tikaf di masjid jami’ pada sepuluh malam terakhir Ramadhan untuk meraih Lailatul Qadar, serta perbandingan terperinci mengenai zakat profesi/harta dan tata cara qadha bagi ibu hamil dan menyusui menurut keempat madzhab.',
        'Pada bagian akhir Kitab Haji, dibahas tabel lengkap pelanggaran ihram dan konsekuensi fidyah atau dam (Dam Tamattu’/Qiran, Dam Tartib, dan Dam Takhyir) sehingga jamaah haji dapat menunaikan manasik dengan tenang dan sesuai tuntunan ulama.'
      ],
      ar: [
        'يتناول المجلد الثاني أسرار الصيام والاعتكاف في العشر الأواخر، وتفصيل قضاء الحامل والمرضع والفدية، ثم يختم بأحكام الفدية والدماء في الحج والعمرة (دم التمتع والقران ودم الجبران) وفق المذاهب الأربعة.'
      ],
      en: [
        'Volume 2 also examines the spiritual discipline of fasting, i’tikaf during the last ten nights of Ramadan, rulings for pregnant and nursing mothers, and a systematic breakdown of Hajj compensatory offerings (dam) across all four schools.'
      ]
    }
  ]);

  appendChapters('fm-3', [
    {
      title: {
        id: 'Bab 2: Kemitraan Syirkah, Mudharabah, Sewa-Menyewa (Ijarah) & Etika Pasar',
        ar: 'الفصل الثاني: أحكام الشركة والمضاربة والإجارة وآداب السوق الإسلامية',
        en: 'Chapter 2: Partnerships (Shirkah & Mudarabah), Leasing & Market Ethics'
      },
      id: [
        'Bagian kedua Jilid 3 mengupas instrumen ekonomi produktif Islam yang hari ini menjadi tulang punggung keuangan syariah modern: akad Mudharabah (kerja sama pemilik modal dan pengelola usaha dengan bagi hasil sesuai kesepakatan, di mana kerugian finansial tanpa kelalaian ditanggung pemilik modal dan pengelola menanggung kehilangan tenaga), berbagai bentuk Syirkah (Inan, Abdan, Wujuh), serta Ijarah (sewa aset dan jasa profesional).',
        'Keempat madzhab sepakat melarang praktik penimbunan kebutuhan pokok (ihtikar), manipulasi harga (najasy), serta menyembunyikan cacat barang—menjadikan kejujuran dan transparansi sebagai pilar utama pasar Islami.'
      ],
      ar: [
        'يعرض القسم الثاني عقود الاستثمار الحلال كالمضاربة والشركة والإجارة، مبيناً شروط توزيع الأرباح وتحمل الخسارة عند الأئمة الأربعة، مع التأكيد على تحريم الاحتكار والنجش والغش حفاظاً على عدالة السوق.'
      ],
      en: [
        'The second part explores productive Islamic finance instruments—mudarabah profit-sharing, commercial partnerships (shirkah), and leasing (ijarah)—while underscoring the unanimous prohibition of hoarding, price manipulation, and concealing defects.'
      ]
    }
  ]);

  appendChapters('fm-4', [
    {
      title: {
        id: 'Bab 2: Mediasi Keluarga (Hakamain), Nafkah, Khulu’ & Perlindungan Anak (Hadhanah)',
        ar: 'الفصل الثاني: التحكيم الأسري والنفقة والخلع وحضانة الأطفال',
        en: 'Chapter 2: Family Mediation, Maintenance, Khul’ & Child Welfare'
      },
      id: [
        'Jilid 4 menegaskan bahwa perceraian adalah pintu darurat terakhir setelah upaya ishlah dan pengutusan juru damai dari kedua belah pihak keluarga (Hakamain, QS. An-Nisa: 35). Apabila keutuhan rumah tangga tak lagi dapat dipertahankan, syariat menyediakan jalan terhormat melalui talak yang beradab maupun khulu’ (gugatan tebusan dari pihak istri) dengan tetap menjamin hak nafkah iddah dan mut’ah.',
        'Dalam bab pengasuhan anak (Hadhanah), seluruh madzhab mendahulukan kemaslahatan dan ketenangan psikologis anak: ibu memiliki hak utama mengasuh anak kecil sementara ayah tetap berkewajiban penuh menanggung nafkah hidup, tempat tinggal, dan pendidikannya.'
      ],
      ar: [
        'يؤكد المجلد الرابع أن الشريعة تقدم الإصلاح وبعث الحكمين قبل الطلاق، وعند تعذر العشرة تشرع الفراق بالمعروف أو الخلع مع صون حقوق النفقة والعدة، وتقديم مصلحة الطفل في باب الحضانة.'
      ],
      en: [
        'Volume 4 stresses family reconciliation and arbitration (hakamain) prior to separation, outlining dignified procedures for divorce and khul’ while safeguarding waiting-period support and prioritizing the child’s welfare in custody (hadhanah).'
      ]
    }
  ]);

  appendChapters('fm-5', [
    {
      title: {
        id: 'Bab 2: Sistem Peradilan Islam, Independensi Qadhi & Standar Persaksian Adil',
        ar: 'الفصل الثاني: نظام القضاء الإسلامي واستقلال القاضي وشروط الشهادة',
        en: 'Chapter 2: Islamic Judiciary, Judicial Independence & Evidentiary Standards'
      },
      id: [
        'Pada paruh kedua Jilid 5, Al-Juzairi menguraikan sistem peradilan Islam yang melarang seorang hakim memutus perkara saat marah, lapar berat, atau letih, serta mewajibkan perlakuan duduk, pandangan, dan kesempatan berbicara yang setara antara penggugat dan tergugat meskipun salah satunya pejabat tinggi.',
        'Syarat persaksian (‘adalah) menuntut integritas moral yang terbukti, larangan kesaksian palsu, serta asas beban pembuktian: "Bukti wajib dihadirkan oleh penggugat, dan sumpah bagi pihak yang mengingkari" (HR. Al-Baihaqi & At-Tirmidzi)—sebuah prinsip keadilan universal yang menjaga masyarakat dari tuduhan tanpa dasar.'
      ],
      ar: [
        'يبين الجزيري آداب القاضي ومنعه من الحكم حال الغضب، ووجوب المساواة بين الخصمين في المجلس والإنصات، وتطبيق القاعدة النبوية العظيمة: البينة على المدعي واليمين على من أنكر.'
      ],
      en: [
        'Al-Jaziri details classical judicial ethics—forbidding judges from ruling in anger or fatigue, mandating strict equality between litigants regardless of rank, and applying the Prophetic evidentiary principle: proof rests upon the claimant, and the oath upon the one who denies.'
      ]
    }
  ]);

  appendChapters('fm-6', [
    {
      title: {
        id: 'Bab 2: Panduan Praktis Pembagian Waris (Faraidh) & Keluasan Wakaf Umat',
        ar: 'الفصل الثاني: تطبيقات علم الفرائض ومقاصد الوقف التنموي',
        en: 'Chapter 2: Practical Inheritance Calculations & Endowments (Waqf)'
      },
      id: [
        'Dalam Jilid 6, pembaca dibimbing memahami urutan hak yang diselesaikan sebelum pembagian warisan: biaya pengurusan jenazah yang wajar, pelunasan seluruh utang pewaris, pelaksanaan wasiat (maksimal sepertiga harta untuk selain ahli waris), barulah pembagian waris sesuai bagian pasti Al-Qur’an (1/2, 1/4, 1/8, 2/3, 1/3, 1/6) sebagaimana termaktub dalam Surah An-Nisa ayat 11–12.',
        'Ditutup dengan bab wakaf yang selama berabad-abad membiayai masjid, universitas Al-Azhar dan Al-Qarawiyyin, rumah sakit gratis, hingga sumur-sumur musafir—membuktikan betapa fikih Islam membangun peradaban yang saling menopang.'
      ],
      ar: [
        'يشرح المجلد السادس الحقوق المتعلقة بالتركة بالترتيب: التجهيز، ثم قضاء الديون، ثم تنفيذ الوصية في حدود الثلث، ثم توزيع الفروض المقدرة في سورة النساء، ويختم بمقاصد الوقف الذي موّل المساجد والجامعات والمستشفيات عبر القرون.'
      ],
      en: [
        'Volume 6 walks readers step by step through estate settlement—funeral expenses, debts, wills (capped at one-third), and Qur’anic inheritance shares (Surah al-Nisa 4:11–12)—closing with waqf endowments that funded mosques, universities, and hospitals across Islamic history.'
      ]
    }
  ]);

  /* ==================== SIRAH NABAWIYAH LENGKAP — 12 ADDITIONAL DEEP CHRONOLOGICAL CHAPTERS ==================== */
  appendChapters('sn-full', [
    {
      title: {
        id: 'Bab 5: Perang Badar Al-Kubra — Strategi Musyawarah & Etika Tawanan',
        ar: 'الفصل الخامس: غزوة بدر الكبرى — الشورى والقيادة وأخلاق معاملة الأسرى',
        en: 'Chapter 5: The Battle of Badr — Consultation, Leadership & Treatment of Captives'
      },
      plate: P.hijrahMadinah,
      id: [
        'Pada Ramadhan tahun ke-2 Hijriah, ketika pasukan kecil 313 sahabat berhadapan dengan kekuatan penuh Quraisy di Lembah Badar, Rasulullah ﷺ tidak memutuskan posisi perkemahan secara sepihak. Ketika sahabat Hubab bin Al-Mundzir bertanya dengan santun, "Wahai Rasulullah, apakah posisi ini ketetapan wahyu ataukah siasat perang dan musyawarah?", Nabi ﷺ menjawab bahwa itu adalah siasat dan musyawarah. Beliau pun menerima usulan Hubab untuk maju menguasai sumber air terdekat.',
        'Malam sebelum pertempuran, Allah menurunkan hujan gerimis yang memadatkan pasir di bawah kaki kaum muslimin dan menghadirkan rasa kantuk yang menenangkan jiwa. Sepanjang malam Nabi ﷺ bermunajat penuh khusyuk hingga selendang beliau jatuh dari bahunya, lalu Abu Bakar memeluk beliau dari belakang seraya berkata lembut bahwa Allah pasti menunaikan janji-Nya.',
        'Usai kemenangan bersejarah itu, perlakuan terhadap tujuh puluh tawanan menjadi cermin keluhuran Islam: para sahabat memberi makan roti terbaik kepada tawanan sementara mereka sendiri makan kurma, dan siapa pun di antara tawanan yang pandai baca-tulis dibebaskan dengan mengajar sepuluh anak Madinah—sebuah terobosan literasi yang tak tertandingi di zamannya.'
      ],
      ar: [
        'في رمضان من السنة الثانية للهجرة تجلّت عبقرية الشورى النبوية يوم بدر حين استمع النبي صلى الله عليه وسلم لمشورة الحباب بن المنذر في اختيار موقع الماء. وفي ليلة المعركة أنزل الله النعاس أمنةً والمطر تثبيتاً للأقدام، وظل النبي يناجي ربه حتى سقط رداؤه عن منكبيه.',
        'وبعد النصر العظيم أكرم المسلمون الأسرى وأطعموهم أطيب الطعام، وجعل النبي صلى الله عليه وسلم فداء المتعلمين منهم تعليم عشرة من أبناء المدينة القراءة والكتابة.'
      ],
      en: [
        'In Ramadan 2 AH at Badr, prophetic consultation shone brightly when the Prophet ﷺ adopted Hubab ibn al-Mundhir’s strategic recommendation to position the army near the wells. On the eve of battle, gentle rain firmed the desert sand while restful calm fell upon the believers as the Prophet ﷺ prayed earnestly through the night.',
        'Following victory, the seventy captives were treated with remarkable dignity—fed the finest meals while their captors ate dates—and literate prisoners gained freedom by teaching ten Medinan children to read and write.'
      ]
    },
    {
      title: {
        id: 'Bab 6: Perang Uhud — Ujian Ketaatan & Keteguhan di Saat Terluka',
        ar: 'الفصل السادس: غزوة أحد — درس الطاعة والثبات ساعة الابتلاء',
        en: 'Chapter 6: Battle of Uhud — Lessons in Discipline & Resilience'
      },
      id: [
        'Setahun pasca Badar, tiga ribu pasukan Quraisy datang membalas kekalahan menuju Bukit Uhud di utara Madinah. Rasulullah ﷺ menempatkan lima puluh pemanah terbaik di Bukit Rumat di bawah komando Abdullah bin Jubair dengan instruksi tegas: jangan meninggalkan bukit dalam keadaan menang maupun terdesak. Pada gelombang awal, barisan Islam berhasil memukul mundur pasukan Quraisy.',
        'Namun saat sebagian besar pemanah turun meninggalkan posisi karena mengira pertempuran telah usai, Khalid bin Walid (yang saat itu masih di pihak Quraisy) memutar di balik bukit dan menyerang dari belakang. Dalam kekacauan berat itu, Mush’ab bin Umair dan Hamzah bin Abdul Muthalib gugur syahid, sementara wajah Rasulullah ﷺ sendiri terluka dan gigi geraham beliau patah. Namun alih-alih melaknat, beliau mengusap darahnya seraya berdoa: "Ya Allah, ampunilah kaumku karena sesungguhnya mereka tidak mengetahui."'
      ],
      ar: [
        'في السنة الثالثة خرجت قريش بثلاثة آلاف مقاتل إلى أحد، فأمر النبي صلى الله عليه وسلم خمسين رامياً بحماية ظهر الجيش على جبل الرماة مهما كانت النتيجة. فلما غادر أغلبهم مواقعهم ظناً بانتهاء القتال التفّت خيل قريش، فاستشهد حمزة ومصعب وأُصيب النبي صلى الله عليه وسلم، ومع ذلك دعا لقومه: اللهم اغفر لقومي فإنهم لا يعلمون.'
      ],
      en: [
        'A year later at Mount Uhud, the Prophet ﷺ stationed fifty archers atop the ridge with strict orders never to abandon their post. After an initial Muslim breakthrough, most archers descended prematurely, allowing a flanking cavalry charge in which Hamzah and Mus’ab fell and the Prophet ﷺ himself was wounded—yet wiping the blood from his face, he prayed: "O Allah, forgive my people, for they do not know."'
      ]
    },
    {
      title: {
        id: 'Bab 7: Perang Ahzab (Khandaq) — Inovasi Parit Salman Al-Farisi',
        ar: 'الفصل السابع: غزوة الأحزاب — ابتكار الخندق ووعد النصر وسط الحصار',
        en: 'Chapter 7: Battle of the Trench — Salman’s Innovation & Steadfast Hope'
      },
      id: [
        'Pada Syawal 5 H, sepuluh ribu pasukan gabungan Quraisy, Ghathafan, dan sekutunya mengepung Madinah. Melalui musyawarah terbuka, Salman Al-Farisi mengusulkan strategi pertahanan yang belum pernah dikenal bangsa Arab: menggali parit lebar di sisi utara kota. Selama enam hari di tengah musim dingin dan kelaparan hingga perut diganjal batu, Rasulullah ﷺ ikut mengayunkan cangkul bersama para sahabat.',
        'Ketika sebuah batu karang raksasa tak mampu dipecahkan, Nabi ﷺ mengambil beliung dan memukulnya tiga kali; setiap percikan cahaya diiringi bisyarah kelak terbukanya istana Syam, Persia, dan Yaman. Setelah hampir sebulan pengepungan menegangkan, angin badai malam memporak-porandakan tenda pasukan koalisi hingga mereka mundur tanpa menembus Madinah.'
      ],
      ar: [
        'في شوال سنة 5 هـ أشار سلمان الفارسي بحفر الخندق شمال المدينة لصد عشرة آلاف مقاتل من الأحزاب. وشارك النبي صلى الله عليه وسلم في الحفر وسط البرد والجوع، وبشر أصحابه عند تكسير الصخرة بفتح الشام وفارس واليمن، حتى أرسل الله ريحاً شتتت الأحزاب.'
      ],
      en: [
        'In Shawwal 5 AH, facing ten thousand confederates, Salman al-Farisi proposed digging a defensive trench—a tactic unfamiliar in Arabia. Digging alongside hungry companions in winter chill, the Prophet ﷺ shattered an immovable boulder in three strikes, foretelling the opening of Syria, Persia, and Yemen before a fierce night gale scattered the besiegers.'
      ]
    },
    {
      title: {
        id: 'Bab 8: Perjanjian Hudaibiyah — Visi Jangka Panjang Diplomasi Damai',
        ar: 'الفصل الثامن: صلح الحديبية — عبقرية الدبلوماسية والرؤية الاستراتيجية',
        en: 'Chapter 8: Treaty of Hudaybiyyah — Visionary Peace Diplomacy'
      },
      id: [
        'Pada Dzulqa’dah 6 H, Rasulullah ﷺ berangkat bersama 1.400 sahabat mengenakan pakaian ihram tanpa membawa senjata perang demi menunaikan umrah damai. Ketika Quraisy menghadang di Hudaibiyah, Nabi ﷺ memilih jalur negosiasi yang tenang dan menandatangani gencatan senjata sepuluh tahun meski sebagian klausulnya terasa berat secara emosional bagi sebagian sahabat.',
        'Sejarah segera membuktikan ketajaman visi kenabian beliau sebagaimana ditegaskan Surah Al-Fath: dalam dua tahun suasana damai pasca Hudaibiyah, interaksi terbuka tanpa rasa takut membuat jumlah pemeluk Islam melampaui seluruh jumlah Muslim selama delapan belas tahun sebelumnya—termasuk tokoh besar Khalid bin Walid dan Amr bin Al-Ash.'
      ],
      ar: [
        'خرج النبي صلى الله عليه وسلم سنة 6 هـ معتمراً بغير سلاح حرب، وآثر السلم في صلح الحديبية رغم ظاهر بعض بنوده، فأنزل الله سورة الفتح؛ إذ دخل في الإسلام خلال عامين من الهدنة أضعاف من أسلموا في ثمانية عشر عاماً، ومنهم خالد بن الوليد وعمرو بن العاص.'
      ],
      en: [
        'In 6 AH, journeying peacefully in pilgrim garments with 1,400 companions, the Prophet ﷺ chose patient diplomacy over bloodshed, signing the ten-year Treaty of Hudaybiyyah. Vindicated by Surah al-Fath, two years of open peace yielded more converts—including Khalid ibn al-Walid and Amr ibn al-As—than the previous eighteen years combined.'
      ]
    },
    {
      title: {
        id: 'Bab 9: Pembebasan Khaibar, Perang Mu’tah & Fathu Makkah Tanpa Dendam',
        ar: 'الفصل التاسع: خيبر ومؤتة وفتح مكة — ذروة الرحمة عند المقدرة',
        en: 'Chapter 9: Khaybar, Mu’tah & the Merciful Opening of Mecca'
      },
      id: [
        'Setelah pembebasan Khaibar pada 7 H dan heroisme Mu’tah pada 8 H, pelanggaran Quraisy atas pakta damai Hudaibiyah mengantarkan peristiwa agung Fathu Makkah pada Ramadhan 8 H. Sepuluh ribu sahabat memasuki kota suci secara tertib tanpa pembakaran, tanpa penjarahan, dan dengan perintah tegas menjaga keselamatan siapa pun yang menutup pintu rumahnya atau masuk ke Masjidil Haram.',
        'Di depan pintu Ka’bah, berhadapan dengan para pemuka yang dua dekade menyiksa sahabat dan mengusirnya dari tanah kelahirannya, Rasulullah ﷺ mengulang kalimat Nabi Yusuf AS: "Tiada cercaan atas kalian hari ini; pergilah, kalian semua bebas!" Kekuatan pemaafan itu meluluhkan hati seluruh penduduk Makkah hingga mereka berbondong-bondong memeluk Islam dengan sukarela.'
      ],
      ar: [
        'في رمضان سنة 8 هـ دخل النبي صلى الله عليه وسلم مكة بعشرة آلاف صحابي خافضاً رأسه شكراً لله، فأمّن الناس في بيوتهم وفي الحرم، وخاطب قريشاً بكلمة يوسف عليه السلام: لا تثريب عليكم اليوم، اذهبوا فأنتم الطلقاء؛ ففتح القلوب قبل أن يفتح الأبواب.'
      ],
      en: [
        'In Ramadan 8 AH, ten thousand companions entered Mecca peacefully without looting or vengeance. Facing leaders who had persecuted believers for two decades, the Prophet ﷺ echoed Prophet Yusuf: "No reproach upon you today; go forth, for you are free!"—winning hearts forever.'
      ]
    },
    {
      title: {
        id: 'Bab 10: Haji Wada’, Khutbah Kemanusiaan Arafah & Wafatnya Sang Rasul ﷺ',
        ar: 'الفصل العاشر: حجة الوداع وخطبة عرفة الخالدة والالتحاق بالرفيق الأعلى',
        en: 'Chapter 10: Farewell Pilgrimage, Arafah Charter & Final Departure'
      },
      plate: P.courtyard,
      id: [
        'Pada Dzulhijjah tahun ke-10 Hijriah, lebih dari seratus ribu kaum muslimin berkumpul bersama Rasulullah ﷺ di Lembah Uranah, Arafah. Dari atas untanya Al-Qashwa’, beliau menyampaikan khutbah perpisahan yang menggema melampaui abad: darah, harta, dan kehormatan setiap insan adalah suci; riba dan kesombongan rasial dihapuskan; kaum perempuan dimuliakan hak-haknya; dan Al-Qur’an serta Sunnah diwariskan sebagai pegangan agar umat tidak tersesat selamanya.',
        'Tiga bulan berselang, pada hari Senin 12 Rabiul Awal 11 H di kamar sederhana Aisyah RA di sisi Masjid Nabawi, Rasulullah ﷺ menghembuskan napas terakhir dengan bisikan lembut, "Shalat, shalat, dan perlakukanlah dengan baik orang-orang lemah di bawah tanggungan kalian… Ya Allah, pertemukan aku dengan Ar-Rafiqul A’la." Wafatlah jasad mulia beliau, namun risalah rahmat dan keteladanan hidupnya tetap menyinari bumi hingga akhir zaman.'
      ],
      ar: [
        'في ذي الحجة سنة 10 هـ خطب النبي صلى الله عليه وسلم في أكثر من مائة ألف حاج بعرفة، معلناً حرمة الدماء والأموال والأعراض، وإلغاء الربا والتفاخر بالأنساب، والوصية بالنساء، والاعتصام بكتاب الله وسنته.',
        'وبعد ثلاثة أشهر في ربيع الأول سنة 11 هـ انتقل إلى الرفيق الأعلى وهو يوصي بالصلاة والرحمة بالضعفاء، تاركاً للأمة نوراً لا ينطفئ إلى يوم الدين.'
      ],
      en: [
        'In Dhu al-Hijjah 10 AH before over one hundred thousand pilgrims at Arafah, the Prophet ﷺ delivered his timeless Farewell Sermon affirming the sanctity of life, property, and dignity, abolishing usury and racial hierarchy, upholding women’s rights, and entrusting the Qur’an and Sunnah.',
        'Three months later, on Monday 12 Rabi’ al-Awwal 11 AH in Aishah’s modest chamber beside his mosque, he departed whispering counsel to guard prayer and treat the vulnerable with kindness—leaving an undying light of mercy for all humanity.'
      ]
    }
  ]);
})();
