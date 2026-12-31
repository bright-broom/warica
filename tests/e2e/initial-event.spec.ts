import { expect, test } from '@playwright/test';
import { STORAGE_KEY } from '../../src/lib/persistence/storage';
import {
  addPaymentButton,
  amountField,
  eventNameField,
  memberRows,
  openDetails,
  participantBox,
  payer,
} from './support/screen';
import { goToStep } from './support/steps';

test('first use needs only an amount, preserves the unsaved draft on reload, and settles A and B', async ({
  page,
}) => {
  await page.goto('/');
  await expect(eventNameField(page)).toHaveValue('みんなでごはん');
  await expect(memberRows(page)).toHaveCount(2);
  await expect(page.getByRole('button', { name: 'Aの名前を編集', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Bの名前を編集', exact: true })).toBeVisible();
  await page.getByRole('link', { name: '支払いを記録する', exact: true }).click();
  await expect(payer(page, 'A')).toBeChecked();
  await openDetails(page);
  await expect(participantBox(page, 'A')).toBeChecked();
  await expect(participantBox(page, 'B')).toBeChecked();
  await amountField(page).fill('1001');
  // No ledger has been saved yet: defaults must keep the same identity across loads.
  expect(await page.evaluate((key) => localStorage.getItem(key), STORAGE_KEY)).toBeNull();
  await page.reload();
  await expect(amountField(page)).toHaveValue('1001');
  await openDetails(page);
  await expect(participantBox(page, 'B')).toBeChecked();
  await addPaymentButton(page).click();
  await page.getByRole('link', { name: '精算結果を見る', exact: true }).click();
  const transfer = page.getByTestId('transfer-list');
  await expect(transfer).toContainText('¥500');
  await expect(
    page.getByRole('button', { name: 'BからAへの送金をコピー', exact: true }),
  ).toBeVisible();
  await goToStep(page, '/');
  await eventNameField(page).fill('京都旅行');
  await page.getByRole('button', { name: 'Aの名前を編集', exact: true }).click();
  await page.getByLabel('新しい名前').fill('あおい');
  await page.getByRole('button', { name: '名前を保存', exact: true }).click();
  await page.reload();
  await expect(eventNameField(page)).toHaveValue('京都旅行');
  await expect(page.getByTestId('member-list')).toContainText('あおい');
  await expect(page.getByRole('button', { name: 'Aの名前を編集', exact: true })).toHaveCount(0);
});

test('deliberately removed members and a blank saved event are never refilled', async ({
  page,
}) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Bを削除', exact: true }).click();
  await page.reload();
  await expect(memberRows(page)).toHaveCount(1);
  await expect(page.getByTestId('member-list')).toContainText('A');
  await page.getByRole('button', { name: 'Aを削除', exact: true }).click();
  await eventNameField(page).fill('');
  await page.reload();
  await expect(eventNameField(page)).toHaveValue('');
  await expect(page.getByTestId('member-list')).toHaveCount(0);
  await expect(page.getByRole('button', { name: '支払いを記録する', exact: true })).toBeDisabled();
});
