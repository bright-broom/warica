'use client';
import { CalendarDays } from 'lucide-react';
import { useConfirmation } from '@/components/layout/ApplicationUI';
import { useI18n } from '@/i18n/context';
import { usePaymentWorkspace } from '@/state/payment-workspace';

/** 別のイベントへ移る前に、入力途中の支払いがあるときだけ、消えることを確かめる */
export function useLeaveDraft() {
  const m = useI18n().messages.events;
  const workspace = usePaymentWorkspace();
  const confirm = useConfirmation();
  return async () =>
    !workspace.hasDraft ||
    confirm({
      title: m.draftTitle,
      description: m.draftDescription,
      action: m.draftAction,
      icon: CalendarDays,
    });
}
