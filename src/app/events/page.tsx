'use client';
import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { ArrowLeft, CalendarDays, FolderOpen, Trash2, UserPlus, Users } from 'lucide-react';
import { ActionButton, ActionLink, IconAction } from '@/components/actions';
import { useConfirmation } from '@/components/layout/ApplicationUI';
import {
  ActionRow,
  Avatar,
  Badge,
  EmptyState,
  Notice,
  PageHeader,
  Panel,
  SectionHeader,
} from '@/components/ui';
import { navigation, routes } from '@/config/navigation';
import { yen } from '@/lib/domain/calculations';
import type { Result, WarikanState } from '@/lib/domain/types';
import { readArchive, toArchivedEvent, type ArchivedEvent } from '@/lib/persistence/event-archive';
import { triggerHaptic } from '@/lib/platform';
import { usePaymentWorkspace } from '@/state/payment-workspace';
import { useWarikanStore } from '@/state/warikan-store';

const nameOf = (state: WarikanState | null) =>
  state ? state.eventName.trim() || '名称未設定' : '読み込めないイベント';
const summary = (state: WarikanState) =>
  `${state.members.length}人・支払い${state.payments.length}件・${yen(
    state.payments.reduce((sum, payment) => sum + payment.amount, 0),
  )}`;

/** メンバーのアイコンの並び。名前は読み上げ用の文でも伝える */
function People({ state }: { state: WarikanState }) {
  const shown = state.members.slice(0, 6);
  return (
    <div className="mt-1 flex flex-wrap items-center gap-1">
      <span className="sr-only">
        メンバー：{state.members.map((member) => member.name).join('、')}
      </span>
      {shown.map((member, index) => (
        <Avatar key={member.id} name={member.name} index={index} />
      ))}
      {state.members.length > shown.length && (
        <span aria-hidden="true" className="ml-1 text-sm tabular-nums">
          ほか{state.members.length - shown.length}人
        </span>
      )}
    </div>
  );
}

export default function EventsPage() {
  const store = useWarikanStore();
  const workspace = usePaymentWorkspace();
  const confirm = useConfirmation();
  const router = useRouter();
  const [error, setError] = useState('');
  const { state, archiveRevision } = store;
  const archive = useMemo(() => {
    const result = readArchive();
    return result.ok ? { events: result.data.map(toArchivedEvent) } : { error: result.error };
    // 一覧は保存領域が正。変わったときの番号を見て読み直す
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [archiveRevision]);

  /** 入力途中の支払いがあるときだけ、消えることを確かめる */
  async function leaveDraft() {
    return (
      !workspace.hasDraft ||
      confirm({
        title: '入力中の支払いがあります',
        description:
          'まだ追加・保存していない支払いの入力は消えます。登録済みの支払いは、いまのイベントと一緒に一覧に残ります。',
        action: '入力を消して続ける',
        icon: CalendarDays,
      })
    );
  }
  function finish(result: Result<void>, message: string) {
    setError(result.ok ? '' : result.error);
    if (!result.ok) return;
    void triggerHaptic('success');
    toast.success(message);
    const settled = navigation(store.getCurrentState()).find((step) => step.href === routes.result);
    router.push(settled?.ready ? routes.result : routes.members);
  }
  async function start(keepMembers: boolean) {
    if (await leaveDraft()) finish(store.startEvent(keepMembers), '新しいイベントを始めました');
  }
  async function open(event: ArchivedEvent) {
    if (await leaveDraft())
      finish(store.openEvent(event.id), `「${nameOf(event.state)}」を開きました`);
  }
  async function remove(event: ArchivedEvent) {
    if (
      !(await confirm({
        title: 'イベントを削除',
        description: `「${nameOf(event.state)}」のメンバー・支払い・精算結果を消します。元に戻せません。`,
        action: '削除する',
        icon: Trash2,
      }))
    )
      return;
    const result = store.deleteEvent(event.id);
    setError(result.ok ? '' : result.error);
    if (result.ok) toast.success('イベントを削除しました');
  }

  return (
    <>
      <PageHeader title="イベント">
        旅行や飲み会ごとに分けて記録します。別のイベントに切り替えても、いまの内容は一覧に残ります。
      </PageHeader>
      {error && <Notice alert>{error}</Notice>}
      <Panel>
        <SectionHeader title="いま開いているイベント" />
        <p className="font-semibold wrap-anywhere">{nameOf(state)}</p>
        <p className="mt-1 mb-3 text-sm text-muted-foreground tabular-nums">{summary(state)}</p>
        <People state={state} />
      </Panel>
      <Panel>
        <SectionHeader
          title="新しいイベントを始める"
          description="同じ顔ぶれなら、メンバーの名前を入れ直さずに始められます。"
        />
        <ActionRow>
          <ActionButton icon={UserPlus} onClick={() => void start(false)}>
            メンバーも新しくする
          </ActionButton>
          <ActionButton
            icon={Users}
            variant="primary"
            disabled={!state.members.length}
            onClick={() => void start(true)}
          >
            同じメンバーで始める
          </ActionButton>
        </ActionRow>
      </Panel>
      {archive.error !== undefined ? (
        <Notice alert>{archive.error}</Notice>
      ) : (
        <Panel>
          <SectionHeader title="保存したイベント">
            <Badge>{archive.events.length}件</Badge>
          </SectionHeader>
          {archive.events.length ? (
            <ul data-testid="event-list" className="divide-y divide-border">
              {archive.events.map((event) => (
                <li key={event.id} className="flex items-center gap-2 py-3">
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold wrap-anywhere">{nameOf(event.state)}</p>
                    <p className="text-sm leading-6 text-muted-foreground tabular-nums">
                      {event.state
                        ? summary(event.state)
                        : '内容を確認できません。データは消していません。'}
                      <br />
                      {new Date(event.savedAt).toLocaleDateString('ja-JP')}に保存
                    </p>
                    {event.state && <People state={event.state} />}
                  </div>
                  {event.state && (
                    <IconAction
                      icon={FolderOpen}
                      label={`${nameOf(event.state)}を開く`}
                      onClick={() => void open(event)}
                    />
                  )}
                  <IconAction
                    icon={Trash2}
                    label={`${nameOf(event.state)}を削除`}
                    onClick={() => void remove(event)}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState icon={CalendarDays} title="まだありません" headingLevel={3}>
              新しいイベントを始めると、いまのイベントがここに残ります。
            </EmptyState>
          )}
        </Panel>
      )}
      <ActionRow>
        <ActionLink href={routes.members} icon={ArrowLeft} variant="ghost">
          いまのイベントに戻る
        </ActionLink>
      </ActionRow>
    </>
  );
}
