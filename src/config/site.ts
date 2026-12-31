/** 公開先と App Store の情報。リンクはすべてここから作る。 */
export const site = {
  name: 'WARICA',
  /** ロゴの横に置く表記 */
  wordmark: 'warica',
  origin: 'https://warica.bright-broom.com',
  /** 2026-12 までの URL。公開中のアプリとこれまでの記録が頼っているので、止めずに残す */
  formerHost: 'warica.brightbroom.dpdns.org',
  appStoreId: '6842946495',
  appStoreProvider: '128639911',
  appStoreUrl: 'https://apps.apple.com/app/id6842946495',
  reviewUrl: 'https://apps.apple.com/app/id6842946495?action=write-review',
  issuesUrl: 'https://github.com/bright-broom/warica/issues',
} as const;
