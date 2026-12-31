'use client';
import { useI18n } from '@/i18n/context';
import { useEffect, useState } from 'react';
import { ArrowRight, FileWarning } from 'lucide-react';
import { ActionLink } from '@/components/actions';
import { TransferFlow } from '@/components/result/TransferFlow';
import { AppStoreLink } from '@/components/site/AppStoreLink';
import {
  ActionRow,
  EmptyState,
  NextStep,
  PageHeader,
  Panel,
  SectionHeader,
  Stage,
} from '@/components/ui';
import { routes } from '@/config/navigation';
import { decodeSharedResult, type SharedResult } from '@/lib/domain/share-link';
import { isAppleMobileBrowser } from '@/lib/platform';
import type { Result } from '@/lib/domain/types';

/** 共有リンクを受け取った人が見る画面。この端末に保存している割り勘には触れない。 */
export default function SharePage() {
  const { messages, t, money, href, explain } = useI18n();
  const m = messages.share;
  const [result, setResult] = useState<Result<SharedResult> | null>(null);
  const [appFirst, setAppFirst] = useState(false);
  useEffect(() => {
    setAppFirst(isAppleMobileBrowser());
    const read = () => setResult(decodeSharedResult(window.location.hash.slice(1)));
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, []);
  if (!result) return <PageHeader title={messages.result.title} />;
  if (!result.ok)
    return (
      <EmptyState
        icon={FileWarning}
        title={m.unavailable}
        headingLevel={1}
        action={
          <ActionLink href={href(routes.members)} icon={ArrowRight} trailingIcon variant="primary">
            {m.calculate}
          </ActionLink>
        }
      >
        {explain(result.error)}
      </EmptyState>
    );
  const { eventName, currency, total, memberCount, paymentCount, transfers } = result.data;
  const people = [...new Set(transfers.flatMap(({ from, to }) => [from, to]))];
  return (
    <>
      <Stage parts={memberCount} role="group" aria-label={messages.result.summary}>
        <p className="text-xs font-bold">{m.step}</p>
        <h1 className="text-xl font-extrabold tracking-tight wrap-anywhere">
          {eventName || messages.common.defaultEvent}
        </h1>
        <p className="mt-1 text-sm leading-6">{m.lead}</p>
        <p className="mt-3 text-sm font-semibold">{messages.shell.total}</p>
        <p className="text-5xl leading-none font-extrabold tracking-tighter tabular-nums sm:text-7xl">
          {money(total, currency)}
        </p>
        <p className="mt-3 text-sm font-semibold tabular-nums">
          {t(m.summary, {
            members: t(messages.common.people, { count: memberCount }),
            payments: t(messages.common.items, { count: paymentCount }),
          })}
        </p>
      </Stage>
      <Panel>
        <SectionHeader title={t(m.transfers, { count: transfers.length })} />
        {transfers.length ? (
          <ol data-testid="shared-transfers" className="space-y-3">
            {transfers.map(({ from, to, amount }) => (
              <li key={`${from}-${to}`} className="rounded-panel bg-muted px-3 py-5">
                <TransferFlow
                  from={{ name: from, index: people.indexOf(from) }}
                  to={{ name: to, index: people.indexOf(to) }}
                  amount={amount}
                  currency={currency}
                  copyable
                />
              </li>
            ))}
          </ol>
        ) : (
          <p className="text-sm">{m.none}</p>
        )}
      </Panel>
      <Panel>
        <SectionHeader title={m.nextTitle} description={m.nextDescription} />
        <ActionRow>
          {!appFirst && <AppStoreLink place="share" />}
          <ActionLink
            href={href(routes.members)}
            icon={ArrowRight}
            trailingIcon
            variant={appFirst ? 'secondary' : 'primary'}
          >
            {m.tryWeb}
          </ActionLink>
        </ActionRow>
      </Panel>
      {/* iPhone と iPad では、送金の件数が多くても最初の画面からアプリを選べるようにする */}
      {appFirst && (
        <NextStep>
          <AppStoreLink primary place="share" />
        </NextStep>
      )}
    </>
  );
}
