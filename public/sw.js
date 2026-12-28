// インストールしたアプリとブラウザで、電波がないときも開けるようにする。
// 画面はいつも通信を先に試し、つながらないときだけ前に開いたものを出す。
// 名前に内容の印が付くファイル（/_next/static）は、保存したものを使う。
// 「みんなで記録」の通信（/api/）には触らない。仕組みを変えたら VERSION を上げる。
const VERSION = 'v1';
const PAGES = `pages-${VERSION}`;
const FILES = `files-${VERSION}`;
const MAX_FILES = 300;
const START = ['/', '/payments', '/result', '/events'];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  // 1つ取れなくても、ほかの保存と更新は止めない
  event.waitUntil(
    caches.open(PAGES).then((cache) => Promise.allSettled(START.map((path) => cache.add(path)))),
  );
});
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((key) => key !== PAGES && key !== FILES).map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

const canKeep = (response) => response.ok && response.type === 'basic' && !response.redirected;

async function networkFirst(request) {
  const cache = await caches.open(PAGES);
  try {
    const response = await fetch(request);
    if (canKeep(response)) await cache.put(request, response.clone());
    return response;
  } catch (error) {
    const saved = await cache.match(request, { ignoreSearch: true });
    if (saved) return saved;
    throw error;
  }
}
async function savedFirst(request) {
  const cache = await caches.open(FILES);
  const saved = await cache.match(request);
  if (saved) return saved;
  const response = await fetch(request);
  if (canKeep(response)) {
    await cache.put(request, response.clone());
    const keys = await cache.keys();
    await Promise.all(
      keys.slice(0, Math.max(0, keys.length - MAX_FILES)).map((key) => cache.delete(key)),
    );
  }
  return response;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/')) return;
  if (url.pathname.startsWith('/_next/static/')) event.respondWith(savedFirst(request));
  else if (request.mode === 'navigate' || url.pathname.endsWith('.txt'))
    event.respondWith(networkFirst(request));
});
