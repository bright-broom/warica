import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { ApplicationUI } from '@/components/layout/ApplicationUI';
import { CrashGuard } from '@/components/layout/CrashScreen';
import { isAppBuild } from '@/config/build';
import { site } from '@/config/site';
import { palette, themeVariables } from '@/design/theme';
import { loadMessages } from '@/i18n';
import { bundledMessagesPath, keepBundledMessages } from '@/i18n/bundled';
import { formerAddressScript } from '@/lib/former-address';
import { missingFileScript } from '@/lib/missing-file';
import { I18nProvider } from '@/i18n/context';
import {
  defaultLocale,
  directionOf,
  isJapaneseOnly,
  localizePath,
  locales,
  type Locale,
} from '@/i18n/locales';
import { PaymentWorkspaceProvider } from '@/state/payment-workspace';
import { TogetherProvider } from '@/state/together';
import { WarikanProvider } from '@/state/warikan-store';
import '@/app/globals.css';

// 金額を読みやすくする欧文書体。英数字と ¥ だけに使い、ほかの文字は端末の書体のまま表示する
const numerals = localFont({
  src: '../design/fonts/red-hat-display-latin.woff2',
  weight: '300 900',
  variable: '--font-numerals',
  display: 'swap',
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0020-007E, U+00A5' }],
});

// 「é」「ł」の1文字だけが別の書体にならないよう、欧文の言語では同じ書体の残りの文字も使う（globals.css で選ぶ）
const letters = localFont({
  src: '../design/fonts/red-hat-display-latin.woff2',
  weight: '300 900',
  variable: '--font-letters',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+00A0-00FF, U+2013-2026, U+20AC' }],
});
const extendedLetters = localFont({
  src: '../design/fonts/red-hat-display-latin-ext.woff2',
  weight: '300 900',
  variable: '--font-letters-extended',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0100-024F' }],
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: palette.accent,
  colorScheme: 'light',
};

/** 同じページの、ほかの言語の URL（検索エンジン向けの hreflang） */
export const languageUrls = (path: string): Record<string, string> => ({
  ...Object.fromEntries(locales.map(({ code }) => [code, localizePath(path, code)])),
  'x-default': localizePath(path, 'en'),
});

type PageText = {
  title: string;
  description?: string;
  ogTitle?: string;
  ogDescription?: string;
  article?: boolean;
  index?: boolean;
};
export function pageMetadata(locale: Locale, path: string, text: PageText): Metadata {
  const { title, description, article, index = true } = text;
  const url = localizePath(path, locale);
  return {
    metadataBase: new URL(site.origin),
    title,
    ...(description ? { description } : {}),
    ...(index
      ? {
          alternates: {
            canonical: url,
            // アプリの中では使わないので、Web 版だけに入れる
            ...(isAppBuild || isJapaneseOnly(path) ? {} : { languages: languageUrls(path) }),
          },
        }
      : { robots: { index: false } }),
    // iPhone の Safari で、App Store への案内を画面上部に出す
    itunes: { appId: site.appStoreId },
    // Google Search Console の所有権の確認。消すと確認が外れる
    verification: { google: '-BsVAj1c7s_CzPVSeFlYq6ZfjOw51-QXrcsmKOFCt1w' },
    openGraph: {
      type: article ? 'article' : 'website',
      siteName: site.name,
      locale: locale.replace('-', '_'),
      title: text.ogTitle ?? title,
      description: text.ogDescription ?? description,
      ...(index ? { url } : {}),
      images: [{ url: '/og.png', width: 1200, height: 630, alt: site.name }],
    },
    twitter: { card: 'summary_large_image' },
    applicationName: site.name,
    icons: { icon: '/brand-icon.svg', apple: '/apple-touch-icon.png' },
  };
}

export async function RootDocument({
  locale = defaultLocale,
  children,
}: {
  locale?: Locale;
  children: ReactNode;
}) {
  const messages = await loadMessages(locale);
  if (isAppBuild) keepBundledMessages(locale, messages);
  return (
    <html
      lang={locale}
      dir={directionOf(locale)}
      className={`${numerals.variable} ${letters.variable} ${extendedLetters.variable}`}
      style={themeVariables}
    >
      {/* 部品の読み込みより先に動かすため、body ではなく head に置く。規則の案内先は Pages Router 用で、App Router では head を直接書く */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: missingFileScript }} />
        {/* 画面の部品が動く前に文をそろえるため、async にしない */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        {isAppBuild && <script src={bundledMessagesPath(locale)} />}
      </head>
      <body>
        <script dangerouslySetInnerHTML={{ __html: formerAddressScript }} />
        <I18nProvider locale={locale} messages={isAppBuild ? undefined : messages}>
          <CrashGuard>
            <ApplicationUI>
              <WarikanProvider>
                <TogetherProvider>
                  <PaymentWorkspaceProvider>
                    <AppShell>{children}</AppShell>
                  </PaymentWorkspaceProvider>
                </TogetherProvider>
              </WarikanProvider>
            </ApplicationUI>
          </CrashGuard>
        </I18nProvider>
      </body>
    </html>
  );
}
