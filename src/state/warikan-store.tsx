'use client';
import { useI18n } from '@/i18n/context';
import { failure, notice, type Notice } from '@/i18n/error';
import { withRate } from '@/lib/domain/foreign';
import { defaultCurrency, guessCurrency, type Currency } from '@/lib/domain/currency';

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
  initialState,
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
} from '@/lib/persistence/storage';
import {
  MAX_MEMBERS,
  MAX_PAYMENTS,
  validateMemberName,
  validateAmount,
  validatePayment,
} from '@/lib/domain/validation';
import {
  findPayPayUrl,
  payPayUrlFor,
  retainPayPayLinks,
  retainPayPayReceivers,
  settlementKey,
  validatePayPayUrl,
} from '@/lib/domain/paypay';
import { setParticipation } from '@/lib/domain/late-member';
import { calculateMemberBalances, settlementPlan, totalAmount } from '@/lib/domain/calculations';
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
import { forgetBase, writeBase, type Base } from '@/lib/together/base';
import { mergeShared, sameShared, toShared, type SharedEvent } from '@/lib/together/merge';
import { isNativeApp, mirrorToNative, readMirrorFromNative } from '@/lib/platform';

/** 画面上部の共通の保存エラーとして表示済みのエラーか（各画面で重ねて出さない） */
export const isSharedStorageError = (error: Notice) => error.key === 'errors.capacity';

