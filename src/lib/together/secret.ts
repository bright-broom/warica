/** 参加リンクの「#」より後ろに入れる合言葉（128ビット）。知っている人だけが読み書きできる */
export const isSecret = (value: unknown): value is string =>
  typeof value === 'string' && /^[\w-]{22}$/.test(value);
/** 参加リンクの全文からでも、合言葉だけからでも取り出す */
export function secretFrom(text: string): string | null {
  const value = text.trim().split('#').at(-1)?.split(/\s/)[0];
  return isSecret(value) ? value : null;
}
