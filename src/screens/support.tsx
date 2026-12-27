import type { Metadata } from 'next';
import { HomeLink } from '@/components/site/PageLinks';
import { ActionRow, PageHeader, Panel, SectionHeader } from '@/components/ui';
import { site } from '@/config/site';

export const metadata: Metadata = {
  title: 'よくある質問・サポート｜WARICA',
  description:
    '割り勘アプリ WARICA の使い方、データの保存先、共有リンク、PayPay の請求リンクについての質問と、問い合わせ先です。',
  alternates: { canonical: '/support' },
};

const questions = [
  {
    q: '料金や会員登録は必要ですか？',
    a: 'どちらも不要です。広告やアプリ内の課金もありません。',
  },
  {
    q: '友だちもアプリを入れる必要がありますか？',
    a: 'いいえ。1人が記録すれば計算できます。結果は文章か共有リンクで送れ、受け取った人はブラウザで見られます。',
  },
  {
    q: '共有リンクにはどんな情報が入りますか？',
    a: 'イベント名、合計、人数、支払いの件数と、誰が誰にいくら送るかが入ります。支払いごとの内容は入りません。リンクを知っている人は誰でも見られるので、送る相手に注意してください。内容はリンク自体に入っており、開いても WARICA のサーバーには送られません。',
  },
  {
    q: 'データはどこに保存されますか？',
    a: 'お使いの端末の中だけに保存します。別の端末とは同期しません。',
  },
  {
    q: '次の集まりで使うには？',
    a: '右上の「イベント」から「同じメンバーで始める」を選びます。いまのイベントは一覧に残り、あとから開けます。右上の丸い矢印は、いまのイベントの支払いだけを消す操作です。',
  },
  {
    q: 'アプリから送金できますか？',
    a: 'WARICA はお金を動かしません。PayPay アプリで作った請求リンクを、精算結果に付けて送ることはできます。',
  },
];

export default function SupportPage() {
  return (
    <>
      <PageHeader step="WARICA" title="よくある質問・サポート" />
      <Panel>
        <dl className="space-y-5 text-sm leading-7">
          {questions.map(({ q, a }) => (
            <div key={q}>
              <dt className="font-semibold">{q}</dt>
              <dd className="text-muted-foreground">{a}</dd>
            </div>
          ))}
        </dl>
      </Panel>
      <Panel>
        <SectionHeader title="問い合わせ" />
        <p className="text-sm leading-7">
          不具合や要望は{' '}
          <a className="underline underline-offset-4" href={site.issuesUrl}>
            GitHub の Issues
          </a>{' '}
          で受け付けています。公開の場所なので、名前や金額など個人の情報は書かないでください。
        </p>
      </Panel>
      <ActionRow>
        <HomeLink />
      </ActionRow>
    </>
  );
}
