// Dedicated Rapid-Fire Buzzer Trivia Bank — 90 crisp, short-read questions built for split-second buzzer duels
import { sessionMemory } from '../engine/sessionMemory.js';
import { shuffleOptionsSmart } from './categories.js';

export const BUZZER_QUESTIONS = [
  { id: 'bz-01', cat: 'geography', diff: 'easy', text: 'ما عاصمة اليابان؟', answer: 'طوكيو', options: ['طوكيو', 'كيوتو', 'أوساكا', 'سيول'] },
  { id: 'bz-02', cat: 'science', diff: 'easy', text: 'ما الكوكب الأقرب إلى الشمس؟', answer: 'عطارد', options: ['عطارد', 'الزهرة', 'المريخ', 'المشتري'] },
  { id: 'bz-03', cat: 'sports', diff: 'easy', text: 'كم عدد لاعبي فريق كرة القدم داخل الملعب؟', answer: '11 لاعباً', options: ['11 لاعباً', '10 لاعبين', '9 لاعبين', '12 لاعباً'] },
  { id: 'bz-04', cat: 'science', diff: 'easy', text: 'ما الرمز الكيميائي للذهب؟', answer: 'Au', options: ['Au', 'Ag', 'Fe', 'Gd'] },
  { id: 'bz-05', cat: 'geography', diff: 'easy', text: 'ما أطول نهر في العالم؟', answer: 'نهر النيل', options: ['نهر النيل', 'نهر الأمازون', 'نهر الفرات', 'نهر الدانوب'] },
  { id: 'bz-06', cat: 'religion', diff: 'easy', text: 'ما أطول سورة في القرآن الكريم؟', answer: 'سورة البقرة', options: ['سورة البقرة', 'سورة آل عمران', 'سورة النساء', 'سورة الأعراف'] },
  { id: 'bz-07', cat: 'sports', diff: 'easy', text: 'أي منتخب فاز بكأس العالم 2022 في قطر؟', answer: 'الأرجنتين', options: ['الأرجنتين', 'فرنسا', 'البرازيل', 'كرواتيا'] },
  { id: 'bz-08', cat: 'science', diff: 'easy', text: 'كم عدد أضلاع الشكل السداسي؟', answer: '6 أضلاع', options: ['6 أضلاع', '5 أضلاع', '7 أضلاع', '8 أضلاع'] },
  { id: 'bz-09', cat: 'geography', diff: 'easy', text: 'في أي قارة تقع دولة البرازيل؟', answer: 'أمريكا الجنوبية', options: ['أمريكا الجنوبية', 'أمريكا الشمالية', 'أفريقيا', 'أوروبا'] },
  { id: 'bz-10', cat: 'science', diff: 'easy', text: 'ما أسرع حيوان بري في العالم؟', answer: 'الفهد', options: ['الفهد', 'الأسد', 'النمر', 'الغزال'] },
  { id: 'bz-11', cat: 'history', diff: 'easy', text: 'أين تقع أهرامات الجيزة؟', answer: 'مصر', options: ['مصر', 'السودان', 'المكسيك', 'الأردن'] },
  { id: 'bz-12', cat: 'science', diff: 'easy', text: 'ما الغاز الأكثر وفرة في الغلاف الجوي؟', answer: 'النيتروجين', options: ['النيتروجين', 'الأكسجين', 'الهيدروجين', 'الأرجون'] },
  { id: 'bz-13', cat: 'geography', diff: 'easy', text: 'ما أكبر محيط على وجه الأرض؟', answer: 'المحيط الهادئ', options: ['المحيط الهادئ', 'المحيط الأطلسي', 'المحيط الهندي', 'المحيط المتجمد'] },
  { id: 'bz-14', cat: 'religion', diff: 'easy', text: 'كم عدد أركان الإسلام؟', answer: '5 أركان', options: ['5 أركان', '6 أركان', '4 أركان', '7 أركان'] },
  { id: 'bz-15', cat: 'sports', diff: 'easy', text: 'في أي رياضة يُستخدم مصطلح "ضربة جزاء"؟', answer: 'كرة القدم', options: ['كرة القدم', 'التنس', 'الجولف', 'الملاكمة'] },
  { id: 'bz-16', cat: 'science', diff: 'easy', text: 'كم عدد أسنان الإنسان البالغ عادة؟', answer: '32 سناً', options: ['32 سناً', '28 سناً', '36 سناً', '24 سناً'] },
  { id: 'bz-17', cat: 'geography', diff: 'easy', text: 'ما عاصمة المملكة الأردنية الهاشمية؟', answer: 'عمّان', options: ['عمّان', 'الزرقاء', 'إربد', 'العقبة'] },
  { id: 'bz-18', cat: 'series', diff: 'easy', text: 'ما اسم بطل مسلسل "باب الحارة" الحكيم؟', answer: 'أبو عصام', options: ['أبو عصام', 'أبو شهاب', 'معتز', 'الإدعشري'] },
  { id: 'bz-19', cat: 'science', diff: 'easy', text: 'أي عضو في الجسم يضخ الدم؟', answer: 'القلب', options: ['القلب', 'الكبد', 'الرئتان', 'الكليتان'] },
  { id: 'bz-20', cat: 'geography', diff: 'easy', text: 'ما أكبر دولة عربية من حيث المساحة؟', answer: 'الجزائر', options: ['الجزائر', 'السعودية', 'السودان', 'ليبيا'] },
  { id: 'bz-21', cat: 'science', diff: 'easy', text: 'ما درجة غليان الماء عند مستوى سطح البحر؟', answer: '100 مئوية', options: ['100 مئوية', '90 مئوية', '80 مئوية', '120 مئوية'] },
  { id: 'bz-22', cat: 'sports', diff: 'easy', text: 'كم شوطاً في مباراة كرة القدم الأصلية؟', answer: 'شوطان', options: ['شوطان', 'ثلاثة أشواط', 'أربعة أشواط', 'شوط واحد'] },
  { id: 'bz-23', cat: 'religion', diff: 'easy', text: 'ما الشهر الذي يصوم فيه المسلمون؟', answer: 'رمضان', options: ['رمضان', 'شعبان', 'شوال', 'ذو الحجة'] },
  { id: 'bz-24', cat: 'geography', diff: 'easy', text: 'ما عاصمة فرنسا؟', answer: 'باريس', options: ['باريس', 'ليون', 'مرسيليا', 'نيس'] },
  { id: 'bz-25', cat: 'science', diff: 'easy', text: 'ما أكبر حيوان على كوكب الأرض؟', answer: 'الحوت الأزرق', options: ['الحوت الأزرق', 'الفيل الأفريقي', 'الزرافة', 'القرش الأبيض'] },
  { id: 'bz-26', cat: 'riddles', diff: 'easy', text: 'شيء كلما أخذت منه كبر، فما هو؟', answer: 'الحفرة', options: ['الحفرة', 'العمر', 'الظل', 'البحر'] },
  { id: 'bz-27', cat: 'riddles', diff: 'easy', text: 'له أسنان ولا يعض، فما هو؟', answer: 'المشط', options: ['المشط', 'المنشار', 'المفتاح', 'القفل'] },
  { id: 'bz-28', cat: 'riddles', diff: 'easy', text: 'يمشي بلا أرجل ويبكي بلا عيون، فما هو؟', answer: 'السحاب', options: ['السحاب', 'الريح', 'النهر', 'الظل'] },
  { id: 'bz-29', cat: 'geography', diff: 'medium', text: 'ما عاصمة أستراليا؟', answer: 'كانبرا', options: ['كانبرا', 'سيدني', 'ملبورن', 'بريزبن'] },
  { id: 'bz-30', cat: 'geography', diff: 'medium', text: 'ما عاصمة كندا؟', answer: 'أوتاوا', options: ['أوتاوا', 'تورونتو', 'مونتريال', 'فانكوفر'] },
  { id: 'bz-31', cat: 'science', diff: 'medium', text: 'ما الرمز الكيميائي للحديد؟', answer: 'Fe', options: ['Fe', 'Ir', 'He', 'Fl'] },
  { id: 'bz-32', cat: 'science', diff: 'medium', text: 'ما الكوكب المعروف بالكوكب الأحمر؟', answer: 'المريخ', options: ['المريخ', 'الزهرة', 'زحل', 'نبتون'] },
  { id: 'bz-33', cat: 'sports', diff: 'medium', text: 'أي نادٍ يُلقّب بـ "الملكي" في إسبانيا؟', answer: 'ريال مدريد', options: ['ريال مدريد', 'برشلونة', 'أتلتيكو مدريد', 'إشبيلية'] },
  { id: 'bz-34', cat: 'history', diff: 'medium', text: 'في أي عام هبط أول إنسان على سطح القمر؟', answer: '1969', options: ['1969', '1965', '1972', '1961'] },
  { id: 'bz-35', cat: 'figures', diff: 'medium', text: 'من رسم لوحة الموناليزا الشهيرة؟', answer: 'ليوناردو دافنشي', options: ['ليوناردو دافنشي', 'بيكاسو', 'فان جوخ', 'مايكل أنجلو'] },
  { id: 'bz-36', cat: 'science', diff: 'medium', text: 'كم عدد عظام جسم الإنسان البالغ؟', answer: '206 عظمة', options: ['206 عظمة', '198 عظمة', '214 عظمة', '250 عظمة'] },
  { id: 'bz-37', cat: 'religion', diff: 'medium', text: 'كم عدد سور القرآن الكريم؟', answer: '114 سورة', options: ['114 سورة', '110 سور', '120 سورة', '112 سورة'] },
  { id: 'bz-38', cat: 'geography', diff: 'medium', text: 'ما أصغر دولة في العالم مساحةً؟', answer: 'الفاتيكان', options: ['الفاتيكان', 'موناكو', 'سان مارينو', 'مالطا'] },
  { id: 'bz-39', cat: 'sports', diff: 'medium', text: 'كم عدد النقاط للرمية الحرة في كرة السلة؟', answer: 'نقطة واحدة', options: ['نقطة واحدة', 'نقطتان', 'ثلاث نقاط', 'أربع نقاط'] },
  { id: 'bz-40', cat: 'science', diff: 'medium', text: 'أي فيتامين نأخذه أساساً من أشعة الشمس؟', answer: 'فيتامين D', options: ['فيتامين D', 'فيتامين C', 'فيتامين A', 'فيتامين K'] },
  { id: 'bz-41', cat: 'geography', diff: 'medium', text: 'ما العملة الرسمية لليابان؟', answer: 'الين', options: ['الين', 'اليوان', 'الوون', 'الروبية'] },
  { id: 'bz-42', cat: 'history', diff: 'medium', text: 'من فتح مدينة القسطنطينية عام 1453؟', answer: 'محمد الفاتح', options: ['محمد الفاتح', 'سليمان القانوني', 'صلاح الدين', 'سليم الأول'] },
  { id: 'bz-43', cat: 'figures', diff: 'medium', text: 'من اخترع المصباح الكهربائي التجاري؟', answer: 'توماس إديسون', options: ['توماس إديسون', 'نيكولا تسلا', 'جراهام بيل', 'فاراداي'] },
  { id: 'bz-44', cat: 'series', diff: 'medium', text: 'ما اسم بطل مسلسل "Breaking Bad"؟', answer: 'والتر وايت', options: ['والتر وايت', 'سول غودمان', 'جيسي بينكمان', 'هانك شريدر'] },
  { id: 'bz-45', cat: 'science', diff: 'medium', text: 'ما وحدة قياس شدة التيار الكهربائي؟', answer: 'الأمبير', options: ['الأمبير', 'الفولت', 'الأوم', 'الواط'] },
  { id: 'bz-46', cat: 'geography', diff: 'medium', text: 'ما الدولة التي تلقّب بـ "بلد الألف جزيرة" في المتوسط؟', answer: 'اليونان', options: ['اليونان', 'إيطاليا', 'قبرص', 'إسبانيا'] },
  { id: 'bz-47', cat: 'sports', diff: 'medium', text: 'في أي دولة أُقيمت أول بطولة لكأس العالم 1930؟', answer: 'الأوروغواي', options: ['الأوروغواي', 'البرازيل', 'إيطاليا', 'فرنسا'] },
  { id: 'bz-48', cat: 'religion', diff: 'medium', text: 'من الصحابي الملقّب بسيف الله المسلول؟', answer: 'خالد بن الوليد', options: ['خالد بن الوليد', 'عمرو بن العاص', 'سعد بن أبي وقاص', 'أبو عبيدة'] },
  { id: 'bz-49', cat: 'science', diff: 'medium', text: 'ما أصلب معدن طبيعي على وجه الأرض؟', answer: 'الألماس', options: ['الألماس', 'التيتانيوم', 'البلاتين', 'الكوارتز'] },
  { id: 'bz-50', cat: 'geography', diff: 'medium', text: 'في أي دولة تقع مدينة البتراء الوردية؟', answer: 'الأردن', options: ['الأردن', 'سوريا', 'لبنان', 'السعودية'] },
  { id: 'bz-51', cat: 'politics', diff: 'medium', text: 'أين يقع المقر الرئيسي للأمم المتحدة؟', answer: 'نيويورك', options: ['نيويورك', 'جنيف', 'واشنطن', 'فيينا'] },
  { id: 'bz-52', cat: 'science', diff: 'medium', text: 'كم قلباً يمتلك الأخطبوط؟', answer: '3 قلوب', options: ['3 قلوب', 'قلبان', 'قلب واحد', '4 قلوب'] },
  { id: 'bz-53', cat: 'figures', diff: 'medium', text: 'من الشاعر العربي الملقب بـ "المتنبي"؟', answer: 'أبو الطيب', options: ['أبو الطيب', 'أبو تمام', 'البحتري', 'أبو فراس'] },
  { id: 'bz-54', cat: 'riddles', diff: 'medium', text: 'ما الشيء الذي تشتريه لتأكله ولكن لا تأكله أبداً؟', answer: 'الصحن', options: ['الصحن', 'الملح', 'الثلج', 'القشر'] },
  { id: 'bz-55', cat: 'riddles', diff: 'medium', text: 'ما الشيء الذي يكتب ولا يقرأ؟', answer: 'القلم', options: ['القلم', 'الكتاب', 'الورق', 'الحبر'] },
  { id: 'bz-56', cat: 'sports', diff: 'medium', text: 'كم عدد حلقات الشعار الأولمبي؟', answer: '5 حلقات', options: ['5 حلقات', '6 حلقات', '4 حلقات', '7 حلقات'] },
  { id: 'bz-57', cat: 'geography', diff: 'medium', text: 'ما البحر الذي يفصل بين أوروبا وأفريقيا؟', answer: 'البحر المتوسط', options: ['البحر المتوسط', 'البحر الأحمر', 'البحر الأسود', 'بحر العرب'] },
  { id: 'bz-58', cat: 'science', diff: 'medium', text: 'ما الكوكب الذي يتميز بحلقاته الواضحة اللامعة؟', answer: 'زحل', options: ['زحل', 'أورانوس', 'نبتون', 'المشتري'] },
  { id: 'bz-59', cat: 'history', diff: 'medium', text: 'أي حضارة بنت مدينة ماتشو بيتشو؟', answer: 'الإنكا', options: ['الإنكا', 'المايا', 'الأزتيك', 'الفراعنة'] },
  { id: 'bz-60', cat: 'series', diff: 'medium', text: 'ما اسم العصابة التي ترتدي أقنعة دالي في "La Casa de Papel"؟', answer: 'البروفيسور وفريقه', options: ['البروفيسور وفريقه', 'بيكي بلايندرز', 'كارتل ميديلين', 'سوبرانوس'] },
  { id: 'bz-61', cat: 'science', diff: 'hard', text: 'ما الرمز الكيميائي لعنصر البوتاسيوم؟', answer: 'K', options: ['K', 'P', 'Pt', 'Po'] },
  { id: 'bz-62', cat: 'geography', diff: 'hard', text: 'ما عاصمة كازاخستان؟', answer: 'أستانا', options: ['أستانا', 'ألماتي', 'طشقند', 'باكو'] },
  { id: 'bz-63', cat: 'science', diff: 'hard', text: 'ما سرعة الضوء في الفراغ تقريباً؟', answer: '300 ألف كم/ث', options: ['300 ألف كم/ث', '150 ألف كم/ث', '500 ألف كم/ث', '100 ألف كم/ث'] },
  { id: 'bz-64', cat: 'history', diff: 'hard', text: 'في أي عام سقط جدار برلين؟', answer: '1989', options: ['1989', '1991', '1985', '1979'] },
  { id: 'bz-65', cat: 'figures', diff: 'hard', text: 'من مؤسس علم الجبر؟', answer: 'الخوارزمي', options: ['الخوارزمي', 'ابن الهيثم', 'ابن سينا', 'البيروني'] },
  { id: 'bz-66', cat: 'science', diff: 'hard', text: 'ما العضو الذي يُنتج هرمون الأنسولين؟', answer: 'البنكرياس', options: ['البنكرياس', 'الكبد', 'الطحال', 'الغدة الدرقية'] },
  { id: 'bz-67', cat: 'geography', diff: 'hard', text: 'أي مضيق يربط البحر الأحمر بخليج عدن؟', answer: 'باب المندب', options: ['باب المندب', 'مضيق هرمز', 'مضيق جبل طارق', 'مضيق البوسفور'] },
  { id: 'bz-68', cat: 'politics', diff: 'hard', text: 'كم عدد الدول الأعضاء الدائمين في مجلس الأمن؟', answer: '5 دول', options: ['5 دول', '7 دول', '10 دول', '6 دول'] },
  { id: 'bz-69', cat: 'sports', diff: 'hard', text: 'أي منتخب هو الأكثر تتويجاً بكأس أمم أفريقيا؟', answer: 'مصر', options: ['مصر', 'الكاميرون', 'غانا', 'نيجيريا'] },
  { id: 'bz-70', cat: 'science', diff: 'hard', text: 'ما أصغر عظمة في جسم الإنسان؟', answer: 'عظمة الركاب', options: ['عظمة الركاب', 'عظمة المطرقة', 'عظمة السندان', 'الترقوة'] },
  { id: 'bz-71', cat: 'history', diff: 'hard', text: 'ما المعركة التي حسمت فتح بلاد فارس؟', answer: 'القادسية', options: ['القادسية', 'اليرموك', 'حطين', 'عين جالوت'] },
  { id: 'bz-72', cat: 'figures', diff: 'hard', text: 'من العالم المسلم الذي أسس علم البصريات؟', answer: 'الحسن بن الهيثم', options: ['الحسن بن الهيثم', 'جابر بن حيان', 'الرازي', 'الفارابي'] },
  { id: 'bz-73', cat: 'geography', diff: 'hard', text: 'ما أعلى قمة جبلية في العالم العربي؟', answer: 'جبل توبقال', options: ['جبل توبقال', 'جبل النبي شعيب', 'جبل الشيخ', 'جبل شمس'] },
  { id: 'bz-74', cat: 'science', diff: 'hard', text: 'ما الرمز الكيميائي للزئبق؟', answer: 'Hg', options: ['Hg', 'Zr', 'Mg', 'Pb'] },
  { id: 'bz-75', cat: 'religion', diff: 'hard', text: 'ما السورة التي لا تبدأ بالبسملة؟', answer: 'سورة التوبة', options: ['سورة التوبة', 'سورة الأنفال', 'سورة النمل', 'سورة الأحزاب'] },
  { id: 'bz-76', cat: 'sports', diff: 'hard', text: 'من الهداف التاريخي لبطولة دوري أبطال أوروبا؟', answer: 'كريستيانو رونالدو', options: ['كريستيانو رونالدو', 'ليونيل ميسي', 'ليفاندوفسكي', 'كريم بنزيما'] },
  { id: 'bz-77', cat: 'geography', diff: 'hard', text: 'ما الدولة التي يمر بها خط الاستواء ومدار الجدي معاً؟', answer: 'البرازيل', options: ['البرازيل', 'كينيا', 'إندونيسيا', 'أستراليا'] },
  { id: 'bz-78', cat: 'science', diff: 'hard', text: 'ما اسم المجرة الأقرب إلى مجرة درب التبانة؟', answer: 'أندروميدا', options: ['أندروميدا', 'المثلث', 'سومبريرو', 'الدوامة'] },
  { id: 'bz-79', cat: 'history', diff: 'hard', text: 'في أي عام تأسست جامعة الدول العربية؟', answer: '1945', options: ['1945', '1948', '1952', '1939'] },
  { id: 'bz-80', cat: 'riddles', diff: 'hard', text: 'ما الشيء الذي إذا أضفت عليه ماءً مات فوراً؟', answer: 'النار', options: ['النار', 'الملح', 'السكر', 'الحديد'] },
  { id: 'bz-101', cat: 'geography', diff: 'easy', text: 'ما عاصمة مصر؟', answer: 'القاهرة', options: ['القاهرة', 'الإسكندرية', 'الجيزة', 'الأقصر'] },
  { id: 'bz-102', cat: 'geography', diff: 'easy', text: 'ما أكبر محيط في العالم؟', answer: 'الهادئ', options: ['الهادئ', 'الأطلسي', 'الهندي', 'المتجمد الشمالي'] },
  { id: 'bz-103', cat: 'science', diff: 'easy', text: 'ما الرمز الكيميائي للماء؟', answer: 'H2O', options: ['H2O', 'CO2', 'O2', 'H2'] },
  { id: 'bz-104', cat: 'science', diff: 'easy', text: 'كم عدد كواكب المجموعة الشمسية؟', answer: '8', options: ['8', '7', '9', '10'] },
  { id: 'bz-105', cat: 'science', diff: 'medium', text: 'ما وحدة قياس القوة؟', answer: 'النيوتن', options: ['النيوتن', 'الجول', 'الواط', 'الفولت'] },
  { id: 'bz-106', cat: 'science', diff: 'easy', text: 'أي كوكب يشتهر بالحلقات؟', answer: 'زحل', options: ['زحل', 'المريخ', 'عطارد', 'الزهرة'] },
  { id: 'bz-107', cat: 'science', diff: 'medium', text: 'كم سناً دائمة للإنسان البالغ؟', answer: '32', options: ['32', '28', '30', '36'] },
  { id: 'bz-108', cat: 'sports', diff: 'easy', text: 'كم لاعباً في فريق الكرة الطائرة بالملعب؟', answer: '6', options: ['6', '5', '7', '11'] },
  { id: 'bz-109', cat: 'sports', diff: 'medium', text: 'كم لاعباً في فريق كرة اليد بالملعب؟', answer: '7', options: ['7', '6', '5', '8'] },
  { id: 'bz-110', cat: 'sports', diff: 'easy', text: 'ما لون بطاقة الطرد؟', answer: 'الأحمر', options: ['الأحمر', 'الأصفر', 'الأزرق', 'الأخضر'] },
  { id: 'bz-111', cat: 'sports', diff: 'medium', text: 'من بطل كأس العالم 2018؟', answer: 'فرنسا', options: ['فرنسا', 'كرواتيا', 'البرازيل', 'ألمانيا'] },
  { id: 'bz-112', cat: 'history', diff: 'easy', text: 'من أول رئيس أمريكي؟', answer: 'واشنطن', options: ['واشنطن', 'لينكولن', 'جيفرسون', 'كينيدي'] },
  { id: 'bz-113', cat: 'history', diff: 'medium', text: 'في أي عام سقطت غرناطة؟', answer: '1492', options: ['1492', '1453', '1517', '1258'] },
  { id: 'bz-114', cat: 'history', diff: 'medium', text: 'ما عاصمة الدولة الأموية؟', answer: 'دمشق', options: ['دمشق', 'بغداد', 'القاهرة', 'الكوفة'] },
  { id: 'bz-115', cat: 'religion', diff: 'easy', text: 'كم عدد الصلوات المفروضة؟', answer: '5', options: ['5', '3', '4', '7'] },
  { id: 'bz-116', cat: 'religion', diff: 'easy', text: 'ما أول سورة في المصحف؟', answer: 'الفاتحة', options: ['الفاتحة', 'البقرة', 'الناس', 'العلق'] },
  { id: 'bz-117', cat: 'religion', diff: 'easy', text: 'كم شوطاً في الطواف؟', answer: '7', options: ['7', '5', '3', '10'] },
  { id: 'bz-118', cat: 'riddles', diff: 'easy', text: 'ما الشيء الذي له عقارب ولا يلدغ؟', answer: 'الساعة', options: ['الساعة', 'الصحراء', 'الجحر', 'البيت'] },
  { id: 'bz-119', cat: 'riddles', diff: 'medium', text: 'ما العدد التالي: 2، 4، 8، 16؟', answer: '32', options: ['32', '24', '20', '18'] },
  { id: 'bz-120', cat: 'figures', diff: 'easy', text: 'من مؤلف «روميو وجولييت»؟', answer: 'شكسبير', options: ['شكسبير', 'ديكنز', 'موليير', 'هوميروس'] },
  { id: 'bz-121', cat: 'series', diff: 'easy', text: 'ما اسم رجل الثلج في Frozen؟', answer: 'أولاف', options: ['أولاف', 'سفين', 'هانز', 'كريستوف'] },
];

