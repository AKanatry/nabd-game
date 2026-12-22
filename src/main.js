import './styles/tokens.css';
import './styles/layout.css';
import './styles/components.css';

import { gameStore, ROUND_TIMES } from './engine/gameStore.js';
import { peerSync } from './engine/peerSync.js';
import { bindPeerHandlers } from './engine/peerHandlers.js';
import { soundFx } from './engine/soundFx.js';
import { icon } from './ui/icons.js';
import { burstCelebration, showToast, spawnReaction } from './ui/effects.js';
import { renderHome } from './ui/screenHome.js';
import { renderLobby } from './ui/screenLobby.js';
import { renderPlay } from './ui/screenPlay.js';
import { renderSummary } from './ui/screenSummary.js';

const appEl = document.getElementById('app');
const urlParams = new URLSearchParams(window.location.search);
let joinCodeDraft = (urlParams.get('room') || '').replace(/\D/g, '').slice(0, 4);
let countdownId = null;

function stopTimer() {
  if (countdownId) {
    clearInterval(countdownId);
    countdownId = null;
  }
}

function startTimer() {
  stopTimer();
  countdownId = setInterval(() => {
    const s = gameStore.state;
    if (s.screen !== 'play' || s.phase !== 'question') {
      stopTimer();
      return;
    }

    const nextTime = Math.max(0, s.timeLeft - 1);
    gameStore.state.timeLeft = nextTime;

    const valEl = document.getElementById('hud-timer-value');
    const pillEl = document.getElementById('hud-timer');
    if (valEl) valEl.textContent = `${nextTime}ث`;
    if (pillEl) pillEl.classList.toggle('is-urgent', nextTime <= 4);

    if (nextTime > 0 && nextTime <= 4) soundFx.tick(true);
    if (nextTime === 0) {
      stopTimer();
      handleTimeExpired();
    }
  }, 1000);
}

function handleTimeExpired() {
  const s = gameStore.state;
  if (s.playMode === 'local') {
    if (s.localTurn === 'p1' && s.answers.p1 === null) {
      gameStore.submitAnswer('p1', '');
      gameStore.setState({ phase: 'pass', localTurn: 'p2' });
    } else {
      if (s.answers.p2 === null) gameStore.submitAnswer('p2', '');
      finalizeReveal();
    }
    return;
  }

  const myKey = gameStore.myKey;
  if (s.answers[myKey] === null) {
    gameStore.submitAnswer(myKey, '');
    peerSync.send('ANSWER', { playerKey: myKey, value: '' });
  }
  if (s.role === 'host') {
    setTimeout(() => {
      if (gameStore.state.phase === 'question') triggerOnlineReveal();
    }, 350);
  }
}

function finalizeReveal() {
  stopTimer();
  const entry = gameStore.evaluateRound();
  if (!entry) return;
  if (entry.matched) {
    soundFx.match();
    burstCelebration(38);
  } else {
    soundFx.mismatch();
  }
}

function triggerOnlineReveal() {
  peerSync.send('REVEAL', { answers: { ...gameStore.state.answers } });
  finalizeReveal();
}

function getInviteUrl(code) {
  const url = new URL(window.location.href);
  url.searchParams.set('room', code);
  return url.toString();
}

bindPeerHandlers({ startTimer, stopTimer, finalizeReveal, triggerOnlineReveal });

function render() {
  const s = gameStore.state;
  const muted = soundFx.muted;

  let bodyHtml = '';
  if (s.screen === 'home') bodyHtml = renderHome(s, joinCodeDraft);
  else if (s.screen === 'lobby') bodyHtml = renderLobby(s);
  else if (s.screen === 'play') bodyHtml = renderPlay(s, gameStore);
  else if (s.screen === 'summary') bodyHtml = renderSummary(s, gameStore);

  appEl.innerHTML = `
    <header class="topbar">
      <button type="button" class="brand-mark" data-action="brand-home" aria-label="نبض الرئيسية">
        <span class="brand-pulse">${icon('heart', 20, 2.3)}</span>
        <span>نبض</span>
      </button>
      <div class="topbar-actions">
        ${s.playMode === 'online' && s.roomCode && s.screen !== 'home' ? `
          <span class="pill ${s.connected ? 'is-live' : ''} tabular">
            ${icon(s.connected ? 'wifi' : 'wifiOff', 13)}
            <span>#${s.roomCode}</span>
          </span>
        ` : ''}
        <button
          type="button"
          class="icon-btn"
          data-action="toggle-mute"
          aria-label="${muted ? 'تشغيل الصوت' : 'كتم الصوت'}"
          title="${muted ? 'تشغيل الصوت' : 'كتم الصوت'}"
        >${icon(muted ? 'volumeOff' : 'volumeOn', 19)}</button>
      </div>
    </header>
    ${bodyHtml}
  `;
}

