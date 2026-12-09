/* ==========================================================================
   ARYALAYL — Bank Quote Harian Remaja Islami Relatable (31 Edisi · 3 Bahasa)
   Diperbarui otomatis 1x setiap pergantian hari (00:00 waktu lokal pengguna)
   berdasarkan indeks kalender harian sehingga setiap hari tampil kutipan baru.
   ========================================================================== */

(function () {
  const DAILY_YOUTH_QUOTES = [
    {
      quoteId: 'qy-01',
      arabic: 'وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ',
      hashtags: '#Aryalayl #QuoteRemaja #Overthinking #Tawakal #SelfReminder',
      id: {
        category: 'Quote Harian · Overthinking & Tawakal',
        text: 'Berhenti menyiksa kepalamu dengan skenario terburuk tentang masa depan. Tugasmu hanya ikhtiar terbaik hari ini; sisanya Allah yang paling tahu cara menjagamu.',
        source: 'QS. Ath-Thalaq: 3 · Pengingat Harian Remaja Islami'
      },
      ar: {
        category: 'اقتباس اليوم · القلق والتوكل',
        text: 'توقّف عن إرهاق عقلك بأسوأ احتمالات الغد؛ عليك السعيُ اليوم بأحسن ما تملك، والله أعلم بكيفية حفظك ورعايتك.',
        source: 'سورة الطلاق: 3 · تذكرة يومية للشباب المسلم'
      },
      en: {
        category: 'Daily Quote · Overthinking & Trust',
        text: 'Stop exhausting your mind with worst-case scenarios about tomorrow. Your job is sincere effort today; Allah knows best how to carry the rest.',
        source: 'Qur’an 65:3 · Daily Muslim Youth Reminder'
      }
    },
    {
      quoteId: 'qy-02',
      arabic: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',
      hashtags: '#Aryalayl #HealingIslami #FOMO #Dzikir #KetenanganHati',
      id: {
        category: 'Quote Harian · FOMO Media Sosial',
        text: 'Scrolling berjam-jam sering bikin hati makin kosong karena membandingkan hidup kita dengan highlight orang lain. Coba taruh HP sejenak, tarik napas, dan sapa Allah dalam doa.',
        source: 'QS. Ar-Ra’d: 28 · Inspirasi Remaja Islami'
      },
      ar: {
        category: 'اقتباس اليوم · صخب التواصل والسكينة',
        text: 'كثرة التصفح ومقارنة حياتك بلقطات الآخرين تزيد القلب فراغاً؛ ضع الهاتف دقائق، تنفس بهدوء، وتوجّه إلى الله بالدعاء.',
        source: 'سورة الرعد: 28 · إلهام الشباب المسلم'
      },
      en: {
        category: 'Daily Quote · Social Media Fatigue',
        text: 'Hours of scrolling leave the heart emptier from comparing your real life to others’ highlights. Put the phone down, breathe, and speak to Allah.',
        source: 'Qur’an 13:28 · Muslim Youth Reflection'
      }
    },
    {
      quoteId: 'qy-03',
      arabic: 'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا',
      hashtags: '#Aryalayl #CapekKuliah #KerjaLillah #Sabar #RemajaIslami',
      id: {
        category: 'Quote Harian · Lelah Kuliah & Kerja',
        text: 'Jika hari ini tugas terasa menumpuk dan pundakmu berat, ingat: Allah tidak pernah salah menilai kapasitasmu. Lelahmu yang disertai niat halal sedang dicatat sebagai ibadah.',
        source: 'QS. Al-Baqarah: 286 · Semangat Produktif Muda'
      },
      ar: {
        category: 'اقتباس اليوم · تعب الدراسة والعمل',
        text: 'إن ثقلت عليك المسؤوليات اليوم وتراكمت المهام، فتذكّر أن الله لا يحمّلك فوق طاقتك، وأن تعبك بنية صالحة يُكتب لك عبادة.',
        source: 'سورة البقرة: 286 · همّة الشباب المسلم'
      },
      en: {
        category: 'Daily Quote · Study & Work Burnout',
        text: 'When deadlines pile up and your shoulders feel heavy, remember: Allah never misjudges your capacity. Your tired steps with pure intention count as worship.',
        source: 'Qur’an 2:286 · Youth Productivity Reminder'
      }
    },
    {
      quoteId: 'qy-04',
      arabic: 'وَعَسَىٰ أَن تَكْرَهُوا شَيْئًا وَهُوَ خَيْرٌ لَّكُمْ',
      hashtags: '#Aryalayl #PatahHati #MoveOnLillah #TakdirTerbaik',
      id: {
        category: 'Quote Harian · Kecewa & Mengikhlaskan',
        text: 'Allah tidak pernah menutup satu pintu kecuali karena di baliknya ada sesuatu yang bakal melukaimu. Yang pergi darimu bukan berarti kamu kurang berharga, tapi Allah sedang menyelamatkan hatimu.',
        source: 'QS. Al-Baqarah: 216 · Refleksi Menjaga Hati'
      },
      ar: {
        category: 'اقتباس اليوم · خيبة الأمل والرضا',
        text: 'ما أغلق الله عنك باباً إلا ليصرف عنك ما يؤذيك؛ فذهاب ما تمنيته لا ينقص من قدرك، بل هو حفظٌ من الله لقلبك.',
        source: 'سورة البقرة: 216 · حفظ القلب'
      },
      en: {
        category: 'Daily Quote · Heartbreak & Letting Go',
        text: 'Allah never closes a door except to protect you from what would hurt you. What walked away doesn’t diminish your worth—Allah is shielding your heart.',
        source: 'Qur’an 2:216 · Guarding the Heart'
      }
    },
    {
      quoteId: 'qy-05',
      arabic: 'لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ ۚ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا',
      hashtags: '#Aryalayl #HijrahMuda #Taubat #BangkitLagi #QuotesIslami',
      id: {
        category: 'Quote Harian · Bangkit Setelah Jatuh',
        text: 'Jangan pernah merasa terlalu kotor untuk kembali sujud. Justru di saat kamu merasa paling gagal dan ingin berubah, di situlah rahmat Allah paling dekat menyambutmu.',
        source: 'QS. Az-Zumar: 53 · Harapan Anak Muda Berhijrah'
      },
      ar: {
        category: 'اقتباس اليوم · الأمل والتوبة',
        text: 'لا تظن يوماً أنك أبعد من أن تعود للسجود؛ ففي اللحظة التي تشعر فيها بالانكسار والرغبة في الإصلاح تكون رحمة الله أقرب إليك.',
        source: 'سورة الزمر: 53 · أمل الشباب التائب'
      },
      en: {
        category: 'Daily Quote · Starting Over Again',
        text: 'Never feel too flawed to return to prayer. It is precisely at your lowest moment of wanting to change that Allah’s mercy welcomes you closest.',
        source: 'Qur’an 39:53 · Youth Renewal & Hope'
      }
    },
    {
      quoteId: 'qy-06',
      arabic: 'الْمَرْءُ عَلَىٰ دِينِ خَلِيلِهِ فَلْيَنْظُرْ أَحَدُكُمْ مَنْ يُخَالِلُ',
      hashtags: '#Aryalayl #CircleBaik #SahabatSurga #PertemananSehat',
      id: {
        category: 'Quote Harian · Memilih Circle Pertemanan',
        text: 'Lebih baik punya tiga teman yang mengajakmu shalat saat nongkrong, daripada seratus kenalan yang membuatmu lupa arah pulang saat iman sedang turun.',
        source: 'HR. Abu Dawud & At-Tirmidzi · Etika Pertemanan Muda'
      },
      ar: {
        category: 'اقتباس اليوم · الصحبة الصالحة',
        text: 'ثلاثة أصدقاء يذكّرونك بالصلاة وسط انشغالك خيرٌ من مئة صديق يُنسونك طريقك حين يضعف قلبك.',
        source: 'سنن أبي داود والترمذي · الصحبة الطيبة'
      },
      en: {
        category: 'Daily Quote · Choosing Your Circle',
        text: 'Better three friends who remind you to pray while hanging out than a hundred acquaintances who make you forget your purpose when faith dips.',
        source: 'Sunan Abu Dawud & al-Tirmidhi · Healthy Circle'
      }
    },
    {
      quoteId: 'qy-07',
      arabic: 'إِنَّ مَعَ الْعُسْرِ يُسْرًا',
      hashtags: '#Aryalayl #QuarterLifeCrisis #Sabar #JanjiAllah',
      id: {
        category: 'Quote Harian · Quarter-Life Crisis',
        text: 'Melihat teman sebaya sudah mapan atau menikah duluan bukan berarti hidupmu tertinggal. Setiap orang punya zona waktu takdirnya masing-masing, dan waktumu sedang Allah siapkan dengan rapi.',
        source: 'QS. Al-Insyirah: 6 · Penenang Fase Usia 20-an'
      },
      ar: {
        category: 'اقتباس اليوم · مقارنة المسارات',
        text: 'تقدّم أقرانك في الرزق أو الزواج لا يعني تأخرك؛ لكل إنسان توقيتٌ كتبه الله له بدقة ورحمة.',
        source: 'سورة الشرح: 6 · طمأنينة الشباب'
      },
      en: {
        category: 'Daily Quote · Quarter-Life Timeline',
        text: 'Seeing peers reach milestones first does not mean you are falling behind. Everyone runs on their own divinely timed schedule, crafted just for you.',
        source: 'Qur’an 94:6 · Quarter-Life Comfort'
      }
    },
    {
      quoteId: 'qy-08',
      arabic: 'إِنَّ اللَّهَ لَا يَنْظُرُ إِلَىٰ صُوَرِكُمْ وَأَمْوَالِكُمْ وَلَكِنْ يَنْظُرُ إِلَىٰ قُلُوبِكُمْ وَأَعْمَالِكُمْ',
      hashtags: '#Aryalayl #AntiInsecure #SelfLoveIslami #HatiBersih',
      id: {
        category: 'Quote Harian · Mengatasi Insecure',
        text: 'Dunia menilai dari angka followers, merek baju, dan pencapaian luar. Allah menilai dari kebersihan hatimu dan kebaikan kecil yang kamu lakukan saat tak ada kamera yang merekam.',
        source: 'HR. Muslim · Obat Insecure Generasi Muda'
      },
      ar: {
        category: 'اقتباس اليوم · الثقة بالنفس',
        text: 'يقيس الناس بالمظاهر والأرقام، أما الله فينظر إلى صدق قلبك وما تقدمه من خير حين لا يراك أحد.',
        source: 'صحيح مسلم · علاج انعدام الثقة'
      },
      en: {
        category: 'Daily Quote · Overcoming Insecurity',
        text: 'The world measures followers, outfits, and status. Allah looks at the sincerity of your heart and the hidden kindness you do when no camera is watching.',
        source: 'Sahih Muslim · Healing Youth Insecurity'
      }
    },
    {
      quoteId: 'qy-09',
      arabic: 'وَمِنَ اللَّيْلِ فَتَهَجَّدْ بِهِ نَافِلَةً لَّكَ',
      hashtags: '#Aryalayl #Tahajud #CurhatKeAllah #SepertigaMalam',
      id: {
        category: 'Quote Harian · Curhat di Sepertiga Malam',
        text: 'Ada beban yang tak sanggup dipahami sahabat terdekat sekali pun. Lipat masalahmu, gelar sajadah di hening malam, dan ceritakan semuanya kepada Yang Maha Mendengar.',
        source: 'QS. Al-Isra’: 79 · Identitas Malam Aryalayl'
      },
      ar: {
        category: 'اقتباس اليوم · مناجاة الليل',
        text: 'ثمة هموم لا يستوعبها أقرب الأصحاب؛ فابسط سجادتك في سكون الليل وابثث شكواك لمن يسمع خفقات قلبك.',
        source: 'سورة الإسراء: 79 · سكون أرياليل'
      },
      en: {
        category: 'Daily Quote · Midnight Confiding',
        text: 'There are burdens even your closest friend cannot fully grasp. Roll out your prayer mat in the quiet night and whisper everything to the All-Hearing.',
        source: 'Qur’an 17:79 · Night Stillness of Aryalayl'
      }
    },
    {
      quoteId: 'qy-10',
      arabic: 'وَقُل رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
      hashtags: '#Aryalayl #BirrulWalidain #DoaOrangTua #AnakMuda',
      id: {
        category: 'Quote Harian · Berbakti di Tengah Kesibukan',
        text: 'Sesibuk apa pun mengejar mimpi di perantauan, sempatkan membalas pesan ibu dan mendoakan ayah. Sering kali pintu rezeki yang terasa seret terbuka karena senyum dan ridha orang tua.',
        source: 'QS. Al-Isra’: 24 · Bakti Anak Muda'
      },
      ar: {
        category: 'اقتباس اليوم · بر الوالدين',
        text: 'مهما شغلتك الدراسة أو العمل، لا تنسَ رسالة تطمئن بها قلب أمك ودعاءً لأبيك؛ فكم من باب رزق فُتح برضا الوالدين.',
        source: 'سورة الإسراء: 24 · بر الأبناء'
      },
      en: {
        category: 'Daily Quote · Honoring Parents While Busy',
        text: 'No matter how busy chasing dreams away from home, reply to your mother’s text and pray for your father. Often, closed doors open through their silent prayers.',
        source: 'Qur’an 17:24 · Youth Devotion to Parents'
      }
    },
    {
      quoteId: 'qy-11',
      arabic: 'أَحَبُّ الْأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ',
      hashtags: '#Aryalayl #Istiqamah #StepByStep #Konsisten',
      id: {
        category: 'Quote Harian · Istiqamah Pelan-Pelan',
        text: 'Nggak harus langsung sempurna dalam semalam. Satu halaman Al-Qur’an, shalat tepat waktu, dan menahan satu komentar buruk hari ini jauh lebih bernilai jika dijaga terus-menerus.',
        source: 'HR. Bukhari & Muslim · Rahasia Istiqamah'
      },
      ar: {
        category: 'اقتباس اليوم · الاستقامة خطوة بخطوة',
        text: 'لست مطالباً بالكمال في ليلة واحدة؛ صفحة من القرآن وصلوات في وقتها وكفّ أذىً اليوم أعظم أجراً إذا داومت عليها.',
        source: 'متفق عليه · سر الاستقامة'
      },
      en: {
        category: 'Daily Quote · Consistent Small Steps',
        text: 'You do not have to become perfect overnight. One page of Qur’an, prayers on time, and holding back one harsh comment count immensely when kept consistent.',
        source: 'Sahih Bukhari & Muslim · Steady Faith'
      }
    },
    {
      quoteId: 'qy-12',
      arabic: 'مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ',
      hashtags: '#Aryalayl #AdabSosmed #JagaJari #EtikaDigital',
      id: {
        category: 'Quote Harian · Adab di Dunia Maya',
        text: 'Sebelum mengetik komentar pedas atau ikut menyebar gosip yang belum jelas, tanyakan ke diri sendiri: "Apakah aku siap mempertanggungjawabkan ketikan ini di hadapan Allah?"',
        source: 'HR. Bukhari & Muslim · Etika Netizen Muslim'
      },
      ar: {
        category: 'اقتباس اليوم · أدب العالم الرقمي',
        text: 'قبل أن تكتب تعليقاً جارحاً أو تنشر خبراً غير موثوق، اسأل نفسك: هل أنا مستعد أن ألقى الله بهذه الكلمات؟',
        source: 'متفق عليه · أخلاق المسلم الرقمية'
      },
      en: {
        category: 'Daily Quote · Digital Etiquette',
        text: 'Before typing a sharp reply or sharing unverified gossip, ask yourself: "Am I ready to answer to Allah for these words on my screen?"',
        source: 'Sahih Bukhari & Muslim · Muslim Netizen Ethics'
      }
    },
    {
      quoteId: 'qy-13',
      arabic: 'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ',
      hashtags: '#Aryalayl #NiatLillah #HustleWithBarakah #MudaBerkarya',
      id: {
        category: 'Quote Harian · Mengejar Berkah Bukan Sekadar Cepat',
        text: 'Di era serba cepat yang menuntut kita selalu sibuk, luruskan kembali niat sebelum mulai bekerja. Sukses tanpa berkah hanya melelahkan jiwa, sedangkan amal karena Allah selalu menenangkan.',
        source: 'HR. Bukhari & Muslim · Kompas Aktivitas Muda'
      },
      ar: {
        category: 'اقتباس اليوم · البركة لا العجلة',
        text: 'في عصر السرعة وضجيج الإنجاز، جدّد نيتك لله قبل العمل؛ فالنجاح بلا بركة يرهق الروح، والعمل لله يورث الطمأنينة.',
        source: 'متفق عليه · بوصلة العمل الصالح'
      },
      en: {
        category: 'Daily Quote · Barakah Over Hustle',
        text: 'In a hurried culture obsessed with constant hustle, renew your intention before starting work. Success without barakah drains the soul; work for Allah brings peace.',
        source: 'Sahih Bukhari & Muslim · Purposeful Work'
      }
    },
    {
      quoteId: 'qy-14',
      arabic: 'ادْعُونِي أَسْتَجِبْ لَكُمْ',
      hashtags: '#Aryalayl #KekuatanDoa #Yakin #DoaPemuda',
      id: {
        category: 'Quote Harian · Doa yang Terasa Lama',
        text: 'Tidak ada doa tulus yang sia-sia. Jika belum turun hari ini, Allah sedang mematangkan dirimu agar siap menerima pemberian yang jauh lebih indah dari yang kamu minta.',
        source: 'QS. Ghafir: 60 · Keyakinan Doa'
      },
      ar: {
        category: 'اقتباس اليوم · الدعاء الذي ننتظره',
        text: 'لا يضيع دعاءٌ صادق عند الله؛ فإن تأخرت الإجابة فاعلم أن الله يهيئك لعطاء أجمل وأكمل مما سألت.',
        source: 'سورة غافر: 60 · يقين الدعاء'
      },
      en: {
        category: 'Daily Quote · Waiting on Answered Prayers',
        text: 'No sincere prayer is ever wasted. If it has not arrived today, Allah is preparing you to hold something far more beautiful than what you asked for.',
        source: 'Qur’an 40:60 · Certainty in Du‘a'
      }
    },
    {
      quoteId: 'qy-15',
      arabic: 'فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ',
      hashtags: '#Aryalayl #AllahDekat #NeverAlone #PenawarKesepian',
      id: {
        category: 'Quote Harian · Merasa Sendirian di Keramaian',
        text: 'Kamu bisa merasa kesepian meski dikelilingi ratusan orang di kampus atau tempat kerja. Namun sekali saja hatimu memanggil-Nya, Allah lebih dekat dari urat lehermu sendiri.',
        source: 'QS. Al-Baqarah: 186 · Kehadiran Ilahi'
      },
      ar: {
        category: 'اقتباس اليوم · الوحدة وسط الزحام',
        text: 'قد تشعر بالوحدة رغم وجود المئات حولك، لكن بمجرد أن يناديه قلبك فالله قريب مجيب أقرب إليك من حبل الوريد.',
        source: 'سورة البقرة: 186 · أنيس المنفردين'
      },
      en: {
        category: 'Daily Quote · Lonely in a Crowd',
        text: 'You can feel completely alone in a crowded campus or office. Yet the moment your heart calls out to Him, Allah is closer than your own jugular vein.',
        source: 'Qur’an 2:186 · Divine Closeness'
      }
    },
    {
      quoteId: 'qy-16',
      arabic: 'إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَّوْقُوتًا',
      hashtags: '#Aryalayl #ShalatTepatWaktu #Prioritas #RechargeIman',
      id: {
        category: 'Quote Harian · Shalat di Tengah Padatnya Deadline',
        text: 'Berhenti lima menit untuk wudhu dan shalat saat adzan berkumandang bukanlah penghambat produktivitas—justru itulah momen menyambung energi langsung dengan Pemilik segala urusan.',
        source: 'QS. An-Nisa’: 103 · Prioritas Anak Muda'
      },
      ar: {
        category: 'اقتباس اليوم · الصلاة وسط الانشغال',
        text: 'توقفك دقائق للوضوء والصلاة عند الأذان ليس تعطيلاً لإنجازك، بل هو استمدادٌ للقوة والبركة من مدبّر الأمور.',
        source: 'سورة النساء: 103 · أولويات الشباب'
      },
      en: {
        category: 'Daily Quote · Prayer Amid Tight Deadlines',
        text: 'Pausing five minutes to make wudhu and pray when the adhan calls never slows your success—it reconnects you directly to the Owner of all affairs.',
        source: 'Qur’an 4:103 · Youth Priorities'
      }
    },
    {
      quoteId: 'qy-17',
      arabic: 'قُل لَّن يُصِيبَنَا إِلَّا مَا كَتَبَ اللَّهُ لَنَا',
      hashtags: '#Aryalayl #Qadarullah #Tenang #TawakalMuda',
      id: {
        category: 'Quote Harian · Rencana Berantakan',
        text: 'Ketika rencana yang kamu susun matang tiba-tiba batal, jangan terburu-buru kecewa. Sering kali rencana kita gagal justru agar rencana Allah yang lebih baik bisa berjalan.',
        source: 'QS. At-Taubah: 51 · Keyakinan pada Takdir Baik'
      },
      ar: {
        category: 'اقتباس اليوم · حين تتغير الخطط',
        text: 'إذا تعثّرت خطتك التي أحكمت ترتيبها فلا تحزن سريعاً؛ فكم من تعثّر في تدبيرنا يفتح الطريق لتدبير الله الأجمل.',
        source: 'سورة التوبة: 51 · حسن الظن بالله'
      },
      en: {
        category: 'Daily Quote · When Plans Fall Apart',
        text: 'When carefully laid plans suddenly unravel, do not rush into despair. Often our plans break open only so Allah’s wiser plan can unfold.',
        source: 'Qur’an 9:51 · Trusting Divine Decree'
      }
    },
    {
      quoteId: 'qy-18',
      arabic: 'وَنُنَزِّلُ مِنَ الْقُرْآنِ مَا هُوَ شِفَاءٌ وَرَحْمَةٌ لِّلْمُؤْمِنِينَ',
      hashtags: '#Aryalayl #HealingQuran #Tadabbur #ObatGelisah',
      id: {
        category: 'Quote Harian · Penawar Hati yang Gelisah',
        text: 'Saat dada sesak tanpa sebab yang jelas, buka mushafmu walau hanya lima ayat dan baca artinya perlahan. Al-Qur’an selalu tahu kalimat mana yang paling dibutuhkan hatimu hari ini.',
        source: 'QS. Al-Isra’: 82 · Terapi Al-Qur’an'
      },
      ar: {
        category: 'اقتباس اليوم · القرآن شفاء القلوب',
        text: 'حين يضيق صدرك بلا سبب ظاهر، افتح مصحفك ولو لخمس آيات وتدبّر معناها؛ فالقرآن يداوي الجرح الذي لا يعرفه أحد.',
        source: 'سورة الإسراء: 82 · شفاء الأرواح'
      },
      en: {
        category: 'Daily Quote · Medicine for Anxious Hearts',
        text: 'When your chest tightens without an obvious reason, open the Qur’an for even five verses and reflect slowly. It always knows the exact words your heart needs today.',
        source: 'Qur’an 17:82 · Qur’anic Healing'
      }
    },
    {
      quoteId: 'qy-19',
      arabic: 'قُل لِّلْمُؤْمِنِينَ يَغُضُّوا مِنْ أَبْصَارِهِمْ وَيَحْفَظُوا فُرُوجَهُمْ',
      hashtags: '#Aryalayl #JagaPandangan #Iffah #IntegritasMuda',
      id: {
        category: 'Quote Harian · Menjaga Diri di Era Digital',
        text: 'Kemuliaan diri bukan hanya dijaga di ruang publik saat dilihat orang, melainkan juga saat sendirian menatap layar di malam hari. Malu kepada Allah adalah perisai terkuatmu.',
        source: 'QS. An-Nur: 30 · Menjaga Kehormatan Diri'
      },
      ar: {
        category: 'اقتباس اليوم · العفة في العصر الرقمي',
        text: 'الشرف الحقيقي يُصان في الخلوات أمام الشاشات كما يُصان أمام الناس؛ والحياء من الله هو حصنك الأعظم.',
        source: 'سورة النور: 30 · صيانة النفس'
      },
      en: {
        category: 'Daily Quote · Integrity in Private',
        text: 'True dignity is guarded not only in public spaces where people watch, but also alone with your screen late at night. Modesty before Allah is your strongest shield.',
        source: 'Qur’an 24:30 · Guarding Dignity'
      }
    },
    {
      quoteId: 'qy-20',
      arabic: 'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ',
      hashtags: '#Aryalayl #JodohTerbaik #MemantaskanDiri #DoaMuda',
      id: {
        category: 'Quote Harian · Menanti Pasangan Terbaik',
        text: 'Daripada gelisah memikirkan siapa jodohmu nanti, sibukkan diri membangun akhlak, ilmu, dan kemandirian hari ini. Orang baik sedang dipersiapkan Allah untuk bertemu pribadi yang terus bertumbuh.',
        source: 'QS. Al-Furqan: 74 · Refleksi Cinta & Kesabaran'
      },
      ar: {
        category: 'اقتباس اليوم · السعي نحو الاستقرار',
        text: 'بدل القلق حول شريك المستقبل، انشغل اليوم ببناء أخلاقك وعلمك واستقرارك؛ فالله يجمع الطيبين في الوقت الأنسب.',
        source: 'سورة الفرقان: 74 · صبر الشباب'
      },
      en: {
        category: 'Daily Quote · Growing Before Meeting',
        text: 'Instead of worrying endlessly about who you will marry, focus today on building character, knowledge, and steadiness. Growth attracts righteous companionship in Allah’s timing.',
        source: 'Qur’an 25:74 · Patience & Self-Growth'
      }
    },
    {
      quoteId: 'qy-21',
      arabic: 'مَا نَقَصَتْ صَدَقَةٌ مِّن مَّالٍ',
      hashtags: '#Aryalayl #SedekahMuda #Berbagi #BerkahRezeki',
      id: {
        category: 'Quote Harian · Berbagi Meski Masih Merintis',
        text: 'Jangan tunggu saldo jutaan baru belajar memberi. Uang jajan kecil yang kamu bagikan kepada teman yang kesusahan atau orang tua di pinggir jalan justru mengundang keberkahan besar.',
        source: 'HR. Muslim · Etos Filantropi Remaja'
      },
      ar: {
        category: 'اقتباس اليوم · العطاء ولو بالقليل',
        text: 'لا تنتظر الغنى لتبدأ العطاء؛ فالصدقة اليسيرة من مصروفك اليوم قد تفتح لك أبواب البركة والتوفيق.',
        source: 'صحيح مسلم · روح العطاء الشبابي'
      },
      en: {
        category: 'Daily Quote · Giving While Building Up',
        text: 'Do not wait until you are wealthy to start giving. Even small kindness shared from a student budget invites immense blessing into what remains.',
        source: 'Sahih Muslim · Youth Generosity'
      }
    },
    {
      quoteId: 'qy-22',
      arabic: 'لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ',
      hashtags: '#Aryalayl #Syukur #HalKecil #MindfulnessIslami',
      id: {
        category: 'Quote Harian · Bahagia dari Hal Sederhana',
        text: 'Sering kali kita lupa bahwa hal yang hari ini kita anggap biasa—badan sehat, masih bisa bernapas lega, ada makanan hangat—adalah doa yang sedang dipanjatkan jutaan orang lain.',
        source: 'QS. Ibrahim: 7 · Syukur Harian'
      },
      ar: {
        category: 'اقتباس اليوم · شكر النعم الصغيرة',
        text: 'كثيراً ما نغفل أن ما نعدّه أمراً عادياً اليوم — من عافية وتنفس هادئ وطعام ميسّر — هو أمنية يتمناها كثيرون.',
        source: 'سورة إبراهيم: 7 · ثقافة الامتنان'
      },
      en: {
        category: 'Daily Quote · Gratitude for Everyday Gifts',
        text: 'We often forget that what feels ordinary today—health, an easy breath, a warm meal—is the exact blessing millions are praying for right now.',
        source: 'Qur’an 14:7 · Daily Gratitude'
      }
    },
    {
      quoteId: 'qy-23',
      arabic: 'لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ',
      hashtags: '#Aryalayl #KontrolEmosi #Dewasa #AkhlakMuda',
      id: {
        category: 'Quote Harian · Mengendalikan Emosi',
        text: 'Kedewasaan sejati bukan terlihat dari seberapa tajam balasanmu saat dipancing emosi, melainkan dari kemampuanmu diam sejenak, beristighfar, dan memilih cara bicara yang bermartabat.',
        source: 'HR. Bukhari & Muslim · Kecerdasan Emosional Islami'
      },
      ar: {
        category: 'اقتباس اليوم · ضبط النفس عند الغضب',
        text: 'لا يُقاس النضج بحدة ردّك عند الاستفزاز، بل بقدرتك على الصمت لحظة والاستغفار واختيار الكلمة الراقية.',
        source: 'متفق عليه · النضج العاطفي'
      },
      en: {
        category: 'Daily Quote · Emotional Mastery',
        text: 'True maturity is not how sharply you clap back when provoked, but your strength to pause, seek forgiveness, and speak with dignity.',
        source: 'Sahih Bukhari & Muslim · Prophetic Composure'
      }
    },
    {
      quoteId: 'qy-24',
      arabic: 'رَكْعَتَا الْفَجْرِ خَيْرٌ مِنَ الدُّنْيَا وَمَا فِيهَا',
      hashtags: '#Aryalayl #PejuangSubuh #PagiBerkah #AwaliDenganAllah',
      id: {
        category: 'Quote Harian · Memulai Pagi dengan Kemenangan',
        text: 'Sebelum membuka notifikasi grup atau daftar kerjaan, menangkan dirimu lebih dulu di waktu Subuh. Pagi yang dimulai bersama Allah jarang terasa kacau sepanjang harinya.',
        source: 'HR. Muslim · Rutinitas Pagi Anak Muda'
      },
      ar: {
        category: 'اقتباس اليوم · انتصار الفجر',
        text: 'قبل أن تفتح إشعارات هاتفك وجدول أعمالك، انتصر لنفسك في صلاة الفجر؛ فاليوم الذي يبدأ مع الله تحفّه البركة.',
        source: 'صحيح مسلم · بداية الصباح'
      },
      en: {
        category: 'Daily Quote · Winning the Morning',
        text: 'Before opening notifications or to-do lists, win your first battle at Fajr. A day anchored with Allah at dawn rarely unravels in chaos.',
        source: 'Sahih Muslim · Dawn Routine'
      }
    },
    {
      quoteId: 'qy-25',
      arabic: 'لَا تَتَمَنَّوْا مَا فَضَّلَ اللَّهُ بِهِ بَعْضَكُمْ عَلَىٰ بَعْضٍ',
      hashtags: '#Aryalayl #AntiIri #RezekiTertukar #Qanaah',
      id: {
        category: 'Quote Harian · Rezeki Tak Pernah Tertukar',
        text: 'Keberhasilan temanmu tidak mengambil jatah rezekimu sedikit pun. Ikut bahagia saat orang lain berhasil justru membuat hatimu lapang dan mudah menerima karunia Allah berikutnya.',
        source: 'QS. An-Nisa’: 32 · Hati yang Qana’ah'
      },
      ar: {
        category: 'اقتباس اليوم · سلامة الصدر والرزق',
        text: 'نجاح غيرك لا ينتقص من نصيبك شيئاً؛ بل فرحك بخير الناس يشرح صدرك ويجلب إليك مزيداً من فضل الله.',
        source: 'سورة النساء: 32 · غنى النفس'
      },
      en: {
        category: 'Daily Quote · Your Portion Is Secure',
        text: 'Another person’s success takes nothing away from your provision. Being genuinely happy for others keeps your heart spacious for Allah’s next gift to you.',
        source: 'Qur’an 4:32 · Contentment of Heart'
      }
    },
    {
      quoteId: 'qy-26',
      arabic: 'فَاسْتَقِمْ كَمَا أُمِرْتَ',
      hashtags: '#Aryalayl #BeraniPrinsip #AntiIkutArus #RemajaBerkarakter',
      id: {
        category: 'Quote Harian · Berani Punya Prinsip',
        text: 'Tidak apa-apa terlihat berbeda karena menolak hal yang Allah larang. Lebih baik kehilangan validasi sesaat dari pergaulan daripada kehilangan ketenangan batin di hadapan Allah.',
        source: 'QS. Hud: 112 · Keteguhan Karakter Pemuda'
      },
      ar: {
        category: 'اقتباس اليوم · الثبات على المبدأ',
        text: 'لا بأس أن تبدو مختلفاً لرفضك ما حرّم الله؛ ففقدان مجاراة عابرة أهون من فقدان سكينة قلبك مع الله.',
        source: 'سورة هود: 112 · قوة الشخصية'
      },
      en: {
        category: 'Daily Quote · Standing by Your Principles',
        text: 'It is okay to look different when refusing what Allah forbade. Better to lose temporary crowd approval than to lose inner peace before Allah.',
        source: 'Qur’an 11:112 · Moral Courage'
      }
    },
    {
      quoteId: 'qy-27',
      arabic: 'اغْتَنِمْ خَمْسًا قَبْلَ خَمْسٍ: شَبَابَكَ قَبْلَ هَرَمِكَ',
      hashtags: '#Aryalayl #MasaMuda #KaryaBermanfaat #Legacy',
      id: {
        category: 'Quote Harian · Energi Masa Muda',
        text: 'Masa muda bukan waktu untuk menunda kebaikan sampai tua nanti. Gunakan tenagamu sekarang untuk menuntut ilmu, membangun keahlian, dan meninggalkan jejak manfaat seluas-luasnya.',
        source: 'HR. Al-Hakim · Pesan Emas untuk Generasi Muda'
      },
      ar: {
        category: 'اقتباس اليوم · طاقة الشباب',
        text: 'ليس الشباب وقتاً لتأجيل الطاعة والعطاء إلى الكبر؛ استثمر قوتك اليوم في طلب العلم وبناء المهارة وصناعة أثرٍ نافع.',
        source: 'مستدرك الحاكم · اغتنام الشباب'
      },
      en: {
        category: 'Daily Quote · Investing Youthful Energy',
        text: 'Youth is not meant for postponing goodness until old age. Invest your energy today in learning, mastering craft, and building a legacy of benefit.',
        source: 'Al-Mustadrak al-Hakim · Value of Youth'
      }
    },
    {
      quoteId: 'qy-28',
      arabic: 'إِنَّ الْحَسَنَاتِ يُذْهِبْنَ السَّيِّئَاتِ',
      hashtags: '#Aryalayl #LembaranBaru #ForgiveYourself #Hijrah',
      id: {
        category: 'Quote Harian · Memaafkan Diri Sendiri',
        text: 'Menyesali kesalahan masa lalu itu tanda iman, tapi terus-menerus membenci diri sendiri tidak membantu melangkah. Ganti kesalahan kemarin dengan kebaikan nyata hari ini.',
        source: 'QS. Hud: 114 · Terapi Penyesalan Positif'
      },
      ar: {
        category: 'اقتباس اليوم · صفحة جديدة',
        text: 'الندم على الخطأ علامة إيمان، لكن استمرار جلد الذات يعيق المسير؛ امحُ زلة الأمس بحسنة صادقة اليوم.',
        source: 'سورة هود: 114 · التفاؤل والعمل'
      },
      en: {
        category: 'Daily Quote · Moving Past Regret',
        text: 'Feeling remorse over past mistakes shows a living heart, yet staying trapped in self-hate halts your growth. Follow yesterday’s slip with today’s sincere good deed.',
        source: 'Qur’an 11:114 · Positive Renewal'
      }
    },
    {
      quoteId: 'qy-29',
      arabic: 'وَتَزَوَّدُوا فَإِنَّ خَيْرَ الزَّادِ التَّقْوَىٰ',
      hashtags: '#Aryalayl #RechargeIman #MajelisIlmu #SahabatIlmu',
      id: {
        category: 'Quote Harian · Mengisi Ulang Iman',
        text: 'Seperti baterai HP yang perlu diisi setiap hari agar tidak mati, iman anak muda juga butuh dicharge lewat majelis ilmu, baca kitab, dan lingkungan yang mengingatkan kepada kebaikan.',
        source: 'QS. Al-Baqarah: 197 · Perawatan Iman Harian'
      },
      ar: {
        category: 'اقتباس اليوم · شحن الإيمان',
        text: 'كما يحتاج هاتفك للشحن كل يوم، يحتاج إيمانك إلى مجالس العلم والقراءة والصحبة التي تذكرك بالله.',
        source: 'سورة البقرة: 197 · تعهد الإيمان'
      },
      en: {
        category: 'Daily Quote · Recharging Your Faith',
        text: 'Just as your phone needs daily charging so it does not die, young hearts need recharging through beneficial study, reading, and uplifting company.',
        source: 'Qur’an 2:197 · Spiritual Recharge'
      }
    },
    {
      quoteId: 'qy-30',
      arabic: 'لَا يَزَالُ لِسَانُكَ رَطْبًا مِنْ ذِكْرِ اللَّهِ',
      hashtags: '#Aryalayl #DzikirDijalan #TenangDiKeramaian #RemajaIslami',
      id: {
        category: 'Quote Harian · Dzikir di Tengah Kemacetan',
        text: 'Saat macet di jalan, antre panjang, atau berjalan menuju kelas, ubah detik-detik menunggu menjadi istighfar dan shalawat. Hati menjadi ringan meski jadwal hidup sangat padat.',
        source: 'HR. At-Tirmidzi · Amalan Ringan di Perjalanan'
      },
      ar: {
        category: 'اقتباس اليوم · الذكر في الطريق',
        text: 'في زحام الطريق أو أوقات الانتظار، حوّل تلك الدقائق إلى استغفار وصلاة على النبي ﷺ؛ فسيخفّ قلبك مهما ضاق يومك.',
        source: 'سنن الترمذي · راحة القلب'
      },
      en: {
        category: 'Daily Quote · Dhikr in Everyday Traffic',
        text: 'In traffic, long lines, or walking between classes, turn idle minutes into istighfar and salawat. The heart grows remarkably light even on the busiest days.',
        source: 'Jami‘ al-Tirmidhi · Everyday Remembrance'
      }
    },
    {
      quoteId: 'qy-31',
      arabic: 'وَالْآخِرَةُ خَيْرٌ وَأَبْقَىٰ',
      hashtags: '#Aryalayl #TujuanHidup #MindsetAkhir #InspirasiMuda',
      id: {
        category: 'Quote Harian · Mengingat Arah Pulang',
        text: 'Kejarlah cita-cita setinggi langit, bangun karier dan karya terbaikmu, namun jangan pernah lupa: dunia hanyalah ruang singgah. Pastikan setiap langkah tetap membawa bekal terindah untuk pulang.',
        source: 'QS. Al-A’la: 17 · Visi Agung Pemuda Muslim'
      },
      ar: {
        category: 'اقتباس اليوم · وجهة السفر الحقيقية',
        text: 'اطمح لأعلى المراتب وأبدع في عملك ودراستك، لكن تذكّر دوماً أن الدنيا محطة عبور؛ فاحرص أن يكون معك أجمل زاد ليوم الرجوع.',
        source: 'سورة الأعلى: 17 · الرؤية الكبرى للشباب'
      },
      en: {
        category: 'Daily Quote · Keeping Your Final Compass',
        text: 'Chase ambitious goals and build excellence in your craft, yet never forget: this world is a brief stopover. Carry the noblest provisions for the journey home.',
        source: 'Qur’an 87:17 · Ultimate Youth Vision'
      }
    }
  ];

  function getLocalDateKey(date = new Date()) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function getDaySerial(date = new Date()) {
    return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
  }

  function resolveLang(langArg) {
    return langArg || window.AryalaylI18n?.getLang?.() || 'id';
  }

  function formatYouthQuote(item, lang) {
    const l = lang === 'ar' || lang === 'en' ? lang : 'id';
    const copy = item[l] || item.id;
    return {
      id: item.quoteId,
      component: item.component || 'remaja',
      isDailyYouth: true,
      arabic: item.arabic,
      category: copy.category,
      text: copy.text,
      source: copy.source,
      hashtags: item.hashtags
    };
  }

  function getDailyYouthQuote(langArg, date = new Date()) {
    const lang = resolveLang(langArg);
    const serial = getDaySerial(date);
    const idx = ((serial % DAILY_YOUTH_QUOTES.length) + DAILY_YOUTH_QUOTES.length) % DAILY_YOUTH_QUOTES.length;
    return formatYouthQuote(DAILY_YOUTH_QUOTES[idx], lang);
  }

  function getRotatedYouthQuotes(langArg, date = new Date()) {
    const lang = resolveLang(langArg);
    const serial = getDaySerial(date);
    const total = DAILY_YOUTH_QUOTES.length;
    const startIdx = ((serial % total) + total) % total;
    const rotated = [];
    for (let i = 0; i < total; i++) {
      rotated.push(formatYouthQuote(DAILY_YOUTH_QUOTES[(startIdx + i) % total], lang));
    }
    return rotated;
  }

  function getAllQuotesForToday(langArg, date = new Date()) {
    const lang = resolveLang(langArg);
    const youthList = getRotatedYouthQuotes(lang, date);
    const coreQuotes = window.ARYALAYL_DATA_I18N?.getLocalizedQuotes?.(lang) || window.ARYALAYL_QUOTES || [];
    return [...youthList, ...coreQuotes];
  }

  function getFormattedToday(langArg, date = new Date()) {
    const lang = resolveLang(langArg);
    const locale = lang === 'ar' ? 'ar-SA' : lang === 'en' ? 'en-US' : 'id-ID';
    try {
      return new Intl.DateTimeFormat(locale, {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      }).format(date);
    } catch {
      return getLocalDateKey(date);
    }
  }

  function getDailyEditionNumber(date = new Date()) {
    const serial = getDaySerial(date);
    return ((serial % DAILY_YOUTH_QUOTES.length) + DAILY_YOUTH_QUOTES.length) % DAILY_YOUTH_QUOTES.length + 1;
  }

  window.ARYALAYL_DAILY_QUOTES_BANK = DAILY_YOUTH_QUOTES;
  window.AryalaylDailyQuotes = {
    getLocalDateKey,
    getDaySerial,
    getDailyYouthQuote,
    getRotatedYouthQuotes,
    getAllQuotesForToday,
    getFormattedToday,
    getDailyEditionNumber
  };
})();
