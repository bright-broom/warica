import type { ja } from './ja';

type Shape<T> = { readonly [K in keyof T]: T[K] extends string ? string : Shape<T[K]> };
/** 記事・サポート・紹介ページの文。画面の文（messages）と分け、必要なページだけで読む */
export type Content = Shape<typeof ja>;
