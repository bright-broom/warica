import type { CSSProperties } from 'react';

/**
 * WARICA の基本色はこの3色だけ。面・線・薄い強調色はすべてここから混色して作る。
 * main: 茄子紺。文字・線・主要操作 / sub: 紙面 / accent: 柚子色。現在位置・選択中・合計などの強調
 */
export const palette = {
  main: '#35204F',
  sub: '#F8F6FB',
  accent: '#FFCF4D',
} as const;

/**
 * メンバーを見分けるための色。アバターの面だけに使い、名前か頭文字を必ず添える。
 * どの色も上に main の文字を載せて 7:1 以上になる明るさにそろえている。
 */
const memberColors = [
  '#FFC4AD',
  '#B5E2C4',
  '#BCD6FF',
  '#F9BFD8',
  '#DDE08A',
  '#D2C3F6',
  '#A5E0E3',
  '#F1CB9B',
] as const;

/** 登録順に色を割り当てる。9人目からは最初の色に戻る。 */
export const memberColor = (index: number) =>
  `var(--member-${(Math.max(0, index) % memberColors.length) + 1})`;

export const themeVariables = {
  '--brand-main': palette.main,
  '--brand-sub': palette.sub,
  '--brand-accent': palette.accent,
  ...Object.fromEntries(memberColors.map((color, index) => [`--member-${index + 1}`, color])),
} as CSSProperties;
