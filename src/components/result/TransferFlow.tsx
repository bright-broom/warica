import { ArrowRight } from 'lucide-react';
import { Avatar } from '@/components/ui';
import { yen } from '@/lib/domain/calculations';

type Person = { name: string; index: number };

/** 送金1件。「送る人 → 金額 → 受け取る人」を左から右へ並べ、向きと相手をひと目で伝える。 */
export function TransferFlow({ from, to, amount }: { from: Person; to: Person; amount: number }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-start gap-2 @lg:gap-5">
      <Party person={from} particle="から" />
      <div className="flex min-w-24 flex-col items-center gap-1 pt-0.5 @lg:min-w-40">
        <strong className="text-xl leading-7 font-extrabold tracking-tight tabular-nums @lg:text-2xl">
          {yen(amount)}
        </strong>
        <span aria-hidden="true" className="flex w-full items-center">
          <span className="-mr-1.5 h-0.5 flex-1 rounded-full bg-main" />
          <ArrowRight size={18} strokeWidth={2.5} />
        </span>
      </div>
      <Party person={to} particle="へ" />
    </div>
  );
}

function Party({ person, particle }: { person: Person; particle: string }) {
  // 名前の最後の1文字と助詞をつなげ、「へ」だけが次の行に落ちないようにする
  const chars = Array.from(person.name);
  const last = chars.pop() ?? '';
  return (
    <div className="flex min-w-0 flex-col items-center gap-1.5">
      <Avatar name={person.name} index={person.index} size="lg" />
      <p className="max-w-full text-center text-sm leading-5 font-bold wrap-anywhere">
        {chars.join('')}
        <span className="whitespace-nowrap">
          {last}
          <span className="font-normal text-muted-foreground"> {particle}</span>
        </span>
      </p>
    </div>
  );
}
