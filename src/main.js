import { renderView } from './ui/morph.js';
import * as settingsActions from './actions/settingsActions.js';
import * as partyActions from './actions/partyActions.js';
import * as tabooActions from './actions/tabooActions.js';
import * as vipActions from './actions/vipActions.js';
import * as spyActions from './actions/spyActions.js';
import './styles/tokens.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/broadcast.css';
import './styles/console.css';

import gsap from 'gsap';
import { gameStore, makePlayer } from './engine/gameStore.js';
import { ENV_BADGE_LABEL, IS_NON_PROD, STORAGE_PREFIX } from './config/env.js';
import { peerRoom } from './engine/peerRoom.js';
import { bindRoomHandlers, publishTournament, syncLobbyToAllGuests } from './engine/roomHandlers.js';
import { authenticateVipServer, verifyVipGuestInviteServer, revokeVipInviteServer, rotateVipTokenServer } from './engine/vipClient.js';
import { setServerVipDeck, getServerVipDeck, clearServerVipDeck, VIP_ART_MAP } from './data/qVip.js';
import { setServerCompatBank, getServerCompatBank } from './data/qVipCompat.js';
import { loadPacks, savePack, decodePack } from './engine/userPacks.js';
import { applyFontSize } from './engine/fontSize.js';
import { startHostBackup } from './engine/hostBackup.js';
import { cacheAppShell, downloadForOffline } from './engine/offline.js';
import { saveRoomSession, loadRoomSession, clearRoomSession } from './engine/roomSession.js';
import { loadMegaBank } from './data/categories.js';
import { loadEnglishBank } from './data/qEnglish.js';
import { VIP_WHEEL_SEGMENTS, pickWheelPrompt, setServerWheelPrompts, getServerWheelPrompts } from './data/qVipWheel.js';
import { initTheme } from './engine/themeManager.js';
import { buildDailyShareText, getTodayDailyResult, loadDailyState } from './engine/dailyChallenge.js';
import { soundFx } from './engine/soundFx.js';
import { icon } from './ui/icons.js';
import { burstCelebration, showToast, spawnReaction } from './ui/effects.js';
import { renderHome } from './ui/screenHome.js';
import { renderLobby } from './ui/screenLobby.js';
import { renderDisplay } from './ui/screenDisplay.js';
import { renderPlay, timeShare, timerTone } from './ui/screenPlay.js';
import { renderSummary } from './ui/screenSummary.js';
import { renderSettingsModal } from './ui/modalStats.js';
import { renderVipWheelModal } from './ui/screenVipTools.js';
import { parseNumberAnswer } from './shared/scoring.js';
import { newTournament, trackGame } from './engine/tournament.js';
import { renderTournamentPanel, gameFlags } from './ui/tournamentPanel.js';
import { mountRoundMotion, afterSuspense, onScreenChange, initGameMotion } from './ui/roundMotion.js';
import { mountCardTable, unmountCardTable, dismissAppSplash, playLobbyEntrance } from './ui/cardTable.js';
import { animateSegmentedThumbs, popBoardingPassCodeTiles } from './ui/consoleUi.js';
import { generateAndShareWinnerCard } from './ui/shareCard.js';
import { recordTabooAction, startTabooTimer, stopTabooTimer, syncTabooToGuest, handleTabooPlayerLeave } from './engine/tabooController.js';
import { startSpyTimer, stopSpyTimer, spyCastVote, spyGuessWord, handleSpyPlayerLeave, recordSpyOutcome } from './engine/spyController.js';

initTheme();

const appEl = document.getElementById('app');
const urlParams = new URLSearchParams(window.location.search);
let joinCodeDraft = (urlParams.get('room') || '').replace(/\D/g, '').slice(0, 6);
let countdownId = null;
let vipRotateTimerId = null;
let vipWheelTickId = null;
let vipWheelDoneId = null;
let vipGuestToken = '';
let lastLocalReactionAt = 0;
let lastBuzzTimeoutSentDeadline = 0;
const lock = { busy: false };
let deferredInstallPrompt = null;

const RESET_MODE_FLAGS = {
  isVip: false,
  isKids: false,
  isEnglish: false,
  isSpy: false,
  isMostLikely: false,
  isTaboo: false,
  isDaily: false,
  isSpectator: false,
  isDisplay: false,
  spectators: [],
  spyState: null,
  tabooState: null,
};

function clearVipWheelTimers() {
  if (vipWheelTickId) {
    clearInterval(vipWheelTickId);
    vipWheelTickId = null;
  }
  if (vipWheelDoneId) {
    clearTimeout(vipWheelDoneId);
    vipWheelDoneId = null;
  }
}

function stopVipTokenRotation() {
  if (vipRotateTimerId) {
    clearInterval(vipRotateTimerId);
    vipRotateTimerId = null;
  }
}

function startVipTokenRotation(immediately = false) {
  stopVipTokenRotation();
  // Rotate short-lived VIP HMAC token every 12 minutes (TTL is 20m) so stolen tokens expire fast!
  const rotate = async () => {
    const s = gameStore.state;
    if (!s.isVip || s.playMode !== 'online') {
      stopVipTokenRotation();
      return;
    }
    const currentToken = s.role === 'host' ? s.vipHostToken : vipGuestToken;
    if (!currentToken) return;
    try {
      const res = await rotateVipTokenServer(currentToken);
      if (res?.ok && res.token) {
        if (s.role === 'host') {
          gameStore.state.vipHostToken = res.token;
          peerRoom.vipHostToken = res.token;
        } else {
          vipGuestToken = res.token;
        }
        persistRoomSession();
      }
    } catch {}
  };
  vipRotateTimerId = setInterval(rotate, 12 * 60 * 1000);
  if (immediately) rotate();
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').then((reg) => {
      reg.update().catch(() => {});
      cacheAppShell();
      // An installed app is expected to work offline, so fetch every question bank in the background
      if (window.matchMedia('(display-mode: standalone)').matches) setTimeout(downloadForOffline, 8000);
    }).catch(() => {});
  });
}

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  // Mutate silently so PWA prompt discovery NEVER wipes DOM or interrupts the 3-stage opening intro!
  gameStore.state.canInstallPwa = true;
  if (gameStore.state.showSettingsModal) render();
});

window.addEventListener('appinstalled', () => {
  deferredInstallPrompt = null;
  gameStore.state.canInstallPwa = false;
  if (gameStore.state.showSettingsModal) render();
  showToast('تم تثبيت شلتنا كتطبيق على جهازك!', 'gold');
});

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

    // Buzzer 7-second answer deadline auto-timeout (checked every 250ms before main timer throttle!)
    if (s.gameMode === 'buzzer' && s.buzzerHolder && s.buzzerDeadline) {
      if (Date.now() >= s.buzzerDeadline) {
        if (s.playMode === 'local') {
          const res = gameStore.submitBuzzerLocal(s.buzzerHolder, '');
          if (res.resolved) finalizeReveal();
          else {
            soundFx.mismatch();
            showToast('انتهى وقت الجرس (-50)! الجرس مفتوح للبقية 🔔', 'error');
          }
        } else if (s.buzzerHolder === s.myId && lastBuzzTimeoutSentDeadline !== s.buzzerDeadline) {
          lastBuzzTimeoutSentDeadline = s.buzzerDeadline;
          peerRoom.sendToServer('BUZZ_ANSWER', { value: '', roundIndex: s.currentIndex });
        } else if (s.role === 'host' && Date.now() >= s.buzzerDeadline + 1200 && lastBuzzTimeoutSentDeadline !== s.buzzerDeadline) {
          // Deadlock guard: if buzzer holder's device froze or dropped silently, Host nudges server to release lock
          lastBuzzTimeoutSentDeadline = s.buzzerDeadline;
          peerRoom.sendToServer('BUZZ_TIMEOUT', { roundIndex: s.currentIndex });
        }
      }
      // Pause main round countdown while active buzzer holder is answering within their 7s window
      return;
    }

    // Drift-free wall-clock countdown (prevents timer desync on mobile backgrounding)
    const elapsedSec = Math.floor((Date.now() - (s.roundStartedAt || Date.now())) / 1000);
    const nextTime = Math.max(0, (s.roundDurationSec || 15) - elapsedSec);
    if (nextTime === s.timeLeft && nextTime > 0) return;
    gameStore.state.timeLeft = nextTime;

    const valEl = document.getElementById('hud-timer-value');
    const pillEl = document.getElementById('hud-timer');
    if (valEl) valEl.textContent = `${nextTime}ث`;
    if (pillEl) pillEl.classList.toggle('is-urgent', nextTime <= 4);
    const ringEl = document.getElementById('hud-ring');
    if (ringEl) {
      ringEl.setAttribute('class', `rm-ring ${timerTone(nextTime)}`);
      ringEl.lastElementChild.style.strokeDashoffset = String(100 - timeShare(gameStore.state));
    }
    const barEl = document.getElementById('hud-timebar');
    if (barEl) {
      barEl.classList.toggle('is-urgent', nextTime <= 4);
      barEl.firstElementChild.style.width = `${timeShare(gameStore.state)}%`;
    }

    if (nextTime > 0 && nextTime <= 5) soundFx.tick(true);
    if (nextTime === 0) {
      stopTimer();
      handleTimeExpired();
    }
  }, 250);
}

