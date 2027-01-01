'use client';
import { Component, useEffect, useRef, useState, type ReactNode } from 'react';
import { unstable_rethrow } from 'next/navigation';
import { ArrowDownToLine, ArrowLeft, RefreshCw, TriangleAlert } from 'lucide-react';
import { ActionButton } from '@/components/actions';
import { EmptyState, Notice } from '@/components/ui';
import { routes } from '@/config/navigation';
import { useI18n } from '@/i18n/context';
import { savedSnapshot } from '@/lib/persistence/storage';
import { exportJsonBackup } from '@/lib/platform';

/**
 * 画面の部品で思わぬエラーが起きたときの受け皿。ないと、画面全体が英語1行だけの表示になり、
 * 記録が消えたように見える。保存や共有の仕組みが壊れたときも出せるように、それらより外側に置く。
 */
export class CrashGuard extends Component<{ children: ReactNode }, { crashed: boolean }> {
  override state = { crashed: false };
  static getDerivedStateFromError(error: unknown) {
    // ページの移動や 404 は、Next がエラーの形で伝える。受け止めずに渡す
    unstable_rethrow(error);
    return { crashed: true };
  }
  override render() {
    return this.state.crashed ? <CrashScreen /> : this.props.children;
  }
}

/** 台帳の状態（store）には頼らない。書き出すのは、保存されている文字そのまま */
function CrashScreen() {
  const { messages, href } = useI18n();
  const m = messages.shell;
  const main = useRef<HTMLElement>(null);
  const [saved, setSaved] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  useEffect(() => {
    setSaved(savedSnapshot());
    main.current?.focus();
  }, []);
  async function exportSaved(content: string) {
    const name = `warica-${new Date().toISOString().slice(0, 10)}.json`;
    const labels = { title: m.backupTitle, share: m.backupShare };
    setMessage((await exportJsonBackup(name, content, labels)) ? m.exported : m.exportFailed);
  }
  return (
    <div className="@container min-h-dvh" data-testid="crash-screen">
      <main
        ref={main}
        tabIndex={-1}
        className="stack px-(--gutter) pt-[env(safe-area-inset-top)] overflow-x-clip outline-none"
      >
        <EmptyState
          icon={TriangleAlert}
          title={m.crashTitle}
          headingLevel={1}
          action={
            <>
              {saved !== null && (
                <ActionButton icon={ArrowDownToLine} onClick={() => void exportSaved(saved)}>
                  {m.exportBackup}
                </ActionButton>
              )}
              {/* 画面を作り直すため、アプリ内の移動ではなく、開き直して移る */}
              <ActionButton
                icon={ArrowLeft}
                onClick={() => window.location.assign(href(routes.members))}
              >
                {m.backToMembers}
              </ActionButton>
              <ActionButton
                icon={RefreshCw}
                variant="primary"
                onClick={() => window.location.reload()}
              >
                {m.reload}
              </ActionButton>
            </>
          }
        >
          {/* 書き出すものがない人に、書き出しを勧めない */}
          {saved !== null && m.crashReason}
        </EmptyState>
        {message && <Notice>{message}</Notice>}
      </main>
    </div>
  );
}
