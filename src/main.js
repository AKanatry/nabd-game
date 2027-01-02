// Entry point: draws the screen from the store and routes clicks, forms and keys to their handlers
import './styles/fonts.css';
import './styles/tokens.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/broadcast.css';
import './styles/console.css';

import { STORAGE_PREFIX } from './config/env.js';
import { gameStore } from './engine/gameStore.js';
import { bindRoomHandlers } from './engine/roomHandlers.js';
import { publishTournament } from './engine/lobbySync.js';
import { trackGame } from './engine/tournament.js';
import { startHostBackup } from './engine/hostBackup.js';
import { initInstall } from './engine/install.js';
import { keepScreenAwake } from './engine/device.js';
import { initTheme } from './engine/themeManager.js';
import { applyFontSize } from './engine/fontSize.js';
import { preloadBanksInLobby } from './engine/questionBanks.js';
import { clearInviteFromUrl } from './engine/share.js';
import { decodePack, savePack } from './engine/userPacks.js';
import { celebrateReveal, patchAnswerProgress, startTimer, stopTimer } from './engine/roundFlow.js';
import { leaveToHome, restoreHostState, restoreRoomSession, startSessionPersistence } from './engine/roomLifecycle.js';
import { closeWheel } from './engine/vipSession.js';
import { handleTabooPlayerLeave, recordTabooAction, startTabooTimer, stopTabooTimer, syncTabooToGuest } from './engine/tabooController.js';
import { handleSpyPlayerLeave, recordSpyOutcome, spyCastVote, spyGuessWord, startSpyTimer, stopSpyTimer, syncSpyToGuest } from './engine/spyController.js';

import { actions as matchActions } from './actions/matchActions.js';
import { actions as partyActions } from './actions/partyActions.js';
import { actions as roomActions } from './actions/roomActions.js';
import { actions as settingsActions } from './actions/settingsActions.js';
import { actions as spyActions } from './actions/spyActions.js';
import { actions as tabooActions } from './actions/tabooActions.js';
import { actions as vipActions } from './actions/vipActions.js';
import { forms } from './actions/forms.js';

import { trapTab, watchFocus } from './ui/a11y.js';
import { bindShortcuts } from './ui/shortcuts.js';
import { renderView } from './ui/morph.js';
import { renderTopbar } from './ui/topbar.js';
import { renderHome } from './ui/screenHome.js';
import { renderLobby } from './ui/screenLobby.js';
import { renderDisplay } from './ui/screenDisplay.js';
import { renderPlay } from './ui/screenPlay.js';
import { renderSummary } from './ui/screenSummary.js';
import { renderSettingsModal } from './ui/modalStats.js';
import { renderVipWheelModal } from './ui/screenVipTools.js';
import { renderTournamentPanel } from './ui/tournamentPanel.js';
import { initGameMotion, mountRoundMotion, onScreenChange } from './ui/roundMotion.js';
import { dismissAppSplash, mountCardTable, playLobbyEntrance, unmountCardTable } from './ui/cardTable.js';
import { animateSegmentedThumbs } from './ui/consoleUi.js';
import { bindCodeInput, getJoinCode, setJoinCode } from './ui/codeInput.js';
import { burstCelebration, showToast } from './ui/effects.js';

const appEl = document.getElementById('app');
const ACTIONS = { ...settingsActions, ...roomActions, ...matchActions, ...partyActions, ...tabooActions, ...vipActions, ...spyActions };

// ---------------- Rendering ----------------
// Text being typed survives a redraw caused by somebody else
const DRAFT_IDS = ['open-answer-input', 'custom-q-input', 'vip-custom-q-input', 'pack-name', 'pack-q-text', 'pack-q-answer', 'pack-q-w1', 'pack-q-w2', 'pack-q-w3'];
let lastScreen = '';

function takeDrafts() {
  return DRAFT_IDS.map((id) => document.getElementById(id)).filter(Boolean).map((el) => {
    const focused = document.activeElement === el;
    return { id: el.id, value: el.value, focused, caret: focused ? el.selectionStart : null };
  });
}

function putDraftsBack(drafts) {
  for (const draft of drafts) {
    const el = document.getElementById(draft.id);
    if (!el) continue;
    el.value = draft.value;
    if (!draft.focused) continue;
    el.focus();
    try { el.setSelectionRange(draft.caret, draft.caret); } catch {}
  }
}

function renderScreen(s) {
  if (s.screen === 'home') return renderHome(s, getJoinCode());
  // A TV screen only exists inside an online room: a local game must never render as one
  if (s.isDisplay && s.playMode === 'online') return renderDisplay(s, gameStore);
  if (s.screen === 'lobby') return renderLobby(s);
  if (s.screen === 'play') return renderPlay(s, gameStore);
  return renderSummary(s, gameStore);
}

function trackTournament() {
  const s = gameStore.state;
  if (s.screen === 'home') {
    if (s.tournament) gameStore.state = { ...s, tournament: null };
    return;
  }
  if (s.role !== 'host' || s.playMode !== 'online') return;
  const tournament = trackGame(s);
  if (!tournament) return;
  gameStore.state = { ...s, tournament };
  publishTournament();
}

