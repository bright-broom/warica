'use client';
import { useI18n } from '@/i18n/context';
import type { Notice as Problem } from '@/i18n/error';
import Link from 'next/link';
import { useState } from 'react';
import {
  ArrowLeft,
  CalendarPlus,
  Check,
  Copy,
  Link2,
  PartyPopper,
  Share2,
  Undo2,
} from 'lucide-react';
import { ActionButton, ActionLink, IconAction } from '@/components/actions';
import {
  ActionRow,
  Avatar,
  AvatarStack,
  Badge,
  EmptyState,
  Field,
  Help,
  NextStep,
  Notice,
  PageHeader,
  Panel,
  SectionHeader,
  TextArea,
  cx,
} from '@/components/ui';
import { AppOffer } from '@/components/site/AppOffer';
import { TransferFlow } from '@/components/result/TransferFlow';
import { PayPayTransfer } from '@/components/result/PayPayTransfer';
import { paypayAvailable, payPayUrlFor, settlementKey } from '@/lib/domain/paypay';
import { PaymentHistory } from '@/components/payments/PaymentHistory';
import { routes } from '@/config/navigation';
import { useWarikanStore } from '@/state/warikan-store';
import type { MemberBalance, Settlement } from '@/lib/domain/types';
import { site } from '@/config/site';
import { settlementText } from '@/lib/share-text';
import { encodeSharedResult, toSharedResult } from '@/lib/domain/share-link';
import { isNativeApp, requestReview, shareNativeText, triggerHaptic } from '@/lib/platform';
import { scrollToContent } from '@/lib/scroll';

