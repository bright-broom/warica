import { failure } from '@/i18n/error';
import { settlementPlan } from './calculations';
import { defaultCurrency } from './currency';
import type { PayPayReceiver, PayPayRequestLink, Result, Settlement, WarikanState } from './types';

export const PAYPAY_GUIDE_URL = 'https://paypay.ne.jp/help/c0242/';

/** Validate the destination domain only. Opaque links do not prove recipient, amount or payment. */
export function validatePayPayUrl(input: string): Result<string> {
  const value = input.trim();
  try {
    if (value.length > 2048 || /[\s\\\u0000-\u001f\u007f]/u.test(value)) throw new Error();
    const url = new URL(value);
    if (
      url.protocol !== 'https:' ||
      url.username ||
      url.password ||
      url.port ||
      !(url.hostname === 'paypay.ne.jp' || url.hostname.endsWith('.paypay.ne.jp')) ||
      (url.pathname === '/' && !url.search)
    )
      throw new Error();
    return { ok: true, data: url.href };
  } catch {
    return failure('errors.paypayUrl');
  }
}

/** 貼り付けた文から、PayPay のリンクを1つ取り出す。前後に案内の文が付いていてもよい */
export function findPayPayUrl(text: string): Result<string> {
  for (const [candidate] of text.matchAll(/https:\/\/[^\s<>"'「」『』（）、。]+/gu)) {
    const url = validatePayPayUrl(candidate);
    if (url.ok) return url;
  }
  return failure('errors.paypayUrl');
}

export function settlementKey(settlement: Settlement): string {
  return JSON.stringify([
    settlement.fromId,
    settlement.toId,
    settlement.from,
    settlement.to,
    settlement.amount,
  ]);
}

/** PayPay は日本円だけを扱う */
export const paypayAvailable = (state: Pick<WarikanState, 'currency'>): boolean =>
  (state.currency ?? defaultCurrency) === 'JPY';

export function currentSettlements(state: WarikanState) {
  return settlementPlan(state).pending;
}

/** Drop invalidated links at the mutation boundary, so reverting an amount cannot revive one. */
export function retainPayPayLinks(state: WarikanState): readonly PayPayRequestLink[] {
  if (!paypayAvailable(state) || state.payments.some((payment) => payment.needsReview)) return [];
  const keys = new Set(currentSettlements(state).map(settlementKey));
  return (state.paypayLinks ?? []).filter((link) => keys.has(settlementKey(link)));
}

export function parsePayPayLinks(
  value: unknown,
  state: WarikanState,
): Result<readonly PayPayRequestLink[]> {
  if (!Array.isArray(value) || value.length > 99) return failure('errors.paypayInvalid');
  const transfers = new Map(
    currentSettlements(state).map((transfer) => [settlementKey(transfer), transfer]),
  );
  const links: PayPayRequestLink[] = [];
  const seen = new Set<string>();
  for (const item of value) {
    if (!item || typeof item !== 'object' || typeof item.url !== 'string')
      return failure('errors.paypayInvalid');
    const key = settlementKey(item);
    const transfer = transfers.get(key);
    const url = validatePayPayUrl(item.url);
    if (
      !transfer ||
      !url.ok ||
      seen.has(key) ||
      state.payments.some((payment) => payment.needsReview)
    )
      return failure('errors.paypayInvalid');
    seen.add(key);
    links.push({ ...transfer, url: url.data });
  }
  return { ok: true, data: links };
}

/** 受け取る人のリンクは金額を持たないので、支払いが変わっても残す。いない人の分だけ落とす */
export function retainPayPayReceivers(state: WarikanState): readonly PayPayReceiver[] {
  if (!paypayAvailable(state)) return [];
  const ids = new Set(state.members.map(({ id }) => id));
  return (state.paypayReceivers ?? []).filter(({ memberId }) => ids.has(memberId));
}

export function parsePayPayReceivers(
  value: unknown,
  state: WarikanState,
): Result<readonly PayPayReceiver[]> {
  if (!Array.isArray(value)) return failure('errors.paypayInvalid');
  const unused = new Set(state.members.map(({ id }) => id));
  const receivers: PayPayReceiver[] = [];
  for (const item of value) {
    if (!item || typeof item !== 'object' || typeof item.url !== 'string')
      return failure('errors.paypayInvalid');
    const url = validatePayPayUrl(item.url);
    if (!url.ok || !unused.delete(item.memberId)) return failure('errors.paypayInvalid');
    receivers.push({ memberId: item.memberId, url: url.data });
  }
  return { ok: true, data: receivers };
}

/** この送金で開くリンク。送金ごとに登録したものがあれば、それを使う */
export function payPayUrlFor(state: WarikanState, settlement: Settlement): string | undefined {
  if (!paypayAvailable(state)) return undefined;
  const key = settlementKey(settlement);
  return (
    state.paypayLinks?.find((link) => settlementKey(link) === key)?.url ??
    state.paypayReceivers?.find(({ memberId }) => memberId === settlement.toId)?.url
  );
}
