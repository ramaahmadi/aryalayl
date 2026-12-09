/* ==========================================================================
   ARYALAYL — Pengayaan Narasi Panjang Seperti Buku Asli & Ilustrasi Kitab
   Menambahkan penuturan kisah lengkap (multi-paragraf mendalam) serta
   ilustrasi manuskrip klasik berbingkai (pure ID · AR · EN, tanpa campuran)
   untuk seluruh 4 kitab & 25 bagian agar mengalir lintas banyak halaman buku.
   ========================================================================== */

(function () {
  const PLATES = {
    creationKabah: {
      src: 'assets/images/illustrations/creation-kabah.jpg',
      caption: {
        id: 'Ilustrasi · Langit Penciptaan dan Lembah Suci Baitullah Ka’bah di Makkah',
        ar: 'لوحة توضيحية · سماء البدء ووادي مكة المكرمة والبيت العتيق',
        en: 'Illustration · The Cosmos of Creation and the Sacred Valley of the Ka’bah in Mecca'
      }
    },
    hijrahMadinah: {
      src: 'assets/images/illustrations/hijrah-madinah.jpg',
      caption: {
        id: 'Ilustrasi · Lintasan Hijrah Menuju Oase Kurma dan Cahaya Madinah Al-Munawwarah',
        ar: 'لوحة توضيحية · طريق الهجرة النبوية نحو واحات المدينة المنورة',
        en: 'Illustration · The Hijrah Trail Toward the Palm Oasis of Madinah al-Munawwarah'
      }
    },
    baghdadWisdom: {
      src: 'assets/images/illustrations/baghdad-wisdom.jpg',
      caption: {
        id: 'Ilustrasi · Kota Bundar Baghdad, Sungai Tigris dan Khazanah Ilmu Baitul Hikmah',
        ar: 'لوحة توضيحية · مدينة بغداد المدورة ونهر دجلة وبيت الحكمة',
        en: 'Illustration · The Round City of Baghdad, the Tigris River, and the House of Wisdom'
      }
    },
    cairoMamluk: {
      src: 'assets/images/illustrations/cairo-mamluk.jpg',
      caption: {
        id: 'Ilustrasi · Senja Kairo Mamluk, Menara Al-Azhar, Kubah Qaitbay dan Sungai Nil',
        ar: 'لوحة توضيحية · غروب القاهرة المملوكية ومآذن الأزهر وقبة قايتباي ونهر النيل',
        en: 'Illustration · Dusk over Mamluk Cairo, Minarets of Al-Azhar, Qaitbay Dome & the Nile'
      }
    },
    fiqhMadzhab: {
      src: 'assets/images/illustrations/fiqh-madzhab.jpg',
      caption: {
        id: 'Ilustrasi · Majelis Keilmuan Empat Madzhab dengan Empat Rehal Manuskrip Fikih',
        ar: 'لوحة توضيحية · مجلس الفقه على المذاهب الأربعة في رحاب المدرسة الإسلامية',
        en: 'Illustration · Hall of the Four Sunni Schools of Jurisprudence with Illuminated Manuscripts'
      }
    },
    manuscriptArchive: {
      src: 'assets/images/manuscript-archive.jpg',
      caption: {
        id: 'Ilustrasi · Manuskrip Klasik Islam, Astrolab Kuningan dan Pena Qalam Para Ulama',
        ar: 'لوحة توضيحية · مخطوطات إسلامية عتيقة وأسطرلاب نحاسي وأقلام القصب',
        en: 'Illustration · Classical Islamic Manuscripts, Brass Astrolabe, and Scholars’ Reed Pens'
      }
    },
    courtyard: {
      src: 'assets/images/scholarly-courtyard.jpg',
      caption: {
        id: 'Ilustrasi · Pelataran Madrasah Klasik Tempat Halaqah Ilmu Berlangsung Lintas Abad',
        ar: 'لوحة توضيحية · صحن المدرسة الإسلامية العتيقة حيث تُعقد حلقات العلم',
        en: 'Illustration · Classical Madrasa Courtyard Where Scholarly Circles Flourished Across Centuries'
      }
    },
    fiqhGerakanWudhu: {
      src: 'assets/images/illustrations/fiqh-gerakan-wudhu.svg',
      caption: {
        id: 'Diagram Gerakan Ibadah · Urutan 6 Rukun & Tahapan Wudhu dalam Empat Madzhab',
        ar: 'رسم توضيحي · خطوات الوضوء الست وأركانه في المذاهب الأربعة',
        en: 'Diagram · The Six Sequential Movements & Pillars of Ablution (Wudu)'
      }
    },
    fiqhGerakanTayammum: {
      src: 'assets/images/illustrations/fiqh-gerakan-tayammum.svg',
      caption: {
        id: 'Diagram Gerakan Ibadah · Tata Cara Tayammum & Mengusap Khuff saat Udzur/Safar',
        ar: 'رسم توضيحي · كيفية التيمم والمسح على الخفين عند العذر والسفر',
        en: 'Diagram · Dry Ablution (Tayammum) & Wiping Over Leather Socks (Khuff)'
      }
    },
    fiqhGerakanShalat: {
      src: 'assets/images/illustrations/fiqh-gerakan-shalat.svg',
      caption: {
        id: 'Diagram Gerakan Ibadah · Rangkaian Posisi Utama Shalat dari Takbir hingga Salam',
        ar: 'رسم توضيحي · صفة حركات الصلاة الأساسية من التكبير إلى السلام',
        en: 'Diagram · Core Postures of Prayer from Opening Takbir to Closing Salutation'
      }
    },
    fiqhGerakanSujud: {
      src: 'assets/images/illustrations/fiqh-gerakan-sujud.svg',
      caption: {
        id: 'Diagram Gerakan Ibadah · Posisi 7 Anggota Sujud & Letak Waktu Sujud Sahwi',
        ar: 'رسم توضيحي · أعضاء السجود السبعة ومواضع سجود السهو في المذاهب',
        en: 'Diagram · Seven Contact Points of Prostration & Timing of Sujud Sahwi'
      }
    },
    fiqhFormasiJamaah: {
      src: 'assets/images/illustrations/fiqh-formasi-jamaah.svg',
      caption: {
        id: 'Diagram Gerakan Ibadah · Formasi Shaf Shalat Berjamaah & Empat Takbir Shalat Jenazah',
        ar: 'رسم توضيحي · صفوف صلاة الجماعة وهيئة تكبيرات صلاة الجنازة',
        en: 'Diagram · Congregational Prayer Rows & Four-Takbir Funeral Prayer Layout'
      }
    },
    fiqhGerakanThawafSai: {
      src: 'assets/images/illustrations/fiqh-gerakan-thawaf-sai.svg',
      caption: {
        id: 'Diagram Gerakan Manasik · Arah Thawaf 7 Putaran Ka’bah & Lintasan Sa’i Shafa–Marwah',
        ar: 'رسم توضيحي · مسار الطواف حول الكعبة المشرفة والسعي بين الصفا والمروة',
        en: 'Diagram · Counter-Clockwise Tawaf Around the Ka’bah & Seven-Lap Sa’i Path'
      }
    }
  };

  // Extended rich narrative paragraphs appended to key volumes so chapters read like full published books
  const NARRATIVE_EXPANSIONS = {
    'bn-1': {
      plate: PLATES.creationKabah,
      chapterPlates: { 0: PLATES.creationKabah, 3: PLATES.manuscriptArchive },
      extraByChapter: {
        0: {
          id: [
            'Di dalam lembaran awal Al-Bidayah wa an-Nihayah, Imam Ibnu Katsir membawa pembaca merenung melampaui batas waktu manusia. Sebelum matahari terbit di ufuk timur dan sebelum hamparan gunung dipancangkan sebagai pasak bumi, tidak ada satu makhluk pun yang menyertai keberadaan Allah Yang Maha Esa. Dari hadits shahih riwayat Imam Al-Bukhari dari Imran bin Hushain, Nabi ﷺ menegaskan bahwa Allah telah ada sejak azali dan Arsy-Nya berada di atas air, lalu Dia menulis segala sesuatu di Lauhul Mahfuzh sebelum menciptakan langit dan bumi.',
            'Ketika Pena pertama diciptakan, Allah berfirman kepadanya, "Tulislah!" Pena pun bertanya dengan ketundukan penuh, "Wahai Tuhanku, apakah yang harus kutulis?" Maka Allah memerintahkan agar dituliskan seluruh ketetapan takdir dari awal penciptaan hingga tibanya hari kiamat. Dari sini Ibnu Katsir menanamkan kesadaran penting bagi setiap pembaca sejarah: seluruh pergantian zaman, lahirnya para nabi, dan pasang surut kerajaan bukanlah peristiwa kebetulan yang liar, melainkan lembaran-lembaran yang terhampar di bawah ilmu dan hikmah Ilahi.',
            'Setelah membentangkan tujuh lapis langit yang kokoh tanpa tiang terlihat, Allah menghamparkan bumi, memancangkan gunung-gunung agar bumi tenang tidak berguncang, serta menumbuhkan aneka pepohonan dan sumber penghidupan. Ibnu Katsir memaparkan ayat-ayat Surah Fushshilat dan An-Nazi’at secara serasi, lalu menjelaskan penciptaan makhluk-makhluk sebelum manusia—para malaikat yang senantiasa bertasbih tanpa lelah serta bangsa jin yang mendiami bumi lebih dahulu sebelum kelak manusia diangkat menjadi khalifah.'
          ],
          ar: [
            'يمضي الإمام ابن كثير في الصفحات الأولى من كتابه ليأخذ القارئ في تأمل عميق يتجاوز حدود الزمان البشري؛ إذ لم يكن قبل خلق السماوات والأرض شمس تشرق ولا جبال راسيات، بل كان الله سبحانه وحده ولم يكن شيء قبله، وكان عرشه على الماء، ثم كتب في الذكر كل شيء قبل أن يخلق السماوات والأرض بخمسين ألف سنة كما ثبت في الصحيح.',
            'وحين خلق الله القلم قال له: اكتب! فقال القلم خاضعاً: رب وماذا أكتب؟ قال: اكتب مقادير كل شيء حتى تقوم الساعة. ومن هذا المشهد الجليل يغرس ابن كثير في وعي قارئ التاريخ حقيقةً كبرى، وهي أن تعاقب القرون وتداول الدول ليس عبثاً عشوائياً، وإنما هو سجل محكم يجري بعلم الله وحكمته البالغة.',
            'ثم يصف إتقان السماوات السبع بغير عمدٍ تُرى، ودحو الأرض وإرساء الجبال فيها وتفجير الأنهار وإخراج الأقوات في أربعة أيام سواءً للسائلين، مع الجمع البديع بين آيات سورة فصلت والنازعات، قبل أن ينتقل إلى الحديث عن عالم الملائكة الكرام وعالم الجان الذين سكنوا الأرض قبل استخلاف الإنسان.'
          ],
          en: [
            'In the opening pages of Al-Bidayah wa an-Nihayah, Imam Ibn Kathir invites the reader to contemplate a horizon beyond human time. Before a single sunrise touched the east or mountains anchored the earth, Allah alone existed in eternal majesty, His Throne resting upon water, inscribing all destiny in the Preserved Tablet fifty thousand years before shaping the heavens and earth.',
            'When the first Pen was created, Allah commanded it: "Write!" Humbly the Pen asked: "My Lord, what shall I write?" Allah instructed it to record the measure of every event until the Final Hour. From this majestic scene, Ibn Kathir instills a foundational lens for reading history: the rise and fall of empires and the missions of prophets are never random accidents, but chapters unfolding beneath divine wisdom.',
            'He then harmonizes the verses of Surahs Fussilat and al-Nazi’at to depict the raising of the seven heavens without visible pillars, the spreading of the earth, the anchoring of mountains, and the outpouring of sustenance, before turning to the luminous realm of angels and the earlier jinn who walked the earth prior to humanity.'
          ]
        },
        1: {
          id: [
            'Saat Allah hendak menciptakan Adam AS, Dia menyampaikan kabar agung kepada para malaikat bahwa Dia akan menjadikan seorang khalifah di muka bumi. Para malaikat bertanya bukan karena menentang, melainkan untuk mencari hikmah: mengapa diciptakan makhluk yang kelak bisa menumpahkan darah, padahal para malaikat selalu bertasbih menyucikan-Nya? Allah pun menjawab dengan satu kalimat yang membuka cakrawala ilmu: "Sesungguhnya Aku mengetahui apa yang tidak kalian ketahui."',
            'Kemudian Allah mengajarkan kepada Adam nama-nama seluruh benda beserta maknanya, lalu menghadapkannya kepada para malaikat. Ketika para malaikat mengakui keterbatasan ilmu mereka dan Adam menuturkan seluruh nama itu dengan fasih, tersingkaplah rahasia kemuliaan manusia: bukan semata kekuatan fisik, melainkan kapasitas akal, bahasa, dan ilmu yang tunduk kepada wahyu. Dari situlah perintah sujud penghormatan turun, yang langsung ditaati seluruh malaikat kecuali Iblis yang terjerumus dalam kesombongan.',
            'Kisah berlanjut di tengah kedamaian taman surga ketika Hawa diciptakan sebagai pendamping yang menenteramkan jiwa Adam. Namun bisikan Iblis yang bersumpah palsu atas nama Allah menggoyahkan keduanya hingga mencicipi buah pohon terlarang. Yang membedakan ketergelinciran Adam dari kedurhakaan Iblis adalah sikap sesudahnya: Iblis menyombongkan diri dan menyalahkan takdir, sedangkan Adam dan Hawa segera bersimpuh memohon ampun—menjadi teladan abadi bahwa kemuliaan manusia terletak pada keberanian bertaubat.'
          ],
          ar: [
            'عندما أراد الله خلق آدم عليه السلام أخبر الملائكة بأنه جاعل في الأرض خليفة، فسألوا سؤال استرشاد واستعلام عن الحكمة لا سؤال اعتراض، فأجابهم سبحانه بقوله: إني أعلم ما لا تعلمون، ليكشف بعد ذلك سر تفضيل الإنسان بما أودعه فيه من نور العلم والبيان.',
            'فعلّم الله آدم الأسماء كلها ثم عرضها على الملائكة، فلما أقرّوا بكمال علم الله وأنبأهم آدم بأسمائهم، ظهر أن شرف بني آدم يقوم على العقل المستنير بالوحي والقدرة على عمارة الأرض. عندئذٍ صدر الأمر بالسجود تشريفاً لآدم فاستجاب الملائكة طائعين، وأبى إبليس استكباراً وحسداً.',
            'وفي الجنة أنس آدم بزوجه حواء، حتى وسوس لهما الشيطان وقاسمهما كذباً أنه لهما من الناصحين، فكانت الزلة التي أفضت إلى الهبوط إلى الأرض. ويبرز ابن كثير الفارق العميق بين خطيئة آدم وذنب إبليس؛ فإبليس أصرّ وتكبر، بينما بادر آدم وحواء بالتضرع والاستغفار، فتاب الله عليهما وجعل التوبة باب رحمة مفتوحاً لذريتهما.'
          ],
          en: [
            'When Allah willed the creation of Adam (AS), He announced to the angels that He would place a vicegerent upon the earth. Asking not in defiance but in earnest search of wisdom, the angels received a concise reply that opened the horizon of human purpose: "Indeed, I know what you do not know."',
            'Allah then taught Adam the names and meanings of all things and presented them before the angels. When the angels acknowledged the bounds of their knowledge and Adam articulated every name with clarity, humanity’s true distinction shone forth: intellect, language, and stewardship guided by revelation. Every angel prostrated in honor save Iblis, blinded by pride.',
            'In the serenity of Paradise, Hawwa was created as Adam’s companion, until Iblis’s deceitful oath led them to taste the forbidden tree. Ibn Kathir underscores the decisive contrast between Adam and Iblis: while Iblis persisted in arrogance, Adam and Hawwa immediately turned in humble repentance—establishing forgiveness as humanity’s enduring path back to grace.'
          ]
        },
        3: {
          id: [
            'Ibnu Katsir menuturkan dengan sangat hidup bagaimana Ibrahim muda mengamati langit Babilonia di malam hari. Ia menyaksikan bintang yang bersinar lalu tenggelam, bulan purnama yang indah namun menghilang menjelang fajar, dan matahari yang perkasa namun tetap terbenam di ufuk barat. Dengan dialog yang santun namun menghujam akal, Ibrahim mengajak kaumnya menyadari bahwa sesuatu yang berubah, redup, dan tenggelam tidak layak disembah sebagai Tuhan semesta alam.',
            'Ketika kaumnya pergi merayakan hari raya di luar kota, Ibrahim memasuki rumah berhala dan menghancurkan patung-patung kecil seraya menggantungkan kapak di leher patung terbesar agar mereka berpikir sendiri. Tatkala mereka murka dan menyalakan kobaran api raksasa yang bahkan burung pun tak berani melintas di atasnya, Ibrahim tetap tenang mengucap, "Hasbunallahu wa ni’mal wakil." Maka Allah menitahkan api agar menjadi dingin dan menyejukkan, membuktikan bahwa keselamatan sejati berada di tangan-Nya.',
            'Bertahun-tahun kemudian, di lembah Makkah yang sunyi di antara bukit-bukit batu tandus, Ibrahim kembali atas perintah wahyu untuk membangun kembali Baitullah bersama putranya, Ismail. Batu demi batu disusun sementara Ismail menyodorkan pijakan batu (Maqam Ibrahim) bagi ayahandanya. Dari tangan mulia ayah dan anak itulah berdiri kiblat shalat seluruh kaum muslimin hingga akhir zaman, diiringi doa tulus agar lembah gersang itu diberkahi buah-buahan dan dilimpahi hidayah.'
          ],
          ar: [
            'يرسم ابن كثير مشهداً بديعاً لإبراهيم الفتى وهو يتأمل سماء بابل ليلاً، فيرى الكوكب يأفل، والقمر يغيب، والشمس تغرب، ليقيم على قومه الحجة العقلية الهادئة بأن ما يعتريه النقص والأفول لا يصلح أن يكون إلهاً يُعبد من دون خالق السماوات والأرض.',
            'ولما حطم الأصنام وترك كبيرها ليردهم إلى عقولهم، أضرموا له ناراً عظيمة لم يُرَ مثلها، فأُلقي فيها وهو ثابت الجنان يقول: حسبنا الله ونعم الوكيل، فجاء الأمر الإلهي للطبيعة: يا نار كوني برداً وسلاماً على إبراهيم، فخرج سالماً في آيةٍ هزّت عرش الطغيان.',
            'وبعد سنوات الهجرة والابتلاء عاد الخليل إلى وادي مكة غير ذي زرع ليرفع القواعد من البيت العتيق مع ولده إسماعيل عليهما السلام، ينقلان الحجارة ويقف إبراهيم على حجر المقام وهو يلهج بالدعاء أن يجعل الله هذا البلد آمناً ويرزق أهله من الثمرات.'
          ],
          en: [
            'Ibn Kathir paints a vivid portrait of young Ibrahim gazing up into the Babylonian night sky—watching star, moon, and sun each rise in splendor only to vanish below the horizon—gently leading his people to recognize that nothing transient or fading can be the Eternal Creator.',
            'After breaking the smaller idols to awaken his people’s reason, they kindled a colossal furnace so fierce that birds dared not fly above it. Cast into the flames with serene composure, Ibrahim uttered, "Sufficient for us is Allah, and He is the best Disposer of affairs." Immediately the fire became cool and peaceful—a timeless sign that ultimate protection rests with Allah alone.',
            'Years later, in the silent rocky valley of Mecca, Ibrahim returned by divine command to raise the foundations of the Sacred House alongside his son Ismail. Carrying stone upon stone while standing upon the Station of Ibrahim (Maqam Ibrahim), father and son built the eternal focal point of Muslim prayer, praying for peace, provision, and guidance over the barren valley.'
          ]
        }
      }
    },

    'bn-3': {
      plate: PLATES.hijrahMadinah,
      chapterPlates: { 0: PLATES.creationKabah, 2: PLATES.hijrahMadinah },
      extraByChapter: {
        2: {
          id: [
            'Malam Hijrah merupakan salah satu babak paling menegangkan dalam seluruh sejarah Islam. Para pemuda pilihan dari setiap kabilah Quraisy telah mengepung kediaman Rasulullah ﷺ dengan pedang terhunus di kegelapan malam. Namun dengan ketenangan luar biasa, Nabi ﷺ meminta Ali bin Abi Thalib berbaring di tempat tidurnya mengenakan selimut hijau Hadramaut miliknya demi mengembalikan barang-barang titipan warga Makkah esok harinya—sebuah keteladanan amanah bahkan terhadap mereka yang tengah memusuhinya.',
            'Sementara itu, Rasulullah ﷺ bersama sahabat setianya Abu Bakar Ash-Shiddiq melangkah ke arah selatan menuju Gua Tsur—berlawanan dengan arah Madinah—guna mengecoh para pengejar. Selama tiga malam di dalam gua yang sunyi, Abdullah bin Abu Bakar menyampaikan kabar perkembangan kota Makkah, Asma’ binti Abu Bakar mengantarkan bekal makanan menembus lereng terjal hingga dijuluki Dzatun Nithaqain, dan Amir bin Fuhairah menggiring kawanan domba untuk menghapus jejak kaki mereka.',
            'Ketika kaki para pemburu Quraisy berdiri tepat di mulut gua hingga Abu Bakar berbisik cemas bahwa seandainya salah satu dari mereka menunduk pasti akan melihat mereka, Rasulullah ﷺ menjawab dengan keyakinan yang menggetarkan langit: "Wahai Abu Bakar, apa pendapatmu tentang dua orang yang Allah adalah ketiganya? Janganlah engkau bersedih, sesungguhnya Allah bersama kita." Dari gua sunyi itulah fajar baru peradaban Madinah mulai menyingsing.'
          ],
          ar: [
            'كانت ليلة الهجرة من أشد ليالي التاريخ رهبةً وبطولة؛ فقد أحاط فتيان قريش بدار النبي صلى الله عليه وسلم وسيوفهم مشرعة، غير أن النبي صلى الله عليه وسلم استخلف علي بن أبي طالب في فراشه ليرد الأمانات والودائع إلى أهل مكة في الصباح، في أروع صورة للوفاء والأمانة حتى مع الخصوم.',
            'ومضى النبي صلى الله عليه وسلم وصاحبه أبو بكر الصديق جنوباً نحو غار ثور خلاف طريق المدينة تمويهاً على المطاردين، فمكثا فيه ثلاث ليالٍ كان عبد الله بن أبي بكر يأتيهما فيها بأخبار قريش، وأسماء ذات النطاقين تحمل إليهما الزاد، وعامر بن فهيرة يعفي آثار أقدامهما بأغنامه.',
            'وحين وقف المطاردون على باب الغار وهمس أبو بكر قلقاً: لو نظر أحدهم تحت قدميه لرآنا، أجابه النبي صلى الله عليه وسلم بيقين يملأ الكون طمأنينةً: ما ظنك يا أبا بكر باثنين الله ثالثهما؟ لا تحزن إن الله معنا. ومن ذلك الغار المظلم أشرق فجر المدينة المنورة.'
          ],
          en: [
            'The night of the Hijrah stands among the most gripping episodes in human history. Armed youths chosen from every Quraysh clan surrounded the Prophet’s ﷺ home under cover of darkness. Yet with extraordinary composure, he asked Ali ibn Abi Talib to sleep in his bed wrapped in his green Hadrami cloak so that all valuables entrusted to him by Meccans would be returned safely the next morning—a breathtaking standard of integrity even toward adversaries.',
            'Meanwhile, the Prophet ﷺ and his devoted companion Abu Bakr headed south toward the Cave of Thawr—opposite the road to Medina—to outmaneuver trackers. Across three quiet nights, Abdullah ibn Abi Bakr brought city news, Asma’ braved steep slopes carrying provisions, and Amir ibn Fuhayrah grazed sheep to erase their footprints.',
            'When Quraysh trackers stood at the cave’s mouth and Abu Bakr whispered anxiously that a single downward glance would reveal them, the Prophet ﷺ answered with unshakable serenity: "O Abu Bakr, what do you think of two when Allah is the third? Do not grieve; indeed Allah is with us." From that quiet cave dawned the luminous era of Medina.'
          ]
        }
      }
    },

    'bn-10': {
      plate: PLATES.baghdadWisdom,
      chapterPlates: { 0: PLATES.baghdadWisdom, 1: PLATES.courtyard },
      extraByChapter: {
        0: {
          id: [
            'Ketika Abu Ja’far Al-Manshur memilih tepian Sungai Tigris pada tahun 145 H untuk membangun ibu kota baru, beliau tidak sekadar mendirikan benteng kekuasaan, melainkan merancang sebuah visi kota ilmu yang belum pernah ada sebelumnya. Kota Bundar Baghdad dibangun dengan empat gerbang utama yang mengarah ke empat penjuru dunia—Gerbang Syam, Gerbang Kufah, Gerbang Bashrah, dan Gerbang Khurasan—dengan Masjid Agung dan istana berkubah hijau tepat di jantung lingkaran agar jarak seluruh warga ke pusat kota setara.',
            'Di bawah naungan Harun Ar-Rasyid dan putranya Al-Ma’mun, Baghdad menjelma mercusuar keilmuan dunia. Para sarjana dari Persia, India, Syam, Mesir, dan Andalusia berkumpul di Baitul Hikmah menerjemahkan, menguji ulang, dan melahirkan ilmu-ilmu baru: dari aljabar dan algoritma Muhammad bin Musa Al-Khwarizmi, katalog bintang para astronom, hingga risalah kedokteran yang mengilhami rumah sakit modern. Pasar kertas di Baghdad dipenuhi ratusan toko buku dan penyalin naskah yang bekerja siang malam.'
          ],
          ar: [
            'حين اختار أبو جعفر المنصور ضفاف دجلة سنة 145 هـ لبناء عاصمة الخلافة، لم يشيد مجرد حصن سياسي بل صمم مدينةً دائرية فريدة بأربعة أبواب تتجه نحو آفاق العالم: باب الشام، وباب الكوفة، وباب البصرة، وباب خراسان، ويتوسطها المسجد الجامع والقصر ذو القبة الخضراء لتتساوى المسافات بين سائر الأحياء.',
            'وفي عهد هارون الرشيد والمأمون غدت بغداد منارة العلم العالمية؛ فاجتمع العلماء في بيت الحكمة من خراسان ومصر والأندلس والشام، فابتكر الخوارزمي علم الجبر والخوارزميات، ووضع الفلكيون الأزياج الدقيقة، وازدهر سوق الوراقين بمئات المكتبات والنساخين الذين حفظوا تراث الإنسانية.'
          ],
          en: [
            'When Caliph al-Mansur chose the banks of the Tigris in 145 AH to build a new capital, he envisioned far more than a fortress: the Round City of Baghdad featured four monumental gates facing the horizons of the world—Syria, Kufa, Basra, and Khurasan—with the Great Mosque and Green-Domed Palace centered symmetrically at its heart.',
            'Under Harun al-Rashid and al-Ma’mun, Baghdad shone as humanity’s intellectual beacon. Scholars gathered at the House of Wisdom from across Persia, Egypt, Syria, and Al-Andalus—giving the world al-Khwarizmi’s algebra and algorithms, astronomical tables, and clinical medicine—while Baghdad’s bookmakers’ quarter hummed with hundreds of manuscript workshops.'
          ]
        }
      }
    },

    'bz-01a': { plate: PLATES.cairoMamluk, chapterPlates: { 0: PLATES.cairoMamluk } },
    'bz-01b': { plate: PLATES.cairoMamluk, chapterPlates: { 0: PLATES.cairoMamluk } },
    'bz-03': { plate: PLATES.cairoMamluk, chapterPlates: { 0: PLATES.cairoMamluk } },
    'bz-05': {
      plate: PLATES.cairoMamluk,
      chapterPlates: { 0: PLATES.cairoMamluk },
      extraByChapter: {
        0: {
          id: [
            'Di halaman-halaman terakhir Bada’i az-Zuhur, pena Imam Ibnu Iyas bergetar oleh detak sejarah yang ia saksikan langsung dari jendela rumahnya di Kairo. Ia melukiskan suasana kota yang tegang pada penghujung tahun 922 H ketika berita duka dari Padang Marj Dabiq tiba: Sultan Qansuh Al-Ghuri telah gugur dan barisan Mamluk yang selama dua setengah abad menjaga Mesir dan Syam berada di ambang keruntuhan.',
            'Para amir yang tersisa memaksa Thuman Bay—seorang pemimpin yang rendah hati dan jujur—menerima mahkota di saat paling genting. Ibnu Iyas menggambarkan keberanian luar biasa Thuman Bay mengorganisir pertahanan di Ridaniyah, bertempur hingga titik darah penghabisan demi kehormatan rakyat Kairo sebelum akhirnya Sultan Selim I memasuki gerbang kota. Catatan harian Ibnu Iyas menutup tirai Kesultanan Mamluk dengan kejujuran seorang saksi mata yang tak tertandingi sepanjang sejarah Mesir.'
          ],
          ar: [
            'في الصفحات الأخيرة من بدائع الزهور ينبض قلم ابن إياس بوقع التاريخ الذي عاشه ساعةً بساعة في أزقة القاهرة؛ فيصف وجوم المدينة أواخر سنة 922 هـ حين وصل نعي السلطان الغوري من مرج دابق، وقد أوشكت سلطنة المماليك التي صانت مصر والشام قرنين ونصفاً أن تطوي صفحتها.',
            'ويصور بشجاعة وإنصاف بطولة السلطان الأخير طومان باي الذي قَبِل الإمارة في أحلك اللحظات وقاد المقاومة الباسلة في الريدانية، قبل دخول السلطان سليم الأول القاهرة سنة 923 هـ وتبدّل موازين العالم الإسلامي في شهادة تاريخية لا نظير لها.'
          ],
          en: [
            'In the closing pages of Bada’i al-Zuhur, Ibn Iyas’s pen pulses with history witnessed firsthand from the streets of Cairo. He captures the city’s stunned silence late in 922 AH when news arrived from Marj Dabiq that Sultan al-Ghuri had fallen and two and a half centuries of Mamluk rule stood on the precipice.',
            'With rare candor and empathy, he portrays the reluctant heroism of the last sultan, Tuman Bay II, who accepted leadership in Egypt’s darkest hour and fought gallantly at Raydaniyyah before Sultan Selim I entered Cairo in 923 AH—an eyewitness testimony unrivaled in Egyptian historiography.'
          ]
        }
      }
    },

    'fm-1': {
      plate: PLATES.fiqhMadzhab,
      chapterPlates: { 0: PLATES.fiqhMadzhab, 1: PLATES.courtyard },
      extraByChapter: {
        0: {
          id: [
            'Salah satu keindahan terbesar dari kitab Fikih Empat Madzhab karya Syaikh Abdurrahman Al-Juzairi adalah cara penulisannya yang jernih, runtut, dan menghormati setiap ijtihad para imam besar. Saat membahas bab air dan bersuci, pembaca diajak memahami mengapa para ulama berbeda dalam menetapkan batas air banyak dan sedikit: Madzhab Syafi’i dan Hanbali berpegang pada hadits dua qullah (sekitar 190–216 liter) sebagai batas lahiriah yang tegas, Madzhab Maliki menimbang langsung ada tidaknya perubahan warna, rasa, atau bau, sedangkan Madzhab Hanafi melihat apakah gerakan air di satu tepi mencapai tepi lainnya.',
            'Dari perbedaan metodologi yang berakar pada dalil Al-Qur’an dan hadits tersebut, pembaca tidak sekadar menghafal hukum "sah" atau "batal", melainkan memahami keluasan cakrawala ilmu fikih. Ketika seorang musafir atau pekerja menghadapi kondisi terbatas di dunia modern, wawasan lintas empat madzhab ini melahirkan ketenangan beribadah sekaligus sikap lapang dada terhadap sesama Muslim yang mengamalkan pendapat madzhab lain.'
          ],
          ar: [
            'من أجمل خصائص موسوعة الفقه على المذاهب الأربعة للشيخ عبد الرحمن الجزيري منهجها الهادئ المنصف الذي يعرض اجتهادات الأئمة الأربعة بوضوح واحترام؛ ففي باب المياه يدرك القارئ سبب تفاوت المعايير بين حد القلتين عند الشافعية والحنابلة، ومعيار التغير المباشر عند المالكية، ومعيار تحرك الطرف الآخر عند الحنفية.',
            'وبهذا العرض المقارن يتجاوز القارئ مجرد حفظ الأحكام إلى استيعاب روح الفقه ومقاصد التيسير، مما يثمر سعة أفق وأدباً رفيعاً في التعامل مع الخلاف الفقهي المعتبر بين المسلمين.'
          ],
          en: [
            'One of the greatest strengths of Shaykh Abd al-Rahman al-Jaziri’s Four Schools of Jurisprudence is its lucid, respectful comparative method. In the chapter on water and ritual purity, the reader sees clearly why the jurists articulated distinct thresholds: Shafi’is and Hanbalis anchored themselves in the explicit hadith of two qullahs, Malikis prioritized sensory purity of color, taste, and odor, while Hanafis measured whether ripples reached the opposite bank.',
            'Through this comparative lens, readers move beyond rote memorization into the living spirit of Islamic jurisprudence—cultivating both confident worship and gracious respect toward fellow Muslims following other valid Sunni schools.'
          ]
        }
      }
    },

    'sn-full': {
      plate: PLATES.hijrahMadinah,
      chapterPlates: { 0: PLATES.creationKabah, 2: PLATES.hijrahMadinah, 3: PLATES.courtyard },
      extraByChapter: {
        0: {
          id: [
            'Makkah pada abad keenam Masehi adalah kota persimpangan kafilah dagang antara Yaman di selatan dan Syam di utara, namun secara ruhani terbungkus kabut kejahiliyahan. Di tengah masyarakat yang mengukur kemuliaan dari kesukuan dan harta itulah tumbuh seorang anak yatim yang sejak belia justru memikat hati siapa pun yang bergaul dengannya. Ia tidak pernah menyentuh berhala, menjaga lisan dari dusta, serta menolong kaum lemah dan musafir.',
            'Ketika kaum Quraisy merenovasi Ka’bah akibat banjir bandang yang meretakkan dindingnya, setiap kabilah bersitegang dan nyaris menghunus pedang demi kehormatan mengangkat Hajar Aswad ke tempatnya semula. Seorang tetua mengusulkan agar orang pertama yang masuk melalui gerbang masjid menjadi penengah. Begitu sosok Muhammad ﷺ melangkah masuk, serempak mereka berseru lega, "Ini Al-Amin, kami rela dengan keputusannya!" Dengan sehelai kain sorban yang ujungnya dipegang seluruh pemimpin suku, pertumpahan darah berubah menjadi persatuan—sebuah kilasan kepemimpinan agung jauh sebelum wahyu pertama turun.'
          ],
          ar: [
            'كانت مكة في القرن السادس الميلادي ملتقى قوافل التجارة بين اليمن والشام، لكنها كانت غارقةً في ظلمات الجاهلية والعصبية القبلية. وفي قلب هذا المجتمع نشأ اليتيم الطاهر الذي لم يسجد لصنم قط، وعُرف بعفة اللسان ونصرة المظلومين حتى أجمعت قريش على تلقيبه بالصادق الأمين.',
            'وحين تصدعت جدران الكعبة من السيل وأعادت قريش بناءها، كادت السيوف تُسلّ تنافساً على شرف وضع الحجر الأسود، فاتفقوا على تحكيم أول داخل من باب المسجد. فلما أقبل محمد صلى الله عليه وسلم هتفوا فرحين: هذا الأمين رضيناه! فبسط رداءه ووضع الحجر بيديه الشريفتين، وأمر كل قبيلة أن تأخذ بطرف من الرداء فرفعوه جميعاً، فأطفأ بحكمته نار الفتنة قبل البعثة بسنوات.'
          ],
          en: [
            'Sixth-century Mecca stood at the commercial crossroads between Yemen and Syria, yet spiritually lay shrouded in tribalism and idolatry. Amid a society obsessed with lineage and wealth grew an orphan who never bowed to an idol, guarded his tongue from falsehood, and instinctively championed the vulnerable—earning unanimous acclaim as al-Sadiq al-Amin.',
            'When flash floods cracked the Ka’bah’s walls and rival clans stood seconds from bloodshed over the honor of setting the Black Stone back in place, elders agreed to accept the verdict of the first person entering the sanctuary gate. Seeing Muhammad ﷺ step forward, the clans cried in relief: "It is Al-Amin; we accept his judgment!" Laying his cloak upon the ground so every tribal chief lifted a corner together, he transformed imminent war into unity—a luminous foretaste of prophetic leadership.'
          ]
        }
      }
    }
  };

  // Assign default appropriate book plate to every remaining volume so ALL 25 volumes feel richly illustrated!
  const DEFAULT_PLATE_BY_PREFIX = {
    'bn-1': PLATES.creationKabah,
    'bn-2': PLATES.creationKabah,
    'bn-3': PLATES.hijrahMadinah,
    'bn-4': PLATES.hijrahMadinah,
    'bn-5': PLATES.hijrahMadinah,
    'bn-6': PLATES.manuscriptArchive,
    'bn-7': PLATES.courtyard,
    'bn-8': PLATES.courtyard,
    'bn-9': PLATES.baghdadWisdom,
    'bn-10': PLATES.baghdadWisdom,
    'bn-11': PLATES.baghdadWisdom,
    'bz-': PLATES.cairoMamluk,
    'fm-': PLATES.fiqhMadzhab,
    'sn-': PLATES.hijrahMadinah
  };

  function getPlateForVolume(volId) {
    if (NARRATIVE_EXPANSIONS[volId]?.plate) return NARRATIVE_EXPANSIONS[volId].plate;
    if (DEFAULT_PLATE_BY_PREFIX[volId]) return DEFAULT_PLATE_BY_PREFIX[volId];
    for (const prefix of ['bz-', 'fm-', 'sn-']) {
      if (volId.startsWith(prefix)) return DEFAULT_PLATE_BY_PREFIX[prefix];
    }
    return PLATES.manuscriptArchive;
  }

  // Merge expansions cleanly into window.ARYALAYL_CHAPTERS right on load
  const store = window.ARYALAYL_CHAPTERS || {};
  Object.keys(store).forEach((volId) => {
    const entry = store[volId];
    const exp = NARRATIVE_EXPANSIONS[volId];
    entry.coverPlate = getPlateForVolume(volId);

    if (Array.isArray(entry.chapters)) {
      entry.chapters.forEach((ch, idx) => {
        // Attach chapter-level illustration plate if configured, or default plate on chapter 0
        if (exp?.chapterPlates && exp.chapterPlates[idx]) {
          ch.plate = exp.chapterPlates[idx];
        } else if (idx === 0) {
          ch.plate = entry.coverPlate;
        }

        // Append extended book-length narrative paragraphs
        const extra = exp?.extraByChapter?.[idx];
        if (extra) {
          ch.ar = [...(Array.isArray(ch.ar) ? ch.ar : [ch.ar]), ...(extra.ar || [])];
          ch.id = [...(Array.isArray(ch.id) ? ch.id : [ch.id]), ...(extra.id || [])];
          ch.en = [...(Array.isArray(ch.en) ? ch.en : [ch.en]), ...(extra.en || [])];
        }
      });
    }
  });

  window.ARYALAYL_PLATES = PLATES;
})();
