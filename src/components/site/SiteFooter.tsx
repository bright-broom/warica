'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Share2, Star } from 'lucide-react';
import { ActionButton } from '@/components/actions';
import { AppStoreLink } from '@/components/site/AppStoreLink';
import { Button } from '@/components/ui/button';
import { site } from '@/config/site';
import { guides } from '@/content/guides';
import { isNativeApp, shareNativeText } from '@/lib/platform';

const linkStyle = 'inline-flex min-h-11 items-center underline underline-offset-4';

/** アプリの紹介と、使い方・サポートへのリンク。静的な HTML にも含めて、検索から読めるようにする。 */
export function SiteFooter() {
  // 書き出した HTML は Web 版の表示。iOS アプリの中では、起動後にアプリ向けの操作へ替える
  const [native, setNative] = useState(false);
  useEffect(() => setNative(isNativeApp()), []);
  return (
    <footer className="mt-8 space-y-5 border-t border-border px-1 pt-6 text-sm leading-6">
      {native ? (
        <div className="flex flex-wrap justify-end gap-2">
          <ActionButton
            icon={Share2}
            onClick={() =>
              void shareNativeText({
                title: 'WARICA',
                text: `立て替えを記録するだけで、誰が誰にいくら送るかが分かる無料の割り勘アプリ\n${site.appStoreUrl}`,
              })
            }
          >
            友だちに教える
          </ActionButton>
          <Button asChild variant="outline" className="h-12 gap-2 px-5 text-[0.9375rem]">
            <a href={site.reviewUrl} target="_blank" rel="noreferrer">
              <Star className="size-[18px]" aria-hidden="true" />
              <span>レビューを書く</span>
            </a>
          </Button>
        </div>
      ) : (
        <div className="space-y-3">
          <p className="max-w-prose text-muted-foreground">
            WARICA
            は、旅行や飲み会の立て替えを記録すると、誰が誰にいくら送ればよいかを計算する無料の割り勘アプリです。広告もログインもなく、入力は端末の中だけに保存します。
          </p>
          <div className="flex justify-end sm:justify-start">
            <AppStoreLink />
          </div>
        </div>
      )}
      <nav aria-label="使い方とサポート">
        <ul className="flex flex-wrap gap-x-5">
          {guides.map((guide) => (
            <li key={guide.slug}>
              <Link href={`/guide/${guide.slug}`} className={linkStyle}>
                {guide.heading}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/support" className={linkStyle}>
              よくある質問・サポート
            </Link>
          </li>
          <li>
            <Link href="/privacy" className={linkStyle}>
              プライバシーポリシー
            </Link>
          </li>
        </ul>
      </nav>
    </footer>
  );
}
