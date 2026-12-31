import { expect, test } from '@playwright/test';
import { readClipboard } from './support/clipboard';
import { chooseLanguage } from './support/steps';

test('the calculator splits a bill by weight on one screen and saves nothing', async ({ page }) => {
  await page.goto('/keisan');
  const result = page.getByRole('region', { name: '1人が払う額' });
  await expect(result).toContainText('多めの人（2倍） 1人');
  await expect(result).toContainText('10,000');
  await expect(result).toContainText('5,000');

  await page.getByLabel('会計の合計').fill('28640');
  await page.getByRole('button', { name: 'ふつうの人を1人増やす' }).click();
  await page.getByLabel('多めの人の倍率').selectOption('15');
  // 28,640 ÷ (1.5 + 5) を100円単位で切り上げる
  await expect(result).toContainText('6,700');
  await expect(result).toContainText('4,500');
  await expect(result).toContainText('560');

  await page.getByLabel('会計の合計').fill('');
  await expect(result).toContainText('合計と人数を入れると');
  const saved = await page.evaluate(() => JSON.stringify({ ...localStorage, ...sessionStorage }));
  expect(saved).not.toContain('28640');
});

test('the calculator copies the result as text', async ({ page, browserName, context }) => {
  test.skip(browserName !== 'chromium', 'clipboard permissions are Chromium only');
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/keisan');
  await page.getByRole('button', { name: '結果をコピー' }).click();
  await expect(page.getByRole('button', { name: 'コピーしました' })).toBeVisible();
  const text = await readClipboard(page);
  expect(text).toContain('ふつうの人');
  expect(text).toContain('https://warica.bright-broom.com/keisan');
});

test('the calculator exists only in Japanese', async ({ page, request }) => {
  expect((await request.get('/en/keisan')).status()).toBe(404);
  await page.goto('/keisan');
  expect(await page.locator('link[hreflang]').count()).toBe(0);
  await chooseLanguage(page, 'en', /\/en\/about$/);
});
