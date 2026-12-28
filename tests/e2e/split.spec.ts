import { openDetails } from './payment-form';
import { expect, test } from '@playwright/test';
import { trip } from '../fixtures';
import { serializeState, STORAGE_KEY } from '../../src/lib/persistence/storage';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(
    ([key, raw]) => {
      if (!localStorage.getItem(key)) localStorage.setItem(key, raw);
    },
    [STORAGE_KEY, serializeState(trip)] as const,
  );
});

test('an expense can be split by ratio, then edited into fixed amounts', async ({ page }) => {
  await page.goto('/payments');
  const list = page.getByTestId('payment-list').locator('li').first();
  await page.getByLabel('金額', { exact: true }).fill('10000');
  await openDetails(page);
  await page.getByRole('radio', { name: '比率で割る' }).click();
  await page.getByLabel('あおいの比率').fill('2');
  await expect(page.getByText('¥2,000〜¥4,000')).toBeVisible();
  await page.getByLabel('はるの比率').fill('0');
  await expect(page.getByRole('button', { name: 'この支払いを追加する' })).toBeDisabled();
  await page.getByLabel('はるの比率').fill('');
  await page.getByRole('button', { name: 'この支払いを追加する' }).click();
  await expect(list).toContainText('あおい ¥4,000');

  // 次の支払いは均等に戻る
  await expect(page.getByRole('radio', { name: '均等に割る' })).toHaveAttribute(
    'aria-checked',
    'true',
  );
  await list.getByRole('button', { name: /を編集/ }).click();
  await expect(page.getByLabel('あおいの比率')).toHaveValue('2');
  await page.getByRole('radio', { name: '金額を決める' }).click();
  await page.getByLabel('あおいの負担額').fill('12000');
  await expect(page.getByText('負担額の合計が¥2,000多くなっています')).toBeVisible();
  await page.getByLabel('あおいの負担額').fill('7000');
  await page.reload();
  await expect(page.getByLabel('あおいの負担額')).toHaveValue('7000');
  await page.getByRole('button', { name: '変更を保存する' }).click();
  await expect(list).toContainText('あおい ¥7,000');
  await expect(list).toContainText('はる ¥1,000');
});

test('marking transfers as paid keeps the rest, and can be undone', async ({ page }) => {
  await page.goto('/result');
  const transfers = page.getByTestId('transfer-list').locator('li');
  await expect(transfers).toHaveCount(3);
  const others = (await transfers.allInnerTexts()).slice(1);
  await transfers
    .first()
    .getByRole('button', { name: /送金済みにする/ })
    .click();
  await expect(transfers).toHaveCount(2);
  expect(await transfers.allInnerTexts()).toEqual(others);
  await page.reload();
  await expect(page.getByTestId('paid-list')).toContainText('ゆい → あおい：¥16,600');
  await transfers
    .first()
    .getByRole('button', { name: /送金済みにする/ })
    .click();
  await transfers
    .first()
    .getByRole('button', { name: /送金済みにする/ })
    .click();
  await expect(page.getByRole('heading', { name: '精算完了' })).toBeVisible();
  await page.getByRole('button', { name: 'ゆいからあおいへの送金を未送金に戻す' }).click();
  await expect(transfers).toHaveCount(1);
});
