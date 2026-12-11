/* ==========================================================================
   ARYALAYL — Edisi Panjang Lengkap: Al-Bidayah wa an-Nihayah (Bagian 1–11)
   Karya: Al-Imam Al-Hafizh Ibnu Katsir ad-Dimasyqi (701–774 H)
   Rujukan Primer: Al-Bidayah wa an-Nihayah (Dar Ibn Katsir / Tahqiq Al-Arnauth),
   Al-Qur'an Al-Karim, Shahih Al-Bukhari, Shahih Muslim, Musnad Ahmad, Sirah Ibnu Hisyam.
   ========================================================================== */

(function () {
  const store = (window.ARYALAYL_CHAPTERS = window.ARYALAYL_CHAPTERS || {});
  const P = window.ARYALAYL_PLATES || {};

  function appendChapters(volId, extraChapters) {
    if (!store[volId]) return;
    if (!Array.isArray(store[volId].chapters)) store[volId].chapters = [];
    store[volId].chapters.push(...extraChapters);
  }

  // Helper to append rich scholarly prose paragraphs + primary reference note to every existing chapter in a volume
  function enrichExistingChapters(volId, notesByIdx) {
    const vol = store[volId];
    if (!vol || !Array.isArray(vol.chapters)) return;
    vol.chapters.forEach((ch, idx) => {
      const add = notesByIdx[idx];
      if (!add) return;
      if (add.id) ch.id = [...(Array.isArray(ch.id) ? ch.id : [ch.id]), ...add.id];
      if (add.ar) ch.ar = [...(Array.isArray(ch.ar) ? ch.ar : [ch.ar]), ...add.ar];
      if (add.en) ch.en = [...(Array.isArray(ch.en) ? ch.en : [ch.en]), ...add.en];
    });
  }

  /* ---------- BAGIAN 1: Pendalaman Penciptaan, Nabi Idris, Hud, Shalih, Luth & Ismail ---------- */
  appendChapters('bn-1', [
    {
      title: {
        id: 'Bab 5: Nabi Idris AS, Hikmah Ilmu Pengetahuan & Awal Generasi Setelah Adam',
        ar: 'الفصل الخامس: نبي الله إدريس عليه السلام وبدء العلم والكتابة',
        en: 'Chapter 5: Prophet Idris (AS), Early Wisdom & the Generations After Adam'
      },
      id: [
        'Setelah wafatnya Nabi Adam AS dan masa kenabian putranya, Nabi Syits AS yang menerima lima puluh shahifah wahyu, Imam Ibnu Katsir menuturkan perjalanan Nabi Idris AS—seorang nabi yang dipuji langsung dalam Al-Qur’an sebagai pribadi yang sangat jujur lagi diangkat ke tempat yang tinggi (QS. Maryam: 56–57). Para ulama ahli sejarah dan tafsir mencatat bahwa pada masa Idris AS mulai berkembang keterampilan menulis dengan pena, menenun pakaian, serta pengamatan peredaran benda langit untuk menata kehidupan manusia.',
        'Ibnu Katsir mengutip hadits shahih peristiwa Mi’raj dalam Shahih Al-Bukhari dan Shahih Muslim ketika Rasulullah ﷺ berjumpa dengan Nabi Idris AS di langit keempat, dan Idris menyambut beliau dengan sapaan hangat: "Selamat datang saudara yang shalih dan nabi yang shalih." Melalui kisah ini, Ibnu Katsir menegaskan bahwa ilmu pengetahuan yang bermanfaat dan ketakwaan berjalan berdampingan sejak generasi awal manusia.',
        'Namun beberapa abad setelah generasi shalih itu berlalu, muncul lima tokoh saleh di tengah kaumnya—Wadd, Suwa’, Yaghuts, Ya’uq, dan Nasr. Ketika mereka wafat, setan membisikkan kepada masyarakat agar membuat patung mereka di tempat majelis sebagai pengingat semangat ibadah. Generasi pertama tidak menyembah patung tersebut, tetapi setelah ilmu memudar pada generasi berikutnya, patung-patung itu mulai disembah sebagai tandingan Allah—inilah titik awal munculnya kesyirikan di muka bumi sebagaimana diriwayatkan Imam Al-Bukhari dari Ibnu Abbas RA.'
      ],
      ar: [
        'بعد وفاة آدم عليه السلام وقيام ولده شيث عليه السلام بحمل الأمانة والصحف المنزلة، ينتقل الإمام ابن كثير إلى سيرة نبي الله إدريس عليه السلام الذي أثنى الله عليه في القرآن بأنه كان صديقاً نبياً ورفعه مكاناً علياً. ويذكر المؤرخون أنه أول من خط بالقلم، وتعلم الناس في عهده كثيراً من أسباب العمران والصناعة النافعة.',
        'ويستشهد ابن كثير بحديث المعراج الصحيح في البخاري ومسلم حين لقي النبي صلى الله عليه وسلم إدريس عليه السلام في السماء الرابعة فرحّب به قائلاً: مرحباً بالأخ الصالح والنبي الصالح، ليؤكد أن العلم النافع والعبادة الصادقة مقترنان منذ فجر التاريخ الإنساني.',
        'ثم يبين كيف تسلل الشرك لأول مرة إلى بني آدم بعد قرون من التوحيد؛ إذ مات خمسة من الصالحين هم ودّ وسواع ويغوث ويعوق ونسر، فوسوس الشيطان لقومهم أن ينصبوا لهم تماثيل في مجالسهم للذكرى، فلما ذهب ذلك الجيل واندثر العلم عُبدت تلك التماثيل من دون الله، كما صح عن ابن عباس رضي الله عنهما.'
      ],
      en: [
        'Following the passing of Adam (AS) and the stewardship of his son Shith, Imam Ibn Kathir turns to Prophet Idris (AS), praised in the Qur’an as a man of truth and a prophet raised to a lofty station (Surah Maryam 19:56–57). Early historians record that writing with the pen and foundational crafts flourished during his era.',
        'Ibn Kathir cites the authentic Mi’raj narration in Sahih al-Bukhari and Sahih Muslim wherein Prophet Muhammad ﷺ met Idris (AS) in the fourth heaven and was warmly greeted as a righteous brother and prophet—demonstrating that beneficial knowledge and devotion walked hand in hand from humanity’s earliest epochs.',
        'Centuries later, five devout elders—Wadd, Suwa’, Yaghuth, Ya’uq, and Nasr—passed away. Whispering to grieving townsfolk, Satan encouraged them to erect memorials in their gathering halls. While the first generation never worshipped them, once knowledge faded in later generations, those statues became idols—marking the historical origin of idolatry as reported by Ibn Abbas in Sahih al-Bukhari.'
      ]
    },
    {
      title: {
        id: 'Bab 6: Kisah Nabi Luth AS, Negeri Sodom & Pelajaran Moral Lintas Zaman',
        ar: 'الفصل السادس: نبي الله لوط عليه السلام وأهل سدوم وعبر التاريخ',
        en: 'Chapter 6: Prophet Lut (AS), the Cities of Sodom & Timeless Moral Lessons'
      },
      id: [
        'Sezaman dengan Nabi Ibrahim AS, keponakannya Nabi Luth AS diutus Allah ke lembah subur Sodom dan Gomora di sekitar Laut Mati. Meski dikaruniai tanah yang makmur dan jalur perdagangan yang ramai, penduduk kota itu terjerumus dalam penyimpangan moral yang belum pernah dilakukan umat mana pun sebelumnya, disertai perampokan terhadap para musafir dan hilangnya rasa malu di ruang publik.',
        'Selama bertahun-tahun Nabi Luth menyeru mereka kembali kepada fitrah yang suci dan kesantunan bermasyarakat. Namun seruan kasih sayang itu justru dibalas dengan ancaman pengusiran: "Usirlah keluarga Luth dari negeri kalian, sesungguhnya mereka adalah orang-orang yang berpura-pura menyucikan diri." Betapa seringnya dalam sejarah, kebenaran dicemooh oleh masyarakat yang terlena oleh kebatilan.',
        'Hingga suatu sore datanglah para malaikat—Jibril, Mikail, dan Israfil—dalam wujud pemuda berwajah mulia setelah sebelumnya singgah membawa kabar gembira kelahiran Ishaq di rumah Ibrahim AS. Pada malam yang sunyi itu para malaikat memerintahkan Luth membawa keluarganya yang beriman keluar dari kota sebelum fajar menyingsing. Saat fajar tiba, negeri yang membangkang itu dibalikkan dan dihujani batu tanah terbakar, menyisakan jejak sejarah yang masih menjadi peringatan hingga kini (QS. Hud: 77–83).'
      ],
      ar: [
        'بالتزامن مع دعوة الخليل إبراهيم عليه السلام بعث الله ابن أخيه لوطاً عليه السلام إلى مدن سدوم الخصبة قرب البحر الميت. ورغم ما أُوتيه أهلها من رخاء وتجارة فقد انغمسوا في فاحشة لم يسبقهم بها أحد من العالمين، مع قطع السبيل وإتيان المنكر في مجالسهم علانيةً.',
        'ظل لوط عليه السلام ينصحهم برفق ويدعوهم إلى الفطرة السليمة، لكنهم قابلوه بالاستهزاء والتهديد بالإخراج من القرية لأن أهله يتطهرون. وفي ذلك مشهد يتكرر عبر التاريخ حين يضيق أهل الباطل بصوت الاستقامة.',
        'ثم جاءت الملائكة الكرام في صورة ضيوف بعد أن بشروا إبراهيم بإسحاق، فأمروا لوطاً أن يسري بأهله بقطع من الليل قبل الصبح. وعند إشراق الفجر نزل أمر الله فجُعل عاليها سافلها وأُمطرت بحجارة من سجيل، لتبقى عبرةً خالدة للأجيال (سورة هود: 77–83).'
      ],
      en: [
        'Contemporary with Prophet Ibrahim (AS), his nephew Prophet Lut (AS) was dispatched to the prosperous settlements of Sodom near the Dead Sea. Despite abundant agriculture and trade, the inhabitants sank into unprecedented moral corruption, highway robbery, and public brazenness.',
        'For years Lut called them back to human dignity and natural uprightness, only to be met with mockery and threats of exile because his household insisted on purity. In this pattern, Ibn Kathir notes a recurring historical lesson: societies intoxicated by excess often resent the voice of conscience.',
        'Finally, angels arrived in human guise after bearing glad tidings of Ishaq to Ibrahim. Instructing Lut to depart with the believers in the quiet hours before dawn, divine decree overtook the defiant cities at daybreak, leaving a stark historical monument recorded in Surah Hud (11:77–83).'
      ]
    }
  ]);

  /* ---------- BAGIAN 2: Pendalaman Kisah Yusuf, Musa, Khidir, Thalut-Jalut & Ashhabul Kahfi ---------- */
  appendChapters('bn-2', [
    {
      title: {
        id: 'Bab 5: Pertemuan Nabi Musa AS dengan Nabi Khidir AS — Etika Menuntut Ilmu',
        ar: 'الفصل الخامس: رحلة موسى عليه السلام إلى الخضر وآداب طلب العلم',
        en: 'Chapter 5: Prophet Musa’s Journey to al-Khidr — Ethics of Seeking Knowledge'
      },
      id: [
        'Di sela kisah besar kepemimpinan Nabi Musa AS, Imam Ibnu Katsir menguraikan secara mendalam perjalanan ilmiah Musa menuju pertemuan dua lautan (Majma’ul Bahrain) bersama pembantunya Yusya’ bin Nun, sebagaimana diabadikan dalam Surah Al-Kahfi ayat 60–82 dan hadits panjang dalam Shahih Al-Bukhari dari Ubay bin Ka’ab RA. Kisah ini bermula ketika seseorang bertanya kepada Musa siapakah manusia paling berilmu di muka bumi, lalu Allah mewahyukan bahwa ada seorang hamba shalih yang dianugerahi ilmu hikmah khusus di pertemuan dua laut.',
        'Tanpa rasa gengsi meski berstatus rasul Ulul Azmi yang berbicara langsung dengan Allah, Musa segera menempuh perjalanan jauh dengan rendah hati. Saat berjumpa Khidir, ia memohon izin dengan kalimat penuh adab: "Bolehkah aku mengikutimu supaya engkau mengajarkan kepadaku sebagian dari ilmu yang benar yang telah diajarkan kepadamu?" Sikap inilah yang dipuji para ulama sebagai fondasi adab setiap penuntut ilmu sepanjang zaman.',
        'Tiga peristiwa misterius yang terjadi di sepanjang perjalanan—melubangi perahu nelayan miskin agar selamat dari rampasan raja zalim, menyelamatkan iman sepasang orang tua shalih, serta menegakkan dinding rumah yang hampir roboh demi menjaga harta anak yatim di kota yang kikir—menyingkap bahwa ilmu manusia sangat terbatas di hadapan samudra hikmah Allah. Sebagaimana sabda Khidir saat melihat seekor burung mematuk setetes air laut: "Ilmuku dan ilmumu dibandingkan ilmu Allah tidak lebih dari setetes air di paruh burung itu dibandingkan seluruh lautan."'
      ],
      ar: [
        'يفرد ابن كثير فصلاً نفيساً لرحلة كليم الله موسى عليه السلام مع فتاه يوشع بن نون إلى مجمع البحرين، مستنداً إلى سورة الكهف وحديث أبي بن كعب الصحيح في البخاري. فقد أخبر الله موسى بوجود عبد صالح آتاه علماً لدنياً خاصاً، فشدّ موسى الرحال في تواضع جمّ رغم مكانته العظمى بين أولي العزم.',
        'وعند اللقاء خاطبه بأسمى عبارات الأدب: هل أتبعك على أن تعلمن مما عُلمت رشداً؟ فجاءت الوقائع الثلاث — خرق السفينة لإنقاذها من الملك الغاصب، وصون إيمان الأبوين الصالحين، وإقامة الجدار حفظاً لكنز اليتيمين — لتعلم البشرية حدود المعرفة الظاهرية أمام حكمة الله المحيطة.',
        'ولما نقر عصفور نقرةً في البحر قال الخضر لموسى: ما نقص علمي وعلمك من علم الله إلا مثل ما نقص هذا العصفور من هذا البحر؛ فكان ذلك درساً خالداً في التواضع العلمي.'
      ],
      en: [
        'Ibn Kathir devotes a memorable chapter to Prophet Musa’s journey with his companion Yusha’ ibn Nun to the meeting of the two seas, grounded in Surah al-Kahf (18:60–82) and Ubayy ibn Ka’b’s detailed report in Sahih al-Bukhari. Told by revelation of a righteous servant endowed with specialized wisdom, Musa set out with remarkable humility despite his stature among the foremost messengers.',
        'Addressing al-Khidr with exemplary courtesy—"May I follow you so that you may teach me from the sound knowledge you have been taught?"—Musa witnessed three perplexing acts: scuttling a poor boatman’s vessel to save it from a tyrant’s seizure, safeguarding devout parents’ faith, and rebuilding a crumbling wall to protect two orphans’ buried treasure.',
        'When a sparrow dipped its beak into the ocean, al-Khidr remarked that all human knowledge compared to Allah’s knowledge is no more than that single drop compared to the entire sea—an eternal lesson in intellectual humility.'
      ]
    },
    {
      title: {
        id: 'Bab 6: Ashhabul Kahfi, Dzulqarnain & Keteguhan Pemuda Beriman',
        ar: 'الفصل السادس: أصحاب الكهف وذو القرنين وثبات الفتية المؤمنين',
        en: 'Chapter 6: The Companions of the Cave & Dhul-Qarnayn'
      },
      id: [
        'Dalam bagian kisah umat-umat sebelum diutusnya Nabi Muhammad ﷺ, Ibnu Katsir menuturkan kisah menggetarkan para pemuda Ashhabul Kahfi yang hidup di bawah penguasa zalim yang memaksa penyembahan berhala. Alih-alih tunduk pada tekanan lingkungan, sekelompok pemuda mulia itu berhimpun menyatakan tauhid secara tegas lalu mengasingkan diri ke dalam gua demi menyelamatkan agama mereka seraya berdoa: "Wahai Tuhan kami, berikanlah rahmat kepada kami dari sisi-Mu dan sempurnakanlah petunjuk bagi urusan kami."',
        'Allah pun menidurkan mereka dengan penjagaan penuh selama tiga ratus sembilan tahun menurut perhitungan Qamariyah. Ketika mereka dibangunkan di tengah generasi yang telah beriman dan berkeadilan, kisah mereka menjadi bukti nyata kuasa Allah membangkitkan manusia serta penghormatan terhadap keteguhan kaum muda.',
        'Dibahas pula kisah pemimpin adil Dzulqarnain yang dianugerahi kekuasaan dari barat hingga timur bumi, namun menggunakan kekuatannya bukan untuk menindas, melainkan membangun perisai besi dan tembaga bersama penduduk pegunungan demi melindungi masyarakat lemah dari kerusakan Ya’juj dan Ma’juj, seraya merendahkan hati: "Ini adalah rahmat dari Tuhanku."'
      ],
      ar: [
        'ويستعرض ابن كثير قصة فتية أهل الكهف الذين صدعوا بالتوحيد أمام ملك طاغية، فآووا إلى الكهف حفاظاً على دينهم، فضرب الله على آذانهم ثلاثمائة سنين وازدادوا تسعاً، ثم بعثهم آيةً للناس على البعث وتكريماً لثبات الشباب المؤمن.',
        'كما يورد سيرة الملك الصالح ذي القرنين الذي مكّن الله له في الأرض فطاف المغرب والمشرق ناشراً للعدل، وأعان المستضعفين ببناء السد المنيع من زبر الحديد والنحاس لحمايتهم من إفساد يأجوج ومأجوج، ثم نسب الفضل كله لله قائلاً: هذا رحمة من ربي.'
      ],
      en: [
        'Ibn Kathir also recounts the inspiring story of the youths of the Cave (Ashab al-Kahf), who stood firm in monotheism against a tyrannical ruler and took refuge in a mountain cave praying for mercy and guidance. Allah preserved them in sleep for 309 lunar years, awakening them in a faithful era as a sign of resurrection and youthful conviction.',
        'Alongside them stands the just ruler Dhul-Qarnayn, who journeyed from west to east using power not for conquest but to protect vulnerable communities by engineering an iron-and-copper barrier against Gog and Magog—humbly declaring, "This is a mercy from my Lord."'
      ]
    }
  ]);

  /* ---------- BAGIAN 3–5: Pendalaman Sirah Makkah, Perang & Diplomasi Madinah ---------- */
  appendChapters('bn-3', [
    {
      title: {
        id: 'Bab 4: Piagam Madinah — Konstitusi Pertama Masyarakat Majemuk',
        ar: 'الفصل الرابع: صحيفة المدينة — أول دستور للتعايش والعدل',
        en: 'Chapter 4: The Constitution of Medina — Pluralistic Civic Charter'
      },
      id: [
        'Salah satu babak paling cemerlang yang diabadikan Ibnu Katsir dari riwayat Ibnu Ishaq dan Ibnu Hisyam pada awal kedatangan Rasulullah ﷺ di Madinah adalah penyusunan Shahifah Al-Madinah (Piagam Madinah). Di kota yang dihuni Muhajirin dari Makkah, suku Aus dan Khazraj yang sebelumnya bertikai puluhan tahun, serta kabilah-kabilah Yahudi Bani Qainuqa’, Bani Nadhir, dan Bani Quraizhah, Rasulullah ﷺ tidak membangun kekuasaan tirani, melainkan kontrak sosial tertulis yang mengikat seluruh warga.',
        'Naskah konstitusi ini menegaskan bahwa kaum Muhajirin dan Anshar adalah satu umat yang bersatu di atas persaudaraan iman, sedangkan komunitas Yahudi yang terikat perjanjian memiliki hak keamanan jiwa, kebebasan menjalankan ibadah mereka, dan kedudukan setara sebagai warga kota selama turut menjaga pertahanan bersama dari serangan luar serta tidak berkhianat.',
        'Piagam Madinah juga menghapus budaya balas dendam kesukuan yang merusak dengan menegakkan tanggung jawab hukum individual dan pengadilan yang merujuk pada keadilan. Para sejarawan peradaban dunia mencatat dokumen tahun 1 Hijriah ini sebagai salah satu konstitusi tertulis paling maju dalam sejarah tata negara manusia.'
      ],
      ar: [
        'من أروع الصفحات التي يوثقها ابن كثير نقلاً عن ابن إسحاق وابن هشام في مطلع العهد المدني كتابة "صحيفة المدينة". ففي مجتمع يضم المهاجرين والأوس والخزرج وقبائل اليهود، وضع النبي صلى الله عليه وسلم ميثاقاً مكتوباً ينظم الحقوق والواجبات على أساس العدل والتكافل.',
        'نصّت الصحيفة على أن المؤمنين أمة واحدة، وأن لليهود المعاهدين حرية دينهم وأمنهم ومواطنتهم ما داموا ملتزمين بالدفاع المشترك عن المدينة وعدم الغدر، مع إبطال ثارات الجاهلية وإقرار مبدأ المسؤولية الفردية وسيادة العدل.'
      ],
      en: [
        'Among the brightest civic achievements preserved by Ibn Kathir from Ibn Ishaq and Ibn Hisham is the drafting of the Constitution of Medina (Sahifat al-Madinah) shortly after the Hijrah. In a city comprising Meccan emigrants, the historically rival Aws and Khazraj tribes, and Jewish clans, the Prophet ﷺ authored a formal social contract binding all residents.',
        'The charter affirmed Muslim brotherhood while guaranteeing signatory Jewish tribes religious freedom, security of life and property, and civic standing as partners in mutual defense—abolishing tribal vendettas in favor of individual legal accountability and equitable justice.'
      ]
    }
  ]);

  appendChapters('bn-4', [
    {
      title: {
        id: 'Bab 4: Surat-Surat Dakwah Rasulullah ﷺ kepada Kaisar Romawi, Raja Persia & Penguasa Dunia',
        ar: 'الفصل الرابع: رسائل النبي صلى الله عليه وسلم إلى ملوك العالم (هرقل وكسرى والمقوقس)',
        en: 'Chapter 4: Prophetic Letters to Heraclius, Khosrow & World Rulers'
      },
      id: [
        'Seusai Perjanjian Hudaibiyah pada tahun 6 H, Ibnu Katsir memaparkan langkah diplomasi internasional Rasulullah ﷺ yang mengirim para duta terpilih membawa surat berstempel cincin perak bertuliskan "Muhammad Rasulullah" kepada para pemimpin adidaya dunia: Kaisar Heraklius di Syam, Kisra Abrawaiz di Persia, Muqauqis di Mesir, Raja Najasyi di Habasyah, serta penguasa Bahrain dan Oman.',
        'Dalam Shahih Al-Bukhari terekam dialog dramatis di Yerusalem ketika Heraklius memanggil Abu Sufyan—yang saat itu masih memusuhi Islam—untuk menguji kebenaran kenabian Muhammad ﷺ. Heraklius mengajukan sepuluh pertanyaan tajam tentang nasab, kejujuran, karakter pengikut, dan inti ajaran Nabi ﷺ. Mendengar kesaksian jujur Abu Sufyan bahwa Nabi tidak pernah berdusta dan memerintahkan shalat, kejujuran, menjaga kehormatan, serta silaturahmi, Heraklius menyimpulkan: "Jika yang kau katakan benar, sungguh ia akan menguasai tempat berpijak kedua kakiku ini."',
        'Sebaliknya, Raja Persia Kisra merobek surat Nabi ﷺ dengan amarah besar, sementara Muqauqis Mesir menyambut duta Hathib bin Abi Balta’ah dengan penuh kehormatan dan membalasnya dengan hadiah. Episode ini membuktikan universalitas dakwah Islam sejak awal berdirinya sebagai risalah bagi seluruh bangsa.'
      ],
      ar: [
        'عقب صلح الحديبية بعث النبي صلى الله عليه وسلم سفراءه برسائل مختومة بخاتم النبوة إلى ملوك الأرض: هرقل قيصر الروم، وكسرى ملك فارس، والمقوقس في مصر، والنجاشي في الحبشة، ليعرض عليهم رسالة الإسلام بالحكمة والوضوح.',
        'ويروي البخاري الحوار التاريخي الشهير بين هرقل وأبي سفيان في إيلياء (القدس)، حين سأله هرقل عن نسب النبي وصدقه وأتباعه وما يأمر به، فأقر أبو سفيان أنه ما جُرّب عليه كذب قط وأنه يأمر بالصلاة والصدق والعفاف والصلة، فقال هرقل: إن كان ما تقول حقاً فسيملك موضع قدميّ هاتين.'
      ],
      en: [
        'Following the Treaty of Hudaybiyyah in 6 AH, Ibn Kathir details the Prophet’s ﷺ international diplomacy: dispatching envoys bearing letters sealed with "Muhammad, Messenger of Allah" to Emperor Heraclius of Byzantium, Khosrow of Persia, the Muqawqis of Egypt, and the Negus of Abyssinia.',
        'Sahih al-Bukhari preserves the dramatic interrogation in Jerusalem where Heraclius questioned Abu Sufyan—then still an opponent of Islam—about the Prophet’s lineage, truthfulness, and teachings. Hearing Abu Sufyan confirm that he had never been known to lie and enjoined prayer, honesty, chastity, and kinship, Heraclius concluded that his dominion would soon reach the very ground beneath his feet.'
      ]
    }
  ]);

  appendChapters('bn-5', [
    {
      title: {
        id: 'Bab 3: Syama’il Muhammadiyyah — Keindahan Akhlak, Kelembutan & Keseharian Nabi ﷺ',
        ar: 'الفصل الثالث: الشمائل المحمدية — أخلاقه ورحمته وهديه اليومي',
        en: 'Chapter 3: Shama’il Muhammadiyyah — Prophetic Character & Daily Grace'
      },
      id: [
        'Menutup kisah hidup Rasulullah ﷺ, Imam Ibnu Katsir menghimpun bab khusus tentang Syama’il (sifat mulia dan kepribadian sehari-hari Nabi ﷺ) berdasarkan kesaksian para sahabat terdekat seperti Anas bin Malik, Ali bin Abi Thalib, dan Ummul Mukminin Aisyah RA. Anas RA bersaksi bahwa selama sepuluh tahun melayani Rasulullah ﷺ, beliau tidak pernah sekali pun membentaknya, tidak pernah mengatakan "ah", dan tidak pernah menyalahkan dengan kata kasar.',
        'Di dalam rumah, sang pemimpin besar umat itu menjahit sendiri pakaiannya yang robek, memperbaiki sandalnya, membantu pekerjaan rumah tangga bersama istrinya, bermain dengan cucu-cucunya Hasan dan Husain, serta menyapa anak-anak kecil terlebih dahulu di jalanan Madinah. Wajahnya senantiasa berseri dengan senyum yang menenteramkan hati setiap orang yang duduk bersamanya.',
        'Ketika Aisyah RA ditanya tentang akhlak Rasulullah ﷺ, jawabannya merangkum seluruh kitab Sirah dalam satu kalimat abadi: "Akhlak beliau adalah Al-Qur’an" (HR. Muslim). Beliau adalah Al-Qur’an yang berjalan, menghadirkan rahmat, keadilan, kesederhanaan, dan kasih sayang nyata di muka bumi.'
      ],
      ar: [
        'يختم ابن كثير السيرة بباب وافٍ في الشمائل المحمدية؛ فقد شهد أنس بن مالك رضي الله عنه أنه خدم النبي صلى الله عليه وسلم عشر سنين فما قال له أفٍ قط ولا عاتبه بغلظة. وكان في بيته في مهنة أهله يخصف نعله ويخيط ثوبه، ويمازح الصبيان ويسلّم عليهم، بسّام الثغر رحيم القلب.',
        'وعندما سُئلت أم المؤمنين عائشة رضي الله عنها عن خلقه صلى الله عليه وسلم أجابت بكلمة جامعة في صحيح مسلم: كان خلقه القرآن؛ أي أنه كان قرآناً يمشي على الأرض رحمةً وعدلاً وتواضعاً.'
      ],
      en: [
        'Closing the biography, Ibn Kathir gathers testimonies of the Prophet’s ﷺ daily character (Shama’il). Anas ibn Malik attested that across ten years of service, the Prophet ﷺ never once scolded him or uttered a harsh word. At home, the leader of the community mended his own garments, helped with household chores, played warmly with his grandsons, and greeted children along Medina’s lanes.',
        'When Aishah (RA) was asked to describe his character, her reply in Sahih Muslim summarized his entire life in four timeless words: "His character was the Qur’an."'
      ]
    }
  ]);

  /* ---------- BAGIAN 6–11: Pendalaman Khulafaur Rasyidin, Umayyah, Abbasiyah & Ulama ---------- */
  appendChapters('bn-6', [
    {
      title: {
        id: 'Bab 3: Wasiat Etika Perang Abu Bakar Ash-Shiddiq & Penaklukan Irak–Syam',
        ar: 'الفصل الثالث: وصايا أبي بكر الأخلاقية في الحروب وبداية فتوح العراق والشام',
        en: 'Chapter 3: Abu Bakr’s Ten Ethical Rules of Warfare & Early Campaigns'
      },
      id: [
        'Saat melepas pasukan Usamah bin Zaid dan pasukan Syam di bawah Yazid bin Abi Sufyan, Khalifah Abu Bakar RA berjalan kaki di samping panglima mudanya yang menunggang kuda lalu menyampaikan sepuluh prinsip etika perang Islam yang dikagumi ahli hukum internasional hingga era modern: dilarang berkhianat, dilarang mencincang jenazah, dilarang membunuh anak-anak, orang tua renta, dan kaum perempuan, dilarang menebang pohon kurma atau membakar pepohonan berbuah, dilarang menyembelih hewan ternak kecuali untuk makanan, serta dilarang mengganggu para rahib yang beribadah di biara mereka.',
        'Dengan kedisiplinan moral dan strategi brilian Khalid bin Walid yang menyeberangi gurun Samawah dari Irak menuju Syam dalam lima hari, barisan Islam meraih kemenangan awal di Ajnadain dan membuka babak sejarah baru yang menumbangkan dominasi dua imperium raksasa Romawi dan Persia.'
      ],
      ar: [
        'عند توديع الجيوش المتجهة إلى الشام سار الصديق ماشياً إلى جانب قائده وأوصاه بالوصايا العشر الخالدة في أخلاق الحرب: لا تخونوا ولا تغلوا ولا تمثلوا، ولا تقتلوا طفلاً صغيراً ولا شيخاً كبيراً ولا امرأة، ولا تعقروا نخلاً ولا تحرقوه، ولا تقطعوا شجرة مثمرة، ودعوا الرهبان وما فرّغوا أنفسهم له في الصوامع.',
        'وبهذه الأخلاق الرفيعة وعبقرية خالد بن الوليد في اجتياز صحراء السماوة انفتحت أبواب العراق والشام في مسيرة حضارية غيرت مجرى التاريخ.'
      ],
      en: [
        'Walking beside his young commander as the Syrian expedition departed, Caliph Abu Bakr delivered Islam’s celebrated ten ethical rules of warfare: no treachery, no mutilation, no harming children, elderly, or women, no burning palm trees or cutting fruit-bearing orchards, no slaughtering livestock save for food, and full protection for monks devoted to worship in their monasteries.',
        'Backed by this moral discipline and Khalid ibn al-Walid’s daring five-day desert crossing from Iraq to Syria, early victories reshaped the balance of the ancient world.'
      ]
    }
  ]);

  appendChapters('bn-7', [
    {
      title: {
        id: 'Bab 3: Pertempuran Qadisiyah, Yarmuk & Keteladanan Kesederhanaan Umar RA',
        ar: 'الفصل الثالث: معركتا القادسية واليرموك وزهد الفاروق وعدله',
        en: 'Chapter 3: Battles of Qadisiyyah & Yarmouk and Umar’s Simplicity'
      },
      id: [
        'Ibnu Katsir merekam secara dramatis dua pertempuran penentu peradaban dunia pada era Umar bin Khattab RA: Pertempuran Yarmuk (15 H) di Syam dan Pertempuran Qadisiyah (15 H) di Irak yang dipimpin Sa’ad bin Abi Waqqash. Sebelum Qadisiyah, utusan sederhana Rib’i bin Amir berdiri di hadapan panglima Persia Rustam di atas permadani sutra sambil menyampaikan misi pembebasan Islam yang legendaris: "Allah mengutus kami untuk mengeluarkan siapa pun yang Dia kehendaki dari penghambaan sesama hamba menuju penghambaan kepada Tuhan para hamba, dari sempitnya dunia menuju luasnya dunia dan akhirat, dan dari kezaliman agama-agama menuju keadilan Islam."',
        'Saat utusan Romawi datang mencari Khalifah Umar di Madinah, mereka mengira akan mendapati istana megah berpenjaga bersenjata. Ternyata sang penakluk imperium itu sedang tidur beralaskan pasir di bawah naungan sebatang pohon tanpa pengawal, sehingga sang utusan berseru takjub: "Engkau telah berlaku adil, maka engkau merasa aman, lalu engkau dapat tidur dengan tenang!"'
      ],
      ar: [
        'يوثق ابن كثير الملحمتين الفاصلتين في عهد عمر: اليرموك والقادسية، وموقف ربعي بن عامر الخالد أمام رستم حين لخص رسالة الإسلام: الله ابتعثنا لنخرج من شاء من عبادة العباد إلى عبادة رب العباد، ومن ضيق الدنيا إلى سعتها، ومن جور الأديان إلى عدل الإسلام.',
        'وحين قدم رسول الروم يبحث عن قصر عمر بالمدينة فوجده نائماً تحت شجرة بلا حرس قال كلمته السائرة: عدلت فأمنت فنمت يا عمر.'
      ],
      en: [
        'Ibn Kathir vividly chronicles the decisive Battles of Yarmouk and Qadisiyyah (15 AH), highlighting the humble envoy Rib’i ibn Amir’s famous declaration before Persian general Rustam: "Allah has sent us to deliver humanity from the servitude of mortals to the service of the Lord of all mortals, from the narrowness of this world to the expanse of this world and the Hereafter, and from oppression to the justice of Islam."',
        'When a Byzantine envoy arrived in Medina expecting a guarded palace and instead found Caliph Umar resting peacefully beneath a tree without bodyguards, he marveled: "You ruled with justice, so you felt secure, and thus you sleep in peace."'
      ]
    }
  ]);

  appendChapters('bn-8', [
    {
      title: {
        id: 'Bab 3: Pendidikan Generasi Tabi’in & Peran Para Sahabat di Berbagai Kota Ilmu',
        ar: 'الفصل الثالث: مدارس التابعين وانتشار علم الصحابة في الأمصار',
        en: 'Chapter 3: Schools of the Successors (Tabi’in) Across Islamic Cities'
      },
      id: [
        'Di balik dinamika politik paruh kedua abad pertama Hijriah, Ibnu Katsir menyoroti arus bawah yang jauh lebih menentukan masa depan umat: tersebarnya madrasah para sahabat di berbagai kota. Di Madinah berdiri halaqah Ibnu Umar, Aisyah RA, dan Zaid bin Tsabit yang melahirkan tujuh fuqaha Madinah seperti Sa’id bin Al-Musayyib; di Makkah berdiri madrasah tafsir Ibnu Abbas RA bersama Mujahid dan Atha’; di Kufah berkembang madrasah Ibnu Mas’ud dan Ali RA bersama Alqamah dan Ibrahim An-Nakha’i; dan di Bashrah bersinar Hasan Al-Bashri serta Ibnu Sirin.',
        'Jaringan keilmuan inilah yang menjaga kemurnian Al-Qur’an, hadits, dan fikih meski situasi politik bergolak—membuktikan bahwa kekuatan sejati peradaban Islam bertumpu pada kemandirian para ulama dan majelis ilmu.'
      ],
      ar: [
        'وراء التقلبات السياسية في النصف الثاني من القرن الأول الهجري يبرز ابن كثير الحركة العلمية المباركة التي حفظت الدين: مدرسة المدينة بقيادة ابن عمر وعائشة والفقهاء السبعة، ومدرسة مكة في التفسير بقيادة ابن عباس وتلاميذه مجاهد وعطاء، ومدرسة الكوفة من تلاميذ ابن مسعود، ومدرسة البصرة حيث الحسن البصري وابن سيرين.'
      ],
      en: [
        'Beneath the political turbulence of the late 1st Hijri century, Ibn Kathir highlights the quiet force preserving Islam: thriving scholarly circles established by the Companions across Medina (Ibn Umar, Aishah, and the Seven Jurists), Mecca (Ibn Abbas’s school of exegesis), Kufa (Ibn Mas’ud’s jurists), and Basra (al-Hasan al-Basri).'
      ]
    }
  ]);

  appendChapters('bn-9', [
    {
      title: {
        id: 'Bab 3: Rihlah Thariq bin Ziyad ke Andalusia & Warisan Peradaban Cordoba',
        ar: 'الفصل الثالث: عبور طارق بن زياد إلى الأندلس وتأسيس حضارة قرطبة',
        en: 'Chapter 3: Crossing into Al-Andalus & the Dawn of Cordoban Civilization'
      },
      id: [
        'Pada bulan Rajab 92 H (711 M), panglima Thariq bin Ziyad menyeberangi selat yang kelak mengabadikan namanya—Jabal Thariq (Gibraltar)—dengan 7.000 pasukan yang kemudian diperkuat oleh Gubernur Afrika Utara Musa bin Nushair. Dalam beberapa tahun saja, semenanjung Iberia yang sebelumnya dilanda penindasan feodal terbuka bagi pemerintahan Islam yang memberikan jaminan keamanan gereja, sinagoga, dan kebebasan berdagang.',
        'Dari titik sejarah yang dicatat Ibnu Katsir dalam bagian kesembilan inilah kelak mekar delapan abad peradaban Andalusia di Cordoba, Sevilla, Toledo, dan Granada—menjadi jembatan masuknya sains, matematika, arsitektur, kedokteran, dan filsafat Islam ke Eropa.'
      ],
      ar: [
        'في رجب سنة 92 هـ عبر القائد طارق بن زياد المضيق الذي حمل اسمه (جبل طارق)، ثم تلاه موسى بن نصير ففتحت الأندلس وعمّها العدل والتسامح الديني وحرية التجارة والعمران، لتزهر فيها ثمانية قرون من الحضارة المضيئة في قرطبة وإشبيلية وغرناطة التي نقلت العلوم إلى أوروبا.'
      ],
      en: [
        'In Rajab 92 AH (711 CE), Tariq ibn Ziyad crossed the strait that still bears his name (Gibraltar), soon joined by Musa ibn Nusayr, opening Iberia to Islamic governance that secured churches, synagogues, and commerce—igniting eight centuries of Andalusian splendor across Cordoba, Seville, and Granada.'
      ]
    }
  ]);

  appendChapters('bn-10', [
    {
      title: {
        id: 'Bab 3: Kisah Persahabatan & Adab Ilmiah Antar Empat Imam Madzhab',
        ar: 'الفصل الثالث: أدب الاختلاف والتوقير المتبادل بين الأئمة الأربعة',
        en: 'Chapter 3: Mutual Reverence & Scholarly Etiquette Among the Four Imams'
      },
      id: [
        'Halaman-halaman biografi Bagian 10 dipenuhi kisah mengharukan tentang kemuliaan akhlak di antara para imam besar. Imam Asy-Syafi’i yang berguru kepada Imam Malik di Madinah berkata dengan penuh takzim: "Jika disebut para ulama, maka Malik adalah bintangnya." Di Baghdad, ketika Imam Asy-Syafi’i shalat Subuh di dekat makam Imam Abu Hanifah, beliau tidak membaca doa qunut semata-mata karena menghormati madzhab Abu Hanifah.',
        'Sementara itu, Imam Ahmad bin Hanbal selama empat puluh tahun senantiasa mendoakan gurunya Imam Asy-Syafi’i dalam setiap shalatnya seraya berkata: "Syafi’i ibarat matahari bagi dunia dan kesehatan bagi tubuh." Teladan ini mengajarkan umat bahwa kedalaman ilmu selalu melahirkan kerendahan hati dan persaudaraan.'
      ],
      ar: [
        'تحفل تراجم القسم العاشر بمواقف بديعة في أدب الأئمة؛ فقد قال الشافعي عن شيخه مالك: إذا ذُكر العلماء فمالك النجم. وقال الإمام أحمد بن حنبل عن شيخه الشافعي: كان الشافعي كالشمس للدنيا وكالعافية للناس، وظل يدعو له في صلاته أربعين عاماً، في نموذج مشرق لأدب الخلاف العلمي.'
      ],
      en: [
        'The biographies of Part 10 abound with moving portraits of scholarly humility: Imam al-Shafi’i praised his teacher Malik as "the guiding star whenever scholars are mentioned," while Imam Ahmad ibn Hanbal prayed for al-Shafi’i daily for forty years, calling him "like the sun to the world and health to the body"—an enduring model of respectful intellectual diversity.'
      ]
    }
  ]);

  appendChapters('bn-11', [
    {
      title: {
        id: 'Bab 3: Refleksi Penutup Historiografi Ibnu Katsir & Pelajaran Bagi Pembaca Modern',
        ar: 'الفصل الثالث: منهج ابن كثير التاريخي ودروس الأجيال المعاصرة',
        en: 'Chapter 3: Ibn Kathir’s Historical Method & Lessons for Modern Readers'
      },
      id: [
        'Menelusuri sebelas bagian Al-Bidayah wa an-Nihayah dari awal penciptaan hingga abad keempat Hijriah memperlihatkan kejeniusan Imam Ibnu Katsir sebagai seorang ahli tafsir, ahli hadits, sekaligus sejarawan. Ia tidak pernah memisahkan peristiwa politik dari kehidupan ruhani dan keilmuan: di akhir setiap tahun Hijriah, ia selalu mencatat nama-nama para ulama, hakim, dan orang shalih yang wafat agar generasi sesudahnya tidak pernah melupakan jasa para penjaga ilmu.',
        'Bagi pembaca abad modern, karya monumental ini menjadi kompas yang jernih: bangsa-bangsa bangkit ketika mereka memuliakan tauhid, keadilan hukum, amanah kepemimpinan, dan semangat ilmu pengetahuan—dan meredup saat kezaliman, perpecahan, serta kemewahan melalaikan mereka dari tujuan hidup yang hakiki.'
      ],
      ar: [
        'إن استعراض مجلدات البداية والنهاية يكشف عبقرية ابن كثير المفسّر والمحدث والمؤرخ؛ إذ قرن في نهاية كل سنة هجرية بين الوقائع السياسية وتراجم العلماء والقضاة والزهاد، ليؤكد أن نهضة الأمة تقوم على التوحيد والعدل والعلم، وأن تراجعها يبدأ حين يتفشى الظلم والتفرق.'
      ],
      en: [
        'Surveying the eleven parts of Al-Bidayah wa an-Nihayah reveals Ibn Kathir’s genius as exegete, hadith master, and historian: closing every Hijri year by recording both state events and scholarly obituaries, reminding every generation that civilizations rise on faith, justice, and learning—and decline through tyranny and division.'
      ]
    }
  ]);
})();