function readRaw(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function useStore() {
  const { locale, messages } = useI18n();
  const [state, setState] = useState<WarikanState>(() => emptyState());
  const stateRef = useRef(state);
  const rawRef = useRef<string | null>(null);
  const [isLoaded, setLoaded] = useState(false);
  const [loadBlocked, setLoadBlocked] = useState(false);
  const [storageError, setStorageError] = useState<Notice | null>(null);
  const [storageConflict, setStorageConflict] = useState(false);
  const [message, setNotice] = useState<Notice | null>(null);
  // Only explicit replacement resets drafts and page inputs; initial load/retry can restore them.
  const [eventRevision, setEventRevision] = useState(0);
  // 保存したイベントの一覧が変わったことを、一覧の画面に知らせる
  const [archiveRevision, setArchiveRevision] = useState(0);

  /** 初回の見本。端末の言語と地域に合わせる。円は、これまでの記録と同じ形にするため項目を付けない */
  function sampleEvent() {
    const currency = guessCurrency(window.navigator.languages, locale);
    return initialState(messages.members.meal, currency === defaultCurrency ? undefined : currency);
  }

  function load() {
    const result = loadFromStorage();
    if (result.ok) {
      rawRef.current = result.data.raw;
      const first = result.data.raw === null && !result.data.recovered;
      const loaded = first ? sampleEvent() : result.data.state;
      // 1つ前の内容に戻ったときは、消えた分を「自分が消した」と取り違えないようにする
      if (result.data.recovered && loaded.room) forgetBase(loaded.room);
      stateRef.current = loaded;
      setState(loaded);
      setStorageError(null);
      setStorageConflict(false);
      setLoadBlocked(false);
      setNotice(result.data.recovered ? notice('notices.recoveredOnStart') : null);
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
      setStorageError(null);
      setStorageConflict(false);
      setLoadBlocked(false);
    });
    void readMirrorFromNative(ARCHIVE_KEY).then((mirrored) => {
      const current = readArchive();
      if (!mirrored || !current.ok || current.data.length) return;
      const events = parseArchive(mirrored);
      if (events.ok && writeArchive(events.data).ok) setArchiveRevision((n) => n + 1);
    });
    // 保存データを読むのは、起動したときの一度だけ
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
        const raw = storage.getItem(STORAGE_KEY);
        if (raw !== rawRef.current) {
          if (adoptShared(raw)) return;
          setStorageConflict(true);
          setStorageError(notice('errors.conflict'));
        }
      } catch {
        setStorageError(notice('errors.storageAccess'));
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

  /** 共有中のイベントは、同じブラウザの別のタブが受け取った変更も、そのまま取り入れる */
  function adoptShared(raw: string | null): boolean {
    const { room } = stateRef.current;
    if (!room || raw === null) return false;
    const latest = parseState(raw);
    if (!latest.ok) return false;
    // 別のタブが共有を終えただけで、内容が同じときも含む
    if (
      latest.data.room !== room &&
      (latest.data.room || !sameShared(latest.data, stateRef.current))
    )
      return false;
    rawRef.current = raw;
    stateRef.current = latest.data;
    setState(latest.data);
    setStorageError(null);
    setStorageConflict(false);
    return true;
  }

  function persist(next: WarikanState, expectedRaw = rawRef.current): boolean {
    const result = saveToStorage(next, expectedRaw);
    if (result.ok) {
      rawRef.current = result.data;
      setStorageError(null);
      setStorageConflict(false);
      void mirrorToNative(STORAGE_KEY, result.data);
      return true;
    }
    setStorageError(result.error);
    setStorageConflict(result.code === 'conflict');
    return false;
  }

  function commit(next: WarikanState): Result<void> {
    if (!isLoaded || loadBlocked) return failure('errors.notLoaded');
    const updated = {
      ...next,
      ...(next.paypayLinks ? { paypayLinks: retainPayPayLinks(next) } : {}),
      ...(next.paypayReceivers ? { paypayReceivers: retainPayPayReceivers(next) } : {}),
      lastUpdated: new Date().toISOString(),
    };
    if (new Blob([serializeState(updated)]).size > MAX_FILE_SIZE) {
      // 呼び出し側が戻り値を表示しない操作（イベント名の入力など）でも理由が伝わるよう、
      // 共通の保存エラーとして出す。バックアップ・再試行の操作もそこに並ぶ（WAR-003）。
      const error = notice('errors.capacity');
      setStorageError(error);
      setStorageConflict(false);
      return { ok: false, error };
    }
    const before = stateRef.current;
    const raw = updated.room ? readRaw() : rawRef.current;
    if (raw !== rawRef.current && adoptShared(raw))
      Object.assign(
        updated,
        mergeShared(toShared(before), toShared(updated), toShared(stateRef.current)),
      );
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
    nextNotice: Notice | null = null,
  ): Result<void> {
    if (!isLoaded) return failure('errors.notLoaded');
    // A fresh stamp also invalidates old session drafts if clearing them fails.
    // Avoid collisions with the current/imported event, even within one millisecond.
    let timestamp = Date.now();
    const previousStamps = [stateRef.current.lastUpdated, next.lastUpdated].map(Date.parse);
    while (previousStamps.includes(timestamp)) timestamp += 1;
    const updated = { ...next, lastUpdated: new Date(timestamp).toISOString() };
    if (!persist(updated, expectedRaw)) return failure('errors.eventNotSaved');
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
    if (!isLoaded || loadBlocked) return failure('errors.notLoaded');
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
  const { pending: settlements, paid } = useMemo(
    () => settlementPlan(state),
    // 送金の一覧は、名前の変更も含めてメンバー・支払い・送金済みだけで決まる
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state.members, state.payments, state.paidTransfers],
  );

  return {
    state,
    getCurrentState: () => stateRef.current,
    eventRevision,
    archiveRevision,
    isLoaded,
    loadBlocked,
    storageError,
    storageConflict,
    notice: message,
    currency: state.currency ?? defaultCurrency,
    balances,
    settlements,
    paid,
    total: totalAmount(state.payments),
    retryStorage: () => (loadBlocked ? load() : persist(stateRef.current)),
    loadLatest(beforeReplace: () => boolean): Result<void> {
      if (!isLoaded || loadBlocked) return failure('errors.notLoaded');
      // Validate first, then clear the user's draft, then publish the snapshot.
      // Never write the selected snapshot back over another tab's newer data.
      const latest = loadFromStorage();
      if (!latest.ok) {
        setStorageError(latest.error);
        return latest;
      }
      if (!beforeReplace()) return failure('errors.draftNotCleared');
      rawRef.current = latest.data.raw;
      stateRef.current = latest.data.state;
      setState(latest.data.state);
      setStorageError(null);
      setStorageConflict(false);
      setNotice(latest.data.recovered ? notice('notices.recovered') : null);
      setEventRevision((revision) => revision + 1);
      return { ok: true, data: undefined };
    },
    setEventName(name: string) {
      return commit({ ...stateRef.current, eventName: name.slice(0, 50) });
    },
    addMember(name: string): Result<void> {
      const current = stateRef.current;
      if (current.members.length >= MAX_MEMBERS) return failure('errors.memberLimit');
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
        return failure('errors.memberInUse');
      if (current.paidTransfers?.some((item) => item.fromId === id || item.toId === id))
        return failure('errors.memberInTransfer');
      return commit({ ...current, members: current.members.filter((m) => m.id !== id) });
    },
    /** sameRate は、同じ外貨のほかの支払いも、このレートで計算し直す */
    savePayment(input: PaymentInput, id?: string, sameRate = false): Result<void> {
      const current = stateRef.current;
      if (!id && current.payments.length >= MAX_PAYMENTS) return failure('errors.paymentLimit');
      const result = validatePayment(input, current.members, current.currency);
      if (!result.ok) return result;
      if (id && !current.payments.some((p) => p.id === id)) return failure('errors.paymentMissing');
      const saved = id
        ? current.payments.map((p) =>
            p.id === id ? { ...result.data, id, createdAt: p.createdAt } : p,
          )
        : [
            ...current.payments,
            { ...result.data, id: crypto.randomUUID(), createdAt: new Date().toISOString() },
          ];
      const { foreign } = result.data;
      if (!sameRate || !foreign) return commit({ ...current, payments: saved });
      const payments = [];
      for (const payment of saved) {
        const next =
          payment.id !== id && payment.foreign?.currency === foreign.currency
            ? withRate(payment, foreign.rate, current.currency ?? defaultCurrency)
            : payment;
        // 1件でも直せないものがあれば、どれも変えない
        if (!next || !validateAmount(next.amount, current.currency))
          return failure('errors.foreignInvalid');
        payments.push(next);
      }
      return commit({ ...current, payments });
    },
    /** まとめて追加する。1件でも登録できないものがあれば、どれも追加しない */
    savePayments(inputs: readonly PaymentInput[]): Result<{ ids: readonly string[] }> {
      const current = stateRef.current;
      if (current.payments.length + inputs.length > MAX_PAYMENTS)
        return failure('errors.paymentLimit');
      const added = [];
      for (const input of inputs) {
        const result = validatePayment(input, current.members, current.currency);
        if (!result.ok) return result;
        added.push({
          ...result.data,
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
        });
      }
      const saved = commit({ ...current, payments: [...current.payments, ...added] });
      return saved.ok ? { ok: true, data: { ids: added.map(({ id }) => id) } } : saved;
    },
    /** 記録済みの支払いに、後から加わった人を含める。取り消すときは included を false にする */
    includeMember(memberId: string, paymentIds: readonly string[], included = true) {
      const current = stateRef.current;
      return commit({
        ...current,
        payments: setParticipation(current, memberId, paymentIds, included),
      });
    },
    removePayment(id: string) {
      const payments = stateRef.current.payments.filter((p) => p.id !== id);
      return commit({
        ...stateRef.current,
        payments,
        // 支払いがなくなったら、送金済みの記録だけを残しても精算できない
        ...(payments.length || !stateRef.current.paidTransfers ? {} : { paidTransfers: [] }),
      });
    },
    setCurrency(currency: Currency): Result<void> {
      const current = stateRef.current;
      if (current.payments.length || current.room) return failure('errors.currencyLocked');
      return commit({ ...current, currency });
    },
    /** 送金済みにする。残りの送金がなくなったかを返す */
    markPaid(settlement: Settlement): Result<{ finished: boolean }> {
      const current = stateRef.current;
      const { pending } = settlementPlan(current);
      if (
        current.payments.some((payment) => payment.needsReview) ||
        !pending.some((item) => settlementKey(item) === settlementKey(settlement))
      )
        return failure('errors.transferChanged');
      const { fromId, toId, amount } = settlement;
      const saved = commit({
        ...current,
        paidTransfers: [
          ...(current.paidTransfers ?? []),
          { id: crypto.randomUUID(), fromId, toId, amount },
        ],
      });
      return saved.ok ? { ok: true, data: { finished: pending.length === 1 } } : saved;
    },
    undoPaid(index: number) {
      return commit({
        ...stateRef.current,
        paidTransfers: (stateRef.current.paidTransfers ?? []).filter((_, i) => i !== index),
      });
    },
    /** 支払いを消す。メンバーも消すときは、イベント名と通貨だけが残る */
    resetEvent(includeMembers: boolean): Result<void> {
      if (!isLoaded || loadBlocked) return failure('errors.notLoaded');
      // Persist before clearing the workspace. A new stamp invalidates old drafts
      // even if sessionStorage cannot be updated after the confirmed reset.
      return replaceEvent({
        ...stateRef.current,
        ...(includeMembers ? { members: [] } : {}),
        payments: [],
        paypayLinks: [],
        ...(stateRef.current.paypayReceivers ? { paypayReceivers: [] } : {}),
        paidTransfers: [],
      });
    },
    /** 共有を始める前に、送金済みの印を端末どうしで見分けられるようにする */
    prepareSharing(): Result<SharedEvent> {
      const current = stateRef.current;
      const prepared = commit({
        ...current,
        paidTransfers: (current.paidTransfers ?? []).map((item) => ({
          ...item,
          id: item.id ?? crypto.randomUUID(),
        })),
      });
      return prepared.ok ? { ok: true, data: toShared(stateRef.current) } : prepared;
    },
    /** いまのイベントを、共有しているイベントとして扱い始める */
    beginSharing: (room: string): Result<void> => commit({ ...stateRef.current, room }),
    /** 共有をやめて、この端末だけの記録に戻す。内容は残す */
    endSharing(): Result<void> {
      const { room, ...rest } = stateRef.current;
      if (room) forgetBase(room);
      return commit(rest);
    },
    /** ほかの人の変更を取り入れる。入力中の下書きには触れない */
    applyShared(room: string, event: SharedEvent): boolean {
      const current = stateRef.current;
      if (current.room !== room) return false;
      if (sameShared(current, event)) return true;
      return commit({ ...current, ...toShared(event) }).ok && rawRef.current === readRaw();
    },
    /** 共有リンクのイベントを開く。前に開いたことがあれば、その記録の続きにする */
    openShared(room: string, { revision, event }: Base): Result<void> {
      if (stateRef.current.room === room) return { ok: true, data: undefined };
      const archive = readArchive();
      if (!archive.ok) return archive;
      const known = archive.data.find((entry) => toArchivedEvent(entry).state?.room === room);
      if (known) return switchEvent(toArchivedEvent(known).state!, known.id);
      const opened = switchEvent({
        ...toShared(event),
        room,
        lastUpdated: new Date().toISOString(),
      });
      if (opened.ok) writeBase(room, { revision, event });
      return opened;
    },
    startEvent: (keepMembers: boolean) => switchEvent(nextEvent(stateRef.current, keepMembers)),
    openEvent(id: string): Result<void> {
      const archive = readArchive();
      if (!archive.ok) return archive;
      const entry = archive.data.find((event) => event.id === id);
      const state = entry && toArchivedEvent(entry).state;
      if (!state) return failure('errors.eventMissing');
      return switchEvent(state, id);
    },
    deleteEvent(id: string): Result<void> {
      const archive = readArchive();
      if (!archive.ok) return archive;
      return saveArchive(archive.data.filter((event) => event.id !== id));
    },
    /** 受け取る人の PayPay のリンクを登録する。貼り付けた文のままでよい。null のときは消す */
    setPayPayReceiver(memberId: string, input: string | null): Result<void> {
      const current = stateRef.current;
      if (!current.members.some(({ id }) => id === memberId))
        return failure('errors.transferChanged');
      const url = input === null ? null : findPayPayUrl(input);
      if (url && !url.ok) return url;
      return commit({
        ...current,
        // 送金ごとの古いリンクが残ると、新しく登録したリンクより優先されてしまう
        paypayLinks: (current.paypayLinks ?? []).filter(({ toId }) => toId !== memberId),
        paypayReceivers: [
          ...(current.paypayReceivers ?? []).filter((item) => item.memberId !== memberId),
          ...(url ? [{ memberId, url: url.data }] : []),
        ],
      });
    },
    preparePayPayHandoff(settlement: Settlement, url: string): boolean {
      const current = stateRef.current;
      const pending = settlementPlan(current).pending.some(
        (item) => settlementKey(item) === settlementKey(settlement),
      );
      if (
        !pending ||
        current.payments.some((payment) => payment.needsReview) ||
        payPayUrlFor(current, settlement) !== url ||
        !validatePayPayUrl(url).ok ||
        loadBlocked ||
        !isLoaded
      )
        return false;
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
          return failure('errors.storageUnavailable');
        }
      }
      // 古い内容で、共有しているほかの人の記録を上書きしない。読み込んだものは端末だけの記録にする
      return replaceEvent(
        { ...result.data, room: undefined },
        expectedRaw,
        loadBlocked ? notice('notices.recoveredFromFile') : null,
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