function handleTimeExpired() {
  const s = gameStore.state;
  const openDraft = (document.getElementById('open-answer-input')?.value || '').trim().slice(0, 90);
  if (s.playMode === 'local') {
    if (s.gameMode === 'buzzer') {
      finalizeReveal();
      return;
    }
    const activeId = gameStore.activePlayerId;
    if (activeId && s.answers[activeId] === undefined) {
      gameStore.recordAnswer(activeId, openDraft);
    }
    advanceLocalTurnOrReveal();
    return;
  }

  const me = s.players.find((p) => p.id === s.myId);
  if (me && !me.eliminated && s.answers[s.myId] === undefined) {
    gameStore.recordAnswer(s.myId, openDraft);
    if (peerRoom.serverAuthority || s.role === 'guest') {
      peerRoom.sendToServer('SUBMIT_ANSWER', { value: openDraft, roundIndex: s.currentIndex });
    }
  }
  if (s.role === 'host') {
    const expiredRoundIdx = s.currentIndex;
    setTimeout(() => {
      const cur = gameStore.state;
      if (cur.screen === 'play' && cur.phase === 'question' && cur.currentIndex === expiredRoundIdx) {
        if (peerRoom.serverAuthority) peerRoom.sendToServer('FORCE_REVEAL', { roundIndex: expiredRoundIdx });
        else triggerHostReveal();
      }
    }, 450);
  }
}

// currentQuestion still points at the revealed round here
function celebrateReveal(won) {
  afterSuspense(gameStore.currentQuestion, () => {
    if (won) {
      soundFx.match();
      burstCelebration(34);
    } else {
      soundFx.mismatch();
    }
  });
}

function finalizeReveal() {
  stopTimer();
  const res = gameStore.evaluateRound();
  if (!res) return;
  const myId = gameStore.state.playMode === 'local' ? gameStore.state.players[0]?.id : gameStore.state.myId;
  celebrateReveal(Boolean(res.perPlayer?.[myId]?.won));
}

function triggerHostReveal() {
  if (gameStore.state.phase !== 'question') return;
  stopTimer();
  const roundIdx = gameStore.state.currentIndex;
  const res = gameStore.evaluateRound();
  if (!res) return;
  peerRoom.broadcast('REVEAL_SYNC', {
    roundIndex: roundIdx,
    players: gameStore.state.players,
    answers: gameStore.state.answers,
    result: res,
  });
  if (res.perPlayer?.[gameStore.state.myId]?.won) {
    soundFx.match();
    burstCelebration(34);
  } else {
    soundFx.mismatch();
  }
}

function getInviteUrl(code) {
  const url = new URL(window.location.href);
  url.searchParams.delete('vip');
  url.searchParams.delete('vipRoom');
  url.searchParams.set('room', code);
  return url.toString();
}

function getVipGuestInviteUrl(inviteKey) {
  const url = new URL(window.location.href);
  url.searchParams.delete('room');
  url.searchParams.delete('vip');
  url.searchParams.set('vipRoom', inviteKey);
  return url.toString();
}

function preloadVipArt() {
  for (const info of Object.values(VIP_ART_MAP)) {
    const img = new Image();
    img.src = info.src;
  }
}

function patchAnswerProgress() {
  const s = gameStore.state;
  const countEl = document.getElementById('hud-answered-count');
  if (countEl) {
    const activeTotal = s.players.filter((p) => !p.eliminated).length || s.players.length;
    countEl.textContent = `${Object.keys(s.answers).length}/${activeTotal}`;
  }
  const waitGrid = document.getElementById('waiting-roster');
  if (waitGrid) {
    for (const p of s.players) {
      const done = s.answers[p.id] !== undefined;
      const card = waitGrid.querySelector(`[data-wait-id="${CSS.escape(p.id)}"]`);
      if (!card) continue;
      card.classList.toggle('is-answered', done);
      const st = card.querySelector('.wait-status');
      if (st) {
        st.textContent = done ? 'جاوب!' : 'يفكر...';
        st.style.color = done ? 'var(--status-success)' : 'var(--text-muted)';
      }
    }
  }
}

bindRoomHandlers({
  startTimer,
  stopTimer,
  finalizeReveal,
  triggerHostReveal,
  patchAnswerProgress,
  onHostSpyVote: spyCastVote,
  onHostSpyGuess: spyGuessWord,
  onHostSpyLeave: handleSpyPlayerLeave,
  onSpyResult: recordSpyOutcome,
  onHostStateRestore: restoreHostState,
  onGuestSpyTimerStart: startSpyTimer,
  onSpyTimerStop: stopSpyTimer,
  onHostTabooAction: recordTabooAction,
  onHostTabooSyncGuest: syncTabooToGuest,
  onHostTabooLeave: handleTabooPlayerLeave,
  onGuestTabooTimerStart: startTabooTimer,
  onTabooTimerStop: stopTabooTimer,
});

let lastRenderedScreen = '';
initGameMotion();
function trackTournament() {
  const s = gameStore.state;
  if (s.screen === 'home') {
    if (s.tournament) gameStore.state = { ...s, tournament: null };
    return;
  }
  if (s.role !== 'host' || s.playMode !== 'online') return;
  const next = trackGame(s);
  if (!next) return;
  gameStore.state = { ...s, tournament: next };
  persistRoomSession();
  publishTournament();
}

