# App Store申請準備の検証 — 2026-12-04

対象ソース：`6405bb1631398dafbf4ac68557eaff2a59877a59`。PR #34のマージ状態をGitHub APIで確認した。CI全チェックの再確認はこの作業では実施していない。

## 外部登録

- Apple DeveloperのIdentifiers一覧に`WARICA / app.warica.ios`が表示された。
- App Store ConnectのアプリIDは`6842946495`、SKUは`warica-ios`。状態はiOS 1.0「提出準備中」。
- 概要・キーワード・審査メモ等の保存後に別ページへ移動し、バージョンページで保存済み本文を確認。アプリ情報も開き直し、サブタイトルとファイナンス／ユーティリティを確認。
- 価格設定の確認画面では175地域の価格が0。確定後、価格表に「現在の価格」が表示された。これは配信地域の設定やストア公開ではない。
- 年齢制限の機能・コンテンツ質問に、実装に含まれないものを「なし／いいえ」と回答。保存後の情報ページで4+を確認。
- プライバシーポリシーURLは保存済み。`curl -IL --max-time 30 https://warica.vercel.app/privacy`は22:08 JSTにHTTP/2 200、HTMLを返した。全ページ内容や本番操作の検証ではない。
- 「データ収集なし」は下書き保存済み。公開の最終確認には正確性・法令準拠・更新義務への同意文があり、ユーザー確認を依頼した。未公開。

## ローカルのビルドと操作

Xcode 26.3（17C529）、次の署名不要のビルドが成功した。

```sh
xcodebuild -workspace ios/App/App.xcworkspace -scheme App \
  -configuration Release -sdk iphonesimulator \
  -derivedDataPath /private/tmp/warica-appstore-build \
  CODE_SIGNING_ALLOWED=NO build
```

既存の同期済み`ios/App/App/public/`を使用した。今回Webビルドの再生成・同期は実施していないため、最終配布時には`pnpm build:ios`から再実行する。Podsのスクリプト出力未指定・非推奨API等の警告あり。実機署名・アーカイブ・アップロードの成功ではない。

利用者データのない専用Simulatorを作成して撮影した。iPhone 17 Pro Max／iOS 26.3では初回ロード後の起動、初期メンバーA・B、支払い6,000円の登録と合計6,000円・1件表示を確認。iPhone 17 Pro／iOS 26.3では初期画面を確認。精算結果・共有シート・PayPay・再起動保持の一連の検証は未完了。

XcodeのSettings → Apple Accountsにアカウントがなく、Add Apple Accountボタンが表示された。シェルの署名identity確認も0件だったが、これはサンドボックス内の確認であり、UIの未ログイン状態と区別する。

## スクリーンショット

SimulatorのSave Screenで端末マスクなしのPNGを保存し、画像を開いて確認した。実データや個人情報は含まない。

| 画像 | 寸法 | 登録先・確認結果 |
| --- | --- | --- |
| [メンバー](iphone-6.3-members.png) | 1206×2622 | 必須のDynamic Island搭載iPhone・中型欄に1枚表示 |
| [支払い](iphone-6.9-payments.png) | 1320×2868 | 任意のDynamic Island搭載iPhone・大型欄に1枚表示 |

現行UIの必須欄は6.1／6.3インチ。以前のガイドの「6.9／6.7インチ必須」と異なるため、申請時のUIを優先した。iPadはターゲットに含まれるが画像未登録。撮影はSimulatorであり実機確認の代替ではない。

## 再開時

### 同日の再開確認

- `6405bb1`を元に`pnpm build:ios`を実行し、Next.jsの本番ビルド・静的書き出し、iOSへのWebアセットコピー、6プラグインの同期、`pod install`が成功した。最初の実行はサンドボックスによるtsxのIPC拒否（EPERM）で停止し、権限承認後の再実行で成功した。
- XcodeのSettings → Apple Accountsを再確認したが、引き続き「Add Apple Account」が表示され、未ログイン。プロジェクトにも`DEVELOPMENT_TEAM`の指定はない。
- 同期後のネイティブ再ビルド・配布署名・アップロード・審査提出は未実施。上記のSimulator操作結果は再同期前の検証である。

ユーザーのプライバシー公開同意・審査連絡先転記の許可・配信地域の回答を確認する。XcodeログインとTeam設定、同期からの配布ビルド、対応端末の画像と操作確認、コンテンツ配信権等の残りを揃え、審査提出する。新たな契約同意が出る場合はその時点で確認する。
