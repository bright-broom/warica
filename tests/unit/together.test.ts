import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mergeShared, sameShared, type SharedEvent } from '../../src/lib/together/merge';
import { checkShared, deriveKeys, newSecret, open, seal } from '../../src/lib/together/room';
import { isSecret, secretFrom } from '../../src/lib/together/secret';
import { parseState, serializeState } from '../../src/lib/persistence/storage';

const pay = (id: string, amount = 1000, more = {}) => ({
  id,
  payerId: 'a',
  amount,
  participantIds: ['a', 'b'],
  memo: '',
  createdAt: '2026-12-27T00:00:00.000Z',
  ...more,
});
const base: SharedEvent = {
  eventName: '旅行',
  members: [
    { id: 'a', name: 'あおい' },
    { id: 'b', name: 'はる' },
  ],
  payments: [pay('1'), pay('2')],
  paidTransfers: [],
};
const ids = (event: SharedEvent) => event.payments.map(({ id }) => id).sort();

test('expenses added on two devices are both kept', () => {
  const merged = mergeShared(
    base,
    { ...base, payments: [...base.payments, pay('mine')] },
    { ...base, payments: [...base.payments, pay('theirs')] },
  );
  assert.deepEqual(ids(merged), ['1', '2', 'mine', 'theirs']);
});

test('a deletion travels, but never removes an expense someone else just corrected', () => {
  const removed = { ...base, payments: [pay('2')] };
  assert.deepEqual(ids(mergeShared(base, removed, base)), ['2']);
  assert.deepEqual(ids(mergeShared(base, base, removed)), ['2']);
  const corrected = { ...base, payments: [pay('1', 1500), pay('2')] };
  for (const [mine, theirs] of [
    [removed, corrected],
    [corrected, removed],
  ]) {
    const merged = mergeShared(base, mine, theirs);
    assert.equal(merged.payments.find(({ id }) => id === '1')?.amount, 1500);
  }
});

test('a removed member stays when another device used them in a new expense', () => {
  const start = { ...base, members: [...base.members, { id: 'c', name: 'りく' }] };
  const merged = mergeShared(start, base, {
    ...start,
    payments: [...start.payments, pay('3', 900, { payerId: 'c', participantIds: ['a', 'c'] })],
  });
  assert.ok(merged.members.some(({ id }) => id === 'c'));
  assert.ok(checkShared(merged));
});

test('two people added with the same name can be told apart', () => {
  const long = 'あ'.repeat(20);
  const add = (id: string) => ({ ...base, members: [...base.members, { id, name: long }] });
  const merged = mergeShared(base, add('x'), add('y'));
  const names = merged.members.map(({ name }) => name);
  assert.equal(new Set(names).size, 4);
  assert.ok(names.every((name) => name.length <= 20));
  assert.ok(checkShared(merged));
});

test('without a common version nothing is dropped', () => {
  const merged = mergeShared(
    undefined,
    { ...base, payments: [pay('1'), pay('mine')] },
    { ...base, payments: [pay('1', 2000), pay('theirs')] },
  );
  assert.deepEqual(ids(merged), ['1', 'mine', 'theirs']);
  assert.equal(merged.payments.find(({ id }) => id === '1')?.amount, 2000);
});

test('sending the same changes again does nothing', () => {
  const mine = {
    ...base,
    payments: [pay('2', 700), pay('3')],
    paidTransfers: [{ id: 't', fromId: 'b', toId: 'a', amount: 500 }],
  };
  const sent = mergeShared(base, mine, base);
  assert.ok(sameShared(mergeShared(base, mine, sent), sent));
  assert.equal(sent.paidTransfers?.length, 1);
});

test('three devices editing at random end up with the same valid event', () => {
  // 決まった種から作るので、失敗したときに同じ並びを再現できる
  for (let seed = 1; seed <= 300; seed++) {
    let n = seed * 7919;
    const random = (max: number) => ((n = (n * 48271) % 2147483647), n % max);
    let server = base;
    const devices = [0, 1, 2].map(() => ({ base, local: base }));
    const sync = (device: (typeof devices)[number]) => {
      server = mergeShared(device.base, device.local, server);
      device.base = device.local = server;
    };
    for (let step = 0; step < 40; step++) {
      const device = devices[random(3)];
      const { local } = device;
      const i = random(Math.max(1, local.payments.length));
      const action = random(6);
      if (action === 0) sync(device);
      else if (action <= 2)
        device.local = {
          ...local,
          payments: [...local.payments, pay(`${seed}-${step}`, step + 1)],
        };
      else if (action === 3)
        device.local = { ...local, payments: local.payments.filter((_, index) => index !== i) };
      else if (action === 4)
        device.local = {
          ...local,
          payments: local.payments.map((item, index) =>
            index === i ? { ...item, amount: random(9000) + 1 } : item,
          ),
        };
      else
        device.local = { ...local, members: [...local.members, { id: `m${step}`, name: 'けん' }] };
      if (
        action === 5 &&
        new Set(device.local.members.map((m) => m.name)).size < device.local.members.length
      )
        device.local = local;
    }
    for (let round = 0; round < 2; round++) devices.forEach(sync);
    for (const { local } of devices) assert.ok(sameShared(local, server), `seed ${seed}`);
    assert.ok(checkShared(server), `seed ${seed}`);
  }
});

test('only someone with the link can read the content', async () => {
  const secret = newSecret();
  assert.ok(isSecret(secret));
  const keys = await deriveKeys(secret);
  const sealed = await seal(keys.key, base);
  assert.ok(!new TextDecoder().decode(sealed).includes('旅行'));
  assert.ok(sameShared((await open(keys.key, sealed.buffer))!, base));
  assert.equal(await open((await deriveKeys(newSecret())).key, sealed.buffer), null);
  sealed[20] ^= 1;
  assert.equal(await open(keys.key, sealed.buffer), null);
  // サーバーに渡す番号と札から、合言葉は分からない
  assert.ok(!keys.id.includes(secret) && !keys.token.includes(secret));
  assert.deepEqual((await deriveKeys(secret)).id, keys.id);
});

test('content that breaks the rules is refused', () => {
  assert.equal(checkShared({ ...base, payments: [pay('1', -5)] }), null);
  assert.equal(checkShared({ ...base, payments: [pay('1', 5, { payerId: 'nobody' })] }), null);
});

test('the link survives saving, and links are read from pasted messages', () => {
  const room = newSecret();
  const saved = parseState(
    serializeState({ ...base, room, lastUpdated: new Date(0).toISOString() }),
  );
  assert.equal(saved.ok && saved.data.room, room);
  assert.equal(secretFrom(`一緒に記録しませんか？\nhttps://example.com/join#${room}\n`), room);
  assert.equal(secretFrom('https://example.com/join'), null);
});
