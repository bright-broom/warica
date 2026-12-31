import AxeBuilder from '@axe-core/playwright';
import { expect, type Page } from '@playwright/test';

/** 画面全体が、横にはみ出していない */
export async function expectNoOverflow(page: Page) {
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    'the page should not scroll sideways',
  ).toBe(true);
}

export const auditAccessibility = (page: Page) =>
  new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();

/** WCAG 2.1 の A と AA の、機械で分かる問題がない */
export async function expectAccessible(page: Page) {
  // 現れる途中の薄い色を、読みにくい色と取り違えない
  await page.waitForFunction(() =>
    document
      .getAnimations()
      .every(
        ({ playState, effect }) =>
          playState !== 'running' || effect?.getComputedTiming().iterations === Infinity,
      ),
  );
  expect((await auditAccessibility(page)).violations).toEqual([]);
}

/** 画面の中で起きたエラーを集める。最後に空であることを確かめる */
export function collectPageErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('pageerror', ({ message }) => errors.push(message));
  return errors;
}
