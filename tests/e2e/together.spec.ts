import { expect, test, type Browser, type Page } from '@playwright/test';
import jsQR from 'jsqr';
import { PNG } from 'pngjs';
import { BACKUP_KEY, serializeState, STORAGE_KEY } from '../../src/lib/persistence/storage';
import { deriveKeys, newSecret } from '../../src/lib/together/room';
import { expectAccessible, expectNoOverflow } from './support/checks';
import { captureClipboard, copiedText } from './support/clipboard';
import { addMembers, addPayment, amountField, memoField } from './support/screen';
import { savedEvent } from './support/storage';

/** 別々の端末として、保存領域を分けて開く */
async function device(browser: Browser): Promise<Page> {
  const context = await browser.newContext({ locale: 'ja-JP' });
  await context.addInitScript(() => {
    // 端末の共有画面がないブラウザとして始める。ある場合は個別のテストで差し替える
    Object.defineProperty(navigator, 'share', { configurable: true, value: undefined });
  });
  await captureClipboard(context);
  return context.newPage();
}
const status = (page: Page) => page.getByTestId('together-status');
const history = (page: Page) => page.getByRole('main');
async function share(page: Page): Promise<string> {
  await page.goto('/');
  await page.getByRole('button', { name: '共有を始める' }).click();
  await expect(status(page)).toHaveText('最新の内容です');
  await page.getByRole('button', { name: '参加リンクを送る' }).click();
  const read = () => copiedText(page);
  await expect.poll(read).toContain('/join#');
  return new URL((await read()).split('\n').at(-1)!).hash;
}
async function join(page: Page, hash: string) {
  await page.goto(`/join${hash}`);
  await page.getByRole('button', { name: '参加する' }).click();
  await expect(amountField(page)).toBeVisible();
}

test('two devices record one event together', async ({ browser }) => {
  const [a, b] = [await device(browser), await device(browser)];
  const hash = await share(a);
  await join(b, hash);
  await addPayment(b, '3000', '夕食');
  await a.goto('/payments');
  await expect(history(a)).toContainText('夕食');
  // 相手の画面を開いたままでも届く。入力中の内容は消えない
  await memoField(b).fill('入力の途中');
  await addPayment(a, '1200', 'タクシー');
  await expect(history(b)).toContainText('タクシー', { timeout: 10_000 });
  await expect(memoField(b)).toHaveValue('入力の途中');
  await b.goto('/result');
  await expect(b.getByTestId('transfer-list')).toContainText('¥2,100');
  await b.getByRole('button', { name: /送金済みにする/ }).click();
  await a.goto('/result');
  await expect(a.getByTestId('paid-list')).toContainText('¥2,100');
});

test('someone nearby joins by scanning the code on the screen', async ({ browser }) => {
  const [a, b] = [await device(browser), await device(browser)];
  const hash = await share(a);
  await a.getByRole('button', { name: '参加用QRコード' }).click();
  const code = a.getByRole('img', { name: '参加用QRコード' });
  await expect(code).toBeVisible();
  // カメラと同じく、画面に出た絵だけを読む
  const { data, width, height } = PNG.sync.read(await code.screenshot());
  const scanned = jsQR(new Uint8ClampedArray(data), width, height)?.data;
  expect(scanned).toBeTruthy();
  const link = new URL(scanned!);
  expect(link.pathname + link.hash).toBe(`/join${hash}`);
  await join(b, link.hash);
  await addPayment(b, '3000', 'QRで参加した人の支払い');
  await a.goto('/payments');
  await expect(history(a)).toContainText('QRで参加した人の支払い');
});

test('changes made offline are combined, not overwritten', async ({ browser }) => {
  const [a, b] = [await device(browser), await device(browser)];
  await join(b, await share(a));
  await a.getByRole('link', { name: '支払いを記録する', exact: true }).click();
  await a.context().setOffline(true);
  await addPayment(a, '500', '圏外の支払い');
  await addPayment(b, '700', '別の人の支払い');
  await a.context().setOffline(false);
  for (const page of [a, b])
    for (const memo of ['圏外の支払い', '別の人の支払い'])
      await expect(history(page)).toContainText(memo, { timeout: 15_000 });
});

test('two tabs of one browser keep up without a warning', async ({ browser }) => {
  const [a, b] = [await device(browser), await device(browser)];
  await join(b, await share(a));
  const second = await a.context().newPage();
  await second.goto('/payments');
  await a.goto('/payments');
  await addPayment(b, '800', '相手の支払い');
  for (const page of [a, second]) {
    await expect(history(page)).toContainText('相手の支払い', { timeout: 15_000 });
    await addPayment(page, '100', page === a ? 'タブ1' : 'タブ2');
  }
  for (const page of [a, second, b]) {
    await expect(history(page)).toContainText('タブ1', { timeout: 15_000 });
    await expect(history(page)).toContainText('タブ2', { timeout: 15_000 });
    await expect(page.getByText('別の画面で保存データが変更されました')).toHaveCount(0);
  }
});

