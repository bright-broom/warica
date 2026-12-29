import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { trip } from '../fixtures';
import { serializeState, STORAGE_KEY } from '../../src/lib/persistence/storage';
import { openDetails } from './payment-form';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(
    ([key, raw]) => {
      if (!localStorage.getItem(key)) localStorage.setItem(key, raw);
    },
    [STORAGE_KEY, serializeState({ ...trip, payments: [] })] as const,
  );
  await page.goto('/payments');
});
const amount = (page: Page) => page.getByLabel('金額', { exact: true });
const rate = (page: Page) => page.locator('#rate');
const add = (page: Page) => page.getByRole('button', { name: 'この支払いを追加する' });
const rows = (page: Page) => page.getByTestId('payment-list').locator('li');

test('a payment in dollars is settled in yen, and the rate carries over', async ({ page }) => {
  await page.getByLabel('通貨').selectOption('USD');
  await amount(page).fill('30');
  await expect(add(page)).toBeDisabled();
  await expect(page.locator('#payment-status')).toHaveText('レートを入力してください');
  await rate(page).fill('155.2');
  await expect(page.locator('#converted')).toHaveValue('4656');
  await add(page).click();
  await expect(rows(page).first()).toContainText('¥4,656');
  await expect(rows(page).first()).toContainText('$30.00 ・ 1 USD = 155.2 JPY');

  // 続けて払うときは、金額だけでよい。読み直しても残る
  await amount(page).fill('10');
  await page.reload();
  await expect(rate(page)).toHaveValue('155.2');
  await add(page).click();
  await expect(rows(page)).toHaveCount(2);

  // 円に戻すと、レートの欄は消える
  await page.getByLabel('通貨').selectOption('JPY');
  await expect(rate(page)).toHaveCount(0);
  await amount(page).fill('1000');
  await add(page).click();
  await page.getByRole('link', { name: '精算結果を見る' }).click();
  await expect(page.getByRole('main')).toContainText('¥7,208');
});

test('the charged amount works out the rate', async ({ page }) => {
  await page.getByLabel('通貨').selectOption('USD');
  await amount(page).fill('30');
  await page.locator('#converted').fill('4700');
  await expect(rate(page)).toHaveValue('156.67');
  await add(page).click();
  await expect(rows(page).first()).toContainText('¥4,700');
});

test('a corrected rate can be used for the other payments too', async ({ page }) => {
  await page.getByLabel('通貨').selectOption('USD');
  for (const value of ['30', '10']) {
    await amount(page).fill(value);
    await rate(page).fill('155.2');
    await add(page).click();
  }
  await expect(rows(page)).toHaveCount(2);
  await rows(page)
    .first()
    .getByRole('button', { name: /を編集/ })
    .click();
  await expect(amount(page)).toHaveValue('10');
  await rate(page).fill('150');
  await page.getByLabel('ほかのUSDの支払いも、このレートで直す').check();
  await page.getByRole('button', { name: '変更を保存する' }).click();
  await expect(rows(page).first()).toContainText('¥1,500');
  await expect(rows(page).last()).toContainText('¥4,500');
});

test('fixed shares are entered in the currency paid, and still add up', async ({ page }) => {
  await page.getByLabel('通貨').selectOption('USD');
  await amount(page).fill('30');
  await rate(page).fill('155.2');
  await openDetails(page);
  await page.getByRole('radio', { name: '金額を決める' }).click();
  await page.getByLabel('あおいの負担額').fill('15');
  await expect(page.getByRole('main')).toContainText('¥2,328');
  await add(page).click();
  await rows(page)
    .first()
    .getByRole('button', { name: /を編集/ })
    .click();
  await expect(page.getByLabel('あおいの負担額')).toHaveValue('15');
  // 「追加しました」の知らせが現れる途中の、半透明の色を測らない
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          document
            .getAnimations()
            .filter(
              ({ playState, effect }) =>
                playState === 'running' && effect?.getTiming().iterations !== Infinity,
            ).length,
      ),
    )
    .toBe(0);
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();
  expect(violations).toEqual([]);
});