function render() {
  trackTournament();
  // Preserve typed text & focus across re-renders (e.g. another player adds a question while you are writing)
  const drafts = ['open-answer-input', 'custom-q-input', 'vip-custom-q-input', 'pack-name', 'pack-q-text', 'pack-q-answer', 'pack-q-w1', 'pack-q-w2', 'pack-q-w3']
    .map((id) => document.getElementById(id))
    .filter(Boolean)
    .map((el) => ({
      id: el.id,
      value: el.value,
      focused: document.activeElement === el,
      caret: document.activeElement === el ? el.selectionStart : null,
    }));

  const s = gameStore.state;
  const muted = soundFx.muted;

  appEl.classList.toggle('is-home-shell', s.screen === 'home');
  // A TV screen only exists inside an online room: a local game must never render as one
  const isTvView = Boolean(s.isDisplay) && s.playMode === 'online';
  appEl.classList.toggle('is-display-shell', isTvView && s.screen !== 'home');

  let bodyHtml = '';
  if (s.screen === 'home') bodyHtml = renderHome(s, joinCodeDraft);
  else if (isTvView) bodyHtml = renderDisplay(s, gameStore);
  else if (s.screen === 'lobby') bodyHtml = renderLobby(s);
  else if (s.screen === 'play') bodyHtml = renderPlay(s, gameStore);
  else if (s.screen === 'summary') bodyHtml = renderSummary(s, gameStore);

  const panel = s.screen === 'home' ? '' : renderTournamentPanel(s);
  if (panel) bodyHtml = bodyHtml.replace(/<section\b[^>]*>/, (open) => open + panel);

  const showUnifiedSettings = s.showSettingsModal || s.showThemeModal || s.showStatsModal;

  // The home screen is rebuilt every time because the carousel binds listeners to its nodes
  const viewKey = s.screen === 'home' ? '' : [
    s.screen, s.playMode, s.currentIndex, s.phase, s.localTurnIndex,
    s.spyState?.phase, s.spyState?.revealIdx, s.spyState?.cardVisible, s.tabooState?.phase, s.tabooState?.cardIndex,
  ].join('|');

  renderView(appEl, `
    <header class="bc-topbar">
      <button type="button" class="bc-brand" data-action="brand-home" aria-label="سهرة الشلة — الرئيسية">
        <span class="bc-live-pip" aria-hidden="true"></span>
        <span>سهرة الشلة</span>
      </button>
      <div class="bc-topbar-controls">
        ${IS_NON_PROD ? `
          <span class="pill is-violet" title="هذه النسخة معزولة تماماً عن بيئة اللاعبين المباشرة">
            <span>${ENV_BADGE_LABEL}</span>
          </span>
        ` : ''}
        ${s.isSpy && s.screen !== 'home' ? `
          <span class="pill is-crimson tabular">
            ${icon('eye', 13)}
            <span>${s.playMode === 'online' && s.roomCode ? `الجاسوس #${s.roomCode}` : 'لعبة الجاسوس'}</span>
          </span>
        ` : s.isVip && s.screen !== 'home' ? `
          <span class="pill is-gold tabular">
            ${icon('crown', 13)}
            <span>VIP • ${s.players.length}/8</span>
          </span>
        ` : s.isKids && s.screen !== 'home' ? `
          <span class="pill is-kids tabular">
            ${icon('smile', 13)}
            <span>${s.playMode === 'online' && s.roomCode ? `أطفال #${s.roomCode}` : 'قسم الأطفال'}</span>
          </span>
        ` : s.isEnglish && s.screen !== 'home' ? `
          <span class="pill is-eng tabular">
            ${icon('globe', 13)}
            <span>${s.playMode === 'online' && s.roomCode ? `EN #${s.roomCode}` : 'English Trivia'}</span>
          </span>
        ` : (s.playMode === 'online' && s.roomCode && s.screen !== 'home' ? `
          <span class="pill ${s.connected ? 'is-live' : ''} tabular">
            ${icon(s.connected ? 'wifi' : 'wifiOff', 13)}
            <span>#${s.roomCode} • ${s.players.length}/${s.maxPlayers}</span>
          </span>
        ` : '')}
        <button
          type="button"
          class="bc-icon-btn"
          data-action="toggle-mute"
          aria-label="${muted ? 'تشغيل الصوت' : 'كتم الصوت'}"
          title="${muted ? 'تشغيل الصوت' : 'كتم الصوت'}"
        >
          <svg class="soundwave-svg ${muted ? 'is-muted' : ''}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <rect class="sw-bar sw-1" x="3" y="8" width="2.6" height="8" rx="1.3" />
            <rect class="sw-bar sw-2" x="8.2" y="4" width="2.6" height="16" rx="1.3" />
            <rect class="sw-bar sw-3" x="13.4" y="6" width="2.6" height="12" rx="1.3" />
            <rect class="sw-bar sw-4" x="18.6" y="9" width="2.6" height="6" rx="1.3" />
            ${muted ? `<line x1="3.5" y1="3.5" x2="20.5" y2="20.5" stroke="var(--accent-crimson-hover)" stroke-width="2.4" stroke-linecap="round" />` : ''}
          </svg>
        </button>
        <button
          type="button"
          class="bc-icon-btn"
          data-action="open-settings-modal"
          aria-label="الإعدادات والملف"
          title="الإعدادات والملف"
        >${icon('settings', 19)}</button>
      </div>
    </header>
    ${s.reconnecting && s.playMode === 'online' && s.screen !== 'home' ? `
      <div class="bc-reconnect-banner" role="alert">
        ${icon('wifiOff', 16)}
        <span>انقطع الاتصال — جارٍ إعادة الاتصال...</span>
      </div>
    ` : ''}
    ${bodyHtml}
    ${showUnifiedSettings ? renderSettingsModal(s) : ''}
    ${s.showVipWheel && s.screen === 'play' ? renderVipWheelModal(s) : ''}
  `, viewKey);

  if (s.screen === 'home') {
    mountCardTable();
  } else {
    unmountCardTable();
    if (s.screen === 'lobby' && lastRenderedScreen !== 'lobby') {
      playLobbyEntrance();
    }
  }
  onScreenChange(s, lastRenderedScreen, burstCelebration);
  lastRenderedScreen = s.screen;
  mountRoundMotion(appEl);
  dismissAppSplash();
  requestAnimationFrame(() => animateSegmentedThumbs(appEl));

  drafts.forEach((draft) => {
    const el = document.getElementById(draft.id);
    if (!el) return;
    el.value = draft.value;
    if (draft.focused) {
      el.focus();
      if (typeof draft.caret === 'number') {
        try { el.setSelectionRange(draft.caret, draft.caret); } catch {}
      }
    }
  });
}

gameStore.subscribe(render);
startHostBackup();
applyFontSize();

// This device just inherited leadership of a Spy/Taboo round: rebuild the host-side state
function restoreHostState({ kind, state, elapsedMs, removedPlayerId }) {
  const s = gameStore.state;
  if (s.role !== 'host' || !state) return;
  const startedAt = Date.now() - (Number(elapsedMs) || 0);
  if (kind === 'spy') {
    const iAmSpy = (state.spyIds || []).includes(s.myId);
    gameStore.setState({
      screen: 'play',
      isSpy: true,
      spyState: { ...state, startedAt, myIsSpy: iAmSpy, myWord: iAmSpy ? '' : state.secretWord, cardVisible: false },
    });
    if (removedPlayerId) handleSpyPlayerLeave(removedPlayerId);
    if (gameStore.state.spyState?.phase === 'discuss') startSpyTimer();
    return;
  }
  gameStore.setState({ screen: 'play', isTaboo: true, tabooState: { ...state, turnStartedAt: startedAt } });
  if (removedPlayerId) handleTabooPlayerLeave(removedPlayerId);
  if (gameStore.state.tabooState?.phase === 'turn') startTabooTimer();
  for (const p of gameStore.state.players) if (p.id !== s.myId) syncTabooToGuest(p.id, false);
}

// ---------------- Survive page refresh ----------------
const SESSION_STATE_KEYS = [
  'screen', 'playMode', 'role', 'myId', 'myName', 'roomCode', 'players', 'spectators', 'isSpectator', 'isDisplay', 'maxPlayers',
  'isVip', 'vipMode', 'vipVibe', 'vipSlot', 'vipHostToken', 'vipInviteKey', 'vipCustomQuestions',
  'isKids', 'isEnglish', 'isSpy', 'isMostLikely', 'isTaboo', 'spyState', 'tabooState',
  'gameMode', 'selectedCats', 'difficulty', 'customTimerSec', 'roundCount',
  'kidsCat', 'engCat', 'mostLikelyCat', 'tabooCat', 'tabooDurationSec', 'spyCat', 'spyDurationSec',
  'matchId', 'statsRecorded', 'roomLocked', 'tournament',
];

function persistRoomSession() {
  const s = gameStore.state;
  if (s.playMode !== 'online' || s.screen === 'home') return;
  const peer = peerRoom.getSession();
  if (!peer) return;
  const state = Object.fromEntries(SESSION_STATE_KEYS.map((key) => [key, s[key]]));
  const vip = s.isVip
    ? {
        deck: getServerVipDeck(),
        compat: getServerCompatBank(),
        wheel: getServerWheelPrompts(),
        guestToken: vipGuestToken,
      }
    : null;
  saveRoomSession({ peer, state, vip });
}

gameStore.subscribe(persistRoomSession);

async function restoreRoomSession() {
  const saved = loadRoomSession();
  if (!saved) return;
  // An invite link to a different room wins over the remembered one
  const otherRoom = (joinCodeDraft && joinCodeDraft !== saved.state.roomCode)
    || (pendingVipRoomParam && pendingVipRoomParam !== saved.state.vipInviteKey);
  if (otherRoom) {
    clearRoomSession();
    return;
  }

  if (saved.vip) {
    setServerVipDeck(saved.vip.deck);
    setServerCompatBank(saved.vip.compat);
    setServerWheelPrompts(saved.vip.wheel);
    vipGuestToken = saved.vip.guestToken || '';
  }
  gameStore.setState({ ...saved.state, pendingVipInvite: '', showVipGate: false, connected: false });
  if (saved.state.isEnglish) loadEnglishBank();

  try {
    await peerRoom.resume(saved.peer);
  } catch (err) {
    clearRoomSession();
    leaveToHome();
    showToast(err.message || 'انتهت الغرفة السابقة', 'error');
    return;
  }

  const s = gameStore.state;
  gameStore.setState({ connected: true });
  if (s.isVip) startVipTokenRotation(true);
  if (s.role === 'host') {
    // A question match the server no longer holds cannot be resumed: fall back to the lobby
    if (!peerRoom.hasServerMatch && !s.isSpy && !s.isTaboo && s.screen !== 'lobby') gameStore.setState({ screen: 'lobby' });
    if (gameStore.state.screen === 'lobby' && !peerRoom.hasServerMatch) syncLobbyToAllGuests();
  }
  if (s.isSpy && s.screen === 'play' && s.spyState?.phase === 'discuss') startSpyTimer();
  if (s.isTaboo && s.screen === 'play' && s.tabooState?.phase === 'turn') startTabooTimer();
  showToast('عدت إلى غرفتك 👋', 'gold');
}

