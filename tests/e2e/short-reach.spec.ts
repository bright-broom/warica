import { expect, test, type Page } from '@playwright/test';
import {
  addPayment,
  addPaymentButton,
  amountField,
  chosenPayers,
  openDetails,
  participantBox,
  payer,
  paymentRows,
} from './support/screen';
import { seedEvent } from './support/storage';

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
  await seedEvent(page, {
    eventName: '旅行',
    members: people,
    payments,
    lastUpdated: createdAt,
  });
  await page.goto('/payments');
}

test('a payment is added right beside the amount, and appears just below', async ({ page }) => {
  await start(page, 1);
  const amount = amountField(page);
  const add = addPaymentButton(page);
  const [a, b] = [(await amount.boundingBox())!, (await add.boundingBox())!];
  // 同じ高さに並び、入力欄のすぐ右にある
  expect(Math.abs(a.y + a.height / 2 - (b.y + b.height / 2))).toBeLessThan(8);
  expect(b.x - (a.x + a.width)).toBeLessThan(24);
  await payer(page, 'はる').click();
  await amount.fill('3000');
  await expect(page.locator('#payment-status')).toHaveText('1人あたり ¥1,000');
  await add.click();
  const first = paymentRows(page).first();
  await expect(first).toContainText('¥3,000');
  await expect(first).toContainText('支払った人：はる');
  await expect(amount).toBeFocused();
  // 続けて入れるときは、払った人をそのまま引き継ぐ
  await expect(payer(page, 'はる')).toBeChecked();
  await amount.fill('500');
  await amount.press('Enter');
  await expect(paymentRows(page)).toHaveCount(3);
});

test('the next step stays within reach on long pages, but not over the keyboard', async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, 'The fixed step applies to phones.');
  await start(page, 15);
  const next = page.getByRole('link', { name: '精算結果を見る' });
  await expect(next).toBeInViewport({ ratio: 1 });
  await amountField(page).focus();
  await expect(next).not.toBeInViewport();
  await amountField(page).blur();
  await next.click();
  await expect(page.getByRole('link', { name: '支払いを追加・編集する' })).toBeInViewport({
    ratio: 1,
  });
});

test('the returning step does not swallow a press on the button beside a field', async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, 'The fixed step applies to phones.');
  await start(page);
  await page.goto('/');
  const add = page.getByRole('button', { name: '追加', exact: true });
  await page.getByLabel('メンバーの名前', { exact: true }).fill('ゆい');
  // 入力中は台が退く。いつも台がある画面の下端まで、追加ボタンを動かしてから押す
  const fromBottom = () =>
    add.evaluate((button) => window.innerHeight - button.getBoundingClientRect().bottom);
  const before = await fromBottom();
  await page.evaluate(
    (padding) => {
      document.querySelector('main')!.style.paddingTop = `${padding}px`;
    },
    Math.max(0, before - 30),
  );
  // 「動きを減らす」設定では、変えた余白が次の描画で効く。届くのを待つ
  await expect.poll(fromBottom).toBeLessThan(40);
  const box = (await add.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.waitForTimeout(120);
  await page.mouse.up();
  await expect(page.getByTestId('member-list')).toContainText('ゆい');
});

test('details open by themselves only when someone is left out', async ({ page }) => {
  await start(page);
  const name = participantBox(page, 'りく');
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
  await addPayment(page, '900');
  await expect(page.getByTestId('payment-list')).toContainText('支払った人：参加者9');
});
