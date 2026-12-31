import { expect, test } from '@playwright/test';
import { collectPageErrors, expectNoOverflow } from './support/checks';
import { allowClipboard, denyClipboard, readClipboard } from './support/clipboard';
import {
  addMembers,
  addPayment,
  addPaymentButton,
  amountField,
  answer,
  eventNameField,
  importBackup,
  memberNameField,
  memberRows,
  memoField,
  openDetails,
  participantBox,
  payer,
  paymentRows,
  resetButton,
  retryButton,
  startTrip,
  storageWarning,
} from './support/screen';
import { goToStep } from './support/steps';
import { emptyEvent, failStorage, savedEmptyEvent, savedEvent, savedRaw } from './support/storage';

/** 記録から精算まで。いちばん多く使われる流れ */
test.use({ storageState: savedEmptyEvent });

test('complete flow: selected participants, immediate reload, edit, copy fallback and backup', async ({
  page,
}) => {
  const errors = collectPageErrors(page);
  await startTrip(page);
  await amountField(page).fill('3000');
  await memoField(page).fill('ランチ');
  await openDetails(page);
  await participantBox(page, 'あおい').uncheck();
  await participantBox(page, 'りく').uncheck();
  await addPaymentButton(page).click();
  await page.getByRole('link', { name: '精算結果を見る' }).click();
  await expect(page).toHaveURL(/\/result$/);
  await page.reload();
  await expect(page.getByRole('heading', { name: '精算結果', exact: true })).toBeVisible();
  const transfer = page.getByTestId('transfer-list').locator('li');
  await expect(transfer).toHaveCount(1);
  await expect(transfer).toContainText('はる');
  await expect(transfer).toContainText('あおい');
  await expect(transfer).toContainText('¥3,000');
  await expect(page.getByTestId('balance-row').filter({ hasText: 'りく' })).toContainText(
    '精算不要',
  );
  await expectNoOverflow(page);

  await denyClipboard(page);
  await page.getByRole('button', { name: '送金一覧を一括コピー' }).click();
  await expect(page.getByLabel('共有用テキスト')).toHaveValue(/はる → あおい：¥3,000/);

  await page.getByRole('link', { name: '支払いを追加・編集する' }).click();
  await page.getByRole('button', { name: 'ランチを編集' }).click();
  await amountField(page).fill('1001');
  await participantBox(page, 'あおい').check();
  await page.getByRole('button', { name: '変更を保存する' }).click();
  await expect(paymentRows(page)).toHaveCount(1);
  await expect(paymentRows(page)).toContainText('¥1,001');
  await page.getByRole('link', { name: '精算結果を見る' }).click();
  await expect(page.getByTestId('transfer-list').locator('li')).toContainText('¥500');

  const restore = await failStorage(page, ['localStorage']);
  await resetButton(page).click();
  await answer(page, 'リセットする');
  await expect(storageWarning(page)).toContainText('保存できません');
  const downloading = page.waitForEvent('download');
  await page.getByRole('button', { name: 'バックアップを書き出す', exact: true }).click();
  const file = await downloading;
  const backupPath = await file.path();
  expect(backupPath).toBeTruthy();
  await restore();
  await retryButton(page).click();
  await importBackup(page, emptyEvent);
  await expect(eventNameField(page)).toHaveValue('');
  await page.reload();
  await expect(eventNameField(page)).toHaveValue('');
  await page.getByLabel('バックアップファイル').setInputFiles(backupPath!);
  await answer(page, '読み込む');
  await expect(eventNameField(page)).toHaveValue('週末の京都旅行');
  await expectNoOverflow(page);
  expect(errors).toEqual([]);
});

