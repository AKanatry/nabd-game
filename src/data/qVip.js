import { sessionMemory } from '../engine/sessionMemory.js';
import { shuffle } from './categories.js';
import { VIP_EXTRA_QUESTIONS } from './qVipExtra.js';
import { VIP_DEEP_QUESTIONS } from './qVipDeep.js';

// VIP Expressive Art Themes (mapped to generated noir illustrations in public/vip-art/)
export const VIP_ART_MAP = {
  candle: { src: './vip-art/candle.jpg', mood: 'اعتراف دافئ' },
  key: { src: './vip-art/key.jpg', mood: 'سرّ مغلق' },
  rain: { src: './vip-art/rain.jpg', mood: 'سهرة منتصف الليل' },
  silhouettes: { src: './vip-art/silhouettes.jpg', mood: 'كيمياء وقرب' },
  flame: { src: './vip-art/flame.jpg', mood: 'الجرأة والتحدي' },
  mask: { src: './vip-art/mask.jpg', mood: 'حميمية وصراحة' },
};

export const VIP_VIBES = [
  { id: 'vip_all', title: 'كوكتيل كبار الشخصيات', icon: 'crown' },
  { id: 'vip_dare', title: 'الجرأة والتحدي', icon: 'flame' },
  { id: 'vip_attraction', title: 'العلاقات والانجذاب والرغبات', icon: 'sparkles' },
  { id: 'vip_intimate', title: 'أسئلة محرجة وحميمية', icon: 'moon' },
  { id: 'vip_edu', title: 'ثقافة زوجية وعلمية', icon: 'brain' },
  { id: 'vip_couples', title: 'للمتزوجين والشريكين', icon: 'award' },
];

// Types: 'poll' (choices), 'who' (vote on VIP members), 'open' (bold written confession + vote)
const VIP_POLLS = [
  ['vp1', 'vip_love', 'silhouettes', 'أكثر شي يخلي الانجذاب يشتعل بين شخصين من أول لحظة:', ['النظرة الجريئة والابتسامة الهادية', 'الكاريزما والثقة بالصوت', 'الكيمياء والهمس القريب', 'الغموض اللي يخليك تبي تعرف أكثر']],
  ['vp2', 'vip_dare', 'flame', 'لو انحبست مع شخص يعجبك بمكان هادي لساعتين بدون جوالات:', ['أفتح معه أجرأ موضوع براسي', 'أخلي الصمت والنظرات تتكلم', 'نلعب صراحة وجرأة بدون خطوط', 'أعترف له بشي كنت مخبيه']],
  ['vp3', 'vip_secrets', 'mask', 'أجرأ اعتراف ما تقوله إلا بعد منتصف الليل:', ['مين الشخص اللي لسه يخطر ببالك', 'أكثر موقف خلاك تضعف عاطفياً', 'رغبة أو حلم ما حكيته لأحد', 'غلطة ندمت إنك ما سويتها']],
  ['vp4', 'vip_love', 'candle', 'الشي اللي يذوّب قلبك بسرعة حتى لو كنت زعلان:', ['حضن مفاجئ بدون تبرير', 'كلمة دافية بصوت هادي قريب', 'نظرة اعتذار صادقة بالعيون', 'اهتمام غير متوقع بنص الليل']],
  ['vp5', 'vip_dare', 'rain', 'أكثر موعد رومانسي جريء يعلق بالذاكرة:', ['سيارة ومطر وموسيقى هادية لحالكم', 'سهرة على ضوء شموع بعيد عن الكل', 'سفر فجائي ليومين بدون تخطيط', 'مشي على البحر الفجر والمدينة نايمة']],
  ['vp6', 'vip_secrets', 'key', 'لو تقدر تقرأ أفكار الشخص اللي قدامك لـ 60 ثانية، شو تبي تعرف؟', ['هل فعلاً يحس بنفس الشعور تجاهي؟', 'شو أكثر شي يعجبه فيني بالسر؟', 'مين أكثر شخص يغار منه عليّ؟', 'شو الشي اللي يتمنى أقوله له الحين؟']],
  ['vp7', 'vip_love', 'silhouettes', 'الغيرة بالعلاقة بالنسبة لك:', ['دليل حب وشغف إذا كانت بحدود', 'تولّع الشرارة وتزيد التعلق', 'أحبها لما تكون خفية وتبان بالعيون', 'أفضل الثقة المطلقة على الغيرة']],
  ['vp8', 'vip_dare', 'flame', 'أكثر حركة جريئة تكسر الروتين بين اثنين:', ['رسالة جريئة فجأة بنص الدوام', 'تغيير الخطط وسهرة خاصة فجأة', 'اعتراف غير متوقع بمشاعر مكبوتة', 'تحدي صراحة ممنوع فيه التهرب']],
  ['vp9', 'vip_secrets', 'mask', 'أكثر شي يجذبك بالشخص بس تستحي تعترف فيه بالبداية:', ['رائحة عطره القريبة', 'نبرة صوته لما يهمس أو يضحك', 'طريقته في السيطرة والاهتمام', 'جرأته لما يكسر الحواجز']],
  ['vp10', 'vip_love', 'candle', 'متى تحس إن العلاقة دخلت مرحلة «العمق الحقيقي»؟', ['لما نقدر نحكي أسرارنا بدون خوف', 'لما الصمت بيننا يصير مريح ودافئ', 'لما نحس ببعض قبل ما نتكلم', 'لما الغيرة تتحول لأمان مطلق']],
  ['vp11', 'vip_dare', 'flame', 'في الصراحة والجرأة، أي نوع تفضل؟', ['أسئلة صراحة تكشف المستور', 'تحديات جريئة ومباشرة', 'أسئلة حب ومشاعر عميقة', 'كلها مع بعض بدون رحمة']],
  ['vp12', 'vip_secrets', 'rain', 'لو جاتك رسالة الساعة 2 الفجر: «صاحي؟ أبي أقولك شي خطير» — ردك:', ['أرد بثانية: قول بسرعة!', 'أتصل عليه فوراً عشان أسمع صوته', 'أقوله: تعال قولي إياها وجه لوجه', 'أحس بالفضول وأكتبله: كلي آذان']],
  ['vp13', 'vip_love', 'silhouettes', 'أقوى لغة حب تشتعل فيها مشاعرك:', ['اللمسة والقرب الجسدي الدافئ', 'الكلام الجريء والغزل الصريح', 'الوقت الخاص اللي ما فيه غيرنا', 'المفاجآت اللي تثبت إنه مركز معي']],
  ['vp14', 'vip_dare', 'key', 'لو لازم تعترف بشي واحد الحين لشخص بالغرفة أو بحياتك:', ['إني أغار عليه أكثر مما أبين', 'إني أشتاق له بوقت ما يتوقعه', 'إني حفظت تفصيلة صغيرة عنه وما نسيتها', 'إني كنت أتمنى يبادر أسرع']],
  ['vp15', 'vip_secrets', 'mask', 'أخطر «ريد فلاج» عاطفي مستحيل تتجاوزه:', ['البرود العاطفي والتجاهل', 'الكذب حتى بالتفاصيل الصغيرة', 'اللعب بالمشاعر والتردد', 'عدم الغيرة أو اللامبالاة']],
  ['vp16', 'vip_love', 'rain', 'السهرة المثالية لشخصين بالغين بعد أسبوع متعب:', ['هدوء، أضواء خافتة، وسوالف للصبح', 'فيلم رومانسي دافئ وقرب بدون جوالات', 'عشاء خاص وموسيقى هادية', 'لعبة صراحة وجرأة تكسر كل الحواجز']],
];

