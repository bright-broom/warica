import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/**
 * 画面の上の、端まで続く柚子色の面。いちばん伝えたいことを1つだけ置く。
 * 下には、角の丸い白い紙が重なる（globals.css）。
 */
export function Stage({
  className,
  children,
  ...props
}: {
  className?: string;
  children: ReactNode;
  role?: string;
  'aria-label'?: string;
}) {
  return (
    <div data-ui="stage">
      <div {...props} className={cn('pt-1 pb-11 sm:pt-4 sm:pb-14', className)}>
        {children}
      </div>
    </div>
  );
}
