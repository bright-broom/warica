'use client';
import { useI18n } from '@/i18n/context';
import { ArrowRight, Copy } from 'lucide-react';
import { toast } from 'sonner';
import { Avatar } from '@/components/ui';
import { Button } from '@/components/ui/button';
import { plainAmount, type Currency } from '@/lib/domain/currency';
import { triggerHaptic } from '@/lib/platform';
import { characters } from '@/lib/characters';

type Person = { name: string; index: number };

/** 送金1件。「送る人 → 金額 → 受け取る人」を左から右へ並べ、向きと相手をひと目で伝える。 */
export function TransferFlow({
  from,
  to,
  amount,
  currency,
  copyable = false,
}: {
  from: Person;
  to: Person;
  amount: number;
  currency: Currency;
  /** 金額を押すと、数字だけをコピーする。見本として並べる画面では付けない */
  copyable?: boolean;
}) {
  const { messages, t, money } = useI18n();
  const m = messages.result;
  const label = money(amount, currency);
  const text = 'text-2xl leading-8 font-extrabold tracking-tight tabular-nums @lg:text-3xl';
  async function copyAmount() {
    try {
      await navigator.clipboard.writeText(plainAmount(amount, currency));
      void triggerHaptic('light');
      toast.success(t(m.amountCopied, { amount: label }));
    } catch {
      toast.error(m.amountCopyFailed);
    }
  }
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-start gap-2 @lg:gap-5">
      <Party person={from} label={messages.result.from} />
      <div className="flex min-w-24 flex-col items-center gap-1 pt-0.5 @lg:min-w-40">
        {copyable ? (
          <Button
            variant="ghost"
            aria-label={t(m.copyAmount, { amount: label })}
            onClick={() => void copyAmount()}
            className={`${text} -my-2 h-11 gap-1.5 rounded-control px-2`}
          >
            {label}
            <Copy className="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
          </Button>
        ) : (
          <strong className={text} suppressHydrationWarning>
            {label}
          </strong>
        )}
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
