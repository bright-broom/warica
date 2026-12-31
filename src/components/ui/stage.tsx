import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** これより多い人数は、山が細かくなりすぎるので数えない */
const MAX_PARTS = 12;

/**
 * 画面の上の、端まで続く柚子色の面。いちばん伝えたいことを1つだけ置く。
 * 下のふちは parts（人数）で等分する。割り勘を、そのまま形にしたもの。
 */
export function Stage({
  parts = 2,
  className,
  children,
  ...props
}: {
  parts?: number;
  className?: string;
  children: ReactNode;
  role?: string;
  'aria-label'?: string;
}) {
  const count = Math.min(MAX_PARTS, Math.max(1, Math.round(parts)));
  return (
    <div data-ui="stage">
      <div {...props} className={cn('pt-1 pb-3 sm:pt-4 sm:pb-6', className)}>
        {children}
      </div>
      <svg
        key={count}
        data-parts={count}
        viewBox={`0 0 ${count} 1`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d={`M0 0${'q.5 2 1 0'.repeat(count)}z`} />
      </svg>
    </div>
  );
}
