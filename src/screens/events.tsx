'use client';
import { useI18n } from '@/i18n/context';
import type { Notice as Problem } from '@/i18n/error';
import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { ArrowLeft, CalendarDays, FolderOpen, Trash2, UserPlus, Users } from 'lucide-react';
import { ActionButton, ActionLink, IconAction } from '@/components/actions';
import { OpenLink } from '@/components/together/OpenLink';
import { TogetherPanel } from '@/components/together/TogetherPanel';
import { useConfirmation } from '@/components/layout/ApplicationUI';
import {
  ActionRow,
  AvatarStack,
  Badge,
  EmptyState,
  Notice,
  Panel,
  SectionHeader,
  Stage,
} from '@/components/ui';
import { canOpen, routes } from '@/config/navigation';
import { totalAmount } from '@/lib/domain/calculations';
import { defaultCurrency } from '@/lib/domain/currency';
import type { Result, WarikanState } from '@/lib/domain/types';
import { readArchive, toArchivedEvent, type ArchivedEvent } from '@/lib/persistence/event-archive';
import { requestReview, triggerHaptic } from '@/lib/platform';
import { useLeaveDraft } from '@/state/leave-draft';
import { useWarikanStore } from '@/state/warikan-store';

export default function EventsPage() {
  const { messages, t, money, href, explain, date } = useI18n();
  const m = messages.events;
  const nameOf = (state: WarikanState | null) =>
    state ? state.eventName.trim() || messages.common.untitledEvent : m.unreadable;
  const summary = (state: WarikanState) =>
    t(m.summary, {
      members: t(messages.common.people, { count: state.members.length }),
      payments: t(messages.common.items, { count: state.payments.length }),
      total: money(totalAmount(state.payments), state.currency ?? defaultCurrency),
    });
  const store = useWarikanStore();
  const leaveDraft = useLeaveDraft();
  const confirm = useConfirmation();
  const router = useRouter();
  const [error, setError] = useState<Problem | null>(null);
  const { state, archiveRevision } = store;
  const archive = useMemo(() => {
    const result = readArchive();
    return result.ok ? { events: result.data.map(toArchivedEvent) } : { error: result.error };
    // 一覧は保存領域が正。変わったときの番号を見て読み直す
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [archiveRevision]);

  function finish(result: Result<void>, message: string) {
    setError(result.ok ? null : result.error);
    if (!result.ok) return;
    void triggerHaptic('success');
    toast.success(message);
    const settled = canOpen(store.getCurrentState(), routes.result);
    router.push(href(settled ? routes.result : routes.members));
  }
  async function start(keepMembers: boolean) {
    if (!(await leaveDraft())) return;
    // 前のイベントを使い終えて、次も使う人に、評価をお願いする
    const used = store.getCurrentState().payments.length >= 2;
    const result = store.startEvent(keepMembers);
    finish(result, m.started);
    if (result.ok && used) void requestReview();
  }
  async function open(event: ArchivedEvent) {
    if (await leaveDraft())
      finish(store.openEvent(event.id), t(m.opened, { name: nameOf(event.state) }));
  }
  async function remove(event: ArchivedEvent) {
    if (
      !(await confirm({
        title: m.removeTitle,
        description: t(m.removeDescription, { name: nameOf(event.state) }),
        action: messages.common.delete,
        icon: Trash2,
      }))
    )
      return;
    const result = store.deleteEvent(event.id);
    setError(result.ok ? null : result.error);
    if (result.ok) toast.success(m.removed);
  }

  return (
    <>
      <Stage parts={state.members.length}>
        <h1 className="text-3xl leading-tight font-extrabold tracking-tight sm:text-5xl">
          {m.title}
        </h1>
        <h2 className="mt-3 text-sm font-bold">{m.current}</h2>
        <div className="mt-1 flex items-start justify-between gap-4">
          <p className="min-w-0 text-2xl font-extrabold tracking-tight wrap-anywhere">
            {nameOf(state)}
          </p>
          <AvatarStack names={state.members.map((member) => member.name)} />
        </div>
        <p className="mt-1 text-sm font-semibold tabular-nums">{summary(state)}</p>
      </Stage>
      {error && <Notice alert>{explain(error)}</Notice>}
      <TogetherPanel />
      <Panel>
        <SectionHeader title={m.startTitle} />
        <ActionRow>
          <ActionButton icon={UserPlus} onClick={() => void start(false)}>
            {m.startFresh}
          </ActionButton>
          <ActionButton
            icon={Users}
            variant="primary"
            disabled={!state.members.length}
            onClick={() => void start(true)}
          >
            {m.startSame}
          </ActionButton>
        </ActionRow>
      </Panel>
      {archive.error !== undefined ? (
        <Notice alert>{explain(archive.error)}</Notice>
      ) : (
        <Panel>
          <SectionHeader title={m.saved}>
            <Badge>{t(messages.common.items, { count: archive.events.length })}</Badge>
          </SectionHeader>
          {archive.events.length ? (
            <ul data-testid="event-list" className="divide-y divide-border">
              {archive.events.map((event) => (
                <li key={event.id} className="flex items-center gap-2 py-1.5">
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold wrap-anywhere">{nameOf(event.state)}</p>
                    <p className="text-xs leading-5 text-muted-foreground tabular-nums">
                      {event.state ? summary(event.state) : m.unreadableReason}
                      <br />
                      {t(m.savedAt, { date: date(event.savedAt) })}
                    </p>
                  </div>
                  {event.state && (
                    <IconAction
                      icon={FolderOpen}
                      label={t(m.open, { name: nameOf(event.state) })}
                      onClick={() => void open(event)}
                    />
                  )}
                  <IconAction
                    icon={Trash2}
                    label={t(m.remove, { name: nameOf(event.state) })}
                    onClick={() => void remove(event)}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState icon={CalendarDays} title={m.empty} headingLevel={3}>
              {m.emptyReason}
            </EmptyState>
          )}
        </Panel>
      )}
      <OpenLink />
      <ActionRow>
        <ActionLink href={href(routes.members)} icon={ArrowLeft} variant="ghost">
          {m.back}
        </ActionLink>
      </ActionRow>
    </>
  );
}
