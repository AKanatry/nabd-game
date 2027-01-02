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

test('handing leadership to someone who already left changes nothing', async () => {
  const { host, guest } = await startedRoom();
  await host.say('TRANSFER_HOST', { targetId: 'g-gone' });
  assert.equal(guest.last('HOST_MIGRATED'), undefined);
  assert.ok(host.last('TRANSFER_FAILED'));
  await host.say('TRANSFER_HOST', { targetId: 'g-1' });
  assert.equal(guest.last('HOST_MIGRATED').data.newHostId, 'g-1');
});

test('a player whose device is gone stops holding the round up, but gets a grace period', async () => {
  const { room, connect, ctx } = createRoom();
  const host = connect('host', 'host-a');
  const guest = connect('guest', 'g-1');
  await host.say('START_MATCH', { deck: [question('1'), question('2')], players: roster('host', 'g-1') });
  await guest.drop();
  await host.say('SUBMIT_ANSWER', { value: 'أ', roundIndex: 0 });
  assert.equal(room._match.phase, 'question', 'a short drop must not cost the player the round');
  assert.ok(ctx.alarmAt <= Date.now() + 13000, 'the room checks back when the grace period ends');
  room._match.away['g-1'] -= 60000;
  await room.alarm();
  assert.equal(room._match.phase, 'reveal');
});

test('the round waits again for a player who came back', async () => {
  const { room, host, guest } = await startedRoom();
  await guest.drop();
  room._match.away['g-1'] -= 60000;
  room._markPresent('g-1');
  await host.say('SUBMIT_ANSWER', { value: 'أ', roundIndex: 0 });
  assert.equal(room._match.phase, 'question');
});

test('removing the buzzer holder reopens the buzzer for the others', async () => {
  for (const how of ['leave', 'kick']) {
    const { room, connect } = createRoom();
    const host = connect('host', 'host-a');
    const holder = connect('guest', 'g-1');
    const other = connect('guest', 'g-2');
    await host.say('START_MATCH', { deck: [question('1')], gameMode: 'buzzer', players: roster('host', 'g-1', 'g-2') });
    await holder.say('BUZZ_CLAIM', { roundIndex: 0 });
    assert.equal(other.last('BUZZ_LOCKED').data.holderId, 'g-1');
    if (how === 'leave') await holder.say('', {}, { _sys: 'LEAVE' });
    else await host.say('', {}, { _sys: 'KICK', to: 'g-1' });
    assert.equal(other.last('BUZZ_REOPEN').data.failedId, 'g-1');
    assert.deepEqual(room._match.players.map((p) => p.id), ['host', 'g-2']);
  }
});

test('the last missing answer leaving the room reveals the round', async () => {
  const { room, host, guest } = await startedRoom();
  await host.say('SUBMIT_ANSWER', { value: 'أ', roundIndex: 0 });
  await guest.say('', {}, { _sys: 'LEAVE' });
  assert.equal(room._match.phase, 'reveal');
});

test('survival ends when nobody is left alive, even with one player', async () => {
  const { room, connect } = createRoom();
  const host = connect('host', 'host-a');
  await host.say('START_MATCH', { deck: [question('1'), question('2')], gameMode: 'survival', players: roster('host') });
  room._match.players[0].hearts = 1;
  await host.say('SUBMIT_ANSWER', { value: 'ب', roundIndex: 0 });
  await host.say('NEXT_ROUND', {});
  assert.equal(host.last('NEXT_ROUND').data.finished, true);
});

test('replayed messages are refused, and the nonce history stays bounded', async () => {
  const { ctx, connect } = createRoom();
  const host = connect('host', 'host-a');
  const guest = connect('guest', 'g-1');
  await sayRaw(guest, { type: 'JOIN', data: {}, _seq: 1, _nonce: 'same_nonce_123' });
  await sayRaw(guest, { type: 'JOIN', data: {}, _seq: 2, _nonce: 'same_nonce_123' });
  assert.equal(host.out.filter((m) => m.type === 'JOIN').length, 1);
  assert.equal(guest.last('SECURITY_REJECT').reason, 'REPLAY_OR_INVALID_SEQ');
  const insert = (n) => ctx.storage.sql.exec('INSERT INTO seen_nonces (nonce, ts) VALUES (?, ?)', `old_${n}`, n);
  for (let i = 0; i < 1500; i += 1) insert(i);
  for (let i = 0; i < 101; i += 1) await host.say('TABOO_STATE', {}, { to: 'g-1' });
  const left = ctx.storage.sql.exec('SELECT COUNT(*) AS c FROM seen_nonces').one().c;
  assert.ok(left <= 1300, `${left} rows left`);
});

test('probing a room that does not exist stores nothing', async () => {
  const { room, ctx } = createRoom({ bare: true });
  assert.equal(await room.isRoomActive(), false);
  assert.deepEqual(ctx.tables(), []);
});

test('storage is released once a rate limit window or a closed room is over', async () => {
  const limiter = createRoom({ bare: true });
  await limiter.room.rlHit('ws_join_miss', 30, 600);
  assert.ok(limiter.ctx.alarmAt > Date.now() + 590000);
  await limiter.room.alarm();
  assert.ok(limiter.ctx.tables().length, 'kept while the window is running');
  limiter.ctx.storage.sql.exec('UPDATE rate_limits SET expires_at = 1');
  await limiter.room.alarm();
  assert.deepEqual(limiter.ctx.tables(), []);
  assert.equal((await limiter.room.rlHit('ws_join_miss', 30, 600)).count, 1, 'still usable afterwards');

  const closed = createRoom();
  const host = closed.connect('host', 'host-a');
  await host.say('', {}, { _sys: 'CLOSE_ROOM' });
  assert.ok(closed.ctx.alarmAt, 'cleanup is scheduled');
  await closed.room.alarm();
  assert.deepEqual(closed.ctx.tables(), []);
  assert.equal(await closed.room.isRoomActive(), false);
});

test('the security audit log and question reports are never cleaned up', async () => {
  const { room, ctx } = createRoom({ bare: true });
  await room.addReport({ id: 'q1', text: 'نص', answer: 'جواب' });
  await room.auditWrite('vip_auth_failed', 'x', '');
  await room.alarm();
  assert.equal((await room.listReports()).length, 1);
  assert.equal((await room.auditRead()).length, 1);
  assert.ok(ctx.tables().length);
});

function sayRaw(ws, packet) {
  return ws.raw(JSON.stringify(packet));
}
