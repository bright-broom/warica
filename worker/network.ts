/**
 * 回数の上限を数える単位。IPv6 は1つの契約に 2^64 個以上の番号が配られるので、番号ごとに数えると、
 * 変えながら送れば上限が効かない。同じ契約の範囲（先頭の64ビット）をまとめて数える。
 */
export function networkOf(address: string | null): string {
  if (!address) return 'unknown';
  if (!address.includes(':')) return address;
  const [head, tail] = address.split('::');
  const groups = (text = '') => (text ? text.split(':') : []);
  const [start, end] = [groups(head), groups(tail)];
  const zeros = tail === undefined ? 0 : Math.max(0, 8 - start.length - end.length);
  return [...start, ...Array<string>(zeros).fill('0'), ...end]
    .slice(0, 4)
    .map((group) => group.toLowerCase().replace(/^0+(?=.)/, ''))
    .join(':');
}
