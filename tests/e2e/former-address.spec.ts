import { expect, test, type Page } from '@playwright/test';
import { site } from '../../src/config/site';
import { STORAGE_KEY, serializeState } from '../../src/lib/persistence/storage';
import { trip } from '../fixtures';

const former = `https://${site.formerHost}`;

/** 前の URL といまの URL の両方で、テスト中の画面を返す */
async function serveBoth(page: Page, baseURL: string) {
  await page.route(
    (url) => [former, site.origin].includes(url.origin),
    async (route) => {
      const { pathname, search } = new URL(route.request().url());
      await route.fulfill({ response: await route.fetch({ url: baseURL + pathname + search }) });
    },
  );
}
test.beforeEach(async ({ page, baseURL }) => serveBoth(page, baseURL!));
// 確認が終わった後に残る先読みの通信で、失敗にしない
test.afterEach(async ({ page }) => page.unrouteAll({ behavior: 'ignoreErrors' }));

test('a new visitor to the former address moves to the same page', async ({ page }) => {
  await page.goto(`${former}/en/privacy?from=x#top`);
  await expect(page).toHaveURL(`${site.origin}/en/privacy?from=x#top`);
  await expect(page.getByRole('main')).toBeVisible();
});

test('a visitor whose records are at the former address stays there', async ({ page }) => {
  await page.addInitScript(([key, raw]) => localStorage.setItem(key, raw), [
    STORAGE_KEY,
    serializeState(trip),
  ] as const);
  await page.goto(`${former}/`);
  await expect(page.getByLabel('イベント名', { exact: true })).toHaveValue(trip.eventName);
  await expect(page).toHaveURL(`${former}/`);
});

test('the installed app stays at the former address', async ({ page }) => {
  await page.addInitScript(() =>
    Object.defineProperty(Navigator.prototype, 'standalone', { get: () => true }),
  );
  await page.goto(`${former}/`);
  await expect(page.getByLabel('イベント名', { exact: true })).toBeVisible();
  await expect(page).toHaveURL(`${former}/`);
});
