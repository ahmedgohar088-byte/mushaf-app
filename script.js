/**
 * المصحف المجمع - The Consolidated Mushaf
 * Pure Vanilla JavaScript Application
 * Mobile-First, Offline & Online Capable
 */

// ==========================================
// 1. SURAH METADATA (114 Surahs Standard Index)
// ==========================================
const SURAHS_METADATA = [
  { index: 1, name: "الفاتحة", type: "مكية", ayatCount: 7, page: 1 },
  { index: 2, name: "البقرة", type: "مدنية", ayatCount: 286, page: 2 },
  { index: 3, name: "آل عمران", type: "مدنية", ayatCount: 200, page: 50 },
  { index: 4, name: "النساء", type: "مدنية", ayatCount: 176, page: 77 },
  { index: 5, name: "المائدة", type: "مدنية", ayatCount: 120, page: 106 },
  { index: 6, name: "الأنعام", type: "مكية", ayatCount: 165, page: 128 },
  { index: 7, name: "الأعراف", type: "مكية", ayatCount: 206, page: 151 },
  { index: 8, name: "الأنفال", type: "مدنية", ayatCount: 75, page: 177 },
  { index: 9, name: "التوبة", type: "مدنية", ayatCount: 129, page: 187 },
  { index: 10, name: "يونس", type: "مكية", ayatCount: 109, page: 208 },
  { index: 11, name: "هود", type: "مكية", ayatCount: 123, page: 221 },
  { index: 12, name: "يوسف", type: "مكية", ayatCount: 111, page: 235 },
  { index: 13, name: "الرعد", type: "مدنية", ayatCount: 43, page: 249 },
  { index: 14, name: "إبراهيم", type: "مكية", ayatCount: 52, page: 255 },
  { index: 15, name: "الحجر", type: "مكية", ayatCount: 99, page: 262 },
  { index: 16, name: "النحل", type: "مكية", ayatCount: 128, page: 267 },
  { index: 17, name: "الإسراء", type: "مكية", ayatCount: 111, page: 282 },
  { index: 18, name: "الكهف", type: "مكية", ayatCount: 110, page: 293 },
  { index: 19, name: "مريم", type: "مكية", ayatCount: 98, page: 305 },
  { index: 20, name: "طه", type: "مكية", ayatCount: 135, page: 312 },
  { index: 21, name: "الأنبياء", type: "مكية", ayatCount: 112, page: 322 },
  { index: 22, name: "الحج", type: "مدنية", ayatCount: 78, page: 332 },
  { index: 23, name: "المؤمنون", type: "مكية", ayatCount: 118, page: 342 },
  { index: 24, name: "النور", type: "مدنية", ayatCount: 64, page: 350 },
  { index: 25, name: "الفرقان", type: "مكية", ayatCount: 77, page: 359 },
  { index: 26, name: "الشعراء", type: "مكية", ayatCount: 227, page: 367 },
  { index: 27, name: "النمل", type: "مكية", ayatCount: 93, page: 377 },
  { index: 28, name: "القصص", type: "مكية", ayatCount: 88, page: 385 },
  { index: 29, name: "العنكبوت", type: "مكية", ayatCount: 69, page: 396 },
  { index: 30, name: "الروم", type: "مكية", ayatCount: 60, page: 404 },
  { index: 31, name: "لقمان", type: "مكية", ayatCount: 34, page: 411 },
  { index: 32, name: "السجدة", type: "مكية", ayatCount: 30, page: 415 },
  { index: 33, name: "الأحزاب", type: "مدنية", ayatCount: 73, page: 418 },
  { index: 34, name: "سبأ", type: "مكية", ayatCount: 54, page: 428 },
  { index: 35, name: "فاطر", type: "مكية", ayatCount: 45, page: 434 },
  { index: 36, name: "يس", type: "مكية", ayatCount: 83, page: 440 },
  { index: 37, name: "الصافات", type: "مكية", ayatCount: 182, page: 446 },
  { index: 38, name: "ص", type: "مكية", ayatCount: 88, page: 453 },
  { index: 39, name: "الزمر", type: "مكية", ayatCount: 75, page: 458 },
  { index: 40, name: "غافر", type: "مكية", ayatCount: 85, page: 467 },
  { index: 41, name: "فصلت", type: "مكية", ayatCount: 54, page: 477 },
  { index: 42, name: "الشورى", type: "مكية", ayatCount: 53, page: 483 },
  { index: 43, name: "الزخرف", type: "مكية", ayatCount: 89, page: 489 },
  { index: 44, name: "الدخان", type: "مكية", ayatCount: 59, page: 496 },
  { index: 45, name: "الجاثية", type: "مكية", ayatCount: 37, page: 499 },
  { index: 46, name: "الأحقاف", type: "مكية", ayatCount: 35, page: 502 },
  { index: 47, name: "محمد", type: "مدنية", ayatCount: 38, page: 507 },
  { index: 48, name: "الفتح", type: "مدنية", ayatCount: 29, page: 511 },
  { index: 49, name: "الحجرات", type: "مدنية", ayatCount: 18, page: 515 },
  { index: 50, name: "ق", type: "مكية", ayatCount: 45, page: 518 },
  { index: 51, name: "الذاريات", type: "مكية", ayatCount: 60, page: 520 },
  { index: 52, name: "الطور", type: "مكية", ayatCount: 49, page: 523 },
  { index: 53, name: "النجم", type: "مكية", ayatCount: 62, page: 526 },
  { index: 54, name: "القمر", type: "مكية", ayatCount: 55, page: 528 },
  { index: 55, name: "الرحمن", type: "مدنية", ayatCount: 78, page: 531 },
  { index: 56, name: "الواقعة", type: "مكية", ayatCount: 96, page: 534 },
  { index: 57, name: "الحديد", type: "مدنية", ayatCount: 29, page: 537 },
  { index: 58, name: "المجادلة", type: "مدنية", ayatCount: 22, page: 542 },
  { index: 59, name: "الحشر", type: "مدنية", ayatCount: 24, page: 545 },
  { index: 60, name: "الممتحنة", type: "مدنية", ayatCount: 13, page: 549 },
  { index: 61, name: "الصف", type: "مدنية", ayatCount: 14, page: 551 },
  { index: 62, name: "الجمعة", type: "مدنية", ayatCount: 11, page: 553 },
  { index: 63, name: "المنافقون", type: "مدنية", ayatCount: 11, page: 554 },
  { index: 64, name: "التغابن", type: "مدنية", ayatCount: 18, page: 556 },
  { index: 65, name: "الطلاق", type: "مدنية", ayatCount: 12, page: 558 },
  { index: 66, name: "التحريم", type: "مدنية", ayatCount: 12, page: 560 },
  { index: 67, name: "الملك", type: "مكية", ayatCount: 30, page: 562 },
  { index: 68, name: "القلم", type: "مكية", ayatCount: 52, page: 564 },
  { index: 69, name: "الحاقة", type: "مكية", ayatCount: 52, page: 566 },
  { index: 70, name: "المعارج", type: "مكية", ayatCount: 44, page: 568 },
  { index: 71, name: "نوح", type: "مكية", ayatCount: 28, page: 570 },
  { index: 72, name: "الجن", type: "مكية", ayatCount: 28, page: 572 },
  { index: 73, name: "المزمل", type: "مكية", ayatCount: 20, page: 574 },
  { index: 74, name: "المدثر", type: "مكية", ayatCount: 56, page: 575 },
  { index: 75, name: "القيامة", type: "مكية", ayatCount: 40, page: 577 },
  { index: 76, name: "الإنسان", type: "مدنية", ayatCount: 31, page: 578 },
  { index: 77, name: "المرسلات", type: "مكية", ayatCount: 50, page: 580 },
  { index: 78, name: "النبأ", type: "مكية", ayatCount: 40, page: 582 },
  { index: 79, name: "النازعات", type: "مكية", ayatCount: 46, page: 583 },
  { index: 80, name: "عبس", type: "مكية", ayatCount: 42, page: 585 },
  { index: 81, name: "التكوير", type: "مكية", ayatCount: 29, page: 586 },
  { index: 82, name: "الانفطار", type: "مكية", ayatCount: 19, page: 587 },
  { index: 83, name: "المطففين", type: "مكية", ayatCount: 36, page: 587 },
  { index: 84, name: "الانشقاق", type: "مكية", ayatCount: 25, page: 589 },
  { index: 85, name: "البروج", type: "مكية", ayatCount: 22, page: 590 },
  { index: 86, name: "الطارق", type: "مكية", ayatCount: 17, page: 591 },
  { index: 87, name: "الأعلى", type: "مكية", ayatCount: 19, page: 591 },
  { index: 88, name: "الغاشية", type: "مكية", ayatCount: 26, page: 592 },
  { index: 89, name: "الفجر", type: "مكية", ayatCount: 30, page: 593 },
  { index: 90, name: "البلد", type: "مكية", ayatCount: 20, page: 594 },
  { index: 91, name: "الشمس", type: "مكية", ayatCount: 15, page: 595 },
  { index: 92, name: "الليل", type: "مكية", ayatCount: 21, page: 595 },
  { index: 93, name: "الضحى", type: "مكية", ayatCount: 11, page: 596 },
  { index: 94, name: "الشرح", type: "مكية", ayatCount: 8, page: 596 },
  { index: 95, name: "التين", type: "مكية", ayatCount: 8, page: 597 },
  { index: 96, name: "العلق", type: "مكية", ayatCount: 19, page: 597 },
  { index: 97, name: "القدر", type: "مكية", ayatCount: 5, page: 598 },
  { index: 98, name: "البينة", type: "مدنية", ayatCount: 8, page: 598 },
  { index: 99, name: "الزلزلة", type: "مدنية", ayatCount: 8, page: 599 },
  { index: 100, name: "العاديات", type: "مكية", ayatCount: 11, page: 599 },
  { index: 101, name: "القارعة", type: "مكية", ayatCount: 11, page: 600 },
  { index: 102, name: "التكاثر", type: "مكية", ayatCount: 8, page: 600 },
  { index: 103, name: "العصر", type: "مكية", ayatCount: 3, page: 601 },
  { index: 104, name: "الهمزة", type: "مكية", ayatCount: 9, page: 601 },
  { index: 105, name: "الفيل", type: "مكية", ayatCount: 5, page: 601 },
  { index: 106, name: "قريش", type: "مكية", ayatCount: 4, page: 602 },
  { index: 107, name: "الماعون", type: "مكية", ayatCount: 7, page: 602 },
  { index: 108, name: "الكوثر", type: "مكية", ayatCount: 3, page: 602 },
  { index: 109, name: "الكافرون", type: "مكية", ayatCount: 6, page: 603 },
  { index: 110, name: "النصر", type: "مدنية", ayatCount: 3, page: 603 },
  { index: 111, name: "المسد", type: "مكية", ayatCount: 5, page: 603 },
  { index: 112, name: "الإخلاص", type: "مكية", ayatCount: 4, page: 604 },
  { index: 113, name: "الفلق", type: "مكية", ayatCount: 5, page: 604 },
  { index: 114, name: "الناس", type: "مكية", ayatCount: 6, page: 604 }
];

// ==========================================
// 2. TEN READINGS METADATA (الروايات العشر)
// ==========================================
const TEN_QIRAAT = [
  {
    imam: "عاصم بن أبي النَّجود الكوفي",
    death: "١٢٧ هـ",
    rawis: [
      { name: "حفص بن سليمان", available: true, filterKey: "حفص" },
      { name: "شعبة بن عياش", available: true, filterKey: "شعبة" }
    ],
    description: "قراءة أهل الكوفة، وهي الأكثر انتشاراً في العالم الإسلامي برواية حفص وشعبة."
  },
  {
    imam: "نافع بن عبد الرحمن المدني",
    death: "١٦٩ هـ",
    rawis: [
      { name: "قالون (عيسى بن مينا)", available: true, filterKey: "قالون" },
      { name: "ورش (عثمان بن سعيد)", available: true, filterKey: "ورش" }
    ],
    description: "قراءة إمام دار الهجرة، شائعة في دول المغرب العربي وغرب إفريقيا ومصر."
  },
  {
    imam: "عبد الله بن كثير المكي",
    death: "١٢٠ هـ",
    rawis: [
      { name: "البَزّي (أحمد بن محمد)", available: true, filterKey: "البزي" },
      { name: "قُنبل (محمد بن عبد الرحمن)", available: true, filterKey: "البزي" }
    ],
    description: "قراءة أهل مكة المكرمة، شيخ القراء بالبلد الحرام ومقرئ الحرم المكي."
  },
  {
    imam: "أبو عمرو بن العلاء البصري",
    death: "١٥٤ هـ",
    rawis: [
      { name: "الدوري (حفص بن عمر)", available: true, filterKey: "الدوري" },
      { name: "السوسي (صالح بن زياد)", available: true, filterKey: "السوسي" }
    ],
    description: "شيخ القراء واللغويين في البصرة، قراءة شهيرة بالسودان واليمن والحجاز."
  },
  {
    imam: "عبد الله بن عامر الشامي",
    death: "١١٨ هـ",
    rawis: [
      { name: "هشام بن عمار", available: true, filterKey: "هشام" },
      { name: "ابن ذكوان (عبد الله بن أحمد)", available: true, filterKey: "هشام" }
    ],
    description: "قراءة أهل الشام وأقدم الأئمة السبعة وفاةً، من كبار التابعين."
  },
  {
    imam: "حمزة بن حبيب الزيات الكوفي",
    death: "١٥٦ هـ",
    rawis: [
      { name: "خلف بن هشام", available: true, filterKey: "خلف" },
      { name: "خلاد بن خالد", available: true, filterKey: "خلف" }
    ],
    description: "إمام كوفي عابد زاهد، اشتهر بالسكت والوقف على الهمز وتلاوة الأتقياء."
  },
  {
    imam: "علي بن حمزة الكسائي",
    death: "١٨٩ هـ",
    rawis: [
      { name: "أبو الحارث الليث", available: true, filterKey: "الدوري" },
      { name: "حفص بن عمر الدوري", available: true, filterKey: "الدوري" }
    ],
    description: "إمام نحاة الكوفة وقارئها السابع، اشتهر بالإمالة وحسن الإتقان."
  },
  {
    imam: "أبو جعفر يزيد بن القعقاع المدني",
    death: "١٣٠ هـ",
    rawis: [
      { name: "ابن وردان (عيسى بن وردان)", available: true, filterKey: "قالون" },
      { name: "ابن جماز (سليمان بن مسلم)", available: true, filterKey: "قالون" }
    ],
    description: "أحد التابعين الأجلاء وإمام القراءات في المسجد النبوي الشريف."
  },
  {
    imam: "يعقوب بن إسحاق الحضرمي",
    death: "٢٠٥ هـ",
    rawis: [
      { name: "رويس (محمد بن المتوكل)", available: true, filterKey: "السوسي" },
      { name: "روح بن عبد المؤمن", available: true, filterKey: "السوسي" }
    ],
    description: "إمام أهل البصرة بعد أبي عمرو، وعمدة في الإتقان والضبط."
  },
  {
    imam: "خلف بن هشام البغدادي (العاشر)",
    death: "٢٢٩ هـ",
    rawis: [
      { name: "إسحاق الوراق", available: true, filterKey: "خلف" },
      { name: "إدريس الحداد", available: true, filterKey: "خلف" }
    ],
    description: "القراءة العاشرة المتممة للعشر الصغرى، راوٍ عن حمزة وصاحب اختيار."
  }
];

// ==========================================
// 3. APPLICATION STATE
// ==========================================
const AppState = {
  // Quran text structure: surahs array with ayat and words
  quranData: null,
  isDataLoading: true,

  // Reciters
  reciters: [],
  currentReciter: null,
  reciterFilterRiwayah: 'all',
  reciterSearchText: '',

  // Reader state
  currentSurahIndex: 1,
  currentAyaIndex: 1,
  fontSize: 26,
  wordGapMode: 0, // 0: tight (paper mushaf), 1: balanced, 2: relaxed
  readingMode: 'horizontal', // Pure paper page flipping mode
  horizontalCurrentPage: 0,
  horizontalTotalPages: 1,
  horizontalPages: [],
  horizontalAyahsPerPage: 7, // 5, 7, or 10 ayahs per page

  // Audio Player State
  audioElement: null,
  isPlaying: false,
  playingSurahIndex: 1,
  playbackMode: 'autoplay', // 'autoplay' (next surah), 'repeat' (loop surah), 'shuffle' (random)
  sleepTimerRemainingSeconds: 0,
  sleepTimerIntervalId: null,

  // User persistent data (localStorage)
  favorites: {
    surahs: [],
    ayahs: [],
    reciters: []
  },
  khatmaSurahs: {}, // { [surahIndex]: true }
  khatmaCount: 0,
  khatmaProgress: {}, // { [surahIndex]: highest ayah reached }
  lastRead: null,
  lastAudio: null,
  theme: 'light',

  // Offline cached surahs set
  cachedSurahAudios: new Set()
};

