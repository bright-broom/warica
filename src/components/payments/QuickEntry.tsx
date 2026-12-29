'use client';
import { useEffect, useMemo, useState } from 'react';
import { Plus, X } from 'lucide-react';
import { toast } from 'sonner';
import { ActionButton, IconAction } from '@/components/actions';
import { NativeSelectOption } from '@/components/ui/native-select';
import { Notice, Panel, SectionHeader, SelectInput, TextArea } from '@/components/ui';
import { useI18n } from '@/i18n/context';
import type { Notice as Problem } from '@/i18n/error';
import { quickEntryMessages } from '@/i18n/quick-entry';
import { currencyNames } from '@/lib/domain/currency';
import { MAX_QUICK_ENTRY_LENGTH, parseQuickEntry } from '@/lib/domain/quick-entry';
import { triggerHaptic } from '@/lib/platform';
import { isSharedStorageError, useWarikanStore } from '@/state/warikan-store';

/** 書きかけの文。画面を移っても、読み直しても残す */
const TEXT_KEY = 'warica-quick-entry';

/** 文から支払いを読み取り、確かめてからまとめて登録する。読み取りは端末の中だけで行う。 */
export function QuickEntry() {
  const { locale, t, money, list, explain } = useI18n();
  const m = quickEntryMessages[locale];
  const {
    state: { members },
    currency,
    savePayments,
    removePayment,
  } = useWarikanStore();
  const [text, setText] = useState('');
  // 選び直した人と外した支払い。文を書き足しても残るよう、位置ではなく内容で覚える
  const [payers, setPayers] = useState<Record<string, string>>({});
  const [skipped, setSkipped] = useState<readonly string[]>([]);
  const [error, setError] = useState<Problem | null>(null);
  useEffect(() => {
    try {
      setText(window.sessionStorage.getItem(TEXT_KEY) ?? '');
    } catch {
      /* 保存できないブラウザでは、書きかけを残さないだけにする */
    }
  }, []);
  function write(next: string) {
    setText(next);
    setError(null);
    try {
      if (next) window.sessionStorage.setItem(TEXT_KEY, next);
      else window.sessionStorage.removeItem(TEXT_KEY);
    } catch {
      /* 同上 */
    }
  }
  const { entries, foreign } = useMemo(() => {
    const seen = new Map<string, number>();
    const read = parseQuickEntry(text, members, currency);
    const own = read.filter((entry) => entry.currency === currency);
    const entries = own.map((entry) => {
      const base = `${entry.memo}|${entry.amount}`;
      const nth = seen.get(base) ?? 0;
      seen.set(base, nth + 1);
      return { ...entry, key: `${base}|${nth}` };
    });
    return { entries, foreign: read.filter((entry) => entry.currency !== currency) };
  }, [text, members, currency]);
  if (!m) return null;

  const rows = entries
    .filter(({ key }) => !skipped.includes(key))
    .map((entry) => ({ ...entry, payerId: payers[entry.key] ?? entry.payerId }));
  const ready = rows.every(({ payerId, participantIds }) => payerId && participantIds.length);

  function add() {
    if (!m || !rows.length || !ready) return;
    const result = savePayments(
      rows.map(({ payerId, amount, memo, participantIds }) => ({
        payerId: payerId!,
        amount,
        memo,
        participantIds,
      })),
    );
    if (!result.ok) {
      setError(isSharedStorageError(result.error) ? null : result.error);
      return;
    }
    write('');
    setPayers({});
    setSkipped([]);
    void triggerHaptic('success');
    const { ids } = result.data;
    toast.success(t(m.added, { count: ids.length }), {
      duration: 8000,
      action: {
        label: m.undo,
        onClick: () => {
          ids.forEach((id) => removePayment(id));
          write(text);
        },
      },
    });
  }

  return (
    <Panel>
      <SectionHeader title={m.title} />
      <TextArea
        id="quick-entry"
        aria-label={m.label}
        className="field-sizing-content min-h-12 py-2 text-base leading-7"
        maxLength={MAX_QUICK_ENTRY_LENGTH}
        placeholder={m.placeholder}
        value={text}
        onChange={(event) => write(event.target.value)}
      />

      {!!text.trim() && !entries.length && !foreign.length && (
        <p className="mt-2 text-sm text-muted-foreground">{m.nothing}</p>
      )}
      {!!foreign.length && (
        <Notice>
          {t(m.foreign, {
            amounts: list(foreign.map((entry) => money(entry.amount, entry.currency))),
            currency: currencyNames(locale)(currency),
          })}
        </Notice>
      )}
      {!!rows.length && (
        <>
          <ul
            aria-label={m.preview}
            className="mt-4 divide-y divide-border border-y border-border"
            data-testid="quick-entry-preview"
          >
            {rows.map(({ key, amount, memo, payerId, participantIds }) => {
              const name = memo || m.noMemo;
              return (
                <li key={key} className="space-y-2 py-3">
                  <div className="flex items-center gap-3">
                    <span className="min-w-0 flex-1 text-sm font-semibold wrap-anywhere">
                      {name}
                    </span>
                    <strong className="text-lg font-extrabold tabular-nums">
                      {money(amount, currency)}
                    </strong>
                    <IconAction
                      label={t(m.skip, { memo: name })}
                      icon={X}
                      onClick={() => setSkipped([...skipped, key])}
                    />
                  </div>
                  <SelectInput
                    aria-label={t(m.payerOf, { memo: name })}
                    aria-invalid={!payerId}
                    value={payerId ?? ''}
                    onChange={(event) => setPayers({ ...payers, [key]: event.target.value })}
                  >
                    {!payerId && (
                      <NativeSelectOption value="" disabled>
                        {m.choosePayer}
                      </NativeSelectOption>
                    )}
                    {members.map((member) => (
                      <NativeSelectOption key={member.id} value={member.id}>
                        {member.name}
                      </NativeSelectOption>
                    ))}
                  </SelectInput>
                  <p className="text-xs leading-5 text-muted-foreground wrap-anywhere">
                    {!participantIds.length
                      ? m.nobody
                      : participantIds.length === members.length
                        ? m.everyone
                        : t(m.participants, {
                            names: list(
                              members
                                .filter(({ id }) => participantIds.includes(id))
                                .map((member) => member.name),
                            ),
                          })}
                  </p>
                </li>
              );
            })}
          </ul>
          {error && <Notice alert>{explain(error)}</Notice>}
          <div className="mt-4 flex flex-col items-end gap-1">
            <ActionButton icon={Plus} variant="primary" disabled={!ready} onClick={add}>
              {t(m.add, { count: rows.length })}
            </ActionButton>
            {!ready && <p className="text-xs text-muted-foreground">{m.needPayer}</p>}
          </div>
        </>
      )}
    </Panel>
  );
}
