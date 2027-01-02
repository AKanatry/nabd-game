// Development helper, never bundled: lists text on the current screen that is hard to read (WCAG AA).
// In the dev server console: (await import('/tests/browser-contrast.js')).audit()
const canvas = document.createElement('canvas');
canvas.width = canvas.height = 1;
const pen = canvas.getContext('2d', { willReadFrequently: true });

function rgba(color) {
  pen.clearRect(0, 0, 1, 1);
  pen.fillStyle = color;
  pen.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = pen.getImageData(0, 0, 1, 1).data;
  return [r, g, b, a / 255];
}

const over = (top, bottom) => top.slice(0, 3).map((c, i) => c * top[3] + bottom[i] * (1 - top[3]));
const luminance = (rgb) => rgb
  .map((c) => c / 255)
  .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);
const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

// Worst case of every layer behind the text; gradients count with each of their colours
function backdrops(el) {
  const layers = [];
  for (let node = el; node; node = node.parentElement) {
    const style = getComputedStyle(node);
    const stops = style.backgroundImage.includes('gradient') ? style.backgroundImage.match(/rgba?\([^)]+\)|color\([^)]+\)/g) || [] : [];
    if (stops.length) layers.push(stops.map(rgba));
    const flat = rgba(style.backgroundColor);
    if (flat[3] > 0) layers.push([flat]);
    if (flat[3] === 1 || stops.some((c) => rgba(c)[3] === 1)) break;
  }
  const page = rgba(getComputedStyle(document.documentElement).getPropertyValue('--bg-canvas')).slice(0, 3);
  return layers.reverse().reduce((bases, options) => bases.flatMap((b) => options.map((o) => over(o, b))).slice(0, 24), [page]);
}

export function audit(root = document.getElementById('app')) {
  const found = new Map();
  for (const el of root.querySelectorAll('*')) {
    const text = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.nodeValue.trim()).join(' ').trim();
    if (!text || !el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) || el.closest('svg, [aria-hidden="true"], :disabled')) continue;
    const style = getComputedStyle(el);
    const size = parseFloat(style.fontSize);
    const needed = size >= 24 || (size >= 18.6 && Number(style.fontWeight) >= 700) ? 3 : 4.5;
    const color = rgba(style.color);
    const worst = Math.min(...backdrops(el).map((bg) => ratio(over(color, bg), bg)));
    if (worst < needed) found.set(`${el.parentElement.className.slice(0, 40)} > ${el.className || el.tagName}`, `${worst.toFixed(1)} "${text.slice(0, 24)}"`);
  }
  return Object.fromEntries(found);
}

// Walks through the same-device screens and sheets in the current theme and audits each one
export async function tour() {
  const T = await import('./browser-autoplay.js');
  const found = {};
  const seen = new Set();
  const look = async (name, wait = 400) => {
    if (seen.has(name)) return;
    seen.add(name);
    await T.wait(wait);
    for (const [where, what] of Object.entries(audit())) found[where] ??= `${name}: ${what}`;
  };
  const escape = () => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
  const home = async () => { T.press('brand-home') || T.press('back-home') || T.press('leave-room'); await T.wait(400); };

  if (T.store.state.screen !== 'home') await home();
  await look('home');
  T.press('set-play-mode', (b) => b.dataset.mode === 'local');
  await look('home, same device');
  for (const gate of ['settings-modal', 'daily-modal', 'ml-gate', 'taboo-gate', 'spy-gate', 'kids-gate', 'eng-gate', 'vip-gate']) {
    T.press(`open-${gate}`);
    await look(gate);
    if (gate === 'settings-modal') {
      for (const tab of ['stats', 'group', 'packs']) {
        T.press('set-settings-tab', (b) => b.dataset.tab === tab);
        await look(`settings ${tab}`);
      }
    }
    escape();
    await T.wait(120);
  }

  T.store.setState({ roundCount: 5 });
  T.press('start-local');
  await T.until(() => T.store.state.screen === 'play');
  await T.wait(2000);
  for (let i = 0; i < 300 && T.store.state.screen === 'play'; i += 1) {
    const open = document.getElementById('open-answer-input');
    if (T.store.state.phase === 'pass') { await look('pass the phone'); T.press('unlock-pass'); }
    else if (T.store.state.phase === 'reveal') { await look('reveal', 1800); T.press('next-round'); }
    else if (open) { await look('written answer'); open.value = '5'; open.form.requestSubmit(); }
    else { await look('question'); T.press('pick-answer', () => Math.random() < 0.5); }
    await T.wait(100);
  }
  await look('summary', 1500);
  await home();

  T.press('open-taboo-gate');
  await T.wait(100);
  T.press('set-taboo-gate-mode', (b) => b.dataset.mode === 'local');
  T.press('start-taboo-local');
  await look('taboo ready');
  T.press('taboo-begin-turn');
  await look('taboo turn', 3500);
  await home();

  T.press('open-spy-gate');
  await T.wait(100);
  T.press('set-spy-gate-mode', (b) => b.dataset.mode === 'local');
  T.press('start-spy-local');
  await look('spy pass');
  for (let i = 0; i < 20 && T.store.state.spyState.phase === 'reveal_roles'; i += 1) {
    T.press('spy-show-card');
    await look('spy card', 700);
    T.press('spy-next-card');
    await T.wait(40);
  }
  await look('spy discussion');
  T.press('spy-start-vote');
  await look('spy vote');
  const [spy] = T.store.state.spyState.spyIds;
  T.press('spy-cast-vote', (b) => b.dataset.target === spy);
  await look('spy guess');
  T.press('spy-guess-word');
  await look('spy result', 900);
  await home();
  return { found, screens: seen.size, errors: T.errors };
}