const VIP_WHO = [
  ['vw1', 'vip_dare', 'flame', 'مين في غرفة الـ VIP أجرأ واحد وما يستحي يعترف بمشاعره؟'],
  ['vw2', 'vip_love', 'silhouettes', 'مين في الغرفة قلبه يذوب بسرعة من نظرة أو كلمة دافية؟'],
  ['vw3', 'vip_secrets', 'mask', 'مين في الغرفة مخبّي أكبر عدد من الأسرار العاطفية؟'],
  ['vw4', 'vip_dare', 'key', 'مين في الغرفة أخطر واحد بالكلام المعسول والإقناع؟'],
  ['vw5', 'vip_love', 'candle', 'مين في الغرفة يغار بجنون بس يسوي نفسه هادي وبارد؟'],
  ['vw6', 'vip_secrets', 'rain', 'مين في الغرفة يعيش أحلى قصص الحب بس بصمت تام؟'],
  ['vw7', 'vip_dare', 'flame', 'مين في الغرفة مستحيل يرفض تحدي جريء مهما كان صعب؟'],
  ['vw8', 'vip_love', 'silhouettes', 'مين في الغرفة أكثر واحد رومانسي وعنده شغف عالي؟'],
  ['vw9', 'vip_secrets', 'mask', 'مين في الغرفة لو انمسك جواله 5 دقايق بتصير كارثة؟'],
  ['vw10', 'vip_dare', 'flame', 'مين في الغرفة دايماً هو اللي يبدأ الشرارة ويكسر الحواجز؟'],
  ['vw11', 'vip_love', 'candle', 'مين في الغرفة يتعلّق بسرعة إذا لقى الشخص الصح؟'],
  ['vw12', 'vip_secrets', 'key', 'مين في الغرفة نظرته تفضح كل اللي بقلبه قبل ما يتكلم؟'],
];

