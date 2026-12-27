import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  calculateMemberBalances,
  calculateShares,
  resolveAmounts,
  settlementPlan,
} from '../../src/lib/domain/calculations';
import { amountToInput, parseAmount } from '../../src/lib/domain/input';
import {
  decodeSharedResult,
  encodeSharedResult,
  toSharedResult,
} from '../../src/lib/domain/share-link';
import type { Payment, PaidTransfer, Split } from '../../src/lib/domain/types';
import { validatePayment } from '../../src/lib/domain/validation';
import { parseState, serializeState } from '../../src/lib/persistence/storage';

const members = ['a', 'b', 'c', 'd'].map((id) => ({ id, name: id.toUpperCase() }));
let next = 0;
const pay = (payerId: string, amount: number, ids = 'abcd', split?: Split): Payment => ({
  id: `p${next++}`,
  payerId,
  amount,
  participantIds: [...ids],
  memo: '',
  createdAt: '2026-12-27T00:00:00.000Z',
  ...(split ? { split } : {}),
});

test('ratio and fixed amounts always add up to the payment', () => {
  assert.deepEqual(
    calculateShares(pay('a', 10000, 'abc', { type: 'ratio', values: [2, 1, 1] })),
    [5000, 2500, 2500],
  );
  assert.deepEqual(
    calculateShares(pay('a', 100, 'abc', { type: 'ratio', values: [1, 1, 1] })),
    [34, 33, 33],
  );
  assert.deepEqual(calculateShares(pay('a', 900, 'ab', { type: 'amount', values: [900, 1] })), []);
  for (let i = 1; i < 500; i++) {
    const values = [(i % 100) + 1, ((i * 7) % 100) + 1, ((i * 13) % 100) + 1];
    const shares = calculateShares(pay('a', i * 97, 'abc', { type: 'ratio', values }));
    assert.equal(
      shares.reduce((x, y) => x + y),
      i * 97,
    );
  }
});

test('blank amounts share the rest', () => {
  assert.deepEqual(resolveAmounts(10000, [5000, null, null]), {
    ok: true,
    values: [5000, 2500, 2500],
  });
  assert.deepEqual(resolveAmounts(100, [100, null]), { ok: true, values: [100, 0] });
  assert.deepEqual(resolveAmounts(100, [50, 40]), { ok: false, difference: 10 });
  assert.deepEqual(resolveAmounts(100, [150, null]), { ok: false, difference: -50 });
});

test('split values follow the participants when they are reordered', () => {
  const result = validatePayment(
    {
      payerId: 'a',
      amount: 300,
      memo: '',
      participantIds: ['c', 'a'],
      split: { type: 'amount', values: [100, 200] },
    },
    members,
  );
  assert.ok(result.ok);
  assert.deepEqual(result.data.participantIds, ['a', 'c']);
  assert.deepEqual(result.data.split?.values, [200, 100]);
});

test('marking one transfer as paid leaves the others unchanged', () => {
  const payments = [pay('a', 48000), pay('b', 12000), pay('c', 9600, 'abc'), pay('b', 6400)];
  const before = settlementPlan({ members, payments }).pending;
  for (const paid of before) {
    const after = settlementPlan({ members, payments, paidTransfers: [paid] });
    assert.deepEqual(
      after.pending,
      before.filter((item) => item !== paid),
    );
    assert.equal(after.paid.length, 1);
  }
  assert.deepEqual(settlementPlan({ members, payments, paidTransfers: before }).pending, []);
});

test('money already sent still counts after payments change', () => {
  let seed = 7;
  const random = (n: number) => (seed = (seed * 48271) % 2147483647) % n;
  for (let round = 0; round < 300; round++) {
    let payments = Array.from({ length: 1 + random(5) }, () =>
      pay('abcd'[random(4)], 1 + random(9999)),
    );
    const paidTransfers: PaidTransfer[] = [];
    for (let step = 0; step < 3; step++) {
      const { pending } = settlementPlan({ members, payments, paidTransfers });
      if (pending.length) paidTransfers.push(pending[random(pending.length)]);
      payments = [...payments, pay('abcd'[random(4)], 1 + random(9999))];
    }
    const { pending } = settlementPlan({ members, payments, paidTransfers });
    const balance = new Map(
      calculateMemberBalances(members, payments).map((b) => [b.memberId, b.balance]),
    );
    for (const { fromId, toId, amount } of [...pending, ...paidTransfers]) {
      balance.set(fromId, balance.get(fromId)! + amount);
      balance.set(toId, balance.get(toId)! - amount);
    }
    assert.ok([...balance.values()].every((value) => value === 0));
  }
});

test('amounts are read in the minor unit of the currency without rounding', () => {
  assert.equal(parseAmount('12.5', 'USD'), 1250);
  assert.equal(parseAmount('12,50', 'EUR'), 1250);
  assert.equal(parseAmount('1,234.56', 'USD'), 123456);
  assert.equal(parseAmount('1.234', 'KWD'), 1234);
  assert.equal(parseAmount('12.345', 'USD'), null);
  assert.equal(parseAmount('12.5', 'JPY'), null);
  assert.equal(parseAmount('١٢٣', 'JPY'), 123);
  assert.equal(parseAmount('१२३', 'INR'), 12300);
  assert.equal(parseAmount('1e3', 'USD'), null);
  for (const [amount, currency] of [
    [5, 'USD'],
    [1250, 'USD'],
    [100, 'USD'],
    [7, 'KWD'],
    [900, 'JPY'],
  ] as const)
    assert.equal(parseAmount(amountToInput(amount, currency), currency), amount);
});

test('new kinds of records are saved, and older versions cannot misread them', () => {
  const base = { eventName: 'Trip', members, lastUpdated: '2026-12-27T00:00:00.000Z' };
  const version = (raw: string) => JSON.parse(raw).metadata.version;
  assert.equal(version(serializeState({ ...base, payments: [pay('a', 100)] })), '3.1.0');
  const state = {
    ...base,
    currency: 'USD' as const,
    payments: [pay('a', 123456, 'ab', { type: 'ratio', values: [2, 1] })],
    paidTransfers: [{ fromId: 'b', toId: 'a', amount: 500 }],
  };
  const raw = serializeState(state);
  assert.equal(version(raw), '3.2.0');
  const parsed = parseState(raw);
  assert.ok(parsed.ok);
  assert.deepEqual(parsed.data, state);
  const shared = toSharedResult(state);
  assert.deepEqual(decodeSharedResult(encodeSharedResult(shared)!), { ok: true, data: shared });
});
