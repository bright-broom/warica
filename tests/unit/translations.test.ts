import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import {
  applyChanges,
  marksOf,
  readTexts,
  unreviewed,
  writeText,
  type Changes,
} from '../../scripts/translations';

const sources = {
  'messages/ja': `/** note */
export const ja = {
  pay: { title: '支払い', count: { other: '{count}件' }, old: '古い' },
} as const;`,
  'messages/en': `import type { Messages } from '../types';
export const en: Messages = {
  pay: { title: 'Expenses', count: { one: '{count} item', other: '{count} items' }, old: 'Old' },
};`,
  'messages/fr': `export const fr: Messages = {
  pay: { title: 'Dépenses', count: { one: '{count} x', other: '{count} xs' }, old: 'Vieux' },
};`,
};
const reviewed = marksOf(sources);
const textOf = (from: Readonly<Record<string, string>>, file: string, path: string) =>
  readTexts(from[file]).get(path);
const rejects = (changes: Changes, message: RegExp) =>
  assert.throws(() => applyChanges(sources, reviewed, changes), message);

test('one change adds, replaces and removes a text in every language', () => {
  const next = applyChanges(sources, reviewed, {
    'messages.pay.title': { ja: '記録', en: "Who's in", fr: 'L’addition "ici"' },
    'messages.pay.fresh.hint': { ja: '{name}へ', en: 'To {name}', fr: 'À {name}' },
    'messages.pay.old': null,
  });
  assert.equal(textOf(next.sources, 'messages/en', 'pay.title'), "Who's in");
  assert.equal(textOf(next.sources, 'messages/fr', 'pay.title'), 'L’addition "ici"');
  assert.equal(textOf(next.sources, 'messages/fr', 'pay.fresh.hint'), 'À {name}');
  for (const file of Object.keys(sources)) {
    assert.equal(textOf(next.sources, file, 'pay.old'), undefined);
    assert.deepEqual(
      textOf(next.sources, file, 'pay.count'),
      textOf(sources, file, 'pay.count'),
      'other texts stay',
    );
  }
  assert.match(next.sources['messages/ja'], /^\/\*\* note \*\//);
  assert.deepEqual(unreviewed(next.sources, next.reviewed), []);
});

test('removing the last text of a group removes the group', () => {
  const only = `export const ja = { a: 'x', b: { c: { d: 'y' } }, e: 'z' } as const;`;
  assert.equal(writeText(only, 'b.c.d', null), `export const ja = { a: 'x', e: 'z' } as const;`);
});

test('incomplete or broken translations are refused together', () => {
  rejects({ 'messages.pay.fresh': { ja: '新しい', en: 'New' } }, /missing \[fr\]/);
  rejects(
    { 'messages.pay.title': { ja: '{a}', en: 'x', fr: '{b}' } },
    /placeholders differ \(\{a\}\) \[en, fr\]/,
  );
  rejects(
    { 'messages.pay.title': { ja: 'はらう', en: 'はらう', fr: 'Payer' } },
    /not translated \[en\]/,
  );
  rejects({ 'messages.pay.title': { en: ' ' } }, /empty/);
  rejects({ 'messages.pay.count': { en: '{count}' } }, /mixed up/);
  rejects({ 'messages.pay.title': { xx: 'x' } }, /unknown language xx/);
  rejects({ 'messages.pay': { ja: 'a', en: 'b', fr: 'c' } }, /is a group/);
  rejects({ 'messages.pay.none': null }, /not found/);
  rejects({ 'other.pay': null }, /start with messages/);
});

test('changing only Japanese needs an explicit decision', () => {
  const changes = { 'messages.pay.title': { ja: '支払いの記録' } };
  rejects(changes, /ja changed. Add en, fr/);
  const next = applyChanges(sources, reviewed, changes, { keepOthers: true });
  assert.equal(textOf(next.sources, 'messages/en', 'pay.title'), 'Expenses');
  assert.deepEqual(unreviewed(next.sources, next.reviewed), []);
  // 引数が変わる直しは、ほかの訳をそのままにできない
  assert.throws(
    () =>
      applyChanges(
        sources,
        reviewed,
        { 'messages.pay.title': { ja: '{name}' } },
        { keepOthers: true },
      ),
    /placeholders/,
  );
});

test('a Japanese text edited by hand is reported until it is reviewed', () => {
  const edited = {
    ...sources,
    'messages/ja': writeText(sources['messages/ja'], 'pay.title', '別'),
  };
  assert.deepEqual(unreviewed(edited, reviewed), ['messages.pay.title']);
  // 一部の言語だけを直しても、確かめたことにはしない
  const partly = applyChanges(edited, reviewed, { 'messages.pay.title': { en: 'Other' } });
  assert.deepEqual(unreviewed(partly.sources, partly.reviewed), ['messages.pay.title']);
});

test('no translation is older than the Japanese text', () => {
  const files = ['messages', 'content'].flatMap((folder) =>
    readdirSync(`src/i18n/${folder}`)
      .filter((name) => name !== 'types.ts')
      .map((name) => [
        `${folder}/${name.replace('.ts', '')}`,
        readFileSync(`src/i18n/${folder}/${name}`, 'utf8'),
      ]),
  );
  const keys = unreviewed(
    Object.fromEntries(files),
    JSON.parse(readFileSync('src/i18n/reviewed.json', 'utf8')),
  );
  assert.deepEqual(
    keys,
    [],
    `Japanese changed. Update the other languages with "pnpm i18n apply", or if they are still right: pnpm i18n review ${keys.join(' ')}`,
  );
});
