'use client';
import { useEffect, useRef } from 'react';
import type {
  HTMLAttributes,
  InputHTMLAttributes,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
  ReactNode,
  Ref,
} from 'react';
import { ChevronDown, Info, TriangleAlert, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { memberColor, personTone } from '@/design/theme';
import { characters } from '@/lib/characters';
import { Card, CardHeader, CardTitle } from './card';
import { Badge as BadgePrimitive } from './badge';
import { Avatar as AvatarPrimitive, AvatarFallback } from './avatar';
import { Input } from './input';
import { Textarea } from './textarea';
import { NativeSelect } from './native-select';
import { Field as FieldPrimitive, FieldLabel } from './field';
import { Alert, AlertDescription } from './alert';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './collapsible';
import { Button } from './button';
import { Stage } from './stage';

// アプリ固有のプリセット。振る舞いは shadcn/ui の基礎部品が持ち、見た目の決まりをここに集める。
export const cx = cn;
export { Stage };

const panelTones = {
  default: '',
  accent: 'p-4 text-main sm:p-6',
};
export function Panel({
  tone = 'default',
  className,
  ...props
}: HTMLAttributes<HTMLDivElement> & { tone?: keyof typeof panelTones }) {
  return (
    <Card
      {...props}
      data-ui="panel"
      data-tone={tone}
      className={cn(
        '@container block min-w-0 rounded-panel p-0 shadow-none',
        panelTones[tone],
        className,
      )}
    />
  );
}

/** 画面の見出し。柚子色の面に置き、何をする画面かを最初に伝える。parts は Stage と同じ（人数） */
export function PageHeader({
  step,
  title,
  parts,
  children,
}: {
  step?: string;
  title: string;
  parts?: number;
  children?: ReactNode;
}) {
  return (
    <Stage parts={parts} className="space-y-1 sm:space-y-2">
      {step && <p className="text-xs font-bold">{step}</p>}
      <h1 className="text-3xl leading-tight font-extrabold tracking-tight wrap-anywhere sm:text-5xl">
        {title}
      </h1>
      {children && <div className="max-w-3xl text-sm leading-6 text-pretty">{children}</div>}
    </Stage>
  );
}

export function SectionHeader({
  title,
  description,
  children,
}: {
  title: string;
  description?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <CardHeader data-ui="section-header" className="mb-2 grid gap-1 p-0 sm:mb-4">
      <div className="flex min-h-8 items-center gap-2">
        <CardTitle className="text-xl font-extrabold tracking-tight" role="heading" aria-level={2}>
          {title}
        </CardTitle>
        <div className="ms-auto flex items-center gap-2">{children}</div>
      </div>
      {description && <p className="text-sm leading-6 text-muted-foreground">{description}</p>}
    </CardHeader>
  );
}

/** 件数などの補足。強調には使わない。 */
export function Badge({ children, className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <BadgePrimitive
      variant="secondary"
      {...props}
      data-ui="badge"
      className={cn(
        'gap-1.5 rounded-full border-0 bg-muted px-3 py-1 text-xs font-bold text-main tabular-nums',
        className,
      )}
    >
      {children}
    </BadgePrimitive>
  );
}

const avatarSizes = { sm: 'size-7', md: 'size-10', lg: 'size-12' };
/** 名前の頭文字。index（メンバーの登録順）で色を決め、どの画面でも同じ人を同じ色で示す。 */
export function Avatar({
  name,
  index,
  size = 'md',
}: {
  name: string;
  index: number;
  size?: keyof typeof avatarSizes;
}) {
  const tone = personTone(index);
  return (
    <AvatarPrimitive aria-hidden="true" className={cn('shrink-0', avatarSizes[size])}>
      <AvatarFallback
        data-person={tone}
        style={{ backgroundColor: memberColor(tone) }}
        className={cn('font-bold text-main', size === 'sm' ? 'text-xs' : 'text-base')}
      >
        {characters(name)[0] ?? '?'}
      </AvatarFallback>
    </AvatarPrimitive>
  );
}

const fieldStyle =
  'min-h-control min-w-0 rounded-control px-4 py-3 text-base text-main shadow-none placeholder:text-muted-foreground focus-visible:ring-main/15 disabled:opacity-40';
const inputVariants = {
  default: '',
  /** 柚子色の面に直接書く欄。枠ではなく下線だけにする */
  stage:
    'h-14 rounded-none px-0 py-0 text-2xl font-extrabold tracking-tight md:text-2xl sm:h-16 sm:text-4xl',
  amount: 'h-16 ps-10 pe-3 text-3xl font-bold tracking-tight tabular-nums',
};
export function TextInput({
  className,
  variant = 'default',
  ...props
}: InputHTMLAttributes<HTMLInputElement> & {
  variant?: keyof typeof inputVariants;
  ref?: Ref<HTMLInputElement>;
}) {
  return (
    <Input
      {...props}
      data-look={variant}
      className={cn(fieldStyle, inputVariants[variant], className)}
    />
  );
}
export function SelectInput({
  className,
  ...props
}: Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'>) {
  return <NativeSelect {...props} className={cn(fieldStyle, 'pe-9', className)} />;
}
export function TextArea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <Textarea
      {...props}
      className={cn(fieldStyle, 'min-h-60 resize-y text-sm leading-7', className)}
    />
  );
}

