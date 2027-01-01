import { expect, test } from '@playwright/test';
import { expectNoOverflow } from './support/checks';
import {
  addPayment,
  addPaymentButton,
  amountField,
  answer,
  createEvent,
  eventNameField,
  loadLatestButton,
  memberNameField,
  memoField,
  offerBackup,
  openDetails,
  participantBox,
  renameInAnotherTab,
  resetButton,
  startTrip,
} from './support/screen';
import { goToStep } from './support/steps';
import { emptyEvent, savedEmptyEvent } from './support/storage';

/** どの画面でも同じ、枠組みと操作のしかた */
test.use({ storageState: savedEmptyEvent });

test('all routes inherit the shared theme and keep a single persistent shell', async ({ page }) => {
  await startTrip(page);
  await page.addStyleTag({ content: '* { transition: none !important; }' });
  await page.getByRole('link', { name: 'メンバーに戻る' }).click();
  await expect(page.getByTestId('app-shell')).toHaveCount(1);
  await page
    .getByTestId('app-shell')
    .evaluate((shell) => shell.setAttribute('data-persisted', 'yes'));
  const primary = page.getByRole('link', { name: '支払いを記録する', exact: true });
  // 色は1か所で決め、どの画面にも届く。下の台は墨茶の地、台の上の操作は柚子色
  const dock = page.locator('[data-ui="next-step"]');
  await page.mouse.move(0, 0);
  const originalColor = await dock.evaluate((element) => getComputedStyle(element).backgroundColor);
  await page.evaluate(() => {
    document.documentElement.style.setProperty('--brand-main', 'var(--brand-accent)');
  });
  await expect
    .poll(() => dock.evaluate((element) => getComputedStyle(element).backgroundColor))
    .not.toBe(originalColor);
  const inheritedColor = await dock.evaluate(
    (element) => getComputedStyle(element).backgroundColor,
  );
  await primary.click();
  await amountField(page).fill('1001');
  const add = addPaymentButton(page);
  await page.mouse.move(0, 0);
  await expect(add).toHaveCSS('background-color', inheritedColor);
  await add.click();
  await page.getByRole('link', { name: '精算結果を見る' }).click();
  await page.mouse.move(0, 0);
  await expect(page.getByRole('button', { name: '送金一覧を一括コピー' })).toHaveCSS(
    'background-color',
    inheritedColor,
  );
  await expect(page.getByTestId('app-shell')).toHaveAttribute('data-persisted', 'yes');
  await expect(page.getByRole('main')).toHaveCount(1);
  await goToStep(page, '/');
  await expect(page.getByTestId('app-shell')).toHaveAttribute('data-persisted', 'yes');
  await expect(eventNameField(page)).toHaveValue('週末の京都旅行');
});

test('shadcn controls support keyboard selection, help, tooltips and safe confirmation focus', async ({
  page,
  context,
}) => {
  await startTrip(page);
  const choice = page.getByLabel('宿泊', { exact: true });
  const choiceBox = await choice.boundingBox();
  expect(choiceBox?.width).toBeGreaterThanOrEqual(44);
  expect(choiceBox?.height).toBeGreaterThanOrEqual(44);
  await choice.click();
  await expect(choice).toHaveAttribute('aria-checked', 'true');
  await expect(memoField(page)).toHaveValue('宿泊');
  await openDetails(page);
  const participant = participantBox(page, 'あおい');
  await participant.focus();
  await participant.press('Space');
  await expect(participant).not.toBeChecked();
  await participant.press('Space');
  await expect(participant).toBeChecked();
  const help = page.getByRole('button', { name: '計算ルール', exact: true });
  await help.click();
  await expect(help).toHaveAttribute('aria-expanded', 'true');
  await expect(
    page.getByText('割り切れない端数は、対象者の登録順に最小の単位ずつ配分します。'),
  ).toBeVisible();
  await help.click();
  await expect(help).toHaveAttribute('aria-expanded', 'false');
  const other = await renameInAnotherTab(context, '別タブのイベント');
  await expect(loadLatestButton(page)).toBeVisible();
  await other.close();
  const trigger = resetButton(page);
  await trigger.focus();
  await trigger.press('Enter');
  const dialog = page.getByRole('alertdialog', { name: '最新の保存データ' });
  await expect(dialog.getByRole('button', { name: 'キャンセル' })).toBeFocused();
  for (let i = 0; i < 4; i++) {
    await page.keyboard.press('Tab');
    expect(await dialog.evaluate((element) => element.contains(document.activeElement))).toBe(true);
  }
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
  await expect(amountField(page)).toBeVisible();
  await expectNoOverflow(page);
});

