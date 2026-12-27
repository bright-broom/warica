import type { MetadataRoute } from 'next';
import { site } from '@/config/site';
import { guides } from '@/content/guides';

export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', ...guides.map(({ slug }) => `/guide/${slug}`), '/support', '/privacy'].map(
    (path) => ({ url: new URL(path, site.origin).href }),
  );
}
