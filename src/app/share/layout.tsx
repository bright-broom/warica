import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '精算結果｜WARICA',
  description: '割り勘の精算結果です。誰が誰にいくら送るかを確認できます。',
  robots: { index: false },
  openGraph: {
    title: '割り勘の精算結果が届いています',
    description: '誰が誰にいくら送るかを確認できます。アプリは不要です。',
    images: ['/og.png'],
  },
};
export default function ShareLayout({ children }: { children: React.ReactNode }) {
  return children;
}
