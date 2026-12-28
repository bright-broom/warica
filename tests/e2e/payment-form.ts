import type { Page } from '@playwright/test';

/** 支払った人を、並んだ名前から選ぶ */
export const payer = (page: Page, name: string) =>
  page.getByLabel('支払った人', { exact: true }).getByRole('radio', { name, exact: true });
/** 誰も選ばれていない状態を確かめるときに使う */
export const chosenPayers = (page: Page) =>
  page.getByLabel('支払った人', { exact: true }).getByRole('radio', { checked: true });

/** たたんである「割る人・割り方」を開く。変えてあるときは最初から開いている */
export async function openDetails(page: Page) {
  const details = page.getByRole('button', { name: /^割り勘に含める人/ });
  if ((await details.getAttribute('aria-expanded')) !== 'true') await details.click();
}
