import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { serializeState, STORAGE_KEY } from '../../src/lib/persistence/storage';
import { trip } from '../fixtures';
import { goToStep } from './page-arrows';

/** 宿泊 48,000・レンタカー 12,000・昼食 6,400 は全員、お酒 9,600 は3人。4人で 76,000 */
async function open(page: Page, state: Parameters<typeof serializeState>[0] = trip) {
  await page.addInitScript(
    ([key, raw]) => {
      if (!localStorage.getItem(key)) localStorage.setItem(key, raw);
    },
    [STORAGE_KEY, serializeState(state)] as const,
  );
  await page.goto('/');
}
async function add(page: Page, name: string) {
  await page.getByLabel('メンバーの名前', { exact: true }).fill(name);
  await page.getByRole('button', { name: '追加', exact: true }).click();
}
const panel = (page: Page, name: string) =>
  page.getByRole('region', { name: `${name}を支払いに含める` });

test('someone who joins later can be included in recorded expenses at once', async ({ page }) => {
  await open(page);
  await add(page, 'そら');
  const join = panel(page, 'そら');
  await expect(join).toBeInViewport();
  await expect(join.getByRole('checkbox')).toHaveCount(4);
  await expect(join.getByRole('checkbox', { checked: true })).toHaveCount(3);
  await expect(join.getByRole('checkbox', { name: /お酒/ })).not.toBeChecked();
  const report = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();
  expect(report.violations).toEqual([]);

  await join.getByRole('button', { name: 'そらを支払いに含める' }).click();
  await expect(join).toBeHidden();
  await goToStep(page, '/result');
  // (48,000 + 12,000 + 6,400) ÷ 5人
  await expect(page.getByTestId('balance-row').filter({ hasText: 'そら' })).toContainText(
    '¥13,280',
  );
  await page.reload();
  await expect(page.getByTestId('balance-row').filter({ hasText: 'そら' })).toContainText(
    '¥13,280',
  );
});

test('including can be undone, postponed, and started again after a reload', async ({ page }) => {
  await open(page);
  await add(page, 'そら');
  await panel(page, 'そら').getByRole('button', { name: 'そらを支払いに含める' }).click();
  await page.getByRole('button', { name: '元に戻す' }).click();
  await expect(page.getByText('そらは、まだどの支払いにも入っていません。')).toBeVisible();
  const payments = () =>
    page.evaluate((key) => JSON.parse(localStorage.getItem(key)!).data.payments, STORAGE_KEY);
  expect(await payments()).toEqual(trip.payments);

  await page.reload();
  await page.getByRole('button', { name: 'そらを支払いに含める' }).click();
  await panel(page, 'そら').getByRole('button', { name: 'いまは含めない' }).click();
  await expect(panel(page, 'そら')).toBeHidden();
  expect(await payments()).toEqual(trip.payments);
});

test('two people can join one after the other', async ({ page }) => {
  await open(page);
  for (const name of ['そら', 'なお']) {
    await add(page, name);
    await expect(panel(page, name).getByRole('checkbox', { checked: true })).toHaveCount(3);
    await panel(page, name)
      .getByRole('button', { name: `${name}を支払いに含める` })
      .click();
    await expect(panel(page, name)).toBeHidden();
  }
  await goToStep(page, '/payments');
  await expect(
    page.getByTestId('payment-list').locator('li').filter({ hasText: '宿泊' }),
  ).toContainText('(6人)');
});

test('expenses split by ratio are left for the person to decide', async ({ page }) => {
  const [first, ...rest] = trip.payments;
  await open(page, {
    ...trip,
    payments: [{ ...first, split: { type: 'ratio', values: [2, 1, 1, 1] } }, ...rest],
  });
  await add(page, 'そら');
  await expect(panel(page, 'そら').getByRole('checkbox')).toHaveCount(3);
  await expect(panel(page, 'そら')).toContainText('比率や金額を決めた支払いは');
});

test('nothing is asked before any expense is recorded', async ({ page }) => {
  await open(page, { ...trip, payments: [] });
  await add(page, 'そら');
  await expect(page.getByTestId('member-list')).toContainText('そら');
  await expect(page.getByRole('button', { name: 'そらを支払いに含める' })).toHaveCount(0);
  await expect(page.getByLabel('メンバーの名前', { exact: true })).toBeFocused();
});
