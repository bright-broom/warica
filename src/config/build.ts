/** iOS アプリに同梱する書き出しか。書き出すとき（サーバー側）だけで使う */
export const isAppBuild = process.env.CAPACITOR_BUILD === '1';
