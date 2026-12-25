'use client';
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
import { yen } from '@/lib/domain/calculations';
import { createPaymentSearchIndex, searchPayments } from '@/lib/domain/payment-history';
import { scrollToContent } from '@/lib/scroll';

const PAGE_SIZE = 20;
/** これより多いときだけ、検索と件数の範囲を出す */
const SEARCH_FROM = 6;

export function PaymentHistory({
  onEdit,
  onRemove,
}: {
  onEdit?: (payment: Payment) => void;
  onRemove?: (id: string) => void;
}) {
  const confirm = useConfirmation();
  const {
    state: { payments, members },
    removePayment,
  } = useWarikanStore();
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const names = useMemo(
    () => new Map(members.map((member, index) => [member.id, { name: member.name, index }])),
    [members],
  );
  const index = useMemo(() => createPaymentSearchIndex(payments, members), [payments, members]);
  const matching = useMemo(() => searchPayments(index, query), [index, query]);
  const lastPage = Math.max(0, Math.ceil(matching.length / PAGE_SIZE) - 1);
  const currentPage = Math.min(page, lastPage);
  const start = currentPage * PAGE_SIZE;
  const visible = matching.slice(start, start + PAGE_SIZE);
  useEffect(() => {
    setPage((current) => Math.min(current, lastPage));
  }, [lastPage]);
  function changePage(next: number) {
    setPage(next);
    sectionRef.current?.focus({ preventScroll: true });
    scrollToContent(sectionRef.current);
  }
  return (
    <section
      ref={sectionRef}
      aria-label="支払いの記録"
      tabIndex={-1}
      className="scroll-mt-4 outline-none"
    >
      <Panel>
        <SectionHeader title="支払いの記録">
          <Badge>{payments.length}件</Badge>
        </SectionHeader>
        {(payments.length >= SEARCH_FROM || query) && (
          <>
            <div className="mb-3 flex items-center gap-2">
              <div className="relative min-w-0 flex-1">
                <TextInput
                  ref={searchRef}
                  type="search"
                  aria-label="支払いの履歴を内容・名前で検索"
                  placeholder="内容・名前で検索"
                  className="pr-10 [&::-webkit-search-cancel-button]:appearance-none"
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
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                />
              </div>
              {query && (
                <IconAction
                  label="履歴の検索をクリア"
                  icon={X}
                  onClick={() => {
                    setQuery('');
                    setPage(0);
                    searchRef.current?.focus();
                  }}
                />
              )}
            </div>
            <p
              role="status"
              aria-atomic="true"
              className="mb-4 text-right text-xs text-muted-foreground tabular-nums"
            >
              <span className="sr-only">表示中：</span>
              {matching.length
                ? `${start + 1}–${start + visible.length} / ${matching.length}件`
                : '0件'}
            </p>
          </>
        )}
        {visible.length ? (
          <ul data-testid="payment-list" className="divide-y divide-border">
            {visible.map((payment) => {
              const payer = names.get(payment.payerId);
              const everyone = payment.participantIds.length === members.length;
              return (
                <li
                  key={payment.id}
                  className="grid min-w-0 grid-cols-[2.25rem_minmax(0,1fr)_auto] items-center gap-x-3 py-3 first:pt-0 last:pb-0"
                >
                  <Avatar name={payer?.name ?? '?'} index={payer?.index ?? 0} />
                  <div className="min-w-0 space-y-0.5 text-xs leading-5 text-muted-foreground wrap-anywhere">
                    <h3 className="text-[0.9375rem] leading-6 font-semibold text-main">
                      {payment.memo || '立て替え'}
                    </h3>
                    <p>
                      {payer?.name}が支払い
                      <br />
                      {everyone
                        ? `全員（${payment.participantIds.length}人）で割り勘`
                        : `${payment.participantIds.map((id) => names.get(id)?.name).join('・')}で割り勘`}
                    </p>
                    {payment.needsReview && (
                      <p className="inline-flex items-center gap-1.5 font-medium text-main">
                        <TriangleAlert size={14} aria-hidden="true" />
                        旧データ・対象者を要確認
                      </p>
                    )}
                  </div>
                  <div className="flex flex-col items-end">
                    <strong className="text-xl font-bold tabular-nums">
                      {yen(payment.amount)}
                    </strong>
                    {onEdit && (
                      <div className="-mr-3 flex">
                        <IconAction
                          label={`${payment.memo || '立て替え'}を編集`}
                          icon={Pencil}
                          onClick={() => onEdit(payment)}
                        />
                        <IconAction
                          label={`${payment.memo || '立て替え'}を削除`}
                          icon={Trash2}
                          onClick={async () => {
                            if (
                              await confirm({
                                title: '支払いを削除',
                                description: `「${payment.memo || '立て替え'}」${yen(payment.amount)}を削除しますか？`,
                                action: '削除する',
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
            title={query ? '見つかりませんでした' : '支払いはありません'}
            headingLevel={3}
          >
            {query && '別の言葉で検索するか、検索をクリアしてください。'}
          </EmptyState>
        )}
        {lastPage > 0 && (
          <nav
            aria-label="支払い履歴のページ"
            className="mt-5 flex items-center justify-end gap-2 border-t border-border pt-3"
          >
            <span
              className="mr-1 text-xs text-muted-foreground tabular-nums"
              aria-label={`${lastPage + 1}ページ中${currentPage + 1}ページ`}
            >
              {currentPage + 1} / {lastPage + 1}
            </span>
            <IconAction
              label="新しい支払いのページ"
              icon={ChevronLeft}
              disabled={currentPage === 0}
              onClick={() => changePage(currentPage - 1)}
            />
            <IconAction
              label="古い支払いのページ"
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
