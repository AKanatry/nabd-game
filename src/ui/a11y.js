// Accessibility that applies to every screen: selection states, and keyboard focus around sheets and screen changes

// The templates show a choice with a class; assistive technology needs it as an attribute
export function annotate(fragment) {
  for (const list of fragment.querySelectorAll('[role="tablist"]')) {
    for (const tab of list.querySelectorAll('button')) {
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-selected', String(tab.classList.contains('is-active')));
    }
  }
  for (const btn of fragment.querySelectorAll('button[data-action^="select-"], button[data-action="toggle-cat"]')) {
    if (btn.hasAttribute('role') || btn.hasAttribute('aria-pressed')) continue;
    btn.setAttribute('aria-pressed', String(btn.matches('.is-active, .is-selected')));
  }
}

const FOCUSABLE = 'button:not([disabled]), input:not([disabled]), textarea:not([disabled]), a[href], [tabindex="0"]';
const reachable = (box) => [...box.querySelectorAll(FOCUSABLE)].filter((el) => el.getClientRects().length);
const topSheet = (root) => [...root.querySelectorAll('[role="dialog"]')].pop() || null;

// Elements are replaced between screens, so an opener is remembered by what it does
function describe(el) {
  if (!el || el === document.body) return '';
  if (el.id) return `#${CSS.escape(el.id)}`;
  const { action } = el.dataset;
  if (!action) return '';
  const extra = ['mode', 'cat', 'tab', 'id', 'player'].filter((k) => el.dataset[k]).map((k) => `[data-${k}="${CSS.escape(el.dataset[k])}"]`);
  return `[data-action="${action}"]${extra.join('')}`;
}

let openSheetName = '';
let opener = '';

// Call before the redraw, then call the returned function after it
export function watchFocus(root) {
  const before = document.activeElement;
  const wasInside = root.contains(before);
  const place = wasInside ? describe(before) : '';

  return () => {
    const sheet = topSheet(root);
    const name = sheet?.getAttribute('aria-labelledby') || '';
    if (name !== openSheetName) {
      if (sheet) {
        if (!openSheetName) opener = place;
        // The sheet itself, not its first field: that would open the phone keyboard
        sheet.tabIndex = -1;
        sheet.focus({ preventScroll: true });
      } else if (opener) {
        root.querySelector(opener)?.focus({ preventScroll: true });
      }
      openSheetName = name;
      return;
    }
    if (!wasInside || root.contains(document.activeElement)) return;
    const again = place && root.querySelector(place);
    const screen = sheet || root.querySelector('.screen');
    if (again && !again.disabled) {
      again.focus({ preventScroll: true });
    } else if (screen) {
      screen.tabIndex = -1;
      screen.focus({ preventScroll: true });
    }
  };
}

// Tab stays inside an open sheet
export function trapTab(root) {
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const sheet = topSheet(root);
    if (!sheet) return;
    const items = reachable(sheet);
    if (!items.length) return;
    const edge = e.shiftKey ? items[0] : items[items.length - 1];
    const outside = !sheet.contains(document.activeElement) || (e.shiftKey && document.activeElement === sheet);
    if (!outside && document.activeElement !== edge) return;
    e.preventDefault();
    (e.shiftKey ? items[items.length - 1] : items[0]).focus();
  });
}
