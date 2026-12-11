/* ==========================================================================
   ARYALAYL — Multilingual Dataset Overlay (Bahasa Indonesia · العربية · English)
   Melengkapi seluruh konten dinamis (Peta Perjalanan, Lini Masa, Perpustakaan
   Kitab, Pemahaman Islam, Matriks 4 Madzhab & Quotes) agar berganti bahasa
   secara menyeluruh mengikuti pilihan bahasa website.
   ========================================================================== */

(function () {
  const JOURNEYS_I18N = {
    'sirah-hijrah': {
      ar: { name: 'مسار السيرة والهجرة', subtitle: 'آثار الدعوة النبوية ﷺ في بلاد الحجاز (610–632م)' },
      en: { name: 'Sirah & Hijrah Route', subtitle: 'Footsteps of the Prophetic Mission ﷺ across the Hijaz (610–632 CE)' }
    },
    'khilafah-peradaban': {
      ar: { name: 'امتداد الحضارة والخلافة', subtitle: 'من المدينة إلى دمشق وبغداد والقاهرة وقرطبة (632–1517م)' },
      en: { name: 'Caliphate & Civilization', subtitle: 'From Medina to Damascus, Baghdad, Cairo, and Cordoba (632–1517 CE)' }
    },
    'rihlah-ilmu': {
      ar: { name: 'رحلة العلم والحديث', subtitle: 'مسارات أئمة الفقه والحديث والعلوم (القرن 2–6 هـ)' },
      en: { name: 'Journeys of Knowledge & Hadith', subtitle: 'Scholarly travels of the Imams of Fiqh, Hadith & Science (2nd–6th c. AH)' }
    },
    'dakwah-nusantara': {
      ar: { name: 'مسار الدعوة إلى الأرخبيل', subtitle: 'رحلة الإسلام السلمية من حضرموت وكوجرات إلى باساي ودماك' },
      en: { name: 'Archipelago Da‘wah Route', subtitle: 'Peaceful maritime journey from Hadhramaut & Gujarat to Pasai & Demak' }
    }
  };

  const STOPS_I18N = {
    'makkah-wahyu': {
      ar: {
        city: 'مكة وغار حراء',
        year: '610م (13 ق.هـ)',
        event: 'نزول الوحي الأول ومرحلة الدعوة المكية',
        description: 'في قمة جبل النور نزل جبريل عليه السلام بآيات سورة العلق الأولى ("اقْرَأْ"). وخلال ثلاثة عشر عاماً في مكة رسّخ النبي ﷺ التوحيد وبناء الأخلاق وحفظ كرامة الإنسان رغم الشدائد.',
        figures: 'النبي محمد ﷺ، خديجة رضي الله عنها، أبو بكر رضي الله عنه، علي رضي الله عنه',
        kitabRef: 'السيرة النبوية والبداية والنهاية القسم 3',
        qCat: 'خريطة التاريخ · مكة المكرمة',
        qText: 'لم تولد حضارة الإسلام من صليل السيوف، بل من نداءٍ سماوي في سكون غار حراء: اقرأ!',
        qSrc: 'سورة العلق: 1 · بداية الرسالة في مكة'
      },
      en: {
        city: 'Mecca & Cave of Hira',
        year: '610 CE (13 BH)',
        event: 'First Revelation & The Meccan Phase of Da‘wah',
        description: 'Atop Jabal al-Nour, Angel Jibril delivered the opening verses of Surah al-‘Alaq ("Iqra’"). For thirteen years in Mecca, the Prophet ﷺ nurtured pure monotheism, moral resilience, and human dignity amid severe persecution.',
        figures: 'Prophet Muhammad ﷺ, Khadijah RA, Abu Bakr RA, Ali RA',
        kitabRef: 'Sirah Nabawiyah & Al-Bidayah Part 3',
        qCat: 'Historical Atlas · Mecca',
        qText: 'Islamic civilization was born not from the clash of swords, but from a single heavenly command in the stillness of Hira: Read!',
        qSrc: 'Qur’an 96:1 · Dawn of Revelation in Mecca'
      }
    },
    'habasyah': {
      ar: {
        city: 'الحبشة (أكسوم)',
        year: '615م (8 ق.هـ)',
        event: 'الهجرة الأولى إلى ملك عادل (النجاشي)',
        description: 'فراراً من أذى قريش، وجّه النبي ﷺ الصحابة لعبور البحر الأحمر نحو الحبشة ذات الملك العادل. وأمام النجاشي ألقى جعفر بن أبي طالب خطبة بليغة عن حقيقة الإسلام ومكانة مريم عليها السلام.',
        figures: 'جعفر بن أبي طالب، عثمان بن عفان، النجاشي',
        kitabRef: 'البداية والنهاية لابن كثير القسم 3',
        qCat: 'خريطة التاريخ · الحبشة',
        qText: 'حيثما أُقيم العدل، وجد نور الحق مأوىً آمناً يستظل به.',
        qSrc: 'حديث النبي ﷺ عن أرض الحبشة'
      },
      en: {
        city: 'Abyssinia (Aksum)',
        year: '615 CE (8 BH)',
        event: 'First Migration to the Just King Negus',
        description: 'To shield early believers from persecution, the Prophet ﷺ sent his companions across the Red Sea to Abyssinia—home to a just ruler. Before the Negus, Ja‘far ibn Abi Talib delivered a timeless speech on Islam and the honor of Maryam.',
        figures: 'Ja‘far ibn Abi Talib, Uthman ibn Affan, King Negus',
        kitabRef: 'Al-Bidayah wa an-Nihayah Part 3',
        qCat: 'Historical Atlas · Abyssinia',
        qText: 'Wherever justice is upheld, the light of truth always finds a sheltering sanctuary.',
        qSrc: 'Saying of the Prophet ﷺ regarding Abyssinia'
      }
    },
    'quba-madinah': {
      ar: {
        city: 'المدينة المنورة',
        year: '622م (1 هـ)',
        event: 'الهجرة الكبرى والمسجد النبوي وصحيفة المدينة',
        description: 'أرّخت رحلة الهجرة من غار ثور إلى قباء ويثرب بداية التقويم الهجري. وفي المدينة أسس النبي ﷺ المسجد النبوي وآخى بين المهاجرين والأنصار ووضع صحيفة المدينة دستوراً للتعايش.',
        figures: 'النبي محمد ﷺ، أبو بكر الصديق، المهاجرون والأنصار',
        kitabRef: 'السيرة النبوية والبداية والنهاية القسم 3–4',
        qCat: 'خريطة التاريخ · الهجرة النبوية',
        qText: '«لا تحزن إن الله معنا» — كلمة سكينة حوّلت الخوف في غار ثور إلى فجر حضارة في المدينة.',
        qSrc: 'سورة التوبة: 40 · قصة الهجرة الكبرى'
      },
      en: {
        city: 'Medina al-Munawwarah',
        year: '622 CE (1 AH)',
        event: 'The Great Hijrah, Prophet’s Mosque & Constitution of Medina',
        description: 'The perilous journey from Cave Thawr to Quba and Yathrib inaugurated the Hijri calendar. In Medina, the Prophet ﷺ built Al-Masjid an-Nabawi, united Muhajirun and Ansar, and enacted the Constitution of Medina.',
        figures: 'Prophet Muhammad ﷺ, Abu Bakr RA, Muhajirun & Ansar',
        kitabRef: 'Sirah Nabawiyah & Al-Bidayah Part 3–4',
        qCat: 'Historical Atlas · Hijrah to Medina',
        qText: '“Do not grieve; indeed Allah is with us”—words of serenity that turned fear in Cave Thawr into the dawn of civilization in Medina.',
        qSrc: 'Qur’an 9:40 · The Great Migration'
      }
    },
    'badar': {
      ar: {
        city: 'وادي بدر',
        year: '624م (2 هـ)',
        event: 'غزوة بدر الكبرى — يوم الفرقان',
        description: 'بـ313 صحابياً أمام جيش جرار، شهد وادي بدر نصر الله وبركة الشورى. وبعد المعركة فُدي الأسرى المتعلمون بتعليم القراءة والكتابة لأبناء المدينة.',
        figures: 'النبي محمد ﷺ، حمزة رضي الله عنه، الحباب بن المنذر',
        kitabRef: 'البداية والنهاية لابن كثير القسم 4',
        qCat: 'خريطة التاريخ · بدر',
        qText: 'لا يُقاس النصر الحق بعدد الجيوش، بل بصدق النية والشورى وتعظيم العلم.',
        qSrc: 'سورة البقرة: 249 · عبرة وادي بدر'
      },
      en: {
        city: 'Valley of Badr',
        year: '624 CE (2 AH)',
        event: 'Battle of Badr al-Kubra — The Day of Criterion',
        description: 'Standing 313 strong before a vastly larger force, the Valley of Badr witnessed divine aid and strategic consultation. Afterward, literate captives gained freedom by teaching Medinan children to read and write.',
        figures: 'Prophet Muhammad ﷺ, Hamzah RA, Hubab ibn al-Mundhir',
        kitabRef: 'Al-Bidayah wa an-Nihayah Part 4',
        qCat: 'Historical Atlas · Badr',
        qText: 'True victory is never measured by troop numbers alone, but by sincerity, counsel, and reverence for literacy.',
        qSrc: 'Qur’an 2:249 · Lessons of Badr'
      }
    },
    'al-quds-isra': {
      ar: {
        city: 'القدس (بيت المقدس)',
        year: '621م و637م',
        event: 'المسجد الأقصى: القبلة الأولى ومنطلق المعراج',
        description: 'أرض الأنبياء التي أُسري بالنبي ﷺ إليها قبل العروج إلى سدرة المنتهى وتلقي الصلوات الخمس. وبعد 16 عاماً تسلم الخليفة عمر بن الخطاب مفاتيحها بالعهدة العمرية الآمنة.',
        figures: 'النبي محمد ﷺ، الخليفة عمر بن الخطاب رضي الله عنه',
        kitabRef: 'البداية والنهاية القسم 3 والقسم 7',
        qCat: 'خريطة التاريخ · القدس',
        qText: 'بين المسجد الحرام والمسجد الأقصى يمتد رباط روحي يوحد رسالات الأنبياء جميعاً في التوحيد.',
        qSrc: 'سورة الإسراء: 1 · حدث الإسراء والمعراج'
      },
      en: {
        city: 'Jerusalem (Al-Quds)',
        year: '621 & 637 CE',
        event: 'Al-Aqsa Mosque: First Qiblah & Ascension Gateway',
        description: 'The sacred city of prophets where the Prophet ﷺ traveled on the Night Journey before ascending to Sidrat al-Muntaha. Sixteen years later, Caliph Umar RA received its keys under a covenant of peace.',
        figures: 'Prophet Muhammad ﷺ, Caliph Umar ibn al-Khattab RA',
        kitabRef: 'Al-Bidayah Part 3 & Part 7',
        qCat: 'Historical Atlas · Al-Quds',
        qText: 'Between Al-Masjid al-Haram and Al-Masjid al-Aqsa stretches a spiritual bond uniting all prophetic missions in monotheism.',
        qSrc: 'Qur’an 17:1 · The Night Journey & Ascension'
      }
    },
    'fathu-makkah': {
      ar: {
        city: 'فتح مكة وعرفات',
        year: '630–632م (8–10 هـ)',
        event: 'الفتح السلمي لمكة وخطبة حجة الوداع',
        description: 'دخل النبي ﷺ مكة مطأطئ الرأس شكراً لله وطهر الكعبة ومنح العفو العام («اذهبوا فأنتم الطلقاء»). وفي عرفات أرسى المساواة الإنسانية بلا تمييز بين عرق أو لون.',
        figures: 'النبي محمد ﷺ، بلال بن رباح، وأكثر من 100 ألف صحابي',
        kitabRef: 'السيرة النبوية والبداية والنهاية القسم 4–5',
        qCat: 'خريطة التاريخ · فتح مكة',
        qText: 'ذروة القوة أن تختار العفو والصفح وأنت في قمة التمكين والقدرة.',
        qSrc: 'قول النبي ﷺ يوم فتح مكة (8 هـ)'
      },
      en: {
        city: 'Liberation of Mecca & Arafat',
        year: '630–632 CE (8–10 AH)',
        event: 'Peaceful Opening of Mecca & Farewell Sermon',
        description: 'Entering Mecca in humble gratitude, the Prophet ﷺ cleared the Ka‘bah of idols and proclaimed general amnesty ("Go, you are free"). Two years later at Arafat, he declared universal human equality.',
        figures: 'Prophet Muhammad ﷺ, Bilal ibn Rabah RA, 100,000+ Companions',
        kitabRef: 'Sirah Nabawiyah & Al-Bidayah Part 4–5',
        qCat: 'Historical Atlas · Fathu Makkah',
        qText: 'True strength is shown not in vengeance, but in choosing mercy at the height of triumph.',
        qSrc: 'Prophetic Address on the Opening of Mecca (8 AH)'
      }
    },
    'damaskus': {
      ar: {
        city: 'دمشق',
        year: '661–750م (41–132 هـ)',
        event: 'عاصمة الأمويين والجامع الأموي الكبير',
        description: 'صارت دمشق حاضرة الخلافة من الأندلس إلى السند، وشهدت بناء الجامع الأموي وصك الدينار الإسلامي الأول، وفيها ألّف الإمام ابن كثير كتابه البداية والنهاية.',
        figures: 'الخليفة عمر بن عبد العزيز، الإمام ابن كثير',
        kitabRef: 'البداية والنهاية القسم 8–9',
        qCat: 'خريطة التاريخ · دمشق',
        qText: 'انثروا القمح على رؤوس الجبال لئلا يقال جاع طير في بلاد المسلمين.',
        qSrc: 'رسالة العدل للخليفة عمر بن عبد العزيز · دمشق'
      },
      en: {
        city: 'Damascus',
        year: '661–750 CE (41–132 AH)',
        event: 'Umayyad Capital & Umayyad Great Mosque',
        description: 'Damascus governed a realm spanning from Iberia to the Indus, hosting the Great Mosque and the first Islamic gold dinar. Centuries later, Imam Ibn Kathir authored Al-Bidayah wa an-Nihayah here.',
        figures: 'Caliph Umar ibn Abd al-Aziz, Imam Ibn Kathir',
        kitabRef: 'Al-Bidayah wa an-Nihayah Part 8–9',
        qCat: 'Historical Atlas · Damascus',
        qText: 'Scatter wheat across mountaintops lest it be said that even a bird went hungry in the lands of the Muslims.',
        qSrc: 'Edict of Justice by Caliph Umar ibn Abd al-Aziz · Damascus'
      }
    },
    'baghdad': {
      ar: {
        city: 'بغداد (مدينة السلام)',
        year: '762–1258م (145–656 هـ)',
        event: 'بيت الحكمة وذروة العصر الذهبي الإسلامي',
        description: 'صُممت دائريةً بوصفها مدينة السلام، واحتضنت بيت الحكمة للترجمة والفلك والرياضيات (الخوارزمي) والطب، ومجالس الأئمة أبي حنيفة والشافعي وأحمد بن حنبل.',
        figures: 'هارون الرشيد، الخوارزمي، الإمام أحمد، الإمام الغزالي',
        kitabRef: 'البداية والنهاية القسم 10–11',
        qCat: 'خريطة التاريخ · بغداد',
        qText: 'مداد العلماء والباحثين في بيت الحكمة أنار العالم لأجيال تفوق أعمار القصور التي احتوتهم.',
        qSrc: 'تأملات في العصر الذهبي ببغداد · أرياليل'
      },
      en: {
        city: 'Baghdad (City of Peace)',
        year: '762–1258 CE (145–656 AH)',
        event: 'House of Wisdom & Peak of the Islamic Golden Age',
        description: 'Designed as a circular City of Peace, Baghdad housed Bayt al-Hikmah—advancing algebra (al-Khwarizmi), astronomy, medicine, and great scholarly circles of Abu Hanifah, al-Shafi‘i, and Ahmad ibn Hanbal.',
        figures: 'Harun al-Rashid, al-Khwarizmi, Imam Ahmad, Imam al-Ghazali',
        kitabRef: 'Al-Bidayah wa an-Nihayah Part 10–11',
        qCat: 'Historical Atlas · Baghdad',
        qText: 'The ink of scholars in the House of Wisdom illuminated humanity far longer than the palaces that sheltered them.',
        qSrc: 'Reflections on Baghdad’s Golden Age · ارياليل'
      }
    },
    'kairo': {
      ar: {
        city: 'القاهرة والأزهر الشريف',
        year: '969–1517م (358–923 هـ)',
        event: 'قلعة العلم الأزهري والأيوبيون والمماليك',
        description: 'أضحت القاهرة قلب العلم والدفاع الإسلامي بعد سقوط بغداد. ومن الأزهر إلى مدارس قلاوون وقايتباي، وثّق الإمام ابن إياس وقائعها يوماً بيوم في بدائع الزهور.',
        figures: 'صلاح الدين الأيوبي، السلطان قطز، ابن حجر، ابن إياس',
        kitabRef: 'بدائع الزهور في وقائع الدهور القسم 1–5',
        qCat: 'خريطة التاريخ · القاهرة',
        qText: 'حين تزول الحصون الحجرية بتعاقب الدول، تبقى حلقات العلم في رحاب الأزهر مضيئة لأكثر من ألف عام.',
        qSrc: 'تراث القاهرة · بدائع الزهور'
      },
      en: {
        city: 'Cairo & Al-Azhar',
        year: '969–1517 CE (358–923 AH)',
        event: 'Citadel of Learning, Ayyubids & Mamluk Sultanate',
        description: 'Cairo became the scholarly and defensive heart of Islam after Baghdad. From Al-Azhar to the complexes of Qalawun and Qaitbay, Imam Ibn Iyas recorded its daily life in Bada’i az-Zuhur.',
        figures: 'Salahuddin al-Ayyubi, Sultan Qutuz, Ibn Hajar, Ibn Iyas',
        kitabRef: 'Bada’i az-Zuhur Part 1–5 Complete',
        qCat: 'Historical Atlas · Cairo',
        qText: 'Even as stone fortresses rise and fall with dynasties, circles of sacred learning at Al-Azhar remain lit for over a millennium.',
        qSrc: 'Chronicles of Cairo · Bada’i az-Zuhur'
      }
    },
    'qairawan': {
      ar: {
        city: 'القيروان وفاس',
        year: '670–859م',
        event: 'بوابة المغرب وجامعة القرويين',
        description: 'من جامع القيروان بتونس إلى جامعة القرويين بفاس التي أسستها فاطمة الفهرية عام 859م، شكّل المغرب العربي جسراً ذهبياً للمذهب المالكي والعلوم إلى أوروبا.',
        figures: 'عقبة بن نافع، فاطمة الفهرية، الإمام سحنون، ابن خلدون',
        kitabRef: 'البداية والنهاية القسم 8–10 وفقه المذهب المالكي',
        qCat: 'خريطة التاريخ · فاس والقيروان',
        qText: 'بمالها الموروث وإخلاصها أوقفت فاطمة الفهرية جامع القرويين — برهاناً على ريادة المرأة في بناء حضارة العلم.',
        qSrc: 'تاريخ جامعة القرويين (859م)'
      },
      en: {
        city: 'Kairouan & Fez',
        year: '670–859 CE',
        event: 'Gateway of the Maghrib & Al-Qarawiyyin University',
        description: 'From the Great Mosque of Kairouan in Tunisia to Al-Qarawiyyin University in Fez founded by Fatima al-Fihri in 859 CE, North Africa bridged Maliki jurisprudence and classical sciences to Europe.',
        figures: 'Uqbah ibn Nafi‘, Fatima al-Fihri, Imam Sahnun, Ibn Khaldun',
        kitabRef: 'Al-Bidayah Part 8–10 & Maliki Jurisprudence',
        qCat: 'Historical Atlas · Fez & Kairouan',
        qText: 'With her inheritance and sincere devotion, Fatima al-Fihri endowed Al-Qarawiyyin—proving women stand at the heart of Islamic scholarship.',
        qSrc: 'History of Al-Qarawiyyin University (859 CE)'
      }
    },
    'cordoba': {
      ar: {
        city: 'قرطبة وغرناطة (الأندلس)',
        year: '711–1492م',
        event: 'جوهرة الدنيا بالأندلس ومكتبة 400 ألف مجلد',
        description: 'على ضفاف الوادي الكبير تألقت قرطبة بشوارعها المضاءة ومكتبة الحكم الثاني الضخمة، ومن الأندلس انبثقت مؤلفات الزهراوي والقرطبي وابن رشد وقصر الحمراء.',
        figures: 'عبد الرحمن الداخل، الزهراوي، ابن رشد، الإمام القرطبي',
        kitabRef: 'البداية والنهاية لابن كثير القسم 9–11',
        qCat: 'خريطة التاريخ · الأندلس',
        qText: 'علّمت الأندلسُ العالمَ أن الإيمان الراسخ لا يخاصم جمال الفن والحدائق وعمق التفكير العلمي.',
        qSrc: 'تأملات في حضارة قرطبة وغرناطة · أرياليل'
      },
      en: {
        city: 'Cordoba & Granada (Andalusia)',
        year: '711–1492 CE',
        event: 'Ornament of the World & Library of 400,000 Volumes',
        description: 'Along the Guadalquivir, Cordoba shone with lamp-lit avenues, public hospitals, and al-Hakam II’s grand library. Andalusia produced al-Zahrawi’s surgical treatise, al-Qurtubi’s tafsir, and Granada’s Alhambra.',
        figures: 'Abd al-Rahman al-Dakhil, al-Zahrawi, Ibn Rushd, al-Qurtubi',
        kitabRef: 'Al-Bidayah wa an-Nihayah Part 9–11',
        qCat: 'Historical Atlas · Andalusia',
        qText: 'Andalusia taught the world that steadfast faith never stands at odds with artistic beauty, gardens, and intellectual depth.',
        qSrc: 'Reflections on Cordoba & Granada · ارياليل'
      }
    },
    'konstantinopel': {
      ar: {
        city: 'القسطنطينية (إسطنبول)',
        year: '1453م (857 هـ)',
        event: 'فتح محمد الفاتح والخلافة العثمانية',
        description: 'في الحادية والعشرين من عمره حقق السلطان محمد الفاتح البشارة النبوية، فغدت حاضرة القارتين مركزاً للعمارة والخط الإسلامي وخدمة الحرمين كما دوّن ابن إياس.',
        figures: 'السلطان محمد الفاتح، السلطان سليم الأول، معمار سنان',
        kitabRef: 'بدائع الزهور لابن إياس القسم 5',
        qCat: 'خريطة التاريخ · إسطنبول',
        qText: 'الرؤية العظيمة منذ الصغر، إذا اقترنت بالعلم والتهجد في جوف الليل، تفتح أصعب الحصون في التاريخ.',
        qSrc: 'البشارة النبوية وسيرة محمد الفاتح'
      },
      en: {
        city: 'Constantinople (Istanbul)',
        year: '1453 CE (857 AH)',
        event: 'Conquest of Mehmed the Conqueror & Ottoman Era',
        description: 'At twenty-one, Sultan Mehmed II fulfilled the prophetic glad tiding, transforming the two-continent capital into a center of Mimar Sinan’s architecture, calligraphy, and guardianship of the Two Holy Sanctuaries.',
        figures: 'Sultan Mehmed II, Sultan Selim I, Mimar Sinan',
        kitabRef: 'Bada’i az-Zuhur Part 5',
        qCat: 'Historical Atlas · Istanbul',
        qText: 'A grand vision nurtured in youth, paired with disciplined knowledge and night prayer, unlocks the hardest gates of history.',
        qSrc: 'Prophetic Glad Tiding & Legacy of Mehmed II'
      }
    },
    'madinah-malik': {
      ar: {
        city: 'المدينة المنورة (دار الهجرة)',
        year: '93–179 هـ',
        event: 'الإمام مالك بن أنس وكتاب الموطأ',
        description: 'بجوار منبر النبي ﷺ جمع الإمام مالك كتاب الموطأ على مدى أربعين عاماً، وبلور أصول عمل أهل المدينة التي قام عليها المذهب المالكي.',
        figures: 'الإمام مالك بن أنس، الإمام نافع',
        kitabRef: 'الفقه على المذاهب الأربعة القسم 1–6',
        qCat: 'رحلة العلم · الإمام مالك',
        qText: 'ليس العلم بكثرة الرواية، ولكن العلم نورٌ يقذفه الله في القلب.',
        qSrc: 'الإمام مالك بن أنس رحمه الله'
      },
      en: {
        city: 'Medina (Dar al-Hijrah)',
        year: '93–179 AH',
        event: 'Imam Malik ibn Anas & Kitab al-Muwatta’',
        description: 'Beside the Prophet’s pulpit ﷺ, Imam Malik compiled al-Muwatta’ over forty years and articulated the living practice of Medina forming the Maliki school.',
        figures: 'Imam Malik ibn Anas, Imam Nafi‘',
        kitabRef: 'Fiqh of the Four Schools Part 1–6',
        qCat: 'Scholarly Rihlah · Imam Malik',
        qText: 'True knowledge is not merely an abundance of narrations; it is a light Allah places within a pure heart.',
        qSrc: 'Imam Malik ibn Anas (rahimahullah)'
      }
    },
    'kufah-hanifah': {
      ar: {
        city: 'الكوفة وبغداد',
        year: '80–241 هـ',
        event: 'مدرسة الرأي للإمام أبي حنيفة ومسند الإمام أحمد',
        description: 'في الكوفة أسس الإمام أبو حنيفة مجلس الشورى الفقهي الرائد، وفي بغداد ثبت الإمام أحمد بن حنبل وصنّف المسند الجامع لأكثر من 27 ألف حديث.',
        figures: 'الإمام أبو حنيفة، أبو يوسف، الإمام أحمد بن حنبل',
        kitabRef: 'البداية والنهاية القسم 10 والفقه على المذاهب الأربعة',
        qCat: 'رحلة العلم · الكوفة وبغداد',
        qText: 'مع المحبرة إلى المقبرة — شعار الإمام أحمد في الوفاء لطلب العلم مدى الحياة.',
        qSrc: 'الإمام أحمد بن حنبل رحمه الله'
      },
      en: {
        city: 'Kufa & Baghdad',
        year: '80–241 AH',
        event: 'School of Reason (Abu Hanifah) & Musnad Ahmad',
        description: 'Kufa birthed Imam Abu Hanifah’s collaborative juristic council, while Baghdad witnessed Imam Ahmad ibn Hanbal’s steadfastness and compilation of over 27,000 hadiths in al-Musnad.',
        figures: 'Imam Abu Hanifah, Abu Yusuf, Imam Ahmad ibn Hanbal',
        kitabRef: 'Al-Bidayah Part 10 & Four Schools Fiqh',
        qCat: 'Scholarly Rihlah · Kufa & Baghdad',
        qText: 'With the inkpot to the grave—Imam Ahmad’s motto of lifelong devotion to seeking sacred knowledge.',
        qSrc: 'Imam Ahmad ibn Hanbal (rahimahullah)'
      }
    },
    'fustat-syafii': {
      ar: {
        city: 'الفسطاط (القاهرة القديمة)',
        year: '199–204 هـ',
        event: 'الإمام الشافعي والرسالة والمذهب الجديد',
        description: 'بعد أن تتلمذ على الإمام مالك وتلاميذ أبي حنيفة، استقر الإمام الشافعي في مصر فأتم علم أصول الفقه في كتابه «الرسالة» وأملى كتابه «الأم».',
        figures: 'الإمام محمد بن إدريس الشافعي، الربيع المرادي',
        kitabRef: 'الفقه على المذاهب الأربعة القسم 1–6',
        qCat: 'رحلة العلم · الإمام الشافعي',
        qText: 'من أراد الدنيا فعليه بالعلم، ومن أراد الآخرة فعليه بالعلم، ومن أرادهما معاً فعليه بالعلم.',
        qSrc: 'الإمام الشافعي رحمه الله'
      },
      en: {
        city: 'Fustat (Old Cairo)',
        year: '199–204 AH',
        event: 'Imam al-Shafi‘i, al-Risalah & The New School',
        description: 'After studying under Imam Malik in Medina and Abu Hanifah’s disciples in Iraq, Imam al-Shafi‘i settled in Egypt, perfecting legal theory in al-Risalah and dictating al-Umm.',
        figures: 'Imam Muhammad ibn Idris al-Shafi‘i, al-Rabi‘ al-Muradi',
        kitabRef: 'Fiqh of the Four Schools Part 1–6',
        qCat: 'Scholarly Rihlah · Imam al-Shafi‘i',
        qText: 'Whoever seeks this world needs knowledge; whoever seeks the Hereafter needs knowledge; and whoever seeks both needs knowledge.',
        qSrc: 'Imam al-Shafi‘i (rahimahullah)'
      }
    },
    'nishapur': {
      ar: {
        city: 'نيسابور (خراسان)',
        year: '206–505 هـ',
        event: 'الإمام مسلم والنظامية والإمام الغزالي',
        description: 'درة خراسان التي صنّف فيها الإمام مسلم صحيحه، ودرّس فيها إمام الحرمين الجويني، ونهل منها حجة الإسلام الغزالي قبل تأليف إحياء علوم الدين.',
        figures: 'الإمام مسلم، إمام الحرمين الجويني، الإمام الغزالي',
        kitabRef: 'البداية والنهاية لابن كثير القسم 11',
        qCat: 'رحلة العلم · نيسابور',
        qText: 'العلم بلا عمل جنون، والعمل بغير علم لا يكون.',
        qSrc: 'الإمام الغزالي رحمه الله · أيها الولد'
      },
      en: {
        city: 'Nishapur (Khurasan)',
        year: '206–505 AH',
        event: 'Imam Muslim, Nizamiyyah & Imam al-Ghazali',
        description: 'The jewel of Khurasan where Imam Muslim compiled Sahih Muslim, al-Juwayni taught, and Hujjat al-Islam al-Ghazali studied before authoring Ihya’ ‘Ulum al-Din.',
        figures: 'Imam Muslim, Imam al-Juwayni, Imam al-Ghazali',
        kitabRef: 'Al-Bidayah wa an-Nihayah Part 11',
        qCat: 'Scholarly Rihlah · Nishapur',
        qText: 'Knowledge without action is like a tree without fruit, and action without knowledge wanders in darkness.',
        qSrc: 'Imam al-Ghazali (rahimahullah) · Ayyuha al-Walad'
      }
    },
    'bukhara-samarkand': {
      ar: {
        city: 'بخارى وسمرقند',
        year: '194–428 هـ',
        event: 'الإمام البخاري وابن سينا ومرصد سمرقند',
        description: 'في قلب آسيا الوسطى وُلد الإمام البخاري الذي رحل آلاف الأميال لتحقيق الأسانيد، وابن سينا صاحب «القانون في الطب» الذي اعتمدته الدنيا قروناً.',
        figures: 'الإمام البخاري، الإمام الترمذي، ابن سينا، البيروني',
        kitabRef: 'البداية والنهاية لابن كثير القسم 11',
        qCat: 'رحلة العلم · بخارى',
        qText: 'الدقة العلمية وطهارة القلب تسيران معاً: كل حديث في صحيح البخاري سبقه تمحيص الإسناد وصلاة ركعتين.',
        qSrc: 'الإمام محمد بن إسماعيل البخاري رحمه الله'
      },
      en: {
        city: 'Bukhara & Samarkand',
        year: '194–428 AH',
        event: 'Imam al-Bukhari, Ibn Sina & Samarkand Observatory',
        description: 'Heart of Central Asia that produced Imam al-Bukhari—who traveled thousands of miles verifying every hadith chain—and Ibn Sina, whose Canon of Medicine guided medical science for centuries.',
        figures: 'Imam al-Bukhari, Imam al-Tirmidhi, Ibn Sina, al-Biruni',
        kitabRef: 'Al-Bidayah wa an-Nihayah Part 11',
        qCat: 'Scholarly Rihlah · Bukhara',
        qText: 'Scholarly rigor and purity of heart walk together: every hadith in Sahih al-Bukhari was weighed by chain verification and two units of prayer.',
        qSrc: 'Imam Muhammad ibn Isma‘il al-Bukhari (rahimahullah)'
      }
    },
    'hadramaut': {
      ar: {
        city: 'حضرموت واليمن',
        year: 'القرن 7–15م',
        event: 'موانئ الدعوة والعلم والملاحة في المحيط الهندي',
        description: 'أبحر العلماء والتجار والزهاد من حضرموت وسواحل جنوب الجزيرة مع الرياح الموسمية حاملين الأدب والفقه الشافعي وتقاليد العلم نحو الهند والأرخبيل.',
        figures: 'الدعاة والتجار الحضارم، علماء اليمن',
        kitabRef: 'الفقه على المذاهب الأربعة (المذهب الشافعي)',
        qCat: 'مسار الأرخبيل · حضرموت',
        qText: 'الدعوة التي تعبر المحيطات تُفتح بصدق المعاملة والقدوة الحسنة والحكمة والموعظة.',
        qSrc: 'سورة النحل: 125 · روح الدعوة البحرية'
      },
      en: {
        city: 'Hadhramaut & Yemen',
        year: '7th–15th Century CE',
        event: 'Ports of Da‘wah, Scholarship & Indian Ocean Voyages',
        description: 'Scholars, merchants, and spiritual teachers from Hadhramaut sailed the monsoon winds carrying ethics, Shafi‘i jurisprudence, and scholarly traditions to India and the Malay Archipelago.',
        figures: 'Hadhrami Scholars & Merchants, Yemeni Jurists',
        kitabRef: 'Fiqh of the Four Schools (Shafi‘i School)',
        qCat: 'Archipelago Route · Hadhramaut',
        qText: 'Da‘wah that crosses vast oceans always wins hearts through exemplary character, honest trade, and gentle wisdom.',
        qSrc: 'Qur’an 16:125 · Spirit of Maritime Da‘wah'
      }
    },
    'gujarat': {
      ar: {
        city: 'كوجرات ومليبار (الهند)',
        year: 'القرن 12–14م',
        event: 'مفترق التجارة وتلاقي الحضارات بالمحيط الهندي',
        description: 'شكلت موانئ كامباي في كوجرات وكاليكوت في مليبار محطات محورية للتجار المسلمين العرب والفرس والهنود قبل الإبحار عبر مضيق ملقا نحو جزر التوابل.',
        figures: 'التجار والعلماء بسواحل كوجرات ومليبار',
        kitabRef: 'تاريخ المحيط الهندي وبدائع الزهور القسم 4',
        qCat: 'مسار الأرخبيل · المحيط الهندي',
        qText: 'الأمانة في التجارة هي أبلغ خطبة تفتح قلوب الأمم والشعوب.',
        qSrc: 'سنن الترمذي · أخلاق التجارة الإسلامية'
      },
      en: {
        city: 'Gujarat & Malabar (India)',
        year: '12th–14th Century CE',
        event: 'Maritime Trade Crossroads & Cultural Exchange',
        description: 'Ports like Cambay in Gujarat and Calicut in Malabar served as vital hubs for Arab, Persian, and Indian Muslim merchants sailing onward through the Malacca Strait.',
        figures: 'Merchants & Scholars of Gujarat–Malabar Coasts',
        kitabRef: 'Indian Ocean Chronicles & Bada’i az-Zuhur Part 4',
        qCat: 'Archipelago Route · Indian Ocean',
        qText: 'Honesty in commerce is the most eloquent sermon that opens the hearts of diverse nations.',
        qSrc: 'Jami‘ al-Tirmidhi · Ethics of Muslim Trade'
      }
    },
    'samudra-pasai': {
      ar: {
        city: 'سامودرا باساي (آتشيه)',
        year: '1267م (665 هـ)',
        event: 'أول سلطنة إسلامية بالأرخبيل وشهادة ابن بطوطة',
        description: 'أسسها السلطان الملك الصالح، وازدهرت مركزاً لدراسة الفقه الشافعي حتى أعجب بها الرحالة ابن بطوطة عام 1345م لحب سلطانها لمجالس العلماء.',
        figures: 'السلطان الملك الصالح، الرحالة ابن بطوطة',
        kitabRef: 'الفقه الشافعي · الفقه على المذاهب الأربعة',
        qCat: 'مسار الأرخبيل · سامودرا باساي',
        qText: 'في «شرفة مكة» ترسخ الإسلام سلمياً عبر حلقات الفقه والتربية ومكارم الأخلاق.',
        qSrc: 'شهادة رحلة ابن بطوطة في سامودرا باساي (1345م)'
      },
      en: {
        city: 'Samudra Pasai (Aceh)',
        year: '1267 CE (665 AH)',
        event: 'First Islamic Sultanate in the Archipelago & Ibn Battuta’s Account',
        description: 'Founded by Sultan Malik al-Salih, Samudra Pasai flourished as a center of Shafi‘i learning admired by traveler Ibn Battuta in 1345 CE for its ruler’s devotion to scholars.',
        figures: 'Sultan Malik al-Salih, Ibn Battuta',
        kitabRef: 'Shafi‘i Jurisprudence · Four Schools Fiqh',
        qCat: 'Archipelago Route · Samudra Pasai',
        qText: 'In the Veranda of Mecca, Islam took root peacefully through circles of jurisprudence, education, and noble character.',
        qSrc: 'Account of Ibn Battuta’s Rihlah in Samudra Pasai (1345 CE)'
      }
    },
    'malaka': {
      ar: {
        city: 'سلطنة ملقا',
        year: '1400–1511م',
        event: 'مركز اللغة الملايوية-الجاوية ونشر الإسلام بجنوب شرق آسيا',
        description: 'جمعت سلطنة ملقا طرق التجارة العالمية وأنتجت تقليداً علمياً بالخط الجاوي في ترجمة كتب الفقه والتفسير والتصوف إلى اللغة الملايوية.',
        figures: 'السلطان منصور شاه، علماء بلاط ملقا',
        kitabRef: 'تراث الكتب التراثية في الأرخبيل',
        qCat: 'مسار الأرخبيل · ملقا',
        qText: 'وحّد الخط الجاوي ومؤلفات العلماء جزر الأرخبيل المتباعدة في لسان واحد للإيمان والحضارة.',
        qSrc: 'تراث الأدب الإسلامي في جنوب شرق آسيا · أرياليل'
      },
      en: {
        city: 'Sultanate of Malacca',
        year: '1400–1511 CE',
        event: 'Center of Malay-Jawi Literacy & Southeast Asian Islam',
        description: 'The Malacca Sultanate united maritime trade routes and cultivated a vibrant Jawi literary tradition, translating works of fiqh, tafsir, and spiritual ethics into Malay.',
        figures: 'Sultan Mansur Shah, Malaccan Court Scholars',
        kitabRef: 'Classical Archipelago Manuscript Tradition',
        qCat: 'Archipelago Route · Malacca',
        qText: 'Jawi script and scholarly treatises bound island nations separated by seas into a single language of faith and civilization.',
        qSrc: 'Southeast Asian Islamic Literary Heritage · ارياليل'
      }
    },
    'demak-walisongo': {
      ar: {
        city: 'دماك وجاوة (الأولياء التسعة)',
        year: '1478م',
        event: 'مسجد دماك الكبير والدعوة الثقافية لـ والي سونغو',
        description: 'غرس الأولياء التسعة التوحيد بحكمة ثقافية بالغة عبر المساجد ذات الأسقف المتدرجة والمدارس الدينية والرقي الاجتماعي مع حفظ التراث المحلي الأصيل.',
        figures: 'رادين فتاح، سونان أمبيل، سونان كاليجاغا، سونان قدوس',
        kitabRef: 'السيرة النبوية وفقه الدعوة',
        qCat: 'مسار الأرخبيل · والي سونغو',
        qText: 'على خطى والي سونغو، أعمق الدعوة ما يخاطب الثقافة بالرحمة وينيرها بالتوحيد.',
        qSrc: 'مسند أحمد · منهج الدعوة الثقافية بالأرخبيل'
      },
      en: {
        city: 'Demak & Java (Walisongo)',
        year: '1478 CE',
        event: 'Great Mosque of Demak & Walisongo Cultural Da‘wah',
        description: 'The Walisongo planted pure monotheism with profound cultural wisdom—blending tiered-roof mosque architecture, pesantren learning, and social grace without erasing local heritage.',
        figures: 'Raden Patah, Sunan Ampel, Sunan Kalijaga, Sunan Kudus',
        kitabRef: 'Sirah Nabawiyah & Jurisprudence of Da‘wah',
        qCat: 'Archipelago Route · Walisongo',
        qText: 'Following the Walisongo, the deepest da‘wah greets local culture with compassion and illuminates it with tawhid.',
        qSrc: 'Musnad Ahmad · Principle of Archipelago Cultural Da‘wah'
      }
    }
  };

  const TIMELINE_I18N = {
    'era-badai-penciptaan': {
      ar: {
        years: 'بدء الخلق – ما بعد الطوفان (قبل 571م)',
        title: 'بدء المخلوقات وقصص آدم وإدريس ونوح عليهم السلام',
        summary: 'مفتتح حوليات بدائع الزهور لابن إياس قبل عام 571م: ذكر خلق العرش والسموات والأرض والبحار وعجائب النيل، وهبوط آدم عليه السلام، ورسالة شيث وإدريس، ثم نجاة المؤمنين في سفينة نوح عليه السلام.',
        highlights: ['بدء خلق السموات والأرض والبحار وأخبار النيل', 'قصة آدم وشيث وأول من خطّ بالقلم ونظر في النجوم إدريس عليه السلام', 'الطوفان العظيم وتوزع ذرية البشرية بعد نوح عليه السلام'],
        kitabRef: 'بدائع الزهور في وقائع الدهور — المقدمة',
        qCat: 'الخط الزمني · بدائع الزهور (قبل 571م)',
        qText: 'يبدأ تاريخ البشرية في بدائع الزهور بتكريم الإنسان بالعلم والأمانة منذ عهد آدم وإدريس عليهما السلام.',
        qSrc: 'سورة الإسراء: 70 · مفتتح بدائع الزهور لابن إياس'
      },
      en: {
        years: 'Creation – Post-Deluge (Pre-571 CE)',
        title: 'Creation of the Cosmos, Prophet Adam & Noah’s Deluge',
        summary: 'Opening chapters of Ibn Iyas’s Bada’i az-Zuhur prior to 571 CE: the creation of the Throne, heavens, earth, oceans, and the Nile; Prophet Adam, Seth, and Idris (pioneer of writing and astronomy); and the salvation of the faithful aboard Noah’s Ark.',
        highlights: ['Creation of heavens, seas & classical marvels of the Nile', 'Prophets Adam, Seth & Idris (first to write with the reed pen)', 'Noah’s Ark and the post-Deluge dispersal of nations'],
        kitabRef: 'Bada’i az-Zuhur · Introduction',
        qCat: 'Timeline · Bada’i az-Zuhur (Pre-571 CE)',
        qText: 'Human history in Bada’i az-Zuhur opens with the dignity of knowledge and stewardship entrusted since Adam and Idris.',
        qSrc: 'Qur’an 17:70 · Opening of Bada’i az-Zuhur — Ibn Iyas'
      }
    },
    'era-badai-mesir-kuno': {
      ar: {
        years: 'نحو 3000 – 1200 ق.م (قبل 571م)',
        title: 'ملوك مصر القدماء والأهرام وقصص إبراهيم ويوسف وموسى',
        summary: 'يسجل ابن إياس أخبار ملوك مصر الأوائل كالنقراوس وسوريد باني الأهرام ومصرايم بعد الطوفان، ثم هجرة إبراهيم وسارة وهاجر، وإدارة يوسف الصديق لخزائن القمح والفيوم، ورسالة موسى وهارون أمام فرعون.',
        highlights: ['أخبار ملوك مصر الأوائل وبناء الأهرام ومدينة منف العتيقة', 'هجرة إبراهيم وهاجر وإدارة يوسف عليه السلام لأزمة القحط في عهد الريان', 'دعوة موسى وهارون عليهما السلام ومواجهة طغيان فرعون'],
        kitabRef: 'بدائع الزهور القسم الأول (البداية)',
        qCat: 'الخط الزمني · مصر القديمة في بدائع الزهور',
        qText: 'من خزائن يوسف بالفيوم إلى ثبات موسى، تُعلّمنا أرض مصر أن العدل هو عماد بقاء العمران.',
        qSrc: 'سورة يوسف: 99 · بدائع الزهور القسم الأول — ابن إياس'
      },
      en: {
        years: 'c. 3000 – 1200 BCE (Pre-571 CE)',
        title: 'Ancient Egypt, Giza Pyramids & Prophets Abraham–Moses',
        summary: 'Ibn Iyas chronicles Egypt’s earliest kings (Naqrawus, Surid builder of the Pyramids before the flood, and Misraim), the sojourn of Abraham, Sarah, and Hagar, Prophet Joseph’s granary and Fayyum irrigation under King al-Rayyan, through Moses and Aaron confronting Pharaoh.',
        highlights: ['Early Egyptian kings Naqrawus, Surid, Pyramids & ancient Memphis', 'Prophet Abraham–Hagar and Joseph’s famine governance in Fayyum', 'Mission of Moses and Aaron against Pharaonic tyranny'],
        kitabRef: 'Bada’i az-Zuhur Part 1 (Beginning)',
        qCat: 'Timeline · Ancient Egypt in Bada’i az-Zuhur',
        qText: 'From Joseph’s granaries to Moses’s resolve, Egypt’s ancient chronicle teaches that justice upholds every civilization.',
        qSrc: 'Qur’an 12:99 · Bada’i az-Zuhur Part 1 — Ibn Iyas'
      }
    },
    'era-badai-pra-fil': {
      ar: {
        years: 'القرن 10 ق.م – 570م (قبل 571م)',
        title: 'داود وسليمان وذو القرنين وعيسى وما قبل عام الفيل',
        summary: 'تغطي صفحات بدائع الزهور تاريخ القرون السابقة لعام 571م: ملك داود وسليمان وبناء بيت المقدس، وحكمة لقمان، وذو القرنين وتأسيس الإسكندرية ومنارتها، وقصص أهل الكهف وأصحاب الأخدود وميلاد عيسى عليه السلام وصولاً إلى ما قبل عام الفيل.',
        highlights: ['ملك داود وسليمان عليهما السلام وحكمة لقمان الحكيم', 'ذو القرنين وتأسيس الإسكندرية ومنارة فاروس وقصة أهل الكهف', 'ميلاد عيسى عليه السلام وأصحاب الأخدود وأحداث ما قبل عام الفيل (570م)'],
        kitabRef: 'بدائع الزهور القسم الأول (البداية)',
        qCat: 'الخط الزمني · حقبة ما قبل عام الفيل (قبل 571م)',
        qText: 'قبل فجر النبوة عام 571م، تؤكد قصص ذي القرنين وأهل الكهف وعيسى في بدائع الزهور أن كل ملك دنيوي زائل أمام وعد الله الحق.',
        qSrc: 'سورة الكهف: 98 · بدائع الزهور القسم الأول — ابن إياس'
      },
      en: {
        years: '10th c. BCE – 570 CE (Pre-571 CE)',
        title: 'Solomon, Alexandria, Prophet Jesus & Pre-Year of the Elephant',
        summary: 'Tracing world history leading up to 571 CE in Bada’i az-Zuhur: the just reigns of David and Solomon, Luqman’s wisdom, Dhul-Qarnayn and the founding of Alexandria with its Pharos Lighthouse, the Companions of the Cave, People of the Trench, birth of Prophet Jesus, through events preceding 570 CE.',
        highlights: ['Reigns of Prophets David & Solomon and Luqman’s wisdom', 'Dhul-Qarnayn, founding of Alexandria, Pharos Lighthouse & Ashab al-Kahf', 'Birth of Prophet Jesus, People of the Trench & pre-Year of the Elephant'],
        kitabRef: 'Bada’i az-Zuhur Part 1 (Beginning)',
        qCat: 'Timeline · Pre-571 CE Era in Bada’i az-Zuhur',
        qText: 'Before the dawn of 571 CE, the chronicles of Dhul-Qarnayn, the Cave Dwellers, and Jesus remind us every kingdom yields to God’s promise.',
        qSrc: 'Qur’an 18:98 · Bada’i az-Zuhur Part 1 — Ibn Iyas'
      }
    },
    'era-kenabian': {
      ar: {
        years: '610 – 632م · 13 ق.هـ – 11 هـ',
        title: 'عصر النبوة والسيرة الشريفة',
        summary: 'انبثاق الرسالة الخاتمة في مكة، ونزول القرآن منجماً خلال 23 عاماً، والهجرة إلى المدينة، ووضع صحيفة المدينة حتى إتمام الدين في حجة الوداع.',
        highlights: ['الوحي الأول في غار حراء (610م) وترسيخ التوحيد', 'الهجرة إلى المدينة (1 هـ) وتأسيس المسجد النبوي', 'فتح مكة السلمي دون إراقة دماء (8 هـ)'],
        kitabRef: 'السيرة النبوية والبداية والنهاية القسم 3–5',
        qCat: 'الخط الزمني · عصر النبوة',
        qText: 'إنما بعثت لأتمم صالح الأخلاق.',
        qSrc: 'مسند أحمد والأدب المفرد للبخاري'
      },
      en: {
        years: '610 – 632 CE · 13 BH – 11 AH',
        title: 'The Prophetic Era & Sacred Sirah',
        summary: 'Dawn of the final message in Mecca, gradual revelation of the Qur’an over 23 years, Migration to Medina, drafting of the Constitution of Medina, through the Farewell Pilgrimage.',
        highlights: ['First revelation in Cave Hira (610 CE) & foundations of tawhid', 'Migration to Medina (1 AH) & founding of the Prophet’s Mosque', 'Peaceful opening of Mecca without bloodshed (8 AH)'],
        kitabRef: 'Sirah Nabawiyah & Al-Bidayah Part 3–5',
        qCat: 'Timeline · Prophetic Era',
        qText: 'Indeed, I have only been sent to perfect noble moral character.',
        qSrc: 'Musnad Ahmad & Al-Bukhari in al-Adab al-Mufrad'
      }
    },
    'era-khulafa': {
      ar: {
        years: '632 – 661م · 11 – 40 هـ',
        title: 'عصر الخلفاء الراشدين',
        summary: 'عهد الخلفاء الأربعة (أبو بكر وعمر وعثمان وعلي رضي الله عنهم) الذين جمعوا المصحف الشريف، ونظموا دواوين العدل، وفتحوا الشام ومصر وفارس.',
        highlights: ['جمع القرآن (أبو بكر) وتوحيد المصحف العثماني', 'تأسيس التقويم الهجري وبيت المال (عمر بن الخطاب)', 'فتح دمشق والقدس ومصر وفارس'],
        kitabRef: 'البداية والنهاية لابن كثير القسم 6–7',
        qCat: 'الخط الزمني · الخلفاء الراشدون',
        qText: 'حاسبوا أنفسكم قبل أن تحاسبوا، وزنوا أعمالكم قبل أن توزن عليكم.',
        qSrc: 'الخليفة عمر بن الخطاب رضي الله عنه'
      },
      en: {
        years: '632 – 661 CE · 11 – 40 AH',
        title: 'The Rightly Guided Caliphs',
        summary: 'Leadership of the four great companions (Abu Bakr, Umar, Uthman, Ali RA) who preserved the Qur’an in unified codex form, built just governance, and carried Islam from Persia to Egypt.',
        highlights: ['Codification of the Qur’an (Abu Bakr) & Uthmanic Mushaf', 'Hijri calendar & public treasury (Umar ibn al-Khattab)', 'Opening of Damascus, Al-Quds, Egypt, and Persia'],
        kitabRef: 'Al-Bidayah wa an-Nihayah Part 6–7',
        qCat: 'Timeline · Rightly Guided Caliphs',
        qText: 'Hold yourselves to account before you are held to account, and weigh your deeds before they are weighed.',
        qSrc: 'Caliph Umar ibn al-Khattab RA'
      }
    },
    'era-umayyah': {
      ar: {
        years: '661 – 750م · 41 – 132 هـ',
        title: 'الدولة الأموية والأندلس',
        summary: 'أوسع امتداد جغرافي في العصور الوسطى من أيبيريا إلى آسيا الوسطى، وعمارة قبة الصخرة والجامع الأموي، وإصلاحات الخليفة العادل عمر بن عبد العزيز.',
        highlights: ['فتح الأندلس (711م) والامتداد إلى ما وراء النهر', 'تعريب الدواوين وصك الدينار الإسلامي الأول', 'العدالة الاجتماعية وتدوين الحديث بأمر عمر بن عبد العزيز'],
        kitabRef: 'البداية والنهاية لابن كثير القسم 8–9',
        qCat: 'الخط الزمني · الدولة الأموية',
        qText: 'إن الله بعث محمداً ﷺ هادياً ولم يبعثه جابياً.',
        qSrc: 'الخليفة عمر بن عبد العزيز رحمه الله'
      },
      en: {
        years: '661 – 750 CE · 41 – 132 AH',
        title: 'Umayyad Dynasty & Andalusia',
        summary: 'Greatest medieval geographic span from Iberia to Central Asia, marked by architectural landmarks like the Dome of the Rock and Damascus Mosque, and Caliph Umar II’s just reforms.',
        highlights: ['Opening of Andalusia (711 CE) & Transoxiana expansion', 'Administrative standardization & first Islamic gold dinar', 'Social justice & official hadith compilation under Umar II'],
        kitabRef: 'Al-Bidayah wa an-Nihayah Part 8–9',
        qCat: 'Timeline · Umayyad Dynasty',
        qText: 'Indeed, Allah sent Muhammad ﷺ as a guide, not as a tax collector.',
        qSrc: 'Caliph Umar ibn Abd al-Aziz'
      }
    },
    'era-abbasiyah': {
      ar: {
        years: '750 – 1258م · 132 – 656 هـ',
        title: 'العصر الذهبي العباسي',
        summary: 'ذروة الازدهار العلمي في بغداد وسمرقند والقاهرة: بيت الحكمة، وأئمة المذاهب الأربعة، وتدوين الكتب الستة، وإنجازات الجبر والبصريات والطب.',
        highlights: ['بيت الحكمة وتأسيس علم الجبر (الخوارزمي)', 'تدوين المذاهب الأربعة والصحيحين للبخاري ومسلم', 'طب ابن سينا وبصريات ابن الهيثم وجامعة القرويين'],
        kitabRef: 'البداية القسم 10–11 والفقه على المذاهب الأربعة',
        qCat: 'الخط الزمني · العصر الذهبي',
        qText: 'الباحث عن الحق لا يكتفي بالنظر في كتب المتقدمين، بل يمتحنها بالبرهان والتجربة الدقيقة.',
        qSrc: 'الحسن بن الهيثم (رائد علم البصريات · القرن 5 هـ)'
      },
      en: {
        years: '750 – 1258 CE · 132 – 656 AH',
        title: 'Abbasid Golden Age',
        summary: 'Zenith of scholarship in Baghdad, Samarkand, and Cairo: Bayt al-Hikmah, emergence of the four Sunni schools of law, compilation of Kutub al-Sittah, and breakthroughs in algebra, optics, and medicine.',
        highlights: ['House of Wisdom & birth of algebra under al-Khwarizmi', 'Codification of Four Fiqh Schools & Sahih Bukhari–Muslim', 'Ibn Sina’s medicine, Ibn al-Haytham’s optics & al-Qarawiyyin'],
        kitabRef: 'Al-Bidayah Part 10–11 & Four Schools Fiqh',
        qCat: 'Timeline · Golden Age',
        qText: 'The seeker of truth does not merely accept earlier writings, but tests them with proof and careful experiment.',
        qSrc: 'Ibn al-Haytham (Father of Modern Optics · 5th c. AH)'
      }
    },
    'era-mamluk': {
      ar: {
        years: '1171 – 1517م · 567 – 923 هـ',
        title: 'الأيوبيون وسلطنة المماليك',
        summary: 'حقبة إنقاذ الحضارة الإسلامية؛ حيث حرر صلاح الدين القدس، وانتصر قطز في عين جالوت، وغدت القاهرة حاضرة المدارس والموسوعات الكبرى.',
        highlights: ['تحرير بيت المقدس (1187م) ومعركة عين جالوت (1260م)', 'مصنفات ابن كثير وابن حجر والسيوطي وابن خلدون', 'التوثيق اليومي الكامل في بدائع الزهور لابن إياس'],
        kitabRef: 'بدائع الزهور في وقائع الدهور القسم 1–5',
        qCat: 'الخط الزمني · الأيوبيون والمماليك',
        qText: 'النصر يُصنع أولاً في مجالس العلم ونقاء القلوب قبل أن يُكتب في ميادين القتال.',
        qSrc: 'تأملات في عصر صلاح الدين والمماليك'
      },
      en: {
        years: '1171 – 1517 CE · 567 – 923 AH',
        title: 'Ayyubids & Mamluk Sultanate',
        summary: 'Era that safeguarded Islamic civilization from the Crusades and Mongol invasions: Salahuddin liberated Jerusalem, Sultan Qutuz triumphed at Ain Jalut, and Cairo flourished with madrasas and encyclopedias.',
        highlights: ['Liberation of Jerusalem (1187 CE) & Battle of Ain Jalut (1260 CE)', 'Monumental works by Ibn Kathir, Ibn Hajar, al-Suyuti & Ibn Khaldun', 'Complete eyewitness chronicle in Bada’i az-Zuhur by Ibn Iyas'],
        kitabRef: 'Bada’i az-Zuhur Part 1–5 Complete',
        qCat: 'Timeline · Ayyubids & Mamluks',
        qText: 'Historic victories are always forged first in circles of learning and purity of heart before they are written on battlefields.',
        qSrc: 'Reflections on the Era of Salahuddin & the Mamluks'
      }
    },
    'era-utsmani-nusantara': {
      ar: {
        years: '1267 – 1924م · القرن 7–14 هـ',
        title: 'العثمانيون وسلطنات الأرخبيل',
        summary: 'من فتح القسطنطينية وخدمة الحرمين إلى ازدهار سلطنات باساي وآتشيه وملقا ودماك التي نشرت الإسلام سلماً في أرجاء الأرخبيل الإندونيسي.',
        highlights: ['فتح القسطنطينية (1453م) والتحول بمصر (1517م)', 'سلطنات سامودرا باساي وآتشيه ودماك وتيرناتي وغوا', 'شبكة علماء الحرمين والأرخبيل (الرانيري والسنكيلي والبنجري)'],
        kitabRef: 'بدائع الزهور القسم 5 والفقه على المذاهب الأربعة',
        qCat: 'الخط الزمني · العثمانيون والأرخبيل',
        qText: 'من ضفاف البوسفور إلى جزر الأرخبيل، يجمع التوحيد القلوب مع حفظ جمال كل لسان وثقافة.',
        qSrc: 'تراث العثمانيين والأرخبيل · أرياليل'
      },
      en: {
        years: '1267 – 1924 CE · 7th–14th c. AH',
        title: 'Ottoman Empire & Archipelago Sultanates',
        summary: 'From the conquest of Constantinople and stewardship of the Two Sanctuaries to the rise of Samudra Pasai, Aceh, Malacca, and Demak spreading Islam peacefully across the Indonesian Archipelago.',
        highlights: ['Conquest of Constantinople (1453 CE) & Egypt transition (1517 CE)', 'Sultanates of Samudra Pasai, Aceh, Demak, Ternate & Gowa', 'Haramain–Archipelago scholarly networks (al-Raniri, al-Singkili, al-Banjari)'],
        kitabRef: 'Bada’i az-Zuhur Part 5 & Four Schools Fiqh',
        qCat: 'Timeline · Ottomans & Archipelago',
        qText: 'From the shores of the Bosphorus to the Indonesian islands, tawhid unites hearts while honoring the beauty of every culture.',
        qSrc: 'Ottoman & Archipelago Heritage · ارياليل'
      }
    }
  };

  const KITAB_I18N = {
    'al-bidayah': {
      ar: {
        title: 'البداية والنهاية',
        category: 'التاريخ الكوني والسيرة النبوية',
        totalVolumesLabel: '11 قسماً كاملاً',
        author: 'الإمام الحافظ ابن كثير الدمشقي (701–774 هـ)',
        description: 'موسوعة التأريخ الإسلامي الكبرى من بدء الخلق وقصص الأنبياء والسيرة النبوية إلى الخلفاء الراشدين والدول الإسلامية حتى أحداث الفتن وأخبار الملاحم — متاحة في كتاب إلكتروني ثلاثي اللغات.',
        qCat: 'البداية والنهاية',
        qText: 'ليس التاريخ مجرد أرقام أعوام تمضي، بل مرآة للعبرة ليرى أولو الألباب سنن الله في كل عصر.',
        qSrc: 'من مقدمة البداية والنهاية — الإمام ابن كثير'
      },
      en: {
        title: 'Al-Bidayah wa an-Nihayah',
        category: 'Universal History & Sirah',
        totalVolumesLabel: '11 Complete Parts',
        author: 'Al-Imam al-Hafiz Ibn Kathir al-Dimashqi (701–774 AH)',
        description: 'Monumental Islamic historiography spanning from creation, tales of the prophets, and the Prophetic Sirah through the Rightly Guided Caliphs, Umayyads, Abbasids, and end-time chronicles—available in trilingual Arabic, Indonesian & English.',
        qCat: 'Al-Bidayah wa an-Nihayah',
        qText: 'History is not a mere parade of passing years, but a mirror of wisdom so people of insight witness divine laws unfolding in every age.',
        qSrc: 'From the Introduction of Al-Bidayah — Imam Ibn Kathir'
      }
    },
    'badai-az-zuhur': {
      ar: {
        title: 'بدائع الزهور في وقائع الدهور',
        category: 'تاريخ مصر والمماليك والعثمانيين',
        totalVolumesLabel: '7 أقسام كاملة (المقدمة – القسم 5)',
        author: 'الإمام محمد بن أحمد بن إياس الحنفي (852–930 هـ)',
        description: 'أشمل سجل تاريخي يومي لحضارة مصر والقاهرة الإسلامية من العصر القديم والفتوحات حتى نهاية سلطنة المماليك وبداية الحكم العثماني، مدوناً بشهادة عيان دقيقة.',
        qCat: 'بدائع الزهور في وقائع الدهور',
        qText: 'تتعاقب العروش والدول في دوران الزمن، ويبقى أثر العلم النافع والعمل الصالح عطراً عبر القرون.',
        qSrc: 'تأملات من بدائع الزهور — الإمام ابن إياس'
      },
      en: {
        title: 'Bada’i az-Zuhur fi Waqa’i ad-Duhur',
        category: 'Chronicles of Egypt, Mamluks & Ottomans',
        totalVolumesLabel: '7 Complete Parts (Intro – Part 5)',
        author: 'Imam Muhammad ibn Ahmad ibn Iyas al-Hanafi (852–930 AH)',
        description: 'The premier eyewitness chronicle of Islamic Egypt and Cairo, spanning ancient history, early Islamic rule, Ayyubids, Mamluk sultans, and the 1517 CE Ottoman transition in rich day-by-day detail.',
        qCat: 'Bada’i az-Zuhur fi Waqa’i ad-Duhur',
        qText: 'Thrones and dynasties alternate across the turning ages, yet beneficial knowledge and righteous deeds remain fragrant across centuries.',
        qSrc: 'Reflections from Bada’i az-Zuhur — Imam Ibn Iyas'
      }
    },
    'fikih-empat-madzhab': {
      ar: {
        title: 'الفقه على المذاهب الأربعة',
        category: 'الفقه المقارن (الحنفي، المالكي، الشافعي، الحنبلي)',
        totalVolumesLabel: '6 أقسام كاملة',
        author: 'الشيخ عبد الرحمن الجزيري (1299–1360 هـ)',
        description: 'موسوعة الفقه المقارن المعتمدة التي تعرض أحكام الطهارة والصلاة والزكاة والصيام والحج والمعاملات والنكاح والجنايات وفق أئمة المذاهب الأربعة مع رسوم توضيحية عملية.',
        qCat: 'الفقه على المذاهب الأربعة',
        qText: 'من يرد الله به خيراً يفقهه في الدين — فالفقه فهمٌ حي لمراد الله في رحمة العباد.',
        qSrc: 'متفق عليه · الفقه على المذاهب الأربعة'
      },
      en: {
        title: 'Fiqh of the Four Madhabs',
        category: 'Comparative Fiqh (Hanafi, Maliki, Shafi‘i, Hanbali)',
        totalVolumesLabel: '6 Complete Parts',
        author: 'Shaykh Abd al-Rahman al-Jaziri (1299–1360 AH)',
        description: 'Authoritative comparative jurisprudence covering purification, prayer, zakat, fasting, pilgrimage, commerce, marriage, and judicial rulings across all four Sunni schools—complete with step-by-step diagrams.',
        qCat: 'Fiqh of the Four Madhabs',
        qText: 'Whomever Allah intends good for, He grants deep understanding of the religion.',
        qSrc: 'Sahih al-Bukhari & Muslim · Al-Jaziri’s Four Schools Fiqh'
      }
    },
    'sirah-nabawiyah': {
      ar: {
        title: 'السيرة النبوية الكاملة',
        category: 'السيرة العطرة والشمائل المحمدية ﷺ',
        totalVolumesLabel: 'طبعة كاملة شاملة',
        author: 'تراث السيرة النبوية الشريفة ﷺ',
        description: 'عرض متكامل لمسيرة النبي محمد ﷺ منذ النسب الطاهر ومولد عام الفيل والبعثة والهجرة وبناء المجتمع المدني حتى حجة الوداع ووفاته ﷺ.',
        qCat: 'السيرة النبوية',
        qText: 'وما أرسلناك إلا رحمة للعالمين — سيرة تضيء كل عصر بالرحمة والعدل ومكارم الأخلاق.',
        qSrc: 'سورة الأنبياء: 107 · السيرة النبوية الكاملة'
      },
      en: {
        title: 'Complete Sirah Nabawiyah',
        category: 'Prophetic Biography & Noble Character ﷺ',
        totalVolumesLabel: '1 Complete Comprehensive Edition',
        author: 'Sacred Biography of Prophet Muhammad ﷺ',
        description: 'A complete chronological portrait of Prophet Muhammad ﷺ from noble lineage, early Makkah, revelation, Hijrah, the Medinan community, through the Farewell Pilgrimage.',
        qCat: 'Complete Sirah Nabawiyah',
        qText: 'And We have not sent you except as a mercy to the worlds—a biography illuminating every age with compassion and justice.',
        qSrc: 'Qur’an 21:107 · Complete Sirah Nabawiyah'
      }
    }
  };

  const PEMAHAMAN_I18N = {
    'aqidah': {
      ar: {
        title: 'العقيدة وعلم التوحيد',
        shortDesc: 'أسس الإيمان ومعرفة الله تعالى',
        intro: 'العقيدة هي الرابطة القلبية الراسخة المستمدة من الوحي الصحيح من الكتاب والسنة، وبها يتحرر الإنسان من عبودية المخلوقين إلى طمأنينة الإيمان بالخالق.',
        pillars: [
          { name: 'توحيد الربوبية والألوهية', desc: 'الإيمان بأن الله وحده الخالق المدبر، وإفراده سبحانه بجميع أنواع العبادة والدعاء والمحبة والتوكل.' },
          { name: 'توحيد الأسماء والصفات', desc: 'معرفة الله بأسمائه الحسنى وصفاته العلا إثباتاً بلا تشبيه ولا تعطيل.' },
          { name: 'أركان الإيمان الستة', desc: 'الإيمان بالله وملائكته وكتبه ورسله واليوم الآخر والقدر خيره وشره.' },
          { name: 'منهج الوسطية لأهل السنة', desc: 'التوازن بين النص الصحيح والعقل السليم بعيداً عن الغلو والتفريط.' }
        ],
        qCat: 'علوم الإسلام · العقيدة',
        qText: 'ألا بذكر الله تطمئن القلوب — فالروح خُلقت لتعرف خالقها وتأنس بقربه.',
        qSrc: 'سورة الرعد: 28 · جوهر العقيدة والتوحيد'
      },
      en: {
        title: 'Aqidah & Science of Tawhid',
        shortDesc: 'Foundations of faith & knowing Allah',
        intro: 'Aqidah is the bedrock creed anchored in the Qur’an and authentic Sunnah—liberating human conscience from servitude to creation and nurturing deep inner serenity (thuma’ninah).',
        pillars: [
          { name: 'Tawhid al-Rububiyah & Uluhiyah', desc: 'Affirming Allah as the sole Creator and Sustainer while dedicating all worship, supplication, love, and reliance exclusively to Him.' },
          { name: 'Tawhid al-Asma’ wa al-Sifat', desc: 'Knowing Allah through His Most Beautiful Names and lofty attributes without likening Him to creation or denying their reality.' },
          { name: 'Six Pillars of Faith', desc: 'Belief in Allah, His angels, revealed books, messengers, the Last Day, and divine decree—inspiring patience and gratitude.' },
          { name: 'Balanced Wasatiyyah Methodology', desc: 'Harmonizing revealed scripture with sound intellect, steering clear of extremism and negligence alike.' }
        ],
        qCat: 'Islamic Disciplines · Aqidah',
        qText: 'Unquestionably, by the remembrance of Allah hearts find rest—for the soul was created to know and lean upon its Creator.',
        qSrc: 'Qur’an 13:28 · Essence of Aqidah & Tawhid'
      }
    },
    'quran': {
      ar: {
        title: 'علوم القرآن والتفسير',
        shortDesc: 'علم الوحي وأسباب النزول ومناهج التفسير',
        intro: 'علوم القرآن هي البوابة العلمية لفهم كلام الله فهماً متكاملاً: من المكي والمدني وأسباب النزول إلى مناهج التفسير بالمأثور عند الطبري وابن كثير.',
        pillars: [
          { name: 'المكي والمدني', desc: 'السور المكية ترسخ التوحيد واليوم الآخر، والمدنية تفصل شرائع العبادات والمعاملات وبناء المجتمع.' },
          { name: 'أسباب النزول', desc: 'معرفة السياق التاريخي لنزول الآيات مع القاعدة الأصولية: العبرة بعموم اللفظ لا بخصوص السبب.' },
          { name: 'التفسير بالمأثور وبالرأي', desc: 'تفسير القرآن بالقرآن والسنة وأقوال الصحابة مثل تفسير ابن كثير، مع مراعاة البيان اللغوي والمقاصد.' },
          { name: 'التدبر في الحياة', desc: 'الغاية الكبرى من التلاوة هي التدبر الحي الذي يثمر عملاً صالحاً وخلقاً رفيعاً.' }
        ],
        qCat: 'علوم الإسلام · علوم القرآن',
        qText: 'كتاب أنزلناه إليك مبارك ليدبروا آياته وليتذكر أولو الألباب.',
        qSrc: 'سورة ص: 29 · علوم القرآن والتفسير'
      },
      en: {
        title: '‘Ulum al-Qur’an & Tafsir',
        shortDesc: 'Sciences of revelation, context & exegesis',
        intro: '‘Ulum al-Qur’an opens the scholarly gateway to understanding Allah’s Word—from Makkan and Madinan revelations and historical occasions to classical exegesis by al-Tabari and Ibn Kathir.',
        pillars: [
          { name: 'Makkan & Madinan Chapters', desc: 'Makkan chapters anchor faith and eschatology with stirring eloquence; Madinan chapters detail worship, society, and governance.' },
          { name: 'Occasions of Revelation (Asbab al-Nuzul)', desc: 'Understanding historical contexts alongside the juristic principle that universal wording governs beyond specific occasions.' },
          { name: 'Tafsir bil-Ma’thur & Rational Analysis', desc: 'Interpreting the Qur’an through the Qur’an, Sunnah, and Companions (as in Tafsir Ibn Kathir) paired with sound linguistic rigor.' },
          { name: 'Living Tadabbur (Reflection)', desc: 'Recitation culminates in reflective contemplation that transforms verses into living ethics and action.' }
        ],
        qCat: 'Islamic Disciplines · Qur’anic Sciences',
        qText: 'A blessed Book We have revealed to you so they may reflect upon its verses and people of understanding may take heed.',
        qSrc: 'Qur’an 38:29 · Qur’anic Exegesis'
      }
    },
    'hadits': {
      ar: {
        title: 'علوم الحديث والسنة',
        shortDesc: 'علم الإسناد والمتون والكتب الستة',
        intro: 'يمثل علم مصطلح الحديث أدق منظومة نقدية لتحقيق الأخبار في تاريخ البشرية، حيث صان المحدثون السنة النبوية بفحص سلاسل الإسناد ونقد المتون.',
        pillars: [
          { name: 'شروط الحديث الصحيح الخمسة', desc: 'اتصال السند، عدالة الرواة، تمام الضبط، عدم الشذوذ، والسلامة من العلة القادحة.' },
          { name: 'علم الجرح والتعديل', desc: 'نقد تاريخي رصين لأحوال آلاف الرواة وضبطهم صيانةً للدين.' },
          { name: 'الكتب الستة وموطأ مالك', desc: 'صحيح البخاري ومسلم، وسنن أبي داود والترمذي والنسائي وابن ماجه مع الموطأ ومسند أحمد.' },
          { name: 'فقه الحديث وجمع الروايات', desc: 'جمع الطرق وفهم أسباب الورود لاستنباط الدلالة الدقيقة من هدي النبي ﷺ.' }
        ],
        qCat: 'علوم الإسلام · علوم الحديث',
        qText: 'الإسناد من الدين، ولولا الإسناد لقال من شاء ما شاء.',
        qSrc: 'الإمام عبد الله بن المبارك · مقدمة صحيح مسلم'
      },
      en: {
        title: '‘Ulum al-Hadith & Sunnah',
        shortDesc: 'Chains of narration, criticism & Six Collections',
        intro: 'Hadith methodology represents history’s most rigorous information verification system. Through examining chains of transmission (isnad) and texts (matn), scholars preserved the Prophet’s teachings ﷺ.',
        pillars: [
          { name: 'Five Conditions of an Authentic (Sahih) Hadith', desc: 'Unbroken chain, upright narrator character, precise memory, freedom from anomaly, and absence of hidden defects.' },
          { name: 'Biographical Verification (Al-Jarh wa al-Ta‘dil)', desc: 'Critical biographical science evaluating the moral integrity and precision of thousands of transmitters.' },
          { name: 'Kutub al-Sittah (Six Major Collections)', desc: 'Sahih al-Bukhari, Sahih Muslim, Sunan Abu Dawud, Jami‘ al-Tirmidhi, Sunan al-Nasa’i, and Sunan Ibn Majah alongside Muwatta’ & Musnad Ahmad.' },
          { name: 'Fiqh al-Hadith', desc: 'Synthesizing all parallel narrations and contexts (asbab al-wurud) to derive sound prophetic guidance.' }
        ],
        qCat: 'Islamic Disciplines · Hadith Sciences',
        qText: 'The chain of transmission is part of religion; were it not for the isnad, anyone could say whatever they pleased.',
        qSrc: 'Imam Abdullah ibn al-Mubarak · Introduction to Sahih Muslim'
      }
    },
    'fikih-ushul': {
      ar: {
        title: 'الفقه ومقاصد الشريعة',
        shortDesc: 'أصول الفقه والقواعد ومقاصد الشريعة',
        intro: 'يترجم الفقه هدايات الوحي إلى أحكام عملية لحياة الإنسان، بينما يضبط أصول الفقه منهج الاستنباط وتكشف المقاصد حكم الشريعة العليا.',
        pillars: [
          { name: 'مصادر التشريع الإسلامي', desc: 'الكتاب والسنة والإجماع والقياس المتفق عليها، مع الاستحسان والمصلحة المرسلة والعرف.' },
          { name: 'الكليات الخمس (الضروريات)', desc: 'حفظ الدين، والنفس، والعقل، والنسل، والمال.' },
          { name: 'القواعد الفقهية الخمس الكبرى', desc: 'الأمور بمقاصدها، اليقين لا يزول بالشك، المشقة تجلب التيسير، الضرر يزال، والعادة محكمة.' },
          { name: 'أدب الخلاف بين المذاهب', desc: 'توقير الأئمة بعضهم لبعض والتعامل مع مسائل الفروع بسعة علم ورفق.' }
        ],
        qCat: 'علوم الإسلام · مقاصد الشريعة',
        qText: 'المشقة تجلب التيسير — قاعدة ذهبية تؤكد أن الشريعة نزلت رحمةً وتيسيراً للعباد.',
        qSrc: 'القاعدة الفقهية الكبرى · الفقه على المذاهب الأربعة'
      },
      en: {
        title: 'Fiqh & Maqasid al-Shariah',
        shortDesc: 'Legal theory, maxims & higher objectives',
        intro: 'Fiqh translates revelation into practical guidance for daily life, Usul al-Fiqh governs rigorous legal derivation, and Maqasid al-Shariah illuminates the merciful objectives behind divine rulings.',
        pillars: [
          { name: 'Sources of Islamic Law', desc: 'Qur’an, Sunnah, Consensus (Ijma‘), and Analogy (Qiyas), complemented by juristic preference, public interest, and sound custom.' },
          { name: 'Five Essential Objectives (Dharuriyyat)', desc: 'Preserving religion (din), life (nafs), intellect (‘aql), lineage (nasl), and wealth (mal).' },
          { name: 'Five Grand Legal Maxims', desc: 'Acts are judged by intentions; certainty is not removed by doubt; hardship brings ease; harm must be eliminated; custom holds legal weight.' },
          { name: 'Etiquette of Scholarly Disagreement', desc: 'Respect among the four Imams—treating juristic diversity with breadth of knowledge rather than division.' }
        ],
        qCat: 'Islamic Disciplines · Maqasid al-Shariah',
        qText: 'Hardship brings ease—a golden legal maxim affirming that divine law was revealed as mercy, never as chains.',
        qSrc: 'Grand Islamic Legal Maxim · Four Schools Fiqh'
      }
    },
    'tasawwuf': {
      ar: {
        title: 'التصوف وتزكية النفس',
        shortDesc: 'مقام الإحسان وتطهير القلب والأدب',
        intro: 'إذا صحّحت العقيدةُ الإيمان ونظّم الفقهُ الجوارح، فإن التزكية تحيي روح العبادة بلوغاً لمقام الإحسان: أن تعبد الله كأنك تراه.',
        pillars: [
          { name: 'التخلية والتحلية والتجلي', desc: 'تطهير القلب من الرياء والحسد والكبر، وتحليته بالإخلاص والتواضع والصبر والشكر.' },
          { name: 'المراقبة والمحاسبة', desc: 'استحضار نظر الله في كل حال، ومحاسبة النفس كل ليلة قبل المنام.' },
          { name: 'الزهد الحقيقي', desc: 'ليس الزهد ترك الكسب والمال، بل جعل الدنيا في يدك لا في قلبك.' },
          { name: 'الأدب قبل العلم', desc: 'حرص السلف على تعلم الأدب قبل العلم، لأنه يبارك العلم ويزيد التواضع.' }
        ],
        qCat: 'علوم الإسلام · تزكية النفس',
        qText: 'ليس الزهد ألا تملك شيئاً، بل الزهد ألا يملكك شيء من الدنيا.',
        qSrc: 'من حكم علماء التزكية (نقله ابن القيم)'
      },
      en: {
        title: 'Tasawwuf & Soul Purification',
        shortDesc: 'Station of Ihsan, heart refinement & adab',
        intro: 'While Aqidah anchors belief and Fiqh orders outward worship, Tazkiyah revives the spirit of devotion—striving toward Ihsan: worshipping Allah as though you see Him.',
        pillars: [
          { name: 'Purification & Beautification (Takhalli & Tahalli)', desc: 'Cleansing the heart of ostentation, envy, and pride while adorning it with sincerity, humility, patience, and gratitude.' },
          { name: 'Mindful Vigilance & Self-Audit', desc: 'Cultivating continuous awareness of Allah’s gaze and nightly spiritual reflection.' },
          { name: 'Authentic Detachment (Zuhd)', desc: 'True zuhd is not abandoning livelihood, but holding worldly means in your hand to benefit others—never letting them enslave your heart.' },
          { name: 'Etiquette Precedes Knowledge', desc: 'Early scholars learned refined manners before texts, for adab makes knowledge a source of blessing and calm.' }
        ],
        qCat: 'Islamic Disciplines · Tazkiyat al-Nafs',
        qText: 'Detachment is not that you own nothing, but that nothing in the world owns your heart.',
        qSrc: 'Wisdom of Spiritual Masters (Cited by Ibn al-Qayyim)'
      }
    },
    'peradaban-sains': {
      ar: {
        title: 'الفلسفة والعلوم والحضارة',
        shortDesc: 'إسهامات علماء المسلمين في الحضارة الحديثة',
        intro: 'في الرؤية الإسلامية يتكامل الكتاب المسطور (القرآن) والكتاب المنظور (الكون)، مما أطلق ثورة علمية كبرى في بغداد وقرطبة والقاهرة وسمرقند.',
        pillars: [
          { name: 'الرياضيات والخوارزميات', desc: 'أسس محمد بن موسى الخوارزمي علم الجبر ونقل النظام العشري، وخلد اسمه في مصطلح الخوارزميات.' },
          { name: 'المنهج التجريبي وعلم البصريات', desc: 'أرسى الحسن بن الهيثم المنهج التجريبي الحديث وفسر آلية الإبصار في كتاب «المناظر».' },
          { name: 'الطب والمستشفيات (البيمارستانات)', desc: 'ريادة الرازي وابن سينا (القانون) والزهراوي في الجراحة والصيدلة والمستشفيات المجانية.' },
          { name: 'علم الاجتماع وفلسفة التاريخ', desc: 'صاغ ابن خلدون في «المقدمة» قوانين العمران البشري وصعود الدول وانهيارها.' }
        ],
        qCat: 'علوم الإسلام · العلوم والحضارة',
        qText: 'التفكر في خلق السماوات والأرض عبادة أولي الألباب التي تكشف بديع صنع الخالق.',
        qSrc: 'تأمل من سورة آل عمران: 190–191 · الحضارة العلمية'
      },
      en: {
        title: 'Philosophy, Science & Civilization',
        shortDesc: 'Muslim scientists’ contributions to the modern world',
        intro: 'In the Islamic worldview, the revealed Book and the cosmos originate from one Creator—sparking scientific revolutions across Baghdad, Cordoba, Cairo, and Samarkand.',
        pillars: [
          { name: 'Mathematics & Algorithms', desc: 'Muhammad ibn Musa al-Khwarizmi pioneered Algebra (al-Jabr) and popularized decimal reckoning, lending his name to "Algorithm".' },
          { name: 'Experimental Method & Optics', desc: 'Al-Hasan ibn al-Haytham (Alhazen) established controlled experimentation and explained human vision in Kitab al-Manazir.' },
          { name: 'Medicine & Teaching Hospitals (Bimaristan)', desc: 'Al-Razi, Ibn Sina (Canon of Medicine), and al-Zahrawi pioneered surgery, pharmacology, and open public hospitals.' },
          { name: 'Sociology & Philosophy of History', desc: 'Ibn Khaldun formulated laws of social cohesion (‘asabiyah), economics, and civilizational cycles in al-Muqaddimah.' }
        ],
        qCat: 'Islamic Disciplines · Science & Civilization',
        qText: 'Contemplating the mysteries of heaven and earth with humility is intellectual worship revealing the Creator’s majesty.',
        qSrc: 'Reflections on Qur’an 3:190–191 · Islamic Science'
      }
    }
  };

  const MADZHAB_I18N = {
    'wudhu-sentuh': {
      ar: {
        label: 'نقض الوضوء بلمس المرأة',
        kitabRef: 'الفقه على المذاهب الأربعة القسم 1 · نواقض الوضوء',
        views: [
          { madzhab: 'الحنفي', imam: 'الإمام أبو حنيفة', ruling: 'لا ينقض مس بشرة غير المحرم الوضوء مطلقاً، إلا في حال الملامسة الفاحشة الشديدة.', dalil: 'تفسير لفظ «لامستم» في سورة النساء: 43 بالجماع، مع حديث عائشة رضي الله عنها.' },
          { madzhab: 'المالكي', imam: 'الإمام مالك بن أنس', ruling: 'ينقض الوضوء إذا اقترن اللمس بلذة أو قصد اللذة، سواء مباشرة أو من وراء حائل رقيق.', dalil: 'الجمع بين الآية والحديث الصحيح في مس النبي ﷺ قدم عائشة أثناء صلاته.' },
          { madzhab: 'الشافعي', imam: 'الإمام الشافعي', ruling: 'مجرد التقاء بشرتي الرجل والمرأة الأجنبيين بلا حائل ينقض الوضوء ولو بغير شهوة.', dalil: 'الأخذ بالمعنى الحقيقي الظاهر لقوله تعالى «أو لامستم النساء».' },
          { madzhab: 'الحنبلي', imam: 'الإمام أحمد بن حنبل', ruling: 'ينقض الوضوء إذا كان اللمس مباشرة بشهوة، أما بلا شهوة فالوضوء صحيح.', dalil: 'التوفيق بين عموم الآية وحديث عائشة رضي الله عنها في صلاة الليل.' }
        ]
      },
      en: {
        label: 'Skin Contact Between Genders (Wudhu)',
        kitabRef: 'Fiqh of the Four Schools Part 1 · Nullifiers of Wudhu',
        views: [
          { madzhab: 'Hanafi', imam: 'Imam Abu Hanifah', ruling: 'Touching the skin of the opposite gender does not nullify wudhu unconditionally, except in extreme intimate contact.', dalil: 'Interprets "lamastum" in Qur’an 4:43 figuratively as marital intimacy, supported by Aishah’s narration.' },
          { madzhab: 'Maliki', imam: 'Imam Malik ibn Anas', ruling: 'Nullifies wudhu when touch is accompanied by or intended for desire, whether directly or through thin cloth.', dalil: 'Reconciles the verse with the narration that the Prophet ﷺ touched Aishah’s foot during night prayer.' },
          { madzhab: 'Shafi‘i', imam: 'Imam al-Shafi‘i', ruling: 'Direct skin-to-skin contact (without a barrier) between unrelated adults nullifies wudhu regardless of desire.', dalil: 'Adopts the primary literal meaning of "lamastum" (touching with the hand/skin) in Qur’an 4:43.' },
          { madzhab: 'Hanbali', imam: 'Imam Ahmad ibn Hanbal', ruling: 'Direct skin contact nullifies wudhu when accompanied by desire; without desire, wudhu remains intact.', dalil: 'Harmonizes the Qur’anic text with Aishah’s account of the Prophet’s household prayer.' }
        ]
      }
    },
    'basmalah-shalat': {
      ar: {
        label: 'البسملة في الفاتحة بالصلاة',
        kitabRef: 'الفقه على المذاهب الأربعة القسم 1 · أركان الصلاة',
        views: [
          { madzhab: 'الحنفي', imam: 'الإمام أبو حنيفة', ruling: 'ليست البسملة آية من الفاتحة، ويُسن قراءتها سراً قبل الفاتحة في كل ركعة.', dalil: 'حديث أنس رضي الله عنه في افتتاح الصلاة بالحمد لله رب العالمين دون جهر بالبسملة.' },
          { madzhab: 'المالكي', imam: 'الإمام مالك بن أنس', ruling: 'المشهور أنها ليست من الفاتحة، وتُكره في أول الفاتحة في الفريضة وتجوز في النفل.', dalil: 'عمل أهل المدينة المستمر وحديث أنس بن مالك رضي الله عنه.' },
          { madzhab: 'الشافعي', imam: 'الإمام الشافعي', ruling: 'البسملة آية واجبة من الفاتحة، ويُسن الجهر بها في الصلوات الجهرية.', dalil: 'أحاديث أم سلمة وأبي هريرة أن البسملة إحدى آيات السبع المثاني.' },
          { madzhab: 'الحنبلي', imam: 'الإمام أحمد بن حنبل', ruling: 'تُعد البسملة جزءاً من الفاتحة وتُقرأ سراً قبلها في السرية والجهرية.', dalil: 'الجمع بين ثبوتها في المصحف وعدم الجهر بها في أكثر الروايات.' }
        ]
      },
      en: {
        label: 'Basmalah in Surah al-Fatihah',
        kitabRef: 'Fiqh of the Four Schools Part 1 · Pillars of Prayer',
        views: [
          { madzhab: 'Hanafi', imam: 'Imam Abu Hanifah', ruling: 'Basmalah is not a verse of al-Fatihah, yet reciting it silently before al-Fatihah in each rak‘ah is recommended.', dalil: 'Hadith of Anas RA noting the Prophet ﷺ and Caliphs began recitation with al-Hamdu lillahi Rabbil ‘Alamin.' },
          { madzhab: 'Maliki', imam: 'Imam Malik ibn Anas', ruling: 'According to the relied-upon view, it is not part of al-Fatihah and is omitted at the start of obligatory prayers.', dalil: 'Continuous practice of the people of Medina (‘amal ahl al-Madinah) and Anas’s narration.' },
          { madzhab: 'Shafi‘i', imam: 'Imam al-Shafi‘i', ruling: 'Basmalah is the obligatory first verse of al-Fatihah and is recited aloud in audible prayers.', dalil: 'Narrations of Umm Salamah & Abu Hurayrah affirming Basmalah among the seven oft-repeated verses.' },
          { madzhab: 'Hanbali', imam: 'Imam Ahmad ibn Hanbal', ruling: 'Basmalah is part of al-Fatihah and is recited quietly (sirr) before it in both quiet and audible prayers.', dalil: 'Combines narrations confirming it within al-Fatihah with reports of silent recitation.' }
        ]
      }
    },
    'qunut-subuh': {
      ar: {
        label: 'دعاء القنوت في صلاة الفجر',
        kitabRef: 'الفقه على المذاهب الأربعة القسم 1 · سنن الصلاة',
        views: [
          { madzhab: 'الحنفي', imam: 'الإمام أبو حنيفة', ruling: 'يُشرع القنوت راتباً في الوتر قبل الركوع، وفي الفجر عند النوازل فقط.', dalil: 'حديث قنوته ﷺ شهراً في الفجر ثم تركه إلا في النازلة.' },
          { madzhab: 'المالكي', imam: 'الإمام مالك بن أنس', ruling: 'يُندب القنوت سراً في الركعة الثانية من الصبح، والأفضل قبل الركوع.', dalil: 'ما نُقل عن عمل جمع من كبار الصحابة بالمدينة.' },
          { madzhab: 'الشافعي', imam: 'الإمام الشافعي', ruling: 'سنة مؤكدة (أبعاض) في الركعة الثانية من الصبح بعد الاعتدال، ويُسجد للسهو بتركه.', dalil: 'حديث أنس رضي الله عنه: ما زال رسول الله ﷺ يقنت في الفجر حتى فارق الدنيا.' },
          { madzhab: 'الحنبلي', imam: 'الإمام أحمد بن حنبل', ruling: 'يُسن في الوتر طوال العام لا الفجر راتباً، ويُقنت في الصبح عند النوازل.', dalil: 'روايات ابن مسعود ودوام القنوت في الوتر.' }
        ]
      },
      en: {
        label: 'Qunut Supplication in Fajr Prayer',
        kitabRef: 'Fiqh of the Four Schools Part 1 · Sunnah Acts of Prayer',
        views: [
          { madzhab: 'Hanafi', imam: 'Imam Abu Hanifah', ruling: 'Qunut is legislated regularly in Witr prayer (before bowing), and in Fajr specifically during calamities (Qunut Nazilah).', dalil: 'Report that the Prophet ﷺ recited Qunut in Fajr for one month to supplicate, then discontinued it.' },
          { madzhab: 'Maliki', imam: 'Imam Malik ibn Anas', ruling: 'Recommended (mandub) silently in the second rak‘ah of Fajr, preferably before bowing.', dalil: 'Reported practice among senior Companions in Medina.' },
          { madzhab: 'Shafi‘i', imam: 'Imam al-Shafi‘i', ruling: 'An emphasized Sunnah (ab‘ad) in the second rak‘ah of Fajr after rising from bowing; omission warrants prostration of forgetfulness.', dalil: 'Hadith of Anas RA: "The Messenger of Allah ﷺ continued reciting Qunut in Fajr until he departed this world."' },
          { madzhab: 'Hanbali', imam: 'Imam Ahmad ibn Hanbal', ruling: 'Not regular in Fajr, but recommended year-round in Witr; recited in Fajr during major crises.', dalil: 'Relies on Ibn Mas‘ud’s reports and regular Witr Qunut.' }
        ]
      }
    },
    'zakat-profesi-perdagangan': {
      ar: {
        label: 'نصاب ومقدار زكاة المال',
        kitabRef: 'الفقه على المذاهب الأربعة القسم 2 · باب الزكاة',
        views: [
          { madzhab: 'الحنفي', imam: 'الإمام أبو حنيفة', ruling: 'نصاب الذهب 20 مثقالاً (~85 جم) والفضة 200 درهم (~595 جم)، ويجوز إخراج القيمة نقداً لمصلحة الفقراء.', dalil: 'الالتفات لمقصد الزكاة في إغناء الفقير وسد حاجته.' },
          { madzhab: 'المالكي', imam: 'الإمام مالك بن أنس', ruling: 'تُزكى عروض التجارة عند تمام النصاب والحول بنسبة 2.5%، وللمحتكر زكاتها عند البيع.', dalil: 'التفريق بين التاجر المدير والمحتكر المتربص للربح.' },
          { madzhab: 'الشافعي', imam: 'الإمام الشافعي', ruling: 'تُقوّم سلع التجارة مع النقد آخر الحول وتُخرج 2.5% عند بلوغ النصاب وتُصرف في الأصناف الثمانية.', dalil: 'حديث سمرة بن جندب رضي الله عنه في إيجاب الزكاة فيما أُعد للبيع.' },
          { madzhab: 'الحنبلي', imam: 'الإمام أحمد بن حنبل', ruling: 'تجب الزكاة 2.5% في النقود والتجارة عند الحول والنصاب مع مراعاة الأنفع للفقراء.', dalil: 'الأخذ بالاحتياط في رعاية حقوق المستحقين.' }
        ]
      },
      en: {
        label: 'Nisab & Rate of Wealth Zakat',
        kitabRef: 'Fiqh of the Four Schools Part 2 · Chapter on Zakat',
        views: [
          { madzhab: 'Hanafi', imam: 'Imam Abu Hanifah', ruling: 'Gold nisab is 20 mithqal (~85g) and silver 200 dirham (~595g); zakat may be paid in monetary value to benefit the poor.', dalil: 'Emphasizes zakat’s primary objective of fulfilling the needs of recipients.' },
          { madzhab: 'Maliki', imam: 'Imam Malik ibn Anas', ruling: 'Trade inventory reaching nisab and a lunar year owes 2.5%; speculative holders pay upon sale.', dalil: 'Distinguishes active circulating trade capital from stored inventory.' },
          { madzhab: 'Shafi‘i', imam: 'Imam al-Shafi‘i', ruling: 'Trade goods plus cash are valued at market price after one lunar year and 2.5% is distributed across the eight categories.', dalil: 'Hadith of Samurah ibn Jundub RA commanding zakat on goods prepared for sale.' },
          { madzhab: 'Hanbali', imam: 'Imam Ahmad ibn Hanbal', ruling: '2.5% is obligatory on savings and trade inventory after one year and nisab, choosing the threshold most advantageous to the poor.', dalil: 'Principle of precaution (ihtiyat) protecting the rights of the needy.' }
        ]
      }
    },
    'wali-nikah': {
      ar: {
        label: 'مكانة الولي في عقد النكاح',
        kitabRef: 'الفقه على المذاهب الأربعة القسم 4 · كتاب النكاح',
        views: [
          { madzhab: 'الحنفي', imam: 'الإمام أبو حنيفة', ruling: 'يصح تزويج البالغة العاقلة نفسها، وللولي حق الاعتراض إذا تزوجت غير كفء.', dalil: 'قياس أهليتها في عقد النكاح على أهليتها في التصرف المالي مع آية البقرة: 232.' },
          { madzhab: 'المالكي', imam: 'الإمام مالك بن أنس', ruling: 'الولي ركن لازم لصحة النكاح، ولا يصح عقد امرأة بدون ولي.', dalil: 'الحديث الصحيح: «لا نكاح إلا بولي».' },
          { madzhab: 'الشافعي', imam: 'الإمام الشافعي', ruling: 'الولي ركن أساسي مع شاهدي عدل، ولا تباشر المرأة تزويج نفسها أو غيرها.', dalil: 'حديث عائشة رضي الله عنها في اشتراط إذن الولي لصحة العقد.' },
          { madzhab: 'الحنبلي', imam: 'الإمام أحمد بن حنبل', ruling: 'الولي شرط صحة لا يسقط، ويقدم الأب فالجد فالابن فالأخ الشقيق.', dalil: 'التمسك بالأحاديث الصحيحة الحافظة لكرامة المرأة وصون الأسرة.' }
        ]
      },
      en: {
        label: 'Role of the Guardian (Wali) in Marriage',
        kitabRef: 'Fiqh of the Four Schools Part 4 · Chapter on Marriage',
        views: [
          { madzhab: 'Hanafi', imam: 'Imam Abu Hanifah', ruling: 'A sane adult woman may contract her own marriage validly, though the guardian retains the right to object if suitability is lacking.', dalil: 'Analogizes contractual capacity in marriage to property transactions, citing Qur’an 2:232.' },
          { madzhab: 'Maliki', imam: 'Imam Malik ibn Anas', ruling: 'A guardian is an indispensable pillar for marriage validity; no marriage is valid without a guardian (kin or judicial).', dalil: 'Authentic hadith: "There is no marriage without a guardian (wali)."' },
          { madzhab: 'Shafi‘i', imam: 'Imam al-Shafi‘i', ruling: 'A guardian is an essential pillar alongside two upright witnesses; a woman does not contract marriage without her wali.', dalil: 'Hadith of Aishah RA (Abu Dawud & al-Tirmidhi) requiring guardian consent.' },
          { madzhab: 'Hanbali', imam: 'Imam Ahmad ibn Hanbal', ruling: 'Guardianship is a mandatory condition of validity, prioritized from father, grandfather, son, to full brother.', dalil: 'Adheres strictly to authentic narrations safeguarding women’s dignity.' }
        ]
      }
    }
  };

  const QUOTES_I18N = {
    'q-aryalayl-1': {
      ar: { category: 'فلسفة أرياليل · الليل والنور', text: 'في سكون الليل تستنير البصائر، ويستعيد القلب المتعب نور العلم والدعاء وبوصلة الحياة.', source: 'مستلهم من سورة المزمل: 2 · هوية أرياليل' },
      en: { category: 'ارياليل Philosophy · Night & Light', text: 'In the stillness of the night (Layl), a weary heart rediscovers the light of sacred knowledge, prayer, and life’s direction.', source: 'Inspired by Qur’an 73:2 · Identity of ارياليل' }
    },
    'q-sirah-1': {
      ar: { category: 'السيرة النبوية · الهجرة', text: 'لا تحزن إن الله معنا — يقينٌ حوّل ضيق غار ثور إلى بوابة حضارة المدينة المنورة.', source: 'سورة التوبة: 40 · السيرة النبوية' },
      en: { category: 'Sirah Nabawiyah · Hijrah', text: 'Do not grieve; indeed Allah is with us—a conviction that turned the narrow cave of Thawr into the gateway of Medina’s civilization.', source: 'Qur’an 9:40 · Sirah Nabawiyah' }
    },
    'q-bidayah-1': {
      ar: { category: 'البداية والنهاية', text: 'من قرأ التاريخ بعين البصيرة زاد عقله واتسعت رؤيته في استشراف المستقبل.', source: 'تراث التأريخ الإسلامي · الإمام ابن كثير' },
      en: { category: 'Al-Bidayah wa an-Nihayah', text: 'Whoever reads history with insight deepens in wisdom and gains clarity in looking toward the future.', source: 'Islamic Historiography · Imam Ibn Kathir' }
    },
    'q-badai-1': {
      ar: { category: 'بدائع الزهور · وقائع الدهور', text: 'تمضي الدول والعروش في دوران الأيام، وتبقى الأعمال الصالحة والعلم النافع عطرة عبر القرون.', source: 'تأملات بدائع الزهور — الإمام ابن إياس' },
      en: { category: 'Bada’i az-Zuhur · Chronicles of Ages', text: 'Thrones and dynasties pass with the turning of time, yet beneficial knowledge and righteous deeds remain fragrant across centuries.', source: 'Reflections from Bada’i az-Zuhur — Imam Ibn Iyas' }
    },
    'q-fikih-1': {
      ar: { category: 'الفقه على المذاهب الأربعة', text: 'من يرد الله به خيراً يفقهه في الدين.', source: 'متفق عليه · الفقه على المذاهب الأربعة للجزيري' },
      en: { category: 'Fiqh of the Four Madhabs', text: 'Whomever Allah intends good for, He grants deep understanding in the religion.', source: 'Sahih al-Bukhari & Muslim · Al-Jaziri’s Four Schools Fiqh' }
    },
    'q-peta-1': {
      ar: { category: 'خريطة التاريخ · رحلة العلم', text: 'من سلك طريقاً يلتمس فيه علماً سهّل الله له به طريقاً إلى الجنة.', source: 'صحيح مسلم · روح الرحلة في طلب العلم' },
      en: { category: 'Historical Atlas · Scholarly Rihlah', text: 'Whoever treads a path seeking knowledge, Allah makes easy for him a path to Paradise.', source: 'Sahih Muslim · Spirit of Scholarly Travel' }
    },
    'q-pemahaman-1': {
      ar: { category: 'تزكية النفس · الإمام الغزالي', text: 'صُنْ قلبك قبل كل شيء؛ فالقلب ملك الأعضاء، إذا صلح صلح الجسد والعمل كله.', source: 'خلاصة إحياء علوم الدين ومتفق عليه' },
      en: { category: 'Soul Purification · Imam al-Ghazali', text: 'Guard the purity of your heart above all else, for from it spring sincere intention, gentle speech, and luminous deeds.', source: 'Essence of Ihya’ ‘Ulum al-Din & Bukhari–Muslim' }
    },
    'q-fikih-2': {
      ar: { category: 'أدب الخلاف · الإمام الشافعي', text: 'رأيي صواب يحتمل الخطأ، ورأي غيري خطأ يحتمل الصواب.', source: 'الإمام محمد بن إدريس الشافعي رحمه الله' },
      en: { category: 'Etiquette of Ikhtilaf · Imam al-Shafi‘i', text: 'My opinion is right in my view yet may be mistaken, while another’s opinion appears mistaken yet may be right.', source: 'Imam Muhammad ibn Idris al-Shafi‘i (rahimahullah)' }
    },
    'q-sejarah-2': {
      ar: { category: 'خريطة التاريخ · فتح مكة', text: 'وما أرسلناك إلا رحمة للعالمين.', source: 'سورة الأنبياء: 107 · الرسالة العالمية للإسلام' },
      en: { category: 'Historical Atlas · Liberation of Mecca', text: 'And We have not sent you (O Muhammad) except as a mercy to all the worlds.', source: 'Qur’an 21:107 · Universal Message of Islam' }
    }
  };

  function getLang(explicitLang) {
    return explicitLang || window.AryalaylI18n?.getLang?.() || 'id';
  }

  function localizeQuote(quoteObj, langArg) {
    const lang = getLang(langArg);
    if (!quoteObj || lang === 'id') return quoteObj;
    if (quoteObj.id && QUOTES_I18N[quoteObj.id]?.[lang]) {
      const ov = QUOTES_I18N[quoteObj.id][lang];
      return { ...quoteObj, category: ov.category, text: ov.text, source: ov.source };
    }
    return quoteObj;
  }

  function getLocalizedJourneys(langArg) {
    const lang = getLang(langArg);
    const base = window.ARYALAYL_JOURNEYS || [];
    if (lang === 'id') return base;
    return base.map((j) => {
      const jOv = JOURNEYS_I18N[j.id]?.[lang];
      return {
        ...j,
        name: jOv?.name || j.name,
        subtitle: jOv?.subtitle || j.subtitle,
        stops: j.stops.map((s) => {
          const sOv = STOPS_I18N[s.id]?.[lang];
          if (!sOv) return s;
          return {
            ...s,
            city: sOv.city,
            year: sOv.year,
            event: sOv.event,
            description: sOv.description,
            figures: sOv.figures,
            kitabRef: sOv.kitabRef,
            quote: {
              ...s.quote,
              category: sOv.qCat || s.quote.category,
              text: sOv.qText || s.quote.text,
              source: sOv.qSrc || s.quote.source
            }
          };
        })
      };
    });
  }

  function getLocalizedTimeline(langArg) {
    const lang = getLang(langArg);
    const base = window.ARYALAYL_TIMELINE || [];
    if (lang === 'id') return base;
    return base.map((t) => {
      const ov = TIMELINE_I18N[t.id]?.[lang];
      if (!ov) return t;
      return {
        ...t,
        years: ov.years,
        title: ov.title,
        summary: ov.summary,
        highlights: ov.highlights,
        kitabRef: ov.kitabRef,
        quote: {
          ...t.quote,
          category: ov.qCat || t.quote.category,
          text: ov.qText || t.quote.text,
          source: ov.qSrc || t.quote.source
        }
      };
    });
  }

  function getLocalizedKitabList(langArg) {
    const lang = getLang(langArg);
    const base = window.ARYALAYL_KITAB || [];
    if (lang === 'id') return base;
    return base.map((k) => {
      const ov = KITAB_I18N[k.id]?.[lang];
      const localizedVolumes = k.volumes.map((v) => {
        const eb = window.AryalaylEbook?.buildDefaultEbookForVolume?.(k, v);
        const meta = eb?.meta;
        const lbl = meta?.volLabel?.[lang] || v.label;
        const sub = meta?.subtitle?.[lang] || (lang === 'en' ? v.summaryEn || v.subtitle : v.subtitle);
        return { ...v, label: lbl, subtitle: sub };
      });
      if (!ov) return { ...k, volumes: localizedVolumes };
      return {
        ...k,
        title: ov.title,
        category: ov.category,
        totalVolumesLabel: ov.totalVolumesLabel,
        author: ov.author,
        description: ov.description,
        volumes: localizedVolumes,
        quote: {
          ...k.quote,
          category: ov.qCat || k.quote.category,
          text: ov.qText || k.quote.text,
          source: ov.qSrc || k.quote.source
        }
      };
    });
  }

  function getLocalizedPemahaman(langArg) {
    const lang = getLang(langArg);
    const base = window.ARYALAYL_PEMAHAMAN || [];
    if (lang === 'id') return base;
    return base.map((p) => {
      const ov = PEMAHAMAN_I18N[p.id]?.[lang];
      if (!ov) return p;
      return {
        ...p,
        title: ov.title,
        shortDesc: ov.shortDesc,
        intro: ov.intro,
        pillars: ov.pillars,
        quote: {
          ...p.quote,
          category: ov.qCat || p.quote.category,
          text: ov.qText || p.quote.text,
          source: ov.qSrc || p.quote.source
        }
      };
    });
  }

  function getLocalizedMadzhabTopics(langArg) {
    const lang = getLang(langArg);
    const base = window.ARYALAYL_MADZHAB_TOPICS || [];
    if (lang === 'id') return base;
    return base.map((m) => {
      const ov = MADZHAB_I18N[m.id]?.[lang];
      if (!ov) return m;
      return {
        ...m,
        label: ov.label,
        kitabRef: ov.kitabRef,
        views: ov.views
      };
    });
  }

  function getLocalizedQuotes(langArg) {
    const lang = getLang(langArg);
    const base = window.ARYALAYL_QUOTES || [];
    if (lang === 'id') return base;
    return base.map((q) => localizeQuote(q, lang));
  }

  window.ARYALAYL_DATA_I18N = {
    getLocalizedJourneys,
    getLocalizedTimeline,
    getLocalizedKitabList,
    getLocalizedPemahaman,
    getLocalizedMadzhabTopics,
    getLocalizedQuotes,
    localizeQuote
  };
})();
