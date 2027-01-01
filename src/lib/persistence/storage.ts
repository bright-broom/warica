import { failure, notice, type Notice } from '@/i18n/error';
import { defaultCurrency, isCurrency, maxAmount } from '../domain/currency';
import type { MessageKey } from '@/i18n/types';
import { isSecret } from '../together/secret';
import { parsePayPayLinks, parsePayPayReceivers } from '../domain/paypay';
import {
  initialState,
  type Foreign,
  type PaidTransfer,
  type Payment,
  type Result,
  type Split,
  type WarikanState,
} from '../domain/types';
import {
  MAX_MEMBERS,
  MAX_PAYMENTS,
  validPaidTransfers,
  validateMemberName,
  validatePayment,
} from '../domain/validation';

// Keep the existing keys so that existing browser data can be migrated.
export const STORAGE_KEY = 'warican-app-data-v2';
export const BACKUP_KEY = 'warican-backup-v2';
export const MAX_FILE_SIZE = 2 * 1024 * 1024;
export type StoragePort = Pick<Storage, 'getItem' | 'setItem'>;
type SaveResult =
  | { ok: true; data: string }
  | { ok: false; error: Notice; code: 'conflict' | 'invalid' | 'unavailable' };
const object = (value: unknown): value is Record<string, unknown> =>
  !!value && typeof value === 'object' && !Array.isArray(value);
const validId = (value: unknown): value is string =>
  typeof value === 'string' && value.length > 0 && value.length <= 100;
const validDate = (value: unknown): value is string =>
  typeof value === 'string' && Number.isFinite(Date.parse(value));

function checksum(data: unknown): string {
  const text = JSON.stringify(data);
  let hash = 0;
  for (let i = 0; i < text.length; i++) hash = ((hash << 5) - hash + text.charCodeAt(i)) | 0;
  return Math.abs(hash).toString(16);
}

/** 画面に出す理由を持つエラー。文ではなく項目名で伝える */
class Rejected extends Error {
  constructor(readonly reason: Notice) {
    super(reason.key);
  }
}
const reject = (key: MessageKey) => new Rejected(notice(key));
function accepted<T>(result: Result<T>): T {
  if (!result.ok) throw new Rejected(result.error);
  return result.data;
}

/**
 * 通貨・割り方・送金済みのいずれかを使った記録は 3.2.0 にする。これらを知らない古い版が、
 * 円の均等割りとして読んで誤った額を出さないよう、読み込みの時点で止めるため。
 * 外貨の情報は、知らない版が読み落としても金額は正しいので、番号を変えない。
 */
const versionOf = (state: WarikanState) =>
  state.currency || state.paidTransfers?.length || state.payments.some((p) => p.split)
    ? '3.2.0'
    : '3.1.0';

export function serializeState(state: WarikanState): string {
  return JSON.stringify(
    {
      metadata: { version: versionOf(state), timestamp: Date.now(), checksum: checksum(state) },
      data: state,
    },
    null,
    2,
  );
}

const validSplitShape = (value: unknown): value is Split =>
  object(value) &&
  (value.type === 'ratio' || value.type === 'amount') &&
  Array.isArray(value.values) &&
  value.values.every((item) => typeof item === 'number');

const validForeignShape = (value: unknown): value is Foreign =>
  object(value) &&
  isCurrency(value.currency) &&
  typeof value.amount === 'number' &&
  typeof value.rate === 'string' &&
  (value.values === undefined ||
    (Array.isArray(value.values) && value.values.every((item) => typeof item === 'number')));

function parsePaidTransfers(
  value: unknown,
  members: WarikanState['members'],
  currency: NonNullable<WarikanState['currency']>,
): readonly PaidTransfer[] {
  if (
    !Array.isArray(value) ||
    !value.every(object) ||
    !validPaidTransfers(
      value as unknown as PaidTransfer[],
      members,
      maxAmount(currency) * MAX_PAYMENTS,
    )
  )
    throw reject('errors.dataInvalid');
  return (value as unknown as PaidTransfer[]).map(({ id, fromId, toId, amount }) => ({
    ...(validId(id) ? { id } : {}),
    fromId,
    toId,
    amount,
  }));
}

