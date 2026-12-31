import { expect, test } from '@playwright/test';
import { parseState } from '../../src/lib/persistence/storage';
import type { WarikanState } from '../../src/lib/domain/types';
import { collectPageErrors } from './support/checks';
import { eventNameField } from './support/screen';
import { savedRaw, seedEvent } from './support/storage';

test('typing an event name with 6,000 payments survives an immediate reload', async ({ page }) => {
  const state: WarikanState = {
    eventName: '旅行',
    lastUpdated: '2026-09-13T00:00:00.000Z',
    members: [
      { id: 'a', name: 'あおい' },
      { id: 'b', name: 'はる' },
    ],
    payments: Array.from({ length: 6_000 }, (_, i) => ({
      id: `p${i}`,
      payerId: 'a',
      amount: 1_001,
      participantIds: ['a', 'b'],
      memo: '',
      createdAt: '2026-09-13T00:00:00.000Z',
    })),
  };
  const errors = collectPageErrors(page);
  await seedEvent(page, state);
  await page.goto('/');
  const name = eventNameField(page);
  await expect(name).toHaveValue('旅行');
  await name.fill('');
  await name.pressSequentially('Updated');
  await page.reload();
  await expect(name).toHaveValue('Updated');
  const loaded = parseState(await savedRaw(page));
  expect(loaded.ok).toBe(true);
  if (!loaded.ok) throw new Error(loaded.error.key);
  expect(loaded.data).toEqual({ ...state, eventName: 'Updated', lastUpdated: expect.any(String) });
  expect(errors).toEqual([]);
});
