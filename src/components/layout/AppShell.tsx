'use client';
import Link from 'next/link';
import { toast } from 'sonner';
import { usePathname, useRouter } from 'next/navigation';
import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react';
import {
  ArrowDownToLine,
  ArrowLeft,
  ArrowRight,
  ArrowUpFromLine,
  Check,
  CalendarDays,
  FileWarning,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Split,
  Trash2,
} from 'lucide-react';
import { usePaymentWorkspace } from '@/state/payment-workspace';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import { useConfirmation } from '@/components/layout/ApplicationUI';
import { ActionButton, ActionLink } from '@/components/actions';
import { EmptyState, Notice, cx } from '@/components/ui';
import { SiteFooter } from '@/components/site/SiteFooter';
import { navigation, normalizePath, routes, type Step } from '@/config/navigation';
import { useWarikanStore } from '@/state/warikan-store';
import { MAX_FILE_SIZE, parseState, serializeState } from '@/lib/persistence/storage';
import { exportJsonBackup, initNativePlatform, triggerHaptic } from '@/lib/platform';
import { yen } from '@/lib/domain/calculations';

const container = 'mx-auto w-full max-w-6xl px-4 sm:px-8 lg:px-12';
const headerAction = 'h-11 min-w-11 gap-2 px-3 text-sm hover:bg-main/10 disabled:opacity-40';

