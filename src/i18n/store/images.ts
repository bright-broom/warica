import type { GuideSlug } from '../../content/guides';
import type { Locale } from '../locales';

/** 日本語は、検索する人の困りごとに合わせて見出しを書く。ほかの言語は content の訳を使う */
export const imageHeadings: Partial<Record<Locale, Record<string, string>>> = {
  ja: {
    together: '友だちは、\nアプリなしでいい',
    share: '言いにくい金額も、\nリンクで伝わる',
    quick: 'ひとこと書けば、\nまとめて入力',
    foreign: '海外の支払いも、\nレートを入れて割り勘',
    split: '飲まない人は外す、\n多めの人は比率で',
  },
};
/**
 * 画像の並びを変える言語。書かない言語は scripts/store-images.mts の並びのまま。
 * 検索結果で見える前の3枚に、選ぶ理由を置く（相手はアプリ不要 → 金額を伝えやすい → 精算の答え）
 */
export const imageOrder: Partial<Record<Locale, readonly string[]>> = {
  ja: ['together', 'share', 'result', 'quick', 'foreign', 'split', 'members'],
};
/** 目的別のストアページ。例のイベント、画像の並び、見出しを、その目的に合わせる（日本語のみ） */
export const imagePurposes: Record<
  string,
  {
    slug: GuideSlug;
    eventName: string;
    people: string[];
    quickText: string;
    headings: Record<string, string>;
  }
> = {
  nomikai: {
    slug: 'nomikai',
    eventName: '飲み会',
    people: ['部長', 'さき', 'けん', 'みお'],
    quickText: '1次会21000部長\n2次会9200けん さき以外',
    headings: {
      split: '多めに払う人がいる\n飲み会の割り勘に',
      share: '誰がいくら払うか、\nリンクで一度に送る',
      together: 'QRコードで招待、\nみんなで記録',
      quick: '一次会も二次会も、\n書くだけでまとめて入力',
      result: '最後に送る金額まで、\n自動で計算',
    },
  },
};
/** 「ひとことで入力」の画像に書く例 */
export const quickEntrySample = '宿48000あおい、タクシー3200はる ゆい以外';

/** 外貨の支払いの画像に書く内容 */
export const foreignMemo = 'ランチ';

/** リンクを送ったときに出る画像（public/og.png）の文 */
export const ogText = {
  heading: '誰が誰に、\nいくら送る？',
  body: '立て替えを記録するだけの\n無料の割り勘アプリ',
};
