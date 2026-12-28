'use client';
import { useI18n } from '@/i18n/context';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';
import { ActionButton, ActionLink } from '@/components/actions';
import { ActionRow, NextStep, Notice, PageHeader, cx } from '@/components/ui';
import { PaymentEditor } from '@/components/payments/PaymentEditor';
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
      {/* 見出しと合計を1行に並べ、入力欄を上に寄せる */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <PageHeader title={m.title} />
        <dl
          aria-label={m.recorded}
          className="flex flex-wrap items-center justify-end gap-x-3 gap-y-1 rounded-control accent-surface px-3 py-1 text-xs lg:hidden"
        >
          <div className="flex items-baseline gap-2">
            <dt className="font-semibold">{messages.shell.total}</dt>
            <dd className="text-xl leading-8 font-extrabold tracking-tight tabular-nums">
              {money(total, currency)}
            </dd>
          </div>
          <div className="flex items-baseline gap-2">
            <dt className="sr-only">{m.records}</dt>
            <dd className="tabular-nums">
              {t(messages.common.items, { count: state.payments.length })}
            </dd>
          </div>
        </dl>
      </div>
      {state.payments.some((p) => p.needsReview) && <Notice>{m.legacyNotice}</Notice>}
      <div className={cx('space-y-3 sm:space-y-5', state.payments.length && 'split-columns')}>
        <div className="space-y-3 sm:space-y-5">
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
      <NextStep>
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
