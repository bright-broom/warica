'use client';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ActionLink } from '@/components/actions';
import { routes } from '@/config/navigation';

/** 記事やサポートの最後に置くリンク。アイコンを渡すため、クライアント側の部品にまとめる。 */
export function StartLink({ children }: { children: string }) {
  return (
    <ActionLink href={routes.members} icon={ArrowRight} trailingIcon variant="primary">
      {children}
    </ActionLink>
  );
}

export function HomeLink() {
  return (
    <ActionLink href={routes.members} icon={ArrowLeft} variant="ghost">
      ホームに戻る
    </ActionLink>
  );
}
