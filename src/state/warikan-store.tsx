'use client';

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  emptyState,
  type WarikanState,
  type PaymentInput,
  type Result,
  type Settlement,
} from '@/lib/domain/types';
import {
  loadFromStorage,
  saveToStorage,
  parseState,
  serializeState,
  MAX_FILE_SIZE,
  STORAGE_KEY,
  STORAGE_CONFLICT_MESSAGE,
} from '@/lib/persistence/storage';
import {
  MAX_MEMBERS,
  MAX_PAYMENTS,
  validateMemberName,
  validatePayment,
} from '@/lib/domain/validation';
import {
  currentSettlements,
  retainPayPayLinks,
  settlementKey,
  validatePayPayUrl,
} from '@/lib/domain/paypay';
import { calculateMemberBalances, calculateSettlements } from '@/lib/domain/calculations';
import {
  ARCHIVE_KEY,
  nextEvent,
  parseArchive,
  readArchive,
  toArchivedEvent,
  toEntry,
  worthKeeping,
  writeArchive,
  type ArchiveEntry,
} from '@/lib/persistence/event-archive';
import { isNativeApp, mirrorToNative, readMirrorFromNative } from '@/lib/platform';

const CAPACITY_ERROR_MESSAGE =
  'イベントの保存容量（2MB）を超えるため、この変更は保存していません。バックアップを書き出してから、不要な支払いを削除してください。';

/** 画面上部の共通の保存エラーとして表示済みのエラーか（各画面で重ねて出さない） */
export const isSharedStorageError = (error: string) => error === CAPACITY_ERROR_MESSAGE;

