import { expect, test, type Page } from '@playwright/test';
import { expectAccessible } from './support/checks';
import { captureClipboard, copiedText } from './support/clipboard';
import {
  addPayment,
  amountField,
  answer,
  eventNameField,
  memberNameField,
  memberRows,
  memoField,
  renameInAnotherTab,
  resetButton,
  storageWarning,
} from './support/screen';
import { goToStep } from './support/steps';
import { failStorage, savedDraft, savedEvent, savedRaw, seedEvent } from './support/storage';

const event = {
  eventName: '週末の旅行',
  lastUpdated: '2026-09-14T00:00:00.000Z',
  members: [
    { id: 'a', name: 'あおい' },
    { id: 'b', name: 'はる' },
  ],
  payments: [
    {
      id: 'p',
      payerId: 'a',
      participantIds: ['a', 'b'],
      amount: 3000,
      memo: '食事',
      createdAt: '2026-09-14T00:00:00.000Z',
    },
  ],
  paypayLinks: [
    {
      fromId: 'b',
      toId: 'a',
      from: 'はる',
      to: 'あおい',
      amount: 1500,
      url: 'https://qr.paypay.ne.jp/fixture-only',
    },
  ],
};
async function setup(page: Page) {
  await seedEvent(page, event);
  // 前の版の見た目の設定が残っていても、影響を受けない
  await page.addInitScript(() => localStorage.setItem('warica-appearance-v1', 'classic'));
  await page.goto('/payments');
  await amountField(page).fill('777');
  await memoField(page).fill('次の支払い');
  await page.getByRole('button', { name: '食事を編集', exact: true }).click();
  await amountField(page).fill('1234');
}
const confirmReset = (page: Page) => answer(page, 'リセットする');

for (const path of ['/payments', '/result'] as const) {
  test(`header refresh clears payments after confirmation from ${path} and keeps the group`, async ({
    page,
  }) => {
    await setup(page);
    await goToStep(page, path);
    await expect(page.locator('header').getByRole('button')).toHaveCount(1);
    await expect(page.getByRole('button', { name: 'メニュー', exact: true })).toHaveCount(0);
    await expect(page.locator('header').getByRole('status')).toHaveCount(0);
    await expect(page.locator('[data-ui=panel]').first()).toHaveCSS('border-radius', '20px');
    const saved = await savedRaw(page);
    const draft = await savedDraft(page);
    const trigger = resetButton(page);
    await trigger.click();
    const dialog = page.getByRole('alertdialog', { name: '支払いをリセット', exact: true });
    await expect(dialog).toContainText('イベント名とメンバーは残ります');
    await expect(dialog.getByRole('button', { name: 'キャンセル', exact: true })).toBeFocused();
    await dialog.getByRole('button', { name: 'キャンセル', exact: true }).click();
    await expect(trigger).toBeFocused();
    expect(await savedRaw(page)).toBe(saved);
    expect(await savedDraft(page)).toBe(draft);
    await trigger.click();
    await confirmReset(page);
    await expect(page).toHaveURL(/\/payments$/);
    await expect(amountField(page)).toHaveValue('');
    await expect(memoField(page)).toHaveValue('');
    await expect(page.getByRole('button', { name: '編集をキャンセル', exact: true })).toHaveCount(
      0,
    );
    await expect(page.getByTestId('payment-list')).toHaveCount(0);
    await expect(page.getByRole('link', { name: '精算結果を見る', exact: true })).toHaveCount(0);
    const state = await savedEvent(page);
    expect(state).toMatchObject({
      eventName: event.eventName,
      members: event.members,
      payments: [],
      paypayLinks: [],
    });
    expect(state.lastUpdated).not.toBe(event.lastUpdated);
    await page.reload();
    await expect(amountField(page)).toHaveValue('');
    await expect(page.getByTestId('payment-list')).toHaveCount(0);
    await addPayment(page, '800');
    await goToStep(page, '/result');
    await expect(page.getByTestId('transfer-list')).toContainText('¥400');
    await expect(page.getByRole('link', { name: /PayPayを開く/ })).toHaveCount(0);
  });
}

test('a tab updated while reset confirmation is open cannot be erased', async ({
  page,
  context,
}) => {
  await setup(page);
  await resetButton(page).click();
  const other = await renameInAnotherTab(context, '別タブの最新イベント');
  const latest = await savedRaw(other);
  await confirmReset(page);
  await expect(storageWarning(page)).toContainText('別の画面');
  expect(await savedRaw(page)).toBe(latest);
  await expect(amountField(page)).toHaveValue('1234');
  await expect(page.getByTestId('payment-list')).toContainText('¥3,000');
});

test('reset invalidates old drafts even when session storage writes fail', async ({ page }) => {
  await setup(page);
  await failStorage(page, ['sessionStorage']);
  await resetButton(page).click();
  await confirmReset(page);
  await expect(amountField(page)).toHaveValue('');
  await expect(storageWarning(page)).toContainText('下書きを保存できません');
  page.on('dialog', (dialog) => dialog.accept());
  await page.reload();
  await expect(amountField(page)).toHaveValue('');
  await expect(page.getByTestId('payment-list')).toHaveCount(0);
  await expect(storageWarning(page)).toHaveCount(0);
});

test('browser reload preserves the ledger and drafts; reset confirmation remains accessible', async ({
  page,
}) => {
  await setup(page);
  await page.reload();
  await expect(amountField(page)).toHaveValue('1234');
  await expect(page.getByTestId('payment-list')).toContainText('¥3,000');
  await resetButton(page).click();
  await expect(page.getByRole('alertdialog')).toBeVisible();
  await expectAccessible(page);
});

test('resetting on the first screen also clears the members and lets a new name be typed at once', async ({
  page,
}) => {
  await setup(page);
  await goToStep(page, '/');
  const saved = await savedRaw(page);
  const trigger = page.getByRole('button', { name: 'メンバーと支払いをリセット', exact: true });
  await trigger.click();
  const dialog = page.getByRole('alertdialog', { name: 'メンバーと支払いをリセット' });
  await expect(dialog).toContainText('イベント名と通貨は残ります');
  await dialog.getByRole('button', { name: 'キャンセル', exact: true }).click();
  await expect(trigger).toBeFocused();
  expect(await savedRaw(page)).toBe(saved);
  await trigger.click();
  await confirmReset(page);
  await expect(page).toHaveURL(/\/$/);
  const name = memberNameField(page);
  await expect(name).toBeFocused();
  await expect(eventNameField(page)).toHaveValue(event.eventName);
  await expect(page.getByTestId('member-list')).toHaveCount(0);
  expect(await savedEvent(page)).toMatchObject({ members: [], payments: [], paypayLinks: [] });
  for (const member of ['りく', 'なお']) {
    await name.fill(member);
    await page.getByRole('button', { name: '追加', exact: true }).click();
  }
  await page.reload();
  await expect(memberRows(page)).toHaveCount(2);
  await page.getByRole('link', { name: '支払いを記録する', exact: true }).click();
  await expect(amountField(page)).toHaveValue('');
});

test('tapping an amount copies only the digits', async ({ page }) => {
  await captureClipboard(page);
  await setup(page);
  await goToStep(page, '/result');
  await page.getByRole('button', { name: '¥1,500の数字をコピー' }).click();
  await expect.poll(() => copiedText(page)).toBe('1500');
  await expect(page.getByText('¥1,500の数字をコピーしました')).toBeVisible();
});