function normalizeDigits(str) {
  return String(str || '')
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/\D/g, '');
}

function syncOtpFromDom() {
  const boxes = Array.from(appEl.querySelectorAll('.bc-otp-box'));
  if (!boxes.length) return;
  joinCodeDraft = boxes.map((b) => normalizeDigits(b.value).slice(0, 1)).join('').slice(0, 6);
  if (gameStore.state.screen === 'home') gameStore.state.roomCode = joinCodeDraft;
  boxes.forEach((b) => b.classList.toggle('is-filled', Boolean(b.value)));
}

appEl.addEventListener('input', (e) => {
  if (e.target.classList?.contains('bc-otp-box')) {
    const idx = Number(e.target.dataset.otpIdx);
    const digits = normalizeDigits(e.target.value);
    const boxes = Array.from(appEl.querySelectorAll('.bc-otp-box'));
    if (digits.length > 1) {
      digits.slice(0, 6).split('').forEach((ch, offset) => {
        if (boxes[offset]) boxes[offset].value = ch;
      });
      const focusIdx = Math.min(5, digits.length);
      boxes[focusIdx]?.focus();
    } else {
      e.target.value = digits.slice(0, 1);
      if (e.target.value) {
        soundFx.tap(1);
        if (boxes[idx + 1]) boxes[idx + 1].focus();
      }
    }
    syncOtpFromDom();
    return;
  }

  const key = e.target.dataset.input;
  if (!key) return;
  if (key === 'myName') {
    gameStore.state.myName = e.target.value;
    localStorage.setItem(`${STORAGE_PREFIX}name`, e.target.value);
  } else if (key === 'joinCode') {
    const clean = normalizeDigits(e.target.value).slice(0, 6);
    e.target.value = clean;
    joinCodeDraft = clean;
  } else if (key === 'localName') {
    const idx = Number(e.target.dataset.index);
    const next = [...gameStore.state.localNames];
    next[idx] = e.target.value;
    gameStore.state.localNames = next;
    localStorage.setItem(`${STORAGE_PREFIX}local_names`, JSON.stringify(next));
  }
});

appEl.addEventListener('paste', (e) => {
  if (!e.target.classList?.contains('bc-otp-box')) return;
  const text = normalizeDigits(e.clipboardData?.getData('text') || '').slice(0, 6);
  if (!text) return;
  e.preventDefault();
  const boxes = Array.from(appEl.querySelectorAll('.bc-otp-box'));
  boxes.forEach((b, i) => { b.value = text[i] || ''; });
  syncOtpFromDom();
  boxes[Math.min(5, text.length - 1)]?.focus();
});

