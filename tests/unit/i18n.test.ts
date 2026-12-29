import { existsSync, readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { test } from 'node:test';
import { format } from '../../src/i18n/format';
import {
  allLocales,
  localizePath,
  locales,
  matchLocale,
  splitLocale,
} from '../../src/i18n/locales';
import {
  currencies,
  formatMoney,
  fractionDigits,
  plainAmount,
  maxAmount,
} from '../../src/lib/domain/currency';

test('every App Store localization maps to exactly one language', () => {
  const stores = allLocales.flatMap(({ appStore }) => [...appStore]);
  assert.equal(stores.length, 50);
  assert.equal(new Set(stores).size, 50);
  for (const { code } of allLocales) assert.doesNotThrow(() => new Intl.PluralRules(code));
});

test('the device language selects a released language, or English', () => {
  const released = locales.map(({ code }) => code);
  const cases: [string[], string][] = [
    [['zh-TW'], 'zh-Hant'],
    [['zh-HK', 'en'], 'zh-Hant'],
    [['zh-CN'], 'zh-Hans'],
    [['pt'], 'pt-BR'],
    [['pt-AO'], 'pt-PT'],
    [['nn-NO'], 'nb'],
    [['es-419'], 'es'],
    [['ja-JP', 'en'], 'ja'],
    [['is-IS', 'da-DK'], 'da'],
    [['xx', '???'], 'en'],
  ];
  for (const [preferred, expected] of cases)
    assert.equal(
      matchLocale(preferred),
      released.some((code) => code === expected) ? expected : 'en',
      preferred.join(),
    );
});

type Tree = { [key: string]: string | Tree };
const flatten = (tree: Tree, path = ''): [string, string][] =>
  Object.entries(tree).flatMap(([key, value]) =>
    typeof value === 'string' ? [[path + key, value]] : flatten(value, `${path}${key}.`),
  );
const placeholders = (text: string) => [...text.matchAll(/\{\w+\}/g)].map(String).sort().join();

test('every released language is complete and keeps the placeholders', async () => {
  for (const folder of ['messages', 'content']) {
    const files = readdirSync(`src/i18n/${folder}`).filter((name) => name !== 'types.ts');
    assert.deepEqual(files.sort(), locales.map(({ code }) => `${code}.ts`).sort());
    const load = async (code: string) =>
      (await import(`../../src/i18n/${folder}/${code}.ts`))[code.replace('-', '')] as Tree;
    const plural = /\.(?:zero|one|two|few|many)$/;
    const source = new Map(flatten(await load('ja')));
    for (const { code } of locales) {
      const entries = flatten(await load(code)).filter(([key]) => !plural.test(key));
      assert.deepEqual(entries.map(([key]) => key).sort(), [...source.keys()].sort(), code);
      for (const [key, text] of entries) {
        assert.ok(text.trim() || key === 'common.listSeparator', `${code} ${key}`);
        assert.equal(placeholders(text), placeholders(source.get(key)!), `${code} ${key}`);
      }
    }
  }
});

test('existing Japanese URLs stay the same', () => {
  assert.equal(localizePath('/payments', 'ja'), '/payments');
  assert.equal(localizePath('/', 'en'), '/en');
  assert.equal(localizePath('/result', 'en'), '/en/result');
  assert.deepEqual(splitLocale('/en/result'), { locale: 'en', path: '/result' });
  assert.deepEqual(splitLocale('/en'), { locale: 'en', path: '/' });
  assert.deepEqual(splitLocale('/events'), { locale: 'ja', path: '/events' });
});

test('messages choose the plural form and keep user text literal', () => {
  const people = { one: '{count} person', other: '{count} people' };
  assert.equal(format('en', people, { count: 1 }), '1 person');
  assert.equal(format('en', people, { count: 1200 }), '1,200 people');
  const osoby = { one: '{count} osoba', few: '{count} osoby', other: '{count} osób' };
  assert.equal(format('pl', osoby, { count: 3 }), '3 osoby');
  assert.equal(format('pl', osoby, { count: 5 }), '5 osób');
  assert.equal(format('en', '{name} left', { name: '{count}$&' }), '{count}$& left');
});

test('money uses whole minor units and stays within safe integers', () => {
  assert.equal(formatMoney(76000, 'JPY', 'ja'), '¥76,000');
  assert.equal(formatMoney(1234, 'USD', 'en'), '$12.34');
  assert.equal(plainAmount(76000, 'JPY'), '76000');
  assert.equal(plainAmount(1230, 'USD'), '12.30');
  assert.equal(fractionDigits('KWD'), 3);
  for (const currency of currencies)
    assert.ok(Number.isSafeInteger(maxAmount(currency) * 10_000), currency);
});

test('the iOS app declares every released language', () => {
  // ここにない言語の iPhone では、iOS が端末の言語をアプリに伝えない
  const plist = readFileSync('ios/App/App/Info.plist', 'utf8');
  const [, list = ''] =
    plist.match(/CFBundleLocalizations<\/key>\s*<array>([\s\S]*?)<\/array>/) ?? [];
  assert.deepEqual(
    [...list.matchAll(/<string>(.+?)<\/string>/g)].map(([, code]) => code),
    locales.map(({ code }) => code),
  );
  // ストアの「言語」の欄は、アプリに入っている言語ごとのフォルダから作られる
  const project = readFileSync('ios/App/App.xcodeproj/project.pbxproj', 'utf8');
  for (const { code } of locales) {
    const file = `${code}.lproj/InfoPlist.strings`;
    assert.ok(existsSync(`ios/App/App/${file}`), file);
    assert.match(project, new RegExp(`path = "?${file}"?;`), file);
  }
});

test('currency units never depend on the browser', () => {
  // Chrome は0桁、Safari は2桁と答える通貨。端末が違っても同じ金額に読む
  for (const currency of ['HUF', 'IDR', 'PKR', 'COP'] as const) {
    assert.equal(fractionDigits(currency), 0);
    assert.match(formatMoney(9600, currency, 'en'), /9,600$/);
  }
  const digits = currencies.map((currency) => `${currency}${fractionDigits(currency)}`);
  assert.equal(digits.filter((item) => item.endsWith('0')).length, 10);
  assert.equal(digits.filter((item) => item.endsWith('3')).length, 5);
});
