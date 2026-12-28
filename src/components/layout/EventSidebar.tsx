import Link from 'next/link';
import { cx } from '@/components/ui';
import type { Step } from '@/config/navigation';
import { useI18n } from '@/i18n/context';
import { useWarikanStore } from '@/state/warikan-store';

/** PC の左側に出す、イベントの概要と手順 */
export function EventSidebar({
  steps,
  path,
  usable,
}: {
  steps: readonly Step[];
  path: string;
  /** 保存データを読めていて、画面を移動できるか */
  usable: boolean;
}) {
  const { messages, t, money, href } = useI18n();
  const m = messages.shell;
  const { state, total, currency } = useWarikanStore();
  return (
    <aside className="hidden text-sub lg:sticky lg:top-8 lg:block lg:min-w-0">
      <div className="rounded-panel bg-main p-3">
        <dl
          aria-label={m.eventSummary}
          className="flex flex-wrap gap-x-4 gap-y-3 px-3 pt-3 pb-5 text-sm"
        >
          <div className="w-full">
            <dt className="sr-only">{m.event}</dt>
            <dd className="text-base leading-6 font-bold wrap-anywhere">
              {state.eventName || m.noEventName}
            </dd>
          </div>
          <div className="w-full">
            <dt className="text-xs text-sub/80">{m.total}</dt>
            <dd
              className="text-3xl leading-tight font-extrabold tracking-tight text-accent tabular-nums wrap-anywhere"
              suppressHydrationWarning
            >
              {money(total, currency)}
            </dd>
          </div>
          <div className="flex gap-1.5 text-xs tabular-nums">
            <dt className="text-sub/80">{messages.steps.members}</dt>
            <dd className="font-semibold">
              {t(messages.common.people, { count: state.members.length })}
            </dd>
          </div>
          <div className="flex gap-1.5 text-xs tabular-nums">
            <dt className="text-sub/80">{messages.steps.payments}</dt>
            <dd className="font-semibold">
              {t(messages.common.items, { count: state.payments.length })}
            </dd>
          </div>
        </dl>
        <nav data-ui="navigation" aria-label={messages.steps.label}>
          <ol className="grid gap-1">
            {steps.map((step, index) => {
              const active = path === step.href;
              const content = (
                <>
                  <StepNumber index={index} active={active} />
                  <span>{step.label}</span>
                </>
              );
              const style = cx(
                'flex h-12 w-full items-center gap-3 rounded-control px-3 text-sm font-bold',
                active && 'accent-surface text-main',
              );
              return (
                <li key={step.href}>
                  {step.ready && usable ? (
                    <Link
                      href={href(step.href)}
                      className={cx(
                        style,
                        'focus-visible:outline-accent',
                        !active && 'hover:bg-sub/10',
                      )}
                      aria-current={active ? 'step' : undefined}
                    >
                      {content}
                    </Link>
                  ) : (
                    <span
                      className={cx(style, !active && 'cursor-not-allowed text-sub/70')}
                      aria-disabled="true"
                      title={step.blockedTitle}
                    >
                      {content}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </aside>
  );
}

function StepNumber({ index, active }: { index: number; active: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cx(
        'flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-bold tabular-nums',
        active ? 'bg-main text-sub' : 'border border-current',
      )}
    >
      {index + 1}
    </span>
  );
}