/** 入力欄と見える見出しの組。hint は見出しの横に小さく出す（「任意」など）。 */
export function Field({
  id,
  label,
  hint,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <FieldPrimitive className="min-w-0 gap-2">
      <FieldLabel htmlFor={id} className="flex items-baseline gap-2 text-sm font-semibold">
        {label}
        {hint && <span className="text-xs font-normal text-muted-foreground">{hint}</span>}
      </FieldLabel>
      {children}
    </FieldPrimitive>
  );
}

/** 状態の知らせ。alert は操作の失敗など、すぐに読み上げるもの。 */
export function Notice({ children, alert = false }: { children: ReactNode; alert?: boolean }) {
  const Icon = alert ? TriangleAlert : Info;
  return (
    <Alert
      role={alert ? 'alert' : 'status'}
      data-tone={alert ? 'alert' : 'info'}
      className={cn(
        'grid-cols-[1.25rem_minmax(0,1fr)] gap-3 rounded-control p-4 text-main',
        alert ? 'border-main accent-faint' : 'border-border bg-muted',
      )}
    >
      <Icon size={19} aria-hidden="true" />
      <AlertDescription className="block min-w-0 text-sm leading-6 text-main wrap-anywhere">
        {children}
      </AlertDescription>
    </Alert>
  );
}

/** 補足の説明。見出しを押すと開く。 */
export function Help({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Collapsible className="mt-1 flex flex-col items-end text-sm leading-6 text-muted-foreground">
      <CollapsibleTrigger asChild>
        <Button
          variant="ghost"
          className="group min-h-11 gap-1.5 px-3 text-sm font-medium text-muted-foreground"
        >
          <Info className="size-4" aria-hidden="true" />
          {label}
          <ChevronDown
            className="size-4 transition-transform group-data-[state=open]:rotate-180"
            aria-hidden="true"
          />
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent className="w-full">
        <div className="px-2 py-2">{children}</div>
      </CollapsibleContent>
    </Collapsible>
  );
}

