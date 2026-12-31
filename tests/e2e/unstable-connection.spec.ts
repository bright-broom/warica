import { expect, test } from '@playwright/test';
import { amountField, createEvent } from './support/screen';
import { savedEmptyEvent } from './support/storage';

test.use({ storageState: savedEmptyEvent });

test('a page still opens when its navigation data cannot be fetched', async ({ page }) => {
  // 画面の切り替えに使うデータだけが届かない、電波の弱い状況を作る
  await page.route(/\.txt(?:\?|$)/, (route) => route.abort());
  await createEvent(page, '旅行', ['あおい', 'はる']);
  await expect(amountField(page)).toBeVisible();
});
