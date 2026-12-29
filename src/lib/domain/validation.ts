import { failure } from '@/i18n/error';
import { validSplit } from './calculations';
import { defaultCurrency, maxAmount, type Currency } from './currency';
import { isRate } from './foreign';
import type { Foreign, Member, PaidTransfer, PaymentInput, Result } from './types';

export const MAX_MEMBERS = 100;
export const MAX_PAYMENTS = 10_000;

export function validateMemberName(name: string, members: readonly Member[]): Result<string> {
  const value = name.trim();
  if (!value || value.length > 20) return failure('errors.nameLength');
  if (members.some((m) => m.name.toLocaleLowerCase() === value.toLocaleLowerCase())) {
    return failure('errors.nameDuplicate');
  }
  return { ok: true, data: value };
}

export function validateAmount(amount: number, currency: Currency = defaultCurrency): boolean {
  return Number.isSafeInteger(amount) && amount >= 1 && amount <= maxAmount(currency);
}

/** 外貨の情報の形。イベントと同じ通貨は、外貨として扱わない */
function validForeign(foreign: Foreign, currency: Currency, count: number): boolean {
  const { values } = foreign;
  return (
    foreign.currency !== currency &&
    validateAmount(foreign.amount, foreign.currency) &&
    isRate(foreign.rate) &&
    (!values || validSplit({ type: 'amount', values }, foreign.amount, count))
  );
}

export function validatePayment(
  input: PaymentInput,
  members: readonly Member[],
  currency: Currency = defaultCurrency,
): Result<PaymentInput> {
  const ids = new Set(members.map((m) => m.id));
  if (!ids.has(input.payerId)) return failure('errors.payerRequired');
  if (!validateAmount(input.amount, currency))
    return failure('errors.amountRange', {
      min: { amount: 1, currency },
      max: { amount: maxAmount(currency), currency },
    });
  const participantIds = new Set(input.participantIds);
  if (
    !participantIds.size ||
    participantIds.size !== input.participantIds.length ||
    input.participantIds.some((id) => !ids.has(id))
  ) {
    return failure('errors.participantsRequired');
  }
  if (input.memo.length > 100) return failure('errors.memoLength');
  if (input.split && !validSplit(input.split, input.amount, input.participantIds.length))
    return failure('errors.splitInvalid');
  if (input.foreign && !validForeign(input.foreign, currency, input.participantIds.length))
    return failure('errors.foreignInvalid');
  const ordered = members.filter((m) => participantIds.has(m.id)).map((m) => m.id);
  const { split, foreign, ...rest } = input;
  const reorder = (values: readonly number[]) =>
    ordered.map((id) => values[input.participantIds.indexOf(id)]);
  // Member registration order makes the allocation of spare yen deterministic.
  return {
    ok: true,
    data: {
      ...rest,
      memo: input.memo.trim(),
      participantIds: ordered,
      ...(split
        ? {
            split: {
              type: split.type,
              values: reorder(split.values),
            },
          }
        : {}),
      ...(foreign
        ? {
            foreign: {
              currency: foreign.currency,
              amount: foreign.amount,
              rate: foreign.rate,
              ...(foreign.values && split?.type === 'amount'
                ? { values: reorder(foreign.values) }
                : {}),
            },
          }
        : {}),
    },
  };
}

const MAX_PAID_TRANSFERS = 1_000;
export function validPaidTransfers(
  transfers: readonly PaidTransfer[],
  members: readonly Member[],
  limit: number,
): boolean {
  const ids = new Set(members.map((member) => member.id));
  return (
    transfers.length <= MAX_PAID_TRANSFERS &&
    transfers.every(
      ({ fromId, toId, amount }) =>
        ids.has(fromId) &&
        ids.has(toId) &&
        fromId !== toId &&
        Number.isSafeInteger(amount) &&
        amount >= 1 &&
        amount <= limit,
    )
  );
}
