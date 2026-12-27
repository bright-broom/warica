import type { Currency } from '@/lib/domain/currency';
import type { MessageKey } from './types';

/** 金額は、表示する言語が決まってから整える */
export type Money = { readonly amount: number; readonly currency: Currency };
export type MessageParams = Readonly<Record<string, string | number | Money>>;
/** 計算・保存の処理が返す知らせ。文は持たず、画面が利用者の言語で表示する */
export type Notice = { readonly key: MessageKey; readonly params?: MessageParams };
export const notice = (key: MessageKey, params?: MessageParams): Notice => ({
  key,
  ...(params ? { params } : {}),
});
export const failure = (key: MessageKey, params?: MessageParams) =>
  ({ ok: false, error: notice(key, params) }) as const;
