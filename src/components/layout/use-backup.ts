import { useRouter } from 'next/navigation';
import { ArrowUpFromLine } from 'lucide-react';
import { useConfirmation } from '@/components/layout/ApplicationUI';
import { routes } from '@/config/navigation';
import { useI18n } from '@/i18n/context';
import { MAX_FILE_SIZE, parseState, serializeState } from '@/lib/persistence/storage';
import { exportJsonBackup } from '@/lib/platform';
import { useWarikanStore } from '@/state/warikan-store';

/** バックアップファイルの書き出しと読み込み。結果は setMessage で画面に伝える */
export function useBackup(setMessage: (message: string) => void) {
  const { messages, t, href, explain } = useI18n();
  const m = messages.shell;
  const router = useRouter();
  const confirm = useConfirmation();
  const store = useWarikanStore();

  function exportBackup() {
    void exportJsonBackup(
      `warica-${new Date().toISOString().slice(0, 10)}.json`,
      serializeState(store.state),
      { title: m.backupTitle, share: m.backupShare },
    ).then((ok) => {
      setMessage(ok ? m.exported : m.exportFailed);
    });
  }

  async function importBackup(file?: File) {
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
    }
  }

  return { exportBackup, importBackup };
}