test('validation preserves rejected input and protects members referenced by payments', async ({
  page,
}) => {
  await startTrip(page);
  await amountField(page).fill('1.5');
  await expect(addPaymentButton(page)).toBeDisabled();
  await addPayment(page, '1');
  await expect(paymentRows(page)).toHaveCount(1);
  await page.getByRole('link', { name: 'メンバーに戻る' }).click();
  await addMembers(page, ['あおい']);
  await expect(memberNameField(page)).toHaveValue('あおい');
  await expect(storageWarning(page)).toContainText('同じ名前');
  await page.getByRole('button', { name: 'はるを削除' }).click();
  await expect(storageWarning(page)).toContainText('支払いに含まれる');
  await expect(memberRows(page)).toHaveCount(3);
  await page.getByRole('button', { name: 'あおいの名前を編集' }).click();
  await page.getByLabel('新しい名前').fill('あおいさん');
  await page.getByRole('button', { name: '名前を保存' }).click();
  await expectNoOverflow(page);
});

test('empty and populated screens fit the viewport with long names', async ({ page }, testInfo) => {
  await page.goto('/');
  await expect(
    page.getByRole('heading', { name: 'メンバー', exact: true, level: 1 }),
  ).toBeVisible();
  await expectNoOverflow(page);
  await page.screenshot({
    path: `artifacts/${testInfo.project.name}-home.png`,
    fullPage: true,
    animations: 'disabled',
  });
  await eventNameField(page).fill('長いイベント名'.repeat(6));
  await addMembers(page, ['とても長い名前のメンバーあいうえお', 'VeryLongMemberNameAB']);
  await expectNoOverflow(page);
  await page.getByRole('link', { name: '支払いを記録する' }).click();
  await amountField(page).fill('1000000');
  await memoField(page).fill('長い支払いのメモ'.repeat(10));
  await expectNoOverflow(page);
  await addPaymentButton(page).click();
  await expectNoOverflow(page);
  await page.getByRole('link', { name: '精算結果を見る' }).click();
  await expect(page.getByRole('heading', { name: '精算結果', exact: true })).toBeVisible();
  await expectNoOverflow(page);
  await page.screenshot({
    path: `artifacts/${testInfo.project.name}-result.png`,
    fullPage: true,
    animations: 'disabled',
  });
});

test('clipboard success, deletion cancellation and stale-tab protection', async ({
  page,
  context,
  browserName,
}) => {
  await allowClipboard(context, browserName);
  await startTrip(page);
  await addPayment(page, '3000', 'ホテル');
  await page.getByRole('button', { name: 'ホテルを削除' }).click();
  await answer(page, 'キャンセル');
  await expect(paymentRows(page)).toHaveCount(1);
  await page.getByRole('link', { name: '精算結果を見る' }).click();
  await page.getByRole('button', { name: '送金一覧を一括コピー' }).click();
  await expect(
    page
      .getByRole('status')
      .filter({ hasText: 'コピーしました。メッセージアプリなどに貼り付けて送れます。' }),
  ).toBeVisible();
  expect(await readClipboard(page)).toBe(
    '週末の京都旅行｜精算結果\n合計 ¥3,000 / 3人 / 1件\n\nはる → あおい：¥1,000\nりく → あおい：¥1,000\n\nWARICA（無料の割り勘アプリ）で計算\nhttps://warica.bright-broom.com',
  );
  await goToStep(page, '/');
  await expect(eventNameField(page)).toHaveValue('週末の京都旅行');
  const stale = await context.newPage();
  await stale.goto('/');
  await expect(eventNameField(stale)).toHaveValue('週末の京都旅行');
  await eventNameField(page).fill('先に保存した旅行');
  await eventNameField(stale).fill('別タブの入力');
  await expect(storageWarning(stale)).toContainText('別の画面で保存データが変更');
  await expect(eventNameField(stale)).toHaveValue('別タブの入力');
  expect((await savedEvent(page)).eventName).toBe('先に保存した旅行');
  await stale.close();
});

