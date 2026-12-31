'use client';
import { useI18n } from '@/i18n/context';
import { locales, splitLocale } from '@/i18n/locales';
import { openInLanguage } from '@/i18n/preference';
import Link from 'next/link';
import { toast } from 'sonner';
import { usePathname, useRouter } from 'next/navigation';
import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react';
import {
  ArrowDownToLine,
  ArrowLeft,
  ArrowRight,
  ArrowUpFromLine,
  CalendarDays,
  FileWarning,
  Languages,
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
import { StepNav } from '@/components/layout/StepNav';
import { useLeaveWarning, useStartup, useVisibleField } from '@/components/layout/shell-effects';
import { StepProgress } from '@/components/layout/StepProgress';
import { useBackup } from '@/components/layout/use-backup';
import { ActionButton, ActionLink } from '@/components/actions';
import { EmptyState, Notice, Stage } from '@/components/ui';
import { SiteFooter } from '@/components/site/SiteFooter';
import { canOpen, navigation, normalizePath, routes } from '@/config/navigation';
import { useWarikanStore } from '@/state/warikan-store';
import { triggerHaptic } from '@/lib/platform';

export function AppShell({ children }: { children: ReactNode }) {
  const mainRef = useRef<HTMLElement>(null);
  const { messages, href, explain, locale } = useI18n();
  const m = messages.shell;
  const pathname = normalizePath(usePathname());
  const { path } = splitLocale(pathname);
  const router = useRouter();
  const store = useWarikanStore();
  const confirm = useConfirmation();
  const workspace = usePaymentWorkspace();
  const { state, isLoaded, loadBlocked, storageError, storageConflict, notice } = store;
  const inputRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState('');
  const steps = navigation(state, messages.steps);
  const current = steps.find((step) => step.href === path);
  const usable = isLoaded && !loadBlocked;
  // 記事・サポート・共有された結果は、この端末の保存データを使わない
  const isDocument = !current && path !== routes.events;
  const suggested = useStartup(locale, pathname);
  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0 });
  }, [path, store.eventRevision]);
  useVisibleField(mainRef);
  useLeaveWarning(!!storageError || !!workspace.storageError);

  function retry() {
    store.retryStorage();
    workspace.retryStorage();
  }
  async function loadLatest() {
    if (
      !(await confirm({
        title: m.latestTitle,
        description: m.latestDescription,
        action: m.latestAction,
        icon: RefreshCw,
      }))
    )
      return;
    const result = store.loadLatest(workspace.discardDrafts);
    setMessage(result.ok ? '' : explain(result.error));
    if (result.ok) router.push(href(routes.members));
  }
  // 最初の画面ではメンバーも消し、ほかの画面では支払いだけを消す
  const resetsMembers = path === routes.members;
  const resetLabel = resetsMembers ? m.resetAll : m.resetPayments;
  async function reset() {
    if (storageConflict) {
      await loadLatest();
      return;
    }
    if (
      !(await confirm({
        title: resetLabel,
        description: [
          resetsMembers ? m.resetAllDescription : m.resetDescription,
          ...(state.room ? [messages.together.resetShared] : []),
        ].join(' '),
        action: m.resetAction,
        icon: RotateCcw,
      }))
    )
      return;
    const result = store.resetEvent(resetsMembers);
    setMessage(result.ok ? '' : explain(result.error));
    if (!result.ok) return;
    const ready = canOpen(store.getCurrentState(), routes.payments);
    router.push(href(ready ? routes.payments : routes.members));
    void triggerHaptic('success');
    toast.success(resetsMembers ? m.resetAllDone : m.resetDone);
    // 確認の画面が閉じたら、続けて名前を入力できるようにする
    if (resetsMembers) setTimeout(() => document.getElementById('member-name')?.focus(), 50);
  }
  async function discardBrokenDraft() {
    if (
      !(await confirm({
        title: m.discardDraft,
        description: m.discardDraftDescription,
        action: m.discardDraftAction,
        icon: Trash2,
      }))
    )
      return;
    if (workspace.discardDrafts()) setMessage(m.draftDiscarded);
  }
  const { exportBackup, importBackup } = useBackup(setMessage);

  return (
    <div
      className="@container min-h-dvh max-lg:flex max-lg:h-dvh max-lg:flex-col"
      data-testid="app-shell"
    >
      <a
        className="sr-only z-50 rounded-control bg-main p-4 text-sub focus:not-sr-only focus:fixed focus:top-4"
        href="#main"
      >
        {messages.common.skipToContent}
      </a>
      <header className="z-20 shrink-0 accent-surface lg:sticky lg:top-0 px-(--gutter) pt-[env(safe-area-inset-top)]">
        <div className="flex min-h-16 items-center justify-between gap-3 max-[22rem]:gap-1 lg:min-h-20">
          <Link
            href={href(routes.members)}
            className="flex min-w-0 items-center gap-2.5 rounded-control max-[22rem]:gap-1.5"
            aria-label={m.home}
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-control bg-main text-accent">
              <Split size={20} strokeWidth={2.4} aria-hidden="true" />
            </span>
            <span className="text-2xl font-extrabold tracking-tight max-[22rem]:text-xl">
              warica
            </span>
            <span className="hidden truncate text-sm leading-8 sm:inline lg:hidden xl:inline">
              {m.tagline}
            </span>
          </Link>
          {current && <StepNav steps={steps} path={path} usable={usable} />}
          {!isDocument && (
            <div className="flex items-center gap-1 max-[22rem]:gap-0">
              {path !== routes.events && (
                <Button
                  asChild
                  variant="ghost"
                  className="h-control min-w-control gap-2 px-3 text-sm max-[22rem]:gap-1 max-[22rem]:px-1.5 hover:bg-main/10"
                >
                  <Link href={href(routes.events)} aria-label={m.eventList} title={m.eventList}>
                    <CalendarDays className="size-[18px] max-[22rem]:hidden" aria-hidden="true" />
                    <span>{m.events}</span>
                  </Link>
                </Button>
              )}
              {current && (
                <Button
                  variant="ghost"
                  className="h-control min-w-control gap-2 px-3 text-sm hover:bg-main/10 disabled:opacity-40"
                  aria-label={resetLabel}
                  title={resetLabel}
                  disabled={!usable}
                  onClick={(event) => {
                    event.currentTarget.focus();
                    void reset();
                  }}
                >
                  <RotateCcw className="size-[18px]" aria-hidden="true" />
                  <span className="hidden sm:inline lg:hidden xl:inline">{resetLabel}</span>
                </Button>
              )}
            </div>
          )}
        </div>
        {current && <StepProgress steps={steps} path={path} />}
      </header>
      <main
        ref={mainRef}
        id="main"
        tabIndex={-1}
        className="relative min-h-0 min-w-0 space-y-5 px-(--gutter) scroll-pt-4 scroll-pb-24 pb-[calc(0.5rem+env(safe-area-inset-bottom))] outline-none max-lg:flex-1 max-lg:overflow-x-hidden max-lg:overflow-y-auto max-lg:overscroll-x-none sm:space-y-7 lg:pb-12"
      >
        {(suggested || storageError || workspace.storageError || notice || message) && (
          <div data-ui="stage-top" className="space-y-3 pb-3">
            {suggested && (
              <div className="flex justify-end" lang={suggested}>
                <ActionButton icon={Languages} onClick={() => openInLanguage(suggested, pathname)}>
                  {locales.find(({ code }) => code === suggested)!.name}
                </ActionButton>
              </div>
            )}
            {(storageError || workspace.storageError) && (
              <Notice alert>
                {storageError && <p>{explain(storageError)}</p>}
                {workspace.storageError && <p>{explain(workspace.storageError)}</p>}
                <div className="mt-3 ms-auto flex w-fit flex-col items-stretch gap-2 sm:w-auto sm:flex-row sm:flex-wrap sm:justify-end">
                  {storageConflict && (
                    <ActionButton
                      icon={RefreshCw}
                      variant="primary"
                      onClick={() => void loadLatest()}
                    >
                      {m.loadLatest}
                    </ActionButton>
                  )}
                  <ActionButton icon={RotateCcw} onClick={retry}>
                    {m.retrySave}
                  </ActionButton>
                  <ActionButton icon={ArrowDownToLine} onClick={exportBackup} disabled={!usable}>
                    {m.exportBackup}
                  </ActionButton>
                  <ActionButton
                    icon={ArrowUpFromLine}
                    onClick={() => inputRef.current?.click()}
                    disabled={!isLoaded}
                  >
                    {m.importBackup}
                  </ActionButton>
                </div>
              </Notice>
            )}
            {notice && <Notice>{explain(notice)}</Notice>}
            {message && <Notice>{message}</Notice>}
          </div>
        )}
        {isDocument ? (
          children
        ) : !isLoaded ? (
          <Stage>
            <div className="flex justify-center py-6" role="status">
              <Spinner className="size-6 motion-reduce:animate-none" aria-hidden="true" />
              <span className="sr-only">{messages.common.loading}</span>
            </div>
          </Stage>
        ) : loadBlocked ? (
          <EmptyState icon={ShieldCheck} title={m.checkData} headingLevel={1}>
            {m.checkDataReason}
          </EmptyState>
        ) : workspace.readBlocked && path !== routes.result ? (
          <EmptyState
            icon={FileWarning}
            title={m.checkDraft}
            headingLevel={1}
            action={
              <>
                {path !== routes.members && (
                  <ActionLink href={href(routes.members)} icon={ArrowLeft}>
                    {m.backToMembers}
                  </ActionLink>
                )}
                <ActionButton icon={Trash2} onClick={() => void discardBrokenDraft()}>
                  {m.discardDraftResume}
                </ActionButton>
              </>
            }
          >
            {m.checkDraftReason}
          </EmptyState>
        ) : current && !current.ready && current.blockedTitle ? (
          <EmptyState
            icon={current.icon}
            title={current.blockedTitle}
            headingLevel={1}
            action={
              <ActionLink
                href={href(current.recoveryHref!)}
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
          aria-label={m.backupFile}
          className="hidden"
          onChange={({ currentTarget: input }) =>
            // 同じファイルをもう一度選べるように、読み終えたら空に戻す
            void importBackup(input.files?.[0]).finally(() => {
              input.value = '';
            })
          }
        />
      </main>
    </div>
  );
}