export default function ResultPage() {
  const i18n = useI18n();
  const { messages, t, money, href, explain } = i18n;
  const m = messages.result;
  const { state, balances, settlements, paid, total, currency, markPaid, undoPaid } =
    useWarikanStore();
  const [error, setError] = useState<Problem | null>(null);
  const [message, setMessage] = useState('');
  const [showText, setShowText] = useState(false);
  const [shareText, setShareText] = useState('');
  const [copiedText, setCopiedText] = useState('');
  const text = settlementText(state, i18n);
  const shareHash = encodeSharedResult(toSharedResult(state));
  const shareUrl = shareHash && `${site.origin}${href('/share')}#${shareHash}`;
  const native = isNativeApp();
  const order = (id: string) => state.members.findIndex((member) => member.id === id);
  const largest = Math.max(1, ...balances.map((balance) => Math.abs(balance.balance)));
  function transferText(settlement: Settlement) {
    const url = payPayUrlFor(state, settlement);
    return `${state.eventName}\n${t(messages.text.transfer, { from: settlement.from, to: settlement.to, amount: money(settlement.amount, currency) })}${url ? `\n${url}` : ''}`;
  }
  async function copy(value = text) {
    const outcome = await shareNativeText({
      title: t(messages.text.heading, { event: state.eventName || messages.common.defaultEvent }),
      text: value,
    });
    if (outcome === 'dismissed') return;
    if (outcome === 'shared') {
      void triggerHaptic('light');
      setShowText(false);
      setMessage(m.shared);
      void requestReview();
      return;
    }
    try {
      await navigator.clipboard.writeText(value);
      void triggerHaptic('light');
      setCopiedText(value);
      setShowText(false);
      setMessage(m.copied);
    } catch {
      setShareText(value);
      setShowText(true);
      setMessage(m.copyFailed);
      // 行ごとのコピーから出したときも、代わりの文章が見える位置まで動かす
      requestAnimationFrame(() => scrollToContent(document.getElementById('share-text'), 'smooth'));
    }
  }
  return (
    <>
      <PageHeader title={m.title} />
      {error && <Notice alert>{explain(error)}</Notice>}
      {state.payments.some((p) => p.needsReview) && (
        <Notice>
          {m.legacyNotice}{' '}
          <Link className="underline underline-offset-4" href={href(routes.payments)}>
            {m.legacyAction}
          </Link>
        </Notice>
      )}
      <Panel tone="accent" aria-label={m.summary}>
        <div className="flex items-start justify-between gap-4">
          <p className="min-w-0 font-bold wrap-anywhere">{state.eventName}</p>
          <AvatarStack names={state.members.map((member) => member.name)} />
        </div>
        <dl className="mt-1 flex flex-wrap items-end gap-x-6 gap-y-2">
          <div className="me-auto">
            <dt className="text-sm font-semibold">{messages.shell.total}</dt>
            <dd className="text-4xl leading-none font-extrabold tracking-tight tabular-nums sm:text-6xl">
              {money(total, currency)}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold">{m.members}</dt>
            <dd className="text-lg font-bold tabular-nums">
              {t(messages.common.people, { count: state.members.length })}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold">{m.payments}</dt>
            <dd className="text-lg font-bold tabular-nums">
              {t(messages.common.items, { count: state.payments.length })}
            </dd>
          </div>
        </dl>
      </Panel>
      <div className="split-columns space-y-3 sm:space-y-5">
        <Panel>
          <SectionHeader title={m.transfers}>
            <Badge>{t(messages.common.items, { count: settlements.length })}</Badge>
          </SectionHeader>
          <div className="mb-3 flex flex-wrap items-center justify-end gap-x-4 gap-y-2">
            <p className="min-w-28 flex-1 text-xs leading-5 text-muted-foreground">{m.shareHint}</p>
            <div className="flex shrink-0 flex-col-reverse items-stretch gap-2 sm:flex-row">
              {shareUrl && !state.payments.some((p) => p.needsReview) && (
                <ActionButton
                  icon={copiedText === shareUrl ? Check : Link2}
                  onClick={() => void copy(shareUrl)}
                >
                  {m.shareLink}
                </ActionButton>
              )}
              <ActionButton
                icon={copiedText === text ? Check : native ? Share2 : Copy}
                variant="primary"
                aria-label={native ? m.shareLabel : m.copyAllLabel}
                onClick={() => void copy()}
              >
                {native ? m.share : m.copyAll}
              </ActionButton>
            </div>
          </div>
          {/* コピーの結果と、コピーできなかったときの文章は、押したボタンのすぐ下に出す */}
          <p className={message ? '-mt-2 mb-4 text-sm leading-6' : 'sr-only'} role="status">
            {message}
          </p>
          {showText && (
            <div className="mb-5">
              <Field id="share-text" label={m.shareText}>
                <TextArea
                  id="share-text"
                  value={shareText}
                  readOnly
                  onFocus={(e) => e.target.select()}
                />
              </Field>
            </div>
          )}
          {settlements.length ? (
            <ol data-testid="transfer-list" className="divide-y divide-border">
              {settlements.map((settlement) => (
                <li
                  key={`${state.eventName}-${settlementKey(settlement)}`}
                  className="space-y-1 py-3 first:pt-1 last:pb-0"
                >
                  <TransferFlow
                    from={{ name: settlement.from, index: order(settlement.fromId) }}
                    to={{ name: settlement.to, index: order(settlement.toId) }}
                    amount={settlement.amount}
                    currency={currency}
                    copyable
                  />
                  <TransferActions settlement={settlement}>
                    <IconAction
                      label={t(m.copyTransfer, { from: settlement.from, to: settlement.to })}
                      icon={copiedText === transferText(settlement) ? Check : Copy}
                      onClick={() => void copy(transferText(settlement))}
                    />
                    <ActionButton
                      icon={Check}
                      className="h-11 px-3 text-sm"
                      disabled={state.payments.some((p) => p.needsReview)}
                      aria-label={t(m.markPaid, { from: settlement.from, to: settlement.to })}
                      onClick={() => {
                        const result = markPaid(settlement);
                        setError(result.ok ? null : result.error);
                        if (!result.ok) return;
                        void triggerHaptic('success');
                        // 精算が終わったところで、評価をお願いする
                        if (result.data.finished) void requestReview();
                      }}
                    >
                      {m.markPaidShort}
                    </ActionButton>
                  </TransferActions>
                </li>
              ))}
            </ol>
          ) : (
            <EmptyState
              icon={paid.length ? PartyPopper : Check}
              title={paid.length ? m.allPaid : m.nothing}
              headingLevel={3}
            >
              {paid.length ? m.allPaidReason : m.nothingReason}
            </EmptyState>
          )}
          {!!paid.length && (
            <section aria-label={m.paidTitle} className="mt-5 border-t border-border pt-4">
              <h3 className="mb-1 text-sm font-semibold">{m.paidTitle}</h3>
              <ul data-testid="paid-list" className="divide-y divide-border">
                {paid.map((item, index) => (
                  <li key={index} className="flex items-center gap-2 py-1">
                    <Check className="size-4 shrink-0" aria-hidden="true" />
                    <span className="min-w-0 flex-1 text-sm wrap-anywhere text-muted-foreground tabular-nums">
                      {t(messages.text.transfer, {
                        from: item.from,
                        to: item.to,
                        amount: money(item.amount, currency),
                      })}
                    </span>
                    <IconAction
                      label={t(m.undoPaid, { from: item.from, to: item.to })}
                      icon={Undo2}
                      onClick={() => undoPaid(index)}
                    />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </Panel>
        <div className="min-w-0 space-y-3 sm:space-y-5">
          <AppOffer />
          <Panel>
            <SectionHeader title={m.breakdown} />
            <div className="divide-y divide-border">
              {balances.map((balance) => (
                <BalanceRow
                  key={balance.memberId}
                  balance={balance}
                  index={order(balance.memberId)}
                  largest={largest}
                />
              ))}
            </div>
            <Help label={m.about}>
              {m.lead} {m.breakdownDescription} {m.aboutBody}
            </Help>
          </Panel>
          <PaymentHistory />
        </div>
      </div>
      <NextStep>
        <ActionLink href={href(routes.payments)} icon={ArrowLeft}>
          {m.editPayments}
        </ActionLink>
      </NextStep>
      <ActionRow>
        <ActionLink href={href(routes.events)} icon={CalendarPlus}>
          {m.nextEvent}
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
  const { messages, money } = useI18n();
  const { currency } = useWarikanStore();
  const m = messages.result;
  const status = balance.balance > 0 ? m.receives : balance.balance < 0 ? m.sends : m.even;
  const width = `${(Math.abs(balance.balance) / largest) * 50}%`;
  return (
    <div
      data-testid="balance-row"
      className="grid min-w-0 grid-cols-[2.5rem_minmax(0,1fr)] gap-x-3 py-2.5 first:pt-0"
    >
      <Avatar name={balance.memberName} index={index} />
      <div className="min-w-0">
        <dl className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-3 tabular-nums">
          <dt className="min-w-0 font-bold wrap-anywhere">
            {balance.memberName}
            <span className="ms-2 text-xs font-normal whitespace-nowrap text-muted-foreground">
              {status}
            </span>
          </dt>
          <dd className="text-lg font-extrabold tracking-tight">
            {balance.balance === 0 ? '—' : money(Math.abs(balance.balance), currency)}
          </dd>
        </dl>
        <div
          aria-hidden="true"
          className="relative my-1 h-2 overflow-hidden rounded-full bg-border"
        >
          <span
            className={cx(
              'absolute inset-y-0',
              balance.balance > 0 ? 'start-1/2 accent-surface' : 'end-1/2 bg-main',
            )}
            style={{ width }}
          />
          <span className="absolute inset-y-0 start-1/2 -ms-px w-0.5 bg-paper" />
        </div>
        <dl className="flex flex-wrap gap-x-4 text-xs leading-5 text-muted-foreground tabular-nums">
          <div className="flex gap-1.5">
            <dt>{m.paid}</dt>
            <dd>{money(balance.paid, currency)}</dd>
          </div>
          <div className="flex gap-1.5">
            <dt>{m.owed}</dt>
            <dd>{money(balance.share, currency)}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

/** 1件の送金への操作。PayPay の請求リンクは、円のイベントだけに出す */
function TransferActions({
  settlement,
  children,
}: {
  settlement: Settlement;
  children: React.ReactNode;
}) {
  const { state } = useWarikanStore();
  return paypayAvailable(state) ? (
    <PayPayTransfer settlement={settlement}>{children}</PayPayTransfer>
  ) : (
    <div className="flex flex-wrap items-center justify-end gap-1">{children}</div>
  );
}
