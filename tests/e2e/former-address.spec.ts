import { expect, test, type Page } from '@playwright/test';
import { site } from '../../src/config/site';
import { trip } from '../fixtures';
import { eventNameField } from './support/screen';
import { seedEvent } from './support/storage';

const former = `https://${site.formerHost}`;
const plain = site.origin.replace('https:', 'http:');

/** 前の URL といまの URL の両方で、テスト中の画面を返す */
async function serveBoth(page: Page, baseURL: string) {
  await page.route(
    (url) => [former, plain, site.origin].includes(url.origin),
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
  await seedEvent(page, trip);
  await page.goto(`${former}/`);
  await expect(eventNameField(page)).toHaveValue(trip.eventName);
  await expect(page).toHaveURL(`${former}/`);
});

test('the installed app stays at the former address', async ({ page }) => {
  await page.addInitScript(() =>
    Object.defineProperty(Navigator.prototype, 'standalone', { get: () => true }),
  );
  await page.goto(`${former}/`);
  await expect(eventNameField(page)).toBeVisible();
  await expect(page).toHaveURL(`${former}/`);
});

test('a page opened without encryption moves to https, keeping the link', async ({ page }) => {
  await page.goto(`${plain}/join#${'x'.repeat(22)}`);
  await expect(page).toHaveURL(`${site.origin}/join#${'x'.repeat(22)}`);
});

test('records saved without encryption are not left behind', async ({ page }) => {
  await seedEvent(page, trip);
  const shown: string[] = [];
  page.on('response', (response) => {
    if (response.request().isNavigationRequest() && response.status() === 200)
      shown.push(new URL(response.url()).origin);
  });
  await page.goto(`${plain}/`);
  // http の画面が一度も出ていなければ、送ったのはブラウザで、画面のスクリプトではない。
  // 出た後に移ったときは、飛ばさずに下の確認で失敗させる
  test.skip(!shown.includes(plain), `The browser itself upgraded to https: ${shown.join(', ')}`);
  await expect(eventNameField(page)).toHaveValue(trip.eventName);
  await expect(page).toHaveURL(`${plain}/`);
});