gameStore.subscribe(render);

appEl.addEventListener('input', (e) => {
  const key = e.target.dataset.input;
  if (!key) return;
  if (key === 'p1Name') {
    gameStore.state.p1Name = e.target.value;
    localStorage.setItem('nabd_p1', e.target.value);
  } else if (key === 'p2Name') {
    gameStore.state.p2Name = e.target.value;
    localStorage.setItem('nabd_p2', e.target.value);
  } else if (key === 'joinCode') {
    const clean = e.target.value.replace(/\D/g, '').slice(0, 4);
    e.target.value = clean;
    joinCodeDraft = clean;
  }
});

appEl.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.target.dataset.input === 'joinCode') {
    e.preventDefault();
    const joinBtn = appEl.querySelector('[data-action="join-room"]');
    if (joinBtn && !joinBtn.disabled) joinBtn.click();
  }
});

appEl.addEventListener('submit', (e) => {
  const form = e.target.closest('form');
  if (!form) return;
  e.preventDefault();

  if (form.dataset.form === 'open-answer') {
    const val = (form.querySelector('#open-answer-input')?.value || '').trim();
    if (val) handlePickAnswer(val);
    return;
  }

  if (form.dataset.form === 'custom-question') {
    const text = (form.querySelector('#custom-q-input')?.value || '').trim();
    if (!text) return;
    const s = gameStore.state;
    const author = s.playMode === 'online'
      ? (s.role === 'host' ? s.p1Name : s.p2Name)
      : '';
    gameStore.injectCustomQuestion(text, author);
    if (s.playMode === 'online') peerSync.send('CUSTOM_Q', { text, author });
    soundFx.pop();
    showToast('تمت إضافة سؤالك للجولة الجاية!', 'gold');
  }
});

