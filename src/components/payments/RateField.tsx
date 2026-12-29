'use client';
import { Field, TextInput } from '@/components/ui';
import { useI18n } from '@/i18n/context';
import type { Currency } from '@/lib/domain/currency';
import { MAX_RATE_LENGTH } from '@/lib/domain/foreign';
import { normalizeAmountInput } from '@/lib/domain/input';

/** 外貨1単位が、イベントの通貨でいくらか。小数点は . にそろえて持つ */
export function RateField({
  id,
  from,
  value,
  onChange,
  describedBy,
}: {
  id: string;
  from: Currency;
  value: string;
  onChange: (rate: string) => void;
  describedBy?: string;
}) {
  const { messages } = useI18n();
  return (
    <Field id={id} label={messages.payments.rate} hint={`\u20661 ${from} =\u2069`}>
      <TextInput
        id={id}
        type="text"
        inputMode="decimal"
        dir="ltr"
        autoComplete="off"
        className="tabular-nums"
        maxLength={MAX_RATE_LENGTH}
        value={value}
        placeholder="0"
        aria-describedby={describedBy}
        onChange={(event) => onChange(normalizeAmountInput(event.target.value).replace(',', '.'))}
      />
    </Field>
  );
}