function shuffle(arr) {
  const c = [...arr];
  for (let i = c.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c;
}

export function buildBuzzerDeck(count = 10, difficulty = 'all', fallbackPool = [], selectedCats = ['all']) {
  const filterCats = Array.isArray(selectedCats) && selectedCats.length > 0 && !selectedCats.includes('all');
  const catSet = filterCats ? new Set(selectedCats) : null;

  let pool = catSet ? BUZZER_QUESTIONS.filter((q) => catSet.has(q.cat)) : BUZZER_QUESTIONS;
  if (difficulty && difficulty !== 'all') {
    const matched = pool.filter((q) => q.diff === difficulty);
    if (matched.length >= count) pool = matched;
    else if (matched.length > 0) pool = [...matched, ...pool.filter((q) => q.diff !== difficulty)];
  }
  const { unseen, previouslySeen } = sessionMemory.getUnseenFirst(pool);
  let candidates = [...shuffle(unseen), ...shuffle(previouslySeen)];

  if (candidates.length < count && Array.isArray(fallbackPool) && fallbackPool.length) {
    let extras = fallbackPool.filter((q) => q.type === 'trivia' && (!catSet || catSet.has(q.cat)));
    if (difficulty && difficulty !== 'all') {
      const diffExtras = extras.filter((q) => q.diff === difficulty);
      if (diffExtras.length > 0) extras = [...diffExtras, ...extras.filter((q) => q.diff !== difficulty)];
    }
    const shortExtras = extras.filter((q) => (q.text || '').length <= 74);
    const normBuz = (s) => String(s || '').replace(/[\u064B-\u065F\u0670]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[؟?!.,\s]+/g, '');
    const usedIds = new Set(candidates.map((c) => c.id));
    const usedNorm = new Set(candidates.map((c) => normBuz(c.text)));
    const mergedExtras = [...shuffle(shortExtras), ...shuffle(extras)].filter((q) => {
      const k = normBuz(q.text);
      if (usedIds.has(q.id) || (k && usedNorm.has(k))) return false;
      usedIds.add(q.id);
      if (k) usedNorm.add(k);
      return true;
    });
    candidates = [...candidates, ...mergedExtras];
  }
  if (candidates.length < count) {
    const usedIds = new Set(candidates.map((c) => c.id));
    candidates = [...candidates, ...shuffle(BUZZER_QUESTIONS).filter((q) => !usedIds.has(q.id))];
  }

  const picked = candidates.slice(0, count).map((q) => ({
    ...q,
    type: 'trivia',
    options: shuffleOptionsSmart(q.options || []),
    wildcard: null,
  }));
  sessionMemory.markSeen(picked.map((q) => q.id));
  return picked;
}
