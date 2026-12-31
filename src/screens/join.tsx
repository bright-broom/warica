'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { ArrowRight, FileWarning, RefreshCw } from 'lucide-react';
import { ActionButton, ActionLink } from '@/components/actions';
import { ActionRow, AvatarStack, EmptyState, Notice, PageHeader } from '@/components/ui';
import { canOpen, routes } from '@/config/navigation';
import { useI18n } from '@/i18n/context';
import type { Notice as Problem } from '@/i18n/error';
import { totalAmount } from '@/lib/domain/calculations';
import { defaultCurrency } from '@/lib/domain/currency';
import type { Base } from '@/lib/together/base';
import { deriveKeys, readRoom, type RoomProblem } from '@/lib/together/room';
import { secretFrom } from '@/lib/together/secret';
import { useLeaveDraft } from '@/state/leave-draft';
import { useWarikanStore } from '@/state/warikan-store';

type Found = { secret: string; base: Base };
type View = Found | { problem: RoomProblem | 'link' } | null;

/** 参加リンクを開いた画面。参加を押すまで、この端末の記録には触れない */
export default function JoinPage() {
  const { messages, t, money, href, explain } = useI18n();
  const m = messages.together;
  const store = useWarikanStore();
  const leaveDraft = useLeaveDraft();
  const router = useRouter();
  const [view, setView] = useState<View>(null);
  const [error, setError] = useState<Problem | null>(null);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let active = true;
    async function read() {
      const secret = secretFrom(window.location.hash);
      if (!secret) {
        setView({ problem: 'link' });
        return;
      }
      setView(null);
      const answer = await deriveKeys(secret).then((keys) => readRoom(keys));
      if (!active) return;
      const { event, revision } = answer.ok ? answer.data : { event: null, revision: 0 };
      setView(
        event
          ? { secret, base: { revision, event } }
          : { problem: answer.ok ? 'rejected' : answer.problem },
      );
    }
    const changed = () => void read();
    changed();
    window.addEventListener('hashchange', changed);
    return () => {
      active = false;
      window.removeEventListener('hashchange', changed);
    };
  }, [attempt]);

  if (!view) return <PageHeader title={m.joinTitle}>{messages.common.loading}</PageHeader>;
  if ('problem' in view) {
    const offline = view.problem === 'offline' || view.problem === 'conflict';
    return (
      <EmptyState
        icon={FileWarning}
        title={m.joinTitle}
        headingLevel={1}
        action={
          offline ? (
            <ActionButton
              icon={RefreshCw}
              variant="primary"
              onClick={() => setAttempt(attempt + 1)}
            >
              {m.retry}
            </ActionButton>
          ) : (
            <ActionLink
              href={href(routes.members)}
              icon={ArrowRight}
              trailingIcon
              variant="primary"
            >
              {messages.share.calculate}
            </ActionLink>
          )
        }
      >
        {offline
          ? m.connectionError
          : view.problem === 'gone'
            ? m.missing
            : messages.errors.linkUnreadable}
      </EmptyState>
    );
  }
  const { event } = view.base;
  async function join({ secret, base }: Found) {
    if (!(await leaveDraft())) return;
    const opened = store.openShared(secret, base);
    setError(opened.ok ? null : opened.error);
    if (!opened.ok) return;
    toast.success(
      t(messages.events.opened, { name: base.event.eventName || messages.common.untitledEvent }),
    );
    const ready = canOpen(store.getCurrentState(), routes.payments);
    router.push(href(ready ? routes.payments : routes.members));
  }
  return (
    <>
      <PageHeader
        step={m.joinTitle}
        title={event.eventName || messages.common.untitledEvent}
        parts={event.members.length}
      >
        {m.joinLead}
        <div className="mt-3 flex items-center justify-between gap-4">
          <p className="min-w-0 text-sm font-semibold tabular-nums">
            {t(messages.events.summary, {
              members: t(messages.common.people, { count: event.members.length }),
              payments: t(messages.common.items, { count: event.payments.length }),
              total: money(totalAmount(event.payments), event.currency ?? defaultCurrency),
            })}
          </p>
          <AvatarStack names={event.members.map((member) => member.name)} />
        </div>
      </PageHeader>
      {error && <Notice alert>{explain(error)}</Notice>}
      <ActionRow>
        <ActionButton
          icon={ArrowRight}
          trailingIcon
          variant="primary"
          disabled={!store.isLoaded || store.loadBlocked}
          onClick={() => void join(view)}
        >
          {m.join}
        </ActionButton>
      </ActionRow>
      <p className="px-1 text-xs leading-5 text-muted-foreground">{m.storing}</p>
    </>
  );
}
