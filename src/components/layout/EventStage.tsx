import { AvatarStack, Stage } from '@/components/ui';
import { useI18n } from '@/i18n/context';
import { useWarikanStore } from '@/state/warikan-store';

/** 支払いと精算結果の上の面。イベント名と参加者を小さく、立て替えの合計を大きく出す */
export function EventStage({ title }: { title: string }) {
  const { messages, t, money } = useI18n();
  const m = messages.shell;
  const { state, total, currency } = useWarikanStore();
  return (
    <Stage parts={state.members.length} role="group" aria-label={m.eventSummary}>
      <h1 className="sr-only">{title}</h1>
      <div className="flex items-center justify-between gap-4">
        <p className="min-w-0 font-bold wrap-anywhere">{state.eventName || m.noEventName}</p>
        <AvatarStack names={state.members.map((member) => member.name)} />
      </div>
      <dl className="mt-1 flex flex-wrap items-end justify-between gap-x-4 tabular-nums">
        <div className="min-w-0">
          <dt className="sr-only">{m.total}</dt>
          <dd
            className="text-5xl leading-none font-extrabold tracking-tighter wrap-anywhere sm:text-7xl"
            suppressHydrationWarning
          >
            {money(total, currency)}
          </dd>
        </div>
        <div className="flex gap-2 pb-0.5 text-xs font-bold">
          <dt className="sr-only">{messages.steps.members}</dt>
          <dd>{t(messages.common.people, { count: state.members.length })}</dd>
          <dt className="sr-only">{messages.steps.payments}</dt>
          <dd>{t(messages.common.items, { count: state.payments.length })}</dd>
        </div>
      </dl>
    </Stage>
  );
}
