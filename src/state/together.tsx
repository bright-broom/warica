'use client';
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import type { Result } from '@/lib/domain/types';
import { failure } from '@/i18n/error';
import { readBase, writeBase } from '@/lib/together/base';
import { mergeShared, sameShared, toShared } from '@/lib/together/merge';
import {
  createRoom,
  deriveKeys,
  listenRoom,
  newSecret,
  readRoom,
  removeRoom,
  writeRoom,
  type RoomKeys,
} from '@/lib/together/room';
import { useWarikanStore } from './warikan-store';

/** off：共有していない、failed：大きすぎる・内容を確認できない */
type TogetherStatus = 'off' | 'syncing' | 'synced' | 'offline' | 'failed';

const TYPING_DELAY = 500;
const MAX_ATTEMPTS = 8;
/** 知らせの接続が使えない環境でも、この間隔では確かめる */
const POLL = 30_000;
const MAX_RETRY = 60_000;
const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** 同じブラウザの2つのタブが、同時にそろえようとしないようにする */
const exclusively = <T,>(run: () => Promise<T>): Promise<T> =>
  navigator.locks ? (navigator.locks.request('warica-together', run) as Promise<T>) : run();

function useSync() {
  const store = useWarikanStore();
  const latest = useRef(store);
  latest.current = store;
  const { room } = store.state;
  const [status, setStatus] = useState<TogetherStatus>('off');
  const [ended, setEnded] = useState(false);
  const request = useRef<(delay: number) => void>(() => {});

  useEffect(() => {
    if (!room) {
      setStatus('off');
      return;
    }
    let active = true;
    let keys: RoomKeys | undefined;
    let socket: WebSocket | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let due = 0;
    let running = false;
    let again = false;
    let failures = 0;
    /** 知らせの接続がすぐ切れた回数。使えない環境で、つなぎ直しを繰り返さない */
    let drops = 0;
    setEnded(false);
    setStatus('syncing');

    /** 1往復：読む → 自分の変更を重ねる → 書く。先を越されたら読み直す */
    async function exchange(secret: string, keys: RoomKeys): Promise<TogetherStatus | 'gone'> {
      const here = () => active && latest.current.getCurrentState().room === secret;
      for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
        const base = readBase(secret);
        const answer = await readRoom(keys, base?.revision);
        if (!here()) return 'off';
        if (!answer.ok) {
          if (answer.problem === 'gone') return 'gone';
          return answer.problem === 'rejected' ? 'failed' : 'offline';
        }
        const { revision } = answer.data;
        const remote = answer.data.event ?? base!.event;
        const local = toShared(latest.current.getCurrentState());
        const merged = mergeShared(base?.event, local, remote);
        // 記録を書いてから、そろえた印を書く。逆にすると、途中で止まったときに相手の変更を消してしまう
        if (sameShared(merged, remote)) {
          if (!latest.current.applyShared(secret, merged)) return 'failed';
          if (base?.revision !== revision) writeBase(secret, { revision, event: remote });
          return 'synced';
        }
        const written = await writeRoom(keys, revision, merged);
        if (!here()) return 'off';
        if (written.ok) {
          // 送っている間に入力した分を、もう一度重ねる
          const now = toShared(latest.current.getCurrentState());
          const next = mergeShared(local, now, merged);
          if (!latest.current.applyShared(secret, next)) return 'failed';
          writeBase(secret, { revision: written.data, event: merged });
          if (!sameShared(next, merged)) again = true;
          return 'synced';
        }
        if (written.problem === 'gone') return 'gone';
        if (written.problem !== 'conflict')
          return written.problem === 'rejected' ? 'failed' : 'offline';
        await pause(Math.random() * 200 * (attempt + 1));
        if (!here()) return 'off';
      }
      return 'offline';
    }

    function listen() {
      if (!keys || !active || socket) return;
      const current = listenRoom(keys);
      socket = current;
      current.onopen = () => schedule(0);
      const opened = Date.now();
      current.onmessage = () => schedule(0);
      current.onclose = () => {
        drops = Date.now() - opened > MAX_RETRY ? 0 : drops + 1;
        if (socket === current) socket = undefined;
        schedule(wait(), false);
      };
    }
    const wait = () => Math.min(MAX_RETRY, 2000 * 2 ** Math.min(Math.max(failures, drops), 5));

    async function run(secret: string) {
      timer = undefined;
      if (!active) return;
      if (running) {
        again = true;
        return;
      }
      running = true;
      again = false;
      let result: TogetherStatus | 'gone';
      try {
        keys ??= await deriveKeys(secret);
        const ready = keys;
        result = await exclusively(() => exchange(secret, ready));
      } catch {
        result = 'offline';
      }
      running = false;
      if (!active) return;
      if (result === 'gone') {
        setEnded(true);
        latest.current.endSharing();
        return;
      }
      if (result === 'off') return;
      setStatus(result);
      failures = result === 'offline' ? failures + 1 : 0;
      if (result !== 'offline') listen();
      if (again) schedule(0);
      // 見ていない間は確かめない。画面に戻ったときに、すぐ読み直す
      else if (document.visibilityState === 'visible')
        schedule(result === 'offline' ? wait() : POLL, false);
    }
    /** replace が false のときは、先に決まっている予定のほうが早ければ変えない */
    function schedule(delay: number, replace = true) {
      const at = Date.now() + delay;
      if (!active || (timer && !replace && due <= at)) return;
      clearTimeout(timer);
      due = at;
      timer = setTimeout(() => void run(room!), delay);
    }
    request.current = schedule;
    const wake = () => {
      failures = drops = 0;
      if (document.visibilityState === 'visible') schedule(0);
    };
    schedule(0);
    window.addEventListener('online', wake);
    window.addEventListener('focus', wake);
    document.addEventListener('visibilitychange', wake);
    return () => {
      active = false;
      request.current = () => {};
      clearTimeout(timer);
      socket?.close();
      window.removeEventListener('online', wake);
      window.removeEventListener('focus', wake);
      document.removeEventListener('visibilitychange', wake);
    };
  }, [room]);

  // 別のイベントに切り替えたら、終了の知らせを消す
  useEffect(() => setEnded(false), [store.eventRevision]);

  // 入力が落ち着いてから送る
  const { eventName, members, payments, paidTransfers } = store.state;
  useEffect(() => request.current(TYPING_DELAY), [eventName, members, payments, paidTransfers]);

  return {
    room,
    status,
    /** ほかの人が終えたか、期限が切れて、共有が終わった直後か */
    ended,
    async start(): Promise<Result<string>> {
      const prepared = store.prepareSharing();
      if (!prepared.ok) return prepared;
      const secret = newSecret();
      const event = prepared.data;
      const created = await createRoom(await deriveKeys(secret), event);
      if (!created.ok)
        return failure(
          created.problem === 'rejected' ? 'together.failed' : 'together.connectionError',
        );
      // 作っている間に入力した分は、最初の同期で送る
      writeBase(secret, { revision: created.data, event });
      const started = latest.current.beginSharing(secret);
      return started.ok ? { ok: true, data: secret } : started;
    },
    leave: () => store.endSharing(),
    async stop(): Promise<Result<void>> {
      if (!room) return { ok: true, data: undefined };
      const removed = await removeRoom(await deriveKeys(room));
      if (!removed.ok && removed.problem !== 'gone') return failure('together.connectionError');
      return latest.current.endSharing();
    },
  };
}

const TogetherContext = createContext<ReturnType<typeof useSync> | null>(null);
export function TogetherProvider({ children }: { children: ReactNode }) {
  const value = useSync();
  return <TogetherContext.Provider value={value}>{children}</TogetherContext.Provider>;
}
export function useTogether() {
  const value = useContext(TogetherContext);
  if (!value) throw new Error('TogetherProvider is required');
  return value;
}
