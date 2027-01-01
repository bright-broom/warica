import { notice, type Notice } from '@/i18n/error';
import { calculateShares, resolveAmounts } from '@/lib/domain/calculations';
import { maxAmount, type Currency } from '@/lib/domain/currency';
import { allocate, convert, isRate, rateFor } from '@/lib/domain/foreign';
import { parseAmount } from '@/lib/domain/input';
import type { Member, Payment, PaymentInput, Split } from '@/lib/domain/types';
import { validateAmount } from '@/lib/domain/validation';
import type { PaymentDraft } from '@/lib/persistence/payment-draft';

const MAX_RATIO = 100;

type Source = {
  draft: PaymentDraft;
  /** 編集中の支払い */
  editingId?: string;
  members: readonly Member[];
  payments: readonly Payment[];
  /** イベントの通貨 */
  currency: Currency;
};

/**
 * 支払いの入力（読み取る前の文字）から、登録できる内容か、登録できない理由を作る。
 * 画面は、ここで決めたことを見せるだけにする。
 */
export function readPaymentForm({ draft, editingId, members, payments, currency }: Source) {
  const isMember = (id: string) => members.some((member) => member.id === id);
  const payerMissing = !!draft.payerId && !isMember(draft.payerId);
  const payerId = payerMissing ? '' : draft.payerId || (members[0]?.id ?? '');
  const participantIds = draft.participantIds ?? members.map(({ id }) => id);
  const selected = members.filter(({ id }) => participantIds.includes(id));
  const participantsMissing = participantIds.some((id) => !isMember(id));

  // 外貨で払ったときは、外貨の額を入れてもらい、レートでイベントの通貨に直す
  const foreign = draft.foreign?.currency === currency ? undefined : draft.foreign;
  const paidIn = foreign?.currency ?? currency;
  const parsed = parseAmount(draft.amount, paidIn);
  const amount = parsed !== null && validateAmount(parsed, paidIn) ? parsed : null;
  const rate = foreign ? readRate() : '';
  /** 精算に使う、イベントの通貨での額 */
  const converted =
    amount === null ? null : foreign ? convert(amount, paidIn, rate, currency) : amount;
  const total = converted !== null && validateAmount(converted, currency) ? converted : null;

  /** 直した後の額が入っているときは、その額になるレートを逆算する */
  function readRate(): string {
    if (foreign!.converted === undefined) return foreign!.rate;
    const typed = parseAmount(foreign!.converted, currency);
    return (amount !== null && typed && rateFor(amount, paidIn, typed, currency)) || '';
  }

  const limits = limitsOf(paidIn);
  const amountProblem =
    draft.amount.trim() && amount === null
      ? notice('payments.amountInvalid', limits)
      : foreign && amount !== null && isRate(rate) && total === null
        ? notice('payments.amountInvalid', limitsOf(currency))
        : null;

  const { split: written, problem: splitProblem } = readSplit();
  // 金額を決めて割るときは、外貨の額のまま入れてもらい、合計に合うように直す
  const split: Split | undefined =
    foreign && total !== null && written?.type === 'amount'
      ? { type: 'amount', values: allocate(total, written.values) }
      : written;

  /** 割り方の入力を読む。足りない・多いときは、直し方が分かる知らせを返す */
  function readSplit(): { split?: Split; problem?: Notice } {
    if (!draft.split) return {};
    const { type, inputs } = draft.split;
    const texts = selected.map(({ id }) => (inputs[id] ?? '').trim());
    if (type === 'ratio') {
      const values = texts.map((text) => parseAmount(text || '1', 'JPY') ?? 0);
      return values.every((value) => value >= 1 && value <= MAX_RATIO)
        ? { split: { type, values } }
        : { problem: notice('payments.needRatio') };
    }
    const values = texts.map((text) => (text ? parseAmount(text, paidIn) : null));
    if (texts.some((text, i) => text && values[i] === null))
      return {
        problem: notice('payments.amountInvalid', {
          ...limits,
          min: { amount: 0, currency: paidIn },
        }),
      };
    if (amount === null) return {};
    const result = resolveAmounts(amount, values);
    if (result.ok) return { split: { type, values: result.values } };
    return {
      problem: notice(result.difference > 0 ? 'payments.splitShort' : 'payments.splitOver', {
        amount: { amount: Math.abs(result.difference), currency: paidIn },
      }),
    };
  }

  /** 金額の誤りのほかに、登録できない理由。上から順に1つだけ知らせる */
  function findBlocker(): Notice | null {
    if (!draft.amount.trim()) return notice('payments.needAmount');
    if (amountProblem) return null;
    if (!payerId) return notice('payments.needPayer');
    if (!selected.length) return notice('payments.needParticipants');
    if (participantsMissing) return notice('payments.needConfirm');
    if (foreign && !isRate(rate)) return notice('payments.needRate');
    return splitProblem ?? null;
  }
  const blocker = findBlocker();

  const original = payments.find(({ id }) => id === editingId)?.foreign;
  /** 直したレートを、同じ外貨のほかの支払いにも使えるか */
  const canAlignRates =
    !!foreign &&
    original?.currency === foreign.currency &&
    original.rate !== rate &&
    isRate(rate) &&
    payments.some(
      (payment) =>
        payment.id !== editingId &&
        payment.foreign?.currency === foreign.currency &&
        payment.foreign.rate !== rate,
    );

  const input: PaymentInput | null =
    amount === null || total === null || blocker
      ? null
      : {
          payerId,
          amount: total,
          memo: draft.memo,
          participantIds: selected.map(({ id }) => id),
          ...(split ? { split } : {}),
          ...(foreign
            ? {
                foreign: {
                  currency: paidIn,
                  amount,
                  rate,
                  ...(written?.type === 'amount' ? { values: written.values } : {}),
                },
              }
            : {}),
        };

  return {
    payerId,
    payerMissing,
    participantIds,
    selected,
    participantsMissing,
    /** 金額欄の通貨 */
    paidIn,
    foreign,
    rate,
    total,
    limits,
    /** 1人ずつの負担額。selected と同じ並び。まだ計算できないときは空 */
    shares:
      total !== null && !participantsMissing && !splitProblem
        ? calculateShares({ amount: total, participantIds: selected.map(({ id }) => id), split })
        : [],
    amountProblem,
    blocker,
    canAlignRates,
    /** 登録する内容。登録できないときは null */
    input,
  };
}
export type PaymentForm = ReturnType<typeof readPaymentForm>;

const limitsOf = (currency: Currency) => ({
  min: { amount: 1, currency },
  max: { amount: maxAmount(currency), currency },
});
