// Minimalist Broadcast Motion-Graphics Abstract SVG Artworks & Back-Layer Geometric Patterns for the 7 Game Modes

export const CAROUSEL_MODES = [
  {
    id: 'daily',
    indexLabel: '01',
    statusBadge: '01 // LIVE',
    metaStrip: '10 أسئلة يومية • 1+ لاعب',
    title: 'تحدي اليوم العالمي',
    subtitle: '10 أسئلة يومية موحّدة لكل اللاعبين',
    cta: 'ابدأ تحدي اليوم',
    action: 'open-daily-modal',
    themeClass: 'kc-emerald',
    tag: 'يومي',
    patternSvg: `
      <svg class="kc-pattern-svg" viewBox="0 0 280 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <pattern id="pat-daily" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="currentColor" stroke-width="0.65" opacity="0.34" />
            <circle cx="0" cy="0" r="1.2" fill="currentColor" opacity="0.48" />
          </pattern>
        </defs>
        <rect width="280" height="340" fill="url(#pat-daily)" />
        <g fill="none" stroke="currentColor" opacity="0.28">
          <circle cx="140" cy="128" r="68" stroke-width="0.9" stroke-dasharray="4 6" />
          <circle cx="140" cy="128" r="108" stroke-width="0.7" />
          <line x1="140" y1="0" x2="140" y2="340" stroke-width="0.6" stroke-dasharray="3 9" />
        </g>
      </svg>
    `,
    svg: `
      <svg viewBox="0 0 180 112" class="kc-art-svg" aria-hidden="true">
        <g stroke="currentColor" stroke-linecap="square" fill="none">
          <!-- Outer slowly rotating concentric orbital ring + pulsing spark ticks -->
          <g class="kc-orbit-outer">
            <circle cx="90" cy="56" r="44" stroke-width="1.25" stroke-dasharray="6 6" opacity="0.58" />
            <polygon class="kc-orbit-spark s1" points="90,8 93,12 90,16 87,12" fill="currentColor" stroke="none" />
            <polygon class="kc-orbit-spark s2" points="134,53 138,56 134,59 130,56" fill="currentColor" stroke="none" />
            <polygon class="kc-orbit-spark s3" points="90,96 93,100 90,104 87,100" fill="currentColor" stroke="none" />
            <polygon class="kc-orbit-spark s4" points="46,53 50,56 46,59 42,56" fill="currentColor" stroke="none" />
          </g>
          <!-- Inner counter-rotating concentric orbital ring + spark ticks -->
          <g class="kc-orbit-inner">
            <circle cx="90" cy="56" r="32" stroke-width="1.4" stroke-dasharray="14 6 3 6" opacity="0.82" />
            <rect class="kc-orbit-spark s2" x="111" y="31" width="4" height="4" transform="rotate(45 113 33)" fill="currentColor" stroke="none" />
            <rect class="kc-orbit-spark s4" x="65" y="77" width="4" height="4" transform="rotate(45 67 79)" fill="currentColor" stroke="none" />
          </g>
          <!-- Minimalist geometric sun / planet center -->
          <circle cx="90" cy="56" r="18" stroke-width="2.1" fill="currentColor" fill-opacity="0.14" />
          <ellipse cx="90" cy="56" rx="18" ry="7" stroke-width="1.2" opacity="0.65" />
          <circle cx="90" cy="56" r="6.5" fill="currentColor" stroke="none" />
          <line x1="90" y1="28" x2="90" y2="34" stroke-width="2" opacity="0.9" />
          <line x1="90" y1="78" x2="90" y2="84" stroke-width="2" opacity="0.9" />
          <line x1="62" y1="56" x2="68" y2="56" stroke-width="2" opacity="0.9" />
          <line x1="112" y1="56" x2="118" y2="56" stroke-width="2" opacity="0.9" />
        </g>
      </svg>
    `,
  },
  {
    id: 'mostLikely',
    indexLabel: '02',
    statusBadge: '02 // VOTE',
    metaStrip: '100 موقف شلة • 3–12 لاعب',
    title: 'مين فينا؟ - التصويت الجماعي',
    subtitle: '100 موقف شلة — صوّتوا على الشخص الأنسب',
    cta: 'افتح التصويت',
    action: 'open-ml-gate',
    themeClass: 'kc-violet',
    tag: 'جماعي',
    patternSvg: `
      <svg class="kc-pattern-svg" viewBox="0 0 280 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <pattern id="pat-ml" width="32" height="28" patternUnits="userSpaceOnUse">
            <path d="M 0 28 L 16 0 L 32 28 Z" fill="none" stroke="currentColor" stroke-width="0.6" opacity="0.3" />
          </pattern>
        </defs>
        <rect width="280" height="340" fill="url(#pat-ml)" />
        <g fill="none" stroke="currentColor" opacity="0.26">
          <line x1="20" y1="128" x2="260" y2="128" stroke-width="0.8" stroke-dasharray="6 6" />
          <rect x="44" y="48" width="192" height="160" rx="4" stroke-width="0.7" />
        </g>
      </svg>
    `,
    svg: `
      <svg viewBox="0 0 180 112" class="kc-art-svg" aria-hidden="true">
        <g fill="none" stroke="currentColor">
          <circle cx="54" cy="34" r="10" stroke-width="2" />
          <path d="M 38 68 C 38 54 70 54 70 68" stroke-width="2" />
          <circle cx="90" cy="28" r="12" fill="currentColor" fill-opacity="0.2" stroke-width="2.3" />
          <path d="M 70 68 C 70 50 110 50 110 68" stroke-width="2.3" />
          <circle cx="126" cy="34" r="10" stroke-width="2" />
          <path d="M 110 68 C 110 54 142 54 142 68" stroke-width="2" />
          <rect x="34" y="80" width="32" height="6" rx="2" fill="currentColor" opacity="0.4" stroke="none" />
          <rect x="74" y="76" width="32" height="10" rx="2" fill="currentColor" opacity="0.92" stroke="none" />
          <rect x="114" y="82" width="32" height="4" rx="2" fill="currentColor" opacity="0.4" stroke="none" />
          <line x1="26" y1="94" x2="154" y2="94" stroke-width="1.2" stroke-dasharray="4 6" opacity="0.45" />
        </g>
      </svg>
    `,
  },
  {
    id: 'taboo',
    indexLabel: '03',
    statusBadge: '03 // AUDIO',
    metaStrip: '100 بطاقة • فريقين (2–8)',
    title: 'الكلمة الممنوعة - بدون كلام',
    subtitle: '100 بطاقة — اشرح بدون الكلمات الممنوعة',
    cta: 'ابدأ الشرح',
    action: 'open-taboo-gate',
    themeClass: 'kc-terracotta',
    tag: 'فريقين',
    patternSvg: `
      <svg class="kc-pattern-svg" viewBox="0 0 280 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <pattern id="pat-taboo" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
            <line x1="0" y1="0" x2="0" y2="20" stroke="currentColor" stroke-width="0.7" opacity="0.3" />
          </pattern>
        </defs>
        <rect width="280" height="340" fill="url(#pat-taboo)" />
        <g fill="none" stroke="currentColor" opacity="0.26">
          <line x1="0" y1="96" x2="280" y2="96" stroke-width="0.8" />
          <line x1="0" y1="164" x2="280" y2="164" stroke-width="0.8" />
          <line x1="24" y1="24" x2="256" y2="256" stroke-width="0.7" stroke-dasharray="5 8" />
        </g>
      </svg>
    `,
    svg: `
      <svg viewBox="0 0 180 112" class="kc-art-svg" aria-hidden="true">
        <!-- Broadcast audio meter baseline & dB guide rails -->
        <line x1="18" y1="56" x2="162" y2="56" stroke="currentColor" stroke-width="1" stroke-dasharray="3 5" opacity="0.34" />
        <line x1="22" y1="94" x2="158" y2="94" stroke="currentColor" stroke-width="1.1" opacity="0.42" />
        <g fill="currentColor">
          <rect class="kc-wave-bar b1"  x="24"  y="40" width="6.5" height="32" rx="2.5" />
          <rect class="kc-wave-bar b2"  x="36"  y="26" width="6.5" height="60" rx="2.5" />
          <rect class="kc-wave-bar b3"  x="48"  y="16" width="6.5" height="80" rx="2.5" />
          <rect class="kc-wave-bar b4"  x="60"  y="32" width="6.5" height="48" rx="2.5" />
          <rect class="kc-wave-bar b5"  x="72"  y="20" width="6.5" height="72" rx="2.5" />
          <rect class="kc-wave-bar b6"  x="84"  y="12" width="6.5" height="88" rx="2.5" />
          <rect class="kc-wave-bar b7"  x="96"  y="24" width="6.5" height="64" rx="2.5" />
          <rect class="kc-wave-bar b8"  x="108" y="34" width="6.5" height="44" rx="2.5" />
          <rect class="kc-wave-bar b9"  x="120" y="18" width="6.5" height="76" rx="2.5" />
          <rect class="kc-wave-bar b10" x="132" y="28" width="6.5" height="56" rx="2.5" />
          <rect class="kc-wave-bar b11" x="144" y="42" width="6.5" height="28" rx="2.5" />
        </g>
        <!-- Crisp broadcast mute/forbidden slash -->
        <line x1="30" y1="96" x2="150" y2="16" stroke="currentColor" stroke-width="2.8" stroke-linecap="square" opacity="0.92" />
      </svg>
    `,
  },
  {
    id: 'spy',
    indexLabel: '04',
    statusBadge: '04 // SPY',
    metaStrip: '60+ كلمة سرية • 3–10 لاعبين',
    title: 'لعبة الجاسوس - الدخيل بالشلة',
    subtitle: 'اكشفوا الجاسوس قبل أن يكشف الكلمة السرية',
    cta: 'ابدأ الجاسوس',
    action: 'open-spy-gate',
    themeClass: 'kc-crimson',
    tag: 'تحقيق',
    patternSvg: `
      <svg class="kc-pattern-svg" viewBox="0 0 280 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <pattern id="pat-spy" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" stroke-width="0.55" opacity="0.28" />
          </pattern>
        </defs>
        <rect width="280" height="340" fill="url(#pat-spy)" />
        <g fill="none" stroke="currentColor" opacity="0.3">
          <circle cx="140" cy="126" r="56" stroke-width="0.8" />
          <circle cx="140" cy="126" r="96" stroke-width="0.8" stroke-dasharray="6 5" />
          <line x1="0" y1="126" x2="280" y2="126" stroke-width="0.7" />
          <line x1="140" y1="0" x2="140" y2="340" stroke-width="0.7" />
        </g>
      </svg>
    `,
    svg: `
      <svg viewBox="0 0 180 112" class="kc-art-svg" aria-hidden="true">
        <g fill="none" stroke="currentColor">
          <!-- Expanding sonar pulse rings (scale 0.6 -> 1.4, opacity 0.7 -> 0) -->
          <circle class="kc-radar-pulse p1" cx="90" cy="56" r="34" stroke-width="1.8" />
          <circle class="kc-radar-pulse p2" cx="90" cy="56" r="34" stroke-width="1.4" />
          <!-- Static concentric radar target rings -->
          <circle cx="90" cy="56" r="42" stroke-width="1.4" stroke-dasharray="5 5" opacity="0.62" />
          <circle cx="90" cy="56" r="27" stroke-width="1.7" opacity="0.82" />
          <circle cx="90" cy="56" r="12" stroke-width="1.9" />
          <circle cx="90" cy="56" r="3.5" fill="currentColor" stroke="none" />
          <!-- Slowly sweeping radar scan beam + trailing wedge -->
          <g class="kc-radar-sweep">
            <path d="M 90 56 L 90 14 A 42 42 0 0 1 128 38 Z" fill="currentColor" fill-opacity="0.24" stroke="none" />
            <line x1="90" y1="56" x2="90" y2="14" stroke-width="2.2" stroke-linecap="square" />
          </g>
          <!-- Subtle blinking target blip -->
          <circle class="kc-radar-blip" cx="111" cy="39" r="3" fill="currentColor" stroke="none" />
          <!-- Tactical crosshair ticks -->
          <line x1="34" y1="56" x2="52" y2="56" stroke-width="2" />
          <line x1="128" y1="56" x2="146" y2="56" stroke-width="2" />
          <line x1="90" y1="5" x2="90" y2="19" stroke-width="2" />
          <line x1="90" y1="93" x2="90" y2="107" stroke-width="2" />
        </g>
      </svg>
    `,
  },
  {
    id: 'kids',
    indexLabel: '05',
    statusBadge: '05 // KIDS',
    metaStrip: '120+ لغز تعليمي • 1–4 أبطال',
    title: 'قسم الأطفال',
    subtitle: 'أسئلة تعليمية ممتعة وألغاز ذكاء للصغار',
    cta: 'ابدأ المغامرة',
    action: 'open-kids-gate',
    themeClass: 'kc-ochre',
    tag: 'تعليمي',
    patternSvg: `
      <svg class="kc-pattern-svg" viewBox="0 0 280 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <pattern id="pat-kids" width="36" height="36" patternUnits="userSpaceOnUse">
            <rect width="36" height="36" fill="none" stroke="currentColor" stroke-width="0.6" opacity="0.28" />
            <path d="M 0 36 A 36 36 0 0 1 36 0" fill="none" stroke="currentColor" stroke-width="0.55" opacity="0.24" />
          </pattern>
        </defs>
        <rect width="280" height="340" fill="url(#pat-kids)" />
        <g fill="none" stroke="currentColor" opacity="0.26">
          <rect x="36" y="36" width="208" height="180" stroke-width="0.8" />
        </g>
      </svg>
    `,
    svg: `
      <svg viewBox="0 0 180 112" class="kc-art-svg" aria-hidden="true">
        <g stroke="currentColor" stroke-width="2.2" fill="none">
          <circle cx="58" cy="56" r="22" fill="currentColor" fill-opacity="0.2" />
          <polygon points="96,26 124,80 68,80" fill="currentColor" fill-opacity="0.14" />
          <rect x="114" y="34" width="32" height="32" rx="2" />
          <line x1="34" y1="92" x2="148" y2="92" stroke-width="2.6" />
          <circle cx="130" cy="50" r="5" fill="currentColor" stroke="none" />
        </g>
      </svg>
    `,
  },
  {
    id: 'english',
    indexLabel: '06',
    statusBadge: '06 // EN',
    metaStrip: '15,000+ Qs • 1–8 Players',
    title: 'English Trivia - تحدي الإنجليزي',
    subtitle: '15,000+ Movies, Sports, Music & Science',
    cta: 'Play Trivia',
    action: 'open-eng-gate',
    themeClass: 'kc-royal',
    tag: 'GLOBAL',
    patternSvg: `
      <svg class="kc-pattern-svg" viewBox="0 0 280 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <pattern id="pat-eng" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" stroke-width="0.6" opacity="0.32" />
            <path d="M 12 0 L 12 24 M 0 12 L 24 12" fill="none" stroke="currentColor" stroke-width="0.3" opacity="0.16" />
          </pattern>
        </defs>
        <rect width="280" height="340" fill="url(#pat-eng)" />
        <g fill="none" stroke="currentColor" opacity="0.28">
          <line x1="20" y1="310" x2="260" y2="30" stroke-width="0.8" stroke-dasharray="4 6" />
          <rect x="28" y="32" width="224" height="276" stroke-width="0.7" />
        </g>
      </svg>
    `,
    svg: `
      <svg viewBox="0 0 180 112" class="kc-art-svg" aria-hidden="true">
        <g stroke="currentColor" fill="none">
          <rect x="24" y="16" width="132" height="80" rx="6" stroke-width="1.4" stroke-dasharray="5 5" opacity="0.5" />
          <line x1="100" y1="22" x2="78" y2="90" stroke-width="2.6" opacity="0.85" />
        </g>
        <text x="56" y="72" fill="currentColor" font-family="Rubik, Cairo, sans-serif" font-weight="900" font-size="44" text-anchor="middle" letter-spacing="-2">E</text>
        <text x="122" y="72" fill="currentColor" font-family="Rubik, Cairo, sans-serif" font-weight="900" font-size="44" text-anchor="middle" letter-spacing="-2">T</text>
      </svg>
    `,
  },
  {
    id: 'vip',
    indexLabel: '07',
    statusBadge: 'VIP ACCESS',
    metaStrip: 'غرفة مشفّرة • كلمة سر خاصة',
    title: 'غرفة كبار الشخصيات VIP',
    subtitle: 'غرفة خاصة بكلمة مرور • توافق وعجلة أحكام',
    cta: 'دخول VIP',
    action: 'open-vip-gate',
    themeClass: 'kc-vip',
    tag: 'خاص',
    patternSvg: `
      <svg class="kc-pattern-svg" viewBox="0 0 280 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <pattern id="pat-vip" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 16 0 L 32 16 L 16 32 L 0 16 Z" fill="none" stroke="currentColor" stroke-width="0.65" opacity="0.34" />
            <circle cx="16" cy="16" r="1.2" fill="currentColor" opacity="0.42" />
          </pattern>
        </defs>
        <rect width="280" height="340" fill="url(#pat-vip)" />
        <g fill="none" stroke="currentColor" opacity="0.3">
          <polygon points="140,28 242,130 140,232 38,130" stroke-width="0.9" />
          <polygon points="140,52 218,130 140,208 62,130" stroke-width="0.6" stroke-dasharray="4 6" />
        </g>
      </svg>
    `,
    svg: `
      <svg viewBox="0 0 180 112" class="kc-art-svg" aria-hidden="true">
        <g fill="none" stroke="currentColor">
          <polygon points="90,14 134,56 90,98 46,56" stroke-width="2.2" fill="currentColor" fill-opacity="0.1" />
          <polygon points="90,26 122,56 90,86 58,56" stroke-width="1.3" opacity="0.65" />
          <path d="M 70 62 L 75 44 L 84 54 L 90 40 L 96 54 L 105 44 L 110 62 Z" stroke-width="2" fill="currentColor" fill-opacity="0.28" stroke-linejoin="miter" />
          <line x1="70" y1="68" x2="110" y2="68" stroke-width="2.2" />
          <line x1="22" y1="56" x2="40" y2="56" stroke-width="1.4" opacity="0.6" />
          <line x1="140" y1="56" x2="158" y2="56" stroke-width="1.4" opacity="0.6" />
        </g>
      </svg>
    `,
  },
];