appEl.addEventListener('click', async (e) => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const action = btn.dataset.action;
  const s = gameStore.state;

  if (action === 'toggle-mute') {
    soundFx.toggleMute();
    render();
  } else if (action === 'brand-home' && s.screen !== 'home') {
    if (s.screen === 'play' && !window.confirm('هل تريد الخروج من الجولة الحالية؟')) return;
    leaveToHome();
  } else if (action === 'set-play-mode') {
    soundFx.tap();
    gameStore.setState({ playMode: btn.dataset.mode, errorMsg: '' });
  } else if (action === 'select-pack') {
    soundFx.tap();
    const packId = btn.dataset.pack;
    gameStore.setState({ packId });
    if (s.playMode === 'online' && s.role === 'host') {
      peerSync.send('SETTINGS', { packId, roundCount: s.roundCount });
    }
  } else if (action === 'select-rounds') {
    soundFx.tap();
    const roundCount = Number(btn.dataset.rounds);
    gameStore.setState({ roundCount });
    if (s.playMode === 'online' && s.role === 'host') {
      peerSync.send('SETTINGS', { packId: s.packId, roundCount });
    }
  } else if (action === 'create-room') {
    await createOnlineRoom();
  } else if (action === 'join-room') {
    await joinOnlineRoom();
  } else if (action === 'copy-link') {
    soundFx.tap();
    await copyText(getInviteUrl(s.roomCode), 'تم نسخ رابط الدعوة — أرسله لشريكك!');
  } else if (action === 'copy-code') {
    soundFx.tap();
    await copyText(s.roomCode, `تم نسخ الكود ${s.roomCode}`);
  } else if (action === 'share-whatsapp') {
    soundFx.tap();
    const msg = `تعال نلعب تحدي نبض سوا! كود الغرفة: ${s.roomCode}\n${getInviteUrl(s.roomCode)}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  } else if (action === 'start-local') {
    soundFx.joined();
    gameStore.setState({
      p1Name: (s.p1Name || '').trim() || 'اللاعب 1',
      p2Name: (s.p2Name || '').trim() || 'اللاعب 2',
      playMode: 'local',
      role: 'host',
    });
    gameStore.startMatch();
    startTimer();
  } else if (action === 'start-online' || action === 'rematch') {
    soundFx.joined();
    const deck = gameStore.startMatch();
    if (s.playMode === 'online') peerSync.send('START_MATCH', { deck });
    startTimer();
  } else if (action === 'pick-answer') {
    handlePickAnswer(btn.dataset.value);
  } else if (action === 'unlock-pass') {
    soundFx.tap();
    const q = gameStore.currentQuestion;
    gameStore.setState({ phase: 'question', timeLeft: ROUND_TIMES[q?.type] || 14 });
    startTimer();
  } else if (action === 'next-round') {
    soundFx.tap();
    if (s.playMode === 'online') peerSync.send('NEXT_ROUND', {});
    const continued = gameStore.nextRound();
    if (continued) startTimer();
    else {
      stopTimer();
      soundFx.match();
      burstCelebration(58);
    }
  } else if (action === 'award-heart') {
    const myKey = s.playMode === 'local' ? 'p1' : gameStore.myKey;
    const voterName = myKey === 'p1' ? s.p1Name : s.p2Name;
    if (gameStore.addBonusHeart(myKey)) {
      soundFx.match();
      burstCelebration(24);
      if (s.playMode === 'online') peerSync.send('OPEN_HEART', { voterKey: myKey, voterName });
    }
  } else if (action === 'send-reaction') {
    const reactionId = btn.dataset.reaction;
    const senderName = s.playMode === 'online' ? (s.role === 'host' ? s.p1Name : s.p2Name) : '';
    soundFx.pop();
    spawnReaction(reactionId, senderName);
    if (s.playMode === 'online') peerSync.send('REACTION', { reactionId, senderName });
  } else if (action === 'open-custom-modal') {
    soundFx.tap();
    gameStore.setState({ showCustomModal: true });
  } else if (action === 'close-custom-modal' || (action === 'close-custom-modal-bg' && e.target === btn)) {
    gameStore.setState({ showCustomModal: false });
  } else if (action === 'leave-room' || action === 'back-home') {
    leaveToHome();
  }
});

async function createOnlineRoom() {
  soundFx.tap();
  const name = (gameStore.state.p1Name || '').trim() || 'أنا';
  gameStore.setState({
    playMode: 'online',
    role: 'host',
    p1Name: name,
    connecting: true,
    errorMsg: '',
  });
  try {
    const code = await peerSync.createRoom();
    gameStore.setState({
      screen: 'lobby',
      roomCode: code,
      connected: false,
      connecting: false,
    });
    showToast(`تم فتح الغرفة #${code}`, 'gold');
  } catch (err) {
    gameStore.setState({ connecting: false, errorMsg: err.message });
  }
}

async function joinOnlineRoom() {
  soundFx.tap();
  const myName = (gameStore.state.p1Name || '').trim() || 'حبيبتي';
  gameStore.setState({
    playMode: 'online',
    role: 'guest',
    p2Name: myName,
    connecting: true,
    errorMsg: '',
  });
  try {
    const joinedCode = await peerSync.joinRoom(joinCodeDraft.trim());
    gameStore.setState({
      screen: 'lobby',
      roomCode: joinedCode,
      connected: true,
      connecting: false,
    });
  } catch (err) {
    gameStore.setState({ role: 'host', connecting: false, errorMsg: err.message });
  }
}

function handlePickAnswer(value) {
  const s = gameStore.state;
  if (s.phase !== 'question') return;
  soundFx.lockIn();

  if (s.playMode === 'local') {
    if (s.localTurn === 'p1') {
      stopTimer();
      gameStore.submitAnswer('p1', value);
      gameStore.setState({ phase: 'pass', localTurn: 'p2' });
    } else {
      gameStore.submitAnswer('p2', value);
      finalizeReveal();
    }
    return;
  }

  const myKey = gameStore.myKey;
  const nextAnswers = gameStore.submitAnswer(myKey, value);
  peerSync.send('ANSWER', { playerKey: myKey, value });
  if (s.role === 'host' && nextAnswers.p1 !== null && nextAnswers.p2 !== null) {
    triggerOnlineReveal();
  }
}

function leaveToHome() {
  stopTimer();
  peerSync.destroy();
  gameStore.setState({
    screen: 'home',
    roomCode: '',
    connected: false,
    connecting: false,
    errorMsg: '',
    showCustomModal: false,
  });
}

async function copyText(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg, 'gold');
  } catch {
    showToast('انسخ الكود يدوياً: ' + text);
  }
}

if (joinCodeDraft) gameStore.state.roomCode = joinCodeDraft;
render();
