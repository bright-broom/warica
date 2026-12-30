import { expect, test } from '@playwright/test';

// 新しい版への切り替わりの途中に、画面の部品を1つだけ受け取れない状況を作る
const part = /\/_next\/static\/chunks\/main-app-[^/]+\.js$/;
const notFound = { status: 404, contentType: 'text/html', body: 'Not found' };
test.use({ serviceWorkers: 'block' });

test('a page recovers when one of its files was missing', async ({ page }) => {
  let requests = 0;
  await page.route(part, (route) => {
    requests += 1;
    return requests === 1 ? route.fulfill(notFound) : route.continue();
  });
  await page.goto('/');
  // 画面が動いていることを、操作して確かめる
  await page.getByRole('link', { name: '支払いを記録する', exact: true }).click();
  await expect(page).toHaveURL(/\/payments$/);
  expect(requests).toBeGreaterThan(1);
});

test('a page does not reload forever when a file stays missing', async ({ page }) => {
  test.setTimeout(60_000);
  await page.route(part, (route) => route.fulfill(notFound));
  let loads = 0;
  page.on('load', () => (loads += 1));
  await page.goto('/');
  await expect.poll(() => loads, { timeout: 40_000 }).toBe(4);
  await page.waitForTimeout(5_000);
  expect(loads).toBe(4);
});
