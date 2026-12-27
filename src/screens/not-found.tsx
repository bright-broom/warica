'use client';
import { ArrowRight, MapPinOff } from 'lucide-react';
import { ActionLink } from '@/components/actions';
import { EmptyState } from '@/components/ui';
import { routes } from '@/config/navigation';
import { useI18n } from '@/i18n/context';

export function NotFoundScreen() {
  const { messages, href } = useI18n();
  return (
    <EmptyState
      icon={MapPinOff}
      title={messages.site.notFoundTitle}
      headingLevel={1}
      action={
        <ActionLink href={href(routes.members)} icon={ArrowRight} trailingIcon variant="primary">
          {messages.site.home}
        </ActionLink>
      }
    >
      {messages.site.notFoundReason}
    </EmptyState>
  );
}
