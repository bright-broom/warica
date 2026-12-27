import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { encodeSharedResult } from '../../src/lib/domain/share-link';

const key = 'warican-app-data-v2';
const hash = encodeSharedResult({
  eventName: '京都旅行',
  currency: 'JPY',
  total: 12000,
  memberCount: 3,
  paymentCount: 2,
  transfers: [
    { from: 'はる', to: 'あおい', amount: 4000 },
    { from: 'りく', to: 'あおい', amount: 2000 },
  ],
})!;

test('a copied link opens the same result without touching the saved event', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: async (text: string) => {
          (window as unknown as { __copied: string }).__copied = text;
        },
      },
    });
  });
  await page.goto('/');
  await page.getByRole('link', { name: '支払いを記録する', exact: true }).click();
  await page.getByLabel('金額', { exact: true }).fill('3000');
  await page.getByRole('button', { name: 'この支払いを追加する' }).click();
  await page.getByRole('link', { name: '精算結果を見る' }).click();
  await page.getByRole('button', { name: '共有リンク' }).click();
  const copied = () => page.evaluate(() => (window as unknown as { __copied: string }).__copied);
  await expect.poll(copied).toContain('/share#');
  const url = new URL(await copied());
  await page.getByRole('button', { name: '送金一覧を一括コピー' }).click();
  await expect.poll(copied).toContain('WARICA（無料の割り勘アプリ）で計算');
  const before = await page.evaluate((k) => localStorage.getItem(k), key);
  await page.goto(`/share${url.hash}`);
  await expect(page.getByTestId('shared-transfers')).toContainText('¥1,500');
  expect(await page.evaluate((k) => localStorage.getItem(k), key)).toBe(before);
});

test('the shared page is readable, accessible and rejects a broken link', async ({ page }) => {
  await page.goto(`/share#${hash}`);
  await expect(page.getByRole('heading', { level: 1, name: '京都旅行' })).toBeVisible();
  await expect(page.getByTestId('shared-transfers').locator('li')).toHaveCount(2);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  const report = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
  expect(report.violations).toEqual([]);
  await page.evaluate(() => (location.hash = '#broken'));
  await expect(page.getByRole('heading', { name: '精算結果を表示できません' })).toBeVisible();
});

test('articles and support are in the static HTML, with a link to the App Store', async ({
  page,
  request,
}) => {
  for (const path of [
    '/guide/ryokou',
    '/guide/nomikai',
    '/guide/keisha',
    '/guide/hasuu',
    '/about',
    '/support',
    '/privacy',
  ]) {
    const html = await (await request.get(path)).text();
    expect(html).toContain('apple-itunes-app');
    expect(html).toContain('id6842946495');
    await page.goto(path);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    const report = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
    expect(report.violations).toEqual([]);
  }
});

for (const [device, userAgent, primary] of [
  [
    'iPhone',
    'Mozilla/5.0 (iPhone; CPU iPhone OS 26_0 like Mac OS X) Version/26.0 Safari/604.1',
    'iPhoneアプリを入手',
  ],
  [
    'Android',
    'Mozilla/5.0 (Linux; Android 16) Chrome/143.0 Mobile Safari/537.36',
    'ブラウザで使ってみる',
  ],
] as const)
  test(`the shared page leads ${device} readers to the version they can use`, async ({
    browser,
  }) => {
    const context = await browser.newContext({ userAgent });
    const page = await context.newPage();
    await page.goto(`/share#${hash}`);
    const main = page.getByRole('main');
    await expect(main.locator('a[data-variant="default"]')).toHaveCount(1);
    await expect(main.locator('a[data-variant="default"]')).toContainText(primary);
    await context.close();
  });
