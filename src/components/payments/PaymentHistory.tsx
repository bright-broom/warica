'use client';
import { useI18n } from '@/i18n/context';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Pencil,
  ReceiptText,
  Search,
  Trash2,
  TriangleAlert,
  X,
} from 'lucide-react';
import { useWarikanStore } from '@/state/warikan-store';
import { Avatar, Badge, EmptyState, Panel, SectionHeader, TextInput } from '@/components/ui';
import { useConfirmation } from '@/components/layout/ApplicationUI';
import { IconAction } from '@/components/actions';
import type { Payment } from '@/lib/domain/types';
import { calculateShares } from '@/lib/domain/calculations';
import { createPaymentSearchIndex, searchPayments } from '@/lib/domain/payment-history';
import { scrollToContent } from '@/lib/scroll';

const PAGE_SIZE = 20;
/** これより少ないときは見渡せるので、検索の欄を出さない */
const SEARCH_FROM = 6;

export function PaymentHistory({
  onEdit,
  onRemove,
}: {
  onEdit?: (payment: Payment) => void;
  onRemove?: (id: string) => void;
}) {
  const { messages, t, money, list } = useI18n();
  const m = messages.history;
  const titleOf = (payment: Payment) => payment.memo || messages.common.defaultPayment;
  const confirm = useConfirmation();
  const {
    state: { payments, members },
    removePayment,
    currency,
  } = useWarikanStore();
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const names = useMemo(
    () => new Map(members.map((member) => [member.id, member.name])),
    [members],
  );
  const order = useMemo(
    () => new Map(members.map((member, position) => [member.id, position])),
    [members],
  );
  const index = useMemo(() => createPaymentSearchIndex(payments, members), [payments, members]);
  const matching = useMemo(() => searchPayments(index, query), [index, query]);
  const searchable = !!query || payments.length >= SEARCH_FROM;
  const lastPage = Math.max(0, Math.ceil(matching.length / PAGE_SIZE) - 1);
  const currentPage = Math.min(page, lastPage);
  const start = currentPage * PAGE_SIZE;
  const visible = matching.slice(start, start + PAGE_SIZE);
  useEffect(() => {
    setPage((current) => Math.min(current, lastPage));
  }, [lastPage]);
  /** 均等でない支払いは、1人ずつの負担額も書く */
  const participantLabels = (payment: Payment) => {
    const shares = payment.split ? calculateShares(payment) : null;
    return payment.participantIds.map((id, i) =>
      shares ? `${names.get(id)} ${money(shares[i], currency)}` : (names.get(id) ?? ''),
    );
  };
  function changePage(next: number) {
    setPage(next);
    sectionRef.current?.focus({ preventScroll: true });
    scrollToContent(sectionRef.current);
  }
  return (
    <section
      ref={sectionRef}
      aria-label={m.title}
      tabIndex={-1}
      className="scroll-mt-4 outline-none"
    >
      <Panel>
        <SectionHeader title={m.title}>
          <Badge>{t(messages.common.items, { count: payments.length })}</Badge>
        </SectionHeader>
        {searchable && (
          <div className="mb-3 flex items-center gap-2">
            <div className="relative min-w-0 flex-1">
              <TextInput
                ref={searchRef}
                type="search"
                aria-label={m.search}
                placeholder={m.searchPlaceholder}
                className="pe-10 [&::-webkit-search-cancel-button]:appearance-none"
                value={query}
                maxLength={100}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setPage(0);
                }}
              />
              <Search
                size={18}
                aria-hidden="true"
                className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
            </div>
            {query && (
              <IconAction
                label={m.clearSearch}
                icon={X}
                onClick={() => {
                  setQuery('');
                  setPage(0);
                  searchRef.current?.focus();
                }}
              />
            )}
          </div>
        )}
        <p
          role="status"
          aria-atomic="true"
          className={
            query || lastPage > 0
              ? 'mb-2 text-end text-xs text-muted-foreground tabular-nums'
              : 'sr-only'
          }
        >
          <span className="sr-only">{m.showing}</span>
          {matching.length
            ? t(m.range, {
                start: start + 1,
                end: start + visible.length,
                total: matching.length,
              })
            : t(messages.common.items, { count: 0 })}
        </p>
        {visible.length ? (
          <ul data-testid="payment-list" className="divide-y divide-border">
            {visible.map((payment) => {
              const payer = names.get(payment.payerId);
              return (
                <li
                  key={payment.id}
                  className="grid min-w-0 grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-x-3 py-2.5 first:pt-0 last:pb-0"
                >
                  <Avatar name={payer ?? '?'} index={order.get(payment.payerId) ?? 0} />
                  <div className="min-w-0 text-xs leading-5 text-muted-foreground wrap-anywhere">
                    <h3 className="text-base font-bold text-main">{titleOf(payment)}</h3>
                    <p>
                      {m.payer}
                      <span className="font-medium text-main">{payer}</span>
                    </p>
                    <p>
                      {m.participants}
                      {list(participantLabels(payment))}
                      <span className="ms-1 whitespace-nowrap tabular-nums">
                        ({t(messages.common.people, { count: payment.participantIds.length })})
                      </span>
                    </p>
                    {payment.foreign && (
                      <p className="tabular-nums" suppressHydrationWarning>
                        <bdi dir="ltr">
                          {money(payment.foreign.amount, payment.foreign.currency)} ・ 1{' '}
                          {payment.foreign.currency} = {payment.foreign.rate} {currency}
                        </bdi>
                      </p>
                    )}
                    {payment.needsReview && (
                      <p className="inline-flex items-center gap-1.5 font-medium text-main">
                        <TriangleAlert size={14} aria-hidden="true" />
                        {m.needsReview}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-col items-end">
                    <strong className="text-lg leading-6 font-extrabold tracking-tight tabular-nums">
                      {money(payment.amount, currency)}
                    </strong>
                    {onEdit && (
                      <div className="-me-2 flex">
                        <IconAction
                          label={t(m.edit, { name: titleOf(payment) })}
                          icon={Pencil}
                          onClick={() => onEdit(payment)}
                        />
                        <IconAction
                          label={t(m.remove, { name: titleOf(payment) })}
                          icon={Trash2}
                          onClick={async () => {
                            if (
                              await confirm({
                                title: m.removeTitle,
                                description: t(m.removeDescription, {
                                  name: titleOf(payment),
                                  amount: money(payment.amount, currency),
                                }),
                                action: messages.common.delete,
                                icon: Trash2,
                              })
                            ) {
                              const removed = removePayment(payment.id);
                              if (removed.ok) onRemove?.(payment.id);
                            }
                          }}
                        />
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <EmptyState
            icon={query ? Search : ReceiptText}
            title={query ? m.notFound : m.empty}
            headingLevel={3}
          >
            {query && m.notFoundReason}
          </EmptyState>
        )}
        {lastPage > 0 && (
          <nav
            aria-label={m.pages}
            className="mt-5 flex items-center justify-end gap-2 border-t border-border pt-3"
          >
            <span
              className="me-1 text-xs text-muted-foreground tabular-nums"
              aria-label={t(m.page, { total: lastPage + 1, page: currentPage + 1 })}
            >
              {currentPage + 1} / {lastPage + 1}
            </span>
            <IconAction
              label={m.newer}
              className="rtl:-scale-x-100"
              icon={ChevronLeft}
              disabled={currentPage === 0}
              onClick={() => changePage(currentPage - 1)}
            />
            <IconAction
              label={m.older}
              className="rtl:-scale-x-100"
              icon={ChevronRight}
              disabled={currentPage === lastPage}
              onClick={() => changePage(currentPage + 1)}
            />
          </nav>
        )}
      </Panel>
    </section>
  );
}
