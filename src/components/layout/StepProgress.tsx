import { Check } from 'lucide-react';
import { cx } from '@/components/ui';
import type { Step } from '@/config/navigation';
import { useI18n } from '@/i18n/context';

/**
 * スマホ用の進み具合。見るためのもので、押す操作は持たない
 * （移動は各画面の右下の「次へ・戻る」に集める。親指の届く範囲に操作をまとめるため）。
 */
export function StepProgress({ steps, path }: { steps: readonly Step[]; path: string }) {
  const { messages } = useI18n();
  const currentIndex = steps.findIndex((step) => step.href === path);
  return (
    <ol
      aria-label={messages.steps.progress}
      className="mb-3 grid shrink-0 grid-cols-3 gap-1.5 text-xs font-semibold lg:hidden"
    >
      {steps.map((step, index) => {
        const active = index === currentIndex;
        // 前の段階でも、次の段階を開ける条件を満たしていなければ完了とは示さない
        const done = currentIndex > index && !!steps[index + 1]?.ready;
        return (
          <li
            key={step.href}
            aria-current={active ? 'step' : undefined}
            className={cx('space-y-1.5', active ? 'font-bold text-main' : 'text-muted-foreground')}
          >
            <span
              aria-hidden="true"
              className={cx(
                'block h-1.5 rounded-full',
                active ? 'accent-surface' : done ? 'bg-main' : 'bg-border',
              )}
            />
            <span className="flex items-center gap-1 px-0.5">
              {done && (
                <>
                  <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                  <span className="sr-only">{messages.common.completedStep}</span>
                </>
              )}
              <span className="min-w-0 wrap-break-word">{step.label}</span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}
