import { failure } from '@/i18n/error';
import { validSplit } from './calculations';
import { defaultCurrency, maxAmount, type Currency } from './currency';
import type { Member, PaidTransfer, PaymentInput, Result } from './types';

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
  const ordered = members.filter((m) => participantIds.has(m.id)).map((m) => m.id);
  const { split, ...rest } = input;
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
              values: ordered.map((id) => split.values[input.participantIds.indexOf(id)]),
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
