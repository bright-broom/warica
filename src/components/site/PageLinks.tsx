'use client';
import { useI18n } from '@/i18n/context';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ActionLink } from '@/components/actions';
import { routes } from '@/config/navigation';

/** 記事やサポートの最後に置くリンク。アイコンを渡すため、クライアント側の部品にまとめる。 */
export function StartLink({ children }: { children: string }) {
  const { href } = useI18n();
  return (
    <ActionLink href={href(routes.members)} icon={ArrowRight} trailingIcon variant="primary">
      {children}
    </ActionLink>
  );
}

export function HomeLink() {
  const { href, messages } = useI18n();
  return (
    <ActionLink href={href(routes.members)} icon={ArrowLeft} variant="ghost">
      {messages.site.home}
    </ActionLink>
  );
}
