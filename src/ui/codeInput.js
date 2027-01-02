// The six-box room code on the home screen
import { gameStore } from '../engine/gameStore.js';
import { soundFx } from '../engine/soundFx.js';

const LENGTH = 6;
let joinCode = '';

export function toDigits(value) {
  return String(value || '')
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/\D/g, '');
}

export const getJoinCode = () => joinCode;

export function setJoinCode(value) {
  joinCode = toDigits(value).slice(0, LENGTH);
  if (gameStore.state.screen === 'home') gameStore.state.roomCode = joinCode;
}

export function bindCodeInput(root) {
  const isBox = (el) => Boolean(el.classList?.contains('bc-otp-box'));
  const boxes = () => Array.from(root.querySelectorAll('.bc-otp-box'));
  const submit = () => root.querySelector('[data-action="join-room"]')?.click();

  function readBoxes() {
    const all = boxes();
    setJoinCode(all.map((b) => toDigits(b.value).slice(0, 1)).join(''));
    all.forEach((b) => b.classList.toggle('is-filled', Boolean(b.value)));
  }

  function fillFrom(start, digits) {
    const all = boxes();
    [...digits].forEach((ch, i) => { if (all[start + i]) all[start + i].value = ch; });
    readBoxes();
    all[Math.min(LENGTH - 1, start + digits.length)]?.focus();
  }

  root.addEventListener('input', (e) => {
    if (!isBox(e.target)) return;
    const index = Number(e.target.dataset.otpIdx);
    const digits = toDigits(e.target.value);
    e.target.value = digits.slice(0, 1);
    // Phone keyboards and autofill can drop the whole code into one box
    if (digits.length >= LENGTH) {
      fillFrom(0, digits.slice(0, LENGTH));
      return;
    }
    if (digits) {
      soundFx.tap(1);
      fillFrom(index, digits);
    } else {
      readBoxes();
    }
  });

  root.addEventListener('paste', (e) => {
    if (!isBox(e.target)) return;
    const digits = toDigits(e.clipboardData?.getData('text')).slice(0, LENGTH);
    if (!digits) return;
    e.preventDefault();
    boxes().forEach((b) => { b.value = ''; });
    fillFrom(0, digits);
  });

  root.addEventListener('keydown', (e) => {
    if (!isBox(e.target)) return;
    const all = boxes();
    const index = Number(e.target.dataset.otpIdx);
    if (e.key === 'Backspace' && !e.target.value && all[index - 1]) {
      soundFx.tap(-1);
      all[index - 1].value = '';
      all[index - 1].focus();
      readBoxes();
    } else if (e.key === 'ArrowLeft' && all[index - 1]) {
      e.preventDefault();
      all[index - 1].focus();
    } else if (e.key === 'ArrowRight' && all[index + 1]) {
      e.preventDefault();
      all[index + 1].focus();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      submit();
    }
  });
}
