import { expect, test } from '@playwright/test';
import { STORAGE_KEY } from '../../src/lib/persistence/storage';
import { expectNoOverflow } from './support/checks';
import {
  addMembers,
  addPayment,
  amountField,
  answer,
  chosenPayers,
  eventNameField,
  importBackup,
  loadLatestButton,
  memberNameField,
  memberRows,
  memoField,
  paymentRows,
  renameInAnotherTab,
  resetButton,
  retryButton,
  startTrip,
  storageWarning,
  unreadableNotice,
} from './support/screen';
import { goToStep } from './support/steps';
import {
  corruptSavedEvent,
  denyStorageOnLoad,
  emptyEvent,
  failStorage,
  savedDraft,
  savedEmptyEvent,
  savedEvent,
  savedRaw,
} from './support/storage';

/** 保存できない・読めない・別の画面で変わったときに、入力と記録を失わない */
test.use({ storageState: savedEmptyEvent });

test('denied saves retain input across routes, retry persists it', async ({ page }) => {
  await page.goto('/');
  await expect(eventNameField(page)).toBeVisible();
  const restore = await failStorage(page, ['localStorage', 'sessionStorage']);
  await eventNameField(page).fill('未保存の旅行');
  await addMembers(page, ['A', 'B']);
  await expect(storageWarning(page)).toContainText('保存できません');
  await page.getByRole('link', { name: '支払いを記録する' }).click();
  await expect(chosenPayers(page)).toHaveCount(1);
  await page.getByRole('link', { name: 'メンバーに戻る' }).click();
  await expect(eventNameField(page)).toHaveValue('未保存の旅行');
  await restore();
  await retryButton(page).click();
  await expect(storageWarning(page)).toHaveCount(0);
  await page.reload();
  await expect(eventNameField(page)).toHaveValue('未保存の旅行');
  await expect(memberRows(page)).toHaveCount(2);
});

test('unreadable data is retained and direct result navigation does not claim settlement', async ({
  page,
}) => {
  await page.goto('/');
  await page.evaluate((key) => localStorage.setItem(key, '{bad'), STORAGE_KEY);
  await page.reload();
  await expect(unreadableNotice(page)).toBeVisible();
  expect(await savedRaw(page)).toBe('{bad');
  await expect(eventNameField(page)).toHaveCount(0);
  await page.evaluate(() => localStorage.clear());
  await retryButton(page).click();
  await expect(eventNameField(page)).toBeVisible();
  await page.goto('/result');
  await expect(page.getByRole('heading', { name: '支払い未登録' })).toBeVisible();
  await expect(page.getByText('送金は不要です', { exact: true })).toHaveCount(0);
  await expectNoOverflow(page);
});

test('denied storage access at startup can recover without overwriting data', async ({ page }) => {
  const restore = await denyStorageOnLoad(page, 'localStorage');
  await page.goto('/');
  await expect(unreadableNotice(page)).toBeVisible();
  await expect(storageWarning(page)).toContainText('アクセスできません');
  await restore();
  await retryButton(page).click();
  await expect(eventNameField(page)).toBeVisible();
  expect(await savedRaw(page)).toBe(emptyEvent);
});

test('a user-confirmed backup can recover an otherwise unreadable event', async ({ page }) => {
  await startTrip(page);
  await amountField(page).fill('999');
  const backup = await savedRaw(page);
  await corruptSavedEvent(page);
  await page.reload();
  await expect(unreadableNotice(page)).toBeVisible();
  await expect(
    page.getByRole('button', { name: 'バックアップを読み込む', exact: true }),
  ).toBeEnabled();
  await importBackup(page, backup);
  await expect(eventNameField(page)).toHaveValue('週末の京都旅行');
  await expect(memberRows(page)).toHaveCount(3);
  await page.reload();
  await expect(eventNameField(page)).toHaveValue('週末の京都旅行');
  await goToStep(page, '/payments');
  await expect(amountField(page)).toHaveValue('');
});

test('failed draft saves preserve inputs through cancelled reset and storage retry', async ({
  page,
}) => {
  await startTrip(page);
  await expect(page.locator('footer')).toHaveCount(0);
  await expect(
    page.getByRole('button', { name: 'バックアップを書き出す', exact: true }),
  ).toHaveCount(0);
  await expect(
    page.getByRole('button', { name: 'バックアップを読み込む', exact: true }),
  ).toHaveCount(0);
  const restore = await failStorage(page, ['sessionStorage']);
  await page.evaluate(() => (document.documentElement.dataset.beforeRefresh = 'yes'));
  await amountField(page).fill('1.5');
  await memoField(page).fill('まだ入力途中');
  await expect(storageWarning(page)).toContainText('下書きを保存できません');
  await resetButton(page).click();
  await answer(page, 'キャンセル');
  await expect(page.locator('html')).toHaveAttribute('data-before-refresh', 'yes');
  await expect(amountField(page)).toHaveValue('1.5');
  await goToStep(page, '/');
  await goToStep(page, '/payments');
  await expect(memoField(page)).toHaveValue('まだ入力途中');
  await restore();
  await retryButton(page).click();
  await expect(storageWarning(page)).toHaveCount(0);
  await page.reload();
  await expect(page.locator('html')).not.toHaveAttribute('data-before-refresh', 'yes');
  await expect(amountField(page)).toHaveValue('1.5');
  await expect(memoField(page)).toHaveValue('まだ入力途中');
  await expect(storageWarning(page)).toHaveCount(0);
});

