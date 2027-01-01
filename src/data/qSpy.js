// Secret Words & Locations Bank for «لعبة الجاسوس / الدخيل» (Imposter Mode)
// 100% family-friendly, rich Arabic words across 6 fun categories!

import { sessionMemory } from '../engine/sessionMemory.js';

export const SPY_CATEGORIES = [
  { id: 'spy_all', title: 'شامل ومفاجئ', icon: 'sparkles' },
  { id: 'places', title: 'أماكن ومواقع', icon: 'compass' },
  { id: 'food', title: 'أكلات ومشروبات', icon: 'flame' },
  { id: 'jobs', title: 'مهن ووظائف', icon: 'award' },
  { id: 'animals', title: 'حيوانات', icon: 'smile' },
  { id: 'objects', title: 'أشياء يومية', icon: 'cpu' },
  { id: 'countries', title: 'دول ومدن', icon: 'globe' },
];

export const SPY_WORDS = {
  places: [
    'المطار', 'المستشفى', 'المكتبة', 'الشاطئ', 'المطعم', 'السينما', 'الملعب', 'المتحف',
    'الفندق', 'السوق الشعبي', 'المدرسة', 'الجامعة', 'محطة القطار', 'حديقة الحيوان', 'المخبز',
    'الصيدلية', 'النادي الرياضي', 'الصحراء', 'الميناء', 'الملاهي', 'محطة البنزين', 'البنك',
    'المسجد', 'القلعة الأثرية', 'المصعد', 'القطار السريع', 'السفينة السياحية', 'المخيم الجبلي',
    'المطبخ', 'السطح', 'المزرعة', 'البقالة', 'صالون الحلاقة', 'محل الألعاب', 'المسبح', 'برج المراقبة', 'مكتب البريد', 'المحكمة', 'مركز الشرطة', 'الكافيه',
  ],
  food: [
    'الشاورما', 'الكبسة', 'المنسف', 'البيتزا', 'البرجر', 'الفلافل', 'الحمص', 'الكنافة',
    'البقلاوة', 'الكشري', 'الكسكس', 'التبولة', 'المقلوبة', 'ورق العنب', 'السوشي', 'المعكرونة',
    'القهوة العربية', 'الشاي بالنعناع', 'الآيس كريم', 'البطاطس المقلية', 'الدونات', 'العسل',
    'التمر', 'المانجو', 'البطيخ', 'الفشار', 'الكرواسون', 'الشوكولاتة الساخنة',
    'المندي', 'المسخن', 'الملوخية', 'المحشي', 'الفتة', 'الكبة', 'الشكشوكة', 'اللبنة', 'الزعتر', 'القطايف', 'المهلبية', 'عصير الليمون',
  ],
  jobs: [
    'الطبيب', 'الطيار', 'المهندس', 'المعلم', 'رجل الإطفاء', 'الشيف (الطباخ)', 'المصور', 'الصحفي',
    'المحامي', 'رائد الفضاء', 'المبرمج', 'النجار', 'الصياد', 'المزارع', 'القبطان', 'المذيع',
    'الحلاق', 'طبيب الأسنان', 'حكم المباراة', 'مدرب كرة القدم', 'الرسام', 'المترجم', 'الخباز',
    'الصيدلاني', 'الممرض', 'الشرطي', 'السباك', 'الكهربائي', 'الخياط', 'البائع', 'سائق التاكسي', 'المصمم', 'المحاسب',
  ],
  animals: [
    'الأسد', 'الفيل', 'الزرافة', 'الجمل', 'الفهد', 'الحصان', 'الدولفين', 'الحوت الأزرق',
    'الأخطبوط', 'البطريق', 'النعامة', 'الببغاء', 'الصقر', 'الكنغر', 'الباندا', 'السلحفاة',
    'القنفذ', 'الحرباء', 'النحلة', 'الفراشة', 'الذئب', 'الثعلب', 'الغزال', 'التمساح',
    'القرد', 'الأرنب',
  ],
  objects: [
    'الجوال', 'ساعة اليد', 'المظلة', 'النظارة الشمسية', 'المفتاح', 'المرآة', 'الوسادة', 'الكاميرا',
    'السماعات', 'الشاحن', 'الحقيبة', 'الكتاب', 'القلم', 'البوصلة', 'المصباح', 'الدراجة',
    'السيارة', 'التلفاز', 'الثلاجة', 'المكيف', 'لوحة المفاتيح', 'المسطرة', 'المنشفة', 'الكرة',
    'المكنسة', 'الغسالة', 'جهاز التحكم', 'فرشاة الأسنان', 'المقص', 'المنبه', 'البطانية', 'الإبريق',
  ],
  countries: [
    'السعودية', 'مصر', 'الإمارات', 'الأردن', 'المغرب', 'تونس', 'الجزائر', 'قطر',
    'الكويت', 'عُمان', 'فلسطين', 'سوريا', 'لبنان', 'العراق', 'اليمن', 'السودان',
    'اليابان', 'تركيا', 'إيطاليا', 'فرنسا', 'إسبانيا', 'البرازيل', 'بريطانيا', 'سويسرا',
    'عمان', 'البحرين', 'ليبيا', 'كندا',
  ],
};

export const SPY_HINTS_QUESTIONS = [
  'هل تزور هذا المكان أو تستخدم هذا الشيء أسبوعياً؟',
  'ما أول لون أو إحساس يخطر ببالك عند سماعه؟',
  'هل يرتبط عادةً بالصيف أم الشتاء أم كل الأوقات؟',
  'هل يحتاج مالاً كثيراً أم متاح للجميع؟',
  'لو وصفته بكلمة واحدة فقط بدون ما تفضحه، شو تقول؟',
  'هل يفضله الكبار أكثر أم الأطفال أم الجميع؟',
];

const CAT_LABELS = Object.fromEntries(SPY_CATEGORIES.map((c) => [c.id, c.title]));

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle(arr) {
  const c = [...arr];
  for (let i = c.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c;
}

export function createSpyRound(players, categoryId = 'spy_all', spyCount = 1) {
  const catKeys = Object.keys(SPY_WORDS);
  const chosenCat = categoryId !== 'spy_all' && SPY_WORDS[categoryId]
    ? categoryId
    : pickRandom(catKeys);
  const wordsPool = SPY_WORDS[chosenCat];
  const wordObjs = wordsPool.map((w) => ({ id: `spy-${chosenCat}-${w}`, word: w }));
  const { unseen } = sessionMemory.getUnseenFirst(wordObjs);
  const pickPool = unseen.length ? unseen : wordObjs;
  const chosenObj = pickRandom(pickPool);
  const secretWord = chosenObj.word;
  sessionMemory.markSeen([chosenObj.id]);

  // Build 6 guess options (secret word + 5 decoys from same category) for Spy's Last Chance!
  const decoys = shuffle(wordsPool.filter((w) => w !== secretWord)).slice(0, 5);
  const guessOptions = shuffle([secretWord, ...decoys]);

  const maxSpies = players.length >= 5 ? Math.min(2, Math.max(1, spyCount)) : 1;
  const shuffledIds = shuffle(players.map((p) => p.id));
  const spyIds = shuffledIds.slice(0, maxSpies);

  return {
    categoryId: chosenCat,
    categoryLabel: CAT_LABELS[chosenCat] || 'عام',
    secretWord,
    spyIds,
    guessOptions,
    starterQuestion: pickRandom(SPY_HINTS_QUESTIONS),
  };
}
