import { ArrowRight } from 'lucide-react';
import { Avatar } from '@/components/ui';
import { yen } from '@/lib/domain/calculations';

type Person = { name: string; index: number };

/**
 * 1件の送金を「送る人 → 金額 → 受け取る人」の向きで見せる。
 * 送る人は必ず左、受け取る人は必ず右。読み上げでは「AからBへ」の文になる。
 */
export function TransferFlow({ from, to, amount }: { from: Person; to: Person; amount: number }) {
  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_minmax(6.5rem,1.3fr)_minmax(0,1fr)] items-start gap-2 sm:gap-4">
      <Side person={from} particle="から" />
      <div className="order-2 min-w-0 text-center">
        <strong className="block text-xl font-bold tabular-nums wrap-anywhere sm:text-2xl">
          {yen(amount)}
        </strong>
        <span className="flex items-center" aria-hidden="true">
          <span className="h-0.5 flex-1 rounded-full accent-surface" />
          <ArrowRight className="-ml-1.5 size-5" strokeWidth={2.4} />
        </span>
      </div>
      <Side person={to} particle="へ" className="order-3" />
    </div>
  );
}

function Side({
  person,
  particle,
  className,
}: {
  person: Person;
  particle: string;
  className?: string;
}) {
  return (
    <span className={className}>
      <span className="flex min-w-0 flex-col items-center gap-1 text-center">
        <Avatar name={person.name} index={person.index} />
        <span className="max-w-full text-sm leading-5 font-semibold wrap-anywhere">
          {person.name}
          <span className="sr-only">{particle}</span>
        </span>
      </span>
    </span>
  );
}
