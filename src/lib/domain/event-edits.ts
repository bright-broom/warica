import { failure } from '@/i18n/error';
import { settlementPlan } from './calculations';
import { defaultCurrency, type Currency } from './currency';
import { withRate } from './foreign';
import { findPayPayUrl, settlementKey } from './paypay';
import type { PaymentInput, Result, Settlement, WarikanState } from './types';
import {
  MAX_MEMBERS,
  MAX_PAYMENTS,
  validateAmount,
  validateMemberName,
  validatePayment,
} from './validation';

/*
 * イベントへの編集。いまの内容を受け取り、編集した後の内容か、できない理由を返す。
 * 保存と画面への反映はしない（state/warikan-store.tsx が行う）。
 */
type Edited = Result<WarikanState>;
const edited = (data: WarikanState): Edited => ({ ok: true, data });
const stamp = () => ({ id: crypto.randomUUID(), createdAt: new Date().toISOString() });

export function addMember(state: WarikanState, name: string): Edited {
  if (state.members.length >= MAX_MEMBERS) return failure('errors.memberLimit');
  const result = validateMemberName(name, state.members);
  if (!result.ok) return result;
  return edited({
    ...state,
    members: [...state.members, { id: crypto.randomUUID(), name: result.data }],
  });
}

export function editMember(state: WarikanState, id: string, name: string): Edited {
  const result = validateMemberName(
    name,
    state.members.filter((m) => m.id !== id),
  );
  if (!result.ok) return result;
  return edited({
    ...state,
    members: state.members.map((m) => (m.id === id ? { ...m, name: result.data } : m)),
  });
}

export function removeMember(state: WarikanState, id: string): Edited {
  if (state.payments.some((p) => p.payerId === id || p.participantIds.includes(id)))
    return failure('errors.memberInUse');
  if (state.paidTransfers?.some((item) => item.fromId === id || item.toId === id))
    return failure('errors.memberInTransfer');
  return edited({ ...state, members: state.members.filter((m) => m.id !== id) });
}

/** id があれば直し、なければ足す。sameRate は、同じ外貨のほかの支払いも、このレートで計算し直す */
export function savePayment(
  state: WarikanState,
  input: PaymentInput,
  id?: string,
  sameRate = false,
): Edited {
  if (!id && state.payments.length >= MAX_PAYMENTS) return failure('errors.paymentLimit');
  const result = validatePayment(input, state.members, state.currency);
  if (!result.ok) return result;
  if (id && !state.payments.some((p) => p.id === id)) return failure('errors.paymentMissing');
  const saved = id
    ? state.payments.map((p) => (p.id === id ? { ...result.data, id, createdAt: p.createdAt } : p))
    : [...state.payments, { ...result.data, ...stamp() }];
  const { foreign } = result.data;
  if (!sameRate || !foreign) return edited({ ...state, payments: saved });
  const payments = [];
  for (const payment of saved) {
    const next =
      payment.id !== id && payment.foreign?.currency === foreign.currency
        ? withRate(payment, foreign.rate, state.currency ?? defaultCurrency)
        : payment;
    // 1件でも直せないものがあれば、どれも変えない
    if (!next || !validateAmount(next.amount, state.currency))
      return failure('errors.foreignInvalid');
    payments.push(next);
  }
  return edited({ ...state, payments });
}

/** まとめて追加する。1件でも登録できないものがあれば、どれも追加しない */
export function addPayments(
  state: WarikanState,
  inputs: readonly PaymentInput[],
): Result<{ state: WarikanState; ids: readonly string[] }> {
  if (state.payments.length + inputs.length > MAX_PAYMENTS) return failure('errors.paymentLimit');
  const added = [];
  for (const input of inputs) {
    const result = validatePayment(input, state.members, state.currency);
    if (!result.ok) return result;
    added.push({ ...result.data, ...stamp() });
  }
  return {
    ok: true,
    data: {
      state: { ...state, payments: [...state.payments, ...added] },
      ids: added.map(({ id }) => id),
    },
  };
}

export function removePayment(state: WarikanState, id: string): WarikanState {
  const payments = state.payments.filter((p) => p.id !== id);
  return {
    ...state,
    payments,
    // 支払いがなくなったら、送金済みの記録だけを残しても精算できない
    ...(payments.length || !state.paidTransfers ? {} : { paidTransfers: [] }),
  };
}

export function setCurrency(state: WarikanState, currency: Currency): Edited {
  if (state.payments.length || state.room) return failure('errors.currencyLocked');
  return edited({ ...state, currency });
}

/** その送金が、いまの支払いから計算した残りの送金にあり、確かめ直す支払いもないか */
export const isPending = (state: WarikanState, settlement: Settlement): boolean =>
  !state.payments.some((payment) => payment.needsReview) &&
  settlementPlan(state).pending.some((item) => settlementKey(item) === settlementKey(settlement));

/** 送金済みにする */
export function markPaid(state: WarikanState, settlement: Settlement): Edited {
  if (!isPending(state, settlement)) return failure('errors.transferChanged');
  const { fromId, toId, amount } = settlement;
  return edited({
    ...state,
    paidTransfers: [
      ...(state.paidTransfers ?? []),
      { id: crypto.randomUUID(), fromId, toId, amount },
    ],
  });
}

export const undoPaid = (state: WarikanState, index: number): WarikanState => ({
  ...state,
  paidTransfers: (state.paidTransfers ?? []).filter((_, i) => i !== index),
});

/** 送金済みの印を、端末どうしで見分けられるようにする */
export const identifyTransfers = (state: WarikanState): WarikanState => ({
  ...state,
  paidTransfers: (state.paidTransfers ?? []).map((item) => ({
    ...item,
    id: item.id ?? crypto.randomUUID(),
  })),
});

/** 受け取る人の PayPay のリンクを登録する。貼り付けた文のままでよい。null のときは消す */
export function setPayPayReceiver(
  state: WarikanState,
  memberId: string,
  input: string | null,
): Edited {
  if (!state.members.some(({ id }) => id === memberId)) return failure('errors.transferChanged');
  const url = input === null ? null : findPayPayUrl(input);
  if (url && !url.ok) return url;
  return edited({
    ...state,
    // 送金ごとの古いリンクが残ると、新しく登録したリンクより優先されてしまう
    paypayLinks: (state.paypayLinks ?? []).filter(({ toId }) => toId !== memberId),
    paypayReceivers: [
      ...(state.paypayReceivers ?? []).filter((item) => item.memberId !== memberId),
      ...(url ? [{ memberId, url: url.data }] : []),
    ],
  });
}
