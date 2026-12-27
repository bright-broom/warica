import type { Content } from '@/i18n/content/types';
import type { Locale } from '@/i18n/locales';
import { fractionDigits, guessCurrency, type Currency } from '@/lib/domain/currency';
import type { Split, WarikanState } from '@/lib/domain/types';

type Entry = {
  payer: number;
  amount: number;
  memo: string;
  participants?: number[];
  split?: Split;
};
/** 記事の計算例の数字。文は言語ごとの content に置き、ここでは人と支払いの順番だけを決める */
const examples: Record<GuideSlug, Entry[]> = {
  ryokou: [
    { payer: 0, amount: 48000, memo: 'stay' },
    { payer: 1, amount: 12000, memo: 'car' },
    { payer: 2, amount: 9600, memo: 'drinks', participants: [0, 1, 2] },
    { payer: 1, amount: 6400, memo: 'lunch' },
  ],
  nomikai: [
    { payer: 0, amount: 14000, memo: 'food', participants: [0, 1, 2] },
    { payer: 0, amount: 7000, memo: 'drinks', participants: [0, 2] },
    { payer: 2, amount: 9200, memo: 'second' },
  ],
  keisha: [
    { payer: 1, amount: 24000, memo: 'dinner', split: { type: 'ratio', values: [3, 2, 2, 1] } },
  ],
  hasuu: [{ payer: 0, amount: 1000, memo: 'cake' }],
};
export const guideSlugs = ['ryokou', 'nomikai', 'keisha', 'hasuu'] as const;
export type GuideSlug = (typeof guideSlugs)[number];

/** 計算例の金額を、その国で自然な桁にそろえる倍率（最小単位で掛ける） */
const SCALE: Partial<Record<Currency, number>> = {
  KRW: 10,
  VND: 100,
  IDR: 10000,
  THB: 10,
  INR: 10,
  PKR: 100,
  BDT: 10,
  TRY: 10,
  RUB: 10,
  UAH: 10,
  HUF: 100,
  CZK: 10,
  TWD: 10,
  SEK: 10,
  NOK: 10,
  DKK: 10,
};
export const exampleCurrency = (locale: Locale): Currency => guessCurrency([], locale);

/** 送金額は手で書かず、アプリと同じ計算から出す */
export function guideExample(slug: GuideSlug, locale: Locale, content: Content): WarikanState {
  const { event, people, memos } = content.guides[slug];
  const currency = exampleCurrency(locale);
  const scale = SCALE[currency] ?? (fractionDigits(currency) === 3 ? 10 : 1);
  const names = Object.values(people);
  return {
    eventName: event,
    members: names.map((name, index) => ({ id: `m${index}`, name })),
    payments: examples[slug].map(({ payer, amount, memo, participants, split }, index) => ({
      id: `p${index}`,
      payerId: `m${payer}`,
      amount: amount * scale,
      memo: (memos as Record<string, string>)[memo],
      participantIds: (participants ?? names.map((_, i) => i)).map((i) => `m${i}`),
      createdAt: '2026-12-25T00:00:00.000Z',
      ...(split ? { split } : {}),
    })),
    ...(currency === 'JPY' ? {} : { currency }),
    lastUpdated: '2026-12-25T00:00:00.000Z',
  };
}
