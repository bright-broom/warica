'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Share2, Star } from 'lucide-react';
import { ActionButton } from '@/components/actions';
import { AppStoreLink } from '@/components/site/AppStoreLink';
import { Button } from '@/components/ui/button';
import { site } from '@/config/site';
import { guideSlugs } from '@/content/guides';
import { LanguageSelect } from '@/components/site/LanguageSelect';
import { calculatorText } from '@/i18n/calculator';
import { useI18n } from '@/i18n/context';
import { calculatorPath, defaultLocale } from '@/i18n/locales';
import { isNativeApp, shareNativeText } from '@/lib/platform';

const linkStyle = 'inline-flex min-h-8 items-center underline underline-offset-4';

/** アプリの紹介と、使い方・サポートへのリンク。静的な HTML にも含めて、検索から読めるようにする。 */
export function SiteFooter() {
  const { messages, href, locale } = useI18n();
  const m = messages.site;
  // 書き出した HTML は Web 版の表示。iOS アプリの中では、起動後にアプリ向けの操作へ替える
  const [native, setNative] = useState(false);
  useEffect(() => setNative(isNativeApp()), []);
  return (
    <footer className="mt-4 space-y-2 border-t border-border px-1 pt-3 text-xs leading-5 sm:mt-8 sm:space-y-4 sm:pt-6 sm:text-sm sm:leading-6">
      {native ? (
        <div className="flex flex-wrap justify-end gap-2">
          <ActionButton
            icon={Share2}
            onClick={() =>
              void shareNativeText({
                title: site.name,
                text: `${messages.text.invite}\n${site.appStoreUrl}`,
              })
            }
          >
            {m.tellFriends}
          </ActionButton>
          <Button asChild variant="outline" className="gap-2 px-5 text-[0.9375rem]">
            <a href={site.reviewUrl} target="_blank" rel="noreferrer">
              <Star className="size-[18px]" aria-hidden="true" />
              <span>{m.writeReview}</span>
            </a>
          </Button>
        </div>
      ) : (
        <p className="max-w-prose text-muted-foreground">{m.intro}</p>
      )}
      <nav aria-label={m.links}>
        <ul className="flex flex-wrap gap-x-4">
          <li>
            <Link href={href('/about')} className={linkStyle}>
              {m.about}
            </Link>
          </li>
          {locale === defaultLocale && (
            <li>
              <Link href={calculatorPath} className={linkStyle}>
                {calculatorText.link}
              </Link>
            </li>
          )}
          {guideSlugs.map((slug) => (
            <li key={slug}>
              <Link href={href(`/guide/${slug}`)} className={linkStyle}>
                {m.guides[slug]}
              </Link>
            </li>
          ))}
          <li>
            <Link href={href('/support')} className={linkStyle}>
              {m.support}
            </Link>
          </li>
          <li>
            <Link href={href('/privacy')} className={linkStyle}>
              {m.privacy}
            </Link>
          </li>
        </ul>
      </nav>
      <div className="flex flex-wrap items-center justify-end gap-2 sm:justify-between">
        <LanguageSelect />
        {!native && <AppStoreLink />}
      </div>
    </footer>
  );
}