function useStore() {
  const [state, setState] = useState<WarikanState>(() => emptyState());
  const stateRef = useRef(state);
  const rawRef = useRef<string | null>(null);
  const [isLoaded, setLoaded] = useState(false);
  const [loadBlocked, setLoadBlocked] = useState(false);
  const [storageError, setStorageError] = useState('');
  const [storageConflict, setStorageConflict] = useState(false);
  const [notice, setNotice] = useState('');
  // Only explicit replacement resets drafts and page inputs; initial load/retry can restore them.
  const [eventRevision, setEventRevision] = useState(0);
  // 保存したイベントの一覧が変わったことを、一覧の画面に知らせる
  const [archiveRevision, setArchiveRevision] = useState(0);

  function load() {
    const result = loadFromStorage();
    if (result.ok) {
      rawRef.current = result.data.raw;
      stateRef.current = result.data.state;
      setState(result.data.state);
      setStorageError('');
      setStorageConflict(false);
      setLoadBlocked(false);
      setNotice(
        result.data.recovered
          ? '直前のバックアップから復元しました。最新の入力が含まれているか確認してください。'
          : '',
      );
    } else {
      setStorageError(result.error);
      setLoadBlocked(true);
    }
    setLoaded(true);
  }

  useEffect(() => {
    load();
    if (!isNativeApp()) return;
    // Recover from iOS UserDefaults mirror if WKWebView localStorage was evicted by the OS.
    void readMirrorFromNative(STORAGE_KEY).then((mirrored) => {
      if (!mirrored || rawRef.current !== null) return;
      const parsed = parseState(mirrored);
      if (!parsed.ok) return;
      const restored = saveToStorage(parsed.data, null);
      if (!restored.ok) return;
      rawRef.current = restored.data;
      stateRef.current = parsed.data;
      setState(parsed.data);
      setStorageError('');
      setStorageConflict(false);
      setLoadBlocked(false);
    });
    void readMirrorFromNative(ARCHIVE_KEY).then((mirrored) => {
      const current = readArchive();
      if (!mirrored || !current.ok || current.data.length) return;
      const events = parseArchive(mirrored);
      if (events.ok && writeArchive(events.data).ok) setArchiveRevision((n) => n + 1);
    });
  }, []);

  useEffect(() => {
    if (!isLoaded || loadBlocked) return;
    let storage: Storage;
    try {
      storage = window.localStorage;
    } catch {
      return;
    }
    function check() {
      try {
        // Read the current value: queued storage events may describe an older write.
        if (storage.getItem(STORAGE_KEY) !== rawRef.current) {
          setStorageConflict(true);
          setStorageError(STORAGE_CONFLICT_MESSAGE);
        }
      } catch {
        setStorageError('保存データにアクセスできません。現在の入力は保持しています。');
      }
    }
    function changed(event: StorageEvent) {
      if (event.storageArea === storage && (event.key === STORAGE_KEY || event.key === null))
        check();
    }
    window.addEventListener('storage', changed);
    window.addEventListener('focus', check);
    return () => {
      window.removeEventListener('storage', changed);
      window.removeEventListener('focus', check);
    };
  }, [isLoaded, loadBlocked]);

  function persist(next: WarikanState, expectedRaw = rawRef.current): boolean {
    const result = saveToStorage(next, expectedRaw);
    if (result.ok) {
      rawRef.current = result.data;
      setStorageError('');
      setStorageConflict(false);
      void mirrorToNative(STORAGE_KEY, result.data);
      return true;
    }
    setStorageError(result.error);
    setStorageConflict(result.code === 'conflict');
    return false;
  }

  function commit(next: WarikanState): Result<void> {
    if (!isLoaded || loadBlocked)
      return { ok: false, error: '保存データの読み込みを完了してください。' };
    const updated = {
      ...next,
      ...(next.paypayLinks ? { paypayLinks: retainPayPayLinks(next) } : {}),
      lastUpdated: new Date().toISOString(),
    };
    if (new Blob([serializeState(updated)]).size > MAX_FILE_SIZE) {
      // 呼び出し側が戻り値を表示しない操作（イベント名の入力など）でも理由が伝わるよう、
      // 共通の保存エラーとして出す。バックアップ・再試行の操作もそこに並ぶ（WAR-003）。
      const error = CAPACITY_ERROR_MESSAGE;
      setStorageError(error);
      setStorageConflict(false);
      return { ok: false, error };
    }
    // One provider owns the state across routes. Synchronous saving also covers immediate reloads.
    stateRef.current = updated;
    setState(updated);
    persist(updated);
    return { ok: true, data: undefined };
  }

  // Replacing an event is destructive: durable storage must succeed before publishing
  // the new state or clearing drafts. Ordinary edits deliberately retain unsaved input.
  function replaceEvent(
    next: WarikanState,
    expectedRaw = rawRef.current,
    nextNotice = '',
  ): Result<void> {
    if (!isLoaded) return { ok: false, error: '保存データの読み込みを完了してください。' };
    // A fresh stamp also invalidates old session drafts if clearing them fails.
    // Avoid collisions with the current/imported event, even within one millisecond.
    let timestamp = Date.now();
    const previousStamps = [stateRef.current.lastUpdated, next.lastUpdated].map(Date.parse);
    while (previousStamps.includes(timestamp)) timestamp += 1;
    const updated = { ...next, lastUpdated: new Date(timestamp).toISOString() };
    if (!persist(updated, expectedRaw))
      return {
        ok: false,
        error: 'イベントを保存できませんでした。現在のデータと下書きを保持しています。',
      };
    stateRef.current = updated;
    setState(updated);
    setEventRevision((revision) => revision + 1);
    setLoadBlocked(false);
    setNotice(nextNotice);
    return { ok: true, data: undefined };
  }

  function saveArchive(events: readonly ArchiveEntry[]): Result<void> {
    const result = writeArchive(events);
    if (!result.ok) return result;
    void mirrorToNative(ARCHIVE_KEY, result.data);
    setArchiveRevision((n) => n + 1);
    return { ok: true, data: undefined };
  }

  /**
   * いまのイベントを一覧に残してから、別のイベントに切り替える。
   * 先に一覧へ書くので、途中で止まっても同じイベントが重複するだけで、失われることはない。
   */
  function switchEvent(next: WarikanState, openedId?: string): Result<void> {
    if (!isLoaded || loadBlocked)
      return { ok: false, error: '保存データの読み込みを完了してください。' };
    const archive = readArchive();
    if (!archive.ok) return archive;
    const current = stateRef.current;
    const keep = worthKeeping(current, archive.data.map(toArchivedEvent));
    if (keep) {
      const saved = saveArchive([toEntry(current), ...archive.data]);
      if (!saved.ok) return saved;
    }
    const replaced = replaceEvent(next);
    if (!replaced.ok) {
      if (keep) saveArchive(archive.data);
      return replaced;
    }
    if (openedId) {
      const latest = readArchive();
      if (latest.ok) saveArchive(latest.data.filter((event) => event.id !== openedId));
    }
    return replaced;
  }

  const balances = useMemo(
    () => calculateMemberBalances(state.members, state.payments),
    [state.members, state.payments],
  );
  const settlements = useMemo(() => calculateSettlements(balances), [balances]);

  return {
    state,
    getCurrentState: () => stateRef.current,
    eventRevision,
    archiveRevision,
    isLoaded,
    loadBlocked,
    storageError,
    storageConflict,
    notice,
    balances,
    settlements,
    total: state.payments.reduce((sum, p) => sum + p.amount, 0),
    retryStorage: () => (loadBlocked ? load() : persist(stateRef.current)),
    loadLatest(beforeReplace: () => boolean): Result<void> {
      if (!isLoaded || loadBlocked)
        return { ok: false, error: '保存データの読み込みを完了してください。' };
      // Validate first, then clear the user's draft, then publish the snapshot.
      // Never write the selected snapshot back over another tab's newer data.
      const latest = loadFromStorage();
      if (!latest.ok) {
        setStorageError(latest.error);
        return latest;
      }
      if (!beforeReplace())
        return { ok: false, error: '下書きを消去できませんでした。現在の入力を保持しています。' };
      rawRef.current = latest.data.raw;
      stateRef.current = latest.data.state;
      setState(latest.data.state);
      setStorageError('');
      setStorageConflict(false);
      setNotice(
        latest.data.recovered ? '直前のバックアップから復元しました。内容を確認してください。' : '',
      );
      setEventRevision((revision) => revision + 1);
      return { ok: true, data: undefined };
    },
    setEventName(name: string) {
      return commit({ ...stateRef.current, eventName: name.slice(0, 50) });
    },
    addMember(name: string): Result<void> {
      const current = stateRef.current;
      if (current.members.length >= MAX_MEMBERS)
        return { ok: false, error: 'メンバーは100人まで登録できます。' };
      const result = validateMemberName(name, current.members);
      if (!result.ok) return result;
      return commit({
        ...current,
        members: [...current.members, { id: crypto.randomUUID(), name: result.data }],
      });
    },
    editMember(id: string, name: string): Result<void> {
      const current = stateRef.current;
      const result = validateMemberName(
        name,
        current.members.filter((m) => m.id !== id),
      );
      if (!result.ok) return result;
      return commit({
        ...current,
        members: current.members.map((m) => (m.id === id ? { ...m, name: result.data } : m)),
      });
    },
    removeMember(id: string): Result<void> {
      const current = stateRef.current;
      if (current.payments.some((p) => p.payerId === id || p.participantIds.includes(id)))
        return {
          ok: false,
          error: '支払いに含まれるメンバーです。先に該当する支払いを編集・削除してください。',
        };
      return commit({ ...current, members: current.members.filter((m) => m.id !== id) });
    },
    savePayment(input: PaymentInput, id?: string): Result<void> {
      const current = stateRef.current;
      if (!id && current.payments.length >= MAX_PAYMENTS)
        return { ok: false, error: '支払いは10,000件まで登録できます。' };
      const result = validatePayment(input, current.members);
      if (!result.ok) return result;
      if (id && !current.payments.some((p) => p.id === id))
        return { ok: false, error: '編集する支払いが見つかりません。' };
      const payments = id
        ? current.payments.map((p) =>
            p.id === id ? { ...result.data, id, createdAt: p.createdAt } : p,
          )
        : [
            ...current.payments,
            { ...result.data, id: crypto.randomUUID(), createdAt: new Date().toISOString() },
          ];
      return commit({ ...current, payments });
    },
    removePayment(id: string) {
      return commit({
        ...stateRef.current,
        payments: stateRef.current.payments.filter((p) => p.id !== id),
      });
    },
    resetPayments(): Result<void> {
      if (!isLoaded || loadBlocked)
        return { ok: false, error: '保存データの読み込みを完了してください。' };
      // Persist before clearing the workspace. A new stamp invalidates old drafts
      // even if sessionStorage cannot be updated after the confirmed reset.
      return replaceEvent({ ...stateRef.current, payments: [], paypayLinks: [] });
    },
    startEvent: (keepMembers: boolean) => switchEvent(nextEvent(stateRef.current, keepMembers)),
    openEvent(id: string): Result<void> {
      const archive = readArchive();
      if (!archive.ok) return archive;
      const entry = archive.data.find((event) => event.id === id);
      const state = entry && toArchivedEvent(entry).state;
      if (!state)
        return { ok: false, error: 'このイベントを開けません。一覧を読み込み直してください。' };
      return switchEvent(state, id);
    },
    deleteEvent(id: string): Result<void> {
      const archive = readArchive();
      if (!archive.ok) return archive;
      return saveArchive(archive.data.filter((event) => event.id !== id));
    },
    savePayPayLink(settlement: Settlement, input: string): Result<void> {
      const current = stateRef.current;
      const transfer = currentSettlements(current).find(
        (item) => settlementKey(item) === settlementKey(settlement),
      );
      if (!transfer || current.payments.some((payment) => payment.needsReview))
        return { ok: false, error: '精算内容が変わりました。支払いを確認してください。' };
      const url = validatePayPayUrl(input);
      if (!url.ok) return url;
      return commit({
        ...current,
        paypayLinks: [
          ...(current.paypayLinks ?? []).filter(
            (item) => settlementKey(item) !== settlementKey(settlement),
          ),
          { ...transfer, url: url.data },
        ],
      });
    },
    removePayPayLink(settlement: Settlement) {
      return commit({
        ...stateRef.current,
        paypayLinks: (stateRef.current.paypayLinks ?? []).filter(
          (item) => settlementKey(item) !== settlementKey(settlement),
        ),
      });
    },
    preparePayPayHandoff(settlement: Settlement, url: string): boolean {
      const current = stateRef.current;
      const linked = retainPayPayLinks(current).some(
        (item) => settlementKey(item) === settlementKey(settlement) && item.url === url,
      );
      if (!linked || !validatePayPayUrl(url).ok || loadBlocked || !isLoaded) return false;
      // Recheck storage before leaving, including changes made by another tab.
      return persist(current);
    },
    importBackup(raw: string): Result<void> {
      const result = parseState(raw);
      if (!result.ok) return result;
      let expectedRaw = rawRef.current;
      if (loadBlocked) {
        // The file has been validated and the user explicitly confirmed replacement.
        // Keep the provider's storage baseline unchanged until the write succeeds.
        try {
          expectedRaw = window.localStorage.getItem(STORAGE_KEY);
        } catch {
          return {
            ok: false,
            error: 'ブラウザの保存領域にアクセスできません。設定を確認してください。',
          };
        }
      }
      return replaceEvent(
        result.data,
        expectedRaw,
        loadBlocked ? 'バックアップファイルから復元しました。' : '',
      );
    },
  };
}

const StoreContext = createContext<ReturnType<typeof useStore> | null>(null);
export function WarikanProvider({ children }: { children: ReactNode }) {
  const store = useStore();
  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
}
export function useWarikanStore() {
  const store = useContext(StoreContext);
  if (!store) throw new Error('WarikanProvider is required');
  return store;
}
