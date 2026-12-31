import type { BrowserContext, Page } from '@playwright/test';
import type { WarikanState } from '../../../src/lib/domain/types';
import { emptyState } from '../../../src/lib/domain/types';
import { DRAFT_KEY } from '../../../src/lib/persistence/payment-draft';
import { BACKUP_KEY, serializeState, STORAGE_KEY } from '../../../src/lib/persistence/storage';

type Store = 'localStorage' | 'sessionStorage';
type Method = 'getItem' | 'setItem' | 'removeItem';

export const emptyEvent = serializeState(emptyState());

/** 空のイベントを保存した人として始める。初めて開いた人のテストでは使わない */
export const savedEmptyEvent = {
  cookies: [],
  origins: [
    {
      origin: new URL(process.env.PLAYWRIGHT_BASE_URL || 'http://127.0.0.1:3100').origin,
      localStorage: [{ name: STORAGE_KEY, value: emptyEvent }],
    },
  ],
};

/** 開く前に、保存済みのイベントを入れる。開き直したときは、画面で変えた内容を残す */
export async function seedEvent(target: Page | BrowserContext, state: WarikanState) {
  await target.addInitScript(
    ([key, raw]) => {
      if (localStorage.getItem(key) === null) localStorage.setItem(key, raw);
    },
    [STORAGE_KEY, serializeState(state)] as const,
  );
}

/** 保存されているイベントの、書かれたままの文字 */
export async function savedRaw(page: Page): Promise<string> {
  const raw = await page.evaluate((key) => localStorage.getItem(key), STORAGE_KEY);
  if (raw === null) throw new Error('No event is saved.');
  return raw;
}

/** 保存されているイベントの中身 */
export const savedEvent = async (page: Page) =>
  JSON.parse(await savedRaw(page)).data as WarikanState;

/** 入力途中の支払いの、書かれたままの文字 */
export const savedDraft = (page: Page) =>
  page.evaluate((key) => sessionStorage.getItem(key), DRAFT_KEY);

/** 本体と控えの両方を、読めない内容にする */
export async function corruptSavedEvent(page: Page) {
  await page.evaluate(
    ([key, backup]) => {
      localStorage.setItem(key, '{broken');
      localStorage.setItem(backup, '{broken too');
    },
    [STORAGE_KEY, BACKUP_KEY] as const,
  );
}

/** 保存先の読み書きを失敗させる。返した関数を呼ぶと元に戻る */
export async function failStorage(
  page: Page,
  stores: readonly Store[],
  method: Method = 'setItem',
): Promise<() => Promise<void>> {
  await page.evaluate(
    ([stores, method]) => {
      const original = Storage.prototype[method] as (...args: string[]) => string | null | void;
      Object.assign(window, {
        __restoreStorage: () => Object.assign(Storage.prototype, { [method]: original }),
      });
      Object.assign(Storage.prototype, {
        [method]: function (this: Storage, ...args: string[]) {
          if (stores.some((store) => this === window[store]))
            throw method === 'setItem'
              ? new DOMException('Quota', 'QuotaExceededError')
              : new DOMException('Denied', 'SecurityError');
          return original.apply(this, args);
        },
      });
    },
    [stores, method] as const,
  );
  return () => restoreStorage(page);
}

/** 次に開いたときから、保存先に触れること自体を断る。返した関数を呼ぶと元に戻る */
export async function denyStorageOnLoad(page: Page, store: Store): Promise<() => Promise<void>> {
  await page.addInitScript((store) => {
    const original = Object.getOwnPropertyDescriptor(window, store)!;
    Object.assign(window, {
      __restoreStorage: () => Object.defineProperty(window, store, original),
    });
    Object.defineProperty(window, store, {
      configurable: true,
      get() {
        throw new DOMException('Denied', 'SecurityError');
      },
    });
  }, store);
  return () => restoreStorage(page);
}

const restoreStorage = (page: Page) =>
  page.evaluate(() => (window as unknown as { __restoreStorage: () => void }).__restoreStorage());
