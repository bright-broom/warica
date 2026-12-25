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

| 画像                               | 寸法      | 登録先・確認結果                                |
| ---------------------------------- | --------- | ----------------------------------------------- |
| [メンバー](iphone-6.3-members.png) | 1206×2622 | 必須のDynamic Island搭載iPhone・中型欄に1枚表示 |
| [支払い](iphone-6.9-payments.png)  | 1320×2868 | 任意のDynamic Island搭載iPhone・大型欄に1枚表示 |

現行UIの必須欄は6.1／6.3インチ。以前のガイドの「6.9／6.7インチ必須」と異なるため、申請時のUIを優先した。iPadはターゲットに含まれるが画像未登録。撮影はSimulatorであり実機確認の代替ではない。

## 同日の続き（申請情報の完成とビルドのアップロード）

対象：`54b6190`（`fix/toast-font`、`main` 未統合）。

- **通知の文字化け**：iPad Simulator の Release ビルドで、通知（sonner）の日本語が □ になった。sonner 既定の `ui-sans-serif` 系の書体指定が原因。通知の書体を本文と同じ `--app-font` にそろえて再ビルドし、「¥4,500 追加しました」が正しく表示されることを確認した。
- **iPad**：iPad Pro 13-inch (M5) Simulator で、2列レイアウト・メンバーと支払いの登録・精算結果・再起動後の保持を確認した。合成データだけを使った 2064×2752 の画像2枚（メンバー・精算結果）を iPad 13インチ欄に登録し、2/10 の表示を確認。キーボードの補助バー表示時に WebView 下へ黒い帯が出る（操作に影響なし、未修正）。
- **App Store Connect**：
  - 配信地域：中国本土を除く174地域。今後追加される地域にも自動で配信。Apple シリコン Mac での配信は初期値（オン）のまま。
  - プライバシー：「データの収集なし」を公開。
  - コンテンツ配信権：「サードパーティのコンテンツなし」を保存し、再読み込みで確認。
  - 審査連絡先：開発者アカウントの登録情報から保存し、再読み込み後も残ることを確認。
  - リリース方法：承認後に自動公開。
- **ビルド**：
  - 準備：`CAPACITOR_BUILD=1` で Next.js を再ビルドし、`cap copy ios` でコピー。
  - 作業環境のサンドボックスからは `~/Library/Developer` に書き込めず、アーカイブはユーザーのターミナルで実行した。
  - 最初の自動署名アーカイブは `Your team has no devices` で失敗した。
  - `CODE_SIGNING_ALLOWED=NO` でアーカイブし、`-exportArchive`（`app-store-connect`・`upload`・自動署名・`-allowProvisioningUpdates`）で配布用に署名して送信。`Upload succeeded`・`** EXPORT SUCCEEDED **` となり、App Store Connect の TestFlight 画面でビルド 1.0 (1) が「処理中」になったことを確認した。
  - 警告：2027年4月以降は iOS 27 SDK 以上と最小対応 iOS 15.0 以上が必要（現状 iOS 26.2 SDK・iOS 14.0）。
- **審査提出**：処理完了（TestFlight の「期限切れまで90日」表示）を確認し、ビルド 1 をバージョン 1.0 に選択・保存。再読み込み後も選択が残ることを確認した。2026-12-05 0:06 JST に「審査へ提出」し、「1項目が提出されました」と状態「1.0 審査待ち」を確認。
- **未確認**：審査結果、ストア公開、実機・TestFlight での動作、PayPay の外部遷移、共有シート。

## 再開時

### 同日の再開確認

- `6405bb1`を元に`pnpm build:ios`を実行し、Next.jsの本番ビルド・静的書き出し、iOSへのWebアセットコピー、6プラグインの同期、`pod install`が成功した。最初の実行はサンドボックスによるtsxのIPC拒否（EPERM）で停止し、権限承認後の再実行で成功した。
- XcodeのSettings → Apple Accountsを再確認したが、引き続き「Add Apple Account」が表示され、未ログイン。プロジェクトにも`DEVELOPMENT_TEAM`の指定はない。
- 同期後のネイティブ再ビルド・配布署名・アップロード・審査提出は未実施。上記のSimulator操作結果は再同期前の検証である。

ユーザーのプライバシー公開同意・審査連絡先転記の許可・配信地域の回答を確認する。XcodeログインとTeam設定、同期からの配布ビルド、対応端末の画像と操作確認、コンテンツ配信権等の残りを揃え、審査提出する。新たな契約同意が出る場合はその時点で確認する。
