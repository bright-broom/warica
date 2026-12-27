import type { MetadataRoute } from 'next';
import { site } from '@/config/site';
import { guideSlugs } from '@/content/guides';
import { localizePath, locales } from '@/i18n/locales';
import { languageUrls } from '@/screens/document';

export const dynamic = 'force-static';
const absolute = (path: string) => new URL(path, site.origin).href;

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', '/about', ...guideSlugs.map((slug) => `/guide/${slug}`), '/support'];
  return [...paths, '/privacy'].flatMap((path) => {
    const languages = Object.fromEntries(
      Object.entries(languageUrls(path)).map(([code, url]) => [code, absolute(url)]),
    );
    return locales.map(({ code }) => ({
      url: absolute(localizePath(path, code)),
      alternates: { languages },
    }));
  });
}
