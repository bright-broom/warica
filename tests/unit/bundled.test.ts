import assert from 'node:assert/strict';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import { loadMessages } from '../../src/i18n';
import {
  bundledMessages,
  bundledMessagesScript,
  keepBundledMessages,
} from '../../src/i18n/bundled';
import { locales } from '../../src/i18n/locales';

test('the app reads the same text from the language file as the web pages carry', async () => {
  const page: { self?: unknown; waricaMessages?: Record<string, unknown> } = {};
  page.self = page;
  for (const { code } of locales) {
    const messages = await loadMessages(code);
    runInNewContext(bundledMessagesScript(code, messages), page);
    assert.equal(JSON.stringify(page.waricaMessages?.[code]), JSON.stringify(messages), code);
  }
  assert.equal(Object.keys(page.waricaMessages ?? {}).length, locales.length);
});

test('a missing language file is an error, not an empty screen', async () => {
  assert.throws(() => bundledMessages('fr'), /not bundled: fr/);
  const messages = await loadMessages('fr');
  keepBundledMessages('fr', messages);
  assert.equal(bundledMessages('fr'), messages);
});
