import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  hasJoined,
  joinablePayments,
  keepEveryone,
  setParticipation,
  sharedByEveryone,
} from '../../src/lib/domain/late-member';
import { calculateMemberBalances, settlementPlan } from '../../src/lib/domain/calculations';
import type { Payment, WarikanState } from '../../src/lib/domain/types';

const members = ['a', 'b', 'c', 'late'].map((id) => ({ id, name: id }));
const payment = (id: string, amount: number, participantIds: string[], rest = {}): Payment => ({
  id,
  payerId: 'a',
  amount,
  participantIds,
  memo: '',
  createdAt: '2026-12-28T00:00:00.000Z',
  ...rest,
});
const state = (payments: Payment[], paidTransfers?: WarikanState['paidTransfers']) => ({
  members,
  payments,
  ...(paidTransfers ? { paidTransfers } : {}),
});

test('only equally split, reviewed payments without the member can be joined', () => {
  const list = [
    payment('all', 9000, ['a', 'b', 'c']),
    payment('some', 3000, ['a', 'b']),
    payment('ratio', 3000, ['a', 'b'], { split: { type: 'ratio', values: [2, 1] } }),
    payment('old', 3000, ['a', 'b'], { needsReview: true }),
    payment('in', 4000, ['a', 'late']),
  ];
  assert.deepEqual(
    joinablePayments(list, 'late').map(({ id }) => id),
    ['some', 'all'],
    '新しい順',
  );
  assert.equal(hasJoined(list, 'late'), true);
  assert.equal(hasJoined(list.slice(0, 4), 'late'), false);
});

test('payments shared by everyone so far are suggested, ones someone skipped are not', () => {
  const all = payment('all', 9000, ['a', 'b', 'c']);
  const some = payment('some', 3000, ['a', 'b']);
  assert.equal(sharedByEveryone(state([all, some]), all, 'late'), true);
  assert.equal(sharedByEveryone(state([all, some]), some, 'late'), false);
  // 同時に2人増えても、もう1人の新しい人は「これまでの全員」に数えない
  const two = { ...state([all]), members: [...members, { id: 'late2', name: 'late2' }] };
  assert.equal(sharedByEveryone(two, all, 'late'), true);
});

test('joining re-splits only the chosen payments, keeps totals, and can be undone', () => {
  const before = state([payment('all', 10001, ['a', 'b', 'c']), payment('some', 3000, ['a', 'b'])]);
  const joined = setParticipation(before, 'late', ['all'], true);
  assert.deepEqual(joined[0].participantIds, ['a', 'b', 'c', 'late']);
  assert.deepEqual(joined[1], before.payments[1]);
  const balances = calculateMemberBalances(members, joined);
  assert.equal(
    balances.reduce((sum, { share }) => sum + share, 0),
    13001,
  );
  assert.equal(
    balances.reduce((sum, { balance }) => sum + balance, 0),
    0,
  );
  assert.deepEqual(setParticipation({ members, payments: joined }, 'late', ['all'], false), [
    ...before.payments,
  ]);
});

test('money already sent stays counted after someone joins', () => {
  const paid = [{ id: 'x', fromId: 'b', toId: 'a', amount: 3000 }];
  const joined = setParticipation(
    state([payment('all', 9000, ['a', 'b', 'c'])]),
    'late',
    ['all'],
    true,
  );
  const plan = settlementPlan(state([...joined], paid));
  const sum = (id: string) =>
    plan.pending.reduce(
      (total, t) => total + (t.toId === id ? t.amount : 0) - (t.fromId === id ? t.amount : 0),
      0,
    );
  // 1人2,250円。3,000円送った b には 750円戻り、c と late が 2,250円ずつ送る
  assert.deepEqual([sum('a'), sum('b'), sum('c'), sum('late')], [3750, 750, -2250, -2250]);
});

test('a selection of everyone stays everyone, a smaller one is left alone', () => {
  const before = ['a', 'b', 'c'];
  const after = members.map(({ id }) => id);
  assert.deepEqual(keepEveryone(['c', 'a', 'b'], before, after), after);
  assert.equal(keepEveryone(['a', 'b'], before, after), null);
  assert.equal(keepEveryone(before, before, before), null);
  // 外れた人がいるときは、使う人の確認に任せる
  assert.equal(keepEveryone(before, before, ['a', 'b', 'late']), null);
});