test('payment drafts survive route changes and continuous entry keeps payer and participants', async ({
  page,
  isMobile,
}) => {
  await startTrip(page);
  if (isMobile) {
    await addPaymentButton(page).evaluate((element) => element.scrollIntoView({ block: 'center' }));
    const submit = await addPaymentButton(page).boundingBox();
    await expect(page.getByRole('navigation', { name: '割り勘の手順' })).toBeHidden();
    expect(submit && submit.y + submit.height <= page.viewportSize()!.height).toBeTruthy();
  }
  await payer(page, 'はる').click();
  await amountField(page).fill('１２，８００');
  await expect(amountField(page)).toHaveValue('12800');
  await memoField(page).press('Enter');
  await expect(amountField(page)).toBeFocused();
  await page.getByLabel('宿泊', { exact: true }).click();
  await openDetails(page);
  await participantBox(page, 'りく').uncheck();
  await goToStep(page, '/');
  await goToStep(page, '/payments');
  await expect(page).toHaveURL(/\/payments$/);
  await page.reload();
  await expect(amountField(page)).toHaveValue('12800');
  await expect(memoField(page)).toHaveValue('宿泊');
  await expect(participantBox(page, 'りく')).not.toBeChecked();
  await addPaymentButton(page).click();
  await expect(
    page.getByRole('region', { name: /通知/ }).getByText('¥12,800 追加しました'),
  ).toBeVisible();
  await expect(amountField(page)).toHaveValue('');
  await expect(amountField(page)).toBeFocused();
  await expect(payer(page, 'はる')).toBeChecked();
  await expect(participantBox(page, 'りく')).not.toBeChecked();
  await amountField(page).fill('500');
  await memoField(page).fill('次の支払い');
  await page.getByRole('button', { name: '宿泊を編集', exact: true }).click();
  await amountField(page).fill('12000');
  await goToStep(page, '/result');
  await goToStep(page, '/payments');
  await page.reload();
  await expect(amountField(page)).toHaveValue('12000');
  await page.getByRole('button', { name: '編集をキャンセル', exact: true }).click();
  await expect(amountField(page)).toHaveValue('500');
  await expect(memoField(page)).toHaveValue('次の支払い');
  await addPaymentButton(page).click();
  await expect(paymentRows(page)).toHaveCount(2);
  await expectNoOverflow(page);
});

test('replacing an event clears drafts and individual transfers can be copied with a fallback', async ({
  page,
  context,
  browserName,
  isMobile,
}) => {
  await allowClipboard(context, browserName);
  await startTrip(page);
  const backup = await savedRaw(page);
  await amountField(page).fill('999');
  await importBackup(page, backup);
  // Import returns to members asynchronously; wait before choosing the next arrow.
  await expect(page).toHaveURL(/\/$/);
  await goToStep(page, '/payments');
  await expect(amountField(page)).toHaveValue('');
  await addPayment(page, '3000');
  await goToStep(page, '/result');
  await page.getByRole('button', { name: 'はるからあおいへの送金をコピー' }).click();
  expect(await readClipboard(page)).toBe('週末の京都旅行\nはる → あおい：¥1,000');
  await denyClipboard(page);
  await page.getByRole('button', { name: 'りくからあおいへの送金をコピー' }).click();
  await expect(page.getByLabel('共有用テキスト')).toHaveValue(
    '週末の京都旅行\nりく → あおい：¥1,000',
  );
  await goToStep(page, '/payments');
  await amountField(page).fill('800');
  await importBackup(page, emptyEvent);
  await expect(page).toHaveURL(/\/$/);
  await eventNameField(page).fill('新しい集まり');
  await addMembers(page, ['A', 'B']);
  await goToStep(page, '/payments');
  await expect(page).toHaveURL(/\/payments$/);
  await page.reload();
  await expect(amountField(page)).toHaveValue('');
  await expect(page.locator('footer')).toHaveCount(0);
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  const navigation = page.getByRole('navigation', { name: '割り勘の手順' });
  if (isMobile) await expect(navigation).toBeHidden();
  else await expect(navigation).toBeInViewport();
  await expectNoOverflow(page);
});