test('unreadable draft storage can be retried without overwriting the saved draft', async ({
  page,
}) => {
  await startTrip(page);
  await amountField(page).fill('750');
  const restore = await denyStorageOnLoad(page, 'sessionStorage');
  await page.reload();
  await expect(page.getByRole('heading', { name: '下書きを確認してください' })).toBeVisible();
  await expect(amountField(page)).toHaveCount(0);
  await goToStep(page, '/');
  await expect(page).toHaveURL(/\/$/);
  await expect(eventNameField(page)).toHaveCount(0);
  await restore();
  await retryButton(page).click();
  await goToStep(page, '/payments');
  await expect(amountField(page)).toHaveValue('750');
  await expect(storageWarning(page)).toHaveCount(0);
});

for (const failure of ['quota', 'stale'] as const) {
  test(`failed backup replacement preserves the current event and draft (${failure})`, async ({
    page,
    context,
  }) => {
    await startTrip(page);
    const imported = await savedRaw(page);
    await goToStep(page, '/');
    await eventNameField(page).fill('現在のイベント');
    await goToStep(page, '/payments');
    await addPayment(page, '3000', '登録済み');
    await expect(paymentRows(page)).toHaveCount(1);
    await amountField(page).fill('777');
    await memoField(page).fill('入力途中');
    const draft = await savedDraft(page);
    let latest = await savedRaw(page);
    let restore = async () => {};
    if (failure === 'quota') restore = await failStorage(page, ['localStorage']);
    else {
      const other = await renameInAnotherTab(context, '別タブの更新');
      latest = await savedRaw(other);
      await other.close();
    }
    await importBackup(page, imported);
    await expect(storageWarning(page)).toContainText(
      failure === 'quota' ? '保存できません' : '別の画面',
    );
    await expect(page).toHaveURL(/\/payments$/);
    await expect(amountField(page)).toHaveValue('777');
    await expect(memoField(page)).toHaveValue('入力途中');
    await expect(paymentRows(page)).toContainText('登録済み');
    expect(await savedDraft(page)).toBe(draft);
    expect(await savedRaw(page)).toBe(latest);
    await expect(page.getByText('バックアップを読み込みました。', { exact: true })).toHaveCount(0);
    await goToStep(page, '/');
    await expect(eventNameField(page)).toHaveValue('現在のイベント');
    if (failure === 'quota') {
      await restore();
      await retryButton(page).click();
      await page.reload();
      await expect(eventNameField(page)).toHaveValue('現在のイベント');
      await goToStep(page, '/payments');
      await expect(amountField(page)).toHaveValue('777');
      await importBackup(page, imported);
      await expect(eventNameField(page)).toHaveValue('週末の京都旅行');
      await page.reload();
      await goToStep(page, '/payments');
      await expect(amountField(page)).toHaveValue('');
      await expect(page.getByTestId('payment-list')).toHaveCount(0);
    }
  });
}

test('backup recovery invalidates old drafts even when session storage cannot be cleared', async ({
  page,
}) => {
  await page.clock.setFixedTime(new Date('2026-09-13T00:00:00.000Z'));
  await startTrip(page);
  const backup = await savedRaw(page);
  await amountField(page).fill('999');
  const oldDraft = await savedDraft(page);
  await corruptSavedEvent(page);
  await page.reload();
  await expect(unreadableNotice(page)).toBeVisible();
  await failStorage(page, ['sessionStorage']);
  await importBackup(page, backup);
  await expect(eventNameField(page)).toHaveValue('週末の京都旅行');
  await expect(storageWarning(page)).toContainText('下書きを保存できません');
  expect(await savedDraft(page)).toBe(oldDraft);
  const restoredStamp = (await savedEvent(page)).lastUpdated;
  expect(restoredStamp).not.toBe(JSON.parse(backup).data.lastUpdated);
  page.once('dialog', (dialog) => dialog.accept());
  await page.reload();
  await goToStep(page, '/payments');
  await expect(amountField(page)).toHaveValue('');
  await expect(storageWarning(page)).toHaveCount(0);
});

