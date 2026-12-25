'use client';
import type { LucideIcon } from 'lucide-react';
import { ToggleGroup, ToggleGroupItem } from './ui/toggle-group';

type Choice = {
  label: string;
  icon: LucideIcon;
  /** スマホで出す短い名前（label の一部） */ short?: string;
};

/**
 * よく使う値をワンタップで入れる候補。選ぶと入力欄の値が置き換わる。
 * 640px 以上はアイコンと文字、スマホは親指の届く右側に収まるよう文字だけにする。
 */
export function ChoiceChips({
  label,
  value,
  onValueChange,
  choices,
}: {
  /** 候補の並びの読み上げ名 */
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  choices: readonly Choice[];
}) {
  return (
    <ToggleGroup
      type="single"
      spacing={1}
      // スマホは右半分（9.5rem）に収め、2つずつ折り返す
      className="flex max-w-[9.5rem] flex-wrap justify-end gap-2 sm:max-w-none sm:justify-start"
      aria-label={label}
      value={value}
      onValueChange={(next) => {
        if (next) onValueChange(next);
      }}
    >
      {choices.map(({ label, short, icon: Icon }) => (
        <ToggleGroupItem
          key={label}
          value={label}
          aria-label={label}
          className="h-11 min-w-11 rounded-full px-3 text-sm font-medium sm:px-4"
        >
          <Icon className="hidden size-4 sm:block" aria-hidden="true" />
          <span className="sm:hidden">{short ?? label}</span>
          <span className="hidden sm:inline">{label}</span>
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
