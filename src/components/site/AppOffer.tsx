'use client';
import { useEffect, useState } from 'react';
import { AppStoreLink } from '@/components/site/AppStoreLink';
import { ActionRow, Panel, SectionHeader } from '@/components/ui';
import { useI18n } from '@/i18n/context';
import { isAppleMobileBrowser, isInstalledApp, isNativeApp } from '@/lib/platform';

/**
 * iPhone と iPad のブラウザで使っている人に、アプリを案内する。
 * LINE などのアプリの中で開くと、Safari が画面上部に出す案内は表示されないため、画面の中にも置く。
 */
export function AppOffer() {
  const { messages } = useI18n();
  const [shown, setShown] = useState(false);
  useEffect(() => setShown(!isNativeApp() && !isInstalledApp() && isAppleMobileBrowser()), []);
  if (!shown) return null;
  const m = messages.share;
  return (
    <Panel data-testid="app-offer">
      <SectionHeader title={m.nextTitle} description={m.nextDescription} />
      <ActionRow>
        <AppStoreLink primary place="result" />
      </ActionRow>
    </Panel>
  );
}
