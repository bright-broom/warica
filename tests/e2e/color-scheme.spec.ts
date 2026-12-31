import { expect, test } from '@playwright/test';
import { palette } from '../../src/design/theme';
import { createEvent, openDetails, participantBox } from './support/screen';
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
