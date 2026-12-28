import { chosenPayers, openDetails, payer } from './payment-form';
import { serializeState, STORAGE_KEY } from '../../src/lib/persistence/storage';
import { expect, test, type Page } from '@playwright/test';

const members = ['あおい', 'はる', 'りく'].map((name, i) => ({ id: `m${i}`, name }));
async function start(page: Page, count = 0, people = members) {
  const createdAt = '2026-12-20T00:00:00.000Z';
  const payments = Array.from({ length: count }, (_, i) => ({
    id: `p${i}`,
    payerId: people[0].id,
    amount: 1000 + i,
    memo: `支払い${i + 1}`,
    participantIds: people.map(({ id }) => id),
    createdAt,
  }));
  const raw = serializeState({
    eventName: '旅行',
    members: people,
    payments,
    lastUpdated: createdAt,
  });
  await page.goto('/about');
  await page.evaluate(([key, value]) => localStorage.setItem(key, value), [STORAGE_KEY, raw]);
  await page.goto('/payments');
}

test('a payment is added right beside the amount, and appears just below', async ({ page }) => {
  await start(page, 1);
  const amount = page.getByLabel('金額', { exact: true });
  const add = page.getByRole('button', { name: 'この支払いを追加する' });
  const [a, b] = [(await amount.boundingBox())!, (await add.boundingBox())!];
  // 同じ高さに並び、入力欄のすぐ右にある
  expect(Math.abs(a.y + a.height / 2 - (b.y + b.height / 2))).toBeLessThan(8);
  expect(b.x - (a.x + a.width)).toBeLessThan(24);
  await payer(page, 'はる').click();
  await amount.fill('3000');
  await expect(page.locator('#payment-status')).toHaveText('1人あたり ¥1,000');
  await add.click();
  const first = page.getByTestId('payment-list').locator('li').first();
  await expect(first).toContainText('¥3,000');
  await expect(first).toContainText('支払った人：はる');
  await expect(amount).toBeFocused();
  // 続けて入れるときは、払った人をそのまま引き継ぐ
  await expect(payer(page, 'はる')).toBeChecked();
  await amount.fill('500');
  await amount.press('Enter');
  await expect(page.getByTestId('payment-list').locator('li')).toHaveCount(3);
});

test('the next step stays within reach on long pages, but not over the keyboard', async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, 'The fixed step applies to phones.');
  await start(page, 15);
  const next = page.getByRole('link', { name: '精算結果を見る' });
  await expect(next).toBeInViewport({ ratio: 1 });
  await page.getByLabel('金額', { exact: true }).focus();
  await expect(next).not.toBeInViewport();
  await page.getByLabel('金額', { exact: true }).blur();
  await next.click();
  await expect(page.getByRole('link', { name: '支払いを追加・編集する' })).toBeInViewport({
    ratio: 1,
  });
});

test('details open by themselves only when someone is left out', async ({ page }) => {
  await start(page);
  const name = page.getByRole('checkbox', { name: 'りく', exact: true });
  await expect(name).toBeHidden();
  await openDetails(page);
  await name.uncheck();
  await page.reload();
  await expect(name).not.toBeChecked();
  await expect(page.getByRole('button', { name: /^割り勘に含める人/ })).toContainText('2 / 3人');
});

test('many members are chosen from a list instead of filling the screen', async ({ page }) => {
  await start(
    page,
    0,
    Array.from({ length: 9 }, (_, i) => ({ id: `m${i}`, name: `参加者${i + 1}` })),
  );
  await expect(chosenPayers(page)).toHaveCount(0);
  await page.getByLabel('支払った人', { exact: true }).selectOption({ label: '参加者9' });
  await page.getByLabel('金額', { exact: true }).fill('900');
  await page.getByRole('button', { name: 'この支払いを追加する' }).click();
  await expect(page.getByTestId('payment-list')).toContainText('支払った人：参加者9');
});
