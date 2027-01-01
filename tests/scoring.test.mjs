import test from 'node:test';
import assert from 'node:assert/strict';
import { scoreRound } from '../src/shared/scoring.js';

const player = (id, extra = {}) => ({ id, name: id, score: 0, streak: 0, hearts: 3, eliminated: false, ...extra });
const q = { type: 'trivia', text: 'س', answer: 'أ' };
const base = { roundDurationSec: 10, gameMode: 'classic', answers: {}, personalDoubles: {} };

test('a fast correct answer earns speed bonus, a wrong one earns nothing', () => {
  const { players } = scoreRound(q, { ...base, players: [player('a'), player('b')], answers: { a: { value: 'أ', timeMs: 5000 }, b: { value: 'ب', timeMs: 100 } } });
  assert.equal(players[0].score, 125);
  assert.equal(players[1].score, 0);
});

test('double wildcard and personal double stack', () => {
  const { result } = scoreRound({ ...q, wildcard: 'double' }, { ...base, players: [player('a')], answers: { a: { value: 'أ', timeMs: 10000 } }, personalDoubles: { a: true } });
  assert.equal(result.perPlayer.a.earned, 400);
});

test('survival mode removes a heart and eliminates at zero', () => {
  const { players } = scoreRound(q, { ...base, gameMode: 'survival', players: [player('a', { hearts: 1 })] });
  assert.equal(players[0].eliminated, true);
});

test('scoring does not mutate its input', () => {
  const players = [player('a')];
  scoreRound(q, { ...base, players, answers: { a: { value: 'أ', timeMs: 1 } } });
  assert.equal(players[0].score, 0);
});
