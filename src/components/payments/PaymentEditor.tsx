'use client';
import { useI18n } from '@/i18n/context';
import type { Notice as Problem } from '@/i18n/error';
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import {
  Banknote,
  BedDouble,
  Check,
  ChevronDown,
  Coffee,
  Equal,
  Plus,
  Scale,
  TrainFront,
  Utensils,
  X,
} from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { FieldSet, FieldLegend } from '@/components/ui/field';
import { ChoiceChips } from '@/components/ChoiceChips';
import { PayerField } from '@/components/payments/PayerField';
import { RateField } from '@/components/payments/RateField';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { ActionButton, IconAction } from '@/components/actions';
import { cn as cx } from '@/lib/utils';
import { NativeSelectOption } from '@/components/ui/native-select';
import {
  Avatar,
  Field,
  Help,
  Notice,
  Panel,
  SectionHeader,
  SelectInput,
  TextInput,
} from '@/components/ui';
import { usePaymentWorkspace } from '@/state/payment-workspace';
import { isSharedStorageError, useWarikanStore } from '@/state/warikan-store';
import { calculateShares, resolveAmounts } from '@/lib/domain/calculations';
import {
  currencies,
  currencyNames,
  currencySymbol,
  fractionDigits,
  isCurrency,
  maxAmount,
} from '@/lib/domain/currency';
import { allocate, convert, isRate, lastRate, rateFor } from '@/lib/domain/foreign';
import type { Split } from '@/lib/domain/types';
import { validateAmount } from '@/lib/domain/validation';
import {
  MAX_AMOUNT_INPUT_LENGTH,
  amountToInput,
  normalizeAmountInput,
  parseAmount,
} from '@/lib/domain/input';

