import { expect, test } from '@playwright/test';
import { addPaymentButton, amountField, paymentRows } from './support/screen';

test.use({ serviceWorkers: 'allow' });

test('the web app can be installed, and opens without a connection', async ({
  page,
  context,
  browserName,
}) => {
  test.skip(browserName !== 'chromium', 'Offline service worker control is Chromium only.');
  const manifest = await (await page.request.get('/manifest.webmanifest')).json();
  expect(manifest).toMatchObject({ id: '/', start_url: '/', display: 'standalone' });
  for (const { src } of manifest.icons) expect((await page.request.get(src)).status()).toBe(200);

  await page.goto('/payments');
  await expect(page.locator('link[rel="manifest"]')).toHaveCount(1);
  await page.evaluate(() => navigator.serviceWorker.ready);
  await expect.poll(() => page.evaluate(() => !!navigator.serviceWorker.controller)).toBe(true);
  // 1回目の読み込みは制御の前。2回目で、使うファイルが保存される
  await page.reload();
  await amountField(page).fill('3000');
  await context.setOffline(true);
  await page.reload();
  await expect(amountField(page)).toHaveValue('3000');
  await addPaymentButton(page).click();
  await expect(paymentRows(page)).toHaveCount(1);
});
