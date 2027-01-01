'use client';
import { Banknote, Equal, Scale } from 'lucide-react';
import { ChoiceChips } from '@/components/ChoiceChips';
import { TextInput } from '@/components/ui';
import { useI18n } from '@/i18n/context';
import type { Messages } from '@/i18n/types';
import { fractionDigits, type Currency } from '@/lib/domain/currency';
import { MAX_AMOUNT_INPUT_LENGTH, normalizeAmountInput } from '@/lib/domain/input';
import type { PaymentForm } from '@/lib/payment-form';
import type { PaymentDraft } from '@/lib/persistence/payment-draft';

type DraftSplit = PaymentDraft['split'];

/** 割り方の選択肢。選んだものは、表示する文ではなく value で見分ける */
const splitChoices = (m: Messages['payments']) => [
  { value: 'equal', label: m.splitEqual, short: m.splitEqualShort, icon: Equal },
  { value: 'ratio', label: m.splitRatio, short: m.splitRatioShort, icon: Scale },
  { value: 'amount', label: m.splitAmount, short: m.splitAmountShort, icon: Banknote },
];
/** たたんだときに見せる、いまの割り方 */
export const splitName = (m: Messages['payments'], split: DraftSplit): string =>
  splitChoices(m).find(({ value }) => value === (split?.type ?? 'equal'))!.short;

/** 割り方と、1人ずつの比率か金額 */
export function SplitField({
  split,
  form: { selected, shares, paidIn },
  currency,
  onChange,
}: {
  split: DraftSplit;
  form: PaymentForm;
  /** イベントの通貨 */
  currency: Currency;
  onChange: (split: DraftSplit) => void;
}) {
  const { messages, t, money } = useI18n();
  const m = messages.payments;
  const byRatio = split?.type === 'ratio';
  return (
    <div className="space-y-3">
      <p className="hidden t-label sm:block">{m.split}</p>
      <ChoiceChips
        label={m.split}
        hint={m.split}
        value={split?.type ?? 'equal'}
        onValueChange={(type) =>
          onChange(type === 'ratio' || type === 'amount' ? { type, inputs: {} } : undefined)
        }
        choices={splitChoices(m)}
      />
      {split && (
        <div className="s-inset p-3">
          <p className="mb-2 t-note">{byRatio ? m.ratioHint : m.amountSplitHint}</p>
          <ul className="space-y-2">
            {selected.map((member, i) => (
              <li key={member.id} className="flex items-center gap-3">
                <span className="min-w-0 flex-1 t-label wrap-anywhere">
                  {member.name}
                  {!!shares.length && (
                    <span className="block t-hint tabular-nums">{money(shares[i], currency)}</span>
                  )}
                </span>
                <TextInput
                  className="w-28 shrink-0 text-end tabular-nums"
                  dir="ltr"
                  inputMode={byRatio || !fractionDigits(paidIn) ? 'numeric' : 'decimal'}
                  autoComplete="off"
                  maxLength={MAX_AMOUNT_INPUT_LENGTH}
                  aria-label={t(byRatio ? m.ratioOf : m.shareOf, { name: member.name })}
                  placeholder={byRatio ? '1' : ''}
                  value={split.inputs[member.id] ?? ''}
                  onChange={(event) =>
                    onChange({
                      ...split,
                      inputs: {
                        ...split.inputs,
                        [member.id]: normalizeAmountInput(event.target.value),
                      },
                    })
                  }
                />
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
