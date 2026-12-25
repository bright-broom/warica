/** 公開先と App Store の情報。リンクはすべてここから作る。 */
export const site = {
  origin: 'https://warica.brightbroom.dpdns.org',
  appStoreId: '6842946495',
  appStoreUrl: 'https://apps.apple.com/jp/app/id6842946495',
  reviewUrl: 'https://apps.apple.com/jp/app/id6842946495?action=write-review',
  issuesUrl: 'https://github.com/bright-broom/warica/issues',
} as const;

/** 共有した文章の最後に付ける1行。受け取った人が、何で計算したかと開き方を分かるようにする。 */
export const withCredit = (text: string): string =>
  `${text}\n\nWARICA（無料の割り勘アプリ）で計算\n${site.origin}`;
