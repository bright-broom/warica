'use client';
import { useI18n } from '@/i18n/context';
import { ArrowLeft, ArrowRight, Calculator } from 'lucide-react';
import { ActionLink } from '@/components/actions';
import { routes } from '@/config/navigation';
import { calculatorText } from '@/i18n/calculator';
import { calculatorPath, defaultLocale } from '@/i18n/locales';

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

/** 金額と人数だけの計算へのリンク。日本語にしかないページなので、ほかの言語では出さない */
export function CalculatorLink() {
  const { locale } = useI18n();
  if (locale !== defaultLocale) return null;
  return (
    <ActionLink href={calculatorPath} icon={Calculator}>
      {calculatorText.link}
    </ActionLink>
  );
}
