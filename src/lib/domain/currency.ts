import { intlLocales } from '@/i18n/locales';

/** 選べる通貨。先頭ほどよく使うものを置き、画面では言語ごとの名前で表示する */
export const currencies = [
  'JPY',
  'USD',
  'EUR',
  'GBP',
  'AUD',
  'CAD',
  'CNY',
  'TWD',
  'HKD',
  'KRW',
  'SGD',
  'THB',
  'VND',
  'IDR',
  'MYR',
  'PHP',
  'INR',
  'PKR',
  'BDT',
  'LKR',
  'NPR',
  'AED',
  'SAR',
  'QAR',
  'KWD',
  'BHD',
  'OMR',
  'JOD',
  'ILS',
  'TRY',
  'EGP',
  'MAD',
  'TND',
  'ZAR',
  'NGN',
  'KES',
  'GHS',
  'TZS',
  'UGX',
  'CHF',
  'SEK',
  'NOK',
  'DKK',
  'ISK',
  'PLN',
  'CZK',
  'HUF',
  'RON',
  'BGN',
  'UAH',
  'RUB',
  'KZT',
  'GEL',
  'MXN',
  'BRL',
  'ARS',
  'CLP',
  'COP',
  'PEN',
  'UYU',
  'CRC',
  'DOP',
  'NZD',
  'FJD',
  'MOP',
  'KHR',
  'MNT',
] as const;
export type Currency = (typeof currencies)[number];
/** 通貨の項目がない、これまでの記録は円として扱う */
export const defaultCurrency: Currency = 'JPY';
export const isCurrency = (value: unknown): value is Currency =>
  currencies.some((currency) => currency === value);

/**
 * 通貨の小数の桁数。保存する金額の単位になるため、Intl には聞かず、ここで固定する。
 * HUF・IDR・PKR・COP は環境によって0桁と2桁に分かれ、端末をまたぐと金額が100倍ずれる。
 * 公開後に桁数を変えると、保存済みの金額の意味が変わるので変えないこと。
 */
const NO_FRACTION: readonly Currency[] = [
  'JPY',
  'KRW',
  'VND',
  'IDR',
  'PKR',
  'UGX',
  'ISK',
  'HUF',
  'CLP',
  'COP',
];
const THREE_DIGITS: readonly Currency[] = ['KWD', 'BHD', 'OMR', 'JOD', 'TND'];
export const fractionDigits = (currency: Currency): number =>
  NO_FRACTION.includes(currency) ? 0 : THREE_DIGITS.includes(currency) ? 3 : 2;

/** 1件に入れられる最大額（最小単位）。桁の大きい通貨でも旅行の支払いが収まる値にする */
const LARGE_UNIT: readonly Currency[] = [
  'KRW',
  'VND',
  'IDR',
  'HUF',
  'CLP',
  'COP',
  'TZS',
  'UGX',
  'KHR',
  'MNT',
  'NGN',
  'ARS',
  'KZT',
  'PKR',
];
export const maxAmount = (currency: Currency): number =>
  (LARGE_UNIT.includes(currency) ? 1_000_000_000 : 1_000_000) * 10 ** fractionDigits(currency);

export function formatMoney(amount: number, currency: Currency, locale: string): string {
  // 円は、これまでと同じ半角の ¥ で表示する
  if (currency === 'JPY' && locale === 'ja') return `¥${amount.toLocaleString('ja-JP')}`;
  const digits = fractionDigits(currency);
  return new Intl.NumberFormat(intlLocales(locale), {
    style: 'currency',
    currency,
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(amount / 10 ** digits);
}

/** 送金アプリの金額欄に貼れる、記号と桁区切りのない数字 */
export const plainAmount = (amount: number, currency: Currency): string => {
  const digits = fractionDigits(currency);
  return (amount / 10 ** digits).toFixed(digits);
};

/** 入力欄の前に置く記号 */
export const currencySymbol = (currency: Currency, locale: string): string =>
  currency === 'JPY' && locale === 'ja'
    ? '¥'
    : (new Intl.NumberFormat(intlLocales(locale), {
        style: 'currency',
        currency,
        currencyDisplay: 'narrowSymbol',
      })
        .formatToParts(0)
        .find(({ type }) => type === 'currency')?.value ?? currency);

const REGIONS: Partial<Record<string, Currency>> = {
  JP: 'JPY',
  US: 'USD',
  GB: 'GBP',
  AU: 'AUD',
  CA: 'CAD',
  CN: 'CNY',
  TW: 'TWD',
  HK: 'HKD',
  KR: 'KRW',
  SG: 'SGD',
  TH: 'THB',
  VN: 'VND',
  ID: 'IDR',
  MY: 'MYR',
  PH: 'PHP',
  IN: 'INR',
  PK: 'PKR',
  BD: 'BDT',
  LK: 'LKR',
  NP: 'NPR',
  AE: 'AED',
  SA: 'SAR',
  QA: 'QAR',
  KW: 'KWD',
  BH: 'BHD',
  OM: 'OMR',
  JO: 'JOD',
  IL: 'ILS',
  TR: 'TRY',
  EG: 'EGP',
  MA: 'MAD',
  TN: 'TND',
  ZA: 'ZAR',
  NG: 'NGN',
  KE: 'KES',
  GH: 'GHS',
  TZ: 'TZS',
  UG: 'UGX',
  CH: 'CHF',
  LI: 'CHF',
  SE: 'SEK',
  NO: 'NOK',
  DK: 'DKK',
  IS: 'ISK',
  PL: 'PLN',
  CZ: 'CZK',
  HU: 'HUF',
  RO: 'RON',
  UA: 'UAH',
  RU: 'RUB',
  KZ: 'KZT',
  GE: 'GEL',
  MX: 'MXN',
  BR: 'BRL',
  AR: 'ARS',
  CL: 'CLP',
  CO: 'COP',
  PE: 'PEN',
  UY: 'UYU',
  CR: 'CRC',
  DO: 'DOP',
  NZ: 'NZD',
  FJ: 'FJD',
  MO: 'MOP',
  KH: 'KHR',
  MN: 'MNT',
  EC: 'USD',
  SV: 'USD',
  PA: 'USD',
  PR: 'USD',
};
const EURO = 'AT BE BG CY DE EE ES FI FR GR HR IE IT LT LU LV MT NL PT SI SK ME AD MC'.split(' ');

/** 端末の地域から、最初に選んでおく通貨を決める。分からなければ言語の代表的な地域を使う */
export function guessCurrency(preferred: readonly string[], locale: string): Currency {
  for (const tag of [...preferred.filter((tag) => /[-_][A-Z]{2}\b/.test(tag)), locale]) {
    try {
      const { region = '' } = new Intl.Locale(tag.replaceAll('_', '-')).maximize();
      const found = EURO.includes(region) ? 'EUR' : REGIONS[region];
      if (found) return found;
    } catch {
      /* 読めない言語の指定は飛ばす */
    }
  }
  return 'USD';
}

/** 通貨の名前。端末がその言語の名前を持たないと、端末の言語の名前が返ることがあるため、英語に置き換える */
export function currencyNames(locale: string): (currency: Currency) => string {
  const names = (tags?: string[]) =>
    new Intl.DisplayNames(tags, { type: 'currency', fallback: 'code' });
  const [own, device, english] = [names(intlLocales(locale)), names(), names(['en'])];
  const sameLanguage = device.resolvedOptions().locale.split('-')[0] === locale.split('-')[0];
  return (currency) => {
    const name = own.of(currency);
    return (
      (!sameLanguage && name === device.of(currency) ? english.of(currency) : name) ?? currency
    );
  };
}
