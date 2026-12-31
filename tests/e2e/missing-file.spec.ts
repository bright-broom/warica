import { createServer, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { expect, test } from '@playwright/test';

// 新しい版への切り替わりの途中に、画面の部品を1つだけ受け取れない状況を作る
const part = /\/_next\/static\/chunks\/main-app-[^/]+\.js$/;
test.use({ serviceWorkers: 'block' });

/**
 * 本物のサイトの手前に立ち、部品の要求が missing 回になるまで、保存期間の長い404を返す。
 * page.route は使わない。Playwright がブラウザの保存を止めるので、保存された404から直ることを確かめられない
 */
async function siteMissingPart(origin: string, missing: number) {
  const seen = { requests: 0 };
  const server: Server = createServer((request, response) => {
    void (async () => {
      if (part.test(request.url!) && ++seen.requests <= missing) {
        response.writeHead(404, {
          'content-type': 'text/html',
          'cache-control': 'public, max-age=31536000, immutable',
        });
        response.end('Not found');
        return;
      }
      const answer = await fetch(new URL(request.url!, origin));
      const headers = Object.fromEntries(answer.headers);
      delete headers['content-encoding'];
      delete headers['content-length'];
      delete headers['transfer-encoding'];
      response.writeHead(answer.status, headers);
      response.end(Buffer.from(await answer.arrayBuffer()));
    })().catch(() => response.destroy());
  });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address() as AddressInfo;
  return {
    seen,
    url: `http://127.0.0.1:${port}/`,
    close: () => {
      server.closeAllConnections();
      server.close();
    },
  };
}

test('a page recovers when the browser has stored that a file is missing', async ({
  page,
  baseURL,
}) => {
  const site = await siteMissingPart(baseURL!, 1);
  try {
    await page.goto(site.url);
    // 画面が動いていることを、操作して確かめる
    await page.getByRole('link', { name: '支払いを記録する', exact: true }).click();
    await expect(page).toHaveURL(/\/payments$/);
    expect(site.seen.requests).toBe(2);
  } finally {
    site.close();
  }
});

test('a page does not reload forever when a file stays missing', async ({ page, baseURL }) => {
  test.setTimeout(60_000);
  const site = await siteMissingPart(baseURL!, Infinity);
  try {
    let loads = 0;
    page.on('load', () => (loads += 1));
    await page.goto(site.url);
    await expect.poll(() => loads, { timeout: 40_000 }).toBe(4);
    await page.waitForTimeout(5_000);
    expect(loads).toBe(4);
  } finally {
    site.close();
  }
});
