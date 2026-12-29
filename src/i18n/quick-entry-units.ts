import type { Currency } from '@/lib/domain/currency';

/**
 * 通貨の書き方。先に合ったものを使うので、長い名前を前に置く。
 * 「ドンキ」「フランス」のように、別の語の頭と重なるものは除く。
 */
export const UNITS: readonly (readonly [string, Currency])[] = [
  ['(?:ニュー)?台湾ドル|NT\\$', 'TWD'],
  ['香港ドル|HK\\$', 'HKD'],
  ['シンガポールドル|S\\$', 'SGD'],
  ['(?:豪|オーストラリア)ドル|A\\$', 'AUD'],
  ['カナダドル|C\\$', 'CAD'],
  ['(?:NZ|ニュージーランド)ドル', 'NZD'],
  ['(?:米|アメリカ)ドル|US\\$', 'USD'],
  ['ドル|\\$', 'USD'],
  ['ユーロ|€', 'EUR'],
  ['ポンド|£', 'GBP'],
  ['ウォン|₩', 'KRW'],
  ['人民元', 'CNY'],
  ['元(?![カ彼妻夫嫁気々])', 'CNY'],
  ['バーツ|฿', 'THB'],
  ['ドン(?![キブペグ])|₫', 'VND'],
  ['ルピア', 'IDR'],
  ['リンギット?', 'MYR'],
  ['フィリピンペソ', 'PHP'],
  ['ルピー|₹', 'INR'],
  ['(?:スイス)?フラン(?![スクケ])', 'CHF'],
  ['円|¥', 'JPY'],
];

/** 「ドル」「元」のように国を書かない呼び名は、同じ呼び名の通貨のイベントなら、その通貨のこと */
export const SAME_NAME: Partial<Record<string, readonly Currency[]>> = {
  ドル: ['USD', 'AUD', 'CAD', 'TWD', 'HKD', 'SGD', 'NZD', 'FJD'],
  $: [
    'USD',
    'AUD',
    'CAD',
    'TWD',
    'HKD',
    'SGD',
    'NZD',
    'FJD',
    'MXN',
    'ARS',
    'CLP',
    'COP',
    'UYU',
    'DOP',
  ],
  元: ['CNY', 'TWD', 'HKD'],
  '¥': ['JPY', 'CNY'],
  ポンド: ['GBP', 'EGP'],
  '£': ['GBP', 'EGP'],
  ルピー: ['INR', 'PKR', 'LKR', 'NPR'],
};