appEl.addEventListener('keydown', (e) => {
  if (e.target.classList?.contains('bc-otp-box')) {
    const idx = Number(e.target.dataset.otpIdx);
    const boxes = Array.from(appEl.querySelectorAll('.bc-otp-box'));
    if (e.key === 'Backspace' && !e.target.value && boxes[idx - 1]) {
      soundFx.tap(-1);
      boxes[idx - 1].value = '';
      boxes[idx - 1].focus();
      syncOtpFromDom();
    } else if (e.key === 'ArrowLeft' && boxes[idx - 1]) {
      e.preventDefault();
      boxes[idx - 1].focus();
    } else if (e.key === 'ArrowRight' && boxes[idx + 1]) {
      e.preventDefault();
      boxes[idx + 1].focus();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      appEl.querySelector('[data-action="join-room"]')?.click();
    }
    return;
  }
  if (e.key === 'Enter' && e.target.dataset.input === 'joinCode') {
    e.preventDefault();
    appEl.querySelector('[data-action="join-room"]')?.click();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  const s = gameStore.state;
  if (s.showSettingsModal || s.showThemeModal || s.showStatsModal) {
    gameStore.setState({ showSettingsModal: false, showThemeModal: false, showStatsModal: false });
  } else if (s.showDailyModal) gameStore.setState({ showDailyModal: false });
  else if (s.showMostLikelyGate) gameStore.setState({ showMostLikelyGate: false });
  else if (s.showTabooGate) gameStore.setState({ showTabooGate: false });
  else if (s.showVipWheel) {
    clearVipWheelTimers();
    gameStore.setState({
      showVipWheel: false,
      vipWheelState: { ...(s.vipWheelState || {}), spinning: false },
    });
  }
  else if (s.showSpyGate) gameStore.setState({ showSpyGate: false });
  else if (s.showKidsGate) gameStore.setState({ showKidsGate: false });
  else if (s.showEnglishGate) gameStore.setState({ showEnglishGate: false });
  else if (s.showVipGate) gameStore.setState({ showVipGate: false, vipGateError: '' });
  else if (s.pendingVipInvite) {
    try { window.history.replaceState({}, '', window.location.pathname); } catch {}
    gameStore.setState({ pendingVipInvite: '', vipGateError: '' });
  } else if (s.showCustomModal) gameStore.setState({ showCustomModal: false });
});

appEl.addEventListener('submit', (e) => {
  const form = e.target.closest('form');
  if (!form) return;
  e.preventDefault();

  if (form.dataset.form === 'open-answer') {
    const inputEl = form.querySelector('#open-answer-input');
    let val = (inputEl?.value || '').trim();
    if (val && gameStore.currentQuestion?.type === 'number') {
      const n = parseNumberAnswer(val);
      if (n === null) {
        showToast('اكتب رقماً فقط', 'error');
        inputEl?.focus();
        return;
      }
      val = String(n);
    }
    if (!val) {
      showToast('اكتب إجابتك أولاً', 'error');
      inputEl?.focus();
      return;
    }
    handlePickAnswer(val);
    return;
  }

  if (form.dataset.form === 'vip-enter') {
    const nameVal = (form.querySelector('#vip-name-input')?.value || '').trim();
    const passVal = (form.querySelector('#vip-pass-input')?.value || '').trim();
    handleVipEnter(nameVal, passVal);
    return;
  }

  if (form.dataset.form === 'vip-guest-join') {
    const nameVal = (form.querySelector('#vip-guest-name-input')?.value || '').trim();
    handleVipGuestJoin(nameVal);
    return;
  }

  if (form.dataset.form === 'new-pack') {
    const created = savePack({ name: form.querySelector('#pack-name')?.value, questions: [] });
    if (!created) { showToast('وصلت للحد الأقصى من الحزم', 'error'); return; }
    gameStore.setState({ editingPackId: created.id });
    return;
  }

  if (form.dataset.form === 'pack-question') {
    const pack = loadPacks().find((p) => p.id === gameStore.state.editingPackId);
    if (!pack) return;
    const val = (id) => (form.querySelector(id)?.value || '').trim();
    const question = { text: val('#pack-q-text'), answer: val('#pack-q-answer'), wrong: ['#pack-q-w1', '#pack-q-w2', '#pack-q-w3'].map(val).filter(Boolean) };
    const index = gameStore.state.editingQuestion;
    const questions = [...pack.questions];
    if (index >= 0 && index < questions.length) questions[index] = question;
    else questions.push(question);
    const saved = savePack({ ...pack, questions });
    if (!saved || saved.questions.length !== questions.length) { showToast('تأكد أن الإجابة الصحيحة مختلفة عن الخاطئة، وأن الحزمة غير ممتلئة', 'error'); return; }
    form.reset();
    gameStore.setState({ editingQuestion: -1 });
    return;
  }

  if (form.dataset.form === 'vip-custom-q') {
    const inputEl = form.querySelector('#vip-custom-q-input');
    const text = (inputEl?.value || '').trim().slice(0, 140);
    if (!text) return;
    const list = gameStore.state.vipCustomQuestions || [];
    if (list.length >= 10) return;
    const next = [
      ...list,
      { id: `vip-cust-${Date.now()}`, type: 'open', text, placeholder: 'اكتب إجابتك بصراحة...', art: 'candle' },
    ];
    inputEl.value = '';
    gameStore.setState({ vipCustomQuestions: next });
    soundFx.pop();
    showToast(`تمت إضافة سؤالك الخاص للجلسة (${next.length}/10)`, 'gold');
    return;
  }

  if (form.dataset.form === 'custom-question') {
    const text = (form.querySelector('#custom-q-input')?.value || '').trim();
    if (!text) return;
    const s = gameStore.state;
    const myKey = s.playMode === 'online' ? s.myId : 'local-host';
    const used = s.customCountByPlayer[myKey] || 0;
    if (used >= 3) {
      showToast('وصلت للحد الأقصى (3 أسئلة مخصصة بالجلسة)', 'error');
      gameStore.setState({ showCustomModal: false });
      return;
    }
    const me = s.players.find((p) => p.id === s.myId);
    const author = s.playMode === 'online' ? (me?.name || 'عضو') : '';
    gameStore.setState({
      customCountByPlayer: { ...s.customCountByPlayer, [myKey]: used + 1 },
      showCustomModal: false,
    });
    if (s.playMode === 'online' && peerRoom.serverAuthority) {
      peerRoom.sendToServer('CUSTOM_Q', { text, author });
      return;
    }
    gameStore.injectCustomQuestion(text, author);
    if (s.playMode === 'online') {
      if (s.role === 'host') peerRoom.broadcast('CUSTOM_Q', { text, author });
      else peerRoom.sendToHost('CUSTOM_Q', { text, author });
    }
    soundFx.pop();
    showToast('تمت إضافة سؤالك للجولة الجاية!', 'gold');
  }
});

const ACTION_MODULES = [settingsActions, partyActions, tabooActions, vipActions, spyActions];
const actionContext = { RESET_MODE_FLAGS, clearVipWheelTimers, copyText, createOnlineRoom, getVipGuestInviteUrl, handleSpinVipWheel, lock, render, startTimer };

appEl.addEventListener('click', async (e) => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const action = btn.dataset.action;
  const s = gameStore.state;

  const actionModule = ACTION_MODULES.find((m) => m.actions.has(action));
  if (actionModule) {
    await actionModule.handle({ action, btn, e, s }, actionContext);
    return;
  }

  if (action === 'open-daily-modal') {
    soundFx.tap();
    gameStore.setState({ showDailyModal: true, errorMsg: '' });
  } else if (action === 'close-daily-modal' || (action === 'close-daily-modal-bg' && e.target === btn)) {
    gameStore.setState({ showDailyModal: false });
  } else if (action === 'start-daily-challenge') {
    soundFx.joined();
    const p1 = makePlayer('local-0', s.myName || 'بطل اليوم', 0, true);
    gameStore.setState({
      isDaily: true,
      isMostLikely: false,
      isTaboo: false,
      isSpy: false,
      isKids: false,
      isEnglish: false,
      isVip: false,
      gameMode: 'classic',
      showDailyModal: false,
      playMode: 'local',
      role: 'host',
      myId: p1.id,
      players: [p1],
    });
    gameStore.startMatch();
    startTimer();
  } else if (action === 'share-daily-result') {
    soundFx.stamp();
    const entry = s.dailyResult || getTodayDailyResult();
    if (entry) {
      const ds = loadDailyState();
      await copyText(buildDailyShareText(entry, ds.currentStreak || 1), 'تم نسخ نتيجة تحدي اليوم — الصقها في واتساب! 🔥');
    }
  } else if (action === 'buzz-claim') {
    const pid = btn.dataset.player || s.myId;
    if (s.playMode === 'online') {
      peerRoom.sendToServer('BUZZ_CLAIM', { roundIndex: s.currentIndex });
    } else if (gameStore.claimBuzzerLocal(pid)) {
      soundFx.buzzer();
    }
  } else if (action === 'buzz-answer') {
    const val = btn.dataset.value;
    if (s.playMode === 'online') {
      soundFx.lockIn();
      peerRoom.sendToServer('BUZZ_ANSWER', { value: val, roundIndex: s.currentIndex });
    } else {
      soundFx.lockIn();
      const res = gameStore.submitBuzzerLocal(s.buzzerHolder, val);
      if (res.resolved) {
        finalizeReveal();
      } else {
        soundFx.mismatch();
        showToast('إجابة خاطئة (-50)! الجرس مفتوح للبقية 🔔', 'error');
      }
    }
  } else if (action === 'toggle-invite') {
    soundFx.tap();
    gameStore.setState({ showInvite: !s.showInvite });
  } else if (action === 'toggle-qr') {
    soundFx.tap();
    gameStore.setState({ showQr: !s.showQr });
  } else if (action === 'toggle-room-lock') {
    if (s.role !== 'host' || s.playMode !== 'online') return;
    soundFx.tap();
    peerRoom.setRoomLock(!s.roomLocked);
    showToast(s.roomLocked ? 'فُتحت الغرفة للانضمام' : 'قُفلت الغرفة — لن يدخل لاعبون جدد', 'gold');
  } else if (action === 'transfer-host') {
    if (s.role !== 'host' || s.playMode !== 'online') return;
    const targetId = btn.dataset.player;
    if (!targetId) return;
    soundFx.pop();
    peerRoom.sendToServer('TRANSFER_HOST', { targetId });
  } else if (action === 'install-pwa') {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      try { await deferredInstallPrompt.userChoice; } catch {}
      deferredInstallPrompt = null;
      gameStore.setState({ canInstallPwa: false });
    }
  } else if (action === 'brand-home' && s.screen !== 'home') {
    if (s.screen === 'play' && !window.confirm('هل تريد الخروج من الجولة الحالية؟')) return;
    leaveToHome();
  } else if (action === 'set-play-mode') {
    soundFx.tap();
    gameStore.setState({ playMode: btn.dataset.mode, errorMsg: '' });
  } else if (action === 'select-max-players') {
    soundFx.tap();
    const maxPlayers = Number(btn.dataset.count);
    gameStore.setState({ maxPlayers });
    if (s.screen === 'lobby' && s.role === 'host') syncLobbyToAllGuests();
  } else if (action === 'select-local-count') {
    soundFx.tap();
    gameStore.setState({ localPlayerCount: Number(btn.dataset.count) });
  } else if (action === 'toggle-cat') {
    const cat = btn.dataset.cat;
    const wasSelected = s.selectedCats.includes(cat);
    soundFx.tap(cat === 'all' ? 1 : (wasSelected ? -1 : 1));
    let next = [...s.selectedCats];
    if (cat === 'all') {
      next = ['all'];
    } else {
      next = next.filter((c) => c !== 'all');
      if (next.includes(cat)) next = next.filter((c) => c !== cat);
      else next.push(cat);
      if (next.length === 0) next = ['all'];
    }
    gameStore.setState({ selectedCats: next, activePackId: '' });
    if (s.screen === 'lobby' && s.role === 'host') syncLobbyToAllGuests();
  } else if (action === 'select-game-mode') {
    soundFx.tap();
    const gm = ['classic', 'teams', 'survival', 'buzzer', 'closest'].includes(btn.dataset.mode) ? btn.dataset.mode : 'classic';
    gameStore.setState({ gameMode: gm });
    if (s.screen === 'lobby' && s.role === 'host') syncLobbyToAllGuests();
  } else if (action === 'toggle-player-team') {
    if (s.role !== 'host') return;
    soundFx.tap();
    gameStore.togglePlayerTeam(btn.dataset.player);
    if (s.screen === 'lobby') syncLobbyToAllGuests();
  } else if (action === 'use-lifeline') {
    const kind = btn.dataset.kind;
    if (s.playMode === 'online' && peerRoom.serverAuthority) {
      soundFx.tap();
      peerRoom.sendToServer('USE_LIFELINE', { kind, roundIndex: s.currentIndex });
      return;
    }
    const activeId = gameStore.activePlayerId;
    const res = gameStore.useLifeline(activeId, kind);
    if (!res) return;
    soundFx.lifeline();
    if (s.playMode === 'online') {
      if (s.role === 'guest') {
        peerRoom.sendToHost('USE_LIFELINE', { kind, roundIndex: s.currentIndex });
      } else if (kind === 'time') {
        const me = s.players.find((p) => p.id === s.myId);
        peerRoom.broadcast('EXTEND_TIME', {
          roundIndex: s.currentIndex,
          addedSec: 10,
          byName: me?.name || 'القائد',
        });
      }
    }
    if (kind === 'fifty') showToast('50:50 — تم حذف إجابتين خاطئتين!', 'gold');
    else if (kind === 'time') showToast('+10 ثوانٍ إضافية للتفكير!', 'gold');
    else if (kind === 'double') showToast('بطاقة ×2 مُفعّلة — نقاطك مضاعفة لهذه الجولة!', 'gold');
  } else if (action === 'share-winner-card') {
    soundFx.pop();
    const ranked = gameStore.getRankedPlayers();
    const teamScores = s.gameMode === 'teams' && !s.isVip ? gameStore.getTeamScores() : null;
    const outcome = await generateAndShareWinnerCard(s, ranked, teamScores);
    if (outcome === 'downloaded') showToast('تم حفظ بطاقة الفوز كصورة — شاركها مع الشلة!', 'gold');
    else if (outcome === 'shared') showToast('تمت مشاركة بطاقة الفوز بنجاح!', 'gold');
  } else if (action === 'select-difficulty') {
    soundFx.tap();
    const diff = ['all', 'easy', 'medium', 'hard'].includes(btn.dataset.difficulty) ? btn.dataset.difficulty : 'all';
    gameStore.setState({ difficulty: diff });
    if (s.screen === 'lobby' && s.role === 'host') syncLobbyToAllGuests();
  } else if (action === 'select-timer') {
    soundFx.tap();
    const sec = Number(btn.dataset.seconds);
    const valid = sec === 0 || [10, 15, 20, 30, 45].includes(sec) ? sec : 0;
    gameStore.setState({ customTimerSec: valid });
    if (s.screen === 'lobby' && s.role === 'host') syncLobbyToAllGuests();
  } else if (action === 'select-rounds') {
    soundFx.tap();
    gameStore.setState({ roundCount: Number(btn.dataset.rounds) });
    if (s.screen === 'lobby' && s.role === 'host') syncLobbyToAllGuests();
  } else if (action === 'create-room') {
    await createOnlineRoom();
  } else if (action === 'join-display') {
    await joinOnlineRoom({ display: true });
  } else if (action === 'join-room') {
    await joinOnlineRoom();
  } else if (action === 'copy-link') {
    soundFx.stamp();
    popBoardingPassCodeTiles();
    await copyText(getInviteUrl(s.roomCode), 'تم نسخ رابط دعوة شلتنا!');
  } else if (action === 'copy-code') {
    soundFx.stamp();
    popBoardingPassCodeTiles();
    await copyText(s.roomCode, `تم نسخ الكود ${s.roomCode}`);
  } else if (action === 'share-whatsapp') {
    soundFx.tap();
    const msg = s.isSpy
      ? `تعالوا نلعب لعبة الجاسوس (الدخيل بالشلة) أونلاين في شلتنا! كود الغرفة: ${s.roomCode}\n${getInviteUrl(s.roomCode)}`
      : s.isKids
        ? `تعالوا نلعب قسم الأطفال التعليمي وألغاز الذكاء في شلتنا! كود الغرفة: ${s.roomCode}\n${getInviteUrl(s.roomCode)}`
        : s.isEnglish
          ? `Join our English Trivia challenge on Shillatna! Room code: ${s.roomCode}\n${getInviteUrl(s.roomCode)}`
          : `تعالوا نلعب تحدي شلتنا أونلاين! كود الغرفة: ${s.roomCode}\n${getInviteUrl(s.roomCode)}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  } else if (action === 'start-local') {
    soundFx.joined();
    await Promise.race([loadMegaBank(s.selectedCats), new Promise((resolve) => setTimeout(resolve, 5000))]);
    const count = Math.max(2, s.localPlayerCount || 2);
    const players = Array.from({ length: count }, (_, i) =>
      makePlayer(`local-${i}`, s.localNames[i] || `لاعب ${i + 1}`, i, i === 0)
    );
    gameStore.setState({
      isKids: false,
      isEnglish: false,
      isVip: false,
      isSpy: false,
      isMostLikely: false,
      isTaboo: false,
      isDaily: false,
      isSpectator: false,
      localPlayerCount: count,
      players,
      playMode: 'local',
      role: 'host',
      myId: players[0].id,
    });
    gameStore.startMatch();
    startTimer();
  } else if (action === 'start-online' || action === 'rematch') {
    if (lock.busy) return;
    lock.busy = true;
    soundFx.joined();
    try {
      if (s.isEnglish) await loadEnglishBank();
      await ensureQuestionBank();
      const cur = gameStore.state;
      if (cur.screen === 'home') return;
      // Promote any waiting Spectators into active players before starting/rematching (up to maxPlayers)!
      if (cur.playMode === 'online' && cur.role === 'host') {
        gameStore.promoteSpectators();
      }
      const latest = gameStore.state;
      if (latest.playMode === 'online' && peerRoom.serverAuthority) {
        const deck = gameStore.buildDeckForCurrentSettings();
        peerRoom.sendToServer('START_MATCH', {
          deck,
          players: latest.players,
          gameMode: latest.gameMode,
          customTimerSec: latest.customTimerSec,
          isVip: latest.isVip,
          isCompat: latest.isVip && latest.vipMode === 'compat',
          isKids: latest.isKids,
          isEnglish: latest.isEnglish,
          isMostLikely: latest.isMostLikely,
        });
        return;
      }
      const deck = gameStore.startMatch();
      if (latest.playMode === 'online') {
        peerRoom.broadcast('START_MATCH', { deck, players: gameStore.state.players });
      }
      startTimer();
    } finally {
      lock.busy = false;
    }
  } else if (action === 'pick-answer') {
    handlePickAnswer(btn.dataset.value);
  } else if (action === 'force-reveal') {
    if (s.playMode === 'online' && s.role === 'host' && s.phase === 'question') {
      soundFx.tap();
      if (peerRoom.serverAuthority) peerRoom.sendToServer('FORCE_REVEAL', { roundIndex: s.currentIndex });
      else triggerHostReveal();
    }
  } else if (action === 'unlock-pass') {
    soundFx.tap();
    const q = gameStore.currentQuestion;
    const dur = gameStore.getQuestionTime(q);
    gameStore.setState({
      phase: 'question',
      roundStartedAt: Date.now(),
      roundDurationSec: dur,
      timeLeft: dur,
    });
    startTimer();
  } else if (action === 'vote-open') {
    const targetId = btn.dataset.target;
    const voterId = s.playMode === 'local' ? 'local-group' : s.myId;
    if (s.playMode === 'online' && peerRoom.serverAuthority) {
      peerRoom.sendToServer('OPEN_VOTE', { targetId });
      return;
    }
    if (s.playMode === 'online' && s.role === 'guest') {
      peerRoom.sendToHost('OPEN_VOTE', { targetId });
    } else if (gameStore.voteBestOpenAnswer(voterId, targetId)) {
      soundFx.match();
      burstCelebration(22);
      if (s.playMode === 'online') {
        peerRoom.broadcast('OPEN_VOTE_SYNC', {
          openVotes: gameStore.state.openVotes,
          players: gameStore.state.players,
        });
      }
    }
  } else if (action === 'next-round') {
    if (s.phase !== 'reveal' || lock.busy) return;
    lock.busy = true;
    setTimeout(() => { lock.busy = false; }, 350);
    soundFx.tap();
    if (s.playMode === 'online' && peerRoom.serverAuthority) {
      const nextIdx = s.currentIndex + 1;
      const tb = nextIdx >= s.deck.length && gameStore.needsTieBreaker()
        ? gameStore.buildTieBreakerQuestion()
        : null;
      peerRoom.sendToServer('NEXT_ROUND', { tieBreakerQuestion: tb });
      return;
    }
    const { continued, tieBreaker } = gameStore.nextRound();
    if (s.playMode === 'online') {
      peerRoom.broadcast('NEXT_ROUND', { tieBreakerQuestion: tieBreaker || null });
    }
    if (continued) {
      if (tieBreaker) showToast('تعادل مثير! جولة فاصلة لحسم الصدارة!', 'gold');
      startTimer();
    } else {
      stopTimer();
      soundFx.fanfare();
      burstCelebration(60);
    }
  } else if (action === 'send-reaction') {
    const now = Date.now();
    if (now - lastLocalReactionAt < 650) return;
    lastLocalReactionAt = now;
    const reactionId = btn.dataset.reaction;
    const me = s.players.find((p) => p.id === s.myId);
    const senderName = s.playMode === 'online' ? (me?.name || '') : '';
    soundFx.pop();
    spawnReaction(reactionId, senderName);
    if (s.playMode === 'online') {
      if (s.role === 'host') peerRoom.broadcast('REACTION', { reactionId, senderName });
      else peerRoom.sendToHost('REACTION', { reactionId, senderName });
    }
  } else if (action === 'open-custom-modal') {
    soundFx.tap();
    gameStore.setState({ showCustomModal: true });
  } else if (action === 'close-custom-modal' || (action === 'close-custom-modal-bg' && e.target === btn)) {
    gameStore.setState({ showCustomModal: false });
  } else if (action === 'back-lobby') {
    stopTimer();
    stopSpyTimer();
    stopTabooTimer();
    clearVipWheelTimers();
    gameStore.promoteSpectators();
    gameStore.setState({ screen: 'lobby', showVipWheel: false });
    syncLobbyToAllGuests();
  } else if (action.startsWith('tourney-')) {
    if (s.role !== 'host' || s.playMode !== 'online') return;
    soundFx.tap();
    if (action === 'tourney-start') gameStore.setState({ tournament: newTournament() });
    else if (action === 'tourney-stop') gameStore.setState({ tournament: null });
    else if (action === 'tourney-finish' && s.tournament) {
      gameStore.setState({ tournament: { ...s.tournament, over: true } });
      soundFx.fanfare();
      burstCelebration(90);
    } else if (action === 'tourney-game' && s.screen === 'lobby') {
      const flags = gameFlags(btn.dataset.game);
      if (flags) gameStore.setState(flags);
    }
    publishTournament();
    if (action === 'tourney-game') syncLobbyToAllGuests();
  } else if (action === 'leave-room' || action === 'back-home') {
    leaveToHome();
  }
});

async function createOnlineRoom({ isKids = false, isEnglish = false, isSpy = false, isMostLikely = false, isTaboo = false } = {}) {
  if (gameStore.state.connecting) return;
  soundFx.tap();
  const name = (gameStore.state.myName || '').trim() || (isKids ? 'البطل' : isEnglish ? 'Host' : 'القائد');
  const hostPlayer = makePlayer('host', name, 0, true);
  const curMax = gameStore.state.maxPlayers || 6;
  const safeMaxPlayers = isSpy ? Math.max(4, curMax) : isTaboo ? Math.max(4, curMax) : curMax;
  gameStore.setState({
    playMode: 'online',
    role: 'host',
    myId: 'host',
    myName: name,
    maxPlayers: safeMaxPlayers,
    gameMode: (isMostLikely || isSpy || isTaboo) ? 'classic' : gameStore.state.gameMode,
    isKids,
    isEnglish,
    isSpy,
    isMostLikely,
    isTaboo,
    isDaily: false,
    isVip: false,
    isSpectator: false,
    spectators: [],
    showKidsGate: false,
    showEnglishGate: false,
    showSpyGate: false,
    showMostLikelyGate: false,
    showTabooGate: false,
    spyState: null,
    tabooState: null,
    players: [hostPlayer],
    connecting: true,
    errorMsg: '',
  });
  try {
    const { code } = await peerRoom.createRoom();
    gameStore.setState({
      screen: 'lobby',
      roomCode: code,
      connected: true,
      connecting: false,
    });
    showToast(
      isSpy
        ? `غرفة الجاسوس مفتوحة بالكود #${code}`
        : isTaboo
          ? `غرفة الكلمة الممنوعة مفتوحة بالكود #${code}`
          : isMostLikely
            ? `غرفة «مين فينا؟» مفتوحة بالكود #${code}`
            : isKids
              ? `غرفة الأطفال مفتوحة بالكود #${code}`
              : isEnglish
                ? `غرفة English Trivia مفتوحة بالكود #${code}`
                : `غرفة شلتنا مفتوحة بالكود #${code}`,
      'gold'
    );
  } catch (err) {
    gameStore.setState({ isKids: false, isEnglish: false, isSpy: false, isMostLikely: false, isTaboo: false, connecting: false, errorMsg: err.message });
  }
}

