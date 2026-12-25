'use client';
import { useEffect, useState } from 'react';
import { ArrowRight, FileWarning } from 'lucide-react';
import { ActionLink } from '@/components/actions';
import { TransferFlow } from '@/components/result/TransferFlow';
import { AppStoreLink } from '@/components/site/AppStoreLink';
import { ActionRow, EmptyState, PageHeader, Panel, SectionHeader } from '@/components/ui';
import { routes } from '@/config/navigation';
import { yen } from '@/lib/domain/calculations';
import { decodeSharedResult, type SharedResult } from '@/lib/domain/share-link';
import type { Result } from '@/lib/domain/types';

/** 共有リンクを受け取った人が見る画面。この端末に保存している割り勘には触れない。 */
export default function SharePage() {
  const [result, setResult] = useState<Result<SharedResult> | null>(null);
  useEffect(() => {
    const read = () => setResult(decodeSharedResult(window.location.hash.slice(1)));
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, []);
  if (!result) return <PageHeader title="精算結果" />;
  if (!result.ok)
    return (
      <EmptyState
        icon={FileWarning}
        title="精算結果を表示できません"
        headingLevel={1}
        action={
          <ActionLink href={routes.members} icon={ArrowRight} trailingIcon variant="primary">
            割り勘を計算する
          </ActionLink>
        }
      >
        {result.error}
      </EmptyState>
    );
  const { eventName, total, memberCount, paymentCount, transfers } = result.data;
  const people = [...new Set(transfers.flatMap(({ from, to }) => [from, to]))];
  return (
    <>
      <PageHeader step="共有された精算結果" title={eventName || '割り勘'}>
        送った人が WARICA で計算した結果です。送金は PayPay や振込などで各自が行います。
      </PageHeader>
      <Panel tone="accent" aria-label="精算の概要">
        <p className="text-sm font-semibold">立て替え合計</p>
        <p className="text-[2.75rem] leading-none font-extrabold tracking-tight tabular-nums sm:text-6xl">
          {yen(total)}
        </p>
        <p className="mt-3 text-sm font-semibold tabular-nums">
          {memberCount}人・支払い{paymentCount}件
        </p>
      </Panel>
      <Panel>
        <SectionHeader title={`送金は${transfers.length}件`} />
        {transfers.length ? (
          <ol data-testid="shared-transfers" className="divide-y divide-border">
            {transfers.map(({ from, to, amount }) => (
              <li key={`${from}-${to}`} className="py-5 first:pt-1 last:pb-0">
                <TransferFlow
                  from={{ name: from, index: people.indexOf(from) }}
                  to={{ name: to, index: people.indexOf(to) }}
                  amount={amount}
                />
              </li>
            ))}
          </ol>
        ) : (
          <p className="text-sm">全員の負担がそろっています。送金はいりません。</p>
        )}
      </Panel>
      <Panel>
        <SectionHeader
          title="次の割り勘は WARICA で"
          description="立て替えを記録するだけで、誰が誰にいくら送るかを計算します。無料で、ログインも広告もありません。"
        />
        <ActionRow>
          <AppStoreLink />
          <ActionLink href={routes.members} icon={ArrowRight} trailingIcon variant="primary">
            ブラウザで使ってみる
          </ActionLink>
        </ActionRow>
      </Panel>
    </>
  );
}
