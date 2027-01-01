// Dedicated VIP Noir Roulette Wheel Bank
export const VIP_WHEEL_SEGMENTS = [
  { id: 'truth', label: 'صراحة نارية', color: '#E11D48', short: 'صراحة' },
  { id: 'dare', label: 'تحدي وحكم', color: '#D97706', short: 'تحدي' },
  { id: 'confess', label: 'اعتراف سري', color: '#7C3AED', short: 'اعتراف' },
  { id: 'romance', label: 'لفتة رومانسية', color: '#BE123C', short: 'رومانسية' },
  { id: 'wild', label: 'حكم الشريك', color: '#059669', short: 'حكم خاص' },
  { id: 'deep', label: 'سؤال عميق', color: '#2563EB', short: 'عميق' },
];

// Prompts arrive from the Worker after VIP authentication; only the segment labels are public
let wheelPrompts = {};

export function setServerWheelPrompts(prompts) {
  wheelPrompts = prompts && typeof prompts === 'object' ? prompts : {};
}

export function getServerWheelPrompts() {
  return wheelPrompts;
}

export function pickWheelPrompt(segmentId, usedSet = new Set()) {
  const list = wheelPrompts[segmentId] || wheelPrompts.truth || [];
  if (!list.length) return { key: `${segmentId}-none`, text: 'تعذر تحميل الأحكام — أعد دخول غرفة VIP' };
  const fresh = list.filter((_, idx) => !usedSet.has(`${segmentId}-${idx}`));
  const pool = fresh.length ? fresh : list;
  const pickIdx = Math.floor(Math.random() * pool.length);
  const text = pool[pickIdx];
  const origIdx = list.indexOf(text);
  return { key: `${segmentId}-${origIdx}`, text };
}
