import type { MetadataRoute } from 'next';
import { site } from '@/config/site';
import { palette } from '@/design/theme';
import { ja } from '@/i18n/messages/ja';

export const dynamic = 'force-static';
/** Windows・Android・ブラウザへのインストール用。id は、配布先のアプリと同じものだと見分けるため変えない */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: ja.site.title,
    short_name: site.name,
    description: ja.site.description,
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: palette.sub,
    theme_color: palette.accent,
    lang: 'ja',
    categories: ['finance', 'travel', 'utilities'],
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
