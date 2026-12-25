'use client';
import { ArrowLeft, ArrowRight, ReceiptText } from 'lucide-react';
import { toast } from 'sonner';
import { ActionButton, ActionLink } from '@/components/actions';
import { ActionRow, EmptyState, Notice, PageHeader } from '@/components/ui';
import { PaymentEditor } from '@/components/payments/PaymentEditor';
import { PaymentHistory } from '@/components/payments/PaymentHistory';
import { routes } from '@/config/navigation';
import { usePaymentWorkspace } from '@/state/payment-workspace';
import { useWarikanStore } from '@/state/warikan-store';
import { yen } from '@/lib/domain/calculations';
import { triggerHaptic } from '@/lib/platform';
import { scrollToContent } from '@/lib/scroll';

export default function PaymentsPage() {
  const { state } = useWarikanStore();
  const workspace = usePaymentWorkspace();
  function complete({ amount, edited }: { amount: number; edited: boolean }) {
    void triggerHaptic('success');
    toast.success(`${yen(amount)} ${edited ? '更新しました' : '追加しました'}`);
  }
  return (
    <>
      <PageHeader title="支払い">立て替えを1件ずつ入れてください。</PageHeader>
      {state.payments.some((p) => p.needsReview) && (
        <Notice>
          以前のバージョンで記録した支払いは、対象者を全員として仮に計算しています。各支払いを編集して対象者を確認してください。
        </Notice>
      )}
      <div className="grid items-start gap-4 lg:grid-cols-2 lg:gap-5">
        {/* スマホで記録が長くなっても、次の画面へ進む操作は入力欄のすぐ下に置く */}
        <div className="min-w-0 space-y-4">
          <PaymentEditor onDone={complete} />
          <ActionRow>
            <ActionLink href={routes.members} icon={ArrowLeft} variant="ghost">
              メンバーに戻る
            </ActionLink>
            {state.payments.length ? (
              <ActionLink href={routes.result} icon={ArrowRight} trailingIcon variant="primary">
                精算結果を見る
              </ActionLink>
            ) : (
              <ActionButton icon={ArrowRight} trailingIcon variant="primary" disabled>
                精算結果を見る
              </ActionButton>
            )}
          </ActionRow>
        </div>
        {state.payments.length ? (
          <PaymentHistory
            onEdit={(payment) => {
              workspace.startEditing(payment);
              scrollToContent(document.getElementById('payment-editor'), 'smooth');
            }}
            onRemove={(id) => {
              if (workspace.editingId === id) workspace.cancelEditing();
            }}
          />
        ) : (
          <div className="hidden lg:block">
            <EmptyState icon={ReceiptText} title="記録はここに並びます">
              追加した支払いは、あとから直したり消したりできます。
            </EmptyState>
          </div>
        )}
      </div>
    </>
  );
}
