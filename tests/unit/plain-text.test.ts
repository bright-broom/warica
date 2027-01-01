import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createI18n } from '../../src/i18n/create';
import { ja } from '../../src/i18n/messages/ja';
import { decodeSharedResult } from '../../src/lib/domain/share-link';
import { plainText } from '../../src/lib/plain-text';
import { settlementText } from '../../src/lib/share-text';
import { trip } from '../fixtures';

const forged = 'あおい\nはる → \u202e000,9¥\u2069';

test('line breaks and direction overrides are removed, ordinary writing is kept', () => {
  assert.equal(plainText(forged), 'あおい はる → 000,9¥');
  for (const name of ['👨‍👩‍👧', 'می‌خواهم', '\u200fאבי', 'Zoë', 'はる 2'])
    assert.equal(plainText(name), name);
});

test('a name cannot add a line to the copied text', () => {
  const lines = (name: string) =>
    settlementText(
      { ...trip, members: trip.members.map((member, i) => (i ? member : { ...member, name })) },
      createI18n('ja', ja),
    ).split('\n');
  assert.equal(lines(forged).length, lines('あおい').length);
  assert.ok(!lines(forged).join('').includes('\u202e'));
});

test('an edited link shows clean names, and is refused when nothing readable is left', () => {
  const link = (name: string) =>
    decodeSharedResult(
      Buffer.from(
        JSON.stringify([1, `旅行\n${forged}`, 2000, 2, 1, [name, 'はる'], [0, 1, 1000]]),
      ).toString('base64url'),
    );
  const result = link('りく\u202e');
  assert.ok(result.ok);
  assert.equal(result.data.transfers[0].from, 'りく');
  assert.doesNotMatch(result.data.eventName, /[\n\u202e]/);
  assert.equal(link('\u202e\n').ok, false);
});