// Convert number to Arabic-Indic digits
function toArabicDigits(num) {
  const arabicDigits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return String(num).replace(/[0-9]/g, (w) => arabicDigits[+w]);
}

// Normalize Arabic for search
function normalizeArabic(text) {
  if (!text) return '';
  return text
    .replace(/[\u064B-\u065F\u0670]/g, '') // Remove tashkeel/diacritics
    .replace(/[إأآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[\s\-_]/g, '')
    .trim()
    .toLowerCase();
}

// ==========================================
// 4. PERSISTENCE & LOCAL STORAGE
// ==========================================
function loadLocalData() {
  try {
    const savedTheme = readStoredTheme() || systemTheme();
    AppState.theme = savedTheme;
    setTheme(savedTheme, false);

    const savedLastRead = localStorage.getItem('mushaf_last_read');
    if (savedLastRead) {
      AppState.lastRead = JSON.parse(savedLastRead);
    }

    const savedLastAudio = localStorage.getItem('mushaf_last_audio');
    if (savedLastAudio) {
      AppState.lastAudio = JSON.parse(savedLastAudio);
    }

    const savedFavs = localStorage.getItem('mushaf_favorites');
    if (savedFavs) {
      try {
        AppState.favorites = JSON.parse(savedFavs);
        if (!AppState.favorites.surahs) AppState.favorites.surahs = [];
        if (!AppState.favorites.ayahs) AppState.favorites.ayahs = [];
        if (!AppState.favorites.reciters) AppState.favorites.reciters = [];
        AppState.favorites.reciters = AppState.favorites.reciters.filter(id => id !== 'ahmed_naeena_hafs' && id !== 'rec_1_ahmed_naeena_haf');
      } catch (e) {
        AppState.favorites = { surahs: [], ayahs: [], reciters: [] };
      }
    } else {
      AppState.favorites = { surahs: [], ayahs: [], reciters: [] };
    }

    const savedKhatmaSurahs = localStorage.getItem('mushaf_khatma_surahs');
    if (savedKhatmaSurahs) {
      AppState.khatmaSurahs = JSON.parse(savedKhatmaSurahs);
    }

    try {
      const savedKP = localStorage.getItem('mushaf_khatma_progress');
      if (savedKP) AppState.khatmaProgress = JSON.parse(savedKP) || {};
    } catch (e) { AppState.khatmaProgress = {}; }

    const savedKhatmaCount = localStorage.getItem('mushaf_khatma_count');
    if (savedKhatmaCount) {
      AppState.khatmaCount = parseInt(savedKhatmaCount, 10) || 0;
    }

    const savedFontSize = localStorage.getItem('mushaf_font_size');
    if (savedFontSize) {
      AppState.fontSize = parseInt(savedFontSize, 10) || 26;
      document.documentElement.style.setProperty('--quran-font-size', `${AppState.fontSize}px`);
    }
    const initialLineStep = Math.round(AppState.fontSize * 2.3);
    document.documentElement.style.setProperty('--quran-line-step', `${initialLineStep}px`);

    const savedFont = localStorage.getItem('mushaf_quran_font');
    applyQuranFont(QURAN_FONTS[savedFont] ? savedFont : 'amiri-quran', false);

    const savedGap = localStorage.getItem('mushaf_gap_mode');
    if (savedGap !== null) {
      AppState.wordGapMode = parseInt(savedGap, 10) || 0;
      applyGapMode(AppState.wordGapMode);
    } else {
      applyGapMode(0);
    }

    AppState.readingMode = 'horizontal';
    updateScrollModeUI();

    const savedAyahsPerPage = localStorage.getItem('mushaf_ayahs_per_page');
    if (savedAyahsPerPage) {
      AppState.horizontalAyahsPerPage = parseInt(savedAyahsPerPage, 10) || 7;
    }

    const savedPlaybackMode = localStorage.getItem('mushaf_playback_mode') || 'autoplay';
    AppState.playbackMode = savedPlaybackMode;
    updatePlaybackModeUI();
    updateReadingSettingsUI();
  } catch (err) {
    console.warn('Error reading localStorage:', err);
  }
}

function saveFavorites() {
  try {
    localStorage.setItem('mushaf_favorites', JSON.stringify(AppState.favorites));
    updateHomeStats();
  } catch (e) {}
}

// Khatma progress by ayahs actually reached (completed surahs count fully)
function getKhatmaPercentValue() {
  let total = 0, read = 0;
  SURAHS_METADATA.forEach(m => {
    total += m.ayatCount;
    if (AppState.khatmaSurahs[m.index]) read += m.ayatCount;
    else read += Math.min(m.ayatCount, (AppState.khatmaProgress && AppState.khatmaProgress[m.index]) || 0);
  });
  return total ? (read / total) * 100 : 0;
}
function formatKhatmaPercent(p) {
  const v = Math.round(p * 10) / 10;
  return (v % 1 === 0 ? String(v) : v.toFixed(1)).replace('.', '٫');
}

function saveKhatma() {
  try {
    localStorage.setItem('mushaf_khatma_surahs', JSON.stringify(AppState.khatmaSurahs));
    localStorage.setItem('mushaf_khatma_count', AppState.khatmaCount.toString());
    localStorage.setItem('mushaf_khatma_progress', JSON.stringify(AppState.khatmaProgress || {}));
    updateHomeStats();
    renderKhatmaStats();
  } catch (e) {}
}

function saveLastRead(suraIndex, ayaIndex = 1) {
  const meta = SURAHS_METADATA.find(s => s.index === suraIndex);
  if (!meta) return;
  AppState.lastRead = {
    surahIndex: suraIndex,
    surahName: meta.name,
    ayaIndex: ayaIndex,
    date: Date.now()
  };
  localStorage.setItem('mushaf_last_read', JSON.stringify(AppState.lastRead));
  updateContinueCard();
}

function saveLastAudio(suraIndex) {
  const meta = SURAHS_METADATA.find(s => s.index === suraIndex);
  if (!meta) return;
  AppState.lastAudio = {
    surahIndex: suraIndex,
    surahName: meta.name,
    reciterId: AppState.currentReciter ? AppState.currentReciter.id : 'ahmed_naeena_hafs',
    reciterName: AppState.currentReciter ? AppState.currentReciter.name : 'الشيخ أحمد نعينع',
    date: Date.now()
  };
  localStorage.setItem('mushaf_last_audio', JSON.stringify(AppState.lastAudio));
  updateContinueCard();
}

// ==========================================
// 5. TOAST & NOTIFICATION SYSTEM
// ==========================================
let toastTimer = null;
function showToast(message, icon = 'ℹ️') {
  const toast = document.getElementById('toast-notice');
  const iconEl = document.getElementById('toast-icon');
  const msgEl = document.getElementById('toast-message');
  if (!toast || !iconEl || !msgEl) return;

  iconEl.textContent = icon;
  msgEl.textContent = message;
  toast.classList.add('show');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

// Request notification permission gracefully
function requestNotificationPermission() {
  if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission().catch(() => {});
  }
}

function sendNotification(title, body) {
  if ('Notification' in window && Notification.permission === 'granted') {
    try {
      new Notification(title, {
        body: body,
        icon: '/manifest.json'
      });
    } catch (e) {}
  }
}

// ==========================================
// 6. THEME (LIGHT / DARK)
// ==========================================
function readStoredTheme() {
  try {
    const v = localStorage.getItem('mushaf_theme');
    return v === 'dark' || v === 'light' ? v : null;
  } catch (e) { return null; }
}

function systemTheme() {
  try {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch (e) { return 'light'; }
}

function setTheme(theme, save = true) {
  AppState.theme = theme;
  const root = document.documentElement;
  root.setAttribute('data-theme', theme);
  root.style.colorScheme = theme;
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) themeMeta.setAttribute('content', theme === 'dark' ? '#1A1A1A' : '#FDFBF7');
  const themeStatus = document.getElementById('drawer-theme-status');
  if (themeStatus) {
    themeStatus.textContent = theme === 'dark' ? 'مفعّل' : 'معطل';
  }
  if (save) {
    try { localStorage.setItem('mushaf_theme', theme); } catch (e) {}
  }
}

try {
  const _mq = window.matchMedia('(prefers-color-scheme: dark)');
  const _onSys = (e) => { if (!readStoredTheme()) setTheme(e.matches ? 'dark' : 'light', false); };
  if (_mq.addEventListener) _mq.addEventListener('change', _onSys); else if (_mq.addListener) _mq.addListener(_onSys);
} catch (e) {}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  const nextTheme = current === 'dark' ? 'light' : 'dark';
  setTheme(nextTheme, true);
  showToast(nextTheme === 'dark' ? 'تم تفعيل الوضع المظلم' : 'تم تفعيل الوضع الفاتح', '🌓');
}

// ==========================================
// 7. QURAN XML PARSER & DATA LOADER
// ==========================================
async function loadQuranXml() {
  AppState.isDataLoading = true;
  try {
    // Attempt local fetch
    let response;
    try {
      response = await fetch('data/quran-simple.xml');
      if (!response.ok) {
        response = await fetch('/data/quran-simple.xml');
      }
    } catch (err) {
      response = await fetch('/data/quran-simple.xml');
    }

    if (!response.ok) {
      throw new Error(`Failed to load quran-simple.xml (${response.status})`);
    }

    const xmlText = await response.text();
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlText, 'text/xml');
    const suraNodes = xmlDoc.getElementsByTagName('sura');

    const surahsMap = {};

    for (let i = 0; i < suraNodes.length; i++) {
      const sNode = suraNodes[i];
      const sIndex = parseInt(sNode.getAttribute('index'), 10);
      const sName = sNode.getAttribute('name') || '';

      const ayaNodes = sNode.getElementsByTagName('aya');
      const ayahsList = [];

      for (let j = 0; j < ayaNodes.length; j++) {
        const aNode = ayaNodes[j];
        const aIndex = parseInt(aNode.getAttribute('index'), 10);
        let aText = aNode.getAttribute('text') || '';
        const bismillahAttr = aNode.getAttribute('bismillah');

        // Tanzil XML note: in Sura 2-114 (except Sura 9), bismillah is separated as attribute
        // or for Sura 1, aya 1 is bismillah itself.
        // Split text into words for precise Flow Layout
        const words = aText.trim().split(/\s+/).filter(w => w.length > 0);

        ayahsList.push({
          index: aIndex,
          text: aText,
          words: words,
          bismillah: bismillahAttr || null
        });
      }

      const meta = SURAHS_METADATA.find(s => s.index === sIndex) || {
        index: sIndex,
        name: sName,
        type: 'مكية',
        ayatCount: ayahsList.length,
        page: 1
      };

      surahsMap[sIndex] = {
        ...meta,
        name: sName || meta.name,
        ayahs: ayahsList
      };
    }

    AppState.quranData = surahsMap;
    AppState.isDataLoading = false;
    console.log(`Quran XML loaded: ${Object.keys(surahsMap).length} surahs parsed.`);

    // Render components that depend on Quran data
    renderSurahsList();
    populateSurahQuickDropdown();
    renderKhatmaChecklist();
    renderFavorites();
  } catch (error) {
    console.error('Error loading Quran XML:', error);
    AppState.isDataLoading = false;
    showToast('تعذر تحميل بيانات المصحف، تأكد من الاتصال', '⚠️');
  }
}

// ==========================================
// 8. RECITERS DATA LOADER
// ==========================================
async function loadRecitersData() {
  try {
    let response;
    try {
      response = await fetch('data/reciters.json');
      if (!response.ok) response = await fetch('/data/reciters.json');
    } catch (e) {
      response = await fetch('/data/reciters.json');
    }

    if (response && response.ok) {
      AppState.reciters = await response.json();
    } else {
      // Fallback data
      AppState.reciters = [
        {
          id: "ahmed_naeena_hafs",
          name: "الشيخ أحمد نعينع",
          riwayah: "حفص عن عاصم",
          status: "available",
          baseUrl: "https://archive.org/download/ahmed-naeena-hafs/",
          filePattern: "{sura}.mp3",
          description: "قراءة متقنة خاشعة برواية حفص عن عاصم"
        }
      ];
    }
  } catch (err) {
    console.warn('Using default reciters:', err);
    AppState.reciters = [
      {
        id: "ahmed_naeena_hafs",
        name: "الشيخ أحمد نعينع",
        riwayah: "حفص عن عاصم",
        status: "available",
        baseUrl: "https://archive.org/download/ahmed-naeena-hafs/",
        filePattern: "{sura}.mp3",
        description: "قراءة متقنة خاشعة برواية حفص عن عاصم"
      }
    ];
  }

  // Active reciter defaults to Sheikh Ahmed Naina'
  AppState.currentReciter = AppState.reciters.find(r => r.status === 'available') || AppState.reciters[0];
  updatePlayerReciterDisplay();
  renderRecitersModalList();
}

// ==========================================
// 9. SCREEN ROUTING & NAVIGATION
// ==========================================
const ALL_VIEWS = [
  'view-home',
  'view-surahs',
  'view-mushaf',
  'view-audio',
  'view-offline',
  'view-favorites',
  'view-khatma',
  'view-qiraat',
  'view-about',
  'view-privacy'
];

