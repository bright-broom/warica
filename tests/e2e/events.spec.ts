import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { ARCHIVE_KEY } from '../../src/lib/persistence/event-archive';
import { serializeState, STORAGE_KEY } from '../../src/lib/persistence/storage';
import { guides } from '../../src/content/guides';

const trip = guides[0].example;
async function setup(page: Page) {
  await page.addInitScript(
    ([key, raw]) => {
      if (!localStorage.getItem(key)) localStorage.setItem(key, raw);
    },
    [STORAGE_KEY, serializeState(trip)] as const,
  );
}
const currentName = (page: Page) =>
  page.evaluate((key) => JSON.parse(localStorage.getItem(key)!).data.eventName, STORAGE_KEY);

test('start the next event with the same members, then return to the saved one', async ({
  page,
}) => {
  await setup(page);
  await page.goto('/result');
  await page.getByRole('link', { name: '次のイベントを始める' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'イベント' })).toBeVisible();
  await page.getByRole('button', { name: '同じメンバーで始める' }).click();
  await expect(page.getByLabel('イベント名', { exact: true })).toHaveValue('');
  await expect(page.getByTestId('member-list').locator('li')).toHaveCount(4);
  await page.getByLabel('イベント名', { exact: true }).fill('新年会');
  await page.reload();
  await expect(page.getByLabel('イベント名', { exact: true })).toHaveValue('新年会');

  await page.getByRole('link', { name: 'イベント一覧' }).click();
  await expect(page.getByTestId('event-list')).toContainText('¥76,000');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  const report = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
  expect(report.violations).toEqual([]);

  await page.getByRole('button', { name: '箱根1泊2日を開く' }).click();
  await expect(page).toHaveURL(/\/result$/);
  await expect(page.getByTestId('transfer-list')).toContainText('¥16,600');
  await page.getByRole('link', { name: 'イベント一覧' }).click();
  await expect(page.getByTestId('event-list').locator('li')).toHaveCount(1);
  await expect(page.getByTestId('event-list')).toContainText('新年会');

  await page.getByRole('button', { name: '新年会を削除' }).click();
  await page.getByRole('alertdialog').getByRole('button', { name: 'キャンセル' }).click();
  await expect(page.getByTestId('event-list').locator('li')).toHaveCount(1);
  await page.getByRole('button', { name: '新年会を削除' }).click();
  await page.getByRole('alertdialog').getByRole('button', { name: '削除する' }).click();
  await expect(page.getByText('まだありません')).toBeVisible();
  expect(await currentName(page)).toBe('箱根1泊2日');
});

test('an unfinished payment is only discarded after confirmation', async ({ page }) => {
  await setup(page);
  await page.goto('/payments');
  await page.getByLabel('金額', { exact: true }).fill('500');
  await page.getByRole('link', { name: 'イベント一覧' }).click();
  await page.getByRole('button', { name: 'メンバーも新しくする' }).click();
  await page.getByRole('alertdialog').getByRole('button', { name: 'キャンセル' }).click();
  expect(await currentName(page)).toBe('箱根1泊2日');
  await page.getByRole('button', { name: 'メンバーも新しくする' }).click();
  await page.getByRole('alertdialog').getByRole('button', { name: '入力を消して続ける' }).click();
  await expect(page.getByText('まだメンバーがいません。')).toBeVisible();
});

for (const failing of [ARCHIVE_KEY, STORAGE_KEY]) {
  test(`a failed write keeps the current event and list (${failing})`, async ({ page }) => {
    await setup(page);
    await page.goto('/events');
    await expect(page.getByText('まだありません')).toBeVisible();
    await page.evaluate((target) => {
      const original = Storage.prototype.setItem;
      Storage.prototype.setItem = function (key, value) {
        if (key === target) throw new DOMException('Quota', 'QuotaExceededError');
        original.call(this, key, value);
      };
    }, failing);
    await page.getByRole('button', { name: '同じメンバーで始める' }).click();
    await expect(page.locator('main [role=alert]').first()).toBeVisible();
    await expect(page.getByText('まだありません')).toBeVisible();
    expect(await currentName(page)).toBe('箱根1泊2日');
  });
}

test('an unreadable list is never overwritten', async ({ page }) => {
  await setup(page);
  await page.addInitScript((key) => localStorage.setItem(key, 'broken'), ARCHIVE_KEY);
  await page.goto('/events');
  await page.getByRole('button', { name: '同じメンバーで始める' }).click();
  await expect(page.locator('main [role=alert]').first()).toContainText('一覧を読み込めません');
  expect(await page.evaluate((key) => localStorage.getItem(key), ARCHIVE_KEY)).toBe('broken');
  expect(await currentName(page)).toBe('箱根1泊2日');
});