function render() {
  trackTournament();
  const drafts = takeDrafts();
  const settleFocus = watchFocus(appEl);
  const s = gameStore.state;
  const atHome = s.screen === 'home';
  appEl.classList.toggle('is-home-shell', atHome);
  appEl.classList.toggle('is-display-shell', !atHome && Boolean(s.isDisplay) && s.playMode === 'online');

  let body = renderScreen(s);
  const panel = atHome ? '' : renderTournamentPanel(s);
  if (panel) body = body.replace(/<section\b[^>]*>/, (open) => open + panel);

  const viewKey = [
    s.screen, s.playMode, s.currentIndex, s.phase, s.localTurnIndex,
    s.spyState?.phase, s.spyState?.revealIdx, s.spyState?.cardVisible, s.tabooState?.phase, s.tabooState?.cardIndex,
  ].join('|');

  renderView(appEl, `
    ${renderTopbar(s)}
    ${body}
    ${s.showSettingsModal ? renderSettingsModal(s) : ''}
    ${s.showVipWheel && s.screen === 'play' ? renderVipWheelModal(s) : ''}
  `, viewKey);

  if (atHome) {
    mountCardTable();
  } else {
    unmountCardTable();
    if (s.screen === 'lobby' && lastScreen !== 'lobby') playLobbyEntrance();
  }
  onScreenChange(s, lastScreen, burstCelebration);
  lastScreen = s.screen;
  mountRoundMotion(appEl);
  dismissAppSplash();
  requestAnimationFrame(() => animateSegmentedThumbs(appEl));
  putDraftsBack(drafts);
  settleFocus();
}

// ---------------- Input ----------------
appEl.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-action]');
  if (!btn || !Object.hasOwn(ACTIONS, btn.dataset.action)) return;
  ACTIONS[btn.dataset.action]({ btn, e, s: gameStore.state });
});

appEl.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = e.target.dataset.form;
  if (name && Object.hasOwn(forms, name)) forms[name](e.target);
});

function remember(key, value) {
  try { localStorage.setItem(`${STORAGE_PREFIX}${key}`, value); } catch {}
}

// Names are stored silently: a redraw on every letter would fight the keyboard
appEl.addEventListener('input', (e) => {
  const { input, index } = e.target.dataset;
  if (input === 'myName') {
    gameStore.state.myName = e.target.value;
    remember('name', e.target.value);
  } else if (input === 'localName') {
    const names = [...gameStore.state.localNames];
    names[Number(index)] = e.target.value;
    gameStore.state.localNames = names;
    remember('local_names', JSON.stringify(names));
  }
});
bindCodeInput(appEl);
trapTab(appEl);
bindShortcuts(appEl);

// Escape closes the topmost sheet
const SHEETS = [
  ['showSettingsModal', { showSettingsModal: false }],
  ['showCustomModal', { showCustomModal: false }],
  ['showVipWheel', closeWheel],
  ['showDailyModal', { showDailyModal: false }],
  ['showMostLikelyGate', { showMostLikelyGate: false }],
  ['showTabooGate', { showTabooGate: false }],
  ['showSpyGate', { showSpyGate: false }],
  ['showKidsGate', { showKidsGate: false }],
  ['showEnglishGate', { showEnglishGate: false }],
  ['showVipGate', { showVipGate: false, vipGateError: '' }],
  ['pendingVipInvite', () => {
    clearInviteFromUrl();
    gameStore.setState({ pendingVipInvite: '', vipGateError: '' });
  }],
];

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  const close = SHEETS.find(([flag]) => gameStore.state[flag])?.[1];
  if (typeof close === 'function') close();
  else if (close) gameStore.setState(close);
});

// ---------------- Start ----------------
bindRoomHandlers({
  startTimer,
  stopTimer,
  celebrateReveal,
  patchAnswerProgress,
  onKicked: leaveToHome,
  onHostStateRestore: restoreHostState,
  onHostSpyVote: spyCastVote,
  onHostSpyGuess: spyGuessWord,
  onHostSpyLeave: handleSpyPlayerLeave,
  onHostSpySyncGuest: syncSpyToGuest,
  onSpyResult: recordSpyOutcome,
  onGuestSpyTimerStart: startSpyTimer,
  onSpyTimerStop: stopSpyTimer,
  onHostTabooAction: recordTabooAction,
  onHostTabooSyncGuest: syncTabooToGuest,
  onHostTabooLeave: handleTabooPlayerLeave,
  onGuestTabooTimerStart: startTabooTimer,
  onTabooTimerStop: stopTabooTimer,
});

function importPackFromLink() {
  const match = window.location.hash.match(/^#pack=([A-Za-z0-9_-]+)$/);
  if (!match) return;
  window.history.replaceState({}, '', window.location.pathname + window.location.search);
  const pack = decodePack(match[1]);
  if (!pack) {
    showToast('رابط الحزمة غير صالح', 'error');
    return;
  }
  if (!window.confirm(`إضافة حزمة «${pack.name}» (${pack.questions.length} سؤال) إلى جهازك؟`)) return;
  if (savePack(pack)) showToast('أُضيفت الحزمة — تجدها تحت التصنيفات', 'gold');
  else showToast('تعذر حفظ الحزمة (الحد الأقصى 10 حزم)', 'error');
}

const params = new URLSearchParams(window.location.search);
setJoinCode(params.get('room'));
gameStore.state.pendingVipInvite = (params.get('vipRoom') || '').trim();
gameStore.state.showVipGate = !gameStore.state.pendingVipInvite && params.get('vip') === '1';

initTheme();
applyFontSize();
initInstall();
initGameMotion();
gameStore.subscribe(render);
startHostBackup();
keepScreenAwake();
startSessionPersistence();
preloadBanksInLobby();
render();
restoreRoomSession();
importPackFromLink();