function handleSpinVipWheel() {
  const s = gameStore.state;
  const w = s.vipWheelState || {};
  if (w.spinning) return;
  const segIdx = Math.floor(Math.random() * VIP_WHEEL_SEGMENTS.length);
  const seg = VIP_WHEEL_SEGMENTS[segIdx];
  const slice = 360 / VIP_WHEEL_SEGMENTS.length;
  const targetOffset = 360 - (segIdx * slice + slice / 2);
  const baseAngle = Math.ceil((w.angle || 0) / 360) * 360;
  const nextAngle = baseAngle + 1440 + targetOffset + (Math.random() * 16 - 8);

  const usedSet = new Set(w.usedKeys || []);
  const picked = pickWheelPrompt(seg.id, usedSet);
  usedSet.add(picked.key);
  const roster = s.players.length ? s.players : [{ name: s.myName || 'أنت' }];
  const targetPlayer = roster[Math.floor(Math.random() * roster.length)].name;

  const prevAngle = Number(w.angle) || 0;
  const spinningState = {
    spinning: true,
    angle: nextAngle,
    targetPlayer,
    segment: seg,
    prompt: picked.text,
    usedKeys: [...usedSet],
  };
  gameStore.setState({ vipWheelState: spinningState });
  // Visually spin the newly rendered wheel via GSAP (CSS transitions do not fire on freshly mounted innerHTML nodes)
  const wheelEl = document.querySelector('.wheel-spinner');
  if (wheelEl) {
    gsap.fromTo(
      wheelEl,
      { rotation: prevAngle },
      { rotation: nextAngle, duration: 3.35, ease: 'power3.out' }
    );
  }
  if (s.playMode === 'online' && s.role === 'host') {
    peerRoom.broadcast('VIP_WHEEL_SPIN', spinningState);
  }

  clearVipWheelTimers();
  let ticks = 0;
  vipWheelTickId = setInterval(() => {
    soundFx.wheelTick();
    ticks += 1;
    if (ticks >= 12) {
      clearInterval(vipWheelTickId);
      vipWheelTickId = null;
    }
  }, 240);

  vipWheelDoneId = setTimeout(() => {
    clearVipWheelTimers();
    if (!gameStore.state.showVipWheel || !gameStore.state.isVip) return;
    const settled = { ...spinningState, spinning: false };
    gameStore.setState({ vipWheelState: settled });
    if (gameStore.state.playMode === 'online' && gameStore.state.role === 'host') {
      peerRoom.broadcast('VIP_WHEEL_SPIN', settled);
    }
    soundFx.match();
    burstCelebration(30);
  }, 3450);
}

