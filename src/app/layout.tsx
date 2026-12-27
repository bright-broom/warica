import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { WarikanProvider } from '@/state/warikan-store';
import { PaymentWorkspaceProvider } from '@/state/payment-workspace';
import { ApplicationUI } from '@/components/layout/ApplicationUI';
import { AppShell } from '@/components/layout/AppShell';
import { palette, themeVariables } from '@/design/theme';
import { site } from '@/config/site';
import './globals.css';

// 金額を読みやすくする欧文書体。英数字と ¥ だけに使い、日本語は端末の書体のまま表示する
const numerals = localFont({
  src: '../design/fonts/red-hat-display-latin.woff2',
  weight: '300 900',
  variable: '--font-numerals',
  display: 'swap',
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0020-007E, U+00A5' }],
});

const title = '割り勘計算アプリ WARICA｜立て替えの精算を無料でかんたんに';
const description =
  '旅行や飲み会の立て替えを記録するだけで、誰が誰にいくら送ればよいかを計算する無料の割り勘アプリ。ログイン・広告なし。iPhoneアプリとブラウザで使えます。';

export const metadata: Metadata = {
  metadataBase: new URL(site.origin),
  title,
  description,
  // iPhone の Safari で、App Store への案内を画面上部に出す
  itunes: { appId: site.appStoreId },
  // Google Search Console の所有権の確認。消すと確認が外れる
  verification: { google: '-BsVAj1c7s_CzPVSeFlYq6ZfjOw51-QXrcsmKOFCt1w' },
  openGraph: {
    type: 'website',
    siteName: 'WARICA',
    locale: 'ja_JP',
    title,
    description,
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'WARICA — 割り勘・立て替え精算' }],
  },
  twitter: { card: 'summary_large_image' },
  applicationName: 'WARICA',
  icons: { icon: '/brand-icon.svg', apple: '/apple-touch-icon.png' },
};
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: palette.sub,
  colorScheme: 'light',
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={numerals.variable} style={themeVariables}>
      <body>
        <ApplicationUI>
          <WarikanProvider>
            <PaymentWorkspaceProvider>
              <AppShell>{children}</AppShell>
            </PaymentWorkspaceProvider>
          </WarikanProvider>
        </ApplicationUI>
      </body>
    </html>
  );
}
