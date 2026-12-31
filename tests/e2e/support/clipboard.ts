import type { BrowserContext, Page } from '@playwright/test';

/** 本物のクリップボードを使えるようにする。WebKit には、書き込みの許可の項目がない */
export const allowClipboard = (context: BrowserContext, browserName: string) =>
  context.grantPermissions(
    browserName === 'webkit' ? ['clipboard-read'] : ['clipboard-read', 'clipboard-write'],
  );

export const readClipboard = (page: Page) => page.evaluate(() => navigator.clipboard.readText());

/** 書き込みを断る。read を渡すと、貼り付けではその文字を返す（null なら、それも断る） */
export async function denyClipboard(page: Page, read: string | null = null) {
  await page.evaluate((text) => {
    const denied = () => Promise.reject(new Error('denied'));
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        readText: () => (text === null ? denied() : Promise.resolve(text)),
        writeText: denied,
      },
    });
  }, read);
}

/** コピーした文字を、本物のクリップボードの代わりに画面の中へ残す。画面を開く前に呼ぶ */
export async function captureClipboard(target: Page | BrowserContext) {
  await target.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: async (text: string) => {
          (window as unknown as { __copied: string }).__copied = text;
        },
      },
    });
  });
}

/** captureClipboard で残した、最後にコピーした文字 */
export const copiedText = (page: Page) =>
  page.evaluate(() => (window as unknown as { __copied: string }).__copied);
