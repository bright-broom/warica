'use client';
import { useEffect, useState } from 'react';
import { useI18n } from '@/i18n/context';
import { Smartphone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { site } from '@/config/site';
import { isInstalledApp } from '@/lib/platform';

/** place は、どの案内から来たかを App Store Connect で件数だけ見分けるための印。使う人の情報は入れない */
export function AppStoreLink({
  primary = false,
  place = 'site',
}: {
  primary?: boolean;
  place?: 'site' | 'share' | 'result' | 'keisan';
}) {
  const { messages } = useI18n();
  // Windows や Android のアプリの中では、ほかの端末のストアへ案内しない
  const [installed, setInstalled] = useState(false);
  useEffect(() => setInstalled(isInstalledApp()), []);
  if (installed) return null;
  return (
    <Button
      asChild
      variant={primary ? 'default' : 'outline'}
      className="h-12 gap-2 px-5 text-[0.9375rem]"
    >
      <a href={`${site.appStoreUrl}?pt=${site.appStoreProvider}&ct=web-${place}&mt=8`}>
        <Smartphone className="size-[18px]" aria-hidden="true" />
        <span>{messages.site.getApp}</span>
      </a>
    </Button>
  );
}
