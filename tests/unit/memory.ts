/** localStorage の代わりに使う、メモリ上の保存先。failing なら書き込みがいつも失敗する */
export function memory(failing = false) {
  const values = new Map<string, string>();
  return {
    values,
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => {
      if (failing) throw new Error('quota');
      values.set(key, value);
    },
  };
}
