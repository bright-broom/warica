import { readFile } from 'node:fs/promises';
import { expect, test, type Page } from '@playwright/test';
import { trip } from '../fixtures';
import { expectAccessible, expectNoOverflow } from './support/checks';
import { eventNameField, memberRows, paymentRows } from './support/screen';
import { savedRaw, seedEvent } from './support/storage';

/** 金額の表示を壊してから支払いの画面へ移り、画面の部品の中でエラーを起こす */
async function crash(page: Page) {
  // 読み込みの途中で壊すと、リンクを押す前に画面が切り替わる
  await expect(memberRows(page)).toHaveCount(trip.members.length);
  await page.evaluate(() => {
    const fail = () => {
      throw new Error('synthetic render failure');
    };
    Object.defineProperty(Intl.NumberFormat.prototype, 'format', { get: fail });
    Intl.NumberFormat.prototype.formatToParts = fail;
  });
  await page.locator('a[href$="/payments"]').last().click();
  await expect(page.getByTestId('crash-screen')).toBeVisible();
}

test('a broken screen explains itself, keeps the records and recovers', async ({ page }) => {
  await seedEvent(page, trip);
  await page.goto('/');
  await expect(eventNameField(page)).toHaveValue(trip.eventName);
  const before = await savedRaw(page);
  await crash(page);
  await expect(page.getByRole('heading', { name: '画面を表示できませんでした' })).toBeVisible();
  await expectNoOverflow(page);
  await expectAccessible(page);

  const downloading = page.waitForEvent('download');
  await page.getByRole('button', { name: 'バックアップを書き出す' }).click();
  expect(await readFile(await (await downloading).path(), 'utf8')).toBe(before);
  await expect(page.getByText('バックアップをダウンロードしました。')).toBeVisible();
  expect(await savedRaw(page)).toBe(before);

  await page.getByRole('button', { name: '開き直す' }).click();
  await expect(paymentRows(page)).toHaveCount(trip.payments.length);

  // 支払いの画面だけが壊れ続けるときも、メンバーの画面へは戻れる
  await page.goto('/');
  await crash(page);
  await page.getByRole('button', { name: 'メンバーに戻る' }).click();
  await expect(eventNameField(page)).toHaveValue(trip.eventName);
});

test('the broken screen speaks the language of the page', async ({ page }) => {
  await seedEvent(page, trip);
  await page.goto('/ar');
  await crash(page);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('تعذّر عرض هذه الشاشة');
  await expectNoOverflow(page);
});
