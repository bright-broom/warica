import { encode } from 'uqr';

/** 読み取りに必要な周りの余白（規格で4マス） */
const MARGIN = 4;

/**
 * URL の QR コード。画像の生成サービスには送らず、端末の中で作る。
 * 白黒の代わりに配色の地と文字の色を使う（濃いほうが模様。逆にすると読めない機種がある）。
 */
export function QrCode({ value, label }: { value: string; label: string }) {
  const { data, size } = encode(value, { ecc: 'M', border: MARGIN });
  const path = data
    .flatMap((row, y) => row.map((dark, x) => (dark ? `M${x} ${y}h1v1h-1z` : '')))
    .join('');
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={`0 0 ${size} ${size}`}
      shapeRendering="crispEdges"
      className="aspect-square w-full max-w-60 rounded-lg bg-paper text-foreground"
    >
      <path d={path} fill="currentColor" />
    </svg>
  );
}
