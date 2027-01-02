import type { NextConfig } from 'next';

/*
 * 静的に書き出す（out/）。画面はサーバー処理を持たず、データはブラウザ内に保存するため、
 * HTML・JS・CSS だけで動く。配信は Cloudflare Workers の静的アセット（wrangler.jsonc）。
 * セキュリティ用のヘッダーは配信側（public/_headers）で付ける。
 */
const isAppBuild = process.env.CAPACITOR_BUILD === '1';
const nextConfig: NextConfig = {
  output: 'export',
  ...(isAppBuild ? { trailingSlash: true } : {}),
  // .app.ts は iOS アプリ用の書き出しにだけ入れる（sitemap などの決まった名前には効かない）
  pageExtensions: ['tsx', 'ts', ...(isAppBuild ? ['app.ts'] : [])],
  poweredByHeader: false,
  // 言語ごとに html を分けるため、共通の枠がない。404 のページだけは自分で枠を持つ
  experimental: { globalNotFound: true },
};

export default nextConfig;
