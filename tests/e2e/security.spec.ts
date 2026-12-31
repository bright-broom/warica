import { expect, test, type Page } from '@playwright/test';
import { paymentRows } from './support/screen';

/** 許可していない読み込みや実行が止められた記録を集める */
async function violations(page: Page) {
  const found: string[] = [];
  await page.exposeFunction('reportViolation', (text: string) => found.push(text));
  await page.addInitScript(() =>
    document.addEventListener('securitypolicyviolation', (event) => {
      // 本番では Cloudflare がアクセス解析を差し込む。プライバシーポリシーのとおり使わないので、止まるのが正しい
      const { host } = new URL(event.blockedURI, location.href);
      if (host === 'static.cloudflareinsights.com') return;
      const report = (window as unknown as { reportViolation(text: string): void }).reportViolation;
      report(`${location.pathname}: ${event.violatedDirective} ${event.blockedURI}`);
    }),
  );
  return found;
}

test('every kind of page works under its content security policy', async ({ page }) => {
  const found = await violations(page);
  for (const path of [
    '/',
    '/events',
    '/share',
    '/join',
    '/about',
    '/guide/ryokou',
    '/support',
    '/privacy',
    '/en',
    '/ar/about',
    '/no-such-page',
  ]) {
    await page.goto(path);
    await expect(page.locator('meta[http-equiv="Content-Security-Policy"]')).toHaveCount(1);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  }
  await page.goto('/payments');
  await page.getByLabel('支払いの文').fill('宿3000A');
  await page.getByRole('button', { name: '1件を追加する' }).click();
  await expect(paymentRows(page)).toHaveCount(1);
  await page.getByRole('link', { name: '精算結果を見る' }).click();
  await expect(page.getByTestId('transfer-list')).toBeVisible();
  expect(found).toEqual([]);
});

test('a script that slips into the page does not run', async ({ page }) => {
  const found = await violations(page);
  await page.goto('/');
  await page.evaluate(() => {
    const script = document.createElement('script');
    script.textContent = 'window.injected = true';
    document.body.append(script);
    const image = document.createElement('div');
    image.innerHTML = '<img src="/missing.png" onerror="window.injected = true">';
    document.body.append(image);
  });
  await expect.poll(() => found.length).toBeGreaterThanOrEqual(2);
  expect(await page.evaluate(() => 'injected' in window)).toBe(false);
  // 入力した内容を、ほかのサイトへ送ることもできない
  const sent = await page.evaluate(() =>
    fetch('https://example.com/', { mode: 'no-cors' }).then(
      () => true,
      () => false,
    ),
  );
  expect(sent).toBe(false);
  expect(found.some((item) => item.includes('connect-src'))).toBe(true);
});
