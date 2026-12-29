import type { Message } from './format';
import type { Locale } from './locales';

interface QuickEntryMessages {
  title: string;
  description: string;
  label: string;
  placeholder: string;
  preview: string;
  noMemo: string;
  payerOf: Message;
  choosePayer: string;
  everyone: string;
  participants: Message;
  nobody: string;
  skip: Message;
  add: Message;
  added: Message;
  undo: string;
  needPayer: string;
  nothing: string;
  foreign: Message;
}

/**
 * 「ひとことで入力」の文。読み取りの規則が言語ごとに違うため、規則を作った言語だけに置く。
 * ここにない言語では、入力欄そのものを出さない。
 */
export const quickEntryMessages: Partial<Record<Locale, QuickEntryMessages>> = {
  ja: {
    title: 'ひとことで入力',
    description: '話すように書くだけ。チャットの貼り付けもOK',
    label: '支払いの文',
    placeholder: '例：宿48000あおい ゆい以外',
    preview: '読み取った支払い',
    noMemo: '内容なし',
    payerOf: '{memo}を支払った人',
    choosePayer: '支払った人を選ぶ',
    everyone: '全員で割る',
    participants: '{names}で割る',
    nobody: '割る人がいません',
    skip: '{memo}を外す',
    add: '{count}件を追加する',
    added: '{count}件 追加しました',
    undo: '元に戻す',
    needPayer: '支払った人を選ぶと追加できます',
    nothing: '金額が見つかりません。「宿48000あおい」のように書いてください。',
    foreign: '外貨はまだ読み取れません（{amounts}）。{currency}に直した金額で書いてください。',
  },
};
