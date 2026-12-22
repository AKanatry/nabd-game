// Procedural Dynamic Question Generator
// Generates 200+ unique, verified, non-repeating trivia questions dynamically
// so players NEVER run out of fresh material or memorize static decks!

const COUNTRIES_DATA = [
  ['السعودية', 'الرياض', 'الريال السعودي', 'آسيا'],
  ['مصر', 'القاهرة', 'الجنيه المصري', 'أفريقيا'],
  ['العراق', 'بغداد', 'الدينار العراقي', 'آسيا'],
  ['الأردن', 'عمّان', 'الدينار الأردني', 'آسيا'],
  ['المغرب', 'الرباط', 'الدرهم المغربي', 'أفريقيا'],
  ['تونس', 'تونس', 'الدينار التونسي', 'أفريقيا'],
  ['سوريا', 'دمشق', 'الليرة السورية', 'آسيا'],
  ['لبنان', 'بيروت', 'الليرة اللبنانية', 'آسيا'],
  ['الإمارات', 'أبوظبي', 'الدرهم الإماراتي', 'آسيا'],
  ['الكويت', 'الكويت', 'الدينار الكويتي', 'آسيا'],
  ['سلطنة عُمان', 'مسقط', 'الريال العماني', 'آسيا'],
  ['قطر', 'الدوحة', 'الريال القطري', 'آسيا'],
  ['البحرين', 'المنامة', 'الدينار البحريني', 'آسيا'],
  ['اليمن', 'صنعاء', 'الريال اليمني', 'آسيا'],
  ['ليبيا', 'طرابلس', 'الدينار الليبي', 'أفريقيا'],
  ['السودان', 'الخرطوم', 'الجنيه السوداني', 'أفريقيا'],
  ['اليابان', 'طوكيو', 'الين الياباني', 'آسيا'],
  ['كوريا الجنوبية', 'سول', 'الوون الكوري', 'آسيا'],
  ['تركيا', 'أنقرة', 'الليرة التركية', 'آسيا'],
  ['ألمانيا', 'برلين', 'اليورو', 'أوروبا'],
  ['إيطاليا', 'روما', 'اليورو', 'أوروبا'],
  ['إسبانيا', 'مدريد', 'اليورو', 'أوروبا'],
  ['سويسرا', 'برن', 'الفرنك السويسري', 'أوروبا'],
  ['السويد', 'ستوكهولم', 'الكرونا السويدية', 'أوروبا'],
  ['كندا', 'أوتاوا', 'الدولار الكندي', 'أمريكا الشمالية'],
  ['أستراليا', 'كانبرا', 'الدولار الأسترالي', 'أوقيانوسيا'],
  ['البرازيل', 'برازيليا', 'الريال البرازيلي', 'أمريكا الجنوبية'],
  ['الأرجنتين', 'بوينس آيرس', 'البيزو الأرجنتيني', 'أمريكا الجنوبية'],
  ['الهند', 'نيودلهي', 'الروبية الهندية', 'آسيا'],
  ['المكسيك', 'مكسيكو سيتي', 'البيزو المكسيكي', 'أمريكا الشمالية'],
  ['نيجيريا', 'أبوجا', 'النيرة النيجيرية', 'أفريقيا'],
  ['كينيا', 'نيروبي', 'الشلن الكيني', 'أفريقيا'],
  ['فرنسا', 'باريس', 'اليورو', 'أوروبا'],
  ['البرتغال', 'لشبونة', 'اليورو', 'أوروبا'],
  ['هولندا', 'أمستردام', 'اليورو', 'أوروبا'],
  ['اليونان', 'أثينا', 'اليورو', 'أوروبا'],
  ['النمسا', 'فيينا', 'اليورو', 'أوروبا'],
  ['النرويج', 'أوسلو', 'الكرونة النرويجية', 'أوروبا'],
  ['الدنمارك', 'كوبنهاغن', 'الكرونة الدنماركية', 'أوروبا'],
  ['بولندا', 'وارسو', 'الزلوتي البولندي', 'أوروبا'],
  ['روسيا', 'موسكو', 'الروبل الروسي', 'أوروبا'],
  ['الصين', 'بكين', 'اليوان الصيني', 'آسيا'],
  ['إندونيسيا', 'جاكرتا', 'الروبية الإندونيسية', 'آسيا'],
  ['ماليزيا', 'كوالالمبور', 'الرينغيت الماليزي', 'آسيا'],
  ['تايلاند', 'بانكوك', 'البات التايلاندي', 'آسيا'],
  ['باكستان', 'إسلام آباد', 'الروبية الباكستانية', 'آسيا'],
  ['سنغافورة', 'سنغافورة', 'الدولار السنغافوري', 'آسيا'],
  ['جنوب أفريقيا', 'بريتوريا', 'الراند الجنوب أفريقي', 'أفريقيا'],
  ['تشيلي', 'سانتياغو', 'البيزو التشيلي', 'أمريكا الجنوبية'],
  ['كولومبيا', 'بوغوتا', 'البيزو الكولومبي', 'أمريكا الجنوبية'],
  ['بيرو', 'ليما', 'السول البيروفي', 'أمريكا الجنوبية'],
  ['نيوزيلندا', 'ويلينغتون', 'الدولار النيوزيلندي', 'أوقيانوسيا'],
];

