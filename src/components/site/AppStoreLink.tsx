'use client';
import { useI18n } from '@/i18n/context';
import { Smartphone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { site } from '@/config/site';

export function AppStoreLink() {
  const { messages } = useI18n();
  return (
    <Button asChild variant="outline" className="h-12 gap-2 px-5 text-[0.9375rem]">
      <a href={site.appStoreUrl}>
        <Smartphone className="size-[18px]" aria-hidden="true" />
        <span>{messages.site.getApp}</span>
      </a>
    </Button>
  );
}
