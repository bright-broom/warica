'use client';
import { RateField } from '@/components/payments/RateField';
import { Field, TextInput } from '@/components/ui';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useI18n } from '@/i18n/context';
import { fractionDigits, type Currency } from '@/lib/domain/currency';
import { MAX_AMOUNT_INPUT_LENGTH, amountToInput, normalizeAmountInput } from '@/lib/domain/input';
import type { PaymentForm } from '@/lib/payment-form';
import type { PaymentDraft } from '@/lib/persistence/payment-draft';

type Foreign = NonNullable<PaymentDraft['foreign']>;

/** 外貨で払ったときの、レートと直した後の額。どちらか分かるほうを入れる */
export function ForeignFields({
  foreign,
  form: { rate, total, canAlignRates },
  currency,
  onChange,
  sameRate,
  onSameRateChange,
}: {
  foreign: Foreign;
  form: PaymentForm;
  /** イベントの通貨 */
  currency: Currency;
  onChange: (foreign: Foreign) => void;
  /** 同じ外貨のほかの支払いも、このレートで直すか */
  sameRate: boolean;
  onSameRateChange: (sameRate: boolean) => void;
}) {
  const { messages, t } = useI18n();
  const m = messages.payments;
  const paidIn = foreign.currency;
  return (
    <div className="space-y-2 s-inset p-3">
      <div className="grid grid-cols-2 items-end gap-3">
        <RateField
          id="rate"
          from={paidIn}
          value={rate}
          describedBy="rate-hint"
          onChange={(next) => onChange({ currency: paidIn, rate: next })}
        />
        <Field id="converted" label={t(m.converted, { currency })}>
          <TextInput
            id="converted"
            type="text"
            inputMode={fractionDigits(currency) ? 'decimal' : 'numeric'}
            dir="ltr"
            autoComplete="off"
            className="tabular-nums"
            maxLength={MAX_AMOUNT_INPUT_LENGTH}
            value={foreign.converted ?? (total === null ? '' : amountToInput(total, currency))}
            placeholder="0"
            aria-describedby="rate-hint"
            onChange={(event) =>
              onChange({
                currency: paidIn,
                rate: foreign.rate,
                converted: normalizeAmountInput(event.target.value),
              })
            }
          />
        </Field>
      </div>
      <p id="rate-hint" className="t-note">
        {m.rateHint}
      </p>
      {canAlignRates && (
        <Label className="flex min-h-control cursor-pointer items-center gap-3 t-label">
          <Checkbox
            checked={sameRate}
            onCheckedChange={(checked) => onSameRateChange(checked === true)}
          />
          {t(m.sameRate, { currency: paidIn })}
        </Label>
      )}
    </div>
  );
}
