import { expect, test, type Page } from '@playwright/test';
import { ARCHIVE_KEY } from '../../src/lib/persistence/event-archive';
import { STORAGE_KEY } from '../../src/lib/persistence/storage';
import { trip } from '../fixtures';
import { expectAccessible, expectNoOverflow } from './support/checks';
import { amountField, answer, eventNameField, memberRows, storageWarning } from './support/screen';
import { savedEvent, seedEvent } from './support/storage';

async function setup(page: Page) {
  await seedEvent(page, trip);
}
const currentName = (page: Page) => savedEvent(page).then((event) => event.eventName);

test('start the next event with the same members, then return to the saved one', async ({
  page,
}) => {
  await setup(page);
  await page.goto('/result');
  await page.getByRole('link', { name: '次のイベントを始める' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'イベント' })).toBeVisible();
  await page.getByRole('button', { name: '同じメンバーで始める' }).click();
  await expect(eventNameField(page)).toHaveValue('');
  await expect(memberRows(page)).toHaveCount(4);
  await eventNameField(page).fill('新年会');
  await page.reload();
  await expect(eventNameField(page)).toHaveValue('新年会');

  await page.getByRole('link', { name: 'イベント一覧' }).click();
  await expect(page.getByTestId('event-list')).toContainText('¥76,000');
  await expectNoOverflow(page);
  await expectAccessible(page);

  await page.getByRole('button', { name: '箱根1泊2日を開く' }).click();
  await expect(page).toHaveURL(/\/result$/);
  await expect(page.getByTestId('transfer-list')).toContainText('¥16,600');
  await page.getByRole('link', { name: 'イベント一覧' }).click();
  await expect(page.getByTestId('event-list').locator('li')).toHaveCount(1);
  await expect(page.getByTestId('event-list')).toContainText('新年会');

  await page.getByRole('button', { name: '新年会を削除' }).click();
  await answer(page, 'キャンセル');
  await expect(page.getByTestId('event-list').locator('li')).toHaveCount(1);
  await page.getByRole('button', { name: '新年会を削除' }).click();
  await answer(page, '削除する');
  await expect(page.getByText('まだありません')).toBeVisible();
  expect(await currentName(page)).toBe('箱根1泊2日');
});

test('an unfinished payment is only discarded after confirmation', async ({ page }) => {
  await setup(page);
  await page.goto('/payments');
  await amountField(page).fill('500');
  await page.getByRole('link', { name: 'イベント一覧' }).click();
  await page.getByRole('button', { name: 'メンバーも新しくする' }).click();
  await answer(page, 'キャンセル');
  expect(await currentName(page)).toBe('箱根1泊2日');
  await page.getByRole('button', { name: 'メンバーも新しくする' }).click();
  await answer(page, '入力を消して続ける');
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
    await expect(storageWarning(page).first()).toBeVisible();
    await expect(page.getByText('まだありません')).toBeVisible();
    expect(await currentName(page)).toBe('箱根1泊2日');
  });
}

test('an unreadable list is never overwritten', async ({ page }) => {
  await setup(page);
  await page.addInitScript((key) => localStorage.setItem(key, 'broken'), ARCHIVE_KEY);
  await page.goto('/events');
  await page.getByRole('button', { name: '同じメンバーで始める' }).click();
  await expect(storageWarning(page).first()).toContainText('一覧を読み込めません');
  expect(await page.evaluate((key) => localStorage.getItem(key), ARCHIVE_KEY)).toBe('broken');
  expect(await currentName(page)).toBe('箱根1泊2日');
});
