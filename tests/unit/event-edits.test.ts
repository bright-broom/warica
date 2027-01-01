import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as edits from '../../src/lib/domain/event-edits';
import type { Payment, PaymentInput, WarikanState } from '../../src/lib/domain/types';

const pay = (id: string, rest: Partial<Payment> = {}): Payment => ({
  id,
  payerId: 'a',
  amount: 1000,
  participantIds: ['a', 'b'],
  memo: '',
  createdAt: '2026-12-29T00:00:00.000Z',
  ...rest,
});
const event = (rest: Partial<WarikanState> = {}): WarikanState => ({
  eventName: '旅行',
  members: ['a', 'b', 'c'].map((id) => ({ id, name: id })),
  payments: [pay('1')],
  lastUpdated: '2026-12-29T00:00:00.000Z',
  ...rest,
});
const input = (rest: Partial<PaymentInput> = {}): PaymentInput => ({
  payerId: 'a',
  amount: 500,
  participantIds: ['a', 'b'],
  memo: '',
  ...rest,
});
const transfer = { fromId: 'b', from: 'b', toId: 'a', to: 'a', amount: 500 };
const refused = (result: { ok: boolean; error?: { key: string } }, key: string) =>
  assert.equal(!result.ok && result.error?.key, key);

test('支払いか送金済みに出てくる人は外せない', () => {
  refused(edits.removeMember(event(), 'b'), 'errors.memberInUse');
  refused(
    edits.removeMember(event({ payments: [], paidTransfers: [transfer] }), 'b'),
    'errors.memberInTransfer',
  );
  const removed = edits.removeMember(event(), 'c');
  assert.deepEqual(removed.ok && removed.data.members.map(({ id }) => id), ['a', 'b']);
});

test('支払いを直しても、登録した日時は変わらない。元の内容は書き換えない', () => {
  const before = event();
  const saved = edits.savePayment(before, input(), '1');
  assert.ok(saved.ok);
  assert.equal(saved.data.payments[0].amount, 500);
  assert.equal(saved.data.payments[0].createdAt, before.payments[0].createdAt);
  assert.equal(before.payments[0].amount, 1000);
  refused(edits.savePayment(before, input(), 'gone'), 'errors.paymentMissing');
});

test('レートをそろえるとき、1件でも直せなければどれも変えない', () => {
  const dollars = (amount: number, rate: string) => ({ currency: 'USD', amount, rate }) as const;
  const payments = [
    pay('1', { amount: 1500, foreign: dollars(1000, '150') }),
    pay('2', { amount: 1, foreign: dollars(1, '150') }),
  ];
  const next = (rate: string, amount: number) =>
    edits.savePayment(
      event({ payments }),
      input({ amount, foreign: dollars(1000, rate) }),
      '1',
      true,
    );
  const aligned = next('160', 1600);
  assert.deepEqual(aligned.ok && aligned.data.payments.map(({ foreign }) => foreign?.rate), [
    '160',
    '160',
  ]);
  refused(next('1', 10), 'errors.foreignInvalid');
});

test('まとめて足すとき、1件でも登録できなければどれも足さない', () => {
  refused(edits.addPayments(event(), [input(), input({ amount: 0 })]), 'errors.amountRange');
  const added = edits.addPayments(event(), [input(), input()]);
  assert.ok(added.ok);
  assert.deepEqual(
    added.data.state.payments.slice(1).map(({ id }) => id),
    added.data.ids,
  );
});

test('送金済みにできるのは、いま残っている送金だけ。支払いがなくなれば印も消す', () => {
  const paid = edits.markPaid(event(), transfer);
  assert.ok(paid.ok);
  assert.equal(paid.data.paidTransfers?.length, 1);
  refused(edits.markPaid(paid.data, transfer), 'errors.transferChanged');
  refused(
    edits.markPaid(event({ payments: [pay('1', { needsReview: true })] }), transfer),
    'errors.transferChanged',
  );
  assert.deepEqual(edits.removePayment(paid.data, '1').paidTransfers, []);
});

test('通貨は、支払いの記録か共有を始めた後は変えられない', () => {
  refused(edits.setCurrency(event(), 'USD'), 'errors.currencyLocked');
  refused(edits.setCurrency(event({ payments: [], room: 'r' }), 'USD'), 'errors.currencyLocked');
  assert.ok(edits.setCurrency(event({ payments: [] }), 'USD').ok);
});
