'use client';
import { useI18n } from '@/i18n/context';
import { locales, splitLocale, type Locale } from '@/i18n/locales';
import { openInLanguage, preferredLocale, savedLocale } from '@/i18n/preference';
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
import { ActionButton, ActionLink } from '@/components/actions';
import { EmptyState, Notice, cx } from '@/components/ui';
import { SiteFooter } from '@/components/site/SiteFooter';
import { canOpen, navigation, normalizePath, routes, type Step } from '@/config/navigation';
import { useWarikanStore } from '@/state/warikan-store';
import { MAX_FILE_SIZE, parseState, serializeState } from '@/lib/persistence/storage';
import {
  exportJsonBackup,
  initNativePlatform,
  isInstalledApp,
  isNativeApp,
  registerOfflineSupport,
  triggerHaptic,
} from '@/lib/platform';

export function AppShell({ children }: { children: ReactNode }) {
  const mainRef = useRef<HTMLElement>(null);
  const { messages, t, money, href, explain, locale } = useI18n();
  const m = messages.shell;
  const pathname = normalizePath(usePathname());
  const { path } = splitLocale(pathname);
  const router = useRouter();
  const store = useWarikanStore();
  const confirm = useConfirmation();
  const workspace = usePaymentWorkspace();
  const { state, isLoaded, loadBlocked, storageError, storageConflict, notice, total, currency } =
    store;
  const inputRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState('');
  const steps = navigation(state, messages.steps);
  const current = steps.find((step) => step.href === path);
  const usable = isLoaded && !loadBlocked;
  // 記事・サポート・共有された結果は、この端末の保存データを使わない
  const isDocument = !current && path !== routes.events;
  useEffect(() => {
    void initNativePlatform();
  }, []);
  useEffect(() => registerOfflineSupport(), []);
  const [suggested, setSuggested] = useState<Locale | null>(null);
  useEffect(() => {
    const preferred = preferredLocale();
    if (preferred === locale) return;
    // アプリは端末の言語で始める。Web は URL の言語を優先し、切り替えの案内だけを出す
    if (isNativeApp() || isInstalledApp()) {
      // その言語の URL を開いても別の言語が出たときは、開き直しを繰り返さない
      if (splitLocale(window.location.pathname).locale !== preferred)
        openInLanguage(preferred, pathname, false);
    } else if (!savedLocale()) setSuggested(preferred);
    // 起動したときに一度だけ確かめる
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0 });
  }, [path, store.eventRevision]);
  useEffect(() => {
    // キーボードが出て本文が縮んだとき、入力中の欄をキーボードより上に出す。
    // iOS では window の resize が本文の高さより先に届くため、本文そのものの大きさを見る
    const main = mainRef.current;
    if (!main) return;
    let height = main.clientHeight;
    const observer = new ResizeObserver(() => {
      const shrunk = main.clientHeight < height;
      height = main.clientHeight;
      const field = document.activeElement;
      if (shrunk && field?.matches('input, textarea, select') && main.contains(field))
        field.scrollIntoView({ block: 'nearest' });
    });
    observer.observe(main);
    return () => observer.disconnect();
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
  function download() {
    void exportJsonBackup(
      `warica-${new Date().toISOString().slice(0, 10)}.json`,
      serializeState(state),
      { title: m.backupTitle, share: m.backupShare },
    ).then((ok) => {
      setMessage(ok ? m.exported : m.exportFailed);
    });
  }

  async function importFile(file?: File) {
    if (!file) return;
    try {
      if (file.size > MAX_FILE_SIZE) {
        setMessage(m.importTooLarge);
        return;
      }
      const raw = await file.text();
      const validated = parseState(raw);
      if (!validated.ok) {
        setMessage(explain(validated.error));
        return;
      }
      if (
        !(await confirm({
          title: m.importBackup,
          description: t(m.importDescription, {
            name: validated.data.eventName || messages.common.untitledEvent,
          }),
          action: m.importAction,
          icon: ArrowUpFromLine,
        }))
      )
        return;
      const result = store.importBackup(raw);
      setMessage(result.ok ? m.imported : explain(result.error));
      if (result.ok) router.push(href(routes.members));
    } catch {
      setMessage(m.importFailed);
    } finally {
      if (inputRef.current) inputRef.current.value = '';
    }
  }

  return (
    <div
      className="mx-auto min-h-dvh max-w-[84rem] px-4 max-lg:flex max-lg:h-dvh max-lg:flex-col sm:px-8 lg:px-12"
      data-testid="app-shell"
    >
      <a
        className="sr-only z-50 rounded-control bg-main p-4 text-sub focus:not-sr-only focus:fixed focus:top-4"
        href="#main"
      >
        {messages.common.skipToContent}
      </a>
      <header className="flex min-h-16 shrink-0 items-center justify-between gap-3 max-[22rem]:gap-1 pt-[env(safe-area-inset-top)] sm:min-h-20">
        <Link
          href={href(routes.members)}
          className="flex min-w-0 items-center gap-2.5 rounded-control max-[22rem]:gap-1.5"
          aria-label={m.home}
        >
          <span className="flex size-9 shrink-0 items-center justify-center rounded-control accent-surface">
            <Split size={20} strokeWidth={2.4} aria-hidden="true" />
          </span>
          <span className="text-2xl font-extrabold tracking-tight max-[22rem]:text-xl">warica</span>
          <span className="hidden truncate text-sm leading-8 text-muted-foreground sm:inline">
            {m.tagline}
          </span>
        </Link>
        {!isDocument && (
          <div className="flex items-center gap-1 max-[22rem]:gap-0">
            {path !== routes.events && (
              <Button
                asChild
                variant="ghost"
                className="h-control min-w-control gap-2 px-3 text-sm max-[22rem]:gap-1 max-[22rem]:px-1.5 text-muted-foreground"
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
                className="h-control min-w-control gap-2 px-3 text-sm text-muted-foreground disabled:opacity-40"
                aria-label={resetLabel}
                title={resetLabel}
                disabled={!usable}
                onClick={(event) => {
                  event.currentTarget.focus();
                  void reset();
                }}
              >
                <RotateCcw className="size-[18px]" aria-hidden="true" />
                <span className="hidden sm:inline">{resetLabel}</span>
              </Button>
            )}
          </div>
        )}
      </header>
      {current && <Progress steps={steps} path={path} />}
      <div
        className={cx(
          'grid min-h-0 items-start gap-6 max-lg:flex-1 max-lg:grid-rows-[minmax(0,1fr)] lg:gap-10',
          !isDocument && 'lg:grid-cols-[16rem_minmax(0,1fr)]',
        )}
      >
        {!isDocument && (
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
                  <dd className="text-3xl leading-tight font-extrabold tracking-tight text-accent tabular-nums wrap-anywhere">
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
        )}
        <main
          ref={mainRef}
          id="main"
          tabIndex={-1}
          className="relative min-h-0 min-w-0 space-y-4 scroll-pt-4 scroll-pb-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] outline-none max-lg:h-full max-lg:overflow-x-hidden max-lg:overflow-y-auto max-lg:overscroll-x-none sm:space-y-5 lg:pb-12"
        >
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
                <ActionButton icon={ArrowDownToLine} onClick={download} disabled={!usable}>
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
          {isDocument ? (
            children
          ) : !isLoaded ? (
            <div className="flex justify-center py-20" role="status">
              <Spinner className="size-6 motion-reduce:animate-none" aria-hidden="true" />
              <span className="sr-only">{messages.common.loading}</span>
            </div>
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
        active ? 'bg-main text-sub' : 'border border-current',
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
  const { messages } = useI18n();
  const currentIndex = steps.findIndex((step) => step.href === path);
  return (
    <ol
      aria-label={messages.steps.progress}
      className="mb-3 grid shrink-0 grid-cols-3 gap-1.5 text-xs font-semibold lg:hidden"
    >
      {steps.map((step, index) => {
        const active = index === currentIndex;
        // 前の段階でも、次の段階を開ける条件を満たしていなければ完了とは示さない
        const done = currentIndex > index && !!steps[index + 1]?.ready;
        return (
          <li
            key={step.href}
            aria-current={active ? 'step' : undefined}
            className={cx('space-y-1.5', active ? 'font-bold text-main' : 'text-muted-foreground')}
          >
            <span
              aria-hidden="true"
              className={cx(
                'block h-1.5 rounded-full',
                active ? 'accent-surface' : done ? 'bg-main' : 'bg-border',
              )}
            />
            <span className="flex items-center gap-1 px-0.5">
              {done && (
                <>
                  <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                  <span className="sr-only">{messages.common.completedStep}</span>
                </>
              )}
              <span className="min-w-0 wrap-break-word">{step.label}</span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}
