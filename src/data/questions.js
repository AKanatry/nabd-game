// Rich, fast-paced Arabic Q&A deck for couples
// Types:
//  - 'who'   : Who's more likely? (auto-fills Player 1 vs Player 2)
//  - 'duo'   : Quick 2-choice match (see if you share the same taste)
//  - 'quiz'  : 4-choice mind-reading / preference match
//  - 'open'  : Short rapid-fire text answer (max 80 chars) + partner heart vote

export const PACKS = [
  { id: 'mix', title: 'كوكتيل سريع', desc: 'رومانسي + ضحك + صراحة', icon: 'sparkles' },
  { id: 'romantic', title: 'رومانسي ودافئ', desc: 'مشاعر وتفاصيل بينكم', icon: 'heart' },
  { id: 'fun', title: 'ضحك ومواقف', desc: 'مين أكثر؟ وخيارات سريعة', icon: 'flame' },
  { id: 'deep', title: 'صراحة وجرأة', desc: 'أسئلة تكشف اللي بالقلب', icon: 'zap' },
];

export const MODE_LABELS = {
  who: 'مين أكثر؟',
  duo: 'تطابق سريع',
  quiz: 'اقرأ أفكاري',
  open: 'صراحة سريعة',
};

export const QUESTIONS = [
  // --- WHO'S MORE LIKELY (who) ---
  { id: 'w1', pack: 'fun', type: 'who', text: 'مين يعتذر أول لما يصير زعل بسيط؟' },
  { id: 'w2', pack: 'fun', type: 'who', text: 'مين يتأخر دايماً وهو يجهز قبل الطلعة؟' },
  { id: 'w3', pack: 'romantic', type: 'who', text: 'مين يغار أكثر بس يحاول يخبيها؟' },
  { id: 'w4', pack: 'fun', type: 'who', text: 'مين يضحك باللحظات الجدية وما يقدر يمسك نفسه؟' },
  { id: 'w5', pack: 'romantic', type: 'who', text: 'مين يشتاق أسرع إذا غاب الثاني كم ساعة؟' },
  { id: 'w6', pack: 'fun', type: 'who', text: 'مين ياكل من صحن الثاني بعد ما يقول "مو جوعان"؟' },
  { id: 'w7', pack: 'romantic', type: 'who', text: 'مين رومانسي أكثر بالمفاجآت والهدايا؟' },
  { id: 'w8', pack: 'fun', type: 'who', text: 'مين ينام أول وهو يتابع فيلم مع الثاني؟' },
  { id: 'w9', pack: 'deep', type: 'who', text: 'مين عنيد أكثر لما يقتنع برأيه؟' },
  { id: 'w10', pack: 'romantic', type: 'who', text: 'مين يحفظ التواريخ والتفاصيل الصغيرة بدون ما ينسى؟' },
  { id: 'w11', pack: 'fun', type: 'who', text: 'مين يصرف فلوس أسرع في طلعة وحدة؟' },
  { id: 'w12', pack: 'deep', type: 'who', text: 'مين يكشف مشاعره بعيونه قبل ما يتكلم؟' },
  { id: 'w13', pack: 'fun', type: 'who', text: 'مين يختار الفيلم بنص ساعة وبعدها يغيّره؟' },
  { id: 'w14', pack: 'romantic', type: 'who', text: 'مين يكتب رسائل أطول وألطف فجأة؟' },
  { id: 'w15', pack: 'deep', type: 'who', text: 'مين أهدأ وقت التوتر والمواقف الصعبة؟' },
  { id: 'w16', pack: 'fun', type: 'who', text: 'مين يتكلم أكثر في مكالمة نص الليل؟' },

  // --- QUICK DUO MATCH (duo) ---
  {
    id: 'd1',
    pack: 'romantic',
    type: 'duo',
    text: 'موعدنا الليلة — شو تختار؟',
    options: ['سهرة هادية بالبيت مع فيلم', 'طلعة فجائية بالسيارة وقهوة'],
  },
  {
    id: 'd2',
    pack: 'fun',
    type: 'duo',
    text: 'وقت الجوع نص الليل، أي فريق أنتم؟',
    options: ['برجر وبطاطس ساخنة', 'شاورما أو سناكات خفيفة'],
  },
  {
    id: 'd3',
    pack: 'romantic',
    type: 'duo',
    text: 'أحلى هدية توصل فجأة بدون مناسبة:',
    options: ['رسالة مكتوبة بخط اليد وورد', 'مفاجأة طلعة أو سفره سريعة'],
  },
  {
    id: 'd4',
    pack: 'fun',
    type: 'duo',
    text: 'لو سافرنا بكرة سوا، الوجهة:',
    options: ['شاطئ وبحر وغروب هادي', 'مدينة أضواء ومقاهي وتمشية'],
  },
  {
    id: 'd5',
    pack: 'deep',
    type: 'duo',
    text: 'وقت الخلاف، شو الأفضل بينكم؟',
    options: ['نحل الموضوع فوراً قبل النوم', 'ناخذ ساعة هدوء بعدين نتكلم'],
  },
  {
    id: 'd6',
    pack: 'romantic',
    type: 'duo',
    text: 'أكثر وقت تحبون تتكلمون فيه:',
    options: ['صباحاً مع أول قهوة', 'آخر الليل والكل نايم'],
  },
  {
    id: 'd7',
    pack: 'fun',
    type: 'duo',
    text: 'نوع السهرة المثالي بالويكند:',
    options: ['ألعاب وتحديات وضحك', 'هدوء وموسيقى وسوالف عميقة'],
  },
  {
    id: 'd8',
    pack: 'romantic',
    type: 'duo',
    text: 'التعبير اللي يذوّب القلب أكثر:',
    options: ['كلام حلو واضح وصريح', 'أفعال واهتمام بدون كلام'],
  },
  {
    id: 'd9',
    pack: 'deep',
    type: 'duo',
    text: 'لو تقدرون تشوفون لحظة سوا:',
    options: ['نرجع لأول لقاء بيننا', 'نشوف أنفسنا بعد 5 سنوات'],
  },
  {
    id: 'd10',
    pack: 'fun',
    type: 'duo',
    text: 'بالصيف والحر، شو تفضلون؟',
    options: ['مكيف وبطانية ومسلسل', 'طلعة مسائية وآيس كريم'],
  },
  {
    id: 'd11',
    pack: 'romantic',
    type: 'duo',
    text: 'الصورة اللي تحبونها أكثر مع بعض:',
    options: ['صورة عفوية وإحنا نضحك', 'صورة أنيقة بمكان مرتب'],
  },
  {
    id: 'd12',
    pack: 'deep',
    type: 'duo',
    text: 'تفضلون الحياة مع بعض تكون:',
    options: ['مليانة مغامرات وتجارب جديدة', 'مليانة استقرار وروتين دافئ'],
  },

  // --- 4-CHOICE QUIZ (quiz) ---
  {
    id: 'q1',
    pack: 'romantic',
    type: 'quiz',
    text: 'أسرع شي يروّق المزاج بعد يوم طويل؟',
    options: ['مكالمة صوتية دافية', 'أكلة مفضلة فجأة', 'حضن وهدوء بدون كلام', 'ضحكة وميمز تغيّر الجو'],
  },
  {
    id: 'q2',
    pack: 'fun',
    type: 'quiz',
    text: 'لو ربحنا مبلغ حلو اليوم، أول شي نسويه؟',
    options: ['نحجز تذكرة سفر فوراً', 'عشاء فخم ونحتفل', 'نشتري شي نحلم فيه من زمان', 'نخبيها لمشروعنا المستقبلي'],
  },
  {
    id: 'q3',
    pack: 'deep',
    type: 'quiz',
    text: 'أهم صفة تخلي العلاقة قوية دايماً؟',
    options: ['الصراحة التامة', 'الاهتمام بالتفاصيل', 'روح الدعابة والضحك', 'الأمان والدعم وقت التعب'],
  },
  {
    id: 'q4',
    pack: 'romantic',
    type: 'quiz',
    text: 'أكثر شي يخلي القلب يدق أسرع؟',
    options: ['نظرة طويلة فجأة', 'رسالة "افتقدتك" بنص اليوم', 'مدح على تفصيلة صغيرة', 'تذكر شي قلته من زمان'],
  },
  {
    id: 'q5',
    pack: 'fun',
    type: 'quiz',
    text: 'لو بنسوي تحدي بالمطبخ الليلة، نطبخ:',
    options: ['باستا إيطالية', 'بيتزا من الصفر', 'حلى وشوكولاتة', 'نطلب دليفري ونريح راسنا'],
  },
  {
    id: 'q6',
    pack: 'deep',
    type: 'quiz',
    text: 'أي لحظة تحس فيها بأكبر راحة مع شريكك؟',
    options: ['وقت السوالف الطويلة', 'وقت الصمت المريح سوا', 'وقت الضحك الهستيري', 'وقت التخطيط للمستقبل'],
  },
  {
    id: 'q7',
    pack: 'fun',
    type: 'quiz',
    text: 'مشروبنا الرسمي وقت السهرة:',
    options: ['قهوة مختصة أو لاتيه', 'شاي بالنعناع', 'عصير بارد أو موهيتو', 'هوت شوكليت'],
  },
  {
    id: 'q8',
    pack: 'romantic',
    type: 'quiz',
    text: 'أحلى طريقة نقضي فيها يوم إجازة كامل:',
    options: ['فطور متأخر وتمشية', 'رحلة ليوم واحد برا المدينة', 'يوم بالبيت ألعاب وأفلام', 'تسوق وكافيه جديد'],
  },

  // --- RAPID OPEN PROMPTS (open) ---
  {
    id: 'o1',
    pack: 'romantic',
    type: 'open',
    text: 'بكلمة أو جملة قصيرة: أكثر شي يعجبك بشريكك؟',
    placeholder: 'اكتب اللي بقلبك بسرعة...',
  },
  {
    id: 'o2',
    pack: 'fun',
    type: 'open',
    text: 'أغرب أو أضحك موقف صار بينكم وما تنسونه؟',
    placeholder: 'موقف يضحكك كل ما تتذكره...',
  },
  {
    id: 'o3',
    pack: 'deep',
    type: 'open',
    text: 'أمنية وحدة تتمنى تحققونها سوا هالسنة؟',
    placeholder: 'اكتب الأمنية...',
  },
  {
    id: 'o4',
    pack: 'romantic',
    type: 'open',
    text: 'لو بتعطي شريكك لقب دلع جديد اليوم، شو بيكون؟',
    placeholder: 'اللقب الجديد...',
  },
  {
    id: 'o5',
    pack: 'deep',
    type: 'open',
    text: 'متى آخر مرة ابتسمت بس لأنك تذكرت شريكك؟',
    placeholder: 'اكتب اللحظة...',
  },
  {
    id: 'o6',
    pack: 'fun',
    type: 'open',
    text: 'أول مكان لازم نروح له بأقرب فرصة؟',
    placeholder: 'المكان اللي ببالك...',
  },
  {
    id: 'o7',
    pack: 'deep',
    type: 'open',
    text: 'شي بسيط يسويه شريكك ويغيّر يومك للأفضل؟',
    placeholder: 'التفصيلة الحلوة...',
  },
  {
    id: 'o8',
    pack: 'romantic',
    type: 'open',
    text: 'وعد سريع تعطيه لشريكك الحين:',
    placeholder: 'أعدك إننا...',
  },
];

export function buildDeck(packId, count = 10) {
  let pool = packId === 'mix'
    ? [...QUESTIONS]
    : QUESTIONS.filter((q) => q.pack === packId);

  // If a specific pack has fewer than requested count, supplement from mix
  if (pool.length < count) {
    const rest = QUESTIONS.filter((q) => q.pack !== packId);
    pool = [...pool, ...shuffle(rest)];
  }

  const shuffled = shuffle(pool);
  // Balance variety: keep at most 2 open prompts in a fast 8-12 round game
  const picked = [];
  let openCount = 0;
  for (const q of shuffled) {
    if (picked.length >= count) break;
    if (q.type === 'open') {
      if (openCount >= 2) continue;
      openCount++;
    }
    picked.push({ ...q });
  }
  return picked;
}

export function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function getCoupleTitle(percent) {
  if (percent >= 88) return { title: 'توأم الروح', badge: 'توافق خرافي!' };
  if (percent >= 70) return { title: 'نبض واحد', badge: 'تفاهم عالي جداً' };
  if (percent >= 50) return { title: 'شرارة وضحك', badge: 'كيمياء حلوة وممتعة' };
  return { title: 'أضداد تتجاذب', badge: 'اختلافكم هو اللي محليكم' };
}
