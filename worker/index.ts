import { DurableObject } from 'cloudflare:workers';
import { networkOf } from './network';

/*
 * 「みんなで記録」の置き場所。内容は端末で暗号化してから届くため、ここでは読めない。
 * 1つの共有イベントを1つの Room が持ち、版番号が合うときだけ書き換える。
 * 合わないときは端末が最新を読み直し、自分の変更を重ねてから送り直す。
 */
interface RateLimit {
  limit(options: { key: string }): Promise<{ success: boolean }>;
}
interface Env {
  ASSETS: Fetcher;
  ROOMS: DurableObjectNamespace<Room>;
  CREATE_LIMIT?: RateLimit;
  REQUEST_LIMIT?: RateLimit;
  LARGE_LIMIT?: RateLimit;
}

/** 保存できる大きさ。SQLite 版の Durable Object は1件2MBまで */
const MAX_BODY = 1_900_000;
/** これより大きい書き込みは、回数を別に絞る。ふつうのイベントは数十KBに収まる */
const LARGE_BODY = 128_000;
/** 最後の更新から消すまでの期間 */
const LIFETIME = 90 * 24 * 60 * 60 * 1000;
const MAX_LISTENERS = 200;
const REVISION = 'Room-Revision';

const headers = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE',
  'Access-Control-Allow-Headers': `Authorization, Content-Type, ${REVISION}`,
  'Access-Control-Expose-Headers': REVISION,
  'Access-Control-Max-Age': '86400',
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
  // public/_headers は画面にしか付かないので、ここでも付ける
  'Strict-Transport-Security': 'max-age=63072000; includeSubDomains',
  'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
};
const reply = (status: number, body: BodyInit | null = null, revision?: number) =>
  new Response(body, {
    status,
    headers: {
      ...headers,
      ...(body ? { 'Content-Type': 'application/octet-stream' } : {}),
      ...(revision ? { [REVISION]: String(revision) } : {}),
    },
  });

async function sha256(text: string): Promise<string> {
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(hash), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

/** 上限を超えた時点で読むのをやめる。長さを知らせずに送られても、全部をメモリに載せない */
async function readBody(request: Request): Promise<ArrayBuffer | null> {
  const chunks: Uint8Array[] = [];
  let size = 0;
  for await (const chunk of request.body ?? []) {
    size += chunk.byteLength;
    if (size > MAX_BODY) return null;
    chunks.push(chunk);
  }
  const body = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return body.buffer;
}

type Stored = { revision: number; body: ArrayBuffer };

export class Room extends DurableObject<Env> {
  private save(revision: number, body: ArrayBuffer) {
    // 2つの書き込みは、まとめて確定する
    void this.ctx.storage.put<Stored>('event', { revision, body });
    void this.ctx.storage.setAlarm(Date.now() + LIFETIME);
  }
  private tell(text: string) {
    for (const socket of this.ctx.getWebSockets()) {
      try {
        socket.send(text);
      } catch {
        /* 切れた相手は、つなぎ直したときに読み直す */
      }
    }
  }
  async read() {
    return (await this.ctx.storage.get<Stored>('event')) ?? null;
  }
  async create(body: ArrayBuffer) {
    if (await this.read()) return null;
    this.save(1, body);
    return 1;
  }
  async write(expected: number, body: ArrayBuffer): Promise<number | 'missing' | 'conflict'> {
    const current = await this.read();
    if (!current) return 'missing';
    if (current.revision !== expected) return 'conflict';
    const revision = expected + 1;
    this.save(revision, body);
    this.tell(String(revision));
    return revision;
  }
  async remove() {
    await this.ctx.storage.deleteAlarm();
    await this.ctx.storage.deleteAll();
    this.tell('gone');
    for (const socket of this.ctx.getWebSockets()) socket.close(1000, 'gone');
  }
  async alarm() {
    await this.remove();
  }
  /** 変更があったことだけを伝える。内容は流さない */
  async fetch(): Promise<Response> {
    if (!(await this.read())) return new Response(null, { status: 404 });
    if (this.ctx.getWebSockets().length >= MAX_LISTENERS)
      return new Response(null, { status: 429 });
    const { 0: client, 1: server } = new WebSocketPair();
    this.ctx.acceptWebSocket(server);
    return new Response(null, { status: 101, webSocket: client });
  }
  /** 端末からの連絡は受け取らない。送り続けて負荷をかけられないよう、届いたら切る */
  async webSocketMessage(socket: WebSocket) {
    socket.close(1008, 'read only');
  }
  async webSocketClose(socket: WebSocket) {
    socket.close();
  }
}

async function handle(request: Request, env: Env): Promise<Response> {
  if (request.method === 'OPTIONS') return reply(204);
  const [, id, live] =
    new URL(request.url).pathname.match(/^\/api\/rooms\/([0-9a-f]{64})(\/live)?$/) ?? [];
  if (!id) return reply(404);
  const key = networkOf(request.headers.get('CF-Connecting-IP'));
  if (env.REQUEST_LIMIT && !(await env.REQUEST_LIMIT.limit({ key })).success) return reply(429);
  const room = env.ROOMS.get(env.ROOMS.idFromName(id));
  if (live)
    return request.headers.get('Upgrade') === 'websocket' ? room.fetch(request) : reply(426);

  // 番号は合言葉から作るので、合言葉を知らない人の番号だけの問い合わせは通さない
  const token = request.headers.get('Authorization')?.match(/^Bearer ([\w-]{43})$/)?.[1];
  if (!token || (await sha256(token)) !== id) return reply(403);

  if (request.method === 'GET') {
    const stored = await room.read();
    if (!stored) return reply(404);
    if (request.headers.get(REVISION) === String(stored.revision))
      return reply(204, null, stored.revision);
    return reply(200, stored.body, stored.revision);
  }
  if (request.method === 'DELETE') {
    await room.remove();
    return reply(204);
  }
  if (request.method !== 'POST' && request.method !== 'PUT') return reply(405);
  if (Number(request.headers.get('Content-Length')) > MAX_BODY) return reply(413);
  if (
    request.method === 'POST' &&
    env.CREATE_LIMIT &&
    !(await env.CREATE_LIMIT.limit({ key })).success
  )
    return reply(429);
  const body = await readBody(request);
  if (!body) return reply(413);
  if (!body.byteLength) return reply(400);
  if (
    body.byteLength > LARGE_BODY &&
    env.LARGE_LIMIT &&
    !(await env.LARGE_LIMIT.limit({ key })).success
  )
    return reply(429);
  if (request.method === 'POST') {
    const revision = await room.create(body);
    return revision ? reply(201, null, revision) : reply(409);
  }
  const expected = Number(request.headers.get(REVISION));
  if (!Number.isSafeInteger(expected) || expected < 1) return reply(400);
  const result = await room.write(expected, body);
  if (result === 'missing') return reply(404);
  if (result === 'conflict') return reply(409);
  return reply(200, null, result);
}

export default {
  async fetch(request, env) {
    if (!new URL(request.url).pathname.startsWith('/api/')) return env.ASSETS.fetch(request);
    try {
      return await handle(request, env);
    } catch {
      return reply(503);
    }
  },
} satisfies ExportedHandler<Env>;