test('a failed payment reset keeps the event and both new and editing drafts', async ({ page }) => {
  await startTrip(page);
  await addPayment(page, '3000', 'ランチ');
  await amountField(page).fill('777');
  await page.getByRole('button', { name: 'ランチを編集' }).click();
  await amountField(page).fill('1234');
  const saved = await savedRaw(page);
  const draft = await savedDraft(page);
  await failStorage(page, ['localStorage']);
  await resetButton(page).click();
  await answer(page, 'リセットする');
  await expect(storageWarning(page)).toContainText('保存できません');
  await expect(page).toHaveURL(/\/payments$/);
  await expect(amountField(page)).toHaveValue('1234');
  await expect(paymentRows(page)).toContainText('¥3,000');
  expect(await savedRaw(page)).toBe(saved);
  expect(await savedDraft(page)).toBe(draft);
  await page.getByRole('button', { name: '編集をキャンセル', exact: true }).click();
  await expect(amountField(page)).toHaveValue('777');
});

test('a storage conflict can be cancelled or resolved using the latest saved event without writing over it', async ({
  page,
  context,
}) => {
  await startTrip(page);
  await amountField(page).fill('777');
  await memoField(page).fill('このタブの下書き');
  const other = await renameInAnotherTab(context, '別タブのイベント');
  await goToStep(page, '/');
  await eventNameField(page).fill('このタブの未保存変更');
  await goToStep(page, '/payments');
  const draft = await savedDraft(page);
  await expect(storageWarning(page)).toContainText('別の画面');
  await resetButton(page).click();
  const dialog = page.getByRole('alertdialog');
  await expect(dialog).toContainText('最新の保存データ');
  await dialog.getByRole('button', { name: 'キャンセル', exact: true }).click();
  await expect(amountField(page)).toHaveValue('777');
  expect(await savedDraft(page)).toBe(draft);
  await loadLatestButton(page).click();
  // Re-read after confirmation, not when the confirmation was opened.
  await eventNameField(other).fill('確認中の最新更新');
  const latest = await savedRaw(other);
  await failStorage(page, ['localStorage']);
  await dialog.getByRole('button', { name: '最新を読み込む', exact: true }).click();
  await expect(eventNameField(page)).toHaveValue('確認中の最新更新');
  expect(await savedRaw(page)).toBe(latest);
  await expect(storageWarning(page)).toHaveCount(0);
  await goToStep(page, '/payments');
  await expect(amountField(page)).toHaveValue('');
  await page.reload();
  await expect(amountField(page)).toHaveValue('');
  await other.close();
});

for (const failure of ['unreadable', 'draft-deletion'] as const) {
  test(`conflict recovery keeps local input when preparation fails (${failure})`, async ({
    page,
    context,
  }) => {
    await startTrip(page);
    await amountField(page).fill('888');
    const draft = await savedDraft(page);
    const other = await renameInAnotherTab(context, '保存済みの最新イベント');
    // Detect another tab without requiring a local edit or a failed save first.
    await expect(storageWarning(page)).toContainText('別の画面');
    await expect(amountField(page)).toHaveValue('888');
    const latest = await savedRaw(other);
    const restore =
      failure === 'unreadable'
        ? await failStorage(page, ['localStorage'], 'getItem')
        : await failStorage(page, ['sessionStorage'], 'removeItem');
    await loadLatestButton(page).click();
    await answer(page, '最新を読み込む');
    await expect(storageWarning(page)).toContainText(
      failure === 'unreadable' ? 'アクセスできません' : '下書きを消去できません',
    );
    await expect(page).toHaveURL(/\/payments$/);
    await expect(amountField(page)).toHaveValue('888');
    expect(await savedDraft(page)).toBe(draft);
    await restore();
    expect(await savedRaw(page)).toBe(latest);
    await loadLatestButton(page).click();
    await answer(page, '最新を読み込む');
    await expect(eventNameField(page)).toHaveValue('保存済みの最新イベント');
    await expect(storageWarning(page)).toHaveCount(0);
    await other.close();
  });
}

test('recovery on the member page clears unsubmitted member edits', async ({ page, context }) => {
  await startTrip(page);
  await goToStep(page, '/');
  await memberNameField(page).fill('追加前の名前');
  await page.getByRole('button', { name: 'あおいの名前を編集', exact: true }).click();
  await page.getByLabel('新しい名前', { exact: true }).fill('変更前の下書き');
  const other = await renameInAnotherTab(context, '切り替え先のイベント');
  await loadLatestButton(page).click();
  await answer(page, '最新を読み込む');
  await expect(eventNameField(page)).toHaveValue('切り替え先のイベント');
  await expect(memberNameField(page)).toHaveValue('');
  await expect(page.getByLabel('新しい名前', { exact: true })).toHaveCount(0);
  await expect(page.getByTestId('member-list')).toContainText('あおい');
  await other.close();
});
