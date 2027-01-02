// Home screen choices, room controls, invitations and the night tournament
import { soundFx } from '../engine/soundFx.js';
import { gameStore } from '../engine/gameStore.js';
import { peerRoom } from '../engine/peerRoom.js';
import { createOnlineRoom, joinOnlineRoom, leaveToHome, returnToLobby } from '../engine/roomLifecycle.js';
import { publishTournament, syncLobbyToAllGuests, syncLobbyIfLeading } from '../engine/lobbySync.js';
import { copyText, inviteUrlFor, openWhatsApp } from '../engine/share.js';
import { newTournament } from '../engine/tournament.js';
import { DIFFICULTY_IDS, GAME_MODES, oneOf } from '../shared/question.js';
import { burstCelebration, showToast } from '../ui/effects.js';
import { popBoardingPassCodeTiles } from '../ui/consoleUi.js';
import { gameFlags } from '../ui/tournamentPanel.js';
import { localChoice, setting } from './shared.js';

const TIMER_CHOICES = [0, 10, 15, 20, 30, 45];
const INVITE_TEXTS = [
  ['isSpy', 'تعالوا نلعب لعبة الجاسوس (الدخيل بالشلة) أونلاين في شلتنا! كود الغرفة:'],
  ['isTaboo', 'تعالوا نلعب الكلمة الممنوعة أونلاين في شلتنا! كود الغرفة:'],
  ['isKids', 'تعالوا نلعب قسم الأطفال التعليمي وألغاز الذكاء في شلتنا! كود الغرفة:'],
  ['isEnglish', 'Join our English Trivia challenge on Shillatna! Room code:'],
];

const leads = (s) => s.role === 'host' && s.playMode === 'online';
const forLeader = (fn) => (ctx) => (leads(ctx.s) ? fn(ctx) : undefined);

function toggleCategory({ btn, s }) {
  const { cat } = btn.dataset;
  const chosen = s.selectedCats.filter((c) => c !== 'all');
  const adding = !chosen.includes(cat);
  soundFx.tap(cat === 'all' || adding ? 1 : -1);
  const next = cat === 'all' ? [] : adding ? [...chosen, cat] : chosen.filter((c) => c !== cat);
  gameStore.setState({ selectedCats: next.length ? next : ['all'], activePackId: '' });
  syncLobbyIfLeading();
}

const tourney = (fn) => forLeader((ctx) => {
  soundFx.tap();
  fn(ctx);
  publishTournament();
});

export const actions = {
  'set-play-mode': ({ btn }) => {
    soundFx.tap();
    gameStore.setState({ playMode: btn.dataset.mode, errorMsg: '' });
  },
  'select-max-players': setting('maxPlayers', (btn) => Number(btn.dataset.count)),
  'select-local-count': localChoice('localPlayerCount', (btn) => Number(btn.dataset.count)),
  'select-game-mode': setting('gameMode', (btn) => oneOf(GAME_MODES, btn.dataset.mode, 'classic')),
  'select-difficulty': setting('difficulty', (btn) => oneOf(DIFFICULTY_IDS, btn.dataset.difficulty, 'all')),
  'select-timer': setting('customTimerSec', (btn) => oneOf(TIMER_CHOICES, Number(btn.dataset.seconds), 0)),
  'select-rounds': setting('roundCount', (btn) => Number(btn.dataset.rounds)),
  'toggle-cat': toggleCategory,
  'toggle-player-team': ({ btn, s }) => {
    if (s.role !== 'host') return;
    soundFx.tap();
    gameStore.togglePlayerTeam(btn.dataset.player);
    syncLobbyIfLeading();
  },

  'create-room': () => createOnlineRoom(),
  'join-room': () => joinOnlineRoom(),
  'join-display': () => joinOnlineRoom({ display: true }),
  'leave-room': () => leaveToHome(),
  'back-home': () => leaveToHome(),
  'back-lobby': returnToLobby,
  'brand-home': ({ s }) => {
    if (s.screen === 'home') return;
    if (s.screen === 'play' && !window.confirm('هل تريد الخروج من الجولة الحالية؟')) return;
    leaveToHome();
  },

  'toggle-invite': ({ s }) => {
    soundFx.tap();
    gameStore.setState({ showInvite: !s.showInvite });
  },
  'toggle-qr': ({ s }) => {
    soundFx.tap();
    gameStore.setState({ showQr: !s.showQr });
  },
  'toggle-room-lock': forLeader(({ s }) => {
    soundFx.tap();
    peerRoom.setRoomLock(!s.roomLocked);
    showToast(s.roomLocked ? 'فُتحت الغرفة للانضمام' : 'قُفلت الغرفة — لن يدخل لاعبون جدد', 'gold');
  }),
  'transfer-host': forLeader(({ btn }) => {
    if (!btn.dataset.player) return;
    soundFx.pop();
    peerRoom.sendToServer('TRANSFER_HOST', { targetId: btn.dataset.player });
  }),
  'remove-player': forLeader(({ btn, s }) => {
    const player = s.players.find((p) => p.id === btn.dataset.player);
    if (!player || player.id === s.myId) return;
    if (!window.confirm(`إخراج «${player.name}» من الغرفة؟`)) return;
    soundFx.pop();
    peerRoom.kickGuest(player.id, 'أخرجك قائد الغرفة');
    showToast(s.roomLocked ? `خرج ${player.name}` : `خرج ${player.name}. اقفل الغرفة إن أردت ألا يعود`, 'gold');
  }),
  'copy-link': ({ s }) => {
    soundFx.stamp();
    popBoardingPassCodeTiles();
    return copyText(inviteUrlFor(s.roomCode), 'تم نسخ رابط دعوة شلتنا!');
  },
  'copy-code': ({ s }) => {
    soundFx.stamp();
    popBoardingPassCodeTiles();
    return copyText(s.roomCode, `تم نسخ الكود ${s.roomCode}`);
  },
  'share-whatsapp': ({ s }) => {
    soundFx.tap();
    const text = INVITE_TEXTS.find(([flag]) => s[flag])?.[1] || 'تعالوا نلعب تحدي شلتنا أونلاين! كود الغرفة:';
    openWhatsApp(`${text} ${s.roomCode}\n${inviteUrlFor(s.roomCode)}`);
  },

  'tourney-start': tourney(() => gameStore.setState({ tournament: newTournament() })),
  'tourney-stop': tourney(() => gameStore.setState({ tournament: null })),
  'tourney-finish': tourney(({ s }) => {
    if (!s.tournament) return;
    gameStore.setState({ tournament: { ...s.tournament, over: true } });
    soundFx.fanfare();
    burstCelebration(90);
  }),
  'tourney-game': tourney(({ btn, s }) => {
    const flags = s.screen === 'lobby' && gameFlags(btn.dataset.game);
    if (!flags) return;
    gameStore.setState(flags);
    syncLobbyToAllGuests();
  }),
};