/** Validate every field before accepting a local record or imported backup. */
export function parseState(raw: string): Result<WarikanState> {
  try {
    if (new Blob([raw]).size > MAX_FILE_SIZE) throw reject('errors.fileTooLarge');
    const container: unknown = JSON.parse(raw);
    if (!object(container) || !object(container.metadata) || !object(container.data))
      throw reject('errors.fileType');
    const { metadata, data } = container;
    if (
      !['2.0.0', '3.0.0', '3.1.0', '3.2.0'].includes(String(metadata.version)) ||
      !Number.isFinite(metadata.timestamp) ||
      metadata.checksum !== checksum(data)
    )
      throw reject('errors.fileIntegrity');
    if (
      typeof data.eventName !== 'string' ||
      data.eventName.length > 50 ||
      !Array.isArray(data.members) ||
      data.members.length > MAX_MEMBERS ||
      !Array.isArray(data.payments) ||
      data.payments.length > MAX_PAYMENTS ||
      !validDate(data.lastUpdated) ||
      (data.currency !== undefined && !isCurrency(data.currency))
    )
      throw reject('errors.dataInvalid');
    const currency = data.currency ?? defaultCurrency;
    const members: WarikanState['members'][number][] = [];
    const memberIds = new Set<string>();
    for (const item of data.members) {
      if (
        !object(item) ||
        !validId(item.id) ||
        typeof item.name !== 'string' ||
        memberIds.has(item.id)
      )
        throw reject('errors.dataInvalid');
      const result = validateMemberName(item.name, members);
      if (!result.ok) throw new Rejected(result.error);
      members.push({ id: item.id, name: result.data });
      memberIds.add(item.id);
    }
    const payments: Payment[] = [];
    const paymentIds = new Set<string>();
    for (const item of data.payments) {
      if (
        !object(item) ||
        !validId(item.id) ||
        paymentIds.has(item.id) ||
        !validId(item.payerId) ||
        typeof item.amount !== 'number' ||
        !validDate(item.createdAt) ||
        (item.memo !== undefined && typeof item.memo !== 'string') ||
        (item.needsReview !== undefined && typeof item.needsReview !== 'boolean') ||
        (item.split !== undefined && !validSplitShape(item.split)) ||
        (item.foreign !== undefined && !validForeignShape(item.foreign))
      )
        throw reject('errors.dataInvalid');
      const legacy = metadata.version === '2.0.0' && item.participantIds === undefined;
      const participantIds = legacy ? members.map((m) => m.id) : item.participantIds;
      if (!Array.isArray(participantIds) || !participantIds.every(validId))
        throw reject('errors.dataInvalid');
      const result = validatePayment(
        {
          payerId: item.payerId,
          amount: item.amount,
          memo: (item.memo as string) ?? '',
          participantIds,
          ...(item.split ? { split: item.split as Split } : {}),
          ...(item.foreign ? { foreign: item.foreign as Foreign } : {}),
        },
        members,
        currency,
      );
      if (!result.ok) throw new Rejected(result.error);
      payments.push({
        ...result.data,
        id: item.id,
        createdAt: item.createdAt,
        ...(legacy || item.needsReview ? { needsReview: true } : {}),
      });
      paymentIds.add(item.id);
    }
    const state: WarikanState = {
      eventName: data.eventName,
      members,
      payments,
      ...(data.currency !== undefined ? { currency } : {}),
      ...(data.paidTransfers !== undefined
        ? { paidTransfers: parsePaidTransfers(data.paidTransfers, members, currency) }
        : {}),
      ...(isSecret(data.room) ? { room: data.room } : {}),
      lastUpdated: data.lastUpdated,
    };
    const extra: Pick<WarikanState, 'paypayLinks' | 'paypayReceivers'> = {
      ...(data.paypayLinks !== undefined
        ? { paypayLinks: accepted(parsePayPayLinks(data.paypayLinks, state)) }
        : {}),
      ...(data.paypayReceivers !== undefined
        ? { paypayReceivers: accepted(parsePayPayReceivers(data.paypayReceivers, state)) }
        : {}),
    };
    return { ok: true, data: { ...state, ...extra } };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Rejected ? error.reason : notice('errors.fileUnreadable'),
    };
  }
}

export type LoadResult = Result<{ state: WarikanState; raw: string | null; recovered: boolean }>;
export function loadFromStorage(storage?: StoragePort): LoadResult {
  try {
    storage ??= window.localStorage;
    const raw = storage.getItem(STORAGE_KEY);
    if (raw !== null) {
      const parsed = parseState(raw);
      if (parsed.ok) return { ok: true, data: { state: parsed.data, raw, recovered: false } };
    }
    const backup = storage.getItem(BACKUP_KEY);
    if (backup !== null) {
      const parsed = parseState(backup);
      if (parsed.ok) return { ok: true, data: { state: parsed.data, raw, recovered: true } };
    }
    if (raw !== null || backup !== null) return failure('errors.storageUnreadable');
    return { ok: true, data: { state: initialState(), raw: null, recovered: false } };
  } catch {
    return failure('errors.storageUnavailable');
  }
}

/** 保存されている文字を、読み解かずにそのまま返す。本体がなければ控え。どちらもなければ null */
export function savedSnapshot(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? window.localStorage.getItem(BACKUP_KEY);
  } catch {
    return null;
  }
}

/** Compare before writing to avoid silently overwriting another tab's changes. */
export function saveToStorage(
  state: WarikanState,
  expectedRaw: string | null,
  storage?: StoragePort,
): SaveResult {
  try {
    storage ??= window.localStorage;
    const conflict = { ok: false, code: 'conflict', error: notice('errors.conflict') } as const;
    const previous = storage.getItem(STORAGE_KEY);
    if (previous !== expectedRaw) return conflict;
    const serialized = serializeState(state);
    const validated = parseState(serialized);
    if (!validated.ok) return { ...validated, code: 'invalid' };
    // Preserve the previous valid snapshot; never replace a good backup with corrupt data.
    if (previous !== null && parseState(previous).ok) {
      try {
        storage.setItem(BACKUP_KEY, previous);
      } catch {
        /* Main save can still succeed if storage is nearly full. */
      }
    }
    // 上の検査は、記録が多いと時間がかかる。その間に別のタブが保存していたら、上書きしない
    if (storage.getItem(STORAGE_KEY) !== expectedRaw) return conflict;
    storage.setItem(STORAGE_KEY, serialized);
    return { ok: true, data: serialized };
  } catch {
    return {
      ok: false,
      code: 'unavailable',
      error: notice('errors.saveUnavailable'),
    };
  }
}