/** 何もない・進めない状態。理由と、次にすることを並べる。 */
export function EmptyState({
  icon: Icon,
  title,
  headingLevel = 2,
  children,
  action,
}: {
  icon: LucideIcon;
  title: string;
  headingLevel?: 1 | 2 | 3;
  children?: ReactNode;
  action?: ReactNode;
}) {
  const Heading = `h${headingLevel}` as const;
  // 画面全体の案内は、ほかの画面と同じく柚子色の面に出す
  if (headingLevel === 1)
    return (
      <Stage className="space-y-3 text-sm leading-6 wrap-anywhere">
        <Icon size={32} aria-hidden="true" />
        <h1 className="text-2xl leading-tight font-extrabold tracking-tight sm:text-4xl">
          {title}
        </h1>
        {children && <div className="max-w-prose">{children}</div>}
        {action && <div className="flex flex-wrap justify-end gap-2 pt-1">{action}</div>}
      </Stage>
    );
  return (
    <div
      data-ui="empty-state"
      className="flex flex-col items-start gap-2 rounded-panel bg-muted px-4 py-4 text-sm leading-6 wrap-anywhere sm:px-8 sm:py-8"
    >
      <Icon size={28} className="text-muted-foreground" aria-hidden="true" />
      <Heading className="text-base font-semibold text-main">{title}</Heading>
      {children && <div className="max-w-prose text-muted-foreground">{children}</div>}
      {action && <div className="flex w-full flex-wrap justify-end gap-2 pt-1">{action}</div>}
    </div>
  );
}

/** 参加している人を重ねて見せる。人数は必ず文字でも書く。 */
export function AvatarStack({ names, max = 6 }: { names: readonly string[]; max?: number }) {
  return (
    <div aria-hidden="true" className="flex -space-x-2">
      {names.slice(0, max).map((name, index) => (
        <span key={`${index}-${name}`} className="rounded-full ring-2 ring-accent">
          <Avatar name={name} index={index} size="sm" />
        </span>
      ))}
    </div>
  );
}

/**
 * 画面の最後に置く「戻る」「次へ」の並び。主要な操作は右に置く。
 * スマホでは縦に積み、どの操作も親指の届く右側に寄せる。
 */
export function ActionRow({ children }: { children: ReactNode }) {
  return (
    <div className="ms-auto flex w-fit flex-col items-stretch gap-2 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:justify-end sm:gap-3 sm:pt-2">
      {children}
    </div>
  );
}

/**
 * 次の画面へ進む操作を置く、墨茶の台。左に、いまの状態か押せない理由（info）を添える。
 * スマホでは画面の下に浮かせ、長い画面でも最後まで送らずに押せるようにする。
 * 文字を入力している間は、キーボードの上の狭い場所をふさがないように固定を外す（globals.css）。
 */
export function NextStep({ info, children }: { info?: ReactNode; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  // 入力欄のすぐ横のボタンを押すと、欄から離れた瞬間に台が下へ戻り、押している指の上に重なる。
  // ほかの操作を押している間は台が反応しないようにして、押した操作が消えるのを防ぐ。
  // CSS の :active は、押した部品が消えると Safari で解除されないことがあるので使わない
  useEffect(() => {
    const dock = ref.current!;
    let timer = 0;
    const press = (event: PointerEvent) => {
      clearTimeout(timer);
      dock.style.pointerEvents = dock.contains(event.target as Node) ? '' : 'none';
    };
    // 離した直後に届くクリックまで待つ
    const release = () => {
      timer = window.setTimeout(() => (dock.style.pointerEvents = ''), 0);
    };
    document.addEventListener('pointerdown', press, true);
    document.addEventListener('pointerup', release, true);
    document.addEventListener('pointercancel', release, true);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('pointerdown', press, true);
      document.removeEventListener('pointerup', release, true);
      document.removeEventListener('pointercancel', release, true);
    };
  }, []);
  return (
    <div
      ref={ref}
      data-ui="next-step"
      className="z-10 -mx-2 flex items-center justify-end gap-3 rounded-[1.625rem] bg-main p-2 text-sub sticky bottom-0 lg:bottom-4 lg:ms-auto lg:me-0 lg:w-fit lg:min-w-96"
    >
      {info && (
        <div className="min-w-20 flex-1 ps-3 text-sm leading-5 font-bold wrap-anywhere tabular-nums">
          {info}
        </div>
      )}
      {children}
    </div>
  );
}
