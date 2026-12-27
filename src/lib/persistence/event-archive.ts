import { emptyState, initialState, type Result, type WarikanState } from '../domain/types';
import { parseState, serializeState, type StoragePort } from './storage';

/*
 * 保存したイベント。開いているイベントは今までどおり STORAGE_KEY に置き、それ以外をここに置く。
 * 1件ずつ通常の保存形式（検証用の値つき）のまま持ち、読めない1件がほかのイベントを巻き込まないようにする。
 */
export const ARCHIVE_KEY = 'warica-events-v1';
export const MAX_ARCHIVED_EVENTS = 200;

export interface ArchiveEntry {
  readonly id: string;
  readonly savedAt: string;
  readonly raw: string;
}
export interface ArchivedEvent {
  readonly id: string;
  readonly savedAt: string;
  /** 内容を確かめられないときは null。勝手に消さず、画面で知らせる */
  readonly state: WarikanState | null;
}

const UNREADABLE = '保存したイベントの一覧を読み込めません。元のデータは変更していません。';

export function parseArchive(raw: string | null): Result<readonly ArchiveEntry[]> {
  if (raw === null) return { ok: true, data: [] };
  try {
    const value = JSON.parse(raw) as { version?: unknown; events?: unknown } | null;
    if (value?.version !== 1 || !Array.isArray(value.events)) throw new Error(UNREADABLE);
    const ids = new Set<string>();
    const events = value.events.map((item: unknown): ArchiveEntry => {
      const { id, savedAt, raw } = (item ?? {}) as Record<string, unknown>;
      if (
        typeof id !== 'string' ||
        !id ||
        ids.has(id) ||
        typeof savedAt !== 'string' ||
        !Number.isFinite(Date.parse(savedAt)) ||
        typeof raw !== 'string'
      )
        throw new Error(UNREADABLE);
      ids.add(id);
      return { id, savedAt, raw };
    });
    return { ok: true, data: events };
  } catch {
    return { ok: false, error: UNREADABLE };
  }
}

export function readArchive(storage?: StoragePort): Result<readonly ArchiveEntry[]> {
  try {
    return parseArchive((storage ?? window.localStorage).getItem(ARCHIVE_KEY));
  } catch {
    return { ok: false, error: UNREADABLE };
  }
}

export function writeArchive(
  events: readonly ArchiveEntry[],
  storage?: StoragePort,
): Result<string> {
  if (events.length > MAX_ARCHIVED_EVENTS)
    return {
      ok: false,
      error: `保存できるイベントは${MAX_ARCHIVED_EVENTS}件までです。不要なイベントを削除してください。`,
    };
  const raw = JSON.stringify({ version: 1, events });
  try {
    (storage ?? window.localStorage).setItem(ARCHIVE_KEY, raw);
    return { ok: true, data: raw };
  } catch {
    return {
      ok: false,
      error:
        '保存容量が足りないため、イベントを保存できませんでした。内容は変わっていません。不要なイベントを削除してください。',
    };
  }
}

export const toArchivedEvent = ({ id, savedAt, raw }: ArchiveEntry): ArchivedEvent => {
  const parsed = parseState(raw);
  return { id, savedAt, state: parsed.ok ? parsed.data : null };
};

export const toEntry = (state: WarikanState, now = new Date()): ArchiveEntry => ({
  id: crypto.randomUUID(),
  savedAt: now.toISOString(),
  raw: serializeState(state),
});

/** 残す内容があるか。初回の見本と、前のメンバーを引き継いだだけの新しいイベントは残さない。 */
export function worthKeeping(state: WarikanState, archived: readonly ArchivedEvent[]): boolean {
  if (state.payments.length) return true;
  if (state.lastUpdated === initialState().lastUpdated) return false;
  if (state.eventName.trim()) return state.members.length > 0;
  const known = new Set(archived.flatMap((event) => event.state?.members.map((m) => m.id) ?? []));
  return state.members.some((member) => !known.has(member.id));
}

export const nextEvent = (current: WarikanState, keepMembers: boolean): WarikanState => ({
  ...emptyState(),
  members: keepMembers ? current.members : [],
});
