import type { NextConfig } from 'next';

/*
 * 静的に書き出す（out/）。WARICA はサーバー処理を持たず、データはすべてブラウザ内に保存するため、
 * HTML・JS・CSS だけで動く。配信は Cloudflare Workers の静的アセット（wrangler.jsonc）。
 * セキュリティ用のヘッダーは配信側（public/_headers）で付ける。
 */
const nextConfig: NextConfig = {
  output: 'export',
  ...(process.env.CAPACITOR_BUILD === '1' ? { trailingSlash: true } : {}),
  poweredByHeader: false,
  // 言語ごとに html を分けるため、共通の枠がない。404 のページだけは自分で枠を持つ
  experimental: { globalNotFound: true },
};

export default nextConfig;
