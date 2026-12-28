import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { directionOf, locales, localizePath } from '../../src/i18n/locales';
import { serializeState, STORAGE_KEY } from '../../src/lib/persistence/storage';
import { toShared } from '../../src/lib/together/merge';
import { deriveKeys, newSecret, seal } from '../../src/lib/together/room';
import type { WarikanState } from '../../src/lib/domain/types';

const state: WarikanState = {
  eventName: 'Trip',
  members: ['Alexandra', 'Benedikt', 'Christopher'].map((name) => ({ id: name, name })),
  payments: [
    {
      id: 'p',
      payerId: 'Alexandra',
      amount: 123456,
      memo: 'Hotel',
      participantIds: ['Alexandra', 'Benedikt', 'Christopher'],
      split: { type: 'ratio', values: [2, 1, 1] },
      createdAt: '2026-12-27T00:00:00.000Z',
    },
  ],
  currency: 'EUR',
  lastUpdated: '2026-12-27T00:00:00.000Z',
};
const seed = [STORAGE_KEY, serializeState(state)] as const;
const room = newSecret();
/** 共有しているイベント。サーバーの代わりに、同じ内容を暗号化して返す */
const shared = serializeState({ ...state, room });
const others = locales.filter(({ code }) => code !== 'ja');
/** 全言語はスマホ幅で確かめる。ほかの環境では、文が長い・字の形や向きが違う言語だけにして CI の時間を抑える */
const samples = ['en', 'de', 'zh-Hant', 'ar', 'hi'];

for (const { code } of others) {
  test(`${code}: every screen fits, reads in its direction and shows no raw placeholder`, async ({
    page,
  }, { project }) => {
    test.skip(project.name !== 'mobile' && !samples.includes(code), 'Checked on mobile.');
    await page.addInitScript(
      ([key, raw, together]) =>
        localStorage.setItem(key, location.pathname.endsWith('/events') ? together : raw),
      [...seed, shared] as const,
    );
    const body = Buffer.from(await seal((await deriveKeys(room)).key, toShared(state)));
    await page.route('**/api/rooms/*', (route) =>
      route.fulfill({ body, headers: { 'Room-Revision': '1' } }),
    );
    for (const path of [
      '/',
      '/payments',
      '/result',
      '/events',
      `/join#${room}`,
      '/about',
      '/guide/keisha',
      '/support',
    ]) {
      await page.goto(localizePath(path, code));
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      if (path.startsWith('/join'))
        await expect(page.getByRole('heading', { level: 1 })).toHaveText('Trip');
      if (path === '/events') {
        await expect(page.getByTestId('together-status')).toBeVisible();
        await page.locator('button[aria-expanded="false"]').first().click();
        await expect(page.getByRole('main').locator('svg[role="img"]')).toBeVisible();
      }
      const html = page.locator('html');
      await expect(html).toHaveAttribute('lang', code);
      await expect(html).toHaveAttribute('dir', directionOf(code));
      const main = page.getByRole('main');
      const text = await main.innerText();
      expect(text, path).not.toMatch(/\{\w+\}|undefined|NaN/);
      // 日本語が残っていないか。言語の名前の一覧（選択欄）は除く
      if (!code.startsWith('zh'))
        expect(text.replace('日本語', ''), path).not.toMatch(/[ぁ-んァ-ヶ]/);
      const overflow = await main.evaluate((element) => {
        const box = element.getBoundingClientRect();
        return [
          ...element.querySelectorAll<HTMLElement>('button, a, p, h1, h2, h3, li, input, select'),
        ]
          .filter((item) => {
            const { left, right, width } = item.getBoundingClientRect();
            const hidden = item.closest('.sr-only, [aria-hidden="true"]');
            return !hidden && width > 0 && (left < box.left - 1 || right > box.right + 1);
          })
          .map((item) => item.innerText?.slice(0, 40));
      });
      expect(overflow, `${code} ${path}`).toEqual([]);
      // ボタンの文字が、ボタンの枠から出ていないか
      const spilled = await page
        .locator('button, a')
        .evaluateAll((items) =>
          items
            .filter(
              (item) =>
                item.clientWidth > 1 &&
                !item.className.includes('sr-only') &&
                item.scrollWidth > item.clientWidth + 1,
            )
            .map((item) => item.textContent),
        );
      expect(spilled, `${code} ${path}`).toEqual([]);
      // 手順の文字は、字の上下が高い言語でも切らずに見せる
      const clipped = await page
        .locator('[aria-current="step"] span:not([aria-hidden], .sr-only)')
        .evaluateAll(
          (items) => items.filter((item) => getComputedStyle(item).overflow !== 'visible').length,
        );
      expect(clipped, `${code} ${path}`).toBe(0);
    }
  });
}

