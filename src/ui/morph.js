// Updates the DOM in place so scroll position, focus and typed text survive a re-render of the same view
import { annotate } from './a11y.js';

function sameKind(a, b) {
  return a.nodeType === b.nodeType
    && a.nodeName === b.nodeName
    && (a.nodeType !== 1 || (a.id === b.id && a.getAttribute('data-action') === b.getAttribute('data-action')
      && a.getAttribute('data-form') === b.getAttribute('data-form')));
}

function syncAttributes(from, to) {
  // A field's live value changes only when the rendered value itself changed
  const valueChanged = from.getAttribute('value') !== to.getAttribute('value');
  for (const { name } of [...from.attributes]) if (!to.hasAttribute(name)) from.removeAttribute(name);
  for (const { name, value } of [...to.attributes]) if (from.getAttribute(name) !== value) from.setAttribute(name, value);
  if (from.nodeName === 'INPUT') {
    if (valueChanged) from.value = to.getAttribute('value') || '';
    from.checked = to.hasAttribute('checked');
  }
}

function morphNode(from, to) {
  if (from.nodeType !== 1) {
    if (from.nodeValue !== to.nodeValue) from.nodeValue = to.nodeValue;
    return;
  }
  // A part that runs itself (the card table) stays as it is while its key is unchanged
  if (from.dataset.keep && from.dataset.keep === to.dataset.keep) return;
  syncAttributes(from, to);
  if (from.nodeName !== 'TEXTAREA') morphChildren(from, to);
}

export function morphChildren(from, to) {
  const next = [...to.childNodes];
  next.forEach((wanted, i) => {
    const current = from.childNodes[i];
    if (!current) { from.appendChild(wanted); return; }
    if (sameKind(current, wanted)) { morphNode(current, wanted); return; }
    // Something was inserted or removed above: reuse the matching node further down if there is one
    const later = [...from.childNodes].slice(i + 1).find((n) => sameKind(n, wanted));
    if (later) { from.insertBefore(later, current); morphNode(later, wanted); } else from.insertBefore(wanted, current);
  });
  while (from.childNodes.length > next.length) from.removeChild(from.lastChild);
}

let lastViewKey = '';

// A new view (next question, new phase...) is rebuilt so its entrance animations play again
export function renderView(root, html, viewKey) {
  const template = document.createElement('template');
  template.innerHTML = html;
  annotate(template.content);
  if (viewKey === lastViewKey) morphChildren(root, template.content);
  else root.replaceChildren(template.content);
  lastViewKey = viewKey;
}
