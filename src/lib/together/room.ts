import { site } from '@/config/site';
import { isNativeApp } from '@/lib/platform';
import { parseState, serializeState } from '@/lib/persistence/storage';
import { toShared, type SharedEvent } from './merge';

/*
 * 共有イベントの読み書き。リンクに入れる合言葉（secret）から、暗号の鍵とサーバーに見せる札を別々に作る。
 * サーバーに渡すのは札と暗号文だけで、合言葉と鍵は端末の外に出さない。
 */
const encoder = new TextEncoder();
const toBase64Url = (bytes: Uint8Array) =>
  btoa(String.fromCharCode(...bytes))
    .replaceAll('+', '-')
    .replaceAll('/', '_')
    .replaceAll('=', '');

export const newSecret = () => toBase64Url(crypto.getRandomValues(new Uint8Array(16)));

export interface RoomKeys {
  readonly id: string;
  readonly token: string;
  readonly key: CryptoKey;
}
export async function deriveKeys(secret: string): Promise<RoomKeys> {
  const source = await crypto.subtle.importKey('raw', encoder.encode(secret), 'HKDF', false, [
    'deriveBits',
    'deriveKey',
  ]);
  const purpose = (info: string) => ({
    name: 'HKDF',
    hash: 'SHA-256',
    salt: encoder.encode('warica-together-v1'),
    info: encoder.encode(info),
  });
  const token = toBase64Url(
    new Uint8Array(await crypto.subtle.deriveBits(purpose('token'), source, 256)),
  );
  const key = await crypto.subtle.deriveKey(
    purpose('content'),
    source,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt'],
  );
  const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', encoder.encode(token)));
  const id = Array.from(hash, (byte) => byte.toString(16).padStart(2, '0')).join('');
  return { id, token, key };
}

const IV = 12;
export async function seal(key: CryptoKey, event: SharedEvent): Promise<Uint8Array<ArrayBuffer>> {
  const iv = crypto.getRandomValues(new Uint8Array(IV));
  const text = encoder.encode(JSON.stringify({ version: 1, event: toShared(event) }));
  const sealed = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, text));
  const bytes = new Uint8Array(IV + sealed.length);
  bytes.set(iv);
  bytes.set(sealed, IV);
  return bytes;
}

/** リンクを知る人は誰でも書けるので、端末の記録と同じ検査をすべて通してから使う */
export function checkShared(event: SharedEvent): SharedEvent | null {
  const parsed = parseState(
    serializeState({ ...toShared(event), lastUpdated: new Date(0).toISOString() }),
  );
  return parsed.ok ? toShared(parsed.data) : null;
}
export async function open(key: CryptoKey, bytes: ArrayBuffer): Promise<SharedEvent | null> {
  try {
    const text = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: bytes.slice(0, IV) },
      key,
      bytes.slice(IV),
    );
    const value = JSON.parse(new TextDecoder().decode(text)) as {
      version?: unknown;
      event?: SharedEvent;
    } | null;
    return value?.version === 1 && value.event ? checkShared(value.event) : null;
  } catch {
    return null;
  }
}

/** gone：終了・期限切れ、conflict：先にほかの人が書いた、rejected：大きすぎる・読めない、offline：後で試す */
export type RoomProblem = 'gone' | 'conflict' | 'rejected' | 'offline';
type Answer<T> = { ok: true; data: T } | { ok: false; problem: RoomProblem };
const problem = (problem: RoomProblem) => ({ ok: false, problem }) as const;

const REVISION = 'Room-Revision';
const TIMEOUT = 15_000;
/** アプリの画面は端末の中から出しているので、公開しているサイトへつなぐ */
export const origin = () => (isNativeApp() ? site.origin : window.location.origin);
const address = ({ id }: RoomKeys) => `${origin()}/api/rooms/${id}`;

async function call(
  method: 'GET' | 'POST' | 'PUT' | 'DELETE',
  keys: RoomKeys,
  options: { revision?: number; body?: BodyInit } = {},
): Promise<Answer<Response>> {
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), TIMEOUT);
  try {
    const response = await fetch(address(keys), {
      method,
      body: options.body,
      signal: abort.signal,
      cache: 'no-store',
      headers: {
        Authorization: `Bearer ${keys.token}`,
        ...(options.revision ? { [REVISION]: String(options.revision) } : {}),
      },
    });
    if (response.ok) return { ok: true, data: response };
    if (response.status === 404) return problem('gone');
    if (response.status === 409) return problem('conflict');
    return problem([400, 403, 413].includes(response.status) ? 'rejected' : 'offline');
  } catch {
    return problem('offline');
  } finally {
    clearTimeout(timer);
  }
}
const revisionOf = (response: Response) => Number(response.headers.get(REVISION));

export async function createRoom(keys: RoomKeys, event: SharedEvent): Promise<Answer<number>> {
  const answer = await call('POST', keys, { body: await seal(keys.key, event) });
  return answer.ok ? { ok: true, data: revisionOf(answer.data) } : answer;
}
/** 手元の版から変わっていないときは event が null */
export async function readRoom(
  keys: RoomKeys,
  revision?: number,
): Promise<Answer<{ revision: number; event: SharedEvent | null }>> {
  const answer = await call('GET', keys, { revision });
  if (!answer.ok) return answer;
  if (answer.data.status === 204) return { ok: true, data: { revision: revision!, event: null } };
  try {
    const event = await open(keys.key, await answer.data.arrayBuffer());
    const latest = revisionOf(answer.data);
    return event && latest ? { ok: true, data: { revision: latest, event } } : problem('rejected');
  } catch {
    return problem('offline');
  }
}
export async function writeRoom(
  keys: RoomKeys,
  revision: number,
  event: SharedEvent,
): Promise<Answer<number>> {
  const answer = await call('PUT', keys, { revision, body: await seal(keys.key, event) });
  return answer.ok ? { ok: true, data: revisionOf(answer.data) } : answer;
}
export async function removeRoom(keys: RoomKeys): Promise<Answer<void>> {
  const answer = await call('DELETE', keys);
  return answer.ok ? { ok: true, data: undefined } : answer;
}
export const listenRoom = (keys: RoomKeys) =>
  new WebSocket(`${address(keys).replace(/^http/, 'ws')}/live`);