async function joinOnlineRoom({ display = false } = {}) {
  if (gameStore.state.connecting) return;
  syncOtpFromDom();
  soundFx.tap();
  const name = (gameStore.state.myName || '').trim() || 'صديق';
  gameStore.setState({
    ...RESET_MODE_FLAGS,
    playMode: 'online',
    role: 'guest',
    gameMode: 'classic',
    isDisplay: display,
    myName: name,
    connecting: true,
    errorMsg: '',
  });
  try {
    const { code, peerId } = await peerRoom.joinRoom(joinCodeDraft.trim());
    gameStore.setState({
      screen: 'lobby',
      myId: peerId,
      roomCode: code,
      connected: true,
      connecting: false,
    });
  } catch (err) {
    gameStore.setState({ role: 'host', isDisplay: false, connecting: false, errorMsg: err.message });
  }
}

function handlePickAnswer(value) {
  const s = gameStore.state;
  if (s.phase !== 'question') return;
  soundFx.lockIn();

  if (s.playMode === 'local') {
    const activeId = gameStore.activePlayerId;
    gameStore.recordAnswer(activeId, value);
    advanceLocalTurnOrReveal();
    return;
  }

  if (s.answers[s.myId] !== undefined) return;

  if (peerRoom.serverAuthority) {
    const sent = peerRoom.sendToServer('SUBMIT_ANSWER', { value, roundIndex: s.currentIndex });
    if (!sent) {
      showToast('تعذر إرسال الإجابة — تحقق من الاتصال وحاول مجدداً', 'error');
      return;
    }
    gameStore.recordAnswer(s.myId, value);
    return;
  }

  if (s.role === 'guest') {
    const sent = peerRoom.sendToHost('SUBMIT_ANSWER', { value, roundIndex: s.currentIndex });
    if (!sent) {
      showToast('تعذر إرسال الإجابة — تحقق من الاتصال وحاول مجدداً', 'error');
      return;
    }
    gameStore.recordAnswer(s.myId, value);
  } else {
    const nextAnswers = gameStore.recordAnswer(s.myId, value);
    peerRoom.broadcast('ANSWER_COUNT', { roundIndex: s.currentIndex, answeredIds: Object.keys(nextAnswers) });
    if (gameStore.allPlayersAnswered(nextAnswers)) {
      triggerHostReveal();
    }
  }
}

function advanceLocalTurnOrReveal() {
  const s = gameStore.state;
  const nextIdx = gameStore.getNextAliveLocalIndex(s.localTurnIndex + 1);
  if (nextIdx >= 0 && nextIdx < s.players.length) {
    stopTimer();
    gameStore.setState({ phase: 'pass', localTurnIndex: nextIdx, fiftyEliminated: [] });
  } else {
    finalizeReveal();
  }
}

