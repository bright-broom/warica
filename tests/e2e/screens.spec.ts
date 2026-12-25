import { expect, test } from '@playwright/test';
import { guides } from '../../src/content/guides';
import { serializeState, STORAGE_KEY } from '../../src/lib/persistence/storage';

const event = guides[0].example;

test.beforeEach(async ({ page }) => {
  await page.addInitScript(
    ([key, raw]) => {
      if (!localStorage.getItem(key)) localStorage.setItem(key, raw);
    },
    [STORAGE_KEY, serializeState(event)] as const,
  );
});

test('the add button stays reachable while the payment form is on a phone screen', async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, 'The sticky action applies to phones.');
  await page.setViewportSize({ width: page.viewportSize()!.width, height: 640 });
  await page.goto('/payments');
  await page.getByLabel('金額', { exact: true }).fill('9600');
  const add = page.getByRole('button', { name: 'この支払いを追加する' });
  expect(await page.getByRole('main').evaluate((main) => main.scrollTop)).toBe(0);
  await expect(add).toBeInViewport({ ratio: 1 });
  await expect(page.locator('[data-ui="sticky-action"]')).toContainText('¥2,400');
  // 帯に隠れる位置の入力欄も、移動すると帯の上に出る
  const last = page.getByRole('checkbox', { name: 'ゆい', exact: true });
  await last.focus();
  await expect
    .poll(async () => {
      const box = (await last.boundingBox())!;
      const bar = (await page.locator('[data-ui="sticky-action"]').boundingBox())!;
      return box.y + box.height <= bar.y + 1;
    })
    .toBe(true);
  await last.uncheck();
  await expect(page.locator('[data-ui="sticky-action"]')).toContainText('¥3,200');
  await add.click();
  await expect(page.getByTestId('payment-list').locator('li')).toHaveCount(5);
});

test('the next amount field is not hidden when the keyboard shrinks a small phone', async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, 'Phones resize when the keyboard opens.');
  const width = page.viewportSize()!.width;
  await page.setViewportSize({ width, height: 667 });
  await page.goto('/payments');
  const amount = page.getByLabel('金額', { exact: true });
  await amount.fill('9600');
  await page.getByRole('button', { name: 'この支払いを追加する' }).click();
  await expect(amount).toBeFocused();
  // iPhone SE で数字キーボードと補助バーが出たときの高さ
  await page.setViewportSize({ width, height: 407 });
  await expect
    .poll(async () => {
      const field = (await amount.boundingBox())!;
      const bar = (await page.locator('[data-ui="sticky-action"]').boundingBox())!;
      const header = (await page.locator('header').boundingBox())!;
      return field.y >= header.y + header.height && field.y + field.height <= bar.y;
    })
    .toBe(true);
});

test('a transfer reads from the sender on the left to the receiver on the right', async ({
  page,
}) => {
  await page.goto('/result');
  const first = page.getByTestId('transfer-list').locator('li').first();
  await expect(first).toContainText('¥16,600');
  const x = async (text: string) => (await first.getByText(text).boundingBox())!.x;
  expect(await x('ゆい')).toBeLessThan(await x('¥16,600'));
  expect(await x('¥16,600')).toBeLessThan(await x('あおい'));
});

test('the same person keeps the same mark on every screen', async ({ page }) => {
  const mark = (scope: string) =>
    page
      .locator(scope)
      .filter({ hasText: 'りく' })
      .first()
      .locator('[data-person]')
      .filter({ hasText: 'り' })
      .first()
      .getAttribute('data-person');
  await page.goto('/');
  const expected = await mark('[data-testid="member-list"] li');
  expect(expected).toBe('2');
  await page.getByRole('link', { name: '支払いを記録する', exact: true }).click();
  await expect(page.getByTestId('payment-list')).toBeVisible();
  expect(await mark('[data-testid="payment-list"] li')).toBe(expected);
  await page.getByRole('link', { name: '精算結果を見る' }).click();
  await expect(page.getByTestId('transfer-list')).toBeVisible();
  expect(await mark('[data-testid="transfer-list"] li')).toBe(expected);
  expect(await mark('[data-testid="balance-row"]')).toBe(expected);
});
