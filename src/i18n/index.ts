import { createI18n } from './create';
import type { Content } from './content/types';
import type { Locale } from './locales';
import type { Messages } from './types';

/*
 * 言語ごとのファイルを読む入口。サーバー側（書き出し時）だけで使い、
 * 画面には必要な言語の文だけを変数として渡す。
 */
export const loadMessages = async (locale: Locale): Promise<Messages> =>
  (await import(`./messages/${locale}.ts`))[exportName(locale)];
export const loadContent = async (locale: Locale): Promise<Content> =>
  (await import(`./content/${locale}.ts`))[exportName(locale)];

/** zh-Hant → zhHant */
export const exportName = (locale: Locale): string => locale.replace('-', '');

export async function loadPage(locale: Locale) {
  const [messages, content] = await Promise.all([loadMessages(locale), loadContent(locale)]);
  return { content, i18n: createI18n(locale, messages) };
}
export type PageData = Awaited<ReturnType<typeof loadPage>>;
