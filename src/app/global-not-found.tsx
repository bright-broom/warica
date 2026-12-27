import { loadPage } from '@/i18n';
import { defaultLocale } from '@/i18n/locales';
import { pageMetadata, RootDocument } from '@/screens/document';
import { NotFoundScreen } from '@/screens/not-found';

export async function generateMetadata() {
  const { i18n } = await loadPage(defaultLocale);
  return pageMetadata(defaultLocale, '/', {
    title: i18n.messages.site.notFoundTitle,
    index: false,
  });
}
export default function GlobalNotFound() {
  return (
    <RootDocument>
      <NotFoundScreen />
    </RootDocument>
  );
}
