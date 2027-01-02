import type { Locale } from './locales';
import type { Messages } from './types';

/*
 * iOS アプリでは、画面の文をページごとに書き込まず、言語ごとの1つのファイルから読む（/messages/ja.js など）。
 * 45言語 × 全ページに同じ文が入ると、アプリの大きさの4割を占めるため。Web 版は今までどおりページに書き込む。
 */
type Holder = { waricaMessages?: Partial<Record<Locale, Messages>> };
const holder = globalThis as Holder;

export const bundledMessagesPath = (locale: Locale): string => `/messages/${locale}.js`;

/** 言語のファイルの中身。部品より先に動き、文を置くだけにする */
export const bundledMessagesScript = (locale: Locale, messages: Messages): string =>
  `(self.waricaMessages=self.waricaMessages||{})[${JSON.stringify(locale)}]=${JSON.stringify(messages)};`;

/** 書き出しの途中で、HTML を作る側へ同じ文を渡す */
export function keepBundledMessages(locale: Locale, messages: Messages): void {
  (holder.waricaMessages ??= {})[locale] = messages;
}

export function bundledMessages(locale: Locale): Messages {
  const messages = holder.waricaMessages?.[locale];
  if (!messages) throw new Error(`Messages are not bundled: ${locale}`);
  return messages;
}