test('closing a confirmation does not take focus back from a field the user moved to', async ({
  page,
}) => {
  // WAR-016: the focus restore runs after the closing animation. On a slow CI runner it fired
  // while the next field was already being typed into, and the typed text was lost.
  await page.goto('/');
  const memberName = memberNameField(page);
  const eventName = eventNameField(page);
  await memberName.focus();
  await offerBackup(page, emptyEvent);
  const dialog = page.getByRole('alertdialog');
  await expect(dialog.getByRole('button', { name: 'キャンセル' })).toBeFocused();
  // This case needs the closing animation, which the WebKit project turns off.
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  // Close, then move to another field while the closing animation is still running
  // (the focus trap is already released then, as it was on the CI runner).
  await page.evaluate(async () => {
    const dialogElement = document.querySelector<HTMLElement>('[role="alertdialog"]')!;
    const cancel = [...dialogElement.querySelectorAll('button')].find(
      (button) => button.textContent === 'キャンセル',
    )!;
    cancel.click();
    while (dialogElement.isConnected && dialogElement.dataset.state !== 'closed')
      await new Promise(requestAnimationFrame);
    if (!dialogElement.isConnected) throw new Error('The dialog closed without an animation');
    document.getElementById('event-name')!.focus();
  });
  await expect(dialog).toBeHidden();
  // Let the deferred focus restore run before checking where focus ended up.
  await page.evaluate(() => new Promise((resolve) => setTimeout(resolve, 50)));
  await expect(eventName).toBeFocused();
  await eventName.fill('新しい集まり');
  await expect(eventName).toHaveValue('新しい集まり');
});

test('mobile actions stay in the right half with usable touch targets', async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, 'Right hand layout applies to phones.');
  async function rightHandActions() {
    const controls = page.locator(
      // 払った人の名前は、右から詰めて並べ、人数が多いと左まで届く
      'button:not([data-payer]):visible, [role="checkbox"]:visible, a[data-ui="button"]:visible',
    );
    const targets = await controls.evaluateAll((elements) =>
      elements.map((element) => ({
        box: element.getBoundingClientRect().toJSON(),
        label: element.getAttribute('aria-label') || element.textContent,
      })),
    );
    expect(targets.length).toBeGreaterThan(0);
    for (const { box, label } of targets) {
      // 送金の金額は画面の中央に置くので、1px 未満の端数は許す
      expect(box!.x + box!.width / 2, label || 'right half').toBeGreaterThan(
        page.viewportSize()!.width / 2 - 1,
      );
      expect(box!.width, label || 'touch width').toBeGreaterThanOrEqual(44);
      expect(box!.height, label || 'touch height').toBeGreaterThanOrEqual(44);
    }
    await expectNoOverflow(page);
  }
  await startTrip(page);
  const main = await page.getByRole('main').boundingBox();
  await expect(page.getByRole('navigation', { name: '割り勘の手順' })).toBeHidden();
  expect(main).not.toBeNull();
  expect(main!.y + main!.height).toBeGreaterThan(page.viewportSize()!.height - 32);
  expect(main!.y + main!.height).toBeLessThanOrEqual(page.viewportSize()!.height);
  // 本文の中の絶対配置（読み上げ専用の文字など）が文書全体を伸ばし、ヘッダーごとずれないこと
  expect(await page.evaluate(() => document.scrollingElement!.scrollHeight)).toBeLessThanOrEqual(
    page.viewportSize()!.height,
  );
  await rightHandActions();
  await goToStep(page, '/');
  await expect(memberNameField(page)).toBeVisible();
  await rightHandActions();
  await page.getByRole('button', { name: 'あおいの名前を編集' }).click();
  await rightHandActions();
  await page.getByRole('button', { name: '編集をキャンセル' }).click();
  await goToStep(page, '/payments');
  await addPayment(page, '3000');
  await rightHandActions();
  await page.getByRole('link', { name: '精算結果を見る' }).click();
  await expect(page.getByTestId('transfer-list')).toBeVisible();
  await rightHandActions();
  await page
    .getByRole('button', { name: /PayPay請求リンクを登録/ })
    .first()
    .click();
  await rightHandActions();
  await page
    .getByLabel('PayPay請求リンク', { exact: true })
    .fill('https://www.paypay.ne.jp/example');
  await page.getByRole('button', { name: 'リンク編集をキャンセル' }).click();
  await offerBackup(page, emptyEvent);
  await rightHandActions();
  await answer(page, 'キャンセル');
});

test('the chosen option looks different from the others', async ({ page }) => {
  const background = (name: string) =>
    page
      .getByRole('radio', { name, exact: true })
      .evaluate((element) => getComputedStyle(element).backgroundColor);
  await createEvent(page, '旅行', ['あおい', 'はる']);
  // 支払った人と割り方は別の部品なので、どちらも確かめる
  const chosen = await background('あおい');
  expect(chosen).not.toBe(await background('はる'));
  await page.getByRole('button', { name: /^割り勘に含める人/ }).click();
  for (const name of ['比率で割る', '均等に割る']) {
    await page.getByRole('radio', { name, exact: true }).click();
    await expect.poll(() => background(name)).toBe(chosen);
    expect(await background('金額を決める')).not.toBe(chosen);
  }
});
