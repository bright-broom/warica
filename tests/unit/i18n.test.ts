import assert from 'node:assert/strict';
import { test } from 'node:test';
import { format } from '../../src/i18n/format';
import { localizePath, locales, matchLocale, splitLocale } from '../../src/i18n/locales';
import { currencies, formatMoney, fractionDigits, maxAmount } from '../../src/lib/domain/currency';

test('every App Store localization maps to exactly one language', () => {
  const stores = locales.flatMap(({ appStore }) => [...appStore]);
  assert.equal(stores.length, 50);
  assert.equal(new Set(stores).size, 50);
  for (const { code } of locales) assert.doesNotThrow(() => new Intl.PluralRules(code));
});

test('the device language selects a supported language', () => {
  assert.equal(matchLocale(['zh-TW']), 'zh-Hant');
  assert.equal(matchLocale(['zh-HK', 'en']), 'zh-Hant');
  assert.equal(matchLocale(['zh-CN']), 'zh-Hans');
  assert.equal(matchLocale(['pt']), 'pt-BR');
  assert.equal(matchLocale(['pt-AO']), 'pt-PT');
  assert.equal(matchLocale(['nn-NO']), 'nb');
  assert.equal(matchLocale(['es-419']), 'es');
  assert.equal(matchLocale(['is-IS', 'da-DK']), 'da');
  assert.equal(matchLocale(['xx', '???']), 'en');
});

test('existing Japanese URLs stay the same', () => {
  assert.equal(localizePath('/payments', 'ja'), '/payments');
  assert.equal(localizePath('/', 'en'), '/en');
  assert.equal(localizePath('/result', 'zh-Hant'), '/zh-Hant/result');
  assert.deepEqual(splitLocale('/zh-Hant/result'), { locale: 'zh-Hant', path: '/result' });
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
  assert.equal(fractionDigits('KWD'), 3);
  for (const currency of currencies)
    assert.ok(Number.isSafeInteger(maxAmount(currency) * 10_000), currency);
});
