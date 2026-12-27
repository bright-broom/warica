import type {
  Member,
  MemberBalance,
  PaidTransfer,
  Payment,
  Settlement,
  Split,
  WarikanState,
} from './types';

/** Allocate whole minor units without losing money. Earlier participants take the spare unit. */
export function calculatePaymentSplit(amount: number, count: number): readonly number[] {
  if (
    !Number.isSafeInteger(amount) ||
    amount < 0 ||
    !Number.isSafeInteger(count) ||
    count < 1 ||
    count > 100
  )
    return [];
  const base = Math.floor(amount / count);
  return Array.from({ length: count }, (_, i) => base + (i < amount % count ? 1 : 0));
}

const MAX_RATIO = 100;

/** 割り方の値が、支払いの額と対象者の数に合っているか */
export function validSplit(split: Split, amount: number, count: number): boolean {
  const { type, values } = split;
  if (values.length !== count || !values.every(Number.isSafeInteger)) return false;
  return type === 'ratio'
    ? values.every((value) => value >= 1 && value <= MAX_RATIO)
    : values.every((value) => value >= 0 && value <= amount) &&
        values.reduce((sum, value) => sum + value, 0) === amount;
}

/** 1件の支払いの、1人ずつの負担額。合計は必ず支払いの額と一致する。割り切れない端数は登録順に配る */
export function calculateShares(
  payment: Pick<Payment, 'amount' | 'participantIds' | 'split'>,
): readonly number[] {
  const { amount, participantIds, split } = payment;
  if (!split) return calculatePaymentSplit(amount, participantIds.length);
  if (!validSplit(split, amount, participantIds.length)) return [];
  if (split.type === 'amount') return split.values;
  const total = split.values.reduce((sum, value) => sum + value, 0);
  const shares = split.values.map((value) => Math.floor((amount * value) / total));
  const spare = amount - shares.reduce((sum, value) => sum + value, 0);
  return shares.map((share, i) => share + (i < spare ? 1 : 0));
}

/**
 * 金額指定の入力を1人ずつの額にする。空欄（null）の人は、残りを均等に割る。
 * 合わないときは、足りない額（正）か多い額（負）を返す。
 */
export function resolveAmounts(
  amount: number,
  inputs: readonly (number | null)[],
): { ok: true; values: readonly number[] } | { ok: false; difference: number } {
  const difference = amount - inputs.reduce<number>((sum, value) => sum + (value ?? 0), 0);
  const blanks = inputs.filter((value) => value === null).length;
  if (difference < 0 || (difference > 0 && !blanks)) return { ok: false, difference };
  const rest = blanks ? [...calculatePaymentSplit(difference, blanks)] : [];
  return { ok: true, values: inputs.map((value) => value ?? rest.shift()!) };
}

export function calculateMemberBalances(
  members: readonly Member[],
  payments: readonly Payment[],
): readonly MemberBalance[] {
  const balances = new Map(
    members.map((m) => [
      m.id,
      { memberId: m.id, memberName: m.name, paid: 0, share: 0, balance: 0 },
    ]),
  );
  for (const payment of payments) {
    const payer = balances.get(payment.payerId);
    if (
      !payer ||
      !Number.isSafeInteger(payment.amount) ||
      payment.amount < 1 ||
      !payment.participantIds.length ||
      new Set(payment.participantIds).size !== payment.participantIds.length ||
      payment.participantIds.some((id) => !balances.has(id))
    ) {
      throw new Error('Invalid payment');
    }
    payer.paid += payment.amount;
    const shares = calculateShares(payment);
    if (!shares.length) throw new Error('Invalid participants');
    payment.participantIds.forEach((id, i) => {
      balances.get(id)!.share += shares[i];
    });
  }
  return [...balances.values()].map((b) => ({ ...b, balance: b.paid - b.share }));
}

/** Greedy netting: at most n - 1 transfers, not a guarantee of the global minimum. */
export function calculateSettlements(balances: readonly MemberBalance[]): readonly Settlement[] {
  const creditors = balances
    .filter((b) => b.balance > 0)
    .map((b) => ({ ...b, remaining: b.balance }))
    .sort((a, b) => b.remaining - a.remaining);
  const debtors = balances
    .filter((b) => b.balance < 0)
    .map((b) => ({ ...b, remaining: -b.balance }))
    .sort((a, b) => b.remaining - a.remaining);
  const settlements: Settlement[] = [];
  let c = 0,
    d = 0;
  while (c < creditors.length && d < debtors.length) {
    const creditor = creditors[c],
      debtor = debtors[d];
    const amount = Math.min(creditor.remaining, debtor.remaining);
    settlements.push({
      fromId: debtor.memberId,
      toId: creditor.memberId,
      from: debtor.memberName,
      to: creditor.memberName,
      amount,
    });
    creditor.remaining -= amount;
    debtor.remaining -= amount;
    if (creditor.remaining === 0) c++;
    if (debtor.remaining === 0) d++;
  }
  return settlements;
}

type Plan = {
  /** これから送る分 */
  readonly pending: readonly Settlement[];
  /** 送金済みの分 */
  readonly paid: readonly Settlement[];
};
const sameTransfer = (a: PaidTransfer, b: PaidTransfer) =>
  a.fromId === b.fromId && a.toId === b.toId && a.amount === b.amount;

/**
 * 送金の一覧。送金済みにしても、ほかの人の送り先と額が変わらないようにする。
 * 元の一覧にある送金は、その行を済みにするだけで計算し直さない。
 * 支払いが変わって一覧から消えた送金は、送った事実として残高に入れてから計算し直す。
 */
export function settlementPlan(
  state: Pick<WarikanState, 'members' | 'payments' | 'paidTransfers'>,
): Plan {
  const balances = calculateMemberBalances(state.members, state.payments);
  const names = new Map(state.members.map((member) => [member.id, member.name]));
  const done = state.paidTransfers ?? [];
  const adjusted = new Set<PaidTransfer>();
  for (;;) {
    const change = new Map<string, number>();
    for (const { fromId, toId, amount } of adjusted) {
      change.set(fromId, (change.get(fromId) ?? 0) + amount);
      change.set(toId, (change.get(toId) ?? 0) - amount);
    }
    const pending = [
      ...calculateSettlements(
        balances.map((item) => ({
          ...item,
          balance: item.balance + (change.get(item.memberId) ?? 0),
        })),
      ),
    ];
    const missing = done.filter((transfer) => {
      if (adjusted.has(transfer)) return false;
      const index = pending.findIndex((item) => sameTransfer(item, transfer));
      if (index < 0) return true;
      pending.splice(index, 1);
      return false;
    });
    if (!missing.length)
      return {
        pending,
        paid: done.map((item) => ({
          ...item,
          from: names.get(item.fromId) ?? '',
          to: names.get(item.toId) ?? '',
        })),
      };
    missing.forEach((transfer) => adjusted.add(transfer));
  }
}

export const totalAmount = (payments: readonly Payment[]): number =>
  payments.reduce((sum, payment) => sum + payment.amount, 0);
