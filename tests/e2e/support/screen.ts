import { expect, type BrowserContext, type Page } from '@playwright/test';

/*
 * 画面の部品と操作。画面の文が変わったときは、ここだけを直す。
 */
export const eventNameField = (page: Page) => page.getByLabel('イベント名', { exact: true });
export const memberNameField = (page: Page) => page.getByLabel('メンバーの名前', { exact: true });
export const memberRows = (page: Page) => page.getByTestId('member-list').locator('li');

export const amountField = (page: Page) => page.getByLabel('金額', { exact: true });
export const memoField = (page: Page) => page.getByLabel('何の支払い？');
export const addPaymentButton = (page: Page) =>
  page.getByRole('button', { name: 'この支払いを追加する', exact: true });
export const paymentRows = (page: Page) => page.getByTestId('payment-list').locator('li');
/** 支払った人を、並んだ名前から選ぶ */
export const payer = (page: Page, name: string) =>
  page.getByLabel('支払った人', { exact: true }).getByRole('radio', { name, exact: true });
/** 誰も選ばれていない状態を確かめるときに使う */
export const chosenPayers = (page: Page) =>
  page.getByLabel('支払った人', { exact: true }).getByRole('radio', { checked: true });
/** 割り勘に含める人。先に openDetails で開く */
export const participantBox = (page: Page, name: string) =>
  page.getByRole('checkbox', { name, exact: true });

export const resetButton = (page: Page) =>
  page.getByRole('button', { name: '支払いをリセット', exact: true });
export const retryButton = (page: Page) =>
  page.getByRole('button', { name: '保存を再試行', exact: true });
/** 別の画面で保存データが変わったときに出る */
export const loadLatestButton = (page: Page) =>
  page.getByRole('button', { name: '最新の保存データを読み込む', exact: true });
export const unreadableNotice = (page: Page) =>
  page.getByRole('heading', { name: '保存データを確認してください' });
/** 画面の中の警告。保存の失敗や、別の画面での変更を伝える */
export const storageWarning = (page: Page) => page.locator('main [role=alert]');

export async function addMembers(page: Page, names: readonly string[]) {
  for (const name of names) {
    await memberNameField(page).fill(name);
    await page.getByRole('button', { name: '追加', exact: true }).click();
  }
}

/** 最初の画面からイベントを作り、支払いの画面へ進む */
export async function createEvent(page: Page, name: string, names: readonly string[]) {
  await page.goto('/');
  await eventNameField(page).fill(name);
  await addMembers(page, names);
  await page.getByRole('link', { name: '支払いを記録する', exact: true }).click();
  await expect(page).toHaveURL(/\/payments$/);
}

/** 3人の旅行を作り、支払いの画面へ進む */
export const startTrip = (page: Page) =>
  createEvent(page, '週末の京都旅行', ['あおい', 'はる', 'りく']);

/** 同じ端末の別のタブで、イベント名を変える。使い終わったら閉じる */
export async function renameInAnotherTab(context: BrowserContext, name: string): Promise<Page> {
  const other = await context.newPage();
  await other.goto('/');
  await eventNameField(other).fill(name);
  return other;
}

export async function addPayment(page: Page, value: string, what?: string) {
  await amountField(page).fill(value);
  if (what !== undefined) await memoField(page).fill(what);
  await addPaymentButton(page).click();
}

/** たたんである「割る人・割り方」を開く。変えてあるときは最初から開いている */
export async function openDetails(page: Page) {
  const details = page.getByRole('button', { name: /^割り勘に含める人/ });
  if ((await details.getAttribute('aria-expanded')) !== 'true') await details.click();
}

/** 確認の画面で、ボタンを選ぶ */
export const answer = (page: Page, choice: string) =>
  page.getByRole('alertdialog').getByRole('button', { name: choice, exact: true }).click();

/** バックアップのファイルを選び、確認の画面を出す */
export const offerBackup = (page: Page, raw: string) =>
  page.getByLabel('バックアップファイル').setInputFiles({
    name: 'backup.json',
    mimeType: 'application/json',
    buffer: Buffer.from(raw),
  });

export async function importBackup(page: Page, raw: string) {
  await offerBackup(page, raw);
  await answer(page, '読み込む');
}
