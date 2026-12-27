import { Smartphone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { site } from '@/config/site';

export function AppStoreLink({
  children = 'iPhoneアプリを入手（無料）',
}: {
  children?: React.ReactNode;
}) {
  return (
    <Button asChild variant="outline" className="h-12 gap-2 px-5 text-[0.9375rem]">
      <a href={site.appStoreUrl}>
        <Smartphone className="size-[18px]" aria-hidden="true" />
        <span>{children}</span>
      </a>
    </Button>
  );
}
