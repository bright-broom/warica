import { plainText } from '@/lib/plain-text';
import { intlLocales, type Locale } from './locales';

/** 数で形が変わる文。other は必須で、ほかは Intl.PluralRules の区分のうち必要なものだけ書く */
export type Plural = { readonly other: string } & Partial<
  Record<Exclude<Intl.LDMLPluralRule, 'other'>, string>
>;
export type Message = string | Plural;
export type Params = Readonly<Record<string, string | number>>;

/** 短い情報を横に並べるときの区切り。どの言語でも同じ記号を使う */
export const SEPARATOR = ' ・ ';

/**
 * 文の {name} を値に置き換える。数は、その言語の桁区切りで表示する。
 * 数で形が変わる文は、count の値で形を選ぶ。
 * 入れる値には人が書いた名前もあるので、改行と文字の向きの指定を除く。
 */
export function format(locale: Locale, message: Message, params: Params = {}): string {
  const text =
    typeof message === 'string'
      ? message
      : (message[new Intl.PluralRules(intlLocales(locale)).select(Number(params.count))] ??
        message.other);
  return text.replace(/\{(\w+)\}/g, (placeholder, key: string) => {
    const value = params[key];
    if (value === undefined) return placeholder;
    return typeof value === 'number'
      ? new Intl.NumberFormat(intlLocales(locale)).format(value)
      : plainText(value);
  });
}
