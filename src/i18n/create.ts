import { formatMoney, type Currency } from '@/lib/domain/currency';
import type { MessageParams, Notice } from './error';
import { format, type Message } from './format';
import { intlLocales, localizePath, type Locale } from './locales';
import type { Messages } from './types';

/** 言語と文から、画面で使う道具を作る。サーバー側で描く画面とテストからも同じものを使う */
export function createI18n(locale: Locale, messages: Messages) {
  /**
   * 通貨の記号や空白は、書き出したときの環境とブラウザで違う言語がある（ウクライナ語など）。
   * HTML に書き出す金額の要素には suppressHydrationWarning を付け、画面全体の作り直しを防ぐ。
   */
  const money = (amount: number, currency: Currency) => formatMoney(amount, currency, locale);
  const t = (message: Message, params: MessageParams = {}) =>
    format(
      locale,
      message,
      Object.fromEntries(
        Object.entries(params).map(([key, value]) => [
          key,
          typeof value === 'object' ? money(value.amount, value.currency) : value,
        ]),
      ),
    );
  return {
    locale,
    messages,
    t,
    money,
    /** 計算・保存の処理が返した知らせを、文にする */
    explain({ key, params }: Notice): string {
      const [group, name] = key.split('.') as [keyof Messages, string];
      return t((messages[group] as Record<string, Message>)[name], params);
    },
    /** いまの言語のままリンクする */
    href: (path: string) => localizePath(path, locale),
    date: (value: string) =>
      new Intl.DateTimeFormat(intlLocales(locale), { dateStyle: 'medium' }).format(new Date(value)),
    list: (items: readonly string[]) => items.join(messages.common.listSeparator),
  };
}
export type I18n = ReturnType<typeof createI18n>;