test('right-to-left screens are accessible', async ({ page }) => {
  test.skip(!locales.some(({ code }) => code === 'ar'), 'Arabic is not released yet.');
  await page.addInitScript(([key, raw]) => localStorage.setItem(key, raw), seed);
  for (const path of ['/ar/payments', '/ar/result']) {
    await page.goto(path);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    const report = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
    expect(report.violations).toEqual([]);
  }
});

test.describe('a first visit from the United States', () => {
  test.use({ locale: 'en-US' });
  test('offers English, starts in dollars and accepts cents', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'English' }).click();
    await expect(page).toHaveURL(/\/en$/);
    await expect(page.getByLabel('Currency')).toHaveValue('USD');
    await expect(page.getByLabel('Event name', { exact: true })).toHaveValue('Dinner together');
    await page.getByRole('link', { name: 'Record expenses' }).click();
    await page.getByLabel('Amount', { exact: true }).fill('10.01');
    await page.getByRole('button', { name: 'Add this expense' }).click();
    await page.getByRole('link', { name: 'See who owes whom' }).click();
    await expect(page).toHaveURL(/\/en\/result$/);
    await expect(page.getByTestId('transfer-list')).toContainText('$5.00');
    await expect(page.getByRole('button', { name: /PayPay/ })).toHaveCount(0);
  });
});

test('the language can be changed without losing the saved event', async ({ page }) => {
  await page.addInitScript(([key, raw]) => localStorage.setItem(key, raw), seed);
  await page.goto('/');
  await page.getByLabel('言語').selectOption('en');
  await expect(page).toHaveURL(/\/en$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByTestId('member-list')).toContainText('Alexandra');
});

test('every script and style of each page loads, with names Cloudflare serves as they are', async ({
  page,
}) => {
  const broken: string[] = [];
  page.on('response', (response) => {
    const url = response.url();
    if (/[()[\]]|%28|%5B/i.test(new URL(url).pathname) || response.status() >= 300)
      broken.push(`${response.status()} ${url}`);
  });
  page.on('requestfailed', (request) => {
    // Cloudflare が本番で差し込むアクセス解析は、わざと止めている（security.spec.ts）
    if (request.url().startsWith('https://static.cloudflareinsights.com/')) return;
    if (request.failure()?.errorText !== 'net::ERR_ABORTED') broken.push(request.url());
  });
  for (const path of ['/', '/en', '/about', '/en/guide/ryokou'])
    await page.goto(path, { waitUntil: 'networkidle' });
  expect(broken).toEqual([]);
});

test('amounts read the same in every browser', async ({ page }) => {
  // HUF の小数の桁数は、ブラウザによって答えが違う
  const raw = serializeState({
    ...state,
    currency: 'HUF',
    payments: [{ ...state.payments[0], amount: 96000, split: undefined }],
  });
  await page.addInitScript(([key, value]) => localStorage.setItem(key, value), [
    STORAGE_KEY,
    raw,
  ] as const);
  await page.goto('/en/result');
  await expect(page.getByTestId('transfer-list')).toContainText('32,000');
  await expect(page.getByTestId('transfer-list')).not.toContainText('.00');
});

// 書き出した環境とブラウザで、通貨や数字の書き方が違う言語。ずれると画面全体が作り直される
for (const locale of ['ar', 'uk', 'pa']) {
  test(`the ${locale} pages keep the exported page when they start`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', ({ message }) => errors.push(message));
    for (const path of ['', '/about', '/guide/ryokou', '/guide/keisha']) {
      await page.goto(`/${locale}${path}`);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      await page.waitForLoadState('networkidle');
    }
    expect(errors).toEqual([]);
  });
}
