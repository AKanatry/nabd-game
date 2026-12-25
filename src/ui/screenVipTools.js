// VIP Exclusive Tools: Noir Roulette Wheel & Pre-Match Custom Session Questions Builder
import { VIP_WHEEL_SEGMENTS } from '../data/qVipWheel.js';
import { icon } from './icons.js';
import { escapeHtml } from './effects.js';

function renderWheelSvg(angle = 0) {
  const segs = VIP_WHEEL_SEGMENTS;
  const slice = 360 / segs.length;
  const cx = 120;
  const cy = 120;
  const r = 112;

  const paths = segs.map((s, idx) => {
    const startDeg = idx * slice - 90;
    const endDeg = startDeg + slice;
    const midDeg = startDeg + slice / 2;
    const rad = (d) => (d * Math.PI) / 180;
    const x1 = cx + r * Math.cos(rad(startDeg));
    const y1 = cy + r * Math.sin(rad(startDeg));
    const x2 = cx + r * Math.cos(rad(endDeg));
    const y2 = cy + r * Math.sin(rad(endDeg));
    const tx = cx + (r * 0.61) * Math.cos(rad(midDeg));
    const ty = cy + (r * 0.61) * Math.sin(rad(midDeg));
    // Keep bottom-half slice labels upright and legible instead of rotated upside-down
    const labelRot = midDeg > 0 && midDeg < 180 ? midDeg - 90 : midDeg + 90;

    return `
      <path d="M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z"
        fill="${s.color}" stroke="#08080b" stroke-width="2.2" />
      <text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" fill="#fff" font-size="10.8" font-weight="800"
        text-anchor="middle" dominant-baseline="middle"
        transform="rotate(${labelRot.toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)})">
        ${escapeHtml(s.short)}
      </text>
    `;
  }).join('');

  return `
    <div class="wheel-stage">
      <div class="wheel-pointer" aria-hidden="true">▼</div>
      <div class="wheel-spinner" style="transform:rotate(${angle}deg)">
        <svg viewBox="0 0 240 240" width="240" height="240" aria-label="عجلة الأحكام السوداوية">
          ${paths}
          <circle cx="${cx}" cy="${cy}" r="22" fill="#0d0e13" stroke="#fbbf24" stroke-width="3" />
          <text x="${cx}" y="${cy + 1}" fill="#fbbf24" font-size="11" font-weight="900" text-anchor="middle" dominant-baseline="middle">VIP</text>
        </svg>
      </div>
    </div>
  `;
}

export function renderVipWheelModal(state) {
  const w = state.vipWheelState || {};
  const canSpin = state.playMode === 'local' || state.role === 'host';

  return `
    <div class="modal-backdrop" data-action="close-vip-wheel-bg">
      <div class="modal-card" style="border-color:var(--accent-gold-border)" role="dialog" aria-modal="true" aria-labelledby="vip-wheel-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="vip-crown-box" style="width:38px;height:38px;border-radius:12px">${icon('wheel', 20, 2.2)}</span>
            <div>
              <h3 id="vip-wheel-title" style="margin:0;font-family:var(--font-display);font-size:1.12rem;color:var(--accent-gold-bright)">
                عجلة الجرأة والأحكام (VIP)
              </h3>
              <span style="font-size:0.75rem;color:var(--text-muted)">تختار لاعباً عشوائياً مع حكم أو سؤال صراحة فوري</span>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-vip-wheel" aria-label="إغلاق">
            ${icon('close', 18)}
          </button>
        </div>

        ${renderWheelSvg(w.angle || 0)}

        ${w.prompt && !w.spinning ? `
          <div class="wheel-result-card">
            <div class="row-between">
              <span class="pill is-gold">${icon('crown', 13)} <span>الدور على: ${escapeHtml(w.targetPlayer || 'اللاعب')}</span></span>
              ${w.segment ? `<span class="pill is-crimson">${escapeHtml(w.segment.label)}</span>` : ''}
            </div>
            <p style="margin:8px 0 0;font-weight:700;font-size:1rem;line-height:1.55">${escapeHtml(w.prompt)}</p>
          </div>
        ` : `
          <p class="hero-sub" style="text-align:center;margin:0">
            ${w.spinning ? 'جاري تدوير العجلة...' : 'اضغط تدوير العجلة لبدء المفاجأة!'}
          </p>
        `}

        ${canSpin ? `
          <button type="button" class="btn btn-gold" data-action="spin-vip-wheel" ${w.spinning ? 'disabled' : ''}>
            ${icon('wheel', 18)}
            <span>${w.spinning ? 'تدور الآن...' : 'دوّر عجلة الأحكام!'}</span>
          </button>
        ` : `
          <span class="pill is-gold" style="justify-content:center;padding:10px">قائد الغرفة يدير عجلة الأحكام مباشرة...</span>
        `}
      </div>
    </div>
  `;
}

export function renderVipCustomQuestionsSection(state) {
  const list = state.vipCustomQuestions || [];
  return `
    <div class="panel stack-sm" style="padding:14px;border-color:rgba(251,191,36,0.28);background:rgba(245,158,11,0.04)">
      <div class="row-between">
        <span class="field-label" style="color:var(--accent-gold-bright)">أسئلة خاصة بجلستك (${list.length}/10)</span>
        <span style="font-size:0.72rem;color:var(--text-muted)">تختلط سراً داخل الجلسة</span>
      </div>
      <form style="display:flex;gap:8px" data-form="vip-custom-q">
        <input id="vip-custom-q-input" class="input" style="flex:1;min-height:42px;padding:8px 12px" type="text" maxlength="140" placeholder="أضف سؤالاً خاصاً للشريك أو الجلسة..." ${list.length >= 10 ? 'disabled' : ''} />
        <button type="submit" class="btn btn-gold btn-sm" style="min-height:42px" ${list.length >= 10 ? 'disabled' : ''}>
          ${icon('plus', 16)}
          <span>إضافة</span>
        </button>
      </form>
      ${list.length > 0 ? `
        <div class="stack-xs" style="max-height:140px;overflow-y:auto">
          ${list.map((q, idx) => `
            <div class="row-between" style="padding:6px 10px;border-radius:10px;background:var(--bg-surface);border:1px solid var(--border-subtle)">
              <span style="font-size:0.82rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1">${escapeHtml(q.text)}</span>
              <button type="button" class="icon-btn" style="width:28px;height:28px" data-action="remove-vip-custom-q" data-index="${idx}" aria-label="حذف">
                ${icon('close', 14)}
              </button>
            </div>
          `).join('')}
        </div>
      ` : ''}
    </div>
  `;
}
