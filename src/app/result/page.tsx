'use client';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowLeft, CalendarPlus, Check, Copy, Link2, Share2 } from 'lucide-react';
import { ActionButton, ActionLink, IconAction } from '@/components/actions';
import {
  ActionRow,
  Avatar,
  Badge,
  EmptyState,
  Field,
  Help,
  Notice,
  PageHeader,
  Panel,
  SectionHeader,
  TextArea,
  cx,
} from '@/components/ui';
import { TransferFlow } from '@/components/TransferFlow';
import { PayPayTransfer } from '@/components/result/PayPayTransfer';
import { PaymentHistory } from '@/components/payments/PaymentHistory';
import { routes } from '@/config/navigation';
import { useWarikanStore } from '@/state/warikan-store';
import { settlementKey } from '@/lib/domain/paypay';
import type { MemberBalance, Settlement } from '@/lib/domain/types';
import { settlementText, yen } from '@/lib/domain/calculations';
import { site, withCredit } from '@/config/site';
import { encodeSharedResult, toSharedResult } from '@/lib/domain/share-link';
import { isNativeApp, requestReviewOnce, shareNativeText, triggerHaptic } from '@/lib/platform';
import { scrollToContent } from '@/lib/scroll';

export default function ResultPage() {
  const { state, balances, settlements } = useWarikanStore();
  const order = new Map(state.members.map((member, index) => [member.id, index]));
  const [message, setMessage] = useState('');
  const [showText, setShowText] = useState(false);
  const [shareText, setShareText] = useState('');
  const [copiedText, setCopiedText] = useState('');
  const largest = Math.max(1, ...balances.map((balance) => Math.abs(balance.balance)));
  const text = withCredit(settlementText(state));
  const shareHash = encodeSharedResult(toSharedResult(state));
  const shareUrl = shareHash && `${site.origin}/share#${shareHash}`;
  const native = isNativeApp();
  function transferText(settlement: Settlement) {
    const link = state.paypayLinks?.find(
      (item) => settlementKey(item) === settlementKey(settlement),
    );
    return `${state.eventName}\n${settlement.from} → ${settlement.to}：${yen(settlement.amount)}${link ? `\n${link.url}` : ''}`;
  }
  async function copy(value = text) {
    if (await shareNativeText({ title: `${state.eventName || '割り勘'}｜精算結果`, text: value })) {
      void triggerHaptic('light');
      setShowText(false);
      setMessage('共有しました。');
      void requestReviewOnce();
      return;
    }
    try {
      await navigator.clipboard.writeText(value);
      void triggerHaptic('light');
      setCopiedText(value);
      setShowText(false);
      setMessage('コピーしました。LINEなどに貼り付けて送れます。');
    } catch {
      setShareText(value);
      setShowText(true);
      setMessage('コピーできませんでした。下のテキストを選択してコピーしてください。');
      // 行ごとのコピーから出したときも、代わりの文章が見える位置まで動かす
      requestAnimationFrame(() => scrollToContent(document.getElementById('share-text'), 'smooth'));
    }
  }
  return (
    <>
      <PageHeader title="精算結果">
        {settlements.length
          ? `この${settlements.length}件を送ると、全員の負担がそろいます。`
          : '全員の負担がそろっています。'}
      </PageHeader>
      {state.payments.some((p) => p.needsReview) && (
        <Notice>
          以前のバージョンの記録は、対象者を全員として仮に計算しています。
          <Link className="underline underline-offset-4" href={routes.payments}>
            支払いの画面で対象者を確認
          </Link>
          してください。
        </Notice>
      )}
      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-5">
        <Panel>
          <SectionHeader title="送金">
            <Badge>{settlements.length}件</Badge>
          </SectionHeader>
          {settlements.length ? (
            <ol data-testid="transfer-list" className="divide-y divide-border">
              {settlements.map((settlement) => (
                <li
                  key={`${state.eventName}-${settlementKey(settlement)}`}
                  className="grid min-w-0 gap-1 pt-4 pb-1 first:pt-0"
                >
                  <TransferFlow
                    from={{ name: settlement.from, index: order.get(settlement.fromId) ?? 0 }}
                    to={{ name: settlement.to, index: order.get(settlement.toId) ?? 0 }}
                    amount={settlement.amount}
                  />
                  <PayPayTransfer settlement={settlement}>
                    <IconAction
                      label={`${settlement.from}から${settlement.to}への送金をコピー`}
                      icon={copiedText === transferText(settlement) ? Check : Copy}
                      onClick={() => void copy(transferText(settlement))}
                    />
                  </PayPayTransfer>
                </li>
              ))}
            </ol>
          ) : (
            <EmptyState icon={Check} title="精算不要" headingLevel={3}>
              全員の支払った額と負担額が一致しています。送金はいりません。
            </EmptyState>
          )}
          <div className="mt-2 flex flex-col-reverse items-stretch gap-2 border-t border-border pt-4 sm:flex-row sm:justify-end">
            {shareUrl && !state.payments.some((p) => p.needsReview) && (
              <ActionButton
                icon={copiedText === shareUrl ? Check : Link2}
                onClick={() => void copy(shareUrl)}
              >
                共有リンク
              </ActionButton>
            )}
            <ActionButton
              icon={copiedText === text ? Check : native ? Share2 : Copy}
              variant="primary"
              aria-label={native ? '精算結果を共有' : '送金一覧を一括コピー'}
              onClick={() => void copy()}
            >
              {native ? '結果を共有' : '一括コピー'}
            </ActionButton>
          </div>
          {/* コピーの結果と、コピーできなかったときの文章は、押したボタンのすぐ下に出す */}
          <p className={message ? 'mt-3 text-sm leading-6' : 'sr-only'} role="status">
            {message}
          </p>
          {showText && (
            <div className="mt-3">
              <Field id="share-text" label="共有用テキスト">
                <TextArea
                  id="share-text"
                  value={shareText}
                  readOnly
                  onFocus={(e) => e.target.select()}
                />
              </Field>
            </div>
          )}
        </Panel>
        <Panel>
          <SectionHeader title="一人ずつの内訳" />
          <div className="divide-y divide-border">
            {balances.map((balance) => (
              <BalanceRow
                largest={largest}
                key={balance.memberId}
                balance={balance}
                index={order.get(balance.memberId) ?? 0}
              />
            ))}
          </div>
          <Help label="精算について">
            各支払いを対象者だけで均等に分け、割り切れない1円は対象者の登録順に配分します。受け取る額・送る額の大きい人から順に相殺するため、送金は最大で人数−1件です。
          </Help>
        </Panel>
      </div>
      <PaymentHistory />
      <ActionRow>
        <ActionLink href={routes.payments} icon={ArrowLeft}>
          支払いを追加・編集する
        </ActionLink>
        <ActionLink href={routes.events} icon={CalendarPlus}>
          次のイベントを始める
        </ActionLink>
      </ActionRow>
    </>
  );
}

