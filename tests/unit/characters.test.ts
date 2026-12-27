import assert from 'node:assert/strict';
import { test } from 'node:test';
import { characters } from '../../src/lib/characters';

test('names are split where a reader sees characters', () => {
  assert.deepEqual(characters('あおい'), ['あ', 'お', 'い']);
  assert.equal(characters('प्रिया').at(-1), 'या');
  assert.equal(characters('नेहा')[0], 'ने');
  assert.deepEqual(characters('👨‍👩‍👧Mia'), ['👨‍👩‍👧', 'M', 'i', 'a']);
  assert.deepEqual(characters(''), []);
});
