import type { Payment, WarikanState } from './types';

type Event = Pick<WarikanState, 'members' | 'payments'>;

/** 支払いの対象に、一度でも入っているか */
export const hasJoined = (payments: readonly Payment[], memberId: string) =>
  payments.some(({ participantIds }) => participantIds.includes(memberId));

/**
 * 後から加わった人を含められる支払い。新しい順。
 * 比率や金額を決めた支払いは、その人の分を勝手に決められないので含めない。
 */
export const joinablePayments = (payments: readonly Payment[], memberId: string) =>
  payments
    .filter(
      ({ participantIds, split, needsReview }) =>
        !split && !needsReview && !participantIds.includes(memberId),
    )
    .reverse();

/** これまでの全員で割った支払いか。まだどの支払いにも入っていない人は「全員」に数えない */
export const sharedByEveryone = ({ members, payments }: Event, payment: Payment, late: string) =>
  members
    .filter(({ id }) => id !== late && hasJoined(payments, id))
    .every(({ id }) => payment.participantIds.includes(id));

/** 選んだ支払いの対象に加える、または外す。並びは登録順にそろえ、端数の配り方を変えない */
export function setParticipation(
  { members, payments }: Event,
  memberId: string,
  paymentIds: readonly string[],
  included: boolean,
): readonly Payment[] {
  const chosen = new Set(paymentIds);
  const joinable = new Set(joinablePayments(payments, memberId));
  return payments.map((payment) => {
    if (!chosen.has(payment.id) || payment.split) return payment;
    if (included ? !joinable.has(payment) : !payment.participantIds.includes(memberId))
      return payment;
    const participantIds = members
      .map(({ id }) => id)
      .filter((id) => (id === memberId ? included : payment.participantIds.includes(id)));
    return participantIds.length ? { ...payment, participantIds } : payment;
  });
}

/** 全員を選んだ入力欄は、人が増えても全員のままにする。変えなくてよいときは null */
export function keepEveryone(
  selected: readonly string[],
  before: readonly string[],
  after: readonly string[],
): readonly string[] | null {
  const grown = after.length > before.length && before.every((id) => after.includes(id));
  return grown && before.length > 0 && before.every((id) => selected.includes(id)) ? after : null;
}
