'use client';
import { useI18n } from '@/i18n/context';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';
import { ActionButton, ActionLink } from '@/components/actions';
import { ActionRow, NextStep, Notice, cx } from '@/components/ui';
import { PaymentEditor } from '@/components/payments/PaymentEditor';
import { EventStage } from '@/components/layout/EventStage';
import { QuickEntry } from '@/components/payments/QuickEntry';
import { PaymentHistory } from '@/components/payments/PaymentHistory';
import { routes } from '@/config/navigation';
import { usePaymentWorkspace } from '@/state/payment-workspace';
import { useWarikanStore } from '@/state/warikan-store';
import { triggerHaptic } from '@/lib/platform';
import { scrollToContent } from '@/lib/scroll';

export default function PaymentsPage() {
  const { messages, t, money, href } = useI18n();
  const m = messages.payments;
  const { state, total, currency } = useWarikanStore();
  const workspace = usePaymentWorkspace();
  function complete({ amount, edited }: { amount: number; edited: boolean }) {
    void triggerHaptic('success');
    toast.success(t(edited ? m.updated : m.added, { amount: money(amount, currency) }));
  }
  return (
    <>
      <EventStage title={m.title} />
      {state.payments.some((p) => p.needsReview) && <Notice>{m.legacyNotice}</Notice>}
      <div className={cx('space-y-5 sm:space-y-7', state.payments.length && 'split-columns')}>
        <div className="space-y-5 sm:space-y-7">
          <QuickEntry />
          <PaymentEditor onDone={complete} />
        </div>
        {!!state.payments.length && (
          <PaymentHistory
            onEdit={(payment) => {
              workspace.startEditing(payment);
              scrollToContent(document.getElementById('payment-editor'), 'smooth');
            }}
            onRemove={(id) => {
              if (workspace.editingId === id) workspace.cancelEditing();
            }}
          />
        )}
      </div>
      <NextStep
        info={
          <>
            {money(total, currency)}
            <span className="block text-xs font-normal">
              {t(messages.common.items, { count: state.payments.length })}
            </span>
          </>
        }
      >
        {state.payments.length ? (
          <ActionLink href={href(routes.result)} icon={ArrowRight} trailingIcon variant="primary">
            {m.seeResult}
          </ActionLink>
        ) : (
          <ActionButton icon={ArrowRight} trailingIcon variant="primary" disabled>
            {m.seeResult}
          </ActionButton>
        )}
      </NextStep>
      <ActionRow>
        <ActionLink href={href(routes.members)} icon={ArrowLeft} variant="ghost">
          {messages.shell.backToMembers}
        </ActionLink>
      </ActionRow>
    </>
  );
}
