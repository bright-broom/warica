import type { Result, WarikanState } from './types';
import { MAX_MEMBERS, MAX_PAYMENTS } from './validation';
import { failure } from '@/i18n/error';
import { plainText } from '../plain-text';
import { settlementPlan, totalAmount } from './calculations';
import { defaultCurrency, isCurrency, maxAmount, type Currency } from './currency';

/*
 * 精算結果を URL の # 以降に入れる。# 以降はサーバーに送られないので、
 * リンクで共有しても入力内容は配信元に届かない。
 * 入れるのは「一括コピー」の文章と同じ範囲だけ（支払いごとの内容や PayPay のリンクは入れない）。
 */
export interface SharedResult {
  readonly eventName: string;
  readonly currency: Currency;
  readonly total: number;
  readonly memberCount: number;
  readonly paymentCount: number;
  readonly transfers: readonly {
    readonly from: string;
    readonly to: string;
    readonly amount: number;
  }[];
}

/** メッセージアプリで途中で切れにくい長さ。超えるときは文章のコピーだけを案内する。 */
const MAX_HASH_LENGTH = 1800;

export function toSharedResult(state: WarikanState): SharedResult {
  return {
    eventName: state.eventName,
    currency: state.currency ?? defaultCurrency,
    total: totalAmount(state.payments),
    memberCount: state.members.length,
    paymentCount: state.payments.length,
    transfers: settlementPlan(state).pending.map(({ from, to, amount }) => ({ from, to, amount })),
  };
}

/** 長すぎてリンクにできないときは null */
export function encodeSharedResult(result: SharedResult): string | null {
  const names = [...new Set(result.transfers.flatMap(({ from, to }) => [from, to]))];
  const json = JSON.stringify([
    1,
    result.eventName,
    result.total,
    result.memberCount,
    result.paymentCount,
    names,
    result.transfers.flatMap(({ from, to, amount }) => [
      names.indexOf(from),
      names.indexOf(to),
      amount,
    ]),
    // 円は、これまでのリンクと同じ形のままにする
    ...(result.currency === defaultCurrency ? [] : [result.currency]),
  ]);
  const binary = Array.from(new TextEncoder().encode(json), (byte) =>
    String.fromCharCode(byte),
  ).join('');
  const hash = btoa(binary).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
  return hash.length <= MAX_HASH_LENGTH ? hash : null;
}

const integer = (value: unknown, min: number, max: number): value is number =>
  Number.isSafeInteger(value) && (value as number) >= min && (value as number) <= max;
const text = (value: unknown, max: number): value is string =>
  typeof value === 'string' && value.length <= max;

/** リンクは誰でも書き換えられるので、すべての値を確かめてから表示する。 */
export function decodeSharedResult(hash: string): Result<SharedResult> {
  const invalid = failure('errors.linkUnreadable');
  if (!hash || hash.length > MAX_HASH_LENGTH) return invalid;
  try {
    const binary = atob(hash.replaceAll('-', '+').replaceAll('_', '/'));
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    const value: unknown = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
    if (!Array.isArray(value) || ![7, 8].includes(value.length) || value[0] !== 1) return invalid;
    const [, eventName, total, memberCount, paymentCount, names, flat, code = defaultCurrency] =
      value as unknown[];
    if (!isCurrency(code)) return invalid;
    const maxTotal = MAX_PAYMENTS * maxAmount(code);
    if (
      !text(eventName, 50) ||
      !integer(total, 1, maxTotal) ||
      !integer(memberCount, 2, MAX_MEMBERS) ||
      !integer(paymentCount, 1, MAX_PAYMENTS) ||
      !Array.isArray(names) ||
      names.length > memberCount ||
      !names.every((name) => text(name, 20) && !!plainText(name).trim()) ||
      !Array.isArray(flat) ||
      flat.length % 3 !== 0 ||
      flat.length / 3 > memberCount - 1
    )
      return invalid;
    const transfers: { from: string; to: string; amount: number }[] = [];
    for (let i = 0; i < flat.length; i += 3) {
      const [from, to, amount] = flat.slice(i, i + 3) as unknown[];
      if (
        !integer(from, 0, names.length - 1) ||
        !integer(to, 0, names.length - 1) ||
        from === to ||
        !integer(amount, 1, maxTotal)
      )
        return invalid;
      transfers.push({
        from: plainText(names[from] as string),
        to: plainText(names[to] as string),
        amount,
      });
    }
    return {
      ok: true,
      data: {
        eventName: plainText(eventName),
        currency: code,
        total,
        memberCount,
        paymentCount,
        transfers,
      },
    };
  } catch {
    return invalid;
  }
}