const MAX_RATIO = 100;
export function PaymentEditor({
  onDone,
}: {
  onDone: (result: { amount: number; edited: boolean }) => void;
}) {
  const { messages, t, money, explain, locale } = useI18n();
  const m = messages.payments;
  const {
    state: { members, payments },
    currency,
    savePayment,
  } = useWarikanStore();
  const memoChoices = [
    { label: m.food, short: m.food, icon: Utensils },
    { label: m.stay, short: m.stay, icon: BedDouble },
    { label: m.transport, short: m.transport, icon: TrainFront },
    { label: m.cafe, short: m.cafe, icon: Coffee },
  ];
  const splitChoices = [
    { label: m.splitEqual, short: m.splitEqualShort, icon: Equal },
    { label: m.splitRatio, short: m.splitRatioShort, icon: Scale },
    { label: m.splitAmount, short: m.splitAmountShort, icon: Banknote },
  ];
  const workspace = usePaymentWorkspace();
  const { draft, editingId, updateDraft } = workspace;
  const { amount, memo } = draft;
  const payerMissing = !!draft.payerId && !members.some((member) => member.id === draft.payerId);
  const payerId = members.some((member) => member.id === draft.payerId)
    ? draft.payerId
    : payerMissing
      ? ''
      : (members[0]?.id ?? '');
  const participants = draft.participantIds ?? members.map((member) => member.id);
  const selected = members.filter((member) => participants.includes(member.id));
  const allSelected = selected.length === members.length;
  const missingParticipants = participants.some(
    (id) => !members.some((member) => member.id === id),
  );
  // 全員で均等に割るときは変えなくてよいので、割る人と割り方をたたんでおく
  const customised = !allSelected || missingParticipants || !!draft.split;
  const [detailsOpen, setDetailsOpen] = useState(customised);
  useEffect(() => {
    if (customised) setDetailsOpen(true);
  }, [customised, editingId]);
  const amountRef = useRef<HTMLInputElement>(null);
  useLayoutEffect(() => {
    if (!editingId) return;
    // 編集を始めたら、描画前に金額欄へフォーカスを移す（入力を始めた後で奪わない）
    amountRef.current?.focus({ preventScroll: true });
    amountRef.current?.select();
  }, [editingId]);
  const [error, setError] = useState<Problem | null>(null);
  // 外貨で払ったときは、外貨の額を入れてもらい、レートでイベントの通貨に直す
  const foreign = draft.foreign?.currency === currency ? undefined : draft.foreign;
  const paidIn = foreign?.currency ?? currency;
  const parsed = parseAmount(amount, paidIn);
  const valid = parsed !== null && validateAmount(parsed, paidIn);
  const limits = {
    min: { amount: 1, currency: paidIn },
    max: { amount: maxAmount(paidIn), currency: paidIn },
  };
  const typedTotal =
    foreign?.converted === undefined ? null : parseAmount(foreign.converted, currency);
  const rate = !foreign
    ? ''
    : foreign.converted === undefined
      ? foreign.rate
      : (valid && typedTotal && rateFor(parsed, paidIn, typedTotal, currency)) || '';
  /** 精算に使う、イベントの通貨での額 */
  const total = !valid ? null : foreign ? convert(parsed, paidIn, rate, currency) : parsed;
  const ready = total !== null && validateAmount(total, currency);
  const amountError =
    amount.trim() && !valid
      ? t(m.amountInvalid, limits)
      : foreign && valid && isRate(rate) && !ready
        ? t(m.amountInvalid, {
            min: { amount: 1, currency },
            max: { amount: maxAmount(currency), currency },
          })
        : '';
  const { split: written, problem: splitProblem } = readSplit();
  // 金額を決めて割るときは、外貨の額のまま入れてもらい、合計に合うように直す
  const split: Split | undefined =
    foreign && ready && written?.type === 'amount'
      ? { type: 'amount', values: allocate(total, written.values) }
      : written;
  const original = payments.find(({ id }) => id === editingId)?.foreign;
  const canAlignRates =
    !!foreign &&
    original?.currency === foreign.currency &&
    isRate(rate) &&
    payments.some(
      (payment) =>
        payment.id !== editingId &&
        payment.foreign?.currency === foreign.currency &&
        payment.foreign.rate !== rate,
    ) &&
    original.rate !== rate;
  const [sameRate, setSameRate] = useState(false);
  useEffect(() => setSameRate(false), [editingId]);
  const nameOfCurrency = useMemo(() => currencyNames(locale), [locale]);
  const currencyChoices = useMemo(() => {
    const used = payments.flatMap((payment) => payment.foreign?.currency ?? []);
    return [...new Set([currency, ...used.reverse(), ...currencies])];
  }, [currency, payments]);
  const shares =
    ready && !missingParticipants && !splitProblem
      ? calculateShares({
          amount: total,
          participantIds: selected.map((member) => member.id),
          split,
        })
      : [];
  const least = Math.min(...shares);
  const most = Math.max(...shares);

  /** 割り方の入力を読む。足りない・多いときは、直し方が分かる文を返す */
  function readSplit(): { split?: Split; problem?: string } {
    if (!draft.split) return {};
    const { type, inputs } = draft.split;
    const texts = selected.map((member) => (inputs[member.id] ?? '').trim());
    if (type === 'ratio') {
      const values = texts.map((text) => parseAmount(text || '1', 'JPY') ?? 0);
      return values.every((value) => value >= 1 && value <= MAX_RATIO)
        ? { split: { type, values } }
        : { problem: m.needRatio };
    }
    const values = texts.map((text) => (text ? parseAmount(text, paidIn) : null));
    if (texts.some((text, i) => text && values[i] === null))
      return { problem: t(m.amountInvalid, { ...limits, min: { amount: 0, currency: paidIn } }) };
    if (!valid) return {};
    const result = resolveAmounts(parsed, values);
    if (result.ok) return { split: { type, values: result.values } };
    return {
      problem: t(result.difference > 0 ? m.splitShort : m.splitOver, {
        amount: { amount: Math.abs(result.difference), currency: paidIn },
      }),
    };
  }
  const blocker = !amount.trim()
    ? m.needAmount
    : amountError
      ? ''
      : !payerId
        ? m.needPayer
        : !selected.length
          ? m.needParticipants
          : missingParticipants
            ? m.needConfirm
            : foreign && !isRate(rate)
              ? m.needRate
              : (splitProblem ?? '');

  const splitLabel = !draft.split
    ? m.splitEqual
    : draft.split.type === 'ratio'
      ? m.splitRatio
      : m.splitAmount;
  // 「$」はどの国のドルか分からないので、外貨は3文字の略号で出す
  const symbol = foreign ? paidIn : currencySymbol(currency, locale);
  const inputMode = fractionDigits(paidIn) ? 'decimal' : 'numeric';

  const symbolWidth = `${2.375 + Array.from(symbol).length * 0.7}rem`;

  function submit(event: FormEvent) {
    event.preventDefault();
    // Enter での送信など、ボタンを通らない場合も、確認が済むまで登録しない
    if (parsed === null || !ready || blocker) return;
    const result = savePayment(
      {
        payerId,
        amount: total,
        memo,
        participantIds: selected.map((member) => member.id),
        ...(split ? { split } : {}),
        ...(foreign
          ? {
              foreign: {
                currency: paidIn,
                amount: parsed,
                rate,
                ...(written?.type === 'amount' ? { values: written.values } : {}),
              },
            }
          : {}),
      },
      editingId,
      canAlignRates && sameRate,
    );
    if (result.ok) {
      workspace.complete(rate || undefined);
      setError(null);
      onDone({ amount: total, edited: !!editingId });
      amountRef.current?.focus();
    } else setError(isSharedStorageError(result.error) ? null : result.error);
  }
  return (
    <Panel id="payment-editor" className="scroll-mt-6" data-editing={editingId ? 'yes' : 'no'}>
      <SectionHeader title={editingId ? m.editTitle : m.addTitle}>
        {editingId && (
          <IconAction
            label={m.cancelEdit}
            icon={X}
            onClick={() => {
              workspace.cancelEditing();
              setError(null);
            }}
          />
        )}
      </SectionHeader>
      {/* 上から順に入れると、最後の金額のすぐ横で追加できる。割る人と割り方は、変えるときだけ開く */}
      <form onSubmit={submit} className="space-y-3 sm:space-y-5" noValidate>
        {(payerMissing || missingParticipants) && <Notice alert>{m.removedMembers}</Notice>}
        <PayerField
          members={members}
          value={payerId}
          onChange={(payerId) => updateDraft({ payerId })}
        />
        <div className="flex items-end gap-3 sm:block sm:space-y-3">
          <div className="min-w-0 flex-1">
            <Field id="memo" label={m.memo} hint={messages.common.optional}>
              <TextInput
                id="memo"
                value={memo}
                onChange={(e) => updateDraft({ memo: e.target.value })}
                maxLength={100}
                enterKeyHint="next"
                onKeyDown={(event) => {
                  if (
                    event.key === 'Enter' &&
                    !event.nativeEvent.isComposing &&
                    event.keyCode !== 229
                  ) {
                    event.preventDefault();
                    amountRef.current?.focus();
                  }
                }}
                placeholder={m.memoPlaceholder}
              />
            </Field>
          </div>
          <ChoiceChips
            label={m.memoSuggestions}
            value={memo}
            onValueChange={(memo) => updateDraft({ memo })}
            choices={memoChoices}
          />
        </div>
        <div className="space-y-2">
          <div className="flex flex-wrap items-end justify-end gap-2">
            <div className="min-w-36 flex-1">
              <Field id="amount" label={m.amount}>
                <div className="relative" dir="ltr">
                  {/* 記号を押すと通貨を選べる。見えない選択欄を、記号の上に重ねる。
                      数字は右から左の言語でも左から書くので、記号も左に置く */}
                  <span
                    className={cx(
                      'pointer-events-none absolute top-1/2 start-3 flex -translate-y-1/2 items-center gap-1 text-muted-foreground',
                      foreign ? 'text-base font-semibold' : 'text-xl',
                    )}
                    aria-hidden="true"
                  >
                    {symbol}
                    <ChevronDown className="size-3.5 shrink-0" />
                  </span>
                  <div
                    className="absolute inset-y-0 start-0 z-10 overflow-hidden rounded-control has-focus-visible:outline-2 has-focus-visible:outline-main"
                    style={{ width: symbolWidth }}
                  >
                    <div className="opacity-0">
                      <SelectInput
                        aria-label={messages.members.currency}
                        className="h-16 cursor-pointer"
                        value={paidIn}
                        onChange={(event) => {
                          const next = event.target.value;
                          if (!isCurrency(next)) return;
                          updateDraft({
                            foreign:
                              next === currency
                                ? undefined
                                : { currency: next, rate: lastRate(payments, next) },
                          });
                          amountRef.current?.focus();
                        }}
                      >
                        {currencyChoices.map((code) => (
                          <NativeSelectOption key={code} value={code}>
                            {code} — {nameOfCurrency(code)}
                          </NativeSelectOption>
                        ))}
                      </SelectInput>
                    </div>
                  </div>
                  <TextInput
                    ref={amountRef}
                    id="amount"
                    variant="amount"
                    type="text"
                    inputMode={inputMode}
                    enterKeyHint="done"
                    dir="ltr"
                    style={{ paddingInlineStart: symbolWidth }}
                    autoComplete="off"
                    maxLength={MAX_AMOUNT_INPUT_LENGTH}
                    value={amount}
                    onChange={(e) => updateDraft({ amount: normalizeAmountInput(e.target.value) })}
                    placeholder="0"
                    aria-invalid={!!amountError}
                    aria-describedby="payment-status"
                  />
                </div>
              </Field>
            </div>
            <ActionButton
              type="submit"
              icon={editingId ? Check : Plus}
              variant="primary"
              className="h-16 px-4"
              disabled={!!blocker || !ready}
              aria-label={editingId ? undefined : m.add}
              aria-describedby="payment-status"
            >
              {editingId ? m.save : messages.members.add}
            </ActionButton>
          </div>
          {foreign && (
            <div className="space-y-2 rounded-control bg-muted p-3">
              <div className="grid grid-cols-2 items-end gap-3">
                <RateField
                  id="rate"
                  from={paidIn}
                  value={rate}
                  describedBy="rate-hint"
                  onChange={(next) => updateDraft({ foreign: { currency: paidIn, rate: next } })}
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
                    value={foreign.converted ?? (ready ? amountToInput(total, currency) : '')}
                    placeholder="0"
                    aria-describedby="rate-hint"
                    onChange={(event) =>
                      updateDraft({
                        foreign: {
                          currency: paidIn,
                          rate: foreign.rate,
                          converted: normalizeAmountInput(event.target.value),
                        },
                      })
                    }
                  />
                </Field>
              </div>
              <p id="rate-hint" className="text-xs leading-5 text-muted-foreground">
                {m.rateHint}
              </p>
              {canAlignRates && (
                <Label className="flex min-h-control cursor-pointer items-center gap-3 text-sm font-semibold">
                  <Checkbox
                    checked={sameRate}
                    onCheckedChange={(checked) => setSameRate(checked === true)}
                  />
                  {t(m.sameRate, { currency: paidIn })}
                </Label>
              )}
            </div>
          )}
          <p
            id="payment-status"
            aria-live="polite"
            className={
              amountError
                ? 'text-sm font-medium text-main'
                : 'text-end text-xs leading-5 text-muted-foreground tabular-nums'
            }
          >
            {amountError || blocker || (
              <>
                {m.each}{' '}
                <strong className="text-base font-extrabold text-main">
                  {least === most
                    ? money(least, currency)
                    : t(m.range, { min: money(least, currency), max: money(most, currency) })}
                </strong>
              </>
            )}
          </p>
        </div>
        {error && <Notice alert>{explain(error)}</Notice>}
        <Collapsible open={detailsOpen} onOpenChange={setDetailsOpen}>
          <CollapsibleTrigger asChild>
            <Button
              variant="ghost"
              className="group h-11 w-full justify-between gap-2 rounded-control border-t border-border px-1 text-sm font-semibold"
            >
              <span className="truncate">{m.participants}</span>
              <span className="ms-auto shrink-0 text-xs font-normal text-muted-foreground tabular-nums">
                {t(m.selectedCount, { selected: selected.length, total: members.length })}
                {' ・ '}
                {splitChoices.find(({ label }) => label === splitLabel)!.short}
              </span>
              <ChevronDown
                className="size-4 shrink-0 transition-transform group-data-[state=open]:rotate-180"
                aria-hidden="true"
              />
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-3 pt-2">
            <FieldSet className="block min-w-0 gap-0">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <FieldLegend className="sr-only">{m.participants}</FieldLegend>
                <ActionButton
                  className="ms-auto h-11 px-3 text-sm"
                  variant="ghost"
                  onClick={() =>
                    updateDraft({
                      participantIds: allSelected ? [] : members.map((member) => member.id),
                    })
                  }
                >
                  {allSelected ? m.clearAll : m.selectAll}
                </ActionButton>
              </div>
              <div className="grid gap-1.5 @sm:grid-cols-2">
                {members.map((member, index) => (
                  <Label
                    key={member.id}
                    htmlFor={`participant-${member.id}`}
                    className="relative flex min-h-control max-w-full cursor-pointer flex-row-reverse items-center gap-3 rounded-control ps-2.5 pe-0 text-sm font-semibold has-data-[state=checked]:accent-faint has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-main"
                  >
                    <Checkbox
                      id={`participant-${member.id}`}
                      className="relative size-control rounded-control border-0 shadow-none after:absolute after:inset-3.5 after:rounded-sm after:border after:border-input data-[state=checked]:bg-transparent data-[state=checked]:text-sub data-[state=checked]:after:border-main data-[state=checked]:after:bg-main [&_[data-slot=checkbox-indicator]]:relative [&_[data-slot=checkbox-indicator]]:z-10 [&_svg]:size-3.5"
                      checked={participants.includes(member.id)}
                      onCheckedChange={(checked) =>
                        updateDraft({
                          participantIds:
                            checked === true
                              ? [...participants, member.id]
                              : participants.filter((id) => id !== member.id),
                        })
                      }
                    />
                    <span className="min-w-0 flex-1 wrap-anywhere">{member.name}</span>
                    <Avatar name={member.name} index={index} size="sm" />
                  </Label>
                ))}
              </div>
              {missingParticipants && (
                <div className="mt-2 flex justify-end">
                  <ActionButton
                    icon={Check}
                    variant="primary"
                    disabled={!selected.length}
                    onClick={() => {
                      updateDraft({ participantIds: selected.map((member) => member.id) });
                      setError(null);
                    }}
                  >
                    {m.confirmParticipants}
                  </ActionButton>
                </div>
              )}
            </FieldSet>
            <div className="space-y-3">
              <p className="hidden text-sm font-semibold sm:block">{m.split}</p>
              <ChoiceChips
                label={m.split}
                hint={m.split}
                value={splitLabel}
                onValueChange={(value) =>
                  updateDraft({
                    split:
                      value === m.splitEqual
                        ? undefined
                        : { type: value === m.splitRatio ? 'ratio' : 'amount', inputs: {} },
                  })
                }
                choices={splitChoices}
              />
              {draft.split && (
                <div className="rounded-control bg-muted p-3">
                  <p className="mb-2 text-xs leading-5 text-muted-foreground">
                    {draft.split.type === 'ratio' ? m.ratioHint : m.amountSplitHint}
                  </p>
                  <ul className="space-y-2">
                    {selected.map((member, i) => (
                      <li key={member.id} className="flex items-center gap-3">
                        <span className="min-w-0 flex-1 text-sm font-semibold wrap-anywhere">
                          {member.name}
                          {!!shares.length && (
                            <span className="block text-xs font-normal text-muted-foreground tabular-nums">
                              {money(shares[i], currency)}
                            </span>
                          )}
                        </span>
                        <TextInput
                          className="w-28 shrink-0 text-end tabular-nums"
                          dir="ltr"
                          inputMode={draft.split!.type === 'ratio' ? 'numeric' : inputMode}
                          autoComplete="off"
                          maxLength={MAX_AMOUNT_INPUT_LENGTH}
                          aria-label={t(draft.split!.type === 'ratio' ? m.ratioOf : m.shareOf, {
                            name: member.name,
                          })}
                          placeholder={draft.split!.type === 'ratio' ? '1' : ''}
                          value={draft.split!.inputs[member.id] ?? ''}
                          onChange={(e) =>
                            updateDraft({
                              split: {
                                ...draft.split!,
                                inputs: {
                                  ...draft.split!.inputs,
                                  [member.id]: normalizeAmountInput(e.target.value),
                                },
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
            <Help label={m.rules}>
              {m.addDescription} {m.rulesBody} {t(m.amountHint, limits)}
            </Help>
          </CollapsibleContent>
        </Collapsible>
      </form>
    </Panel>
  );
}
