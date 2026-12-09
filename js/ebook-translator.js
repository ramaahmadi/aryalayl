/* ==========================================================================
   ARYALAYL — Trilingual E-Book Engine (Arab · Indonesia · English)
   Mendukung:
   1. Terjemahan Per Paragraf, Per Kalimat, dan Per Kata (Lafzhiyah)
   2. Kamus Istilah Klasik Arab–Indonesia–Inggris (offline instant gloss)
   3. Terjemahan langsung halaman penuh _djvu.html (dengan cache)
   4. Ekspor E-Book standar EPUB 3.0 (.epub) & E-Book Offline (.html)
   5. Pembacaan Audio (Text-to-Speech) Arab, Indonesia & Inggris
   ========================================================================== */

(function () {
  const TRANSLATION_CACHE_KEY = 'aryalayl_tr_cache_v1';
  const memCache = new Map();

  // Kamus Inti Lafzhiyah Arab–Indonesia–Inggris + Transliterasi untuk Kitab Klasik
  const ARABIC_LEXICON = {
    'الحمد': { tr: 'al-ḥamdu', id: 'segala puji', en: 'all praise' },
    'لله': { tr: 'lillāhi', id: 'bagi Allah', en: 'belongs to Allah' },
    'الله': { tr: 'Allāh', id: 'Allah', en: 'Allah' },
    'بسم': { tr: 'bismi', id: 'dengan nama', en: 'in the name of' },
    'الرحمن': { tr: 'ar-Raḥmān', id: 'Yang Maha Pengasih', en: 'the Most Gracious' },
    'الرحيم': { tr: 'ar-Raḥīm', id: 'Yang Maha Penyayang', en: 'the Most Merciful' },
    'الاول': { tr: 'al-Awwal', id: 'Yang Maha Awal', en: 'the First' },
    'الآخر': { tr: 'al-Ākhir', id: 'Yang Maha Akhir', en: 'the Last' },
    'الاخر': { tr: 'al-Ākhir', id: 'Yang Maha Akhir', en: 'the Last' },
    'الباطن': { tr: 'al-Bāṭin', id: 'Yang Maha Tersembunyi', en: 'the Hidden' },
    'الظاهر': { tr: 'aẓ-Ẓāhir', id: 'Yang Maha Nyata', en: 'the Manifest' },
    'الذي': { tr: 'allażī', id: 'yang', en: 'Who / which' },
    'هو': { tr: 'huwa', id: 'Dia', en: 'He' },
    'بكل': { tr: 'bikulli', id: 'terhadap segala', en: 'of all' },
    'شيء': { tr: 'syai’in', id: 'sesuatu', en: 'things' },
    'عليم': { tr: '‘alīm', id: 'Maha Mengetahui', en: 'All-Knowing' },
    'فليس': { tr: 'falaisa', id: 'maka tidak ada', en: 'so there is nothing' },
    'قبله': { tr: 'qablahu', id: 'sebelum-Nya', en: 'before Him' },
    'بعده': { tr: 'ba‘dahu', id: 'sesudah-Nya', en: 'after Him' },
    'لا': { tr: 'lā', id: 'jangan / tidak', en: 'do not / no' },
    'تحزن': { tr: 'taḥzan', id: 'bersedih', en: 'grieve' },
    'ان': { tr: 'inna', id: 'sesungguhnya', en: 'indeed' },
    'معنا': { tr: 'ma‘anā', id: 'bersama kita', en: 'with us' },
    'رسول': { tr: 'rasūl', id: 'utusan / Rasul', en: 'messenger' },
    'النبي': { tr: 'an-Nabī', id: 'Nabi', en: 'the Prophet' },
    'محمد': { tr: 'Muḥammad', id: 'Muhammad', en: 'Muhammad' },
    'صلى': { tr: 'ṣallā', id: 'semoga melimpahkan rahmat', en: 'blessings' },
    'عليه': { tr: '‘alaihi', id: 'atasnya', en: 'upon him' },
    'وسلم': { tr: 'wa sallam', id: 'dan keselamatan', en: 'and peace' },
    'الكتاب': { tr: 'al-kitāb', id: 'kitab / buku', en: 'the book' },
    'كتاب': { tr: 'kitāb', id: 'kitab', en: 'book' },
    'العلم': { tr: 'al-‘ilm', id: 'ilmu pengetahuan', en: 'knowledge' },
    'علم': { tr: '‘ilm', id: 'ilmu', en: 'knowledge / science' },
    'التاريخ': { tr: 'at-tārīkh', id: 'sejarah', en: 'history' },
    'تاريخ': { tr: 'tārīkh', id: 'sejarah', en: 'history' },
    'السيرة': { tr: 'as-sīrah', id: 'sirah / perjalanan hidup', en: 'biography' },
    'النبوية': { tr: 'an-nabawiyyah', id: 'kenabian', en: 'prophetic' },
    'الفقه': { tr: 'al-fiqh', id: 'fikih / pemahaman hukum', en: 'jurisprudence' },
    'المذاهب': { tr: 'al-mażāhib', id: 'madzhab-madzhab', en: 'schools of law' },
    'الاربعة': { tr: 'al-arba‘ah', id: 'yang empat', en: 'the four' },
    'البداية': { tr: 'al-bidāyah', id: 'permulaan', en: 'the beginning' },
    'والنهاية': { tr: 'wan-nihāyah', id: 'dan pengakhiran', en: 'and the end' },
    'بدائع': { tr: 'badā’i‘', id: 'keindahan / keajaiban', en: 'marvels' },
    'الزهور': { tr: 'az-zuhūr', id: 'bunga-bunga', en: 'of flowers' },
    'وقائع': { tr: 'waqā’i‘', id: 'peristiwa-peristiwa', en: 'events / chronicles' },
    'الدهور': { tr: 'ad-duhūr', id: 'sepanjang zaman', en: 'of the ages' },
    'مكة': { tr: 'Makkah', id: 'Makkah', en: 'Mecca' },
    'المدينة': { tr: 'al-Madīnah', id: 'Madinah', en: 'Medina' },
    'مصر': { tr: 'Miṣr', id: 'Mesir', en: 'Egypt' },
    'القاهرة': { tr: 'al-Qāhirah', id: 'Kairo', en: 'Cairo' },
    'بغداد': { tr: 'Baghdād', id: 'Baghdad', en: 'Baghdad' },
    'دمشق': { tr: 'Dimasyq', id: 'Damaskus', en: 'Damascus' },
    'الاسلام': { tr: 'al-Islām', id: 'Islam', en: 'Islam' },
    'الدين': { tr: 'ad-dīn', id: 'agama', en: 'religion / faith' },
    'الايمان': { tr: 'al-īmān', id: 'keimanan', en: 'faith' },
    'الطهور': { tr: 'aṭ-ṭuhūr', id: 'bersuci', en: 'purification' },
    'شطر': { tr: 'syaṭr', id: 'separuh / bagian', en: 'half / part' },
    'والصلاة': { tr: 'waṣ-ṣalāh', id: 'dan shalat', en: 'and prayer' },
    'عماد': { tr: '‘imād', id: 'tiang penopang', en: 'pillar' },
    'الزكاة': { tr: 'az-zakāh', id: 'zakat', en: 'alms / zakat' },
    'الصوم': { tr: 'aṣ-ṣaum', id: 'puasa', en: 'fasting' },
    'الحج': { tr: 'al-ḥajj', id: 'haji', en: 'pilgrimage' },
    'البيع': { tr: 'al-bai‘', id: 'jual beli', en: 'trade / sale' },
    'الربا': { tr: 'ar-ribā', id: 'riba', en: 'usury' },
    'النكاح': { tr: 'an-nikāḥ', id: 'pernikahan', en: 'marriage' },
    'الحدود': { tr: 'al-ḥudūd', id: 'hukum pidana syariat', en: 'prescribed penalties' },
    'الفرائض': { tr: 'al-farā’iḍ', id: 'ilmu waris', en: 'inheritance law' },
    'الوقف': { tr: 'al-waqf', id: 'wakaf', en: 'endowment' },
    'اليوم': { tr: 'al-yaum', id: 'pada hari ini', en: 'today' },
    'اكملت': { tr: 'akmaltu', id: 'telah Kusempurnakan', en: 'I have perfected' },
    'لكم': { tr: 'lakum', id: 'bagi kalian', en: 'for you' },
    'دينكم': { tr: 'dīnakum', id: 'agama kalian', en: 'your religion' },
    'واتممت': { tr: 'wa atmamtu', id: 'dan telah Kucukupkan', en: 'and completed' },
    'عليكم': { tr: '‘alaikum', id: 'atas kalian', en: 'upon you' },
    'نعمتي': { tr: 'ni‘matī', id: 'nikmat-Ku', en: 'My favor' },
    'ورضيت': { tr: 'wa raḍītu', id: 'dan Aku ridhai', en: 'and approved' },
    'دينا': { tr: 'dīnā', id: 'sebagai agama', en: 'as a religion' },
    'في': { tr: 'fī', id: 'di dalam', en: 'in' },
    'من': { tr: 'min / man', id: 'dari / barang siapa', en: 'from / whoever' },
    'الى': { tr: 'ilā', id: 'menuju / kepada', en: 'to / toward' },
    'على': { tr: '‘alā', id: 'di atas / atas', en: 'upon / on' },
    'عن': { tr: '‘an', id: 'dari / tentang', en: 'from / about' },
    'مع': { tr: 'ma‘a', id: 'bersama', en: 'with' },
    'و': { tr: 'wa', id: 'dan', en: 'and' },
    'لقد': { tr: 'laqad', id: 'sungguh benar-benar', en: 'certainly indeed' },
    'كان': { tr: 'kāna', id: 'adalah / telah ada', en: 'was / there has been' },
    'اسوة': { tr: 'uswah', id: 'teladan', en: 'pattern / example' },
    'حسنة': { tr: 'ḥasanah', id: 'yang baik', en: 'excellent' },
    'لمن': { tr: 'liman', id: 'bagi siapa yang', en: 'for whoever' },
    'يرجو': { tr: 'yarjū', id: 'mengharap (rahmat)', en: 'hopes in' },
    'واليوم': { tr: 'wal-yaum', id: 'dan hari', en: 'and the day' },
    'العلماء': { tr: 'al-‘ulamā’', id: 'para ulama', en: 'the scholars' },
    'العدل': { tr: 'al-‘adl', id: 'keadilan', en: 'justice' },
    'الرحمة': { tr: 'ar-raḥmah', id: 'kasih sayang / rahmat', en: 'mercy' },
    'فتح': { tr: 'fatḥ', id: 'pembebasan / penaklukan', en: 'conquest / opening' },
    'اذهبوا': { tr: 'iżhabū', id: 'pergilah kalian', en: 'go forth' },
    'فانتم': { tr: 'fa-antum', id: 'maka kalian', en: 'for you are' },
    'الطلقاء': { tr: 'aṭ-ṭulaqā’', id: 'orang-orang yang bebas', en: 'the freed ones' },
    'قصصهم': { tr: 'qaṣaṣihim', id: 'kisah-kisah mereka', en: 'their stories' },
    'عبرة': { tr: '‘ibrah', id: 'pelajaran berharga', en: 'a lesson' },
    'لاولي': { tr: 'li-ulī', id: 'bagi orang-orang yang memiliki', en: 'for those of' },
    'الالباب': { tr: 'al-albāb', id: 'akal sehat / hati nurani', en: 'understanding' },
    'السلطان': { tr: 'as-sulṭān', id: 'sultan / penguasa', en: 'the sultan' },
    'الدول': { tr: 'ad-duwal', id: 'negara / dinasti', en: 'dynasties / states' },
    'الحضارات': { tr: 'al-ḥaḍārāt', id: 'peradaban-peradaban', en: 'civilizations' },
    'النصر': { tr: 'an-naṣr', id: 'kemenangan / pertolongan', en: 'victory' },
    'العظيم': { tr: 'al-‘aẓīm', id: 'yang agung', en: 'great' },
    'اطيعوني': { tr: 'aṭī‘ūnī', id: 'taatilah aku', en: 'obey me' },
    'ما': { tr: 'mā', id: 'selama / apa yang', en: 'as long as / what' },
    'اطعت': { tr: 'aṭa‘tu', id: 'aku menaati', en: 'I obey' },
    'ورسوله': { tr: 'wa rasūlahu', id: 'dan Rasul-Nya', en: 'and His Messenger' },
    'اشرف': { tr: 'asyraf', id: 'paling mulia', en: 'most noble' },
    'العلوم': { tr: 'al-‘ulūm', id: 'ilmu-ilmu', en: 'sciences' },
    'قدرا': { tr: 'qadran', id: 'kedudukannya', en: 'in stature' },
    'واعظمها': { tr: 'wa a‘ẓamuhā', id: 'dan paling besar', en: 'and greatest' },
    'نفعا': { tr: 'naf‘an', id: 'manfaatnya', en: 'in benefit' },
    'تعلموا': { tr: 'ta‘allamū', id: 'pelajarilah', en: 'learn' },
    'وعلموها': { tr: 'wa ‘allimūhā', id: 'dan ajarkanlah ia', en: 'and teach it' },
    'الناس': { tr: 'an-nās', id: 'kepada manusia', en: 'to people' },
    'فانها': { tr: 'fa-innahā', id: 'karena sesungguhnya ia', en: 'for indeed it is' },
    'نصف': { tr: 'niṣf', id: 'separuh', en: 'half of' },
    'وعاشروهن': { tr: 'wa ‘āsyirūhunna', id: 'dan pergaulilah mereka', en: 'and live with them' },
    'بالمعروف': { tr: 'bil-ma‘rūf', id: 'dengan cara yang patut/baik', en: 'in kindness' },
    'واحل': { tr: 'wa aḥalla', id: 'dan telah menghalalkan', en: 'and has permitted' },
    'وحرم': { tr: 'wa ḥarrama', id: 'dan telah mengharamkan', en: 'and has forbidden' },
    'خذ': { tr: 'khuż', id: 'ambillah', en: 'take' },
    'اموالهم': { tr: 'amwālihim', id: 'harta mereka', en: 'their wealth' },
    'صدقة': { tr: 'ṣadaqah', id: 'zakat / sedekah', en: 'charity' },
    'تطهرهم': { tr: 'tuṭahhiruhum', id: 'yang menyucikan mereka', en: 'purifying them' },
    'وتزكيهم': { tr: 'wa tuzakkīhim', id: 'dan membersihkan jiwa mereka', en: 'and sanctifying them' },
    'بها': { tr: 'bihā', id: 'dengannya', en: 'by it' },
    'ادرءوا': { tr: 'idra’ū', id: 'hindarkanlah / tolaklah', en: 'avert / ward off' },
    'بالشبهات': { tr: 'bisy-syubuhāt', id: 'karena adanya keraguan', en: 'by doubts' },
    'متى': { tr: 'matā', id: 'sejak kapan', en: 'since when' },
    'استعبدتم': { tr: 'ista‘badtum', id: 'kalian memperbudak', en: 'did you enslave' },
    'وقد': { tr: 'wa qad', id: 'padahal sungguh', en: 'while indeed' },
    'ولدتهم': { tr: 'waladathum', id: 'telah melahirkan mereka', en: 'bore them' },
    'امهاتهم': { tr: 'ummahātuhum', id: 'ibu-ibu mereka', en: 'their mothers' },
    'احرارا': { tr: 'aḥrāran', id: 'dalam keadaan merdeka', en: 'free' },
    'انثروا': { tr: 'untsurū', id: 'taburkanlah', en: 'scatter' },
    'القمح': { tr: 'al-qamḥ', id: 'gandum', en: 'wheat' },
    'رؤوس': { tr: 'ru’ūs', id: 'puncak-puncak', en: 'peaks' },
    'الجبال': { tr: 'al-jibāl', id: 'gunung-gunung', en: 'mountains' },
    'تراجم': { tr: 'tarājim', id: 'biografi', en: 'biographies' },
    'حياة': { tr: 'ḥayāh', id: 'kehidupan', en: 'life' },
    'للقلوب': { tr: 'lil-qulūb', id: 'bagi hati-hati', en: 'for hearts' },
    'ونور': { tr: 'wa nūr', id: 'dan cahaya', en: 'and light' },
    'يستضيء': { tr: 'yastaḍī’u', id: 'mengambil penerangan', en: 'seeks illumination' },
    'به': { tr: 'bihi', id: 'dengannya', en: 'by it' },
    'طالب': { tr: 'ṭālib', id: 'penuntut', en: 'seeker of' }
  };

  // Strip Arabic harakat & normalize Alif/Hamza for lexicon lookup
  function normalizeArabicWord(word) {
    return (word || '')
      .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/[،؛:.!؟«»"()\[\]—–-]/g, '')
      .trim();
  }

  function isArabicText(str) {
    return /[\u0600-\u06FF]/.test(str || '');
  }

  // Approximate phonetic transliteration for any Arabic word not in lexicon
  function autoTransliterateArabic(word) {
    const map = {
      'ا': 'a', 'أ': 'a', 'إ': 'i', 'آ': 'ā', 'ب': 'b', 'ت': 't', 'ث': 'ts',
      'ج': 'j', 'ح': 'ḥ', 'خ': 'kh', 'د': 'd', 'ذ': 'ż', 'ر': 'r', 'ز': 'z',
      'س': 's', 'ش': 'sy', 'ص': 'ṣ', 'ض': 'ḍ', 'ط': 'ṭ', 'ظ': 'ẓ', 'ع': '‘',
      'غ': 'gh', 'ف': 'f', 'ق': 'q', 'ك': 'k', 'ل': 'l', 'م': 'm', 'ن': 'n',
      'ه': 'h', 'ة': 'h', 'و': 'w', 'ي': 'y', 'ى': 'ā', 'ء': '’', 'ئ': '’', 'ؤ': '’',
      '\u064E': 'a', '\u064F': 'u', '\u0650': 'i', '\u064B': 'an', '\u064C': 'un', '\u064D': 'in'
    };
    let out = '';
    for (const ch of word) {
      if (map[ch]) out += map[ch];
    }
    return out || word;
  }

  function splitSentences(text) {
    if (!text) return [];
    const cleaned = text.replace(/\s+/g, ' ').trim();
    if (!cleaned) return [];
    const parts = cleaned.split(/(?<=[.!?؟۔؛])\s+/);
    return parts.map((s) => s.trim()).filter(Boolean);
  }

  function splitParagraphs(text) {
    if (!text) return [];
    return text
      .split(/\n{2,}/)
      .map((p) => p.replace(/\s+/g, ' ').trim())
      .filter(Boolean);
  }

  /* ---------- Live Translation API with Local Cache ---------- */
  function loadDiskCache() {
    try {
      const raw = JSON.parse(localStorage.getItem(TRANSLATION_CACHE_KEY) || '{}');
      Object.entries(raw).forEach(([k, v]) => memCache.set(k, v));
    } catch {}
  }

  function saveDiskCache() {
    try {
      const entries = Array.from(memCache.entries()).slice(-180);
      localStorage.setItem(TRANSLATION_CACHE_KEY, JSON.stringify(Object.fromEntries(entries)));
    } catch {}
  }

  loadDiskCache();

  async function translateLive(text, sourceLang, targetLang) {
    const clean = (text || '').trim();
    if (!clean) return '';
    if (sourceLang === targetLang) return clean;

    const key = `${sourceLang}|${targetLang}|${clean.slice(0, 480)}`;
    if (memCache.has(key)) return memCache.get(key);

    // Truncate per request to stay safe with free translation endpoints
    const snippet = clean.length > 480 ? clean.slice(0, 480) : clean;
    try {
      const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(snippet)}&langpair=${sourceLang}|${targetLang}`;
      const resp = await fetch(url);
      if (resp.ok) {
        const data = await resp.json();
        const translated = data?.responseData?.translatedText;
        if (translated && !translated.includes('MYMEMORY WARNING')) {
          memCache.set(key, translated);
          saveDiskCache();
          return translated;
        }
      }
    } catch {
      // Fall back gracefully offline
    }
    return clean;
  }

  /**
   * Build structured Trilingual E-Book representation for any Kitab Volume
   * Uses pure 3-language deep chapters from ARYALAYL_CHAPTERS (zero mixed languages!)
   */
  function buildDefaultEbookForVolume(kitab, vol) {
    const deep = (window.ARYALAYL_CHAPTERS || {})[vol.id];

    const excerptParagraph = {
      title: {
        id: `Petikan Utama · ${vol.label}`,
        ar: `مقتطف رئيسي · ${deep?.volLabel?.ar || vol.label}`,
        en: `Key Excerpt · ${deep?.volLabel?.en || vol.label}`
      },
      arParagraphs: [vol.excerptArabic || kitab.quote.arabic],
      idParagraphs: [vol.excerptId || kitab.quote.text],
      enParagraphs: [
        vol.excerptEn ||
          `Classical scholarly passage from ${kitab.title} reflecting authentic Islamic historiography and wisdom.`
      ],
      ar: vol.excerptArabic || kitab.quote.arabic,
      id: vol.excerptId || kitab.quote.text,
      en:
        vol.excerptEn ||
        `Classical scholarly passage from ${kitab.title} reflecting authentic Islamic historiography and wisdom.`,
      sentences: alignSentences(
        vol.excerptArabic || kitab.quote.arabic,
        vol.excerptId || kitab.quote.text,
        vol.excerptEn || `Classical passage from ${kitab.title}.`
      ),
      words: analyzeWords(
        vol.excerptArabic || kitab.quote.arabic,
        vol.excerptId || kitab.quote.text,
        vol.excerptEn || ''
      )
    };

    const paragraphs = [excerptParagraph];

    if (deep && Array.isArray(deep.chapters)) {
      deep.chapters.forEach((ch) => {
        const arParas = Array.isArray(ch.ar) ? ch.ar : [ch.ar];
        const idParas = Array.isArray(ch.id) ? ch.id : [ch.id];
        const enParas = Array.isArray(ch.en) ? ch.en : [ch.en];
        const arJoined = arParas.join(' ');
        const idJoined = idParas.join(' ');
        const enJoined = enParas.join(' ');

        paragraphs.push({
          title: ch.title,
          plate: ch.plate || null,
          arParagraphs: arParas,
          idParagraphs: idParas,
          enParagraphs: enParas,
          ar: arJoined,
          id: idJoined,
          en: enJoined,
          sentences: alignSentences(arJoined, idJoined, enJoined),
          words: analyzeWords(arParas[0] || arJoined, idParas[0] || idJoined, enParas[0] || enJoined)
        });
      });
    }

    return {
      meta: deep || {
        volLabel: { id: vol.label, ar: vol.label, en: vol.label },
        period: { id: vol.period, ar: vol.period, en: vol.period },
        subtitle: { id: vol.subtitle, ar: vol.subtitle, en: vol.subtitle }
      },
      paragraphs
    };
  }

  function alignSentences(arText, idText, enText) {
    const arS = splitSentences(arText);
    const idS = splitSentences(idText);
    const enS = splitSentences(enText);
    const maxLen = Math.max(arS.length, idS.length, enS.length, 1);
    const aligned = [];
    for (let i = 0; i < maxLen; i++) {
      aligned.push({
        ar: arS[i] || arS[arS.length - 1] || '',
        id: idS[i] || idS[idS.length - 1] || '',
        en: enS[i] || enS[enS.length - 1] || ''
      });
    }
    return aligned;
  }

  /**
   * Word-by-word (Lafzhiyah) analyzer for Arabic or Indonesian passages
   */
  function analyzeWords(arText, idFallback = '', enFallback = '') {
    const tokens = (arText || '')
      .replace(/[—–]/g, ' ')
      .split(/\s+/)
      .map((w) => w.trim())
      .filter((w) => w.length > 0 && !/^[،؛:.!؟«»"()\[\]-]+$/.test(w));

    const idWords = (idFallback || '').split(/\s+/).filter(Boolean);
    const enWords = (enFallback || '').split(/\s+/).filter(Boolean);

    return tokens.slice(0, 48).map((rawWord, idx) => {
      const norm = normalizeArabicWord(rawWord);
      const entry = ARABIC_LEXICON[norm];
      if (entry) {
        return {
          ar: rawWord,
          translit: entry.tr,
          id: entry.id,
          en: entry.en,
          verified: true
        };
      }
      // Fallback contextual mapping if word not in offline lexicon
      const ratioId = tokens.length ? Math.min(idWords.length - 1, Math.floor((idx / tokens.length) * idWords.length)) : 0;
      const ratioEn = tokens.length ? Math.min(enWords.length - 1, Math.floor((idx / tokens.length) * enWords.length)) : 0;
      return {
        ar: rawWord,
        translit: isArabicText(rawWord) ? autoTransliterateArabic(rawWord) : rawWord,
        id: idWords[ratioId] ? `~ ${idWords[ratioId]}` : rawWord,
        en: enWords[ratioEn] ? `~ ${enWords[ratioEn]}` : rawWord,
        verified: false
      };
    });
  }

  /**
   * Live translate an arbitrary loaded _djvu.html page into Trilingual E-Book format
   * (Paragraph, Sentence, and Word-by-Word)
   */
  async function translateLoadedPage(pageText, isRtlArabic) {
    const sourceLang = isRtlArabic || isArabicText(pageText.slice(0, 200)) ? 'ar' : 'id';
    const rawParagraphs = splitParagraphs(pageText).slice(0, 4); // Smooth batch per page

    const paragraphs = [];
    for (let i = 0; i < rawParagraphs.length; i++) {
      const srcPara = rawParagraphs[i];
      const ar = sourceLang === 'ar' ? srcPara : await translateLive(srcPara, sourceLang, 'ar');
      const id = sourceLang === 'id' ? srcPara : await translateLive(srcPara, sourceLang, 'id');
      const en = await translateLive(srcPara, sourceLang, 'en');

      // Sentence-level alignment & translation (first 5 sentences per paragraph)
      const srcSents = splitSentences(srcPara).slice(0, 5);
      const sentences = [];
      for (const s of srcSents) {
        const sAr = sourceLang === 'ar' ? s : await translateLive(s, sourceLang, 'ar');
        const sId = sourceLang === 'id' ? s : await translateLive(s, sourceLang, 'id');
        const sEn = await translateLive(s, sourceLang, 'en');
        sentences.push({ ar: sAr, id: sId, en: sEn });
      }

      const words = analyzeWords(ar, id, en);
      paragraphs.push({
        title: `Paragraf ${i + 1}`,
        ar,
        id,
        en,
        sentences,
        words
      });
    }
    return { paragraphs, translatedLive: true };
  }

  /* ---------- Audiobook Web Speech API Engine (Voice Selection + Pause/Resume) ---------- */
  const AUDIO_VOICE_KEY = 'aryalayl_audio_voice_v1';

  const VOICE_PRESETS = [
    { id: 'preset:story', label: 'Pencerita Kisah (Hangat & Nyaman · 0.92×)', pitch: 0.98, rateMult: 0.92, genderHint: 'any' },
    { id: 'preset:natural', label: 'Suara Standar (Seimbang · 1.0×)', pitch: 1.0, rateMult: 1.0, genderHint: 'any' },
    { id: 'preset:qari', label: 'Suara Berat / Qari (Dalam · 0.88×)', pitch: 0.84, rateMult: 0.88, genderHint: 'male' },
    { id: 'preset:soft', label: 'Suara Lembut & Jernih (Cerah · 0.96×)', pitch: 1.12, rateMult: 0.96, genderHint: 'female' },
    { id: 'preset:tartil', label: 'Narasi Tartil & Khidmat (0.78×)', pitch: 0.95, rateMult: 0.78, genderHint: 'any' },
    { id: 'preset:brisk', label: 'Baca Cepat / Ringkas (1.22×)', pitch: 1.02, rateMult: 1.22, genderHint: 'any' }
  ];

  function loadSavedVoiceId() {
    try {
      return localStorage.getItem(AUDIO_VOICE_KEY) || 'preset:story';
    } catch {
      return 'preset:story';
    }
  }

  const audioState = {
    status: 'idle', // 'idle' | 'playing' | 'paused'
    text: '',
    lang: 'id-ID',
    label: '',
    chunks: [],
    chunkIndex: 0,
    voiceId: loadSavedVoiceId(),
    sessionId: 0,
    onComplete: null
  };

  let chunkGapTimer = null;

  function clearChunkGapTimer() {
    if (chunkGapTimer) {
      clearTimeout(chunkGapTimer);
      chunkGapTimer = null;
    }
  }

  function normalizeSpeechText(rawText, langCode = 'id-ID') {
    let out = String(rawText || '').trim();
    if (!out) return '';

    const prefix = String(langCode || 'id').toLowerCase().split('-')[0];
    const isFemaleAhead = /(?:Khadijah|Aisyah|Aishah|Fatimah|Hafshah|Ummu|Sumayyah|Asma|Maryam)/i;

    if (prefix === 'ar') {
      // Arabic TTS normalization (note: JS \b does not match Arabic letters, so use lookahead boundary)
      out = out
        .replace(/ﷺ/g, ' صلى الله عليه وسلم ')
        .replace(/ﷻ/g, ' جل جلاله ')
        .replace(/﷽/g, ' بسم الله الرحمن الرحيم ')
        .replace(/(\d+)\s*[–—-]\s*(\d+)\s*(?:ق\.?\s*هـ|SH)(?=$|[\s.,،؛:()!؟])/gi, ' عام $1 إلى $2 قبل الهجرة ')
        .replace(/(\d+)\s*[–—-]\s*(\d+)\s*(?:هـ|ه|AH|H)(?=$|[\s.,،؛:()!؟])/gi, ' عام $1 إلى $2 هجرية ')
        .replace(/(\d+)\s*[–—-]\s*(\d+)\s*(?:م|CE|M)(?=$|[\s.,،؛:()!؟])/gi, ' عام $1 إلى $2 ميلادية ')
        .replace(/(\d+)\s*(?:ق\.?\s*هـ|SH)(?=$|[\s.,،؛:()!؟])/gi, ' $1 قبل الهجرة ')
        .replace(/(\d+)\s*(?:هـ|ه|AH|H)(?=$|[\s.,،؛:()!؟])/gi, ' $1 هجرية ')
        .replace(/(\d+)\s*(?:م|CE|M)(?=$|[\s.,،؛:()!؟])/gi, ' $1 ميلادية ')
        .replace(/(\d+)\s*\/\s*(\d+)/g, ' $1 من $2 ')
        .replace(/\(([^)]*[A-Za-z][^)]*)\)/g, ' ')
        .replace(/[·•«»"“”'’`*_#|~]/g, ' ')
        .replace(/[–—]/g, '، ')
        .replace(/\s+/g, ' ')
        .trim();
      return out;
    }

    if (prefix === 'en') {
      // English TTS normalization
      out = out
        .replace(/ﷺ/g, ' peace and blessings be upon him ')
        .replace(/ﷻ/g, ' Exalted is He ')
        .replace(/﷽/g, ' In the name of Allah, the Most Merciful ')
        .replace(/\bS\.?A\.?W\.?\b/g, ' peace and blessings be upon him ')
        .replace(/\bS\.?W\.?T\.?\b/g, ' Exalted is He ')
        .replace(/([A-Za-z’']+(?:\s+[A-Za-z’']+){0,2})\s+\bR\.?A\.?\b/g, (m, name) =>
          isFemaleAhead.test(name) ? `${name}, may Allah be pleased with her,` : `${name}, may Allah be pleased with him,`
        )
        .replace(/\bA\.?S\.?\b/g, ' peace be upon him ')
        .replace(/\bQS\.\s*/gi, "Qur'an Surah ")
        .replace(/\bHR\.\s*/gi, 'Narrated by ')
        .replace(/\b(?:Hal|Hlm|p)\.\s*/gi, 'Page ')
        .replace(/\bVol\.\s*/gi, 'Volume ')
        .replace(/(\d+(?:,\d+)*)\+/g, 'over $1')
        .replace(/(\d+)\s*[–—-]\s*(\d+)\s*(SH|H|AH|M|CE|BCE)\b/g, (_, a, b, unit) => {
          const u = unit === 'SH' ? 'before Hijrah' : unit === 'H' || unit === 'AH' ? 'Hijri' : unit === 'BCE' ? 'B C E' : 'Common Era';
          return `${a} to ${b} ${u}`;
        })
        .replace(/(\d+)\s*\bSH\b/g, '$1 before Hijrah')
        .replace(/(\d+)\s*\b(?:H|AH)\b/g, '$1 Hijri')
        .replace(/(\d+)\s*\b(?:M|CE)\b/g, '$1 Common Era')
        .replace(/(\d+)\s*\/\s*(\d+)/g, '$1 of $2');
    } else {
      // Indonesian TTS normalization
      out = out
        .replace(/ﷺ/g, ' shallallahu alaihi wa sallam ')
        .replace(/ﷻ/g, ' jalla jalaluhu ')
        .replace(/﷽/g, ' bismillahirrahmanirrahim ')
        .replace(/\bS\.?A\.?W\.?\b/g, ' shallallahu alaihi wa sallam ')
        .replace(/\bS\.?W\.?T\.?\b/g, ' subhanahu wa taala ')
        .replace(/([A-Za-z’']+(?:\s+[A-Za-z’']+){0,2})\s+\bR\.?A\.?\b/g, (m, name) =>
          isFemaleAhead.test(name) ? `${name} radhiyallahu anha` : `${name} radhiyallahu anhu`
        )
        .replace(/\bR\.?A\.?\b/g, ' radhiyallahu anhu ')
        .replace(/\bA\.?S\.?\b/g, ' alaihissalam ')
        .replace(/\bQ\.?S\.?\s*/gi, 'Surah ')
        .replace(/\bH\.?R\.?\s*/gi, 'Hadits Riwayat ')
        .replace(/\b(?:Hal|Hlm)\.\s*/gi, 'Halaman ')
        .replace(/\bJil\.\s*/gi, 'Jilid ')
        .replace(/\bVol\.\s*/gi, 'Volume ')
        .replace(/\bdll\.?/gi, 'dan lain-lain')
        .replace(/\bdsb\.?/gi, 'dan sebagainya')
        .replace(/\bdkk\.?/gi, 'dan kawan-kawan')
        .replace(/\bdlm\b/gi, 'dalam')
        .replace(/(\d+(?:\.\d+)*)\+/g, 'lebih dari $1')
        .replace(/(\d+)\s*[–—-]\s*(\d+)\s*(SH|S\.H\.|H|M|CE)\b/g, (_, a, b, unit) => {
          const u = /SH/i.test(unit) ? 'Sebelum Hijrah' : unit === 'H' ? 'Hijriah' : 'Masehi';
          return `${a} sampai ${b} ${u}`;
        })
        .replace(/(\d+)\s*\b(?:S\.H\.|SH)\b/g, '$1 Sebelum Hijrah')
        .replace(/(\d+)\s*\bH\b/g, '$1 Hijriah')
        .replace(/(\d+)\s*\bM\b/g, '$1 Masehi')
        .replace(/(\d+)\s*\/\s*(\d+)/g, '$1 dari $2')
        .replace(/&/g, ' dan ');
    }

    // Remove inline Arabic script inside Latin speech so non-Arabic TTS voices never spell Arabic letters
    out = out
      .replace(/\([^)]*[\u0600-\u06FF][^)]*\)/g, ' ')
      .replace(/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+/g, ' ');

    // Normalize scholarly transliteration diacritics so Indonesian/English TTS reads names smoothly
    const diacriticMap = {
      'ā': 'a', 'Ā': 'A',
      'ī': 'i', 'Ī': 'I',
      'ū': 'u', 'Ū': 'U',
      'ḥ': 'h', 'Ḥ': 'H',
      'ṣ': 'sh', 'Ṣ': 'Sh',
      'ḍ': 'dh', 'Ḍ': 'Dh',
      'ṭ': 'th', 'Ṭ': 'Th',
      'ẓ': 'zh', 'Ẓ': 'Zh',
      'ż': 'dz', 'Ż': 'Dz'
    };
    out = out
      .replace(/[āĀīĪūŪḥḤṣṢḍḌṭṬẓẒżŻ]/g, (ch) => diacriticMap[ch] || ch)
      .replace(/[‘ʿ]/g, '')
      .replace(/[’`]/g, "'")
      .replace(/[“”"«»]/g, '')
      .replace(/[·•]/g, ', ')
      .replace(/\s*[–—]\s*/g, ', ')
      .replace(/\(\s*\)/g, ' ')
      .replace(/\s+([,.;:!?])/g, '$1')
      .replace(/,{2,}/g, ',')
      .replace(/\s+/g, ' ')
      .trim();

    return out;
  }

  const audioListeners = new Set();

  function notifyAudioState() {
    const snapshot = getAudioState();
    audioListeners.forEach((fn) => {
      try {
        fn(snapshot);
      } catch {}
    });
  }

  function getAudioState() {
    return {
      status: audioState.status,
      lang: audioState.lang,
      label: audioState.label,
      voiceId: audioState.voiceId,
      chunkIndex: audioState.chunkIndex,
      totalChunks: audioState.chunks.length
    };
  }

  function subscribeAudioState(fn) {
    if (typeof fn !== 'function') return () => {};
    audioListeners.add(fn);
    return () => audioListeners.delete(fn);
  }

  function getSystemVoices() {
    if (!('speechSynthesis' in window)) return [];
    try {
      return window.speechSynthesis.getVoices() || [];
    } catch {
      return [];
    }
  }

  function getVoiceCatalog(preferredLang = 'id-ID') {
    const langPrefix = String(preferredLang || 'id').toLowerCase().split('-')[0];
    const voices = getSystemVoices().slice();
    voices.sort((a, b) => {
      const aLang = (a.lang || '').toLowerCase();
      const bLang = (b.lang || '').toLowerCase();
      const aScore = aLang.startsWith(langPrefix) ? 0 : /^(id|ar|en)/.test(aLang) ? 1 : 2;
      const bScore = bLang.startsWith(langPrefix) ? 0 : /^(id|ar|en)/.test(bLang) ? 1 : 2;
      if (aScore !== bScore) return aScore - bScore;
      return (a.name || '').localeCompare(b.name || '');
    });
    return {
      presets: VOICE_PRESETS,
      systemVoices: voices
    };
  }

  function pickVoiceForUtterance(langCode, voiceId) {
    const voices = getSystemVoices();
    const targetPrefix = String(langCode || 'id').toLowerCase().split('-')[0];

    if (voiceId && voiceId.startsWith('voice:')) {
      const uri = voiceId.slice(6);
      const exact = voices.find((v) => v.voiceURI === uri || v.name === uri);
      if (exact) {
        return { voice: exact, preset: VOICE_PRESETS[0], useVoiceLang: true };
      }
    }

    const preset = VOICE_PRESETS.find((p) => p.id === voiceId) || VOICE_PRESETS[0];
    const langMatches = voices.filter((v) => (v.lang || '').toLowerCase().startsWith(targetPrefix));
    let chosen = langMatches[0] || null;

    if (langMatches.length > 1 && preset.genderHint !== 'any') {
      const hintRegex =
        preset.genderHint === 'male'
          ? /\b(male|man|daniel|david|mark|alex|maged|tarik|ardi|damar|pria|boy)\b/i
          : /\b(female|woman|samantha|zira|karen|gadis|siti|laila|salma|wanita|girl)\b/i;
      const hinted = langMatches.find((v) => hintRegex.test(v.name || ''));
      if (hinted) chosen = hinted;
    }

    return { voice: chosen, preset, useVoiceLang: false };
  }

  function splitIntoChunks(text) {
    const normalized = String(text || '').replace(/\s+/g, ' ').trim();
    if (!normalized) return [];
    const rawParts = normalized.split(/(?<=[.!?؟؛\n])\s+/);
    const chunks = [];
    let buffer = '';

    for (const part of rawParts) {
      if (!part) continue;
      if (part.length > 180) {
        if (buffer) {
          chunks.push(buffer);
          buffer = '';
        }
        const subParts = part.split(/(?<=[,;،:])\s+/);
        let subBuf = '';
        for (const sp of subParts) {
          if ((subBuf + ' ' + sp).trim().length <= 180) {
            subBuf = (subBuf + ' ' + sp).trim();
          } else {
            if (subBuf) chunks.push(subBuf);
            subBuf = sp;
          }
        }
        if (subBuf) chunks.push(subBuf);
      } else if ((buffer + ' ' + part).trim().length <= 180) {
        buffer = (buffer + ' ' + part).trim();
      } else {
        if (buffer) chunks.push(buffer);
        buffer = part;
      }
    }
    if (buffer) chunks.push(buffer);
    return chunks;
  }

  function speakCurrentChunk(sessionId) {
    clearChunkGapTimer();
    if (sessionId !== audioState.sessionId || audioState.status !== 'playing') return;
    if (!('speechSynthesis' in window)) return;

    const chunkText = audioState.chunks[audioState.chunkIndex];
    if (!chunkText) {
      const doneCb = audioState.onComplete;
      audioState.status = 'idle';
      audioState.chunks = [];
      audioState.chunkIndex = 0;
      audioState.onComplete = null;
      notifyAudioState();
      if (typeof doneCb === 'function') doneCb();
      return;
    }

    const utter = new SpeechSynthesisUtterance(chunkText);
    const { voice, preset, useVoiceLang } = pickVoiceForUtterance(audioState.lang, audioState.voiceId);
    if (voice) utter.voice = voice;
    utter.lang = useVoiceLang && voice?.lang ? voice.lang : audioState.lang;
    const baseRate = String(utter.lang).startsWith('ar') ? 0.88 : 0.96;
    utter.rate = Math.max(0.6, Math.min(1.5, baseRate * (preset?.rateMult || 1)));
    utter.pitch = preset?.pitch || 1.0;

    utter.onend = () => {
      if (sessionId !== audioState.sessionId || audioState.status !== 'playing') return;
      audioState.chunkIndex += 1;
      if (audioState.chunkIndex < audioState.chunks.length) {
        notifyAudioState();
        // Comfortable 150ms breathing pause between sentences
        chunkGapTimer = setTimeout(() => speakCurrentChunk(sessionId), 150);
      } else {
        const doneCb = audioState.onComplete;
        audioState.status = 'idle';
        audioState.chunks = [];
        audioState.chunkIndex = 0;
        audioState.onComplete = null;
        notifyAudioState();
        if (typeof doneCb === 'function') doneCb();
      }
    };

    utter.onerror = (ev) => {
      if (sessionId !== audioState.sessionId) return;
      if (ev?.error === 'interrupted' || ev?.error === 'canceled') return;
      clearChunkGapTimer();
      audioState.status = 'idle';
      audioState.chunks = [];
      audioState.chunkIndex = 0;
      audioState.onComplete = null;
      notifyAudioState();
    };

    notifyAudioState();
    window.speechSynthesis.speak(utter);
  }

  function speakText(text, langCode = 'ar-SA', opts = {}) {
    if (!('speechSynthesis' in window) || !text) {
      if (window.AryalaylToast) window.AryalaylToast('Browser ini belum mendukung pembacaan audio suara.');
      return false;
    }

    const normalizedSpeech = normalizeSpeechText(text, langCode || 'id-ID');
    const chunks = splitIntoChunks(normalizedSpeech || text);
    if (!chunks.length) return false;

    clearChunkGapTimer();
    audioState.sessionId += 1;
    const session = audioState.sessionId;
    try {
      window.speechSynthesis.cancel();
    } catch {}

    audioState.status = 'playing';
    audioState.text = normalizedSpeech;
    audioState.lang = langCode || 'id-ID';
    audioState.label = opts.label || '';
    audioState.chunks = chunks;
    audioState.chunkIndex = 0;
    audioState.onComplete = typeof opts.onComplete === 'function' ? opts.onComplete : null;

    speakCurrentChunk(session);
    return true;
  }

  function pauseAudio() {
    if (audioState.status !== 'playing') return false;
    clearChunkGapTimer();
    audioState.status = 'paused';
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.pause();
      } catch {}
    }
    notifyAudioState();
    return true;
  }

  function resumeAudio() {
    if (audioState.status !== 'paused') return false;
    audioState.status = 'playing';
    notifyAudioState();
    if ('speechSynthesis' in window) {
      try {
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        } else if (!window.speechSynthesis.speaking && audioState.chunks.length) {
          speakCurrentChunk(audioState.sessionId);
        }
      } catch {
        if (audioState.chunks.length) speakCurrentChunk(audioState.sessionId);
      }
    }
    return true;
  }

  function togglePauseAudio() {
    if (audioState.status === 'playing') return pauseAudio();
    if (audioState.status === 'paused') return resumeAudio();
    return false;
  }

  function stopAudio() {
    clearChunkGapTimer();
    audioState.sessionId += 1;
    audioState.status = 'idle';
    audioState.chunks = [];
    audioState.chunkIndex = 0;
    audioState.onComplete = null;
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {}
    }
    notifyAudioState();
  }

  function setVoice(voiceId) {
    audioState.voiceId = voiceId || 'preset:story';
    try {
      localStorage.setItem(AUDIO_VOICE_KEY, audioState.voiceId);
    } catch {}
    notifyAudioState();

    if (audioState.status === 'playing' && audioState.chunks.length) {
      audioState.sessionId += 1;
      const session = audioState.sessionId;
      if ('speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
        } catch {}
      }
      speakCurrentChunk(session);
    }
  }

  function getVoiceId() {
    return audioState.voiceId;
  }

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.addEventListener('voiceschanged', () => notifyAudioState());
    } catch {
      window.speechSynthesis.onvoiceschanged = () => notifyAudioState();
    }
  }

  /* ---------- Pure-JS ZIP Store & Standards-Compliant EPUB 3.0 Generator ---------- */
  const CRC_TABLE = (() => {
    const t = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let j = 0; j < 8; j++) {
        c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      }
      t[i] = c >>> 0;
    }
    return t;
  })();

  function crc32(bytes) {
    let c = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) {
      c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    }
    return (c ^ 0xffffffff) >>> 0;
  }

  function createZipBlob(files, mimeType = 'application/epub+zip') {
    const encoder = new TextEncoder();
    const localParts = [];
    const centralParts = [];
    let offset = 0;

    for (const file of files) {
      const nameBytes = encoder.encode(file.name);
      const dataBytes = typeof file.content === 'string' ? encoder.encode(file.content) : file.content;
      const crc = crc32(dataBytes);
      const size = dataBytes.length;

      // Local File Header (30 bytes + name)
      const localHeader = new ArrayBuffer(30);
      const lv = new DataView(localHeader);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true); // UTF-8 filename flag
      lv.setUint16(8, 0, true); // Store (no compression — required for EPUB mimetype & valid for all files)
      lv.setUint16(10, 0, true);
      lv.setUint16(12, 0, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, size, true);
      lv.setUint32(22, size, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);

      localParts.push(new Uint8Array(localHeader), nameBytes, dataBytes);

      // Central Directory Header (46 bytes + name)
      const centralHeader = new ArrayBuffer(46);
      const cv = new DataView(centralHeader);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, 0, true);
      cv.setUint16(14, 0, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, size, true);
      cv.setUint32(24, size, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);

      centralParts.push(new Uint8Array(centralHeader), nameBytes);
      offset += 30 + nameBytes.length + size;
    }

    const centralSize = centralParts.reduce((acc, p) => acc + p.length, 0);
    const eocd = new ArrayBuffer(22);
    const ev = new DataView(eocd);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);

    return new Blob([...localParts, ...centralParts, new Uint8Array(eocd)], { type: mimeType });
  }

  function escapeXml(str) {
    return (str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  function buildEbookBodyMarkup(kitab, vol, ebookData, fullRawPages = null) {
    const sections = ebookData.paragraphs
      .map((p, idx) => {
        const sentRows = (p.sentences || [])
          .map(
            (s, si) => `
          <div class="sent-box">
            <div class="meta">Kalimat ${si + 1}</div>
            <p class="ar" dir="rtl">${escapeXml(s.ar)}</p>
            <p class="id"><strong>ID:</strong> ${escapeXml(s.id)}</p>
            <p class="en"><strong>EN:</strong> ${escapeXml(s.en)}</p>
          </div>`
          )
          .join('');

        const wordCells = (p.words || [])
          .map(
            (w) => `
          <span class="word-chip">
            <span class="w-ar" dir="rtl">${escapeXml(w.ar)}</span>
            <span class="w-tr">${escapeXml(w.translit)}</span>
            <span class="w-id">${escapeXml(w.id)}</span>
            <span class="w-en">${escapeXml(w.en)}</span>
          </span>`
          )
          .join('');

        const sectionTitle =
          typeof p.title === 'object' && p.title !== null
            ? `${p.title.id || ''}${p.title.ar ? ` · ${p.title.ar}` : ''}`
            : p.title || `Bagian ${idx + 1}`;

        return `
        <section class="chapter">
          <h2>${escapeXml(sectionTitle)}</h2>
          <h3>Terjemahan Per Paragraf (Arab · Indonesia · English)</h3>
          <div class="para-box">
            <p class="ar" dir="rtl">${escapeXml(p.ar)}</p>
            <p class="id"><strong>Indonesia:</strong> ${escapeXml(p.id)}</p>
            <p class="en"><strong>English:</strong> ${escapeXml(p.en)}</p>
          </div>
          <h3>Terjemahan Per Kalimat</h3>
          ${sentRows}
          <h3>Terjemahan Per Kata (Lafzhiyah)</h3>
          <div class="word-grid">${wordCells}</div>
        </section>`;
      })
      .join('');

    const rawSection =
      fullRawPages && fullRawPages.length
        ? `<section class="chapter">
             <h2>Naskah Lengkap Kitab (${fullRawPages.length} Halaman)</h2>
             ${fullRawPages
               .slice(0, 60)
               .map(
                 (pg, i) => `
               <div class="para-box">
                 <div class="meta">Halaman ${i + 1}</div>
                 <p class="${kitab.defaultRtl ? 'ar' : 'id'}" dir="${kitab.defaultRtl ? 'rtl' : 'ltr'}">${escapeXml(pg)}</p>
               </div>`
               )
               .join('')}
           </section>`
        : '';

    return `${sections}${rawSection}`;
  }

  function exportEpub(kitab, vol, ebookData, fullRawPages = null) {
    const baseName = (vol.cleanFileName || `${kitab.id}-${vol.id}`).replace(/\.html$/i, '');
    const title = `${kitab.title} — ${vol.label}`;
    const uid = `urn:aryalayl:${kitab.id}:${vol.id}`;
    const bodyMarkup = buildEbookBodyMarkup(kitab, vol, ebookData, fullRawPages);

    const css = `
      body { font-family: Georgia, serif; line-height: 1.7; color: #1b2224; background: #fcf9f2; padding: 1.2em; }
      h1 { color: #0b1c22; font-size: 1.7em; margin-bottom: 0.2em; }
      h2 { color: #8c621f; border-bottom: 1px solid #d9c293; padding-bottom: 0.3em; margin-top: 1.5em; }
      h3 { font-size: 0.95em; text-transform: uppercase; letter-spacing: 0.08em; color: #556164; margin-top: 1.2em; }
      .ar { font-size: 1.35em; line-height: 2; text-align: right; color: #0b1c22; }
      .id { margin: 0.45em 0; }
      .en { color: #465457; font-style: italic; margin: 0.35em 0; }
      .para-box, .sent-box { background: #ffffff; border: 1px solid #e5dcc9; border-radius: 8px; padding: 0.9em 1em; margin: 0.8em 0; }
      .meta { font-size: 0.78em; color: #9c6e26; font-weight: bold; margin-bottom: 0.3em; }
      .word-grid { display: flex; flex-wrap: wrap; gap: 0.5em; margin-top: 0.6em; }
      .word-chip { display: inline-block; border: 1px solid #dfd3ba; background: #fffdf8; border-radius: 6px; padding: 0.45em 0.6em; text-align: center; min-width: 90px; }
      .w-ar { display: block; font-size: 1.2em; color: #0b1c22; }
      .w-tr { display: block; font-size: 0.75em; color: #9c6e26; }
      .w-id { display: block; font-size: 0.78em; font-weight: bold; }
      .w-en { display: block; font-size: 0.75em; color: #5b676a; font-style: italic; }
    `;

    const chapterXhtml = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" lang="id">
<head>
  <meta charset="UTF-8" />
  <title>${escapeXml(title)}</title>
  <link rel="stylesheet" type="text/css" href="style.css" />
</head>
<body>
  <header>
    <p class="meta">ARYALAYL (ارياليل · @aryalayl) · E-BOOK 3 BAHASA (ARAB · INDONESIA · ENGLISH)</p>
    <h1>${escapeXml(title)}</h1>
    <p class="ar" dir="rtl">${escapeXml(kitab.arabicTitle)}</p>
    <p><strong>Pengarang:</strong> ${escapeXml(kitab.author)} · <strong>Cakupan:</strong> ${escapeXml(vol.subtitle)}</p>
  </header>
  ${bodyMarkup}
</body>
</html>`;

    const navXhtml = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" lang="id">
<head><meta charset="UTF-8" /><title>Daftar Isi</title></head>
<body>
  <nav epub:type="toc" id="toc">
    <h1>Daftar Isi</h1>
    <ol><li><a href="chapter1.xhtml">${escapeXml(title)}</a></li></ol>
  </nav>
</body>
</html>`;

    const contentOpf = `<?xml version="1.0" encoding="UTF-8"?>
<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="bookid">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
    <dc:identifier id="bookid">${escapeXml(uid)}</dc:identifier>
    <dc:title>${escapeXml(title)} (E-Book 3 Bahasa)</dc:title>
    <dc:creator>${escapeXml(kitab.author)}</dc:creator>
    <dc:publisher>Aryalayl (@aryalayl)</dc:publisher>
    <dc:language>id</dc:language>
    <dc:language>ar</dc:language>
    <dc:language>en</dc:language>
    <meta property="dcterms:modified">${new Date().toISOString().replace(/\.\d+Z$/, 'Z')}</meta>
  </metadata>
  <manifest>
    <item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav" />
    <item id="css" href="style.css" media-type="text/css" />
    <item id="ch1" href="chapter1.xhtml" media-type="application/xhtml+xml" />
  </manifest>
  <spine>
    <itemref idref="ch1" />
  </spine>
</package>`;

    const containerXml = `<?xml version="1.0" encoding="UTF-8"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
  <rootfiles>
    <rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml" />
  </rootfiles>
</container>`;

    const blob = createZipBlob([
      { name: 'mimetype', content: 'application/epub+zip' },
      { name: 'META-INF/container.xml', content: containerXml },
      { name: 'OEBPS/content.opf', content: contentOpf },
      { name: 'OEBPS/nav.xhtml', content: navXhtml },
      { name: 'OEBPS/style.css', content: css },
      { name: 'OEBPS/chapter1.xhtml', content: chapterXhtml }
    ]);

    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${baseName}-Ebook-3-Bahasa.epub`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 4000);

    if (window.AryalaylToast) {
      window.AryalaylToast(`E-Book EPUB (${baseName}-Ebook-3-Bahasa.epub) berhasil diunduh! Siap dibuka di Apple Books / Kindle / Play Books.`);
    }
  }

  function exportHtmlEbook(kitab, vol, ebookData, fullRawPages = null) {
    const baseName = (vol.cleanFileName || `${kitab.id}-${vol.id}`).replace(/\.html$/i, '');
    const title = `${kitab.title} — ${vol.label}`;
    const bodyMarkup = buildEbookBodyMarkup(kitab, vol, ebookData, fullRawPages);

    const standalone = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeXml(title)} · E-Book 3 Bahasa Aryalayl</title>
  <link href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Cormorant+Garamond:wght@600;700&family=Plus+Jakarta+Sans:wght@400;600;700&display=swap" rel="stylesheet" />
  <style>
    body { font-family: 'Plus Jakarta Sans', sans-serif; background: #09161b; color: #f4efe4; max-width: 920px; margin: 0 auto; padding: 2.5rem 1.4rem; line-height: 1.75; }
    h1 { font-family: 'Cormorant Garamond', serif; font-size: 2.3rem; color: #e5c98f; margin: 0.25rem 0; }
    h2 { font-family: 'Cormorant Garamond', serif; font-size: 1.65rem; color: #e5c98f; border-bottom: 1px solid rgba(229,201,143,0.28); padding-bottom: 0.4rem; margin-top: 2.2rem; }
    h3 { font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.12em; color: #9db0b2; margin-top: 1.4rem; }
    .meta { font-size: 0.78rem; color: #e5c98f; letter-spacing: 0.08em; text-transform: uppercase; font-weight: 700; }
    .ar { font-family: 'Amiri', serif; font-size: 1.6rem; line-height: 2.1; text-align: right; color: #f7e4bc; }
    .id { margin: 0.5rem 0; }
    .en { color: #b8c9ca; font-style: italic; margin: 0.35rem 0; }
    .para-box, .sent-box { background: #11262f; border: 1px solid rgba(229,201,143,0.2); border-radius: 12px; padding: 1.25rem 1.4rem; margin: 0.9rem 0; }
    .word-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(128px, 1fr)); gap: 0.65rem; margin-top: 0.75rem; }
    .word-chip { background: #0d1f26; border: 1px solid rgba(229,201,143,0.24); border-radius: 10px; padding: 0.65rem 0.55rem; text-align: center; }
    .w-ar { display: block; font-family: 'Amiri', serif; font-size: 1.4rem; color: #f7e4bc; }
    .w-tr { display: block; font-size: 0.72rem; color: #e5c98f; margin-bottom: 0.25rem; }
    .w-id { display: block; font-size: 0.8rem; font-weight: 600; color: #ffffff; }
    .w-en { display: block; font-size: 0.74rem; color: #9db0b2; font-style: italic; }
  </style>
</head>
<body>
  <header>
    <div class="meta">ARYALAYL (ارياليل · @aryalayl) · E-BOOK 3 BAHASA (ARAB · INDONESIA · ENGLISH)</div>
    <h1>${escapeXml(title)}</h1>
    <div class="ar" dir="rtl">${escapeXml(kitab.arabicTitle)}</div>
    <p><strong>Pengarang:</strong> ${escapeXml(kitab.author)} · <strong>Berkas:</strong> ${escapeXml(vol.cleanFileName || vol.fileName)}</p>
  </header>
  ${bodyMarkup}
</body>
</html>`;

    const blob = new Blob([standalone], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${baseName}-Ebook-3-Bahasa.html`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 4000);

    if (window.AryalaylToast) {
      window.AryalaylToast(`E-Book HTML (${baseName}-Ebook-3-Bahasa.html) berhasil diunduh!`);
    }
  }

  window.AryalaylEbook = {
    buildDefaultEbookForVolume,
    translateLoadedPage,
    analyzeWords,
    normalizeSpeechText,
    speakText,
    pauseAudio,
    resumeAudio,
    togglePauseAudio,
    stopAudio,
    setVoice,
    getVoiceId,
    getVoiceCatalog,
    getAudioState,
    subscribeAudioState,
    exportEpub,
    exportHtmlEbook
  };
})();
