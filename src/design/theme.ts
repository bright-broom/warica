import type { CSSProperties } from 'react';

/**
 * WARICA の基本色はこの3色だけ。面・線・薄い強調色はすべてここから混色して作る。
 * main: 墨茶。黄みを含んだ濃い色。文字・線・主要操作 / sub: ごく淡い黄の紙面 / accent: 柚子色。現在位置・選択中・合計などの強調
 */
export const palette = {
  main: '#2C2410',
  sub: '#FFFDF6',
  accent: '#FFCE2E',
} as const;

/**
 * 記録を消す操作と、失敗の知らせだけに使う赤茶。soft は知らせの地。
 * 金額・送金・メンバーには使わない（払う人が責められているように見せないため）。意味は必ず文でも伝える。
 */
export const danger = { base: '#A3341F', soft: '#FFEDE6' } as const;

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
  '#DDD3BF',
  '#A5E0E3',
  '#F1CB9B',
] as const;

/** 登録順に色を割り当てる。9人目からは最初の色に戻る。 */
export const personTone = (index: number) => Math.max(0, index) % memberColors.length;
export const memberColor = (tone: number) => `var(--member-${tone + 1})`;

export const themeVariables = {
  '--brand-main': palette.main,
  '--brand-sub': palette.sub,
  '--brand-accent': palette.accent,
  '--danger': danger.base,
  '--danger-soft': danger.soft,
  ...Object.fromEntries(memberColors.map((color, index) => [`--member-${index + 1}`, color])),
} as CSSProperties;