export function AppShell({ children }: { children: ReactNode }) {
  const mainRef = useRef<HTMLElement>(null);
  const path = normalizePath(usePathname()),
    router = useRouter();
  const store = useWarikanStore();
  const confirm = useConfirmation();
  const workspace = usePaymentWorkspace();
  const { state, isLoaded, loadBlocked, storageError, storageConflict, notice, total } = store;
  const inputRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState('');
  const steps = navigation(state);
  const current = steps.find((step) => step.href === path);
  const usable = isLoaded && !loadBlocked;
  // 記事・サポート・共有された結果は、この端末の保存データを使わない
  const isDocument = !current && path !== routes.events;
  useEffect(() => {
    void initNativePlatform();
  }, []);
  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0 });
  }, [path, store.eventRevision]);
  useEffect(() => {
    // キーボードが出て画面が縮んだとき、入力中の欄を下の帯より上に出す
    const reveal = () => {
      const field = document.activeElement;
      if (field?.matches('input, textarea, select') && mainRef.current?.contains(field))
        field.scrollIntoView({ block: 'nearest' });
    };
    window.addEventListener('resize', reveal);
    return () => window.removeEventListener('resize', reveal);
  }, []);
  useEffect(() => {
    if (!storageError && !workspace.storageError) return;
    const protect = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', protect);
    return () => window.removeEventListener('beforeunload', protect);
  }, [storageError, workspace.storageError]);

  function retry() {
    store.retryStorage();
    workspace.retryStorage();
  }
  async function loadLatest() {
    if (
      !(await confirm({
        title: '最新の保存データ',
        description:
          'この画面の未保存変更と下書きを破棄して、最新の保存内容を読み込みます。必要なら先にバックアップしてください。',
        action: '最新を読み込む',
        icon: RefreshCw,
      }))
    )
      return;
    const result = store.loadLatest(workspace.discardDrafts);
    setMessage(result.ok ? '' : result.error);
    if (result.ok) router.push(routes.members);
  }
  async function resetPayments() {
    if (storageConflict) {
      await loadLatest();
      return;
    }
    if (
      !(await confirm({
        title: '支払いをリセット',
        description:
          '支払い履歴・精算結果・入力中の下書きを消します。イベント名とメンバーは残ります。',
        action: 'リセットする',
        icon: RotateCcw,
      }))
    )
      return;
    const result = store.resetPayments();
    setMessage(result.ok ? '' : result.error);
    if (!result.ok) return;
    const ready = navigation(store.getCurrentState()).find(
      (step) => step.href === routes.payments,
    )!.ready;
    router.push(ready ? routes.payments : routes.members);
    void triggerHaptic('success');
    toast.success('支払いをリセットしました');
  }
  async function discardBrokenDraft() {
    if (
      !(await confirm({
        title: '下書きを破棄',
        description:
          'このタブに残っている読み込めない下書きを消して、入力を再開します。登録済みの支払いとメンバーは消えません。',
        action: '下書きを破棄する',
        icon: Trash2,
      }))
    )
      return;
    if (workspace.discardDrafts()) setMessage('下書きを破棄しました。入力を再開できます。');
  }
  function download() {
    void exportJsonBackup(
      `warica-${new Date().toISOString().slice(0, 10)}.json`,
      serializeState(state),
    ).then((ok) => {
      setMessage(
        ok
          ? 'バックアップをダウンロードしました。'
          : 'バックアップを書き出せませんでした。もう一度お試しください。',
      );
    });
  }

  async function importFile(file?: File) {
    if (!file) return;
    try {
      if (file.size > MAX_FILE_SIZE) {
        setMessage('ファイルは2MB以内で選択してください。');
        return;
      }
      const raw = await file.text();
      const validated = parseState(raw);
      if (!validated.ok) {
        setMessage(validated.error);
        return;
      }
      if (
        !(await confirm({
          title: 'バックアップを読み込む',
          description: `「${validated.data.eventName || '名称未設定'}」で現在のイベントを置き換えます。必要なデータは先にバックアップしてください。`,
          action: '読み込む',
          icon: ArrowUpFromLine,
        }))
      )
        return;
      const result = store.importBackup(raw);
      setMessage(result.ok ? 'バックアップを読み込みました。' : result.error);
      if (result.ok) router.push(routes.members);
    } catch {
      setMessage('ファイルを読み込めませんでした。もう一度選択してください。');
    } finally {
      if (inputRef.current) inputRef.current.value = '';
    }
  }

  return (
    <div className="min-h-dvh max-lg:flex max-lg:h-dvh max-lg:flex-col" data-testid="app-shell">
      <a
        className="sr-only z-50 rounded-control bg-main p-4 text-sub focus:not-sr-only focus:fixed focus:top-4"
        href="#main"
      >
        本文へ移動
      </a>
      {/* アプリのアイコンと同じミントの帯。いまのイベント・合計・手順を、どの画面でも同じ場所に出す */}
      <header className="z-20 shrink-0 accent-surface pt-[env(safe-area-inset-top)] lg:sticky lg:top-0">
        <div className={container}>
          <div className="flex min-h-13 items-center justify-between gap-3 lg:min-h-16">
            <Link
              href={routes.members}
              className="flex min-h-11 min-w-0 items-center gap-2 rounded-control"
              aria-label="WARICA メンバーの画面へ"
            >
              <Split size={22} strokeWidth={2.6} aria-hidden="true" />
              <span className="text-xl font-bold tracking-tight">warica</span>
            </Link>
            {!isDocument && (
              <div className="-mr-2 flex items-center">
                {path !== routes.events && (
                  <Button asChild variant="ghost" className={headerAction}>
                    <Link href={routes.events} aria-label="イベント一覧" title="イベント一覧">
                      <CalendarDays className="size-[18px]" aria-hidden="true" />
                      <span>イベント</span>
                    </Link>
                  </Button>
                )}
                {current && (
                  <Button
                    variant="ghost"
                    className={headerAction}
                    aria-label="支払いをリセット"
                    title="支払いをリセット"
                    disabled={!usable}
                    onClick={(event) => {
                      event.currentTarget.focus();
                      void resetPayments();
                    }}
                  >
                    <RotateCcw className="size-[18px]" aria-hidden="true" />
                    <span className="hidden sm:inline">支払いをリセット</span>
                  </Button>
                )}
              </div>
            )}
          </div>
          {current && (
            <div className="lg:flex lg:items-end lg:justify-between lg:gap-8">
              <dl
                aria-label="イベントの概要"
                className="flex min-w-0 items-end justify-between gap-4 pb-3 lg:justify-start lg:gap-8"
              >
                <div className="min-w-0">
                  <dt className="sr-only">イベント</dt>
                  <dd className="truncate text-base font-bold lg:text-lg">
                    {state.eventName || '名称未設定'}
                  </dd>
                  <dt className="sr-only">人数と支払いの件数</dt>
                  <dd className="text-xs leading-5 tabular-nums">
                    {state.members.length}人・支払い{state.payments.length}件
                  </dd>
                </div>
                <div className="shrink-0 text-right lg:text-left">
                  <dt className="text-xs leading-4">立て替え合計</dt>
                  <dd className="text-2xl leading-8 font-bold tabular-nums">{yen(total)}</dd>
                </div>
              </dl>
              <nav
                data-ui="navigation"
                aria-label="割り勘の手順"
                className="hidden shrink-0 lg:block"
              >
                <ol className="flex gap-1">
                  {steps.map((step, index) => {
                    const active = path === step.href;
                    const content = (
                      <>
                        <StepNumber index={index} active={active} />
                        <span>{step.label}</span>
                      </>
                    );
                    const style = cx(
                      'flex h-13 items-center gap-2.5 rounded-t-control px-5 text-sm font-semibold',
                      active && 'bg-canvas',
                    );
                    return (
                      <li key={step.href}>
                        {step.ready && usable ? (
                          <Link
                            href={step.href}
                            className={cx(style, !active && 'hover:bg-main/10')}
                            aria-current={active ? 'step' : undefined}
                          >
                            {content}
                          </Link>
                        ) : (
                          <span
                            className={cx(style, 'cursor-not-allowed')}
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
          )}
          {current && <Progress steps={steps} path={path} />}
        </div>
      </header>
      <div
        className={cx(
          container,
          'max-lg:flex max-lg:min-h-0 max-lg:flex-1 max-lg:flex-col',
          !current && 'lg:max-w-3xl',
        )}
      >
        <main
          ref={mainRef}
          id="main"
          tabIndex={-1}
          className="relative min-h-0 min-w-0 space-y-4 scroll-pt-4 scroll-pb-24 pt-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))] outline-none max-lg:-mx-4 max-lg:h-full max-lg:px-4 sm:max-lg:-mx-8 sm:max-lg:px-8 max-lg:overflow-x-hidden max-lg:overflow-y-auto max-lg:overscroll-x-none sm:space-y-5 lg:pt-8 lg:pb-12"
        >
          {(storageError || workspace.storageError) && (
            <Notice alert>
              {storageError && <p>{storageError}</p>}
              {workspace.storageError && <p>{workspace.storageError}</p>}
              <div className="mt-3 ml-auto flex w-fit flex-col items-stretch gap-2 sm:w-auto sm:flex-row sm:flex-wrap sm:justify-end">
                {storageConflict && (
                  <ActionButton
                    icon={RefreshCw}
                    variant="primary"
                    onClick={() => void loadLatest()}
                  >
                    最新の保存データを読み込む
                  </ActionButton>
                )}
                <ActionButton icon={RotateCcw} onClick={retry}>
                  保存を再試行
                </ActionButton>
                <ActionButton icon={ArrowDownToLine} onClick={download} disabled={!usable}>
                  バックアップを書き出す
                </ActionButton>
                <ActionButton
                  icon={ArrowUpFromLine}
                  onClick={() => inputRef.current?.click()}
                  disabled={!isLoaded}
                >
                  バックアップを読み込む
                </ActionButton>
              </div>
            </Notice>
          )}
          {notice && <Notice>{notice}</Notice>}
          {message && <Notice>{message}</Notice>}
          {isDocument ? (
            children
          ) : !isLoaded ? (
            <div className="flex justify-center py-20" role="status">
              <Spinner className="size-6 motion-reduce:animate-none" aria-hidden="true" />
              <span className="sr-only">読み込み中</span>
            </div>
          ) : loadBlocked ? (
            <EmptyState icon={ShieldCheck} title="保存データを確認してください" headingLevel={1}>
              このブラウザに保存されたデータを読み込めませんでした。元のデータは消していません。保存を再試行するか、書き出しておいたバックアップを読み込んでください。
            </EmptyState>
          ) : workspace.readBlocked && path !== routes.result ? (
            <EmptyState
              icon={FileWarning}
              title="下書きを確認してください"
              headingLevel={1}
              action={
                <>
                  {path !== routes.members && (
                    <ActionLink href={routes.members} icon={ArrowLeft}>
                      メンバーに戻る
                    </ActionLink>
                  )}
                  <ActionButton icon={Trash2} onClick={() => void discardBrokenDraft()}>
                    下書きを破棄して再開
                  </ActionButton>
                </>
              }
            >
              このタブの入力途中の下書きを読み込めませんでした。保存を再試行しても戻らないときは、下書きを破棄して入力を再開できます。登録済みの支払いは消えません。
            </EmptyState>
          ) : current && !current.ready && current.blockedTitle ? (
            <EmptyState
              icon={current.icon}
              title={current.blockedTitle}
              headingLevel={1}
              action={
                <ActionLink
                  href={current.recoveryHref!}
                  icon={ArrowRight}
                  trailingIcon
                  variant="primary"
                >
                  {current.recoveryLabel}
                </ActionLink>
              }
            >
              {current.blockedReason}
            </EmptyState>
          ) : (
            <Fragment key={store.eventRevision}>{children}</Fragment>
          )}
          {(isDocument || path === routes.members) && <SiteFooter />}
          <Input
            ref={inputRef}
            type="file"
            accept=".json,application/json"
            aria-label="バックアップファイル"
            className="hidden"
            onChange={(e) => void importFile(e.target.files?.[0])}
          />
        </main>
      </div>
    </div>
  );
}

function StepNumber({ index, active }: { index: number; active: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cx(
        'flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-bold tabular-nums',
        active ? 'bg-main text-sub' : 'border border-main/40',
      )}
    >
      {index + 1}
    </span>
  );
}

/**
 * スマホ用の進み具合。見るためのもので、押す操作は持たない
 * （移動は各画面の右下の「次へ・戻る」に集める。親指の届く範囲に操作をまとめるため）。
 */
function Progress({ steps, path }: { steps: readonly Step[]; path: string }) {
  const currentIndex = steps.findIndex((step) => step.href === path);
  return (
    <ol aria-label="進み具合" className="grid grid-cols-3 gap-1.5 pb-2.5 text-xs lg:hidden">
      {steps.map((step, index) => {
        const active = index === currentIndex;
        // 前の段階でも、次の段階を開ける条件を満たしていなければ完了とは示さない
        const done = currentIndex > index && !!steps[index + 1]?.ready;
        return (
          <li key={step.href} aria-current={active ? 'step' : undefined}>
            <span
              aria-hidden="true"
              className={cx('block h-1 rounded-full', active || done ? 'bg-main' : 'bg-main/20')}
            />
            <span className={cx('mt-1 flex items-center gap-1 leading-4', active && 'font-bold')}>
              {done ? (
                <>
                  <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                  <span className="sr-only">完了：</span>
                </>
              ) : (
                <span aria-hidden="true" className="tabular-nums">
                  {index + 1}
                </span>
              )}
              <span className="truncate">{step.label}</span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}
