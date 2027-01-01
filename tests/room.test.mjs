import test from 'node:test';
import assert from 'node:assert/strict';
import { createRoom, question, roster } from './room-harness.mjs';

async function startedRoom() {
  const env = createRoom();
  const host = env.connect('host', 'host-a');
  const guest = env.connect('guest', 'g-1');
  await host.say('START_MATCH', { deck: [question('1'), question('2')], players: roster('host', 'g-1') });
  return { ...env, host, guest };
}

const backdate = (room, ms) => { room._match.roundStartedAt -= ms; };

test('a reconnecting device receives the full match state without answers leaking', async () => {
  const { room, host, guest } = await startedRoom();
  await guest.say('SUBMIT_ANSWER', { value: 'أ', roundIndex: 0 });
  room._sendSnapshot(host, 'host');
  const snap = host.last('MATCH_SNAPSHOT').data;
  assert.equal(snap.phase, 'question');
  assert.equal(snap.answers['g-1'].value, '__locked__');
  assert.equal(snap.deck[0].answer, undefined);
});

test('answers after the deadline are refused and the round reveals', async () => {
  const { room, guest } = await startedRoom();
  backdate(room, 120000);
  await guest.say('SUBMIT_ANSWER', { value: 'أ', roundIndex: 0 });
  assert.equal(room._match.phase, 'reveal');
  assert.equal(room._match.answers['g-1'], undefined);
});

test('the alarm reveals a round even if the host never acts', async () => {
  const { room, guest } = await startedRoom();
  backdate(room, 120000);
  await room.alarm();
  assert.ok(guest.last('REVEAL_SYNC'));
});

test('leadership moves after the host stays disconnected', async () => {
  const { room, ctx, host, guest } = await startedRoom();
  await host.drop();
  await room.alarm();
  assert.equal(guest.last('HOST_MIGRATED'), undefined, 'not before the grace period');
  ctx.storage.sql.exec('UPDATE room_meta SET host_lost_at = ? WHERE id = 1', Date.now() - 60000);
  await room.alarm();
  assert.equal(guest.last('HOST_MIGRATED').data.newHostId, 'g-1');
});

test('parallel rate-limit hits cannot exceed the limit', async () => {
  const { room } = createRoom();
  const results = await Promise.all(Array.from({ length: 200 }, () => room.rlHit('vip', 5, 60)));
  assert.equal(results.filter((r) => !r.blocked).length, 5);
});

test('a busy eight-player host is not disconnected', async () => {
  const { connect } = createRoom();
  const host = connect('host', 'host-a');
  for (let i = 0; i < 7; i += 1) connect('guest', `g-${i}`);
  for (let i = 0; i < 140; i += 1) await host.say('TABOO_STATE', {}, { to: `g-${i % 7}` });
  assert.equal(host.closed, false);
});

test('a new host inherits the secret Spy state, and guests never see it', async () => {
  const { room, ctx, connect } = createRoom();
  const host = connect('host', 'host-a');
  const guest = connect('guest', 'g-1');
  const other = connect('guest', 'g-2');
  await host.say('HOST_STATE', { kind: 'spy', state: { phase: 'discuss', secretWord: 'سر', spyIds: ['g-2'] }, elapsedMs: 1000 });
  assert.equal(guest.last('HOST_STATE'), undefined);
  await host.drop();
  ctx.storage.sql.exec('UPDATE room_meta SET host_lost_at = ? WHERE id = 1', Date.now() - 60000);
  await room.alarm();
  assert.equal(guest.last('HOST_STATE_RESTORE').data.state.secretWord, 'سر');
  assert.equal(other.last('HOST_STATE_RESTORE'), undefined);
});

test('a TV display never inherits leadership', async () => {
  const { room, ctx, connect } = createRoom();
  const host = connect('host', 'host-a');
  const tv = connect('guest', 'g-tv');
  const player = connect('guest', 'g-2');
  await tv.say('DISPLAY_MODE', {});
  await host.say('HOST_STATE', { kind: 'spy', state: { phase: 'discuss', secretWord: 'سر', spyIds: ['g-2'] }, elapsedMs: 0 });
  await host.drop();
  ctx.storage.sql.exec('UPDATE room_meta SET host_lost_at = ? WHERE id = 1', Date.now() - 60000);
  await room.alarm();
  assert.equal(tv.last('HOST_STATE_RESTORE'), undefined);
  assert.equal(player.last('HOST_STATE_RESTORE').data.state.secretWord, 'سر');
});
