import { expect, test } from '@playwright/test';
import { danger, palette } from '../../src/design/theme';
import {
  addPaymentButton,
  amountField,
  createEvent,
  openDetails,
  participantBox,
} from './support/screen';
import { savedEmptyEvent } from './support/storage';

test.use({ storageState: savedEmptyEvent, colorScheme: 'dark' });

// 端末がダークモードでも、明るい配色のまま崩れない（対象者のチェックが塗りつぶされない）
test('the light-only design is unaffected by the dark colour scheme', async ({ page }) => {
  await createEvent(page, '旅行', ['あおい', 'はる']);
  await openDetails(page);
  const checkbox = participantBox(page, 'あおい');
  await expect(checkbox).toBeChecked();
  const [background, main] = await checkbox.evaluate((element) => [
    getComputedStyle(element).backgroundColor,
    getComputedStyle(document.documentElement).getPropertyValue('--brand-main'),
  ]);
  expect(background).toBe('rgba(0, 0, 0, 0)');
  expect(main.trim()).toBe(palette.main);
});

// 赤茶は、記録を消す操作だけに使う。金額と、消さない操作には使わない
test('only actions that remove records use the danger colour', async ({ page }) => {
  await createEvent(page, '旅行', ['あおい', 'はる']);
  await page.addStyleTag({ content: '* { transition: none !important; }' });
  const red = await page.evaluate((color) => {
    const sample = document.body.appendChild(document.createElement('i'));
    sample.style.color = color;
    const value = getComputedStyle(sample).color;
    sample.remove();
    return value;
  }, danger.base);
  await amountField(page).fill('1000');
  await expect(addPaymentButton(page)).not.toHaveCSS('background-color', red);
  await addPaymentButton(page).click();
  await page.getByRole('link', { name: '精算結果を見る' }).click();
  const transfers = page.getByTestId('transfer-list');
  await expect(transfers).toContainText('500');
  const colors = await transfers.evaluate((list) =>
    [list, ...list.querySelectorAll('*')].map((element) => getComputedStyle(element).color),
  );
  expect(colors).not.toContain(red);
  await page.getByRole('button', { name: /リセット/ }).click();
  const dialog = page.getByRole('alertdialog');
  await page.mouse.move(0, 0);
  await expect(dialog.getByRole('button', { name: 'リセットする' })).toHaveCSS(
    'background-color',
    red,
  );
  await expect(dialog.getByRole('button', { name: 'キャンセル' })).not.toHaveCSS(
    'background-color',
    red,
  );
});