test('a save that collides with another tab keeps the expenses of both', async ({ browser }) => {
  const [a, b] = [await device(browser), await device(browser)];
  const hash = await share(a);
  await a.goto('/payments');
  await addPayment(a, '300', '最初の支払い');
  await join(b, hash);
  // 相手に届いたら、最初の同期は終わっている
  await expect(history(b)).toContainText('最初の支払い', { timeout: 15_000 });
  const saved = await savedEvent(a);
  const theirs = serializeState({
    ...saved,
    payments: [...saved.payments, { ...saved.payments[0], id: 'other-tab', memo: '別のタブ' }],
  });
  // このタブが保存している途中（控えを書いた直後）に、別のタブの保存が割り込む
  await a.evaluate(
    ([key, backup, raw]) => {
      const write = Storage.prototype.setItem;
      Storage.prototype.setItem = function (name, value) {
        write.call(this, name, value);
        if (name !== backup) return;
        Storage.prototype.setItem = write;
        write.call(this, key, raw);
      };
    },
    [STORAGE_KEY, BACKUP_KEY, theirs] as const,
  );
  await addPayment(a, '500', 'このタブ');
  for (const page of [a, b])
    for (const memo of ['最初の支払い', '別のタブ', 'このタブ'])
      await expect(history(page)).toContainText(memo, { timeout: 15_000 });
});

test('ending the share removes it from the server and leaves local copies', async ({ browser }) => {
  const [a, b] = [await device(browser), await device(browser)];
  const hash = await share(a);
  await join(b, hash);
  await addPayment(b, '3000', '残る支払い');
  await a.getByRole('button', { name: '全員の共有を終える' }).click();
  await a.getByRole('alertdialog').getByRole('button', { name: '全員の共有を終える' }).click();
  await expect(a.getByRole('button', { name: '共有を始める' })).toBeVisible();
  await b.getByRole('link', { name: 'イベント一覧' }).click();
  await expect(b.getByText('共有は終了しました')).toBeVisible({ timeout: 10_000 });
  await b.goto('/payments');
  await expect(history(b)).toContainText('残る支払い');
  await b.goto(`/join${hash}`);
  await expect(b.getByText('この共有は終了したか、期限が切れています。')).toBeVisible();
});

test('a device notices the end even if its live connection was refused', async ({ browser }) => {
  const [a, b] = [await device(browser), await device(browser)];
  const hash = await share(a);
  let refused = 0;
  // 接続が開く直前に共有が終わった場合と同じく、少し後に切れる
  await b.routeWebSocket(/\/live$/, async (socket) => {
    refused++;
    await expect(a.getByRole('button', { name: '共有を始める' })).toBeVisible();
    await socket.close();
  });
  await join(b, hash);
  await expect.poll(() => refused).toBeGreaterThan(0);
  await a.getByRole('button', { name: '全員の共有を終える' }).click();
  await a.getByRole('alertdialog').getByRole('button', { name: '全員の共有を終える' }).click();
  await b.getByRole('link', { name: 'イベント一覧' }).click();
  await expect(b.getByText('共有は終了しました')).toBeVisible({ timeout: 10_000 });
});

test('leaving only affects this device, and the link opens the same event again', async ({
  browser,
}) => {
  const [a, b] = [await device(browser), await device(browser)];
  const hash = await share(a);
  await join(b, hash);
  await b.goto('/events');
  await b.getByRole('button', { name: 'この端末の共有をやめる' }).click();
  await b.getByRole('alertdialog').getByRole('button', { name: 'この端末の共有をやめる' }).click();
  await expect(b.getByRole('button', { name: '共有を始める' })).toBeVisible();
  await expect(status(a)).toHaveText('最新の内容です');
  // 受け取ったメッセージをそのまま貼り付けても開ける
  await b.getByLabel('参加リンクを貼り付ける').fill(`https://example.com/join${hash}`);
  await b.getByRole('button', { name: 'リンクを開く' }).click();
  await expect(b.getByRole('button', { name: '参加する' })).toBeVisible();
});

