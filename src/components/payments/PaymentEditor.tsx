'use client';
import { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from 'react';
import { BedDouble, Check, ChevronDown, Coffee, Plus, TrainFront, Utensils, X } from 'lucide-react';
import { ActionButton, IconAction } from '@/components/actions';
import { ChoiceChips } from '@/components/ChoiceChips';
import { AmountField } from '@/components/payments/AmountField';
import { ForeignFields } from '@/components/payments/ForeignFields';
import { ParticipantsField } from '@/components/payments/ParticipantsField';
import { PayerField } from '@/components/payments/PayerField';
import { SplitField, splitName } from '@/components/payments/SplitField';
import { Field, Help, Notice, Panel, SectionHeader, TextInput } from '@/components/ui';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { useI18n } from '@/i18n/context';
import type { Notice as Problem } from '@/i18n/error';
import { SEPARATOR } from '@/i18n/format';
import { lastRate } from '@/lib/domain/foreign';
import { readPaymentForm } from '@/lib/payment-form';
import { usePaymentWorkspace } from '@/state/payment-workspace';
import { isSharedStorageError, useWarikanStore } from '@/state/warikan-store';

/** 支払いの入力。読み取りと判定は payment-form.ts、各欄は同じフォルダの部品に分けてある */
export function PaymentEditor({
  onDone,
}: {
  onDone: (result: { amount: number; edited: boolean }) => void;
}) {
  const { messages, t, money, explain } = useI18n();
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
  const workspace = usePaymentWorkspace();
  const { draft, editingId, updateDraft } = workspace;
  const form = readPaymentForm({ draft, editingId, members, payments, currency });
  const { selected, shares, foreign, amountProblem, blocker } = form;

  // 全員で均等に割るときは変えなくてよいので、割る人と割り方をたたんでおく
  const customised =
    selected.length !== members.length || form.participantsMissing || !!draft.split;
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
  const [sameRate, setSameRate] = useState(false);
  useEffect(() => setSameRate(false), [editingId]);

  function submit(event: FormEvent) {
    event.preventDefault();
    // Enter での送信など、ボタンを通らない場合も、確認が済むまで登録しない
    if (!form.input) return;
    const result = savePayment(form.input, editingId, form.canAlignRates && sameRate);
    if (result.ok) {
      workspace.complete(form.rate || undefined);
      setError(null);
      onDone({ amount: form.input.amount, edited: !!editingId });
      amountRef.current?.focus();
    } else setError(isSharedStorageError(result.error) ? null : result.error);
  }

  const least = Math.min(...shares);
  const most = Math.max(...shares);
  const problem = amountProblem ?? blocker;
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
        {(form.payerMissing || form.participantsMissing) && (
          <Notice alert>{m.removedMembers}</Notice>
        )}
        <PayerField
          members={members}
          value={form.payerId}
          onChange={(payerId) => updateDraft({ payerId })}
        />
        <div className="flex items-end gap-3 sm:block sm:space-y-3">
          <div className="min-w-0 flex-1">
            <Field id="memo" label={m.memo} hint={messages.common.optional}>
              <TextInput
                id="memo"
                value={draft.memo}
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
            value={draft.memo}
            onValueChange={(memo) => updateDraft({ memo })}
            choices={memoChoices}
          />
        </div>
        <div className="space-y-2">
          <div className="flex flex-wrap items-end justify-end gap-2">
            <div className="min-w-36 flex-1">
              <AmountField
                ref={amountRef}
                value={draft.amount}
                onChange={(amount) => updateDraft({ amount })}
                paidIn={form.paidIn}
                onCurrencyChange={(next) => {
                  updateDraft({
                    foreign:
                      next === currency
                        ? undefined
                        : { currency: next, rate: lastRate(payments, next) },
                  });
                  amountRef.current?.focus();
                }}
                currency={currency}
                payments={payments}
                invalid={!!amountProblem}
                describedBy="payment-status"
              />
            </div>
            <ActionButton
              type="submit"
              icon={editingId ? Check : Plus}
              variant="primary"
              className="h-16 px-4"
              disabled={!form.input}
              aria-label={editingId ? undefined : m.add}
              aria-describedby="payment-status"
            >
              {editingId ? m.save : messages.members.add}
            </ActionButton>
          </div>
          {foreign && (
            <ForeignFields
              foreign={foreign}
              form={form}
              currency={currency}
              onChange={(foreign) => updateDraft({ foreign })}
              sameRate={sameRate}
              onSameRateChange={setSameRate}
            />
          )}
          <p
            id="payment-status"
            aria-live="polite"
            className={amountProblem ? 't-label t-ink' : 'text-end t-note tabular-nums'}
          >
            {problem ? (
              explain(problem)
            ) : (
              <>
                {m.each}{' '}
                <strong className="t-base t-heavy t-ink">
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
              className="group h-11 w-full justify-between gap-2 s-control l-top px-1 t-label"
            >
              <span className="truncate">{m.participants}</span>
              <span className="ms-auto shrink-0 t-hint tabular-nums">
                {t(m.selectedCount, { selected: selected.length, total: members.length })}
                {SEPARATOR}
                {splitName(m, draft.split)}
              </span>
              <ChevronDown
                className="size-4 shrink-0 transition-transform group-data-[state=open]:rotate-180"
                aria-hidden="true"
              />
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-3 pt-2">
            <ParticipantsField
              members={members}
              form={form}
              onChange={(participantIds) => updateDraft({ participantIds })}
              onConfirm={() => {
                updateDraft({ participantIds: selected.map(({ id }) => id) });
                setError(null);
              }}
            />
            <SplitField
              split={draft.split}
              form={form}
              currency={currency}
              onChange={(split) => updateDraft({ split })}
            />
            <Help label={m.rules}>
              {m.addDescription} {m.rulesBody} {t(m.amountHint, form.limits)}
            </Help>
          </CollapsibleContent>
        </Collapsible>
      </form>
    </Panel>
  );
}
