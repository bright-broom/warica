import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calculateMemberBalances, calculateSettlements } from '../../src/lib/domain/calculations';
import { currencies } from '../../src/lib/domain/currency';
import { allocate, convert, rateFor, withRate } from '../../src/lib/domain/foreign';
import type { Payment, WarikanState } from '../../src/lib/domain/types';
import { validatePayment } from '../../src/lib/domain/validation';
import { parseState, serializeState } from '../../src/lib/persistence/storage';
import { mergeShared, type SharedEvent } from '../../src/lib/together/merge';

const members = ['a', 'b', 'c'].map((id) => ({ id, name: id }));
const dinner: Payment = {
  id: '1',
  payerId: 'a',
  amount: 4656,
  participantIds: ['a', 'b', 'c'],
  memo: '夕食',
  createdAt: '2026-12-29T00:00:00.000Z',
  foreign: { currency: 'USD', amount: 3000, rate: '155.2' },
};
const trip: WarikanState = {
  eventName: 'ハワイ',
  members,
  payments: [dinner],
  lastUpdated: '2026-12-29T00:00:00.000Z',
};

test('外貨を、小数の桁が違う通貨どうしでも最小単位に四捨五入する', () => {
  assert.equal(convert(3000, 'USD', '155.2', 'JPY'), 4656);
  // ちょうど半分は切り上げる。小数のまま計算すると 1.005 が 1.00 になる
  assert.equal(convert(100, 'USD', '1.005', 'EUR'), 101);
  assert.equal(convert(50, 'USD', '1', 'JPY'), 1);
  assert.equal(convert(49, 'USD', '1', 'JPY'), 0);
  assert.equal(convert(50000, 'KRW', '0.1085', 'JPY'), 5425);
  assert.equal(convert(12000, 'JPY', '0.0064', 'USD'), 7680);
  assert.equal(convert(1500, 'KWD', '505.5', 'JPY'), 758);
  for (const rate of ['', '0', '0.000', '-1', '1e3', '1,5', '.5', '1.123456789', '1234567890'])
    assert.equal(convert(100, 'USD', rate, 'JPY'), null, rate);
});

test('請求額から逆算したレートは、必ずその額に戻る', () => {
  assert.equal(rateFor(3000, 'USD', 4656, 'JPY'), '155.2');
  let seed = 7;
  const random = (max: number) => (seed = (seed * 48271) % 2147483647) % max;
  for (let i = 0; i < 3000; i += 1) {
    const from = currencies[random(currencies.length)];
    const to = currencies[random(currencies.length)];
    const [amount, total] = [random(5_000_000) + 1, random(5_000_000) + 1];
    const rate = rateFor(amount, from, total, to);
    if (rate) assert.equal(convert(amount, from, rate, to), total);
  }
});

test('外貨で決めた1人ずつの額は、直した後の合計にぴったり合う', () => {
  assert.deepEqual(allocate(4656, [1000, 1000, 1000]), [1552, 1552, 1552]);
  assert.deepEqual(allocate(100, [1, 1, 1]), [34, 33, 33]);
  // 0円の人には、余りも配らない
  assert.deepEqual(allocate(101, [0, 1, 1]), [0, 51, 50]);
});

test('精算は、直した後の額だけで行う', () => {
  const balances = calculateMemberBalances(members, [
    dinner,
    { ...dinner, id: '2', payerId: 'b', amount: 1000, foreign: undefined },
  ]);
  assert.equal(
    balances.reduce((sum, { balance }) => sum + balance, 0),
    0,
  );
  assert.ok(calculateSettlements(balances).every(({ amount }) => Number.isInteger(amount)));
});

test('外貨の情報は、保存とバックアップで残る', () => {
  const split: Payment = {
    ...dinner,
    id: '2',
    split: { type: 'amount', values: [3104, 1552, 0] },
    foreign: { ...dinner.foreign!, values: [2000, 1000, 0] },
  };
  const parsed = parseState(serializeState({ ...trip, payments: [dinner, split] }));
  assert.ok(parsed.ok);
  assert.deepEqual(parsed.data.payments, [dinner, { ...split }]);
  for (const foreign of [
    { currency: 'JPY', amount: 3000, rate: '1' },
    { currency: 'XXX', amount: 3000, rate: '1' },
    { currency: 'USD', amount: 3000, rate: '0' },
    { currency: 'USD', amount: 1.5, rate: '1' },
  ])
    assert.equal(
      parseState(serializeState({ ...trip, payments: [{ ...dinner, foreign } as Payment] })).ok,
      false,
      JSON.stringify(foreign),
    );
});

test('メンバーの並びが変わっても、外貨の額は同じ人のまま', () => {
  const result = validatePayment(
    {
      ...dinner,
      participantIds: ['c', 'a'],
      split: { type: 'amount', values: [1552, 3104] },
      foreign: { ...dinner.foreign!, values: [1000, 2000] },
    },
    members,
  );
  assert.ok(result.ok);
  assert.deepEqual(result.data.participantIds, ['a', 'c']);
  assert.deepEqual(result.data.foreign?.values, [2000, 1000]);
});

test('レートを直すと、金額と1人ずつの額を計算し直す', () => {
  const next = withRate(
    {
      ...dinner,
      split: { type: 'amount', values: [3104, 1552, 0] },
      foreign: { ...dinner.foreign!, values: [2000, 1000, 0] },
    },
    '150',
    'JPY',
  );
  assert.equal(next?.amount, 4500);
  assert.deepEqual(next?.split?.values, [3000, 1500, 0]);
  assert.equal(next?.foreign?.rate, '150');
});

test('外貨を知らない版の人が書き込んでも、元の外貨の情報は残る', () => {
  const shared: SharedEvent = {
    eventName: trip.eventName,
    members,
    payments: [dinner],
    paidTransfers: [],
  };
  const stripped = { ...dinner };
  delete stripped.foreign;
  const taxi: Payment = { ...stripped, id: '2', amount: 900, memo: 'タクシー' };
  const old = { ...shared, payments: [stripped, taxi] };
  const merged = mergeShared(shared, shared, old);
  assert.deepEqual(merged.payments[0].foreign, dinner.foreign);
  assert.equal(merged.payments.length, 2);
  // 古い版で金額を直したときは、前の外貨の額とは合わないので残さない
  const corrected = mergeShared(shared, shared, {
    ...shared,
    payments: [{ ...stripped, amount: 5000 }],
  });
  assert.equal(corrected.payments[0].amount, 5000);
  assert.equal(corrected.payments[0].foreign, undefined);
});