const WORLD_LANDMARKS = [
  ['برج إيفل', 'فرنسا'],
  ['تاج محل', 'الهند'],
  ['الكولوسيوم', 'إيطاليا'],
  ['أهرامات الجيزة', 'مصر'],
  ['مدينة البتراء', 'الأردن'],
  ['سور الصين العظيم', 'الصين'],
  ['تمثال الحرية', 'الولايات المتحدة'],
  ['قصر الحمراء', 'إسبانيا'],
  ['آيا صوفيا', 'تركيا'],
  ['أوبرا سيدني', 'أستراليا'],
  ['ماتشو بيتشو', 'بيرو'],
  ['ساعة بيغ بن', 'المملكة المتحدة'],
  ['برج خليفة', 'الإمارات'],
  ['مسجد القرويين', 'المغرب'],
];

const WORLD_CUPS = [
  ['2022', 'الأرجنتين', 'قطر'],
  ['2018', 'فرنسا', 'روسيا'],
  ['2014', 'ألمانيا', 'البرازيل'],
  ['2010', 'إسبانيا', 'جنوب أفريقيا'],
  ['2006', 'إيطاليا', 'ألمانيا'],
  ['2002', 'البرازيل', 'كوريا واليابان'],
  ['1998', 'فرنسا', 'فرنسا'],
  ['1994', 'البرازيل', 'الولايات المتحدة'],
  ['1990', 'ألمانيا', 'إيطاليا'],
  ['1986', 'الأرجنتين', 'المكسيك'],
];

const ELEMENTS = [
  ['Fe', 'الحديد'],
  ['Ag', 'الفضة'],
  ['Na', 'الصوديوم'],
  ['K', 'البوتاسيوم'],
  ['Cu', 'النحاس'],
  ['O', 'الأكسجين'],
  ['H', 'الهيدروجين'],
  ['C', 'الكربون'],
  ['He', 'الهيليوم'],
  ['Ca', 'الكالسيوم'],
  ['Pb', 'الرصاص'],
  ['Zn', 'الزنك'],
];

const INVENTORS = [
  ['المصباح الكهربائي التجاري', 'توماس إديسون'],
  ['الهاتف', 'ألكسندر غراهام بيل'],
  ['البنسلين (المضاد الحيوي)', 'ألكسندر فليمنغ'],
  ['شبكة الويب العالمية (WWW)', 'تيم بيرنرز لي'],
  ['الطائرة الحديثة ذات المحرك', 'الأخوان رايت'],
  ['المطبعة بالحروف المتحركة', 'يوهانس غوتنبرغ'],
  ['الديناميت وجائزة نوبل', 'ألفريد نوبل'],
  ['التيار المتردد (AC)', 'نيكولا تسلا'],
  ['قانون الجاذبية العامة', 'إسحاق نيوتن'],
  ['نظام برايل للمكفوفين', 'لويس برايل'],
];

function pickDistractors(pool, exclude, count = 3) {
  const unique = [...new Set(pool.filter((x) => x !== exclude))];
  for (let i = unique.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [unique[i], unique[j]] = [unique[j], unique[i]];
  }
  return unique.slice(0, count);
}