function navigateTo(viewId, pushHistory = true) {
  ALL_VIEWS.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('active');
  });

  const targetEl = document.getElementById(viewId);
  if (targetEl) {
    targetEl.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // Update Drawer active nav item
  document.querySelectorAll('.drawer-nav-item').forEach(item => {
    const navKey = item.getAttribute('data-nav');
    if (`view-${navKey}` === viewId) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  // Close drawer if open
  closeDrawer();

  // Special triggers per view
  if (viewId === 'view-mushaf') {
    document.body.classList.add('in-mushaf-reading');
    setMushafControlsVisibility(true, 3000);
  } else {
    document.body.classList.remove('in-mushaf-reading', 'controls-hidden');
    clearTimeout(mushafControlsTimer);
  }

  if (viewId === 'view-offline') {
    renderOfflineSurahsList();
  } else if (viewId === 'view-favorites') {
    renderFavorites();
  } else if (viewId === 'view-khatma') {
    renderKhatmaStats();
    renderKhatmaChecklist();
  } else if (viewId === 'view-audio') {
    renderPlayerQuickList();
  }

  if (pushHistory) {
    window.history.pushState({ view: viewId }, '', `#${viewId.replace('view-', '')}`);
  }
}

// Handle browser back button
window.addEventListener('popstate', (event) => {
  if (event.state && event.state.view) {
    navigateTo(event.state.view, false);
  } else {
    navigateTo('view-home', false);
  }
});

// ==========================================
// 10. MUSHAF READING SCREEN (FLOW & HORIZONTAL MODES)
// ==========================================
let nextSurahObserver = null;
let touchStartX = 0;
let touchStartY = 0;
let touchStartTime = 0;
let mushafControlsTimer = null;

function setMushafControlsVisibility(show, autoHideMs = 3500) {
  const viewMushaf = document.getElementById('view-mushaf');
  if (!viewMushaf) return;

  clearTimeout(mushafControlsTimer);

  if (show) {
    viewMushaf.classList.remove('controls-hidden');
    document.body.classList.remove('controls-hidden');
    if (autoHideMs > 0) {
      mushafControlsTimer = setTimeout(() => {
        setMushafControlsVisibility(false, 0);
      }, autoHideMs);
    }
  } else {
    viewMushaf.classList.add('controls-hidden');
    document.body.classList.add('controls-hidden');
  }
}

function toggleMushafControls() {
  const viewMushaf = document.getElementById('view-mushaf');
  if (!viewMushaf) return;
  const isCurrentlyHidden = viewMushaf.classList.contains('controls-hidden');
  setMushafControlsVisibility(isCurrentlyHidden, 4000);
}

function openMushafReader(surahIndex, targetAyaIndex) {
  if (targetAyaIndex === undefined) {
    targetAyaIndex = (AppState.lastRead && AppState.lastRead.surahIndex === surahIndex)
      ? (AppState.lastRead.ayaIndex || 1) : 1;
  }
  AppState.currentSurahIndex = surahIndex;
  AppState.currentAyaIndex = targetAyaIndex;

  navigateTo('view-mushaf');
  renderMushafContent(surahIndex, targetAyaIndex);
  saveLastRead(surahIndex, targetAyaIndex);
}

function renderMushafContent(surahIndex, targetAyaIndex = 1) {
  const container = document.getElementById('mushaf-flow-container');
  const paperContainer = document.querySelector('.mushaf-paper-container');
  const titleEl = document.getElementById('mushaf-current-name');
  const detailsEl = document.getElementById('mushaf-current-details');
  const bismillahBox = document.getElementById('mushaf-bismillah-box');
  const favBtn = document.getElementById('btn-mushaf-fav-toggle');
  const dropdown = document.getElementById('mushaf-surah-dropdown');
  const nextSurahCard = document.getElementById('mushaf-next-surah-card');
  const nextSurahTitle = document.getElementById('next-surah-card-title');

  if (!container) return;

  const meta = SURAHS_METADATA.find(s => s.index === surahIndex);
  if (!meta) return;

  if (titleEl) titleEl.textContent = `سورة ${meta.name}`;
  if (detailsEl) detailsEl.textContent = `${meta.type} • ${toArabicDigits(meta.ayatCount)} آيات • صفحة ${toArabicDigits(meta.page)}`;
  if (dropdown) dropdown.value = surahIndex;

  // Toggle favorite icon state
  const isFav = AppState.favorites.surahs.includes(surahIndex);
  if (favBtn) {
    favBtn.classList.toggle('active', isFav);
    favBtn.innerHTML = isFav
      ? `<svg width="20" height="20" viewBox="0 0 24 24" fill="var(--accent-gold)" stroke="var(--accent-gold)" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>`
      : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>`;
  }

  // Handle Bismillah banner visibility
  if (bismillahBox) {
    if (surahIndex === 9) {
      bismillahBox.style.display = 'none';
    } else {
      bismillahBox.style.display = 'block';
    }
  }

  // If Quran XML is still loading, show placeholder
  if (!AppState.quranData || !AppState.quranData[surahIndex]) {
    container.innerHTML = `
      <div style="padding: 40px; text-align: center; color: var(--text-muted); width: 100%;">
        <div style="font-size: 2rem; margin-bottom: 10px;">⌛</div>
        <div>جارٍ تحميل نص السورة الكريمة...</div>
      </div>
    `;
    return;
  }

  const surah = AppState.quranData[surahIndex];
  container.innerHTML = '';

  // Setup Next Surah info
  const nextMeta = surahIndex < 114 ? SURAHS_METADATA.find(s => s.index === surahIndex + 1) : null;
  if (nextSurahCard) {
    nextSurahCard.style.display = 'none';
  }

  if (paperContainer) {
    paperContainer.classList.add('horizontal-mode');
  }

  // Pure authentic Mushaf page flipping (Default & Only Reading Mode)
  renderHorizontalMushaf(surah, targetAyaIndex, nextMeta);
}

// Render horizontal page flipping (تقسيم دقيق كالصفحات: ٥ أو ٧ أو ١٠ آيات)
function renderHorizontalMushaf(surah, targetAyaIndex, nextMeta) {
  const container = document.getElementById('mushaf-flow-container');
  const bismillahBox = document.getElementById('mushaf-bismillah-box');
  if (bismillahBox) bismillahBox.style.display = 'none';

  // Strict ayah-based pagination so text never overflows into a long page
  const ayahsPerPage = AppState.horizontalAyahsPerPage || 7;
  const pages = [];
  let currentPageAyahs = [];

  surah.ayahs.forEach((aya) => {
    currentPageAyahs.push(aya);
    if (currentPageAyahs.length >= ayahsPerPage) {
      pages.push(currentPageAyahs);
      currentPageAyahs = [];
    }
  });
  if (currentPageAyahs.length > 0) {
    pages.push(currentPageAyahs);
  }

  AppState.horizontalPages = pages;
  AppState.horizontalTotalPages = pages.length;

  // Find page for targetAyaIndex
  let startPageIndex = 0;
  if (targetAyaIndex >= 9999) {
    startPageIndex = Math.max(0, pages.length - 1);
  } else if (targetAyaIndex > 1) {
    const foundIdx = pages.findIndex(p => p.some(a => a.index === targetAyaIndex));
    if (foundIdx !== -1) startPageIndex = foundIdx;
  }
  AppState.horizontalCurrentPage = startPageIndex;

  renderHorizontalCurrentPage(surah, nextMeta);
}

function renderHorizontalCurrentPage(surah, nextMeta) {
  const container = document.getElementById('mushaf-flow-container');
  if (!container) return;

  const pageIndex = AppState.horizontalCurrentPage;
  const totalPages = AppState.horizontalTotalPages;
  const ayahs = AppState.horizontalPages[pageIndex] || [];

  container.innerHTML = '';

  const pageWrapper = document.createElement('div');
  pageWrapper.className = 'horizontal-mushaf-page';

  const firstAyaNum = ayahs[0]?.index || 1;
  const lastAyaNum = ayahs[ayahs.length - 1]?.index || ayahs.length;

  const surahMeta = SURAHS_METADATA.find(s => s.index === surah.index) || { ayatCount: ayahs.length, type: surah.type };

  // Page Header
  if (pageIndex === 0) {
    // Ornate Decorative Frame around Surah Title (تحاكي إطار المصحف الورقي الشريف)
    const ornateFrame = document.createElement('div');
    ornateFrame.className = 'mushaf-surah-ornate-frame';
    ornateFrame.innerHTML = `
      <div class="surah-ornate-frame-inner">
        <span class="surah-ornate-meta">آيَاتُهَا ${toArabicDigits(surahMeta.ayatCount)}</span>
        <span class="surah-ornate-title">سُورَةُ ${surah.name}</span>
        <span class="surah-ornate-meta">${surah.type}</span>
      </div>
    `;
    pageWrapper.appendChild(ornateFrame);

    // Standalone Bismillah Header (لجميع السور عدا سورة التوبة)
    if (surah.index !== 9) {
      const bismillahDiv = document.createElement('div');
      bismillahDiv.className = 'bismillah-frame';
      bismillahDiv.style.margin = '4px 0 14px 0';
      bismillahDiv.style.padding = '8px 12px';
      bismillahDiv.innerHTML = `
        <div class="bismillah-text">بِسْمِ اللَّهِ الرَّحْمَـٰنِ الرَّحِيمِ</div>
      `;
      pageWrapper.appendChild(bismillahDiv);
    }
  } else {
    // Subtle running header for subsequent pages
    const header = document.createElement('div');
    header.className = 'horizontal-page-header';
    header.innerHTML = `
      <span style="font-weight: 700; color: var(--accent-gold);">سورة ${surah.name}</span>
      <span class="page-indicator-pill">صفحة ${toArabicDigits(pageIndex + 1)} من ${toArabicDigits(totalPages)} (${toArabicDigits(firstAyaNum)} - ${toArabicDigits(lastAyaNum)})</span>
      <span>${surah.type}</span>
    `;
    pageWrapper.appendChild(header);
  }

  // Quick Side Navigation Arrows
  if (pageIndex > 0 || surah.index > 1) {
    const sidePrevBtn = document.createElement('button');
    sidePrevBtn.className = 'page-side-nav-btn page-side-nav-right';
    sidePrevBtn.title = 'الصفحة السابقة';
    sidePrevBtn.innerHTML = '›';
    sidePrevBtn.addEventListener('click', () => {
      goToHorizontalPage(pageIndex - 1, surah, nextMeta);
    });
    pageWrapper.appendChild(sidePrevBtn);
  }

  if (pageIndex < totalPages - 1 || nextMeta) {
    const sideNextBtn = document.createElement('button');
    sideNextBtn.className = 'page-side-nav-btn page-side-nav-left';
    sideNextBtn.title = 'الصفحة التالية';
    sideNextBtn.innerHTML = '‹';
    sideNextBtn.addEventListener('click', () => {
      goToHorizontalPage(pageIndex + 1, surah, nextMeta);
    });
    pageWrapper.appendChild(sideNextBtn);
  }

  // Words container (tight paper mushaf spacing)
  const flowDiv = document.createElement('div');
  flowDiv.className = 'mushaf-flow-wrapper';
  flowDiv.style.flex = '1';

  // In Surah 1 (Al-Fatiha): Aya 1 is Bismillah, already shown standalone on top.
  // We skip Aya 1 from the inline flow to avoid duplicate Bismillah, starting text at Ayah 2!
  const ayahsToRender = surah.index === 1 
    ? ayahs.filter(a => a.index !== 1)
    : ayahs;

  ayahsToRender.forEach(aya => {
    aya.words.forEach((wordText, wordIdx) => {
      const wordSpan = document.createElement('span');
      wordSpan.className = 'word';
      wordSpan.textContent = wordText;
      wordSpan.dataset.surah = surah.index;
      wordSpan.dataset.aya = aya.index;
      wordSpan.dataset.word = wordIdx;

      wordSpan.addEventListener('click', () => {
        highlightAyah(surah.index, aya.index);
        saveLastRead(surah.index, aya.index);
        showToast(`سورة ${surah.name} - الآية ${toArabicDigits(aya.index)}`, '📖');
      });

      flowDiv.appendChild(wordSpan);
    });

    const ayaBadge = document.createElement('span');
    ayaBadge.className = 'ayah-badge';
    ayaBadge.id = `ayah-badge-${surah.index}-${aya.index}`;
    ayaBadge.dataset.surah = surah.index;
    ayaBadge.dataset.aya = aya.index;
    ayaBadge.title = `الآية ${toArabicDigits(aya.index)}`;
    ayaBadge.innerHTML = `<span class="ayah-badge-num">${toArabicDigits(aya.index)}</span>`;

    ayaBadge.addEventListener('click', (e) => {
      e.stopPropagation();
      openAyahOptionsModal(surah.index, aya.index, aya.text);
    });

    flowDiv.appendChild(ayaBadge);
  });

  pageWrapper.appendChild(flowDiv);

  // Dynamic Corner Book Folio (يتغير مكانه بدقة بين اليمين واليسار حسب فردي/زوجي)
  const isEvenPage = (pageIndex + 1) % 2 === 0;
  const cornerFolio = document.createElement('div');
  cornerFolio.className = `mushaf-corner-folio ${isEvenPage ? 'folio-left' : 'folio-right'}`;
  cornerFolio.innerHTML = `
    <span class="folio-book-icon">📖</span>
    <span class="folio-text">صفحة ${toArabicDigits(pageIndex + 1)} من ${toArabicDigits(totalPages)} • سورة ${surah.name}</span>
  `;
  pageWrapper.appendChild(cornerFolio);

  // Page Footer Navigation
  const isFirstPage = pageIndex === 0;
  const isLastPage = pageIndex === totalPages - 1;

  // Reached the last page of the surah: count it in the current khatma automatically
  if (isLastPage && !AppState.khatmaSurahs[surah.index]) {
    AppState.khatmaSurahs[surah.index] = true;
    saveKhatma();
  }
  // Every page you reach counts toward the khatma and is remembered as your place
  {
    const reached = lastAyaNum;
    if (!AppState.khatmaProgress) AppState.khatmaProgress = {};
    if ((AppState.khatmaProgress[surah.index] || 0) < reached) {
      AppState.khatmaProgress[surah.index] = reached;
      saveKhatma();
    }
    saveLastRead(surah.index, firstAyaNum);
  }

  const footer = document.createElement('div');
  footer.className = 'horizontal-page-footer';

  const prevBtnText = isFirstPage 
    ? (surah.index > 1 ? `السورة السابقة (${SURAHS_METADATA.find(s=>s.index===surah.index-1)?.name})` : 'البداية')
    : '❮ الصفحة السابقة';

  const nextBtnText = isLastPage 
    ? (nextMeta ? `الانتقال لسورة ${nextMeta.name} ❯` : 'الختام')
    : 'الصفحة التالية ❯';

  footer.innerHTML = `
    <button class="btn-page-flip" id="btn-page-prev-action">
      ${prevBtnText}
    </button>
    <span class="page-indicator-pill">
      ${toArabicDigits(pageIndex + 1)} / ${toArabicDigits(totalPages)}
    </span>
    <button class="btn-page-flip" id="btn-page-next-action">
      ${nextBtnText}
    </button>
  `;

  pageWrapper.appendChild(footer);
  container.appendChild(pageWrapper);

  // Footer Navigation click handlers
  const prevBtn = footer.querySelector('#btn-page-prev-action');
  const nextBtn = footer.querySelector('#btn-page-next-action');

  prevBtn.addEventListener('click', () => {
    goToHorizontalPage(pageIndex - 1, surah, nextMeta);
  });

  nextBtn.addEventListener('click', () => {
    goToHorizontalPage(pageIndex + 1, surah, nextMeta);
  });

  // Touch Swipe Gesture for horizontal paper flipping & tap for controls
  container.ontouchstart = (e) => {
    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY;
    touchStartTime = Date.now();
  };

  container.ontouchend = (e) => {
    const deltaX = e.changedTouches[0].screenX - touchStartX;
    const deltaY = e.changedTouches[0].screenY - touchStartY;
    const touchDist = Math.hypot(deltaX, deltaY);
    const touchDuration = Date.now() - touchStartTime;

    if (Math.abs(deltaX) > 40 && Math.abs(deltaY) < 70) {
      if (deltaX > 0) {
        // سحب من الشمال إلى اليمين -> الصفحة التالية
        goToHorizontalPage(pageIndex + 1, surah, nextMeta);
      } else {
        // سحب من اليمين إلى الشمال -> الصفحة السابقة
        goToHorizontalPage(pageIndex - 1, surah, nextMeta);
      }
    } else if (touchDist < 15 && touchDuration < 400) {
      // لمسة نظيفة للشاشة -> إظهار أو إخفاء عناصر التحكم
      const isInteractive = e.target.closest('button, select, input, a, .word, .ayah-badge, .btn-page-flip, .page-side-nav-btn');
      if (!isInteractive) {
        toggleMushafControls();
      }
    }
  };

  container.onclick = (e) => {
    const isInteractive = e.target.closest('button, select, input, a, .word, .ayah-badge, .btn-page-flip, .page-side-nav-btn');
    if (!isInteractive) {
      toggleMushafControls();
    }
  };
}

function goToHorizontalPage(targetIndex, surah, nextMeta) {
  const totalPages = AppState.horizontalTotalPages;
  if (targetIndex >= 0 && targetIndex < totalPages) {
    AppState.horizontalCurrentPage = targetIndex;
    renderHorizontalCurrentPage(surah, nextMeta);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else if (targetIndex < 0 && surah.index > 1) {
    openMushafReader(surah.index - 1, 9999);
  } else if (targetIndex >= totalPages && nextMeta) {
    openMushafReader(surah.index + 1, 1);
  }
}

function highlightAyah(surahIndex, ayaIndex) {
  document.querySelectorAll('.ayah-badge').forEach(b => b.classList.remove('active-ayah'));
  const badge = document.getElementById(`ayah-badge-${surahIndex}-${ayaIndex}`);
  if (badge) {
    badge.classList.add('active-ayah');
  }
}

function openAyahOptionsModal(surahIndex, ayaIndex, ayaText) {
  const meta = SURAHS_METADATA.find(s => s.index === surahIndex);
  const surahName = meta ? meta.name : '';
  const isBookmarked = AppState.favorites.ayahs.some(a => a.surahIndex === surahIndex && a.ayaIndex === ayaIndex);

  // Prompt action options
  const action = confirm(
    `سورة ${surahName} - الآية (${toArabicDigits(ayaIndex)})\n\n"${ayaText}"\n\n- هل تريد ${isBookmarked ? 'إزالة الآية من' : 'إضافة الآية إلى'} المفضلة؟`
  );

  if (action) {
    if (isBookmarked) {
      AppState.favorites.ayahs = AppState.favorites.ayahs.filter(a => !(a.surahIndex === surahIndex && a.ayaIndex === ayaIndex));
      showToast('تمت إزالة الآية من المفضلة', '🗑️');
    } else {
      AppState.favorites.ayahs.push({
        surahIndex,
        surahName,
        ayaIndex,
        text: ayaText,
        date: Date.now()
      });
      showToast('تم حفظ الآية في المفضلة ⭐', '⭐');
    }
    saveFavorites();
    renderFavorites();
  }
}

// Adjust font size in reader
function changeFontSize(delta) {
  AppState.fontSize = Math.min(48, Math.max(18, AppState.fontSize + delta));
  const lineStep = Math.round(AppState.fontSize * 2.3);
  document.documentElement.style.setProperty('--quran-font-size', `${AppState.fontSize}px`);
  document.documentElement.style.setProperty('--quran-line-step', `${lineStep}px`);
  localStorage.setItem('mushaf_font_size', AppState.fontSize.toString());
  showToast(`حجم الخط: ${AppState.fontSize}px`, '🔤');
}

// Quran font choice (fonts are bundled in /fonts, they work offline)
const QURAN_FONTS = {
  'amiri-quran': "'Amiri Quran', 'Scheherazade New', 'Amiri', serif",
  'scheherazade': "'Scheherazade New', 'Amiri Quran', 'Amiri', serif",
  'noto-naskh': "'Noto Naskh Arabic', 'Amiri Quran', 'Amiri', serif",
  'amiri': "'Amiri', 'Amiri Quran', 'Scheherazade New', serif"
};

function applyQuranFont(key, save = true) {
  if (!QURAN_FONTS[key]) key = 'amiri-quran';
  AppState.quranFont = key;
  document.documentElement.style.setProperty('--font-quran', QURAN_FONTS[key]);
  if (save) {
    localStorage.setItem('mushaf_quran_font', key);
    showToast('تم تغيير الخط', '🔤');
  }
  document.querySelectorAll('[data-quran-font]').forEach(b => {
    b.classList.toggle('active', b.getAttribute('data-quran-font') === key);
  });
}

// Word gap switcher - closer to paper mushaf
function applyGapMode(mode) {
  let gapVal = '0px 2px';
  if (mode === 0) gapVal = '0px 2px'; // Very close (authentic paper mushaf style)
  if (mode === 1) gapVal = '1px 3px'; // Balanced
  if (mode === 2) gapVal = '2px 5px'; // Relaxed
  document.documentElement.style.setProperty('--quran-word-gap', gapVal);
  localStorage.setItem('mushaf_gap_mode', mode.toString());
}

function toggleWordGap() {
  AppState.wordGapMode = (AppState.wordGapMode + 1) % 3;
  applyGapMode(AppState.wordGapMode);
  const names = ['متقارب (مصحف ورقي)', 'متوازن', 'متباعد'];
  showToast(`تباعد الكلمات: ${names[AppState.wordGapMode]}`, '↔️');
}

// Scroll / Flipping mode toggle
// Scroll / Flipping mode toggle & Settings
function toggleScrollMode() {
  setReadingMode(AppState.readingMode === 'vertical' ? 'horizontal' : 'vertical');
}

function setReadingMode(mode) {
  if (mode !== 'vertical' && mode !== 'horizontal') return;
  AppState.readingMode = mode;
  localStorage.setItem('mushaf_reading_mode', mode);
  updateScrollModeUI();
  updateReadingSettingsUI();
  renderMushafContent(AppState.currentSurahIndex, 1);
  showToast(
    mode === 'horizontal' ? 'تم تفعيل نمط التقليب الأفقي ⇄' : 'تم تفعيل نمط التمرير العمودي ⇅',
    '📖'
  );
}

function setHorizontalAyahsPerPage(count) {
  const num = parseInt(count, 10);
  if (![5, 7, 10].includes(num)) return;
  AppState.horizontalAyahsPerPage = num;
  localStorage.setItem('mushaf_ayahs_per_page', num.toString());
  updateReadingSettingsUI();
  if (AppState.readingMode === 'horizontal') {
    renderMushafContent(AppState.currentSurahIndex, 1);
  }
  showToast(`تم تعيين تقسيم الصفحات إلى ${toArabicDigits(num)} آيات لكل صفحة 📑`, '👌');
}

function updateScrollModeUI() {
  const icon = document.getElementById('scroll-mode-icon');
  const label = document.getElementById('scroll-mode-label');
  const isHoriz = AppState.readingMode === 'horizontal';
  if (icon) icon.textContent = isHoriz ? '⇄' : '⇅';
  if (label) label.textContent = isHoriz ? 'أفقي' : 'عمودي';
}

function updateReadingSettingsUI() {
  const isHoriz = AppState.readingMode === 'horizontal';
  const btnVert = document.getElementById('btn-setting-mode-vertical');
  const btnHoriz = document.getElementById('btn-setting-mode-horizontal');
  if (btnVert) btnVert.classList.toggle('active', !isHoriz);
  if (btnHoriz) btnHoriz.classList.toggle('active', isHoriz);

  const count = AppState.horizontalAyahsPerPage || 7;
  document.querySelectorAll('#setting-group-ayahs-per-page [data-count]').forEach(b => {
    b.classList.toggle('active', parseInt(b.getAttribute('data-count'), 10) === count);
  });

  const fontLabel = document.getElementById('setting-font-size-label');
  if (fontLabel) fontLabel.textContent = `${toArabicDigits(AppState.fontSize)} بكسل`;

  document.querySelectorAll('[data-gap]').forEach(b => {
    b.classList.toggle('active', parseInt(b.getAttribute('data-gap'), 10) === AppState.wordGapMode);
  });
}

// ==========================================
// 11. AUDIO PLAYER ENGINE & ARCHIVE.ORG URL
// ==========================================
function getAudioUrl(surahIndex, reciter = null) {
  const targetReciter = reciter || AppState.currentReciter || AppState.reciters[0];
  if (!targetReciter || !targetReciter.baseUrl) return '';

  // Some reciters use custom file names on archive.org: reciters.json lists the exact
  // file for each surah (index 0 = surah 1). A null entry means that surah is not available.
  if (Array.isArray(targetReciter.files)) {
    const fileName = targetReciter.files[surahIndex - 1];
    if (!fileName) return '';
    return `${targetReciter.baseUrl}${encodeURIComponent(fileName)}`;
  }

  const offset = targetReciter.offset || 0;
  const paddedSura = String(surahIndex + offset).padStart(3, '0');
  return `${targetReciter.baseUrl}${paddedSura}.mp3`;
}

// Check if audio file is cached offline in CacheStorage
async function isAudioCached(surahIndex, reciter = null) {
  const url = getAudioUrl(surahIndex, reciter);
  if (!url || !('caches' in window)) return false;

  try {
    const cache = await caches.open('mushaf-audio-v1');
    const matched = await cache.match(url);
    return !!matched;
  } catch (e) {
    return false;
  }
}

// Play surah audio
async function playSurahAudio(surahIndex, autoplay = true) {
  AppState.playingSurahIndex = surahIndex;
  const meta = SURAHS_METADATA.find(s => s.index === surahIndex);
  if (!meta) return;

  const audioEl = document.getElementById('global-audio-element');
  if (!audioEl) return;

  const audioUrl = getAudioUrl(surahIndex);
  if (!audioUrl) {
    showToast('السورة دي مش متوفرة عند القارئ ده، جرّب قارئ تاني', '⚠️');
    return;
  }

  // Update UI labels
  updatePlayerUI(surahIndex);
  saveLastAudio(surahIndex);

  // If already loaded this surah, just toggle play
  if (audioEl.src === audioUrl && !audioEl.ended) {
    if (autoplay) {
      audioEl.play().catch(handlePlayError);
    }
    return;
  }

  // Check offline cache first
  try {
    if ('caches' in window) {
      const cache = await caches.open('mushaf-audio-v1');
      const cachedResponse = await cache.match(audioUrl);
      if (cachedResponse) {
        const blob = await cachedResponse.blob();
        audioEl.src = URL.createObjectURL(blob);
        showToast('تشغيل من الذاكرة المحلية (أوفلاين) 📱', '📥');
      } else {
        audioEl.src = audioUrl;
      }
    } else {
      audioEl.src = audioUrl;
    }
  } catch (e) {
    audioEl.src = audioUrl;
  }

  if (autoplay) {
    audioEl.play().catch(handlePlayError);
  }

  // Ensure loop matches repeat playback mode
  audioEl.loop = (AppState.playbackMode === 'repeat');

  // Update MediaSession
  setupMediaSession(meta);
  requestNotificationPermission();
}

function handlePlayError(err) {
  console.warn('Audio play prevented or failed:', err);
  updatePlayPauseButtons(false);
  if (err && err.name === 'NotAllowedError') {
    showToast('اضغط على زر التشغيل لبدء الصوت', '▶️');
  } else if (!err || err.name !== 'AbortError') {
    showToast('تعذر تشغيل الصوت. تأكد من الإنترنت أو جرّب قارئ تاني', '⚠️');
  }
}

function togglePlayPause() {
  const audioEl = document.getElementById('global-audio-element');
  if (!audioEl) return;

  if (audioEl.paused) {
    if (!audioEl.src || audioEl.src === window.location.href) {
      playSurahAudio(AppState.playingSurahIndex, true);
    } else {
      audioEl.play().catch(handlePlayError);
    }
  } else {
    audioEl.pause();
  }
}

function updatePlayPauseButtons(isPlaying) {
  AppState.isPlaying = isPlaying;
  const playIcon = document.getElementById('play-pause-icon');
  const miniBtn = document.getElementById('mini-btn-play-pause');

  const pauseSvg = `<rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect>`;
  const playSvg = `<polygon points="5 3 19 12 5 21 5 3"></polygon>`;

  if (playIcon) playIcon.innerHTML = isPlaying ? pauseSvg : playSvg;
  if (miniBtn) miniBtn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">${isPlaying ? pauseSvg : playSvg}</svg>`;

  // Show mini player if playing
  const miniPlayer = document.getElementById('floating-mini-player');
  if (miniPlayer) {
    if (isPlaying) {
      miniPlayer.classList.add('visible');
    }
  }
}

function updatePlayerUI(surahIndex) {
  const meta = SURAHS_METADATA.find(s => s.index === surahIndex);
  if (!meta) return;

  const playerTitle = document.getElementById('player-surah-title');
  const miniSurah = document.getElementById('mini-surah-title');
  if (playerTitle) playerTitle.textContent = `سورة ${meta.name}`;
  if (miniSurah) miniSurah.textContent = `سورة ${meta.name}`;

  // Check if downloaded and update download button state
  isAudioCached(surahIndex).then(cached => {
    const downloadLabel = document.getElementById('download-tool-label');
    const downloadSub = document.getElementById('download-tool-sub');
    const downloadIcon = document.getElementById('download-tool-icon');
    if (cached) {
      if (downloadLabel) downloadLabel.textContent = 'محملة بالكامل';
      if (downloadSub) downloadSub.textContent = 'جاهزة للعمل أوفلاين ✓';
      if (downloadIcon) downloadIcon.textContent = '✅';
    } else {
      if (downloadLabel) downloadLabel.textContent = 'تحميل أوفلاين';
      if (downloadSub) downloadSub.textContent = 'حفظ في الذاكرة المحلية';
      if (downloadIcon) downloadIcon.textContent = '📥';
    }
  });
}

function updatePlayerReciterDisplay() {
  const reciter = AppState.currentReciter;
  if (!reciter) return;

  const nameEl = document.getElementById('player-reciter-name');
  const riwayahEl = document.getElementById('player-riwayah-name');
  const miniReciter = document.getElementById('mini-reciter-title');

  if (nameEl) nameEl.textContent = reciter.name;
  if (riwayahEl) riwayahEl.textContent = reciter.riwayah;
  if (miniReciter) miniReciter.textContent = `${reciter.name} (${reciter.riwayah})`;
}

// MediaSession integration for lock screen and notification control
function setupMediaSession(meta) {
  if ('mediaSession' in navigator) {
    const reciterName = AppState.currentReciter ? AppState.currentReciter.name : 'الشيخ أحمد نعينع';
    navigator.mediaSession.metadata = new MediaMetadata({
      title: `سورة ${meta.name}`,
      artist: reciterName,
      album: 'المصحف المجمع',
      artwork: [
        { src: '/manifest.json', sizes: '192x192', type: 'image/svg+xml' }
      ]
    });

    navigator.mediaSession.setActionHandler('play', () => {
      const audioEl = document.getElementById('global-audio-element');
      if (audioEl) audioEl.play();
    });

    navigator.mediaSession.setActionHandler('pause', () => {
      const audioEl = document.getElementById('global-audio-element');
      if (audioEl) audioEl.pause();
    });

    navigator.mediaSession.setActionHandler('previoustrack', () => {
      const prev = AppState.playingSurahIndex > 1 ? AppState.playingSurahIndex - 1 : 114;
      playSurahAudio(prev);
    });

    navigator.mediaSession.setActionHandler('nexttrack', () => {
      const next = AppState.playingSurahIndex < 114 ? AppState.playingSurahIndex + 1 : 1;
      playSurahAudio(next);
    });

    navigator.mediaSession.setActionHandler('seekbackward', () => {
      const audioEl = document.getElementById('global-audio-element');
      if (audioEl) audioEl.currentTime = Math.max(0, audioEl.currentTime - 10);
    });

    navigator.mediaSession.setActionHandler('seekforward', () => {
      const audioEl = document.getElementById('global-audio-element');
      if (audioEl) audioEl.currentTime = Math.min(audioEl.duration || 0, audioEl.currentTime + 10);
    });
  }
}

// Format seconds into MM:SS
function formatTime(seconds) {
  if (isNaN(seconds) || seconds < 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

// ==========================================
// 11.B PLAYBACK MODES (أوضاع التشغيل: تلقائي، تكرار، عشوائي)
// ==========================================
function setPlaybackMode(mode) {
  if (!['autoplay', 'repeat', 'shuffle'].includes(mode)) return;
  AppState.playbackMode = mode;
  localStorage.setItem('mushaf_playback_mode', mode);
  updatePlaybackModeUI();

  const audioEl = document.getElementById('global-audio-element');
  if (audioEl) {
    audioEl.loop = (mode === 'repeat');
  }

  const modeNames = {
    autoplay: 'تشغيل تلقائي للسورة التالية 🔁',
    repeat: 'تكرار السورة الحالية 🔂',
    shuffle: 'تشغيل عشوائي 🔀'
  };
  showToast(modeNames[mode] || 'تم تغيير وضع التشغيل', '🎵');
}

function updatePlaybackModeUI() {
  const currentMode = AppState.playbackMode || 'autoplay';
  document.querySelectorAll('.mode-toggle-btn[data-mode], .compact-mode-btn[data-mode]').forEach(btn => {
    const mode = btn.getAttribute('data-mode');
    if (mode === currentMode) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

function handleAudioEnded() {
  // Finished listening to a full surah: count it in the current khatma (saved + counter updated)
  const finishedSurah = AppState.playingSurahIndex;
  if (finishedSurah && !AppState.khatmaSurahs[finishedSurah]) {
    AppState.khatmaSurahs[finishedSurah] = true;
    saveKhatma();
    renderKhatmaChecklist();
    renderSurahsList();
  }
  const currentMode = AppState.playbackMode || 'autoplay';
  const currentSurahMeta = SURAHS_METADATA[AppState.playingSurahIndex - 1] || { name: `سورة ${AppState.playingSurahIndex}` };

  if (currentMode === 'repeat') {
    // Replay the exact same surah
    const audioEl = document.getElementById('global-audio-element');
    if (audioEl) {
      audioEl.currentTime = 0;
      audioEl.play().catch(e => {
        console.warn('Repeat play failed, reloading surah audio:', e);
        playSurahAudio(AppState.playingSurahIndex, true);
      });
    } else {
      playSurahAudio(AppState.playingSurahIndex, true);
    }
    showToast(`إعادة تلاوة سورة ${currentSurahMeta.name} 🔂`, '🔁');
  } else if (currentMode === 'shuffle') {
    // Pick random surah (1 to 114) different from current if possible
    let randomSurah = Math.floor(Math.random() * 114) + 1;
    if (randomSurah === AppState.playingSurahIndex) {
      randomSurah = (randomSurah % 114) + 1;
    }
    playSurahAudio(randomSurah, true);
    const nextMeta = SURAHS_METADATA[randomSurah - 1] || { name: `سورة ${randomSurah}` };
    showToast(`تشغيل عشوائي: سورة ${nextMeta.name} 🔀`, '🎵');
  } else {
    // Autoplay next surah in sequence
    if (AppState.playingSurahIndex < 114) {
      const nextSurah = AppState.playingSurahIndex + 1;
      playSurahAudio(nextSurah, true);
      const nextMeta = SURAHS_METADATA[nextSurah - 1] || { name: `سورة ${nextSurah}` };
      showToast(`الانتقال التلقائي: سورة ${nextMeta.name} ▶️`, '📖');
    } else {
      // Completed the Quran!
      updatePlayPauseButtons(false);
      showToast('ختمة مباركة بحمد الله وتوفيقه! تم الانتهاء من سورة الناس 🎉', '✨');
    }
  }
}

// ==========================================
// 12. SLEEP TIMER (وضع النوم)
// ==========================================
function startSleepTimer(minutes) {
  clearInterval(AppState.sleepTimerIntervalId);
  AppState.sleepTimerRemainingSeconds = minutes * 60;

  const badge = document.getElementById('sleep-timer-badge');
  const countdownEl = document.getElementById('sleep-timer-countdown');
  const sleepSub = document.getElementById('sleep-tool-sub');

  if (badge) badge.style.display = 'inline-flex';
  if (sleepSub) sleepSub.textContent = `مفعّل: ${minutes} دقائق`;

  updateSleepTimerDisplay();

  AppState.sleepTimerIntervalId = setInterval(() => {
    AppState.sleepTimerRemainingSeconds--;
    if (AppState.sleepTimerRemainingSeconds <= 0) {
      clearInterval(AppState.sleepTimerIntervalId);
      cancelSleepTimer();

      // Stop audio smoothly
      const audioEl = document.getElementById('global-audio-element');
      if (audioEl) {
        audioEl.pause();
      }
      showToast('انتهى مؤقت النوم، تم إيقاف الصوت تلقائياً 🌙', '💤');
      sendNotification('المصحف المجمع', 'انتهى مؤقت النوم وتم إيقاف التلاوة. نوماً هنيئاً.');
    } else {
      updateSleepTimerDisplay();
    }
  }, 1000);

  closeModal('modal-sleep');
  showToast(`تم ضبط مؤقت النوم على ${minutes} دقائق`, '⏱️');
}

function cancelSleepTimer() {
  clearInterval(AppState.sleepTimerIntervalId);
  AppState.sleepTimerRemainingSeconds = 0;

  const badge = document.getElementById('sleep-timer-badge');
  const sleepSub = document.getElementById('sleep-tool-sub');
  if (badge) badge.style.display = 'none';
  if (sleepSub) sleepSub.textContent = 'إيقاف تلقائي للصوت';

  closeModal('modal-sleep');
}

function updateSleepTimerDisplay() {
  const countdownEl = document.getElementById('sleep-timer-countdown');
  if (countdownEl) {
    countdownEl.textContent = formatTime(AppState.sleepTimerRemainingSeconds);
  }
}

// ==========================================
// 13. OFFLINE DOWNLOAD ENGINE (CacheStorage)
// ==========================================
let downloadAbortController = null;

async function downloadSurahOffline(surahIndex) {
  const meta = SURAHS_METADATA.find(s => s.index === surahIndex);
  if (!meta) return;

  const url = getAudioUrl(surahIndex);
  if (!url) {
    showToast('رابط التحميل غير متاح', '⚠️');
    return;
  }

  const modal = document.getElementById('modal-download');
  const titleEl = document.getElementById('download-modal-title');
  const descEl = document.getElementById('download-modal-desc');
  const barEl = document.getElementById('download-progress-bar');
  const percentEl = document.getElementById('download-percent-label');
  const sizeEl = document.getElementById('download-size-label');

  if (modal) modal.classList.add('open');
  if (titleEl) titleEl.textContent = `تحميل سورة ${meta.name} أوفلاين`;
  if (descEl) descEl.textContent = 'جاري التحميل دفعة واحدة للاستماع بدون إنترنت...';
  if (barEl) barEl.style.width = '0%';
  if (percentEl) percentEl.textContent = '0%';
  if (sizeEl) sizeEl.textContent = 'بدء الاتصال...';

  downloadAbortController = new AbortController();

  try {
    const response = await fetch(url, { signal: downloadAbortController.signal });
    if (!response.ok) throw new Error('Network error');

    const contentLength = response.headers.get('content-length');
    const totalBytes = contentLength ? parseInt(contentLength, 10) : 0;

    const reader = response.body.getReader();
    let receivedBytes = 0;
    const chunks = [];

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      chunks.push(value);
      receivedBytes += value.length;

      if (totalBytes > 0) {
        const percent = Math.round((receivedBytes / totalBytes) * 100);
        if (barEl) barEl.style.width = `${percent}%`;
        if (percentEl) percentEl.textContent = `${percent}%`;
        if (sizeEl) sizeEl.textContent = `${(receivedBytes / (1024 * 1024)).toFixed(1)} / ${(totalBytes / (1024 * 1024)).toFixed(1)} ميجابايت`;
      } else {
        if (barEl) barEl.style.width = '70%';
        if (sizeEl) sizeEl.textContent = `${(receivedBytes / (1024 * 1024)).toFixed(1)} ميجابايت`;
      }
    }

    // Combine chunks into Blob
    const audioBlob = new Blob(chunks, { type: 'audio/mpeg' });
    const cacheResponse = new Response(audioBlob, {
      headers: {
        'Content-Type': 'audio/mpeg',
        'Content-Length': audioBlob.size.toString()
      }
    });

    if ('caches' in window) {
      const cache = await caches.open('mushaf-audio-v1');
      await cache.put(url, cacheResponse);
      AppState.cachedSurahAudios.add(surahIndex);
    }

    if (modal) modal.classList.remove('open');
    showToast(`تم تحميل سورة ${meta.name} بنجاح! جاهزة للاستماع أوفلاين ✓`, '✅');
    sendNotification('المصحف المجمع', `تم تحميل سورة ${meta.name} بنجاح ويمكنك الاستماع إليها دون إنترنت.`);

    updatePlayerUI(surahIndex);
    renderOfflineSurahsList();
  } catch (err) {
    if (modal) modal.classList.remove('open');
    if (err.name === 'AbortError') {
      showToast('تم إلغاء التحميل', 'ℹ️');
    } else {
      console.error('Download error:', err);
      showToast('تعذر إكمال التحميل، تأكد من اتصال الإنترنت وحاول مجدداً', '⚠️');
    }
  }
}

// Remove cached surah
async function deleteCachedSurah(surahIndex) {
  const url = getAudioUrl(surahIndex);
  if (!url || !('caches' in window)) return;

  try {
    const cache = await caches.open('mushaf-audio-v1');
    await cache.delete(url);
    AppState.cachedSurahAudios.delete(surahIndex);
    showToast('تم حذف السورة من الذاكرة المحلية', '🗑️');
    renderOfflineSurahsList();
    updatePlayerUI(surahIndex);
  } catch (e) {}
}

// Open download options modal (تحميل السورة الحالية أو تحميل المصحف كاملاً)
function openDownloadChoiceModal() {
  const currentReciter = AppState.reciters.find(r => r.id === AppState.currentReciterId) || AppState.reciters[0];
  const currentSurahMeta = SURAHS_METADATA.find(s => s.index === AppState.playingSurahIndex) || SURAHS_METADATA[0];

  const reciterNameEl = document.getElementById('download-choice-reciter-name');
  const riwayahNameEl = document.getElementById('download-choice-riwayah-name');
  const surahTitleEl = document.getElementById('download-current-surah-title');

  if (reciterNameEl) reciterNameEl.textContent = currentReciter ? currentReciter.name : 'القارئ المختار';
  if (riwayahNameEl) riwayahNameEl.textContent = currentReciter ? currentReciter.riwayah : '';
  if (surahTitleEl) surahTitleEl.textContent = `تحميل سورة ${currentSurahMeta.name} فقط (السورة الحالية)`;

  openModal('modal-download-choice');
}

// Download all 114 surahs for the current reciter
async function downloadFullQuranOffline() {
  closeModal('modal-download-choice');
  const currentReciter = AppState.reciters.find(r => r.id === AppState.currentReciterId) || AppState.reciters[0];

  const modal = document.getElementById('modal-download');
  const titleEl = document.getElementById('download-modal-title');
  const descEl = document.getElementById('download-modal-desc');
  const barEl = document.getElementById('download-progress-bar');
  const percentEl = document.getElementById('download-percent-label');
  const sizeEl = document.getElementById('download-size-label');

  if (modal) modal.classList.add('open');
  if (titleEl) titleEl.textContent = `تحميل المصحف كاملاً (${currentReciter ? currentReciter.name : ''})`;
  if (descEl) descEl.textContent = 'جاري تحميل سور القرآن الـ ١١٤ للاستماع بدون إنترنت...';
  if (barEl) barEl.style.width = '0%';
  if (percentEl) percentEl.textContent = '0%';
  if (sizeEl) sizeEl.textContent = '0 من 114 سورة';

  downloadAbortController = new AbortController();

  let completedCount = 0;
  let failedCount = 0;

  try {
    const cache = 'caches' in window ? await caches.open('mushaf-audio-v1') : null;

    for (let i = 1; i <= 114; i++) {
      if (downloadAbortController.signal.aborted) {
        throw new DOMException('Aborted by user', 'AbortError');
      }

      const surahMeta = SURAHS_METADATA[i - 1];
      const url = getAudioUrl(i);

      if (descEl) descEl.textContent = `جاري تحميل سورة ${surahMeta.name} (${toArabicDigits(i)} من ١١٤)...`;
      if (sizeEl) sizeEl.textContent = `${toArabicDigits(completedCount)} من ١١٤ سورة`;

      if (url && cache) {
        const match = await cache.match(url);
        if (match) {
          completedCount++;
          AppState.cachedSurahAudios.add(i);
          const percent = Math.round((completedCount / 114) * 100);
          if (barEl) barEl.style.width = `${percent}%`;
          if (percentEl) percentEl.textContent = `${percent}%`;
          continue;
        }

        try {
          const resp = await fetch(url, { signal: downloadAbortController.signal });
          if (resp.ok) {
            const blob = await resp.blob();
            const cacheResponse = new Response(blob, {
              headers: {
                'Content-Type': 'audio/mpeg',
                'Content-Length': blob.size.toString()
              }
            });
            await cache.put(url, cacheResponse);
            AppState.cachedSurahAudios.add(i);
            completedCount++;
          } else {
            failedCount++;
          }
        } catch (itemErr) {
          if (itemErr.name === 'AbortError') throw itemErr;
          console.warn(`Failed downloading surah ${i}:`, itemErr);
          failedCount++;
        }
      } else {
        failedCount++;
      }

      const percent = Math.round((completedCount / 114) * 100);
      if (barEl) barEl.style.width = `${percent}%`;
      if (percentEl) percentEl.textContent = `${percent}%`;
      if (sizeEl) sizeEl.textContent = `${toArabicDigits(completedCount)} من ١١٤ سورة`;
    }

    if (modal) modal.classList.remove('open');
    showToast(`اكتمل تحميل ${toArabicDigits(completedCount)} سورة للمصحف كاملاً!`, '✅');
    sendNotification('المصحف المجمع', `تم الانتهاء من تحميل سور المصحف للاستماع دون إنترنت.`);
    updatePlayerUI(AppState.playingSurahIndex);
    renderOfflineSurahsList();
  } catch (err) {
    if (modal) modal.classList.remove('open');
    if (err.name === 'AbortError') {
      showToast(`تم إيقاف التحميل (${toArabicDigits(completedCount)} سورة تم حفظها)`, 'ℹ️');
    } else {
      console.error('Download all error:', err);
      showToast('حدث خطأ أثناء تحميل المصحف، تحقق من اتصالك', '⚠️');
    }
    updatePlayerUI(AppState.playingSurahIndex);
    renderOfflineSurahsList();
  }
}

// ==========================================
// 14. UI RENDERING ENGINES
// ==========================================

// Surahs List Renderer
function renderSurahsList(filterText = '') {
  const container = document.getElementById('surahs-list-container');
  const countLabel = document.getElementById('surahs-results-count');
  if (!container) return;

  const normalizedQuery = normalizeArabic(filterText);
  const filtered = SURAHS_METADATA.filter(s => {
    if (!normalizedQuery) return true;
    return normalizeArabic(s.name).includes(normalizedQuery);
  });

  if (countLabel) {
    countLabel.textContent = `${toArabicDigits(filtered.length)} سورة`;
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">🔍</div>
        <h3>لم يتم العثور على سورة بهذا الاسم</h3>
        <p style="font-size: 0.85rem; margin-top: 4px;">جرّب كتابة جزء من اسم السورة (مثلاً: الملك، الكهف)</p>
      </div>
    `;
    return;
  }

  container.innerHTML = '';
  const fragment = document.createDocumentFragment();

  filtered.forEach(sura => {
    const isFav = AppState.favorites.surahs.includes(sura.index);
    const isReadInKhatma = !!AppState.khatmaSurahs[sura.index];

    const card = document.createElement('div');
    card.className = `surah-card ${isReadInKhatma ? 'khatma-read' : ''}`;

    card.innerHTML = `
      <div class="surah-card-main">
        <div class="surah-number-badge">${toArabicDigits(sura.index)}</div>
        <div class="surah-info">
          <div style="display: flex; align-items: center; gap: 8px;">
            <div class="surah-name-ar">سورة ${sura.name}</div>
            <button class="btn-fav-star ${isFav ? 'active' : ''}" title="${isFav ? 'إزالة من المفضلة' : 'حفظ في المفضلة'}" data-index="${sura.index}" aria-label="المفضلة">
              ${isFav ? '⭐' : '☆'}
            </button>
          </div>
          <div class="surah-meta-row">
            <span class="badge-type ${sura.type === 'مكية' ? 'badge-makki' : 'badge-madani'}">${sura.type}</span>
            <span class="surah-ayat-count">${toArabicDigits(sura.ayatCount)} آية</span>
            ${isReadInKhatma ? '<span style="font-size: 0.72rem; color: #27AE60; font-weight: bold;">• مقروءة بالختمة</span>' : ''}
          </div>
        </div>
      </div>
      <div class="surah-card-actions">
        <button class="btn-surah-play" title="استماع للسورة" data-play-index="${sura.index}">
          ▶
        </button>
      </div>
    `;

    // Click card body to open reader
    card.querySelector('.surah-card-main').addEventListener('click', () => {
      openMushafReader(sura.index);
    });

    // Toggle Favorite
    const favStar = card.querySelector('.btn-fav-star');
    favStar.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleFavoriteSurah(sura.index);
      renderSurahsList(filterText);
    });

    // Quick Play
    const playBtn = card.querySelector('.btn-surah-play');
    playBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      navigateTo('view-audio');
      playSurahAudio(sura.index);
    });

    fragment.appendChild(card);
  });

  container.appendChild(fragment);
}

// Quick Surah Dropdown in Mushaf floating toolbar
function populateSurahQuickDropdown() {
  const dropdown = document.getElementById('mushaf-surah-dropdown');
  if (!dropdown) return;

  dropdown.innerHTML = '';
  SURAHS_METADATA.forEach(s => {
    const opt = document.createElement('option');
    opt.value = s.index;
    opt.textContent = `${toArabicDigits(s.index)}. سورة ${s.name}`;
    dropdown.appendChild(opt);
  });

  dropdown.addEventListener('change', (e) => {
    const targetIdx = parseInt(e.target.value, 10);
    if (targetIdx) {
      openMushafReader(targetIdx);
    }
  });
}

// Reciters list in modal dialog with Search & Riwayah filtering
function renderRecitersModalList() {
  const container = document.getElementById('modal-reciters-list');
  if (!container) return;

  container.innerHTML = '';

  const query = normalizeArabic(AppState.reciterSearchText);
  const filterRiwayah = AppState.reciterFilterRiwayah;

  const filtered = AppState.reciters.filter(reciter => {
    // Filter by Riwayah (primary or secondary)
    if (filterRiwayah && filterRiwayah !== 'all') {
      const matchPrimary = reciter.riwayah && reciter.riwayah.includes(filterRiwayah);
      const matchSecondary = reciter.riwayahs && reciter.riwayahs.some(r => r.riwayah && r.riwayah.includes(filterRiwayah));
      if (filterRiwayah === 'الكسائي') {
        const matches = (reciter.riwayah && (reciter.riwayah.includes('الكسائي') || reciter.riwayah.includes('إسحاق'))) ||
          (reciter.riwayahs && reciter.riwayahs.some(r => r.riwayah && (r.riwayah.includes('الكسائي') || r.riwayah.includes('إسحاق'))));
        if (!matches) return false;
      } else if (filterRiwayah === 'البزي') {
        const matches = (reciter.riwayah && (reciter.riwayah.includes('البزي') || reciter.riwayah.includes('قنبل'))) ||
          (reciter.riwayahs && reciter.riwayahs.some(r => r.riwayah && (r.riwayah.includes('البزي') || r.riwayah.includes('قنبل'))));
        if (!matches) return false;
      } else if (filterRiwayah === 'ابن ذكوان') {
        const matches = (reciter.riwayah && reciter.riwayah.includes('ذكوان')) ||
          (reciter.riwayahs && reciter.riwayahs.some(r => r.riwayah && r.riwayah.includes('ذكوان')));
        if (!matches) return false;
      } else if (filterRiwayah === 'ابن جماز') {
        const matches = (reciter.riwayah && reciter.riwayah.includes('جماز')) ||
          (reciter.riwayahs && reciter.riwayahs.some(r => r.riwayah && r.riwayah.includes('جماز')));
        if (!matches) return false;
      } else if (!matchPrimary && !matchSecondary) {
        return false;
      }
    }
    // Filter by search query
    if (query) {
      const matchName = normalizeArabic(reciter.name).includes(query);
      const matchRiw = normalizeArabic(reciter.riwayah).includes(query);
      const matchSec = reciter.riwayahs && reciter.riwayahs.some(r => normalizeArabic(r.riwayah).includes(query));
      return matchName || matchRiw || matchSec;
    }
    return true;
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 32px 16px; color: var(--text-muted);">
        <div style="font-size: 2rem; margin-bottom: 8px;">🔍</div>
        <div style="font-weight: 700;">لم يتم العثور على شيوخ بهذا الاسم أو الرواية</div>
        <div style="font-size: 0.78rem; margin-top: 4px;">جرب اختيار تبويب "الكل" أو كتابة اسم مختلف</div>
      </div>
    `;
    return;
  }

  filtered.forEach(reciter => {
    const isSelected = AppState.currentReciter && AppState.currentReciter.id === reciter.id;
    const isFav = AppState.favorites.reciters && AppState.favorites.reciters.includes(reciter.id);

    const card = document.createElement('div');
    card.className = `reciter-option-card ${isSelected ? 'selected' : ''}`;

    const riwayahBadgeText = reciter.riwayahs && reciter.riwayahs.length > 1
      ? `${reciter.riwayah} (+${toArabicDigits(reciter.riwayahs.length - 1)} روايات أخرى)`
      : reciter.riwayah;

    card.innerHTML = `
      <div style="flex: 1; padding-left: 8px;">
        <div style="display: flex; align-items: center; gap: 8px;">
          <span style="font-weight: 800; font-size: 1.05rem; color: var(--text-primary);">${reciter.name}</span>
          <button class="btn-fav-star ${isFav ? 'active' : ''}" data-fav-reciter="${reciter.id}" title="${isFav ? 'إزالة من المفضلة' : 'حفظ في المفضلة'}" aria-label="المفضلة">
            ${isFav ? '⭐' : '☆'}
          </button>
        </div>
        <div style="font-size: 0.8rem; color: var(--accent-gold); margin-top: 2px;">رواية: ${riwayahBadgeText}</div>
        <div style="font-size: 0.72rem; color: var(--text-muted); margin-top: 2px;">${reciter.description}</div>
      </div>
      <div style="display: flex; align-items: center; gap: 8px;">
        <span class="badge-type badge-madani">${isSelected ? 'الحالي ✓' : 'متاح'}</span>
      </div>
    `;

    // Toggle favorite star
    const favStar = card.querySelector('[data-fav-reciter]');
    favStar.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleFavoriteReciter(reciter.id, e);
    });

    // Select Reciter
    card.addEventListener('click', () => {
      let activeRec = reciter;
      if (filterRiwayah && filterRiwayah !== 'all' && reciter.riwayahs) {
        const matchRiw = reciter.riwayahs.find(r => r.riwayah && r.riwayah.includes(filterRiwayah));
        if (matchRiw) {
          activeRec = {
            ...reciter,
            riwayah: matchRiw.riwayah,
            baseUrl: matchRiw.baseUrl,
            offset: matchRiw.offset || 0,
            filePattern: matchRiw.filePattern || '{sura}.mp3',
            files: matchRiw.files
          };
        }
      }
      AppState.currentReciter = activeRec;
      updatePlayerReciterDisplay();
      renderRecitersModalList();
      closeModal('modal-reciters');
      showToast(`تم اختيار ${activeRec.name} (${activeRec.riwayah})`, '🎙️');
      // If audio currently playing or paused, refresh source
      playSurahAudio(AppState.playingSurahIndex, AppState.isPlaying);
    });

    container.appendChild(card);
  });
}

// Quick Audio Surahs list in Player view
function renderPlayerQuickList() {
  const container = document.getElementById('player-surahs-quick-list');
  if (!container) return;

  container.innerHTML = '';
  const fragment = document.createDocumentFragment();

  SURAHS_METADATA.forEach(s => {
    const isCurrent = s.index === AppState.playingSurahIndex;
    const card = document.createElement('div');
    card.className = `surah-card ${isCurrent ? 'active-ayah' : ''}`;
    card.style.padding = '8px 12px';

    const isFav = AppState.favorites.surahs.includes(s.index);

    card.innerHTML = `
      <div class="surah-card-main">
        <div class="surah-number-badge" style="width: 34px; height: 34px; font-size: 0.9rem;">${toArabicDigits(s.index)}</div>
        <div class="surah-info">
          <div style="display: flex; align-items: center; gap: 6px;">
            <span class="surah-name-ar" style="font-size: 1.05rem;">سورة ${s.name}</span>
            <button class="btn-fav-star ${isFav ? 'active' : ''}" data-player-fav="${s.index}" title="${isFav ? 'إزالة من المفضلة' : 'حفظ في المفضلة'}" style="font-size: 1.15rem; padding: 2px 4px;">
              ${isFav ? '⭐' : '☆'}
            </button>
          </div>
          <div class="surah-meta-row">
            <span style="font-size: 0.72rem; color: var(--text-muted);">${s.type} • ${toArabicDigits(s.ayatCount)} آية</span>
          </div>
        </div>
      </div>
      <div>
        <button class="btn-surah-play" style="font-size: 1rem; color: var(--accent-gold);">
          ${isCurrent && AppState.isPlaying ? '⏸' : '▶'}
        </button>
      </div>
    `;

    card.querySelector('[data-player-fav]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleFavoriteSurah(s.index);
      renderPlayerQuickList();
    });

    card.addEventListener('click', () => {
      playSurahAudio(s.index);
      renderPlayerQuickList();
    });

    fragment.appendChild(card);
  });

  container.appendChild(fragment);
}

// Offline Downloaded Surahs List
async function renderOfflineSurahsList() {
  const container = document.getElementById('offline-surahs-list');
  const estimateEl = document.getElementById('offline-storage-estimate');
  if (!container) return;

  container.innerHTML = '<div style="padding: 20px; text-align: center; color: var(--text-muted);">جاري فحص الملفات المحملة...</div>';

  if (!('caches' in window)) {
    container.innerHTML = '<div class="empty-state">الذاكرة المحلية غير مدعومة في هذا المتصفح.</div>';
    return;
  }

  const downloadedList = [];

  try {
    const cache = await caches.open('mushaf-audio-v1');
    for (const s of SURAHS_METADATA) {
      const url = getAudioUrl(s.index);
      const match = url ? await cache.match(url) : null;
      if (match) {
        downloadedList.push(s);
        AppState.cachedSurahAudios.add(s.index);
      }
    }
  } catch (e) {
    console.warn(e);
  }

  if (estimateEl) {
    estimateEl.textContent = `${toArabicDigits(downloadedList.length)} سورة محفوظة`;
  }

  if (downloadedList.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">📥</div>
        <h3>لا توجد سور محملة حالياً</h3>
        <p style="font-size: 0.85rem; margin-top: 6px; line-height: 1.6;">
          يمكنك الدخول إلى أي سورة في شاشة الصوت والضغط على "تحميل أوفلاين" لحفظها للاستماع بدون إنترنت في أي وقت.
        </p>
      </div>
    `;
    return;
  }

  container.innerHTML = '';
  const fragment = document.createDocumentFragment();

  downloadedList.forEach(s => {
    const card = document.createElement('div');
    card.className = 'surah-card';

    card.innerHTML = `
      <div class="surah-card-main">
        <div class="surah-number-badge">${toArabicDigits(s.index)}</div>
        <div class="surah-info">
          <div class="surah-name-ar">سورة ${s.name}</div>
          <div class="surah-meta-row">
            <span class="badge-type badge-madani">محفوظة أوفلاين ✓</span>
            <span class="surah-ayat-count">${toArabicDigits(s.ayatCount)} آية</span>
          </div>
        </div>
      </div>
      <div class="surah-card-actions">
        <button class="btn-surah-play" title="تشغيل أوفلاين" data-play="${s.index}">▶</button>
        <button class="btn-fav-star" title="حذف من الذاكرة" data-delete="${s.index}" style="color: var(--danger);">🗑️</button>
      </div>
    `;

    card.querySelector('[data-play]').addEventListener('click', () => {
      navigateTo('view-audio');
      playSurahAudio(s.index);
    });

    card.querySelector('[data-delete]').addEventListener('click', () => {
      if (confirm(`هل أنت متأكد من حذف ملف سورة ${s.name} من الذاكرة المحلية؟`)) {
        deleteCachedSurah(s.index);
      }
    });

    fragment.appendChild(card);
  });

  container.appendChild(fragment);
}

// Khatma Tracking & Statistics
function renderKhatmaStats() {
  const readSurahCount = Object.keys(AppState.khatmaSurahs).filter(k => AppState.khatmaSurahs[k]).length;
  const percentVal = getKhatmaPercentValue();
  const percent = percentVal;

  const percentDisplay = document.getElementById('khatma-percent-display');
  const readCountEl = document.getElementById('khatma-read-count');
  const totalCompletedEl = document.getElementById('khatma-total-completed');
  const circleSvg = document.getElementById('khatma-circle-svg-fill');

  if (percentDisplay) percentDisplay.textContent = `${toArabicDigits(formatKhatmaPercent(percentVal))}%`;
  if (readCountEl) readCountEl.textContent = `${toArabicDigits(readSurahCount)} / ١١٤`;
  if (totalCompletedEl) totalCompletedEl.textContent = toArabicDigits(AppState.khatmaCount);

  if (circleSvg) {
    const circumference = 2 * Math.PI * 45; // ~282.7
    const offset = circumference - (percent / 100) * circumference;
    circleSvg.style.strokeDasharray = `${circumference}`;
    circleSvg.style.strokeDashoffset = `${offset}`;
  }
}

function renderKhatmaChecklist() {
  const container = document.getElementById('khatma-checklist-container');
  if (!container) return;

  container.innerHTML = '';
  const fragment = document.createDocumentFragment();

  SURAHS_METADATA.forEach(s => {
    const isChecked = !!AppState.khatmaSurahs[s.index];
    const item = document.createElement('div');
    item.className = `surah-card ${isChecked ? 'khatma-read' : ''}`;
    item.style.padding = '10px 14px';

    item.innerHTML = `
      <div class="surah-card-main">
        <input type="checkbox" id="khatma-check-${s.index}" ${isChecked ? 'checked' : ''} style="width: 20px; height: 20px; accent-color: var(--accent-gold); cursor: pointer;" />
        <div class="surah-info" style="margin-right: 8px;">
          <label for="khatma-check-${s.index}" style="font-weight: 700; font-size: 1.05rem; cursor: pointer;">
            سورة ${s.name} (${toArabicDigits(s.index)})
          </label>
          <div style="font-size: 0.74rem; color: var(--text-muted);">${s.type} • ${toArabicDigits(s.ayatCount)} آية</div>
        </div>
      </div>
      <div>
        <button class="toolbar-btn" data-read="${s.index}" style="font-size: 0.78rem;">قراءة</button>
      </div>
    `;

    const checkbox = item.querySelector('input');
    checkbox.addEventListener('change', (e) => {
      AppState.khatmaSurahs[s.index] = e.target.checked;
      if (!e.target.checked && AppState.khatmaProgress) delete AppState.khatmaProgress[s.index];
      item.classList.toggle('khatma-read', e.target.checked);
      saveKhatma();
      renderSurahsList();
    });

    item.querySelector('[data-read]').addEventListener('click', () => {
      openMushafReader(s.index);
    });

    fragment.appendChild(item);
  });

  container.appendChild(fragment);
}

// Reset / Start new Khatma
function startNewKhatma() {
  if (confirm('هل ترغب في بدء ختمة جديدة وتصفير السور المحددة في الختمة الحالية؟')) {
    AppState.khatmaSurahs = {};
    AppState.khatmaProgress = {};
    saveKhatma();
    renderSurahsList();
    renderKhatmaStats();
    renderKhatmaChecklist();
    showToast('تم بدء ختمة جديدة، بارك الله في أوقاتكم', '✨');
  }
}

// Favorites Renderer & Toggles
function toggleFavoriteSurah(surahIndex) {
  if (!AppState.favorites.surahs) AppState.favorites.surahs = [];
  const idx = AppState.favorites.surahs.indexOf(surahIndex);
  const meta = SURAHS_METADATA.find(s => s.index === surahIndex);
  const surahName = meta ? meta.name : '';

  if (idx > -1) {
    AppState.favorites.surahs.splice(idx, 1);
    showToast(`تمت إزالة سورة ${surahName} من المفضلة`, '🗑️');
  } else {
    AppState.favorites.surahs.push(surahIndex);
    showToast(`تمت إضافة سورة ${surahName} إلى المفضلة ⭐`, '⭐');
  }

  saveFavorites();
  renderFavorites();
}

function toggleFavoriteReciter(reciterId, e) {
  if (e) e.stopPropagation();
  if (!AppState.favorites.reciters) {
    AppState.favorites.reciters = [];
  }
  const idx = AppState.favorites.reciters.indexOf(reciterId);
  const reciter = AppState.reciters.find(r => r.id === reciterId);
  const reciterName = reciter ? reciter.name : 'القارئ';

  if (idx > -1) {
    AppState.favorites.reciters.splice(idx, 1);
    showToast(`تمت إزالة ${reciterName} من المفضلة`, '🗑️');
  } else {
    AppState.favorites.reciters.push(reciterId);
    showToast(`تمت إضافة ${reciterName} إلى المفضلة ⭐`, '⭐');
  }

  saveFavorites();
  renderFavorites();
  renderRecitersModalList();
}

function renderFavorites() {
  const surahsContainer = document.getElementById('favorites-surahs-list');
  const ayahsContainer = document.getElementById('favorites-ayahs-list');
  const recitersContainer = document.getElementById('favorites-reciters-list');

  // Favorite Surahs
  if (surahsContainer) {
    if (!AppState.favorites.surahs || AppState.favorites.surahs.length === 0) {
      surahsContainer.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">⭐</div>
          <h3>لا توجد سور في المفضلة</h3>
          <p style="font-size: 0.85rem; margin-top: 4px;">انقر على رمز النجمة بجانب أي سورة لحفظها هنا.</p>
        </div>
      `;
    } else {
      surahsContainer.innerHTML = '';
      const fragment = document.createDocumentFragment();

      AppState.favorites.surahs.forEach(sIndex => {
        const sura = SURAHS_METADATA.find(s => s.index === sIndex);
        if (!sura) return;

        const card = document.createElement('div');
        card.className = 'surah-card';
        card.innerHTML = `
          <div class="surah-card-main">
            <div class="surah-number-badge">${toArabicDigits(sura.index)}</div>
            <div class="surah-info">
              <div class="surah-name-ar">سورة ${sura.name}</div>
              <div class="surah-meta-row">
                <span class="badge-type ${sura.type === 'مكية' ? 'badge-makki' : 'badge-madani'}">${sura.type}</span>
                <span class="surah-ayat-count">${toArabicDigits(sura.ayatCount)} آية</span>
              </div>
            </div>
          </div>
          <div class="surah-card-actions">
            <button class="btn-fav-star active" title="إزالة من المفضلة" data-fav-rm="${sura.index}">⭐</button>
            <button class="btn-surah-play" title="استماع" data-fav-play="${sura.index}">▶</button>
          </div>
        `;

        card.querySelector('.surah-card-main').addEventListener('click', () => {
          openMushafReader(sura.index);
        });

        card.querySelector('[data-fav-rm]').addEventListener('click', (e) => {
          e.stopPropagation();
          toggleFavoriteSurah(sura.index);
        });

        card.querySelector('[data-fav-play]').addEventListener('click', (e) => {
          e.stopPropagation();
          navigateTo('view-audio');
          playSurahAudio(sura.index);
        });

        fragment.appendChild(card);
      });
      surahsContainer.appendChild(fragment);
    }
  }

  // Favorite Ayahs
  if (ayahsContainer) {
    if (!AppState.favorites.ayahs || AppState.favorites.ayahs.length === 0) {
      ayahsContainer.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">📖</div>
          <h3>لا توجد آيات محفوظة</h3>
          <p style="font-size: 0.85rem; margin-top: 4px;">انقر على رقم أي آية أثناء القراءة لحفظها في المفضلة.</p>
        </div>
      `;
    } else {
      ayahsContainer.innerHTML = '';
      const fragment = document.createDocumentFragment();

      AppState.favorites.ayahs.forEach((item, idx) => {
        const card = document.createElement('div');
        card.className = 'surah-card';
        card.style.flexDirection = 'column';
        card.style.alignItems = 'stretch';
        card.style.gap = '8px';

        card.innerHTML = `
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <div style="font-weight: 800; color: var(--accent-gold); font-size: 0.95rem;">
              سورة ${item.surahName} - الآية ${toArabicDigits(item.ayaIndex)}
            </div>
            <button class="btn-fav-star active" data-del-aya="${idx}">🗑️</button>
          </div>
          <div style="font-family: var(--font-quran); font-size: 1.15rem; line-height: 1.8; color: var(--text-primary); cursor: pointer;" data-jump-aya="${item.surahIndex}:${item.ayaIndex}">
            ${item.text} ﴿${toArabicDigits(item.ayaIndex)}﴾
          </div>
        `;

        card.querySelector('[data-jump-aya]').addEventListener('click', () => {
          openMushafReader(item.surahIndex, item.ayaIndex);
        });

        card.querySelector('[data-del-aya]').addEventListener('click', () => {
          AppState.favorites.ayahs.splice(idx, 1);
          saveFavorites();
          renderFavorites();
          showToast('تم حذف الآية من المفضلة', '🗑️');
        });

        fragment.appendChild(card);
      });
      ayahsContainer.appendChild(fragment);
    }
  }

  // Favorite Reciters (تبدأ فارغة تماماً وتُملأ بنقرة زر النجمة)
  if (recitersContainer) {
    if (!AppState.favorites.reciters || AppState.favorites.reciters.length === 0) {
      recitersContainer.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">🎙️</div>
          <h3>لا يوجد قراء في المفضلة</h3>
          <p style="font-size: 0.85rem; margin-top: 4px;">انقر على رمز النجمة (★) بجانب اسم أي شيخ في قائمة القراء لإضافته هنا.</p>
        </div>
      `;
    } else {
      recitersContainer.innerHTML = '';
      const fragment = document.createDocumentFragment();

      AppState.favorites.reciters.forEach(rId => {
        const rec = AppState.reciters.find(r => r.id === rId);
        if (!rec) return;

        const card = document.createElement('div');
        card.className = 'surah-card';
        card.innerHTML = `
          <div class="surah-card-main">
            <div class="surah-number-badge">🎙️</div>
            <div class="surah-info">
              <div class="surah-name-ar">${rec.name}</div>
              <div class="surah-meta-row">
                <span class="badge-type badge-madani">${rec.riwayah}</span>
                <span class="surah-ayat-count">${rec.description}</span>
              </div>
            </div>
          </div>
          <div class="surah-card-actions">
            <button class="btn-fav-star active" title="إزالة من المفضلة" data-rm-rec="${rec.id}">⭐</button>
            <button class="btn-surah-play" title="استماع للشيخ" data-play-rec="${rec.id}">▶</button>
          </div>
        `;

        card.querySelector('.surah-card-main').addEventListener('click', () => {
          AppState.currentReciter = rec;
          updatePlayerReciterDisplay();
          navigateTo('view-audio');
          playSurahAudio(AppState.playingSurahIndex, true);
        });

        card.querySelector('[data-rm-rec]').addEventListener('click', (e) => {
          e.stopPropagation();
          toggleFavoriteReciter(rec.id);
        });

        card.querySelector('[data-play-rec]').addEventListener('click', (e) => {
          e.stopPropagation();
          AppState.currentReciter = rec;
          updatePlayerReciterDisplay();
          navigateTo('view-audio');
          playSurahAudio(AppState.playingSurahIndex, true);
        });

        fragment.appendChild(card);
      });
      recitersContainer.appendChild(fragment);
    }
  }
}

// 10 Qira'at Guide Renderer (جميع الروايات الـ 33 مفعلة ومتاحة)
function renderQiraatGuide() {
  const container = document.getElementById('qiraat-cards-container');
  if (!container) return;

  container.innerHTML = '';
  const fragment = document.createDocumentFragment();

  TEN_QIRAAT.forEach((qiraah, idx) => {
    const card = document.createElement('div');
    card.className = 'qiraat-card available';
    card.style.cursor = 'pointer';

    const rawisHtml = qiraah.rawis.map(r => `
      <span class="rawi-pill badge-available" data-filter="${r.filterKey || ''}" title="انقر للاستماع">
        ${r.name} ✓
      </span>
    `).join('');

    card.innerHTML = `
      <div class="qiraat-header">
        <div class="qiraat-imam-name">
          ${toArabicDigits(idx + 1)}. ${qiraah.imam}
        </div>
        <span class="qiraat-badge badge-available">
          الرواية متاحة ✓
        </span>
      </div>
      <div style="font-size: 0.78rem; color: var(--text-muted); margin-bottom: 6px;">
        توفي سنة: ${qiraah.death}
      </div>
      <p style="font-size: 0.82rem; color: var(--text-secondary); line-height: 1.6;">
        ${qiraah.description}
      </p>
      <div style="font-size: 0.76rem; font-weight: 700; color: var(--accent-gold); margin-top: 8px;">
        الرواة المعتمدون والتلاوات المتاحة:
      </div>
      <div class="rawis-list">
        ${rawisHtml}
      </div>
      <div style="margin-top: 10px; font-size: 0.76rem; color: var(--accent-gold); display: flex; align-items: center; justify-content: space-between; font-weight: 700;">
        <span>استماع للتلاوات والمشايخ المتاحين</span>
        <span>🎧 ❯</span>
      </div>
    `;

    card.addEventListener('click', () => {
      const firstFilter = qiraah.rawis[0]?.filterKey || 'all';
      AppState.reciterFilterRiwayah = firstFilter;
      document.querySelectorAll('.filter-pill[data-filter]').forEach(p => {
        p.classList.toggle('active', p.getAttribute('data-filter') === firstFilter);
      });
      renderRecitersModalList();
      openModal('modal-reciters');
      showToast(`عرض شيوخ وتلاوات: ${qiraah.imam}`, '🎧');
    });

    fragment.appendChild(card);
  });

  container.appendChild(fragment);
}

// Update Home Statistics Box
function updateHomeStats() {
  const readSurahCount = Object.keys(AppState.khatmaSurahs).filter(k => AppState.khatmaSurahs[k]).length;
  const percentVal = getKhatmaPercentValue();
  const totalFavs = (AppState.favorites.surahs?.length || 0) + (AppState.favorites.ayahs?.length || 0) + (AppState.favorites.reciters?.length || 0);

  const khatmaPercentEl = document.getElementById('home-khatma-percent');
  const khatmaCountEl = document.getElementById('home-khatma-count');
  const favsCountEl = document.getElementById('home-favs-count');

  if (khatmaPercentEl) khatmaPercentEl.textContent = `${toArabicDigits(formatKhatmaPercent(percentVal))}%`;
  if (khatmaCountEl) khatmaCountEl.textContent = toArabicDigits(AppState.khatmaCount);
  if (favsCountEl) favsCountEl.textContent = toArabicDigits(totalFavs);
}

// Update Home Continue Cards
function updateContinueCard() {
  const readingBox = document.getElementById('continue-reading-container');
  const audioBox = document.getElementById('continue-listening-container');

  if (AppState.lastRead && readingBox) {
    readingBox.style.display = 'block';
    const titleEl = document.getElementById('continue-surah-title');
    const subEl = document.getElementById('continue-surah-sub');
    if (titleEl) titleEl.textContent = `سورة ${AppState.lastRead.surahName}`;
    if (subEl) subEl.textContent = `الآية رقم ${toArabicDigits(AppState.lastRead.ayaIndex)}`;
  }

  if (AppState.lastAudio && audioBox) {
    audioBox.style.display = 'block';
    const audioTitle = document.getElementById('continue-audio-title');
    const audioSub = document.getElementById('continue-audio-sub');
    if (audioTitle) audioTitle.textContent = `سورة ${AppState.lastAudio.surahName}`;
    if (audioSub) audioSub.textContent = `${AppState.lastAudio.reciterName}`;
  }
}

// ==========================================
// 15. MODAL HELPERS & SIDE DRAWER
// ==========================================
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.add('open');
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove('open');
}

function openDrawer() {
  const overlay = document.getElementById('drawer-overlay');
  const panel = document.getElementById('drawer-panel');
  if (overlay) overlay.classList.add('open');
  if (panel) panel.classList.add('open');
}

function closeDrawer() {
  const overlay = document.getElementById('drawer-overlay');
  const panel = document.getElementById('drawer-panel');
  if (overlay) overlay.classList.remove('open');
  if (panel) panel.classList.remove('open');
}

// ==========================================
// 16. EVENT LISTENERS & INITIALIZATION
// ==========================================
function setupEventListeners() {
  // Brand Click -> Home
  const brandBtn = document.getElementById('btn-brand-home');
  if (brandBtn) {
    brandBtn.addEventListener('click', () => navigateTo('view-home'));
  }

  // Theme Toggles
  const themeToggle = document.getElementById('btn-theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }
  const drawerThemeToggle = document.getElementById('drawer-theme-toggle');
  if (drawerThemeToggle) {
    drawerThemeToggle.addEventListener('click', toggleTheme);
  }

  // Side Drawer
  const menuBtn = document.getElementById('btn-menu-toggle');
  if (menuBtn) {
    menuBtn.addEventListener('click', openDrawer);
  }
  const drawerCloseBtn = document.getElementById('drawer-close-btn');
  if (drawerCloseBtn) {
    drawerCloseBtn.addEventListener('click', closeDrawer);
  }
  const drawerOverlay = document.getElementById('drawer-overlay');
  if (drawerOverlay) {
    drawerOverlay.addEventListener('click', closeDrawer);
  }

  // Drawer Nav Items
  document.querySelectorAll('.drawer-nav-item').forEach(item => {
    item.addEventListener('click', () => {
      const navKey = item.getAttribute('data-nav');
      if (navKey) {
        navigateTo(`view-${navKey}`);
      }
    });
  });

  // Home Screen 5 Wide Buttons
  const navMushaf = document.getElementById('btn-nav-mushaf');
  if (navMushaf) navMushaf.addEventListener('click', () => navigateTo('view-surahs'));

  const navAudioOnline = document.getElementById('btn-nav-audio-online');
  if (navAudioOnline) {
    navAudioOnline.addEventListener('click', () => {
      navigateTo('view-audio');
      if (!AppState.isPlaying) {
        playSurahAudio(AppState.playingSurahIndex, false);
      }
    });
  }

  const navAudioOffline = document.getElementById('btn-nav-audio-offline');
  if (navAudioOffline) navAudioOffline.addEventListener('click', () => navigateTo('view-offline'));

  const navFavorites = document.getElementById('btn-nav-favorites');
  if (navFavorites) navFavorites.addEventListener('click', () => navigateTo('view-favorites'));

  const navQiraat = document.getElementById('btn-nav-qiraat');
  if (navQiraat) navQiraat.addEventListener('click', () => navigateTo('view-qiraat'));

  // Quick Stat Pills on Home
  const statKhatma = document.getElementById('stat-pill-khatma');
  if (statKhatma) statKhatma.addEventListener('click', () => navigateTo('view-khatma'));

  const statCompleted = document.getElementById('stat-pill-completed');
  if (statCompleted) statCompleted.addEventListener('click', () => navigateTo('view-khatma'));

  const statFavs = document.getElementById('stat-pill-favs');
  if (statFavs) statFavs.addEventListener('click', () => navigateTo('view-favorites'));

  // Continue Buttons
  const btnResumeReading = document.getElementById('btn-resume-reading');
  if (btnResumeReading) {
    btnResumeReading.addEventListener('click', () => {
      if (AppState.lastRead) {
        openMushafReader(AppState.lastRead.surahIndex, AppState.lastRead.ayaIndex);
      }
    });
  }

  const btnResumeAudio = document.getElementById('btn-resume-audio');
  if (btnResumeAudio) {
    btnResumeAudio.addEventListener('click', () => {
      if (AppState.lastAudio) {
        navigateTo('view-audio');
        playSurahAudio(AppState.lastAudio.surahIndex, true);
      }
    });
  }

  // Surahs Search
  const searchInput = document.getElementById('surah-search-input');
  const searchClear = document.getElementById('search-clear-btn');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const q = e.target.value;
      if (searchClear) searchClear.style.display = q ? 'block' : 'none';
      renderSurahsList(q);
    });
  }
  if (searchClear) {
    searchClear.addEventListener('click', () => {
      if (searchInput) {
        searchInput.value = '';
        searchClear.style.display = 'none';
        renderSurahsList('');
      }
    });
  }

  // New Khatma Button
  const btnNewKhatma = document.getElementById('btn-start-new-khatma');
  if (btnNewKhatma) btnNewKhatma.addEventListener('click', startNewKhatma);

  // Complete Khatma Action (in Khatma screen)
  const btnCompleteKhatma = document.getElementById('btn-complete-khatma-action');
  if (btnCompleteKhatma) {
    btnCompleteKhatma.addEventListener('click', () => {
      openModal('modal-khatm-duaa');
    });
  }

  const btnConfirmKhatma = document.getElementById('btn-confirm-khatma-recorded');
  if (btnConfirmKhatma) {
    btnConfirmKhatma.addEventListener('click', () => {
      AppState.khatmaCount++;
      AppState.khatmaSurahs = {};
      AppState.khatmaProgress = {};
      saveKhatma();
      closeModal('modal-khatm-duaa');
      showToast('مبارك عليكم إتمام الختمة! تم تسجيلها في إحصائياتك ✨', '🎉');
      renderKhatmaStats();
      renderKhatmaChecklist();
    });
  }

  // Mushaf Reader Toolbar Buttons
  const btnMushafBack = document.getElementById('btn-mushaf-back');
  if (btnMushafBack) {
    btnMushafBack.addEventListener('click', () => navigateTo('view-surahs'));
  }

  const btnPrevSurah = document.getElementById('btn-prev-surah');
  if (btnPrevSurah) {
    btnPrevSurah.addEventListener('click', () => {
      if (AppState.currentSurahIndex > 1) {
        openMushafReader(AppState.currentSurahIndex - 1);
      }
    });
  }

  const btnNextSurah = document.getElementById('btn-next-surah');
  if (btnNextSurah) {
    btnNextSurah.addEventListener('click', () => {
      if (AppState.currentSurahIndex < 114) {
        openMushafReader(AppState.currentSurahIndex + 1);
      }
    });
  }

  const btnFontSmaller = document.getElementById('btn-font-smaller');
  if (btnFontSmaller) btnFontSmaller.addEventListener('click', () => changeFontSize(-2));

  const btnFontLarger = document.getElementById('btn-font-larger');
  if (btnFontLarger) btnFontLarger.addEventListener('click', () => changeFontSize(2));

  const btnToggleGap = document.getElementById('btn-toggle-gap');
  if (btnToggleGap) btnToggleGap.addEventListener('click', toggleWordGap);

  const btnMushafFavToggle = document.getElementById('btn-mushaf-fav-toggle');
  if (btnMushafFavToggle) {
    btnMushafFavToggle.addEventListener('click', () => {
      toggleFavoriteSurah(AppState.currentSurahIndex);
      renderMushafContent(AppState.currentSurahIndex);
    });
  }

  const mushafToolbar = document.getElementById('mushaf-floating-toolbar');
  if (mushafToolbar) {
    mushafToolbar.addEventListener('click', () => {
      setMushafControlsVisibility(true, 4500);
    });
  }

  const mushafHeaderBar = document.querySelector('.mushaf-header-bar');
  if (mushafHeaderBar) {
    mushafHeaderBar.addEventListener('click', () => {
      setMushafControlsVisibility(true, 4500);
    });
  }

  const btnMushafListen = document.getElementById('btn-mushaf-listen-direct');
  if (btnMushafListen) {
    btnMushafListen.addEventListener('click', () => {
      navigateTo('view-audio');
      playSurahAudio(AppState.currentSurahIndex, true);
    });
  }

  // Audio Player Buttons
  const btnPlayPause = document.getElementById('btn-play-pause');
  if (btnPlayPause) btnPlayPause.addEventListener('click', togglePlayPause);

  const btnAudioPrev = document.getElementById('btn-audio-prev-surah');
  if (btnAudioPrev) {
    btnAudioPrev.addEventListener('click', () => {
      const prev = AppState.playingSurahIndex > 1 ? AppState.playingSurahIndex - 1 : 114;
      playSurahAudio(prev);
    });
  }

  const btnAudioNext = document.getElementById('btn-audio-next-surah');
  if (btnAudioNext) {
    btnAudioNext.addEventListener('click', () => {
      const next = AppState.playingSurahIndex < 114 ? AppState.playingSurahIndex + 1 : 1;
      playSurahAudio(next);
    });
  }

  const btnSeekBack = document.getElementById('btn-seek-backward');
  if (btnSeekBack) {
    btnSeekBack.addEventListener('click', () => {
      const audioEl = document.getElementById('global-audio-element');
      if (audioEl) audioEl.currentTime = Math.max(0, audioEl.currentTime - 10);
    });
  }

  const btnSeekFwd = document.getElementById('btn-seek-forward');
  if (btnSeekFwd) {
    btnSeekFwd.addEventListener('click', () => {
      const audioEl = document.getElementById('global-audio-element');
      if (audioEl) audioEl.currentTime = Math.min(audioEl.duration || 0, audioEl.currentTime + 10);
    });
  }

  // Timeline Slider
  const seekSlider = document.getElementById('audio-seek-slider');
  if (seekSlider) {
    seekSlider.addEventListener('input', (e) => {
      const audioEl = document.getElementById('global-audio-element');
      if (audioEl && audioEl.duration) {
        audioEl.currentTime = (parseFloat(e.target.value) / 100) * audioEl.duration;
      }
    });
  }

    // Sleep Timer Tools & Modals
  const btnOpenSleep = document.getElementById('btn-open-sleep-modal');
  if (btnOpenSleep) {
    btnOpenSleep.addEventListener('click', () => openModal('modal-sleep'));
  }

  document.querySelectorAll('.sleep-option-btn[data-minutes]').forEach(btn => {
    btn.addEventListener('click', () => {
      const mins = parseInt(btn.getAttribute('data-minutes'), 10);
      if (mins) startSleepTimer(mins);
    });
  });

  const btnCancelSleep = document.getElementById('btn-cancel-sleep-timer');
  if (btnCancelSleep) {
    btnCancelSleep.addEventListener('click', () => {
      cancelSleepTimer();
      showToast('تم إلغاء مؤقت النوم', '⏱️');
    });
  }

  // Custom Sleep Timer Input
  const btnSetCustomSleep = document.getElementById('btn-set-custom-sleep');
  const customSleepInput = document.getElementById('custom-sleep-input');
  if (btnSetCustomSleep && customSleepInput) {
    btnSetCustomSleep.addEventListener('click', () => {
      const val = parseInt(customSleepInput.value, 10);
      if (val && val > 0 && val <= 600) {
        startSleepTimer(val);
        customSleepInput.value = '';
      } else {
        showToast('يرجى كتابة عدد دقائق صحيح (بين ١ و ٦٠٠ دقيقة)', '⚠️');
      }
    });
  }

  // Playback Modes (Autoplay, Repeat, Shuffle)
  document.querySelectorAll('.mode-toggle-btn[data-mode], .compact-mode-btn[data-mode]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const mode = btn.getAttribute('data-mode');
      if (mode) setPlaybackMode(mode);
    });
  });

  const btnModeAutoplay = document.getElementById('btn-mode-autoplay');
  if (btnModeAutoplay) {
    btnModeAutoplay.addEventListener('click', () => setPlaybackMode('autoplay'));
  }
  const btnModeRepeat = document.getElementById('btn-mode-repeat');
  if (btnModeRepeat) {
    btnModeRepeat.addEventListener('click', () => setPlaybackMode('repeat'));
  }
  const btnModeShuffle = document.getElementById('btn-mode-shuffle');
  if (btnModeShuffle) {
    btnModeShuffle.addEventListener('click', () => setPlaybackMode('shuffle'));
  }

  // Reading Flipping / Scroll Mode (Horizontal / Vertical)
  const btnToggleScrollMode = document.getElementById('btn-toggle-scroll-mode');
  if (btnToggleScrollMode) {
    btnToggleScrollMode.addEventListener('click', toggleScrollMode);
  }

  // Reading Settings Modal Triggers
  const btnOpenReadingSettings = document.getElementById('btn-open-reading-settings');
  if (btnOpenReadingSettings) {
    btnOpenReadingSettings.addEventListener('click', () => {
      updateReadingSettingsUI();
      openModal('modal-reading-settings');
    });
  }

  const drawerNavReadingSettings = document.getElementById('drawer-nav-reading-settings');
  if (drawerNavReadingSettings) {
    drawerNavReadingSettings.addEventListener('click', () => {
      closeDrawer();
      updateReadingSettingsUI();
      openModal('modal-reading-settings');
    });
  }

  // Reading Settings Modal Segment Actions
  const btnSettingModeVert = document.getElementById('btn-setting-mode-vertical');
  if (btnSettingModeVert) {
    btnSettingModeVert.addEventListener('click', () => setReadingMode('vertical'));
  }

  const btnSettingModeHoriz = document.getElementById('btn-setting-mode-horizontal');
  if (btnSettingModeHoriz) {
    btnSettingModeHoriz.addEventListener('click', () => setReadingMode('horizontal'));
  }

  document.querySelectorAll('#setting-group-ayahs-per-page [data-count]').forEach(b => {
    b.addEventListener('click', () => {
      const cnt = b.getAttribute('data-count');
      if (cnt) setHorizontalAyahsPerPage(cnt);
    });
  });

  const btnSettingFontMinus = document.getElementById('btn-setting-font-minus');
  if (btnSettingFontMinus) {
    btnSettingFontMinus.addEventListener('click', () => {
      changeFontSize(-2);
      updateReadingSettingsUI();
    });
  }

  const btnSettingFontPlus = document.getElementById('btn-setting-font-plus');
  if (btnSettingFontPlus) {
    btnSettingFontPlus.addEventListener('click', () => {
      changeFontSize(2);
      updateReadingSettingsUI();
    });
  }

  document.querySelectorAll('[data-quran-font]').forEach(b => {
    b.addEventListener('click', () => applyQuranFont(b.getAttribute('data-quran-font')));
  });
  applyQuranFont(AppState.quranFont || 'amiri-quran', false);

  document.querySelectorAll('[data-gap]').forEach(b => {
    b.addEventListener('click', () => {
      const g = parseInt(b.getAttribute('data-gap'), 10);
      AppState.wordGapMode = g;
      applyGapMode(g);
      updateReadingSettingsUI();
      const names = ['ملتحم (مصحف ورقي)', 'متوازن', 'موسع'];
      showToast(`تباعد الكلمات: ${names[g]}`, '↔️');
    });
  });

  // Jump to Next Surah button (bottom card)
  const btnJumpNextSurah = document.getElementById('btn-jump-next-surah');
  if (btnJumpNextSurah) {
    btnJumpNextSurah.addEventListener('click', () => {
      if (AppState.currentSurahIndex < 114) {
        openMushafReader(AppState.currentSurahIndex + 1, 1);
      }
    });
  }

  // Reciters Search & Filter Bar
  const reciterSearchInput = document.getElementById('reciter-search-input');
  if (reciterSearchInput) {
    reciterSearchInput.addEventListener('input', (e) => {
      AppState.reciterSearchText = e.target.value;
      renderRecitersModalList();
    });
  }

  document.querySelectorAll('.filter-pill[data-filter]').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.filter-pill[data-filter]').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      AppState.reciterFilterRiwayah = pill.getAttribute('data-filter') || 'all';
      renderRecitersModalList();
    });
  });

  // Reciters Modal
  const btnOpenReciters = document.getElementById('btn-open-reciters-modal');
  if (btnOpenReciters) {
    btnOpenReciters.addEventListener('click', () => {
      openModal('modal-reciters');
      renderRecitersModalList();
    });
  }

  // Offline Download Button
  const btnDownloadSurah = document.getElementById('btn-download-surah-offline');
  if (btnDownloadSurah) {
    btnDownloadSurah.addEventListener('click', () => {
      openDownloadChoiceModal();
    });
  }

  // Download choice modal action buttons
  const btnActionCurrentSurah = document.getElementById('btn-action-download-current-surah');
  if (btnActionCurrentSurah) {
    btnActionCurrentSurah.addEventListener('click', () => {
      closeModal('modal-download-choice');
      downloadSurahOffline(AppState.playingSurahIndex);
    });
  }

  const btnActionFullQuran = document.getElementById('btn-action-download-full-quran');
  if (btnActionFullQuran) {
    btnActionFullQuran.addEventListener('click', () => {
      downloadFullQuranOffline();
    });
  }

  const btnAbortDownload = document.getElementById('btn-abort-download');
  if (btnAbortDownload) {
    btnAbortDownload.addEventListener('click', () => {
      if (downloadAbortController) {
        downloadAbortController.abort();
      }
    });
  }

  // Floating Mini-Player Controls
  const miniClickArea = document.getElementById('mini-player-click-area');
  if (miniClickArea) {
    miniClickArea.addEventListener('click', () => navigateTo('view-audio'));
  }

  const miniPlayPause = document.getElementById('mini-btn-play-pause');
  if (miniPlayPause) {
    miniPlayPause.addEventListener('click', (e) => {
      e.stopPropagation();
      togglePlayPause();
    });
  }

  const miniClose = document.getElementById('mini-btn-close');
  if (miniClose) {
    miniClose.addEventListener('click', (e) => {
      e.stopPropagation();
      const mini = document.getElementById('floating-mini-player');
      if (mini) mini.classList.remove('visible');
    });
  }

  // Favorites Tab Switching
  document.querySelectorAll('.tab-btn[data-tab]').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const targetTab = tab.getAttribute('data-tab');
      document.getElementById('fav-content-surahs').style.display = targetTab === 'fav-surahs' ? 'block' : 'none';
      document.getElementById('fav-content-ayahs').style.display = targetTab === 'fav-ayahs' ? 'block' : 'none';
      document.getElementById('fav-content-reciters').style.display = targetTab === 'fav-reciters' ? 'block' : 'none';
    });
  });

  // Modal Close Buttons
  document.querySelectorAll('.modal-close-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const modalId = btn.getAttribute('data-modal');
      if (modalId) closeModal(modalId);
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('open');
      }
    });
  });

  // HTML5 Audio Events
  const audioEl = document.getElementById('global-audio-element');
  if (audioEl) {
    audioEl.addEventListener('play', () => updatePlayPauseButtons(true));
    audioEl.addEventListener('pause', () => updatePlayPauseButtons(false));

    audioEl.addEventListener('timeupdate', () => {
      if (!audioEl.duration) return;
      const cur = audioEl.currentTime;
      const dur = audioEl.duration;

      const curLabel = document.getElementById('audio-current-time');
      const durLabel = document.getElementById('audio-duration-time');
      const slider = document.getElementById('audio-seek-slider');

      if (curLabel) curLabel.textContent = formatTime(cur);
      if (durLabel) durLabel.textContent = formatTime(dur);
      if (slider) slider.value = (cur / dur) * 100;
    });

    audioEl.addEventListener('ended', () => {
      handleAudioEnded();
    });

    audioEl.addEventListener('error', (e) => {
      console.warn('Audio element error:', e);
      updatePlayPauseButtons(false);
      if (audioEl.getAttribute('src')) {
        showToast('الملف الصوتي مش بيشتغل. تأكد من الإنترنت أو جرّب قارئ تاني', '⚠️');
      }
    });
  }

  // Network status indicator
  window.addEventListener('online', () => {
    const netLabel = document.getElementById('network-status-label');
    if (netLabel) netLabel.textContent = 'متصل بالإنترنت';
    showToast('أنت الآن متصل بالإنترنت', '🌐');
  });

  window.addEventListener('offline', () => {
    const netLabel = document.getElementById('network-status-label');
    if (netLabel) netLabel.textContent = 'غير متصل (أوفلاين)';
    showToast('أنت تعمل الآن في وضع عدم الاتصال (أوفلاين)', '📴');
  });

  if (!navigator.onLine) {
    const netLabel = document.getElementById('network-status-label');
    if (netLabel) netLabel.textContent = 'غير متصل (أوفلاين)';
  }
}

