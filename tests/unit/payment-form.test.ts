import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { Payment } from '../../src/lib/domain/types';
import { readPaymentForm } from '../../src/lib/payment-form';
import type { PaymentDraft } from '../../src/lib/persistence/payment-draft';

const members = ['a', 'b', 'c'].map((id) => ({ id, name: id }));
const read = (
  draft: Partial<PaymentDraft>,
  rest: { payments?: readonly Payment[]; editingId?: string } = {},
) =>
  readPaymentForm({
    draft: { payerId: '', amount: '1000', memo: '', participantIds: null, ...draft },
    members,
    payments: [],
    currency: 'JPY',
    ...rest,
  });
const dollars = (id: string, rate: string): Payment => ({
  id,
  payerId: 'a',
  amount: 1500,
  participantIds: ['a'],
  memo: '',
  createdAt: '2026-12-29T00:00:00.000Z',
  foreign: { currency: 'USD', amount: 1000, rate },
});

test('何も選ばなければ、最初の人が払い、全員で均等に割る', () => {
  const form = read({ memo: '夕食' });
  assert.deepEqual(form.input, {
    payerId: 'a',
    amount: 1000,
    memo: '夕食',
    participantIds: ['a', 'b', 'c'],
  });
  assert.deepEqual(form.shares, [334, 333, 333]);
  assert.equal(form.blocker, null);
});

test('登録できない入力は内容を作らず、理由を1つだけ返す', () => {
  const cases: [Partial<PaymentDraft>, string][] = [
    [{ amount: ' ' }, 'payments.needAmount'],
    [{ payerId: 'gone' }, 'payments.needPayer'],
    [{ participantIds: [] }, 'payments.needParticipants'],
    [{ participantIds: ['a', 'gone'] }, 'payments.needConfirm'],
    [{ foreign: { currency: 'USD', rate: '' } }, 'payments.needRate'],
    [{ split: { type: 'ratio', inputs: { a: '0' } } }, 'payments.needRatio'],
    [{ split: { type: 'amount', inputs: { a: '1', b: '1', c: '1' } } }, 'payments.splitShort'],
    [{ split: { type: 'amount', inputs: { a: '1001' } } }, 'payments.splitOver'],
    [{ split: { type: 'amount', inputs: { a: 'x' } } }, 'payments.amountInvalid'],
  ];
  for (const [draft, key] of cases) {
    const form = read(draft);
    assert.equal(form.blocker?.key, key);
    assert.equal(form.input, null, key);
  }
  const wrong = read({ amount: '1e3' });
  assert.equal(wrong.amountProblem?.key, 'payments.amountInvalid');
  assert.equal(wrong.input, null);
});

test('外貨は直した額で登録し、元の額・レート・1人ずつの外貨の額を残す', () => {
  const form = read({
    amount: '30',
    foreign: { currency: 'USD', rate: '155.2' },
    split: { type: 'amount', inputs: { a: '10' } },
  });
  assert.equal(form.input?.amount, 4656);
  assert.deepEqual(form.input?.foreign, {
    currency: 'USD',
    amount: 3000,
    rate: '155.2',
    values: [1000, 1000, 1000],
  });
  assert.deepEqual(form.input?.split, { type: 'amount', values: [1552, 1552, 1552] });
  // 直した後の額を入れたときは、その額になるレートを使う
  const typed = read({ amount: '30', foreign: { currency: 'USD', rate: '', converted: '4700' } });
  assert.equal(typed.input?.amount, 4700);
  // イベントの通貨と同じなら、外貨として扱わない
  assert.equal(read({ foreign: { currency: 'JPY', rate: '2' } }).input?.foreign, undefined);
});

test('レートをそろえられるのは、編集中の支払いのレートを変え、同じ外貨の支払いがほかにあるときだけ', () => {
  const draft = { amount: '10', foreign: { currency: 'USD', rate: '160' } } as const;
  const payments = [dollars('1', '150'), dollars('2', '150')];
  assert.equal(read(draft, { payments, editingId: '1' }).canAlignRates, true);
  assert.equal(read(draft, { payments }).canAlignRates, false);
  assert.equal(read(draft, { payments: [payments[0]], editingId: '1' }).canAlignRates, false);
  assert.equal(
    read({ ...draft, foreign: { currency: 'USD', rate: '150' } }, { payments, editingId: '1' })
      .canAlignRates,
    false,
  );
});
