import { expect, test, type Page } from '@playwright/test';
import { DRAFT_KEY, emptyWorkspace, serializeDraft } from '../../src/lib/persistence/payment-draft';
import { expectAccessible } from './support/checks';
import {
  addMembers,
  addPayment,
  addPaymentButton,
  amountField,
  chosenPayers,
  createEvent,
  memoField,
  openDetails,
  participantBox,
  payer,
  paymentRows,
} from './support/screen';
import { goToStep } from './support/steps';
import { savedEmptyEvent, savedEvent } from './support/storage';

test.use({ storageState: savedEmptyEvent });

async function setup(page: Page) {
  await createEvent(page, '旅行', ['あおい', 'はる', 'りく']);
}

for (const restored of [false, true]) {
  test(`a removed payer never silently becomes someone else (${restored ? 'legacy draft' : 'new input'})`, async ({
    page,
  }) => {
    await setup(page);
    if (restored) {
      const stamp = (await savedEvent(page)).lastUpdated;
      const workspace = emptyWorkspace();
      workspace.draft.amount = '3001';
      workspace.draft.memo = '入力途中';
      await page.evaluate(({ key, raw }) => sessionStorage.setItem(key, raw), {
        key: DRAFT_KEY,
        raw: serializeDraft(workspace, stamp),
      });
      await page.reload();
    } else {
      await amountField(page).fill('3001');
      await memoField(page).fill('入力途中');
    }
    await goToStep(page, '/');
    await page.getByRole('button', { name: 'あおいを削除', exact: true }).click();
    await goToStep(page, '/payments');
    const submit = addPaymentButton(page);
    await expect(chosenPayers(page)).toHaveCount(0);
    await expect(submit).toBeDisabled();
    await page.reload();
    await expect(amountField(page)).toHaveValue('3001');
    await expect(memoField(page)).toHaveValue('入力途中');
    await expect(chosenPayers(page)).toHaveCount(0);
    await payer(page, 'はる').click();
    if (!restored) {
      await expectAccessible(page);
    }
    await expect(submit).toBeDisabled();
    // An implicit form submission must not filter invalid IDs and bypass the review.
    await page
      .locator('#payment-editor form')
      .evaluate((form: HTMLFormElement) => form.requestSubmit());
    await expect(page.getByTestId('payment-list')).toHaveCount(0);
    await page.getByRole('button', { name: '対象者の変更を確認', exact: true }).click();
    await expect(submit).toBeEnabled();
    await submit.click();
    const row = paymentRows(page);
    await expect(row).toHaveCount(1);
    await expect(row).toContainText('支払った人：はる');
    await expect(row).toContainText('対象：はる、りく');
    await expect(row).toContainText('¥3,001');
  });
}

test('everyone stays everyone when a member is added, and a smaller selection is left alone', async ({
  page,
}) => {
  await setup(page);
  const addLater = async (name: string) => {
    await goToStep(page, '/');
    await addMembers(page, [name]);
    await goToStep(page, '/payments');
  };
  await amountField(page).fill('3000');
  await addLater('そら');
  await openDetails(page);
  await expect(participantBox(page, 'そら')).toBeChecked();
  await page.reload();
  await openDetails(page);
  await expect(participantBox(page, 'そら')).toBeChecked();
  await addPaymentButton(page).click();
  await expect(page.getByTestId('payment-list')).toContainText('そら');

  await participantBox(page, 'りく').uncheck();
  await addLater('ゆい');
  await expect(participantBox(page, 'ゆい')).not.toBeChecked();
  await expect(participantBox(page, 'りく')).not.toBeChecked();
});

test('editing a saved payment cannot hide an invalid member selection in the separate new draft', async ({
  page,
}) => {
  await setup(page);
  await payer(page, 'りく').click();
  await openDetails(page);
  await page.getByRole('button', { name: '全員の選択を解除', exact: true }).click();
  await participantBox(page, 'りく').check();
  await addPayment(page, '1000', '登録済み');
  await payer(page, 'あおい').click();
  await page.getByRole('button', { name: '全員を選択', exact: true }).click();
  await amountField(page).fill('777');
  await memoField(page).fill('次の支払い');
  await page.getByRole('button', { name: '登録済みを編集', exact: true }).click();
  await goToStep(page, '/');
  await page.getByRole('button', { name: 'あおいを削除', exact: true }).click();
  await goToStep(page, '/payments');
  await expect(memoField(page)).toHaveValue('登録済み');
  await page.reload();
  await expect(memoField(page)).toHaveValue('登録済み');
  await amountField(page).fill('2000');
  await page.getByRole('button', { name: '変更を保存する', exact: true }).click();
  await expect(page.getByTestId('payment-list')).toContainText('¥2,000');
  await expect(amountField(page)).toHaveValue('777');
  await expect(memoField(page)).toHaveValue('次の支払い');
  await expect(chosenPayers(page)).toHaveCount(0);
  await expect(addPaymentButton(page)).toBeDisabled();
  await expect(page.getByRole('button', { name: '対象者の変更を確認', exact: true })).toBeVisible();
});