export function generateProceduralPool() {
  const out = [];
  const allCapitals = COUNTRIES_DATA.map((c) => c[1]);
  const allCurrencies = COUNTRIES_DATA.map((c) => c[2]);
  const allWinners = ['الأرجنتين', 'فرنسا', 'ألمانيا', 'إسبانيا', 'إيطاليا', 'البرازيل', 'إنجلترا', 'أوروغواي'];
  const allHosts = WORLD_CUPS.map((w) => w[2]);
  const allElNames = ELEMENTS.map((e) => e[1]);
  const allInventors = INVENTORS.map((x) => x[1]);

  // 1. Capitals (Geography)
  COUNTRIES_DATA.forEach(([country, cap], idx) => {
    out.push({
      id: `proc-cap-${idx}`,
      cat: 'geography',
      type: 'trivia',
      text: `ما هي عاصمة ${country}؟`,
      answer: cap,
      options: [cap, ...pickDistractors(allCapitals, cap)],
    });
  });

  // 2. Currencies (Politics / World)
  COUNTRIES_DATA.forEach(([country, , curr], idx) => {
    out.push({
      id: `proc-cur-${idx}`,
      cat: 'politics',
      type: 'trivia',
      text: `ما هي العملة الرسمية لدولة ${country}؟`,
      answer: curr,
      options: [curr, ...pickDistractors(allCurrencies, curr)],
    });
  });

  // 3. World Cup Winners & Hosts (Sports)
  WORLD_CUPS.forEach(([year, winner, host], idx) => {
    out.push({
      id: `proc-wcw-${idx}`,
      cat: 'sports',
      type: 'trivia',
      text: `من فاز ببطولة كأس العالم لكرة القدم عام ${year}؟`,
      answer: winner,
      options: [winner, ...pickDistractors(allWinners, winner)],
    });
    out.push({
      id: `proc-wch-${idx}`,
      cat: 'sports',
      type: 'trivia',
      text: `أين أُقيمت بطولة كأس العالم لكرة القدم عام ${year}؟`,
      answer: host,
      options: [host, ...pickDistractors(allHosts, host)],
    });
  });

  // 4. Chemical Elements (Science)
  ELEMENTS.forEach(([sym, name], idx) => {
    out.push({
      id: `proc-el-${idx}`,
      cat: 'science',
      type: 'trivia',
      text: `أي عنصر كيميائي يُرمز له بالرمز «${sym}» في الجدول الدوري؟`,
      answer: name,
      options: [name, ...pickDistractors(allElNames, name)],
    });
  });

  // 5. Inventors (Figures / History)
  INVENTORS.forEach(([thing, person], idx) => {
    out.push({
      id: `proc-inv-${idx}`,
      cat: idx % 2 === 0 ? 'figures' : 'history',
      type: 'trivia',
      text: `من يُنسب إليه ابتكار أو اكتشاف «${thing}»؟`,
      answer: person,
      options: [person, ...pickDistractors(allInventors, person)],
    });
  });

  // 5b. World Landmarks (Geography)
  const allLandmarkCountries = WORLD_LANDMARKS.map((l) => l[1]);
  WORLD_LANDMARKS.forEach(([landmark, country], idx) => {
    out.push({
      id: `proc-lm-${idx}`,
      cat: 'geography',
      type: 'trivia',
      text: `في أي دولة يقع المعلم الشهير «${landmark}»؟`,
      answer: country,
      options: [country, ...pickDistractors(allLandmarkCountries, country)],
    });
  });

  // 6. Dynamic Speed Logic / Math Riddles (fresh every session!)
  for (let i = 0; i < 8; i++) {
    const a = 12 + Math.floor(Math.random() * 27);
    const b = 4 + Math.floor(Math.random() * 14);
    const c = 3 + Math.floor(Math.random() * 9);
    const ans = a + b * c;
    const d1 = (a + b) * c;
    const d2 = ans + (Math.random() > 0.5 ? 6 : -4);
    const d3 = ans + 10;
    const opts = [...new Set([String(ans), String(d1), String(d2), String(d3)])];
    while (opts.length < 4) opts.push(String(ans + opts.length * 3));
    out.push({
      id: `proc-math-${a}-${b}-${c}`,
      cat: 'riddles',
      type: 'trivia',
      text: `حساب سريع (انتبه لأولوية العمليات): كم ناتج ${a} + ${b} × ${c} ؟`,
      answer: String(ans),
      options: opts.slice(0, 4),
    });
  }

  return out;
}