// Register Service Worker for Offline PWA
let deferredPwaPrompt = null;
function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    const doRegister = () => {
      navigator.serviceWorker.register('sw.js').then(reg => {
        console.log('Service Worker registered with scope:', reg.scope);
      }).catch(err => {
        console.warn('Service Worker registration failed:', err);
      });
    };
    // The load event may already have fired by the time this runs (module script + async data load)
    if (document.readyState === 'complete') doRegister();
    else window.addEventListener('load', doRegister);
  }

  // Handle Android PWA installation prompt
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPwaPrompt = e;
    const banner = document.getElementById('pwa-install-banner');
    if (banner) banner.style.display = 'flex';
  });

  const installBtn = document.getElementById('btn-pwa-install-action');
  const guideInstallBtn = document.getElementById('btn-trigger-pwa-install-guide');

  const triggerInstallFlow = async () => {
    if (deferredPwaPrompt) {
      deferredPwaPrompt.prompt();
      const choice = await deferredPwaPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        showToast('تم بدء تثبيت التطبيق على هاتفك بنجاح! 📱', '✅');
        const banner = document.getElementById('pwa-install-banner');
        if (banner) banner.style.display = 'none';
      }
      deferredPwaPrompt = null;
    } else {
      showToast('لتثبيت التطبيق على هاتفك: اضغط على خيارات المتصفح (⋮) ثم اختر "تثبيت التطبيق" أو "الإضافة للشاشة الرئيسية" 📱', 'ℹ️');
    }
  };

  if (installBtn) {
    installBtn.addEventListener('click', triggerInstallFlow);
  }
  if (guideInstallBtn) {
    guideInstallBtn.addEventListener('click', triggerInstallFlow);
  }
}

// ==========================================
// 17. BOOTSTRAP APPLICATION
// ==========================================
async function initApp() {
  console.log('Initializing المصحف المجمع application...');
  loadLocalData();
  setupEventListeners();
  renderQiraatGuide();
  updateHomeStats();
  updateContinueCard();

  // Load Reciters & Quran Data concurrently
  await Promise.all([
    loadRecitersData(),
    loadQuranXml()
  ]);

  registerServiceWorker();

  // If URL has a hash, route there
  const hash = window.location.hash.replace('#', '');
  if (hash && ALL_VIEWS.includes(`view-${hash}`)) {
    navigateTo(`view-${hash}`, false);
  } else {
    navigateTo('view-home', false);
  }
}

// Launch on DOMContentLoaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
