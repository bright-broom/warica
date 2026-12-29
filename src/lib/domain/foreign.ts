import { fractionDigits, type Currency } from './currency';
import type { Foreign, Payment } from './types';

/*
 * 外貨の支払いを、イベントの通貨に直す。支払い1件につき1回だけ直し、合計や精算の途中では直さない。
 * 端末によって1円ずれないよう、小数の計算は使わず、整数だけで計算する。
 */

/** レートの入力。整数9桁・小数8桁まで */
const RATE = /^(\d{1,9})(?:\.(\d{1,8}))?$/;
export const MAX_RATE_LENGTH = 18;
const ZERO = BigInt(0);
const TWO = BigInt(2);
const pow10 = (digits: number) => BigInt(`1${'0'.repeat(digits)}`);

export const isRate = (value: unknown): value is string =>
  typeof value === 'string' && RATE.test(value) && /[1-9]/.test(value);

/** 1単位あたりのレートで直し、最小単位に四捨五入する。安全に扱えない大きさなら null */
export function convert(amount: number, from: Currency, rate: string, to: Currency): number | null {
  const match = RATE.exec(rate);
  if (!match || !isRate(rate) || !Number.isSafeInteger(amount) || amount < 0) return null;
  const [, whole, fraction = ''] = match;
  const top = BigInt(amount) * BigInt(whole + fraction) * pow10(fractionDigits(to));
  const bottom = pow10(fractionDigits(from) + fraction.length);
  const result = Number((top * TWO + bottom) / (bottom * TWO));
  return Number.isSafeInteger(result) ? result : null;
}

/** カード明細などの直した後の金額から、同じ金額になるいちばん短いレートを逆算する */
export function rateFor(
  amount: number,
  from: Currency,
  converted: number,
  to: Currency,
): string | null {
  if (!(amount > 0) || !(converted > 0)) return null;
  const top = BigInt(converted) * pow10(fractionDigits(from));
  const bottom = BigInt(amount) * pow10(fractionDigits(to));
  for (let digits = 0; digits <= 8; digits += 1) {
    const scaled = (top * pow10(digits) * TWO + bottom) / (bottom * TWO);
    const text = String(scaled).padStart(digits + 1, '0');
    const rate = digits ? `${text.slice(0, -digits)}.${text.slice(-digits)}` : text;
    if (isRate(rate) && convert(amount, from, rate, to) === converted) return rate;
  }
  return null;
}

/** 1人ずつの外貨の額を、直した後の合計にぴったり合うように分ける。余りは登録順に配る */
export function allocate(total: number, values: readonly number[]): readonly number[] {
  const sum = values.reduce((all, value) => all + BigInt(value), ZERO);
  if (sum === ZERO) return [];
  const shares = values.map((value) => Number((BigInt(total) * BigInt(value)) / sum));
  let spare = total - shares.reduce((all, share) => all + share, 0);
  return shares.map((share, i) => {
    if (!values[i] || !spare) return share;
    spare -= 1;
    return share + 1;
  });
}

/** 同じ通貨で最後に使ったレート。次の支払いの初期値にする */
export const lastRate = (payments: readonly Payment[], currency: Currency): string =>
  payments.reduce(
    (rate, { foreign }) => (foreign?.currency === currency ? foreign.rate : rate),
    '',
  );

/** レートを変えて、金額と1人ずつの額を計算し直す。直せないときは null */
export function withRate(payment: Payment, rate: string, to: Currency): Payment | null {
  const { foreign, split } = payment;
  if (!foreign) return payment;
  const amount = convert(foreign.amount, foreign.currency, rate, to);
  if (amount === null) return null;
  return {
    ...payment,
    amount,
    foreign: { ...foreign, rate },
    ...(split?.type === 'amount' && foreign.values
      ? { split: { type: 'amount', values: allocate(amount, foreign.values) } }
      : {}),
  };
}

const sameList = (a: readonly unknown[] = [], b: readonly unknown[] = []) =>
  a.length === b.length && a.every((value, i) => value === b[i]);
/**
 * 外貨を知らない版（1.7 まで）の人が書き込むと、金額はそのままで、元の外貨の情報だけが消えて届く。
 * 金額と分け方が手元と同じなら、手元の情報を残す。
 */
export function keepForeign(theirs: Payment, mine: Payment | undefined): Payment {
  const known: Foreign | undefined = mine?.foreign;
  if (!known || !mine || theirs.foreign || theirs.amount !== mine.amount) return theirs;
  if (
    known.values &&
    !(
      sameList(theirs.participantIds, mine.participantIds) &&
      sameList(theirs.split?.values, mine.split?.values)
    )
  )
    return theirs;
  return { ...theirs, foreign: known };
}
