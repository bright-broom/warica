import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { guideSlugs, type GuideSlug } from '@/content/guides';
import { loadPage } from '@/i18n';
import { calculatorPath, defaultLocale, isLocale, locales, type Locale } from '@/i18n/locales';
import { calculatorText } from '@/i18n/calculator';
import { AboutScreen } from './about';
import { CalculatorScreen } from './calculator';
import { pageMetadata } from './document';
import EventsPage from './events';
import { GuideScreen } from './guide';
import JoinPage from './join';
import MembersPage from './members';
import PaymentsPage from './payments';
import { PrivacyScreen } from './privacy';
import ResultPage from './result';
import SharePage from './share';
import { SupportScreen } from './support';

type Params = Promise<{ locale?: string; slug?: string }>;
type Props = { params: Params };
const localeOf = async (params: Params): Promise<Locale> => {
  const { locale = defaultLocale } = await params;
  return isLocale(locale) ? locale : defaultLocale;
};

/**
 * 1つの画面を、日本語の URL（/payments）とほかの言語の URL（/en/payments）の両方で出す。
 * どちらの page.tsx も、ここで作ったものを書き出すだけにする。
 */
function definePage(
  path: string,
  render: (page: Awaited<ReturnType<typeof loadPage>>) => ReactNode,
  text: (page: Awaited<ReturnType<typeof loadPage>>) => Parameters<typeof pageMetadata>[2],
) {
  return {
    async Page({ params }: Props) {
      return render(await loadPage(await localeOf(params)));
    },
    async generateMetadata({ params }: Props): Promise<Metadata> {
      const locale = await localeOf(params);
      return pageMetadata(locale, path, text(await loadPage(locale)));
    },
  };
}
const siteText = ({ i18n }: Awaited<ReturnType<typeof loadPage>>) => i18n.messages.site;
const toolText = (page: Awaited<ReturnType<typeof loadPage>>) => ({
  title: siteText(page).title,
  description: siteText(page).description,
});
/** 端末の中の記録を見せる画面。検索には出さない */
const privateText = (page: Awaited<ReturnType<typeof loadPage>>) => ({
  ...toolText(page),
  index: false,
});

export const members = definePage('/', () => <MembersPage />, toolText);
export const payments = definePage('/payments', () => <PaymentsPage />, privateText);
export const result = definePage('/result', () => <ResultPage />, privateText);
export const events = definePage('/events', () => <EventsPage />, privateText);
export const share = definePage(
  '/share',
  () => <SharePage />,
  ({ i18n: { messages } }) => ({
    title: messages.share.metaTitle,
    description: messages.share.metaDescription,
    ogTitle: messages.share.ogTitle,
    ogDescription: messages.share.ogDescription,
    index: false,
  }),
);
export const join = definePage(
  '/join',
  () => <JoinPage />,
  ({ i18n: { messages } }) => ({
    title: messages.together.metaTitle,
    description: messages.together.joinLead,
    index: false,
  }),
);
export const about = definePage(
  '/about',
  (page) => <AboutScreen {...page} />,
  ({ content }) => ({ title: content.about.title, description: content.about.description }),
);
export const calculator = definePage(
  calculatorPath,
  () => <CalculatorScreen />,
  () => ({ title: calculatorText.metaTitle, description: calculatorText.metaDescription }),
);
export const support = definePage(
  '/support',
  (page) => <SupportScreen {...page} />,
  ({ content }) => ({ title: content.support.title, description: content.support.description }),
);
export const privacy = definePage(
  '/privacy',
  (page) => <PrivacyScreen {...page} />,
  ({ content }) => ({ title: content.privacy.title }),
);

const slugOf = async (params: Params) => (await params).slug as GuideSlug;
export const guide = {
  async Page({ params }: Props) {
    return <GuideScreen slug={await slugOf(params)} {...await loadPage(await localeOf(params))} />;
  },
  async generateMetadata({ params }: Props): Promise<Metadata> {
    const [locale, slug] = [await localeOf(params), await slugOf(params)];
    const { title, description } = (await loadPage(locale)).content.guides[slug];
    return pageMetadata(locale, `/guide/${slug}`, { title, description, article: true });
  },
};
export const guideParams = () => guideSlugs.map((slug) => ({ slug }));
export const localeParams = () =>
  locales.filter(({ code }) => code !== defaultLocale).map(({ code }) => ({ locale: code }));
