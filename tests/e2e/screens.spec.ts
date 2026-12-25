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
  const mark = (scope: string, text = 'りく') =>
    page
      .locator(scope)
      .filter({ hasText: text })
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
  expect(await mark('[data-testid="payment-list"] li', '支払った人：りく')).toBe(expected);
  await page.getByRole('link', { name: '精算結果を見る' }).click();
  await expect(page.getByTestId('transfer-list')).toBeVisible();
  expect(await mark('[data-testid="transfer-list"] li')).toBe(expected);
  expect(await mark('[data-testid="balance-row"]')).toBe(expected);
});
