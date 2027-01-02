import type { MetadataRoute } from 'next';
import { isAppBuild } from '@/config/build';
import { site } from '@/config/site';
import { guideSlugs } from '@/content/guides';
import { calculatorPath, localizePath, locales } from '@/i18n/locales';
import { languageUrls } from '@/screens/document';

export const dynamic = 'force-static';
const absolute = (path: string) => new URL(path, site.origin).href;

export default function sitemap(): MetadataRoute.Sitemap {
  // 検索エンジンのためのもの。iOS アプリには中身を入れない
  if (isAppBuild) return [];
  const paths = ['/', '/about', ...guideSlugs.map((slug) => `/guide/${slug}`), '/support'];
  const translated = [...paths, '/privacy'].flatMap((path) => {
    const languages = Object.fromEntries(
      Object.entries(languageUrls(path)).map(([code, url]) => [code, absolute(url)]),
    );
    return locales.map(({ code }) => ({
      url: absolute(localizePath(path, code)),
      alternates: { languages },
    }));
  });
  return [...translated, { url: absolute(calculatorPath) }];
}
