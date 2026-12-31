import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { encodeSharedResult } from '../../src/lib/domain/share-link';
import { serializeState } from '../../src/lib/persistence/storage';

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

test('iPhone visitors can always reach the app from a shared result', async ({ browser }) => {
  const open = async (userAgent: string) => {
    const context = await browser.newContext({
      locale: 'ja-JP',
      userAgent,
      viewport: { width: 390, height: 664 },
    });
    const page = await context.newPage();
    await page.goto(`/share#${hash}`);
    await expect(page.getByTestId('shared-transfers')).toBeVisible();
    // 画面の最後のフッタにある、同じ名前のリンクは数えない
    return page.locator('a[href*="ct=web-share"]');
  };
  // 送金一覧を下へ送らなくても見えていて、案内は1つだけ
  const onPhone = await open(
    'Mozilla/5.0 (iPhone; CPU iPhone OS 27_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Safari Line/16.0.0',
  );
  await expect(onPhone).toHaveCount(1);
  await expect(onPhone).toBeInViewport({ ratio: 1 });
  await expect(onPhone).toHaveAttribute('href', /id6842946495\?pt=\d+&ct=web-share&mt=8$/);
  const elsewhere = await open('Mozilla/5.0 (Linux; Android 16) AppleWebKit/537.36 Chrome/140.0');
  await expect(elsewhere).toHaveCount(1);
  await expect(elsewhere).not.toBeInViewport();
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
    '/keisan',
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

test('the settled screen offers the app only to people on an iPhone browser', async ({
  browser,
}) => {
  const saved = serializeState({
    eventName: '新年会',
    members: [
      { id: 'a', name: 'あおい' },
      { id: 'b', name: 'はる' },
    ],
    payments: [
      {
        id: 'p',
        payerId: 'a',
        amount: 4000,
        participantIds: ['a', 'b'],
        memo: '',
        createdAt: '2026-12-29T00:00:00.000Z',
      },
    ],
    lastUpdated: '2026-12-29T00:00:00.000Z',
  });
  const offerFor = async (userAgent: string) => {
    const context = await browser.newContext({ locale: 'ja-JP', userAgent });
    await context.addInitScript(([name, value]) => localStorage.setItem(name, value), [
      key,
      saved,
    ] as const);
    const page = await context.newPage();
    await page.goto('/result');
    await expect(page.getByTestId('transfer-list')).toBeVisible();
    return page.getByTestId('app-offer');
  };
  // LINE の中で開いたときの名乗り。Safari の案内は出ない
  const offer = await offerFor(
    'Mozilla/5.0 (iPhone; CPU iPhone OS 27_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Safari Line/16.0.0',
  );
  await expect(offer.getByRole('link')).toHaveAttribute('href', /apps\.apple\.com/);
  await expect(
    await offerFor('Mozilla/5.0 (Linux; Android 16) AppleWebKit/537.36 Chrome/140.0 Mobile'),
  ).toHaveCount(0);
});
