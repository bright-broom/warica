import { savedEmptyEvent } from './saved-empty-event';
import { expect, test } from '@playwright/test';

test.use({ storageState: savedEmptyEvent });

test('a page still opens when its navigation data cannot be fetched', async ({ page }) => {
  // 画面の切り替えに使うデータだけが届かない、電波の弱い状況を作る
  await page.route(/\.txt(?:\?|$)/, (route) => route.abort());
  await page.goto('/');
  await page.getByLabel('イベント名', { exact: true }).fill('旅行');
  for (const name of ['あおい', 'はる']) {
    await page.getByLabel('メンバーの名前', { exact: true }).fill(name);
    await page.getByRole('button', { name: '追加', exact: true }).click();
  }
  await page.getByRole('link', { name: '支払いを記録する', exact: true }).click();
  await expect(page).toHaveURL(/\/payments$/);
  await expect(page.getByLabel('金額', { exact: true })).toBeVisible();
});
