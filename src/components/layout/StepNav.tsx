import Link from 'next/link';
import { cx } from '@/components/ui';
import type { Step } from '@/config/navigation';
import { useI18n } from '@/i18n/context';

/** PC のヘッダーに並べる手順。スマホでは、見るだけの StepProgress を出す */
export function StepNav({
  steps,
  path,
  usable,
}: {
  steps: readonly Step[];
  path: string;
  /** 保存データを読めていて、画面を移動できるか */
  usable: boolean;
}) {
  const { messages, href } = useI18n();
  return (
    <nav aria-label={messages.steps.label} className="hidden lg:block">
      <ol className="flex gap-1">
        {steps.map((step) => {
          const active = path === step.href;
          const style = cx('flex h-11 items-center s-pill px-5 t-sm t-heavy', active && 's-mark');
          return (
            <li key={step.href}>
              {step.ready && usable ? (
                <Link
                  href={href(step.href)}
                  className={cx(style, !active && 's-ghost')}
                  aria-current={active ? 'step' : undefined}
                >
                  {step.label}
                </Link>
              ) : (
                <span
                  className={cx(style, !active && 'cursor-not-allowed t-quiet')}
                  aria-disabled="true"
                  title={step.blockedTitle}
                >
                  {step.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
