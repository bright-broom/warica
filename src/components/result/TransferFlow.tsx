'use client';
import { useI18n } from '@/i18n/context';
import { ArrowRight } from 'lucide-react';
import { Avatar } from '@/components/ui';
import type { Currency } from '@/lib/domain/currency';
import { characters } from '@/lib/characters';

type Person = { name: string; index: number };

/** 送金1件。「送る人 → 金額 → 受け取る人」を左から右へ並べ、向きと相手をひと目で伝える。 */
export function TransferFlow({
  from,
  to,
  amount,
  currency,
}: {
  from: Person;
  to: Person;
  amount: number;
  currency: Currency;
}) {
  const { messages, money } = useI18n();
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-start gap-2 @lg:gap-5">
      <Party person={from} label={messages.result.from} />
      <div className="flex min-w-24 flex-col items-center gap-1 pt-0.5 @lg:min-w-40">
        <strong className="text-xl leading-7 font-extrabold tracking-tight tabular-nums @lg:text-2xl">
          {money(amount, currency)}
        </strong>
        <span aria-hidden="true" className="flex w-full items-center">
          <span className="-me-1.5 h-0.5 flex-1 rounded-full bg-main" />
          <ArrowRight className="rtl:-scale-x-100" size={18} strokeWidth={2.5} />
        </span>
      </div>
      <Party person={to} label={messages.result.to} />
    </div>
  );
}

/** label は「{name} へ」のような形。名前の前後の言葉だけを薄くする */
function Party({ person, label }: { person: Person; label: string }) {
  const [before, after = ''] = label.split('{name}');
  // 名前の端の1文字と助詞をつなげ、「へ」だけが次の行に落ちないようにする
  const chars = characters(person.name);
  const first = before && chars.length > 1 ? chars.shift()! : '';
  const last = chars.pop() ?? '';
  return (
    <div className="flex min-w-0 flex-col items-center gap-1.5">
      <Avatar name={person.name} index={person.index} size="lg" />
      <p className="max-w-full text-center text-sm leading-5 font-bold wrap-anywhere">
        {before && (
          <span className="whitespace-nowrap">
            <span className="font-normal text-muted-foreground">{before}</span>
            {first}
          </span>
        )}
        {chars.join('')}
        <span className="whitespace-nowrap">
          {last}
          {after && <span className="font-normal text-muted-foreground">{after}</span>}
        </span>
      </p>
    </div>
  );
}