test('the server sees no readable content and refuses strangers', async ({ browser, request }) => {
  const a = await device(browser);
  const bodies: (Buffer | null)[] = [];
  let url = '';
  a.on('request', (sent) => {
    if (!sent.url().includes('/api/')) return;
    url = sent.url();
    bodies.push(sent.postDataBuffer());
  });
  const hash = await share(a);
  expect(bodies.some((body) => body?.length)).toBe(true);
  for (const body of bodies) expect(body?.toString('utf8') ?? '').not.toContain('eventName');
  expect(url).not.toContain(hash.slice(1));
  const address = url.replace(/\/live$/, '').replace(/^ws/, 'http');
  expect((await request.get(address)).status()).toBe(403);
  expect((await request.delete(address)).status()).toBe(403);
  const wrong = { Authorization: `Bearer ${'x'.repeat(43)}` };
  expect((await request.get(address, { headers: wrong })).status()).toBe(403);
  // 使われていない保存領域に、書き換えから入ることはできない
  expect((await request.get('/api/other')).status()).toBe(404);
});

test('the server stops reading a body that is too large, even without its length', async ({
  baseURL,
}) => {
  const secret = newSecret();
  const { id, token } = await deriveKeys(secret);
  const send = (megabytes: number) =>
    fetch(`${baseURL}/api/rooms/${id}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: new ReadableStream({
        start(controller) {
          for (let i = 0; i < megabytes * 10; i++) controller.enqueue(new Uint8Array(100_000));
          controller.close();
        },
      }),
      duplex: 'half',
    } as RequestInit).then(({ status }) => status);
  expect(await send(3)).toBe(413);
  // 上限までなら、分けて届いても受け取る
  expect(await send(1)).toBe(201);
  const removed = await fetch(`${baseURL}/api/rooms/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  expect(removed.status).toBe(204);
});

test('the server hangs up on a listener that talks, and its answers carry their own protection', async ({
  baseURL,
}) => {
  const { id, token } = await deriveKeys(newSecret());
  const address = `${baseURL}/api/rooms/${id}`;
  const headers = { Authorization: `Bearer ${token}` };
  const created = await fetch(address, { method: 'POST', headers, body: 'sealed' });
  expect(created.status).toBe(201);
  expect(created.headers.get('strict-transport-security')).toContain('max-age=');
  expect(created.headers.get('content-security-policy')).toContain("default-src 'none'");
  const code = await new Promise<number>((resolve, reject) => {
    const socket = new WebSocket(`${address.replace(/^http/, 'ws')}/live`);
    socket.onopen = () => socket.send('hello');
    socket.onclose = (event) => resolve(event.code);
    socket.onerror = () => reject(new Error('The live connection failed'));
  });
  expect(code).toBe(1008);
  expect((await fetch(address, { method: 'DELETE', headers })).status).toBe(204);
});

test('a failed start explains itself without touching the text below', async ({ page }) => {
  await page.route('**/api/rooms/*', (route) => route.abort());
  await page.goto('/');
  await page.getByRole('button', { name: '共有を始める' }).click();
  const alert = page.getByRole('main').getByRole('alert');
  await expect(alert).toContainText('つながりませんでした');
  const [above, below] = [
    await alert.boundingBox(),
    await page.getByText('内容は暗号化して').boundingBox(),
  ];
  expect(below!.y - (above!.y + above!.height)).toBeGreaterThanOrEqual(12);
});

test('sharing screens are readable and accessible', async ({ page, browser }) => {
  const a = await device(browser);
  const hash = await share(a);
  await a.getByRole('button', { name: '参加用QRコード' }).click();
  await page.goto(`/join${hash}`);
  await expect(page.getByRole('button', { name: '参加する' })).toBeVisible();
  for (const target of [page, a]) {
    await expectNoOverflow(target);
    await expectAccessible(target);
  }
});

test('pressing the invite link opens the share sheet of the device', async ({ browser }) => {
  const page = await device(browser);
  await page.goto('/');
  await addMembers(page, ['あおい', 'はる']);
  await page.getByRole('button', { name: '共有を始める' }).click();
  await expect(status(page)).toHaveText('最新の内容です');
  const seen = (key: '__shared' | '__copied') =>
    page.evaluate((name) => (window as unknown as Record<string, string>)[name], key);
  const sheet = (dismiss: boolean) =>
    page.evaluate((abort) => {
      Object.defineProperty(navigator, 'share', {
        configurable: true,
        value: async ({ text }: ShareData) => {
          (window as unknown as { __shared?: string }).__shared = text;
          if (abort) throw new DOMException('closed', 'AbortError');
        },
      });
    }, dismiss);
  const link = page.getByRole('button', { name: /\/join#/ });
  // 閉じただけのときは、勝手にコピーしない
  for (const dismiss of [true, false]) {
    await sheet(dismiss);
    await link.click();
    await expect.poll(() => seen('__shared')).toMatch(/一緒に記録しませんか？\nhttps?:.+\/join#/);
    expect(await seen('__copied')).toBeUndefined();
  }
  await page.getByRole('button', { name: '参加用URLをコピー' }).click();
  await expect.poll(() => seen('__copied')).toBe(await link.innerText());
  await expectAccessible(page);
  await expectNoOverflow(page);
});
