'use client';
import { useMemo, type Ref } from 'react';
import { ChevronDown } from 'lucide-react';
import { Field, SelectInput, TextInput, cx } from '@/components/ui';
import { NativeSelectOption } from '@/components/ui/native-select';
import { useI18n } from '@/i18n/context';
import {
  currencies,
  currencyNames,
  currencySymbol,
  fractionDigits,
  isCurrency,
  type Currency,
} from '@/lib/domain/currency';
import { MAX_AMOUNT_INPUT_LENGTH, normalizeAmountInput } from '@/lib/domain/input';
import type { Payment } from '@/lib/domain/types';

/** 金額と、払った通貨。記号を押すと通貨を選べる */
export function AmountField({
  ref,
  value,
  onChange,
  paidIn,
  onCurrencyChange,
  currency,
  payments,
  invalid,
  describedBy,
}: {
  ref: Ref<HTMLInputElement>;
  value: string;
  onChange: (amount: string) => void;
  paidIn: Currency;
  onCurrencyChange: (currency: Currency) => void;
  /** イベントの通貨 */
  currency: Currency;
  payments: readonly Payment[];
  invalid: boolean;
  describedBy: string;
}) {
  const { messages, locale } = useI18n();
  const foreign = paidIn !== currency;
  const nameOfCurrency = useMemo(() => currencyNames(locale), [locale]);
  const choices = useMemo(() => {
    const used = payments.flatMap((payment) => payment.foreign?.currency ?? []);
    return [...new Set([currency, ...used.reverse(), ...currencies])];
  }, [currency, payments]);
  // 「$」はどの国のドルか分からないので、外貨は3文字の略号で出す
  const symbol = foreign ? paidIn : currencySymbol(currency, locale);
  const symbolWidth = `${2.375 + Array.from(symbol).length * 0.7}rem`;
  return (
    <Field id="amount" label={messages.payments.amount}>
      <div className="relative" dir="ltr">
        {/* 見えない選択欄を、記号の上に重ねる。
            数字は右から左の言語でも左から書くので、記号も左に置く */}
        <span
          className={cx(
            'pointer-events-none absolute top-1/2 start-3 flex -translate-y-1/2 items-center gap-1 t-quiet',
            foreign ? 't-base t-strong' : 't-xl',
          )}
          aria-hidden="true"
        >
          {symbol}
          <ChevronDown className="size-3.5 shrink-0" />
        </span>
        <div
          className="absolute inset-y-0 start-0 z-10 overflow-hidden s-control has-focus-visible:outline-2 has-focus-visible:outline-main"
          style={{ width: symbolWidth }}
        >
          <div className="opacity-0">
            <SelectInput
              aria-label={messages.members.currency}
              className="h-16 cursor-pointer"
              value={paidIn}
              onChange={(event) => {
                if (isCurrency(event.target.value)) onCurrencyChange(event.target.value);
              }}
            >
              {choices.map((code) => (
                <NativeSelectOption key={code} value={code}>
                  {code} — {nameOfCurrency(code)}
                </NativeSelectOption>
              ))}
            </SelectInput>
          </div>
        </div>
        <TextInput
          ref={ref}
          id="amount"
          variant="amount"
          type="text"
          inputMode={fractionDigits(paidIn) ? 'decimal' : 'numeric'}
          enterKeyHint="done"
          dir="ltr"
          style={{ paddingInlineStart: symbolWidth }}
          autoComplete="off"
          maxLength={MAX_AMOUNT_INPUT_LENGTH}
          value={value}
          onChange={(event) => onChange(normalizeAmountInput(event.target.value))}
          placeholder="0"
          aria-invalid={invalid}
          aria-describedby={describedBy}
        />
      </div>
    </Field>
  );
}
