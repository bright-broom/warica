'use client';
import { useEffect, useRef, useState } from 'react';
import { UserPlus } from 'lucide-react';
import { toast } from 'sonner';
import { ActionButton } from '@/components/actions';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useI18n } from '@/i18n/context';
import { joinablePayments, sharedByEveryone } from '@/lib/domain/late-member';
import type { Member } from '@/lib/domain/types';
import { triggerHaptic } from '@/lib/platform';
import { scrollToContent } from '@/lib/scroll';
import { useWarikanStore } from '@/state/warikan-store';

/** 記録を始めた後に加わった人を、記録済みの支払いにまとめて含める */
export function JoinPayments({
  member,
  open,
  onOpenChange,
}: {
  member: Member;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { messages, t, money } = useI18n();
  const m = messages.members;
  const { state, currency, includeMember } = useWarikanStore();
  // 選び直した支払いだけを持つ。何もしていなければ、これまで全員で割った支払いを選んでおく
  const [choices, setChoices] = useState<Readonly<Record<string, boolean>>>({});
  const payments = joinablePayments(state.payments, member.id);
  const names = new Map(state.members.map(({ id, name }) => [id, name]));
  const name = member.name;
  const isChosen = (payment: (typeof payments)[number]) =>
    choices[payment.id] ?? sharedByEveryone(state, payment, member.id);

  const sectionRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (open) scrollToContent(sectionRef.current, 'smooth');
  }, [open]);

  if (!open)
    return (
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 pb-2">
        <p className="min-w-0 text-xs text-muted-foreground wrap-anywhere">
          {t(m.joinNotice, { name })}
        </p>
        <ActionButton icon={UserPlus} onClick={() => onOpenChange(true)} className="ms-auto">
          {t(m.joinAction, { name })}
        </ActionButton>
      </div>
    );

  const chosen = payments.filter(isChosen).map(({ id }) => id);
  function join() {
    const saved = includeMember(member.id, chosen);
    if (!saved.ok) return;
    void triggerHaptic('success');
    onOpenChange(false);
    setChoices({});
    toast.success(m.joined, {
      duration: 8000,
      action: { label: m.undo, onClick: () => includeMember(member.id, chosen, false) },
    });
  }
  return (
    <section
      ref={sectionRef}
      aria-label={t(m.joinAction, { name })}
      className="mt-1 mb-2 rounded-panel accent-faint p-3 sm:p-4"
    >
      <p className="text-sm font-semibold wrap-anywhere">{t(m.joinNotice, { name })}</p>
      <p className="mt-1 text-xs leading-5 text-muted-foreground wrap-anywhere">
        {t(m.joinDescription, { name })}
      </p>
      <ul className="mt-3 max-h-96 space-y-2 overflow-y-auto">
        {payments.map((payment) => (
          <li key={payment.id}>
            <Label
              htmlFor={`join-${member.id}-${payment.id}`}
              className="flex min-h-control cursor-pointer items-center gap-3 rounded-control px-3 py-2 text-sm"
            >
              <Checkbox
                id={`join-${member.id}-${payment.id}`}
                className="size-5"
                checked={isChosen(payment)}
                onCheckedChange={(checked) =>
                  setChoices((current) => ({ ...current, [payment.id]: checked === true }))
                }
              />
              <span className="min-w-0 flex-1 wrap-anywhere">
                <span className="font-semibold">
                  {payment.memo || messages.common.defaultPayment}
                </span>
                <span className="block text-xs font-normal text-muted-foreground">
                  {messages.history.payer}
                  {names.get(payment.payerId)}
                </span>
              </span>
              <span className="font-bold tabular-nums">{money(payment.amount, currency)}</span>
            </Label>
          </li>
        ))}
      </ul>
      {state.payments.some(({ split }) => split) && (
        <p className="mt-2 text-xs leading-5 text-muted-foreground">{m.joinCustom}</p>
      )}
      <div className="mt-3 flex flex-wrap justify-end gap-2">
        <ActionButton variant="ghost" onClick={() => onOpenChange(false)}>
          {m.joinSkip}
        </ActionButton>
        <ActionButton
          icon={UserPlus}
          variant="primary"
          disabled={!chosen.length}
          onClick={join}
          className="h-auto min-h-12 whitespace-normal"
        >
          {t(m.joinAction, { name })}
        </ActionButton>
      </div>
    </section>
  );
}