async function handleVipEnter(rawName, rawPass) {
  if (gameStore.state.connecting) return;
  soundFx.tap();
  if (rawName) {
    gameStore.state.myName = rawName;
    localStorage.setItem(`${STORAGE_PREFIX}name`, rawName);
  }
  gameStore.setState({ connecting: true, vipGateError: '' });

  let auth;
  try {
    auth = await authenticateVipServer(rawPass);
  } catch (err) {
    soundFx.mismatch();
    gameStore.setState({ connecting: false, vipGateError: err.message });
    return;
  }

  setServerVipDeck(auth.questions);
  setServerCompatBank(auth.compat);
  setServerWheelPrompts(auth.wheelPrompts);
  preloadVipArt();
  const displayName = rawName || auth.slot.label;
  localStorage.setItem(`${STORAGE_PREFIX}name`, displayName);

  // Local Same-Device VIP session (still authenticated via Cloudflare Worker!)
  if (gameStore.state.vipGateMode === 'local') {
    revokeVipInviteServer(auth.hostToken);
    soundFx.joined();
    const p1 = makePlayer('local-0', displayName, 0, true, auth.slot);
    const p2 = makePlayer('local-1', gameStore.state.localNames[1] || 'الشريك', 1, false);
    gameStore.setState({
      ...RESET_MODE_FLAGS,
      isVip: true,
      gameMode: 'classic',
      vipSlot: auth.slot,
      vipHostToken: '',
      vipInviteKey: '',
      myName: displayName,
      playMode: 'local',
      role: 'host',
      myId: p1.id,
      players: [p1, p2],
      connecting: false,
      showVipGate: false,
      vipGateError: '',
    });
    gameStore.startMatch();
    startTimer();
    return;
  }

  // Dedicated Private VIP Room using server-issued 64-bit random invite key
  const hostPlayer = makePlayer('host', displayName, 0, true, auth.slot);
  gameStore.setState({
    ...RESET_MODE_FLAGS,
    isVip: true,
    gameMode: 'classic',
    vipSlot: auth.slot,
    vipHostToken: auth.hostToken,
    vipInviteKey: auth.inviteKey,
    myName: displayName,
    playMode: 'online',
    role: 'host',
    myId: 'host',
    players: [hostPlayer],
    maxPlayers: 8,
    connecting: true,
    vipGateError: '',
  });

  try {
    await peerRoom.createVipRoomWithKey(auth.inviteKey, auth.hostToken);
    startVipTokenRotation();
    gameStore.setState({
      screen: 'lobby',
      roomCode: 'VIP',
      connected: true,
      connecting: false,
      showVipGate: false,
    });
    showToast(`غرفة كبار الشخصيات مفتوحة الآن — أرسل رابط الدعوة لأي ضيف تريد!`, 'gold');
  } catch (err) {
    revokeVipInviteServer(auth.hostToken);
    clearServerVipDeck();
    gameStore.setState({
      isVip: false,
      vipHostToken: '',
      vipInviteKey: '',
      connecting: false,
      vipGateError: err.message,
    });
  }
}

async function handleVipGuestJoin(rawName) {
  if (gameStore.state.connecting) return;
  soundFx.tap();
  const displayName = rawName || 'ضيف';
  const inviteKey = gameStore.state.pendingVipInvite;
  localStorage.setItem(`${STORAGE_PREFIX}name`, displayName);

  gameStore.setState({
    isVip: true,
    vipInviteKey: inviteKey,
    myName: displayName,
    playMode: 'online',
    role: 'guest',
    connecting: true,
    vipGateError: '',
  });

  try {
    // Verify invite link with Cloudflare Worker before opening WebSocket connection
    const verifyRes = await verifyVipGuestInviteServer(inviteKey);
    vipGuestToken = verifyRes?.guestToken || '';
    preloadVipArt();
    const res = await peerRoom.joinVipRoomByInvite(inviteKey);
    startVipTokenRotation();
    gameStore.setState({
      screen: 'lobby',
      myId: res.peerId,
      roomCode: 'VIP',
      connected: true,
      connecting: false,
      pendingVipInvite: '',
    });
  } catch (err) {
    gameStore.setState({
      isVip: false,
      vipInviteKey: '',
      connecting: false,
      vipGateError: err.message,
    });
  }
}

function leaveToHome() {
  stopTimer();
  stopSpyTimer();
  stopTabooTimer();
  stopVipTokenRotation();
  clearVipWheelTimers();
  vipGuestToken = '';
  const s = gameStore.state;
  const shouldMigrate = s.playMode === 'online' && s.role === 'host' && !s.isVip && s.players.length > 1;
  if (s.isVip && s.role === 'host' && s.vipHostToken) {
    revokeVipInviteServer(s.vipHostToken);
  }
  clearServerVipDeck();
  setServerCompatBank([]);
  setServerWheelPrompts({});
  clearRoomSession();
  peerRoom.destroy(!shouldMigrate, shouldMigrate);
  joinCodeDraft = '';
  try { window.history.replaceState({}, '', window.location.pathname); } catch {}
  gameStore.setState({
    screen: 'home',
    roomCode: '',
    isVip: false,
    vipMode: 'classic',
    vipCustomQuestions: [],
    showVipWheel: false,
    isKids: false,
    isEnglish: false,
    isSpy: false,
    isMostLikely: false,
    isTaboo: false,
    isDaily: false,
    isSpectator: false,
    spectators: [],
    showKidsGate: false,
    showEnglishGate: false,
    showSpyGate: false,
    showMostLikelyGate: false,
    showTabooGate: false,
    showDailyModal: false,
    spyState: null,
    tabooState: null,
    fiftyEliminated: [],
    personalDoubles: {},
    buzzerHolder: null,
    buzzerLockedOut: [],
    buzzerPausedAt: 0,
    buzzerDeadline: 0,
    buzzerWinner: null,
    buzzerPenalties: {},
    vipSlot: null,
    vipHostToken: '',
    vipInviteKey: '',
    pendingVipInvite: '',
    roomLocked: false,
    matchId: '',
    showQr: false,
    showInvite: false,
    isDisplay: false,
    reconnecting: false,
    players: [],
    connected: false,
    connecting: false,
    errorMsg: '',
    showCustomModal: false,
    showVipGate: false,
    vipGateError: '',
  });
}

// A refresh is not a "leave": keep the seat and come back to it
window.addEventListener('pagehide', persistRoomSession);

async function copyText(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg, 'gold');
  } catch {
    showToast('انسخ الكود يدوياً: ' + text);
  }
}

if (joinCodeDraft) gameStore.state.roomCode = joinCodeDraft;
const pendingVipRoomParam = (urlParams.get('vipRoom') || '').trim();
if (pendingVipRoomParam) {
  gameStore.state.pendingVipInvite = pendingVipRoomParam;
} else if (urlParams.get('vip') === '1') {
  gameStore.state.showVipGate = true;
}
render();
restoreRoomSession();
importPackFromLink();

function importPackFromLink() {
  const match = window.location.hash.match(/^#pack=([A-Za-z0-9_-]+)$/);
  if (!match) return;
  window.history.replaceState({}, '', window.location.pathname + window.location.search);
  const pack = decodePack(match[1]);
  if (!pack) { showToast('رابط الحزمة غير صالح', 'error'); return; }
  if (!window.confirm(`إضافة حزمة «${pack.name}» (${pack.questions.length} سؤال) إلى جهازك؟`)) return;
  if (savePack(pack)) showToast('أُضيفت الحزمة — تجدها تحت التصنيفات', 'gold');
  else showToast('تعذر حفظ الحزمة (الحد الأقصى 10 حزم)', 'error');
}

// Fetch only the categories the room is about to play, as soon as we know them
function isPlainTrivia(s) {
  return !(s.isSpy || s.isTaboo || s.isKids || s.isEnglish || s.isMostLikely || s.isVip || s.isDaily);
}

function ensureQuestionBank() {
  const s = gameStore.state;
  if (!isPlainTrivia(s)) return Promise.resolve();
  // Never block the start button for long on a slow network: the built-in pool still works
  return Promise.race([loadMegaBank(s.selectedCats), new Promise((resolve) => setTimeout(resolve, 5000))]);
}

gameStore.subscribe((s) => {
  if (s.screen === 'lobby' && s.role === 'host' && isPlainTrivia(s)) loadMegaBank(s.selectedCats);
});

