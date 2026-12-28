'use client';
import type { LucideIcon } from 'lucide-react';
import { cx } from './ui';
import { ToggleGroup, ToggleGroupItem } from './ui/toggle-group';
import { Tooltip, TooltipContent, TooltipTrigger } from './ui/tooltip';

/** short はスマホでアイコンの下に出す短い名前。読み上げ名（label）に含まれる言葉にする */
type Choice = { label: string; short: string; icon: LucideIcon };

/**
 * よく使う値をワンタップで入れる候補。選ぶと入力欄の値が置き換わる。
 * スマホは親指の届く右側に収まる小さなタイル（アイコンの下に短い名前）、640px 以上は横長のボタン。
 */
export function ChoiceChips({
  label,
  value,
  onValueChange,
  choices,
  hint,
}: {
  /** 候補の並びの読み上げ名 */
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  choices: readonly Choice[];
  /** スマホで候補の左に出す短い説明。入力欄の横に並べるときは付けない */
  hint?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      {hint && <p className="text-xs leading-5 text-muted-foreground sm:hidden">{hint}</p>}
      <ToggleGroup
        type="single"
        spacing={1}
        // スマホは右半分（約 9.5rem）に収める：3つまでは1行、4つは2つずつ2行
        className={cx(
          'flex flex-wrap shrink-0 justify-end gap-1.5 sm:max-w-none sm:gap-2 sm:justify-start',
          choices.length <= 3 ? 'max-w-[9.5rem]' : 'max-w-[6.25rem]',
        )}
        aria-label={label}
        value={value}
        onValueChange={(next) => {
          if (next) onValueChange(next);
        }}
      >
        {choices.map(({ label, short, icon: Icon }) => (
          <Tooltip key={label}>
            <TooltipTrigger asChild>
              <ToggleGroupItem
                value={label}
                aria-label={label}
                className="h-12 w-auto min-w-[2.875rem] flex-col gap-0.5 rounded-control px-0.5 py-0 text-[0.625rem] leading-none font-semibold sm:h-11 sm:w-auto sm:flex-row sm:gap-2 sm:rounded-full sm:px-4 sm:text-sm"
              >
                <Icon className="size-4" aria-hidden="true" />
                <span className="tracking-tighter sm:hidden">{short}</span>
                <span className="hidden sm:inline">{label}</span>
              </ToggleGroupItem>
            </TooltipTrigger>
            <TooltipContent sideOffset={6} className="sm:hidden">
              {label}
            </TooltipContent>
          </Tooltip>
        ))}
      </ToggleGroup>
    </div>
  );
}
