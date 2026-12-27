/** 見た目の1文字ごとに分ける。ヒンディー語の母音記号や、組み合わせた絵文字を途中で切らない */
export function characters(text: string): string[] {
  if (!('Segmenter' in Intl)) return Array.from(text);
  return Array.from(new Intl.Segmenter().segment(text), ({ segment }) => segment);
}
