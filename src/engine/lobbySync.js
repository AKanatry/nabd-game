// The leader's lobby choices, published to everyone in the room
import { gameStore } from './gameStore.js';
import { peerRoom } from './peerRoom.js';

const LOBBY_KEYS = [
  'players', 'spectators', 'selectedCats', 'gameMode', 'difficulty', 'customTimerSec', 'roundCount', 'maxPlayers',
  'isVip', 'vipVibe', 'vipMode', 'isKids', 'kidsCat', 'isEnglish', 'engCat', 'isMostLikely', 'mostLikelyCat',
  'isTaboo', 'tabooCat', 'tabooDurationSec', 'isSpy', 'spyCat', 'spyDurationSec',
];

export function publishTournament() {
  peerRoom.broadcast('TOURNEY', { tournament: gameStore.state.tournament });
}

export function syncLobbyToAllGuests() {
  const s = gameStore.state;
  publishTournament();
  // Back in the lobby: drop the finished match so reconnecting devices are not sent to it again
  if (s.role === 'host' && s.screen === 'lobby' && (peerRoom.hasServerMatch || peerRoom.hostStateStored)) peerRoom.endMatch();
  peerRoom.broadcast('LOBBY_SYNC', Object.fromEntries(LOBBY_KEYS.map((key) => [key, s[key]])));
}

// A leader changing a setting in the lobby shows it to the whole room at once; elsewhere this does nothing
export function syncLobbyIfLeading() {
  const s = gameStore.state;
  if (s.screen === 'lobby' && s.role === 'host') syncLobbyToAllGuests();
}
