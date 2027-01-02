// Keyboard play: 1 to 6 picks an answer, Space hits the buzzer
const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';
const TYPING = 'input, textarea, select, [contenteditable]';

export function bindShortcuts(root) {
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || e.target.closest?.(TYPING)) return;
    if (root.querySelector('[role="dialog"]')) return;
    if (e.key === ' ') {
      // On a focused button Space already means "press this"
      if (e.target.closest?.('button')) return;
      const buzzers = root.querySelectorAll('[data-action="buzz-claim"]:not(:disabled)');
      if (buzzers.length !== 1) return;
      e.preventDefault();
      buzzers[0].click();
      return;
    }
    const arabic = ARABIC_DIGITS.indexOf(e.key);
    const number = e.key.length === 1 && arabic >= 0 ? arabic : Number.parseInt(e.key, 10);
    if (e.key.length !== 1 || !(number > 0)) return;
    const option = root.querySelectorAll('.options-grid > .option-btn')[number - 1];
    if (option && !option.disabled) option.click();
  });
}
