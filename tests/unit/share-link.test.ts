import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  decodeSharedResult,
  encodeSharedResult,
  toSharedResult,
  type SharedResult,
} from '../../src/lib/domain/share-link';
import { examples } from '../fixtures';

const encode = (value: unknown) => Buffer.from(JSON.stringify(value)).toString('base64url');

test('a result survives the link, without payment memos', () => {
  for (const example of examples) {
    const result = toSharedResult(example);
    const hash = encodeSharedResult(result)!;
    assert.match(hash, /^[\w-]+$/);
    assert.deepEqual(decodeSharedResult(hash), { ok: true, data: result });
    assert.ok(!Buffer.from(hash, 'base64url').toString().includes(example.payments[0].memo));
  }
});

test('names with emoji are preserved and a settled event has no transfers', () => {
  const result: SharedResult = {
    eventName: '🍣会',
    currency: 'JPY',
    total: 2,
    memberCount: 2,
    paymentCount: 2,
    transfers: [],
  };
  assert.deepEqual(decodeSharedResult(encodeSharedResult(result)!), { ok: true, data: result });
});

test('too long results are not turned into a link', () => {
  const transfers = Array.from({ length: 99 }, (_, i) => ({
    from: `長い名前のメンバー${i}`,
    to: '幹事',
    amount: 1000,
  }));
  assert.equal(
    encodeSharedResult({
      eventName: '大人数',
      currency: 'JPY',
      total: 100000,
      memberCount: 100,
      paymentCount: 1,
      transfers,
    }),
    null,
  );
});

test('broken or edited links are rejected', () => {
  const valid = [1, '旅行', 3000, 2, 1, ['A', 'B'], [0, 1, 1500]];
  assert.equal(decodeSharedResult(encode(valid)).ok, true);
  const bad: unknown[] = [
    null,
    {},
    [],
    [2, ...valid.slice(1)],
    [1, 'あ'.repeat(51), 3000, 2, 1, ['A', 'B'], [0, 1, 1500]],
    [1, '旅行', 3000, 2, 1, ['A', 'B'], [0, 2, 1500]],
    [1, '旅行', 3000, 2, 1, ['A', 'B'], [0, 0, 1500]],
    [1, '旅行', 3000, 2, 1, ['A', 'B'], [0, 1, 10_000_000_001]],
    [...valid, 'XYZ'],
    [...valid, 'USD', 1],
    [1, '旅行', 3000, 2, 1, ['A', 'B'], [0, 1, 1.5]],
    [1, '旅行', 3000, 2, 1, ['A', 'B'], [0, 1]],
    [1, '旅行', 3000, 2, 1, ['A', 'B', 'C'], []],
    [1, '旅行', 3000, 2, 1, [1, 'B'], []],
  ];
  for (const value of bad) assert.equal(decodeSharedResult(encode(value)).ok, false);
  for (const hash of ['', '%%%', 'abc', 'a'.repeat(5000)])
    assert.equal(decodeSharedResult(hash).ok, false);
});