const VIP_OPEN = [
  ['vo1', 'vip_dare', 'flame', 'اعتراف جريء: شو أكثر صفة تجذبك بجنون في الطرف الآخر؟', 'اكتب بصراحة كاملة...'],
  ['vo2', 'vip_secrets', 'key', 'سرّ ما قلته لأحد من قبل عن مشاعرك أو تجربة حب مريت فيها:', 'اكتب سرك بأمان هنا...'],
  ['vo3', 'vip_love', 'candle', 'لو بتوصف «أجمل لحظة قرب» تتمنى تعيشها، كيف بتكون؟', 'اوصف المشهد...'],
  ['vo4', 'vip_dare', 'mask', 'سؤال جريء: متى آخر مرة حسيت إن قلبك يدق بسرعة بسبب شخص معين؟', 'احكِ اللحظة...'],
  ['vo5', 'vip_secrets', 'rain', 'رسالة منتصف الليل: جملة وحدة تتمنى توصل لشخص في بالك الحين بدون ما يعرف:', 'اكتب الرسالة...'],
  ['vo6', 'vip_love', 'silhouettes', 'أكثر حركة صغيرة لو سواها شريكك تخليك تضعف فوراً:', 'اكتب الحركة...'],
  ['vo7', 'vip_dare', 'flame', 'تحدي صراحة: شو الخط الأحمر اللي ما تتنازل عنه أبداً في الحب؟', 'اكتب خطك الأحمر...'],
  ['vo8', 'vip_secrets', 'mask', 'شيء جريء نفسك تجربه مع شريك حياتك بس لسه ما قلت له:', 'شاركنا بصراحة...'],
  ['vo9', 'vip_love', 'candle', 'بكلمتين بس: شو يعني لك الشغف الحقيقي؟', 'كلمتان تعبران عنك...'],
  ['vo10', 'vip_dare', 'key', 'أجرأ مجاملة أو غزل ممكن تقوله لشخص معجب فيه وجهاً لوجه:', 'اكتب الغزل الجريء...'],
  ['vo11', 'vip_secrets', 'rain', 'أكثر موقف محرج أو جريء صار لك بموعد أو مكالمة متأخرة:', 'احكِ الموقف...'],
  ['vo12', 'vip_love', 'silhouettes', 'لو خيروك بين «حب مجنون مليان شغف» أو «حب هادي مليان أمان» — ليش؟', 'اكتب اختيارك والسبب...'],
];

function mapLegacyVibe(vibe) {
  if (vibe === 'vip_love') return 'vip_attraction';
  if (vibe === 'vip_secrets') return 'vip_intimate';
  return vibe;
}

export const VIP_QUESTIONS = [
  ...VIP_DEEP_QUESTIONS,
  ...VIP_EXTRA_QUESTIONS,
  ...VIP_POLLS.map(([id, vibe, art, text, options]) => ({
    id, cat: 'vip', vibe: mapLegacyVibe(vibe), art, type: 'poll', text, options,
  })),
  ...VIP_WHO.map(([id, vibe, art, text]) => ({
    id, cat: 'vip', vibe: mapLegacyVibe(vibe), art, type: 'who', text,
  })),
  ...VIP_OPEN.map(([id, vibe, art, text, placeholder]) => ({
    id, cat: 'vip', vibe: mapLegacyVibe(vibe), art, type: 'open', text, placeholder,
  })),
];

export function getVipPoolStats(vibeId = 'vip_all') {
  const pool = vibeId === 'vip_all'
    ? VIP_QUESTIONS
    : VIP_QUESTIONS.filter((q) => q.vibe === vibeId);
  const { unseen } = sessionMemory.getUnseenFirst(pool);
  return { total: pool.length, unseen: unseen.length };
}

export function buildVipDeck(vibeId = 'vip_all', count = 10, playerCount = 2) {
  let pool = vibeId === 'vip_all'
    ? VIP_QUESTIONS
    : VIP_QUESTIONS.filter((q) => q.vibe === vibeId);

  // If playing solo warmup, avoid 'who' vote questions
  if (playerCount < 2) {
    pool = pool.filter((q) => q.type !== 'who');
  }

  const { unseen, previouslySeen } = sessionMemory.getUnseenFirst(pool);
  const ordered = [...shuffle(unseen), ...previouslySeen];

  const picked = [];
  const usedIds = new Set();
  let lastArt = '';

  const candidates = [...ordered];
  while (picked.length < count && candidates.length > 0) {
    // Rotate visual art scenes so consecutive questions show different expressive artwork
    let idx = candidates.findIndex((q) => !usedIds.has(q.id) && q.art !== lastArt);
    if (idx === -1) idx = candidates.findIndex((q) => !usedIds.has(q.id));
    if (idx === -1) break;

    const [raw] = candidates.splice(idx, 1);
    usedIds.add(raw.id);
    lastArt = raw.art;

    picked.push({
      ...raw,
      options: raw.options ? shuffle(raw.options) : undefined,
      wildcard: null,
    });
  }

  // Add dramatic double-points rounds on final & random spicy round
  if (picked.length >= 3) {
    picked[picked.length - 1].wildcard = 'double';
  }

  sessionMemory.markSeen(picked.map((q) => q.id));
  return picked;
}
