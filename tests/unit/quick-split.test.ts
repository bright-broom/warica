import assert from 'node:assert/strict';
import test from 'node:test';
import { splitByGroups } from '../../src/lib/domain/quick-split';

const groups = (more: number, normal: number, less = 0) => [
  { count: more, ratio: 20 },
  { count: normal, ratio: 10 },
  { count: less, ratio: 5 },
];

test('people with twice the ratio pay twice as much', () => {
  assert.deepEqual(splitByGroups(30000, groups(1, 4), 100), {
    each: [10000, 5000, null],
    extra: 0,
  });
});

test('shares are rounded up so that the bill is always covered', () => {
  for (const amount of [1, 999, 10001, 28640, 9999999])
    for (const unit of [1, 10, 100, 500, 1000])
      for (const people of [groups(1, 4), groups(0, 3), groups(2, 5, 3), groups(0, 0, 7)]) {
        const { each, extra } = splitByGroups(amount, people, unit)!;
        const count = people.reduce((sum, group) => sum + group.count, 0);
        assert.ok(extra >= 0 && extra < unit * count, `${amount}/${unit}: ${extra}`);
        assert.ok(each.every((value) => value === null || value % unit === 0));
      }
});

test('there is no result without people or an amount', () => {
  assert.equal(splitByGroups(1000, groups(0, 0), 100), null);
  assert.equal(splitByGroups(0, groups(1, 1), 100), null);
});
