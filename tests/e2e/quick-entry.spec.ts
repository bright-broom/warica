import { expect, test } from '@playwright/test';
import { trip } from '../fixtures';
import { serializeState, STORAGE_KEY } from '../../src/lib/persistence/storage';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(
    ([key, raw]) => {
      if (!localStorage.getItem(key)) localStorage.setItem(key, raw);
    },
    [STORAGE_KEY, serializeState({ ...trip, payments: [] })] as const,
  );
});

test('one sentence becomes several checked payments', async ({ page }) => {
  await page.goto('/payments');
  await page.getByLabel('支払いの文').fill('宿48000あおい、タクシー3200はる りく以外');
  const preview = page.getByTestId('quick-entry-preview');
  await expect(preview.locator('li')).toHaveCount(2);
  await expect(preview.locator('li').first()).toContainText('¥48,000');
  await expect(preview.locator('li').first()).toContainText('全員で割る');
  await expect(preview.locator('li').last()).toContainText('あおい、はる、ゆいで割る');
  await page.getByRole('button', { name: '2件を追加する' }).click();
  await expect(page.getByLabel('支払いの文')).toHaveValue('');
  const list = page.getByTestId('payment-list').locator('li');
  await expect(list).toHaveCount(2);
  await page.reload();
  await expect(list).toHaveCount(2);
});

test('an unknown payer must be chosen, and a wrong row can be dropped', async ({ page }) => {
  await page.goto('/payments');
  const text = page.getByLabel('支払いの文');
  await text.fill('宿48000、会員番号12345');
  await expect(page.getByRole('button', { name: '2件を追加する' })).toBeDisabled();
  await page.getByRole('button', { name: '会員番号を外す' }).click();
  await page.getByLabel('宿を支払った人').selectOption({ label: 'はる' });
  // 書き足しても、選んだ人は残る
  await text.fill('宿48000、会員番号12345、昼食3000あおい');
  await expect(page.getByLabel('宿を支払った人')).toHaveValue(
    trip.members.find(({ name }) => name === 'はる')!.id,
  );
  await page.getByRole('button', { name: '2件を追加する' }).click();
  await expect(page.getByTestId('payment-list').locator('li')).toHaveCount(2);
  await text.fill('楽しかった');
  await expect(page.getByText('金額が見つかりません', { exact: false })).toBeVisible();
});

test('other languages keep the form without it', async ({ page }) => {
  await page.goto('/en/payments');
  await expect(page.locator('#amount')).toBeVisible();
  await expect(page.locator('#quick-entry')).toHaveCount(0);
});

test('added payments can be undone, and an unfinished sentence survives moving away', async ({
  page,
}) => {
  await page.goto('/payments');
  const text = page.getByLabel('支払いの文');
  const list = page.getByTestId('payment-list').locator('li');
  await text.fill('宿48000あおい、昼食三千円はる');
  await page.reload();
  await expect(text).toHaveValue('宿48000あおい、昼食三千円はる');
  await page.getByRole('button', { name: '2件を追加する' }).click();
  await expect(list).toHaveCount(2);
  await page.getByRole('button', { name: '元に戻す' }).click();
  await expect(list).toHaveCount(0);
  await expect(text).toHaveValue('宿48000あおい、昼食三千円はる');
});

test('an amount in another currency waits for a rate, and is never taken as yen', async ({
  page,
}) => {
  await page.goto('/payments');
  const text = page.getByLabel('支払いの文');
  const preview = page.getByTestId('quick-entry-preview').locator('li');
  await text.fill('夕食30ドルあおい、宿48000はる');
  await expect(preview.first()).toContainText('$30.00');
  await expect(page.getByRole('button', { name: '2件を追加する' })).toBeDisabled();
  await page.locator('#quick-rate-USD').fill('155.2');
  await expect(preview.first()).toContainText('¥4,656');
  await page.getByRole('button', { name: '2件を追加する' }).click();
  await expect(page.getByTestId('payment-list')).toContainText('1 USD = 155.2 JPY');
  // 次からは、前のレートを使う
  await text.fill('水2ドルあおい');
  await expect(preview.first()).toContainText('¥310');
});
