// Dedicated "بدون كلام / الكلمة الممنوعة" (Taboo) Arabic Card Bank — 100 curated cards across 5 categories
import { sessionMemory } from '../engine/sessionMemory.js';

export const TABOO_CATEGORIES = [
  { id: 'tb_all', title: 'كوكتيل ممنوع', icon: 'sparkles' },
  { id: 'tb_food', title: 'أكل ومطاعم', icon: 'flame' },
  { id: 'tb_life', title: 'حياة وتقنية', icon: 'cpu' },
  { id: 'tb_sports', title: 'رياضة وترفيه', icon: 'trophy' },
  { id: 'tb_places', title: 'أماكن وسفر', icon: 'compass' },
];

export const TABOO_BANK = [
  // أكل ومطاعم (25)
  { id: 'tb-01', cat: 'tb_food', word: 'شاورما', forbidden: ['دجاج', 'سيخ', 'ثوم', 'ساندويش'] },
  { id: 'tb-02', cat: 'tb_food', word: 'كبسة', forbidden: ['رز', 'سعودي', 'لحم', 'دجاج'] },
  { id: 'tb-03', cat: 'tb_food', word: 'كنافة', forbidden: ['جبنة', 'قطر', 'حلويات', 'نابلس'] },
  { id: 'tb-04', cat: 'tb_food', word: 'فلافل', forbidden: ['حمص', 'مقلي', 'فطور', 'زيت'] },
  { id: 'tb-05', cat: 'tb_food', word: 'بيتزا', forbidden: ['إيطاليا', 'جبن', 'عجين', 'فرن'] },
  { id: 'tb-06', cat: 'tb_food', word: 'منسف', forbidden: ['أردن', 'جميد', 'رز', 'لحم'] },
  { id: 'tb-07', cat: 'tb_food', word: 'قهوة عربية', forbidden: ['فنجان', 'هيل', 'دلة', 'مر'] },
  { id: 'tb-08', cat: 'tb_food', word: 'سوشي', forbidden: ['يابان', 'سمك', 'رز', 'نيء'] },
  { id: 'tb-09', cat: 'tb_food', word: 'بقلاوة', forbidden: ['فستق', 'قطر', 'حلو', 'عجين'] },
  { id: 'tb-10', cat: 'tb_food', word: 'برغر', forbidden: ['لحم', 'خبز', 'جبن', 'مطعم'] },
  { id: 'tb-11', cat: 'tb_food', word: 'ملوخية', forbidden: ['خضراء', 'ورق', 'ثوم', 'مصر'] },
  { id: 'tb-12', cat: 'tb_food', word: 'بطاطس مقلية', forbidden: ['زيت', 'كاتشب', 'ملح', 'أصابع'] },
  { id: 'tb-13', cat: 'tb_food', word: 'آيس كريم', forbidden: ['بارد', 'صيف', 'حليب', 'بوظة'] },
  { id: 'tb-14', cat: 'tb_food', word: 'مقلوبة', forbidden: ['رز', 'باذنجان', 'طنجرة', 'قلب'] },
  { id: 'tb-15', cat: 'tb_food', word: 'شوكولاتة', forbidden: ['كاكاو', 'حلو', 'بني', 'سويسرا'] },
  { id: 'tb-16', cat: 'tb_food', word: 'تمر', forbidden: ['نخلة', 'رمضان', 'إفطار', 'رطب'] },
  { id: 'tb-17', cat: 'tb_food', word: 'تبولة', forbidden: ['بقدونس', 'برغل', 'سلطة', 'ليمون'] },
  { id: 'tb-18', cat: 'tb_food', word: 'كشري', forbidden: ['مصر', 'عدس', 'مكرونة', 'بصل'] },
  { id: 'tb-19', cat: 'tb_food', word: 'عصير برتقال', forbidden: ['فاكهة', 'فيتامين', 'أصفر', 'شرب'] },
  { id: 'tb-20', cat: 'tb_food', word: 'سمبوسة', forbidden: ['رمضان', 'مثلث', 'مقلي', 'عجين'] },
  { id: 'tb-21', cat: 'tb_food', word: 'شاي كرك', forbidden: ['حليب', 'هيل', 'كوب', 'هندي'] },
  { id: 'tb-22', cat: 'tb_food', word: 'مناقيش زعتر', forbidden: ['فرن', 'فطور', 'زيت', 'عجين'] },
  { id: 'tb-23', cat: 'tb_food', word: 'فشار', forbidden: ['ذرة', 'سينما', 'فيلم', 'ملح'] },
  { id: 'tb-24', cat: 'tb_food', word: 'معكرونة بشاميل', forbidden: ['فرن', 'صلصة', 'لحم', 'حليب'] },
  { id: 'tb-25', cat: 'tb_food', word: 'قطايف', forbidden: ['رمضان', 'قشطة', 'جوز', 'قطر'] },

  // حياة وتقنية (25)
  { id: 'tb-26', cat: 'tb_life', word: 'واتساب', forbidden: ['رسائل', 'تطبيق', 'أخضر', 'دردشة'] },
  { id: 'tb-27', cat: 'tb_life', word: 'شاحن جوال', forbidden: ['بطارية', 'كهرباء', 'سلك', 'شحن'] },
  { id: 'tb-28', cat: 'tb_life', word: 'منبّه', forbidden: ['صباح', 'نوم', 'صوت', 'ساعة'] },
  { id: 'tb-29', cat: 'tb_life', word: 'واي فاي', forbidden: ['إنترنت', 'راوتر', 'شبكة', 'كلمة سر'] },
  { id: 'tb-30', cat: 'tb_life', word: 'سماعات أذن', forbidden: ['صوت', 'أغاني', 'بلوتوث', 'موسيقى'] },
  { id: 'tb-31', cat: 'tb_life', word: 'تيك توك', forbidden: ['فيديو', 'قصير', 'تطبيق', 'ترند'] },
  { id: 'tb-32', cat: 'tb_life', word: 'مكيف هواء', forbidden: ['بارد', 'صيف', 'حرارة', 'ريموت'] },
  { id: 'tb-33', cat: 'tb_life', word: 'جواز سفر', forbidden: ['مطار', 'سفر', 'ختم', 'فيزا'] },
  { id: 'tb-34', cat: 'tb_life', word: 'مرآة', forbidden: ['وجه', 'انعكاس', 'زجاج', 'شوف'] },
  { id: 'tb-35', cat: 'tb_life', word: 'كاميرا', forbidden: ['صورة', 'عدسة', 'فلاش', 'تصوير'] },
  { id: 'tb-36', cat: 'tb_life', word: 'بطاقة بنك', forbidden: ['فلوس', 'صراف', 'دفع', 'رقم سري'] },
  { id: 'tb-37', cat: 'tb_life', word: 'مظلة مطر', forbidden: ['شتاء', 'ماء', 'سماء', 'فوق'] },
  { id: 'tb-38', cat: 'tb_life', word: 'نظارة شمسية', forbidden: ['عيون', 'شمس', 'أسود', 'صيف'] },
  { id: 'tb-39', cat: 'tb_life', word: 'ذكاء اصطناعي', forbidden: ['روبوت', 'كمبيوتر', 'شات', 'تكنولوجيا'] },
  { id: 'tb-40', cat: 'tb_life', word: 'مصباح', forbidden: ['ضوء', 'كهرباء', 'ظلام', 'إضاءة'] },
  { id: 'tb-41', cat: 'tb_life', word: 'ثلاجة', forbidden: ['بارد', 'أكل', 'مطبخ', 'تجميد'] },
  { id: 'tb-42', cat: 'tb_life', word: 'لوحة مفاتيح', forbidden: ['حروف', 'كمبيوتر', 'كتابة', 'أزرار'] },
  { id: 'tb-43', cat: 'tb_life', word: 'عطر', forbidden: ['رائحة', 'بخاخ', 'زجاجة', 'جميل'] },
  { id: 'tb-44', cat: 'tb_life', word: 'مصعد كهربائي', forbidden: ['طابق', 'أزرار', 'فوق', 'عمارة'] },
  { id: 'tb-45', cat: 'tb_life', word: 'خرائط جوجل', forbidden: ['طريق', 'موقع', 'سيارة', 'اتجاه'] },
  { id: 'tb-46', cat: 'tb_life', word: 'حقيبة ظهر', forbidden: ['مدرسة', 'كتف', 'كتب', 'شنطة'] },
  { id: 'tb-47', cat: 'tb_life', word: 'ساعة ذكية', forbidden: ['يد', 'وقت', 'خطوات', 'آبل'] },
  { id: 'tb-48', cat: 'tb_life', word: 'مفتاح سيارة', forbidden: ['تشغيل', 'باب', 'قفل', 'محرك'] },
  { id: 'tb-49', cat: 'tb_life', word: 'وسادة', forbidden: ['نوم', 'سرير', 'رأس', 'قطن'] },
  { id: 'tb-50', cat: 'tb_life', word: 'بصمة إصبع', forbidden: ['قفل', 'جوال', 'يد', 'أمان'] },

  // رياضة وترفيه (25)
  { id: 'tb-51', cat: 'tb_sports', word: 'ركلة جزاء', forbidden: ['كرة', 'حارس', 'هدف', 'حكم'] },
  { id: 'tb-52', cat: 'tb_sports', word: 'كأس العالم', forbidden: ['فيفا', 'منتخب', 'أربع سنوات', 'كرة'] },
  { id: 'tb-53', cat: 'tb_sports', word: 'بلايستيشن', forbidden: ['ألعاب', 'يد', 'سوني', 'شاشة'] },
  { id: 'tb-54', cat: 'tb_sports', word: 'تسلل', forbidden: ['حكم', 'راية', 'خط', 'كرة'] },
  { id: 'tb-55', cat: 'tb_sports', word: 'شطرنج', forbidden: ['ملك', 'وزير', 'رقعة', 'ذكاء'] },
  { id: 'tb-56', cat: 'tb_sports', word: 'بطاقة حمراء', forbidden: ['حكم', 'طرد', 'خطأ', 'ملعب'] },
  { id: 'tb-57', cat: 'tb_sports', word: 'حارس مرمى', forbidden: ['قفاز', 'صد', 'هدف', 'شباك'] },
  { id: 'tb-58', cat: 'tb_sports', word: 'كرة السلة', forbidden: ['طويل', 'رمية', 'حلقة', 'يد'] },
  { id: 'tb-59', cat: 'tb_sports', word: 'ملاكمة', forbidden: ['قفازات', 'حلبة', 'ضربة', 'قتال'] },
  { id: 'tb-60', cat: 'tb_sports', word: 'سباحة', forbidden: ['ماء', 'مسبح', 'غوص', 'بحر'] },
  { id: 'tb-61', cat: 'tb_sports', word: 'نتفلكس', forbidden: ['مسلسلات', 'أفلام', 'اشتراك', 'أحمر'] },
  { id: 'tb-62', cat: 'tb_sports', word: 'سباق فورمولا', forbidden: ['سيارة', 'سرعة', 'حلبة', 'سائق'] },
  { id: 'tb-63', cat: 'tb_sports', word: 'يوتيوب', forbidden: ['فيديو', 'قناة', 'مشتركين', 'أحمر'] },
  { id: 'tb-64', cat: 'tb_sports', word: 'التنس الأرضي', forbidden: ['مضرب', 'شبكة', 'كرة صفراء', 'ملعب'] },
  { id: 'tb-65', cat: 'tb_sports', word: 'ببجي', forbidden: ['لعبة', 'سلاح', 'خريطة', 'طائرة'] },
  { id: 'tb-66', cat: 'tb_sports', word: 'سينما', forbidden: ['فيلم', 'شاشة كبيرة', 'تذكرة', 'فشار'] },
  { id: 'tb-67', cat: 'tb_sports', word: 'ألعاب أولمبية', forbidden: ['ميدالية', 'ذهب', 'رياضة', 'حلقات'] },
  { id: 'tb-68', cat: 'tb_sports', word: 'نادي رياضي', forbidden: ['حديد', 'عضلات', 'تمرين', 'جيم'] },
  { id: 'tb-69', cat: 'tb_sports', word: 'بلوت / شدة', forbidden: ['ورق', 'لعب', 'أربعة', 'جلسة'] },
  { id: 'tb-70', cat: 'tb_sports', word: 'ماراثون', forbidden: ['جري', 'مسافة', 'سباق', 'طويل'] },
  { id: 'tb-71', cat: 'tb_sports', word: 'مسلسل تركي', forbidden: ['حلقات', 'دبلجة', 'دراما', 'إسطنبول'] },
  { id: 'tb-72', cat: 'tb_sports', word: 'بلياردو', forbidden: ['عصا', 'كرات', 'طاولة', 'حفرة'] },
  { id: 'tb-73', cat: 'tb_sports', word: 'بولينج', forbidden: ['كرة ثقيلة', 'أقماع', 'رمي', 'صالة'] },
  { id: 'tb-74', cat: 'tb_sports', word: 'الوقت الإضافي', forbidden: ['مباراة', 'تعادل', 'دقائق', 'شوط'] },
  { id: 'tb-75', cat: 'tb_sports', word: 'تقنية الفار', forbidden: ['حكم', 'شاشة', 'إعادة', 'فيديو'] },

  // أماكن وسفر (25)
  { id: 'tb-76', cat: 'tb_places', word: 'برج خليفة', forbidden: ['دبي', 'طويل', 'إمارات', 'ناطحات'] },
  { id: 'tb-77', cat: 'tb_places', word: 'أهرامات الجيزة', forbidden: ['مصر', 'فراعنة', 'أبو الهول', 'مثلث'] },
  { id: 'tb-78', cat: 'tb_places', word: 'برج إيفل', forbidden: ['باريس', 'فرنسا', 'حديد', 'عالي'] },
  { id: 'tb-79', cat: 'tb_places', word: 'مطار', forbidden: ['طائرة', 'سفر', 'جواز', 'شنطة'] },
  { id: 'tb-80', cat: 'tb_places', word: 'البتراء', forbidden: ['الأردن', 'وردية', 'صخر', 'عجائب'] },
  { id: 'tb-81', cat: 'tb_places', word: 'شاطئ البحر', forbidden: ['رمل', 'موج', 'سباحة', 'شمس'] },
  { id: 'tb-82', cat: 'tb_places', word: 'فندق خمس نجوم', forbidden: ['غرفة', 'سفر', 'نوم', 'حجز'] },
  { id: 'tb-83', cat: 'tb_places', word: 'صحراء', forbidden: ['رمل', 'جمل', 'حر', 'خيمة'] },
  { id: 'tb-84', cat: 'tb_places', word: 'مكة المكرمة', forbidden: ['كعبة', 'عمرة', 'حج', 'سعودية'] },
  { id: 'tb-85', cat: 'tb_places', word: 'إسطنبول', forbidden: ['تركيا', 'بوسفور', 'سياحة', 'قارتين'] },
  { id: 'tb-86', cat: 'tb_places', word: 'مستشفى', forbidden: ['طبيب', 'مريض', 'إسعاف', 'علاج'] },
  { id: 'tb-87', cat: 'tb_places', word: 'مكتبة عامة', forbidden: ['كتب', 'قراءة', 'هدوء', 'رفوف'] },
  { id: 'tb-88', cat: 'tb_places', word: 'جزر المالديف', forbidden: ['بحر', 'شهر عسل', 'جزيرة', 'أزرق'] },
  { id: 'tb-89', cat: 'tb_places', word: 'تخييم / كشتة', forbidden: ['خيمة', 'نار', 'بر', 'شواء'] },
  { id: 'tb-90', cat: 'tb_places', word: 'سور الصين العظيم', forbidden: ['صين', 'طويل', 'تاريخ', 'حجر'] },
  { id: 'tb-91', cat: 'tb_places', word: 'مقهى / كافيه', forbidden: ['قهوة', 'جلسة', 'أصدقاء', 'شرب'] },
  { id: 'tb-92', cat: 'tb_places', word: 'سوق شعبي', forbidden: ['شراء', 'بيع', 'محلات', 'قديم'] },
  { id: 'tb-93', cat: 'tb_places', word: 'قطار سريع', forbidden: ['سكة', 'محطة', 'سفر', 'عربات'] },
  { id: 'tb-94', cat: 'tb_places', word: 'مدينة ملاهي', forbidden: ['ألعاب', 'تذاكر', 'أطفال', 'قطار موت'] },
  { id: 'tb-95', cat: 'tb_places', word: 'جامعة', forbidden: ['طلاب', 'دراسة', 'شهادة', 'دكتور'] },
  { id: 'tb-96', cat: 'tb_places', word: 'ملعب كرة قدم', forbidden: ['جمهور', 'عشب', 'مباراة', 'مدرجات'] },
  { id: 'tb-97', cat: 'tb_places', word: 'جبل إفرست', forbidden: ['أعلى', 'ثلج', 'تسلق', 'قمة'] },
  { id: 'tb-98', cat: 'tb_places', word: 'البندقية', forbidden: ['إيطاليا', 'ماء', 'قارب', 'مدينة'] },
  { id: 'tb-99', cat: 'tb_places', word: 'صالون حلاقة', forbidden: ['شعر', 'مقص', 'لحية', 'حلاق'] },
  { id: 'tb-100', cat: 'tb_places', word: 'محطة وقود', forbidden: ['بنزين', 'سيارة', 'تعبئة', 'طريق'] },
  { id: 'tb-101', cat: 'tb_food', word: 'عسل', forbidden: ['نحل', 'حلو', 'أصفر', 'خلية'] },
  { id: 'tb-102', cat: 'tb_food', word: 'بطيخ', forbidden: ['صيف', 'أحمر', 'بذر', 'أخضر'] },
  { id: 'tb-103', cat: 'tb_food', word: 'شوربة', forbidden: ['ملعقة', 'ساخن', 'مرق', 'برد'] },
  { id: 'tb-104', cat: 'tb_food', word: 'زيتون', forbidden: ['زيت', 'شجرة', 'أخضر', 'فلسطين'] },
  { id: 'tb-105', cat: 'tb_life', word: 'شاحن', forbidden: ['بطارية', 'كهرباء', 'جوال', 'سلك'] },
  { id: 'tb-106', cat: 'tb_life', word: 'كلمة السر', forbidden: ['حساب', 'دخول', 'نسيت', 'رقم'] },
  { id: 'tb-107', cat: 'tb_life', word: 'منبه', forbidden: ['صباح', 'نوم', 'استيقاظ', 'رنين'] },
  { id: 'tb-108', cat: 'tb_life', word: 'مصعد', forbidden: ['طابق', 'عمارة', 'زر', 'درج'] },
  { id: 'tb-109', cat: 'tb_life', word: 'ازدحام', forbidden: ['سيارات', 'طريق', 'إشارة', 'تأخير'] },
  { id: 'tb-110', cat: 'tb_life', word: 'عيدية', forbidden: ['عيد', 'فلوس', 'أطفال', 'هدية'] },
  { id: 'tb-111', cat: 'tb_sports', word: 'مسلسل', forbidden: ['حلقة', 'ممثل', 'تلفزيون', 'موسم'] },
  { id: 'tb-112', cat: 'tb_sports', word: 'لعبة الغميضة', forbidden: ['اختباء', 'عد', 'أطفال', 'بحث'] },
  { id: 'tb-113', cat: 'tb_sports', word: 'تخييم', forbidden: ['خيمة', 'نار', 'بر', 'ليل'] },
  { id: 'tb-114', cat: 'tb_places', word: 'البحر الميت', forbidden: ['ملح', 'أردن', 'طفو', 'منخفض'] },
  { id: 'tb-115', cat: 'tb_places', word: 'الأهرامات', forbidden: ['مصر', 'فرعون', 'الجيزة', 'حجر'] },
  { id: 'tb-116', cat: 'tb_places', word: 'فندق', forbidden: ['غرفة', 'حجز', 'سياحة', 'نوم'] },
  { id: 'tb-117', cat: 'tb_places', word: 'حديقة الحيوان', forbidden: ['أسد', 'قفص', 'قرد', 'تذكرة'] },
];

function shuffle(arr) {
  const c = [...arr];
  for (let i = c.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c;
}

export function buildTabooDeck(catId = 'tb_all', count = 25) {
  const filtered = catId === 'tb_all' ? TABOO_BANK : TABOO_BANK.filter((c) => c.cat === catId);
  const { unseen, previouslySeen } = sessionMemory.getUnseenFirst(filtered);
  const pool = [...shuffle(unseen), ...shuffle(previouslySeen)];
  const picked = pool.slice(0, count);
  sessionMemory.markSeen(picked.map((c) => c.id));
  return picked;
}