/**
 * 1人分の内訳。帯は中央を0として、受け取る人は右、送る人は左に伸びる。
 * 長さは全員の中でいちばん大きい差を基準にするため、人どうしで見比べられる。
 */
function BalanceRow({
  balance,
  index,
  largest,
}: {
  balance: MemberBalance;
  index: number;
  largest: number;
}) {
  const status = balance.balance > 0 ? '受け取る' : balance.balance < 0 ? '送る' : '精算不要';
  return (
    <div data-testid="balance-row" className="space-y-2 py-3 first:pt-0">
      <div className="flex min-w-0 items-center gap-3">
        <Avatar name={balance.memberName} index={index} />
        <div className="min-w-0 flex-1">
          <p className="font-semibold wrap-anywhere">{balance.memberName}</p>
          <dl className="flex flex-wrap gap-x-3 text-xs leading-5 text-muted-foreground tabular-nums">
            <div className="flex gap-1">
              <dt>支払い</dt>
              <dd>{yen(balance.paid)}</dd>
            </div>
            <div className="flex gap-1">
              <dt>負担</dt>
              <dd>{yen(balance.share)}</dd>
            </div>
          </dl>
        </div>
        <dl className="shrink-0 text-right">
          <dt className="text-xs leading-5 text-muted-foreground">{status}</dt>
          <dd className="text-xl leading-7 font-bold tabular-nums">
            {balance.balance === 0 ? '—' : yen(Math.abs(balance.balance))}
          </dd>
        </dl>
      </div>
      <div
        aria-hidden="true"
        className="relative ml-12 h-1.5 overflow-hidden rounded-full bg-border"
      >
        <span
          className={cx(
            'absolute inset-y-0',
            balance.balance > 0 ? 'left-1/2 accent-surface' : 'right-1/2 bg-main',
          )}
          style={{ width: `${(Math.abs(balance.balance) / largest) * 50}%` }}
        />
        <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-paper" />
      </div>
    </div>
  );
}
