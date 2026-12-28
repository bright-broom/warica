/*
 * App Store Connect に入れる文を、訳（src/i18n）から組み立てて書き出す。
 *   pnpm metadata:store … artifacts/store/metadata.json（Git 管理外）
 * 日本語の説明文だけは App Store Connect にある文を使うため、ここでは出さない。
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { loadMessages, loadPage } from '../src/i18n';
import { allLocales } from '../src/i18n/locales';
import { storeText } from '../src/i18n/store/text';

const limits = {
  name: 30,
  subtitle: 30,
  keywords: 100,
  promotionalText: 170,
  description: 4000,
  whatsNew: 4000,
} as const;

const result: Record<string, Record<keyof typeof limits, string>> = {};
for (const { code, appStore } of allLocales) {
  if (code === 'ja') continue;
  const { about } = (await loadPage(code)).content;
  const { together } = await loadMessages(code);
  const { settle, fair, exact, link, paid, abroad } = about.features;
  const text = {
    ...storeText[code],
    promotionalText: about.lead,
    description: [
      about.heading,
      about.lead,
      ...[settle, link, fair, exact, paid, abroad].map(({ title, body }) => `■ ${title}\n${body}`),
      `■ ${about.privacyTitle}\n${about.privacyBody}`,
    ].join('\n\n'),
    whatsNew: [link, { title: together.code, body: together.codeHint }]
      .map(({ title, body }) => `• ${title}\n${body}`)
      .join('\n\n'),
  };
  for (const [key, limit] of Object.entries(limits)) {
    const { length } = text[key as keyof typeof limits];
    if (!length || length > limit) throw new Error(`${code} ${key}: ${length}/${limit}`);
  }
  for (const store of appStore) result[store] = text;
}
await mkdir('artifacts/store', { recursive: true });
await writeFile('artifacts/store/metadata.json', JSON.stringify(result, null, 1));
console.log(`${Object.keys(result).length} localizations`);
