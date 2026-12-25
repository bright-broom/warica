import type { Metadata } from 'next';
import { HomeLink } from '@/components/site/PageLinks';
import { ActionRow, PageHeader, Panel, SectionHeader } from '@/components/ui';

export const metadata: Metadata = {
  title: 'プライバシーポリシー｜WARICA',
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader step="WARICA" title="プライバシーポリシー">
        WARICA
        はアカウント登録不要・端末内保存のみで動作し、個人情報を外部サーバーへ収集・送信しません。
      </PageHeader>
      <Panel>
        <SectionHeader title="データの取り扱い" />
        <div className="space-y-4 text-sm leading-7 text-main">
          <section className="space-y-1">
            <h2 className="font-semibold">1. 収集するデータについて</h2>
            <p className="text-muted-foreground">
              本アプリはアカウント登録・ログインを必要とせず、氏名・メールアドレス・位置情報・広告識別子・行動解析ログなどの個人データを一切収集しません。
            </p>
          </section>
          <section className="space-y-1">
            <h2 className="font-semibold">2. データの保存先</h2>
            <p className="text-muted-foreground">
              入力されたイベント名・メンバー名・支払い履歴・PayPay請求リンクは、すべてお使いの端末内のみに保存されます。開発者や第三者のサーバーへ自動送信されることはありません。
            </p>
          </section>
          <section className="space-y-1">
            <h2 className="font-semibold">3. 外部サービスとの連携</h2>
            <p className="text-muted-foreground">
              共有リンクには、イベント名・合計・人数・件数と、誰が誰にいくら送るかが入ります。内容はリンクの「#」より後ろにあり、開いても本アプリのサーバーには送信されません。リンクを知っている人は内容を見られます。精算結果の共有（LINE等）やPayPay請求リンクを開く操作は、利用者が明示的にタップした場合のみ端末の共有機能または外部アプリ・ブラウザへ遷移します。遷移先のプライバシー方針は各提供元の規約に従います。
            </p>
          </section>
          <section className="space-y-1">
            <h2 className="font-semibold">4. データの削除</h2>
            <p className="text-muted-foreground">
              アプリ内のリセット操作またはアプリのアンインストールにより、端末内に保存されたすべてのデータをいつでも削除できます。
            </p>
          </section>
        </div>
      </Panel>
      <ActionRow>
        <HomeLink />
      </ActionRow>
    </>
  );
}
