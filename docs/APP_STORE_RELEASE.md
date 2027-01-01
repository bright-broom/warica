# WARICA — App Store リリース準備ガイド

本書は WARICA を Capacitor 7 経由で iOS App Store へ提出するための設定一覧・メタデータ案・申請チェックリストです。

## 2026-12-04 の申請進捗

対象ソース：`6405bb1`（PR #34のマージをGitHub APIで再確認）。App Storeへの提出・公開は未完了。

- Bundle ID `app.warica.ios` を登録し、[App Store Connectのアプリ](https://appstoreconnect.apple.com/apps/6842946495/distribution)を作成した。Apple ID：`6842946495`、SKU：`warica-ios`、言語：日本語、バージョン：`1.0`、状態：提出準備中。
- 名前、サブタイトル、概要、プロモーション文、キーワード、サポートURL、著作権、審査メモを保存。カテゴリはファイナンス／ユーティリティ、価格は無料、年齢制限は4+。「サインインが必要です」はオフ。
- プライバシーポリシーURLを保存し、22:08 JSTにHTTP 200を再確認。同日、URLを `https://warica.brightbroom.dpdns.org/privacy`（Cloudflare のカスタムドメイン）に変更した（Vercel の自動デプロイ停止に合わせて）。「データ収集なし」は下書き保存済み。公開時の正確性・法令準拠・変更時更新への同意はユーザー確認待ち。
- iPhoneの必須欄（Dynamic Island搭載・中型）に1206×2622の画像を1枚、大型の任意欄に1320×2868の画像を1枚登録し、各欄の画像数1を確認した。画像と検証範囲は[検証記録](verification/2026-12-04-app-store/README.md)を参照。
- Xcode 26.3で署名なしのSimulator Releaseビルド成功。専用の空のSimulatorで起動と6,000円の支払い登録を確認した。実機・TestFlight・配布署名・アーカイブの検証ではない。

残作業：XcodeのApple AccountログインとTeam・署名設定、配布ビルドのアップロード、審査連絡先の入力、配信地域の決定、プライバシー回答の公開、コンテンツ配信権の回答、iPad対応を含む画像・実機検証、最終的な提出要件の確認。XcodeのApple Accounts画面は未ログインだった。審査連絡先への登録済み連絡先の転記と配信地域はユーザー回答待ち。

### 同日の続き（申請情報の完成とビルドのアップロード）

上の残作業のうち、次を済ませた（詳細は[検証記録](verification/2026-12-04-app-store/README.md)）。

- iPad 対応：iPad 13インチ Simulator で確認し、2064×2752 の画像2枚を登録。
- 配信地域：中国本土を除く174地域。今後の新地域にも自動で配信。
- プライバシー「データの収集なし」を公開。コンテンツ配信権は「サードパーティのコンテンツなし」。
- 審査連絡先を保存。リリースは承認後に自動公開。
- Xcode にログインし、ビルド 1.0 (1) をアップロード。処理完了後にバージョンへ選択し、2026-12-05 0:06 JST に審査へ提出（状態：審査待ち）。

チームにデバイスが未登録のため、Xcode の自動署名ではアーカイブ時の開発用プロファイルが作れない（`Your team has no devices`）。次の手順でアップロードした。`ExportOptions.plist` は `method=app-store-connect`・`destination=upload`・`teamID=4B3XTBAKXR`・`signingStyle=automatic`。

```bash
CAPACITOR_BUILD=1 ./node_modules/.bin/next build && ./node_modules/.bin/cap copy ios
cd ios/App
xcodebuild -workspace App.xcworkspace -scheme App -configuration Release \
  -destination 'generic/platform=iOS' -archivePath ~/Desktop/WARICA.xcarchive \
  DEVELOPMENT_TEAM=4B3XTBAKXR CODE_SIGNING_ALLOWED=NO archive
xcodebuild -exportArchive -archivePath ~/Desktop/WARICA.xcarchive \
  -exportOptionsPlist ExportOptions.plist -exportPath ~/Desktop/WARICA-export \
  -allowProvisioningUpdates
```

次回アップロードでは `CURRENT_PROJECT_VERSION`（ビルド番号）を上げる。2027年4月以降は iOS 27 SDK 以上と最小対応 iOS 15.0 以上が必要。

以下のメタデータは元の案。実際の保存では「最小限の送金回数」の保証を外し、オフライン対応は記録・精算計算に限定して説明した。PayPayや外部共有には通信や対応アプリが必要で、WARICA自体は送金しないことを明記した。

## 1.9 の準備（2027-01-01）

- ビルド 12。新しい画面のデザイン（[デザイン管理ガイド](DESIGN_SYSTEM.md)）を入れる。起動画面の地も柚子色にそろえた
- 「新機能」の文は `src/i18n/store/whats-new.ts`。日本語もここに置く
- 名前・サブタイトル・検索語は、すべての言語で 1.8 のまま。英語（米国）の検索語の日本語化（下の「1.9 の英語（米国）の検索語」）は見送った。**`pnpm metadata:store` の `en-US` は日本語の検索語を出すので、次の版でもそのまま入れない**
- 2027-01-01 に所有者の承認で審査へ提出し、審査待ち（承認後に自動公開）。50地域の「新機能」と画像609枚を入れ、提出前に読み直して一致を確かめた。審査メモは「WHAT IS NEW」だけを 1.9 の内容に替えた
- 画像は新しい画面で作り直す。1枚目の精算結果は、柚子色の面と合計が見えるよう、画面の先頭から写す

## 1.8 の準備（2026-12-29）

- ビルド 11（10 は TestFlight まで。11 で評価をお願いする場面を足した）。外貨の換算（WAR-024）、「30ドル」の読み違いの修正（WAR-025）、通信先の URL の変更（WAR-034）を含む。1.7 の公開後に、所有者の承認を得て提出する
- **対応言語の表示**：1.6 のストアのページで、「言語」が英語だけになっていた。`CFBundleLocalizations` だけでは足りないとみて、45言語分の `<言語>.lproj/InfoPlist.strings`（アプリの名前だけ）を入れた。Apple の公式な説明では確かめられていないので、公開後にページで確かめる
- 提出の前に macOS で確かめること：ビルドした `App.app` に45言語の `.lproj` があること、端末の言語で始まること、画像の作り直し
- App Store Connect で直すこと：日本語の説明文の「為替の換算はしません」、サポート・マーケティング・プライバシーポリシーの URL（`https://warica.bright-broom.com`）、ほかの言語の説明文と新機能（`pnpm metadata:store`）

## 1.8 の名前と検索語（2026-12-29、案）

- **調べ方**：App Store の検索の候補（実際に検索されている言葉）と、検索 API の順位。どちらも日本のストア。候補に順番はあるが、検索の回数は分からない
- **分かったこと**：「割り勘」の候補の先頭は「割り勘アプリ」。WARICA は「割り勘 アプリ」では49位、空白のない「割り勘アプリ」では圏外で、名前にこの語がないためとみた。「割り勘 傾斜」は13位で、上のアプリの評価は0〜2件のものが多い。「会計 割り勘」は1位、「カップル お金」「同棲 お金」は圏外
- **変更**：名前に「割り勘アプリ」、サブタイトルに「傾斜」「同棲」「お金」を入れた。検索語には、候補に出る「集金」「貸し借り」「管理」「費用」「折半」「ガソリン代」「ワリカ」を足し、候補にほとんど出ない「新年会」「女子会」「BBQ」「友達」と、銀行アプリが並ぶ「送金」、両替アプリが並ぶ「外貨」、広すぎる「支払い」を外した
- **入れない語**：「無料」「家計簿」「麻雀」、他社の名前は入れない（内容と合わないか、審査で直される恐れがあるため）
- **比べる値（変更前、2026-12-29）**：旅行 会計7、飲み会 割り勘7、立て替え 精算11、割り勘 傾斜13、旅行 割り勘17、立て替え18、ワリカン19、カップル 割り勘20、旅行 精算23、割り勘 計算28、割り勘 共有31。割り勘・割り勘アプリ・わりかん・精算アプリは圏外

## 目的別のストアページ「飲み会」（2026-12-31、案）

- **画像**：`pnpm images:store ja --page=nomikai`。順番は、傾斜→結果をリンクで送る→みんなで記録→ひとことで入力→精算結果。日本語のみ
- **プロモーション用テキスト**：多めに払う人がいる飲み会も、2次会だけの人がいる日も。支払いを記録すれば、誰が誰にいくら送るかが分かります。結果はリンクで送れるので、相手にアプリはいりません。無料で、会員登録も広告もありません。
- **検索語**：幹事・集金・会計・サークル（承認済みの 1.8 の検索語から選ぶ）
- 提出する画像は、書体をそろえるため macOS で作る

## 1.9 の画像（2027-01-01）

- **変更**：日本語だけ、前の3枚を「みんなで記録・結果のリンク・精算結果」の順にし、見出しを「友だちは、アプリなしでいい」「言いにくい金額も、リンクで伝わる」にする。並びは `src/i18n/store/images.ts` の `imageOrder`。ほかの言語は変えない
- **理由**：「割り勘」の検索結果で最初に出る12本を見ると、「誰が誰に、いくら」を最初に伝えるアプリがほかに2本あった。「相手はアプリ不要」を1枚目に書いたものはなかった
- **言葉**：「リンクで送れる」は、お金そのものを送れると読めるため使わない
- **見る値**：表示100回あたりの初回ダウンロード。名前と検索語は、この版では変えない

## 1.9 の英語（米国）の検索語（2026-12-30、案。1.9 では見送り）

- **変更**：英語（米国）の検索語だけを日本語にする（`usKeywords`）。名前・サブタイトル・説明文は英語のまま。英国・オーストラリア・カナダの検索語も変えない
- **理由**：日本のストアは、日本語と英語（米国）の両方の検索語を拾うとされる（[ASO World](https://asoworld.com/en/blog/japanese-app-store-keyword-research-how-to-handle-kana-kanji-and-romaji-variants/)、[AppTweak](https://www.apptweak.com/en/aso-blog/how-to-benefit-from-cross-localization-on-the-app-store)）。Apple の公式な説明では確かめられていない。2つの言語の語は組み合わされないとされるので、「割り勘」「旅行」「精算」なども入れる
- **新しく狙う語**：会費・人数・端数・車・生活費。検索の候補に「会費管理」「割り勘 車」が出る。「会費 管理」「会費 集金」は圏外だが、上位に評価の少ないアプリが多い
- **引き換え**：米国では英語の検索語が減る。変更前も「split bill」「split expenses」は圏外（検索 API）
- **比べる値（変更前、2026-12-30、検索 API）**：会計 割り勘1、グループ 精算3、飲み会 割り勘7、飲み会 計算9、旅行 精算11、立て替え18、精算24。割り勘・割り勘アプリ・旅行 割り勘・会費 管理・会費 集金・生活費 割り勘は圏外
- 1.8 の名前の変更と効果を分けて見るため、1.8 の公開後の順位を先に記録してから出す。審査で直すよう言われたら、英語の検索語（`storeText.en`）に戻す

## 1.8 の画像（2026-12-29、案）

- 1.7 の画面で撮り直す。検索結果で見える前の3枚を「精算結果・ひとことで入力・みんなで記録」にした。「ひとことで入力」は日本語だけなので、日本語は7枚、ほかの言語は6枚
- 日本語の見出しは `scripts/store-images.mts` の `headings` に置く。提出用は macOS で作り直す。並びだけを見るときは `STORE_BROWSER=chrome pnpm images:store ja`
- 日本語の4枚目は、所有者の了承で「金額を打って、すぐ横の「追加」」から外貨の換算（`foreign`）に差し替えた。ほかの言語は支払いの入力のまま

## 1.7 の準備（2026-12-29）

- ビルド 9。2026-12-29 に提出し、審査待ち。審査メモは「WHAT IS NEW」だけを 1.7 の内容に替えた。名前・検索語は 1.5 のまま。画像は 1.6 までの画面のまま提出したので、次の版で撮り直す
- 新機能（日本語）の案：

  ```text
  支払いの入力を、指の移動が少なくなるように作り直しました。
  ・金額のすぐ横に「追加」を置きました
  ・支払った人を、名前を1回押すだけで選べます
  ・次の画面へ進むボタンを、画面の下に固定しました
  ・説明と余白を減らし、スクロールを短くしました
  ・電波が弱いとき、画面が正しく表示されないことがある不具合を直しました
  ```

## 1.5 のメタデータ（2026-12-28）

- 名前は、検索される言葉を先に、WARICA を後に置く。同日の検索 API では「飲み会 割り勘」9位・「旅行 割り勘」18位・「立て替え」21位・「精算」27位、「割り勘」は181件に入らず、米・独・仏・韓・台の主な語も圏外だった。上位には、評価が0件でも名前が検索語で始まるアプリがある（順位は評価や利用でも変わるため、効果は公開後に比べる）
- 主な9言語はサブタイトルにも検索される語を入れた。ほかの言語は名前の並びだけを変えた
- 画像は6枚。2枚目に「みんなで記録」と参加用 QR コードを加えた。QR コードは見本で、実在するイベントは開かない

## 1.4 からの手順（多言語）

- 文：`pnpm metadata:store` → `artifacts/store/metadata.json`（49地域分。日本語は App Store Connect の文を使う）
- 画像：`pnpm build && pnpm start` のうえで `pnpm images:store`（macOS）→ `artifacts/store/<言語>/`
- `cap sync ios` は `LANG=en_US.UTF-8` を付けて動かす（付けないと CocoaPods が止まる）
- 起動する言語は、Simulator で `xcrun simctl launch <端末> app.warica.ios -AppleLanguages "(ar)"` のように確かめる

## 1.1 のメタデータ（2026-12-25）

App Store の検索は名前・サブタイトル・キーワードを合わせて使うため、同じ語を重ねない。他社の商標はキーワードに入れない。

- **サブタイトル**：`旅行・飲み会・グループの会計をかんたん計算`
- **キーワード**：`わりかん,ワリカン,割勘,建て替え,幹事,旅費,送金,シェア,友達,カップル,同棲,合宿,サークル,BBQ,女子会,お金,支払い,メモ,ランチ,ドライブ`
- **プロモーション用テキスト**：`忘年会・新年会・旅行の精算に。立て替えを記録するだけで、誰が誰にいくら送るかが分かります。結果はリンクで送れるので、友だちはアプリがなくても見られます。`
- **サポートURL**：`https://warica.bright-broom.com/support`／**マーケティングURL**：`https://warica.bright-broom.com`（1.8 から。1.7 までは `https://warica.brightbroom.dpdns.org`）
- **画像**：`pnpm images:store`（macOS で実行）の出力。iPhone 6.9／6.3インチ、iPad 13インチを各5枚

## 1. 技術構成とネイティブ統合

- **方式**: Next.js 15 静的エクスポート（`CAPACITOR_BUILD=1 pnpm build` → `out/`）＋ Capacitor 7 (`ios/`)
- **組み込み済みネイティブ機能**（App Store Guideline 4.2 対策・iOS UX 最適化）:
  - `@capacitor/share`: 精算結果・バックアップ JSON の iOS 標準 Share Sheet 共有
  - `@capacitor/haptics`: 支払い登録・コピー・リセット時の触覚フィードバック
  - `@capacitor/preferences`: `UserDefaults` への台帳自動ミラーリング（`WKWebView` ストレージ削除時の自動復元）
  - `@capacitor/filesystem`: JSON バックアップの一時ファイル出力＋共有連携
  - `@capacitor/status-bar` / `@capacitor/keyboard`: Safe Area・ステータスバー・キーボード表示制御
- **プライバシーマニフェスト**: `ios/App/App/PrivacyInfo.xcprivacy` 配置済み（`NSPrivacyTracking = false`, `UserDefaults = CA92.1`）
- **Info.plist**: 日本語 (`ja`)、`arm64`、`ITSAppUsesNonExemptEncryption = false`、`LSApplicationQueriesSchemes = [paypay]` 設定済み
- **プライバシーポリシー画面**: `/privacy`（Web 公開 URL: `https://warica.bright-broom.com/privacy` を App Store Connect の Privacy Policy URL にそのまま指定可能）

## 2. ビルド・同期コマンド

```bash
# Web 静的エクスポート＋iOS ネイティブ同期
pnpm build:ios

# Xcode でプロジェクトを開く
pnpm ios:open
```

## 3. Xcode でリリース前に設定する項目（Apple Developer アカウント側）

1. `pnpm ios:open` で `ios/App/App.xcworkspace` を開く（`.xcodeproj` ではなく `.xcworkspace` を開くこと）。
2. **Targets → App → Signing & Capabilities**:
   - **Team**: ご自身の Apple Developer Program チームを選択。
   - **Bundle Identifier**: デフォルトは `app.warica.ios`。取得済みの独自ドメイン（逆ドメイン形式、例 `com.yourname.warica`）に変更する場合は `capacitor.config.ts` の `appId` と Xcode の両方を揃える。
   - **Automatically manage signing**: オン。
3. **General → Identity**:
   - **Version (`MARKETING_VERSION`)**: `1.0.0`（初回リリース）
   - **Build (`CURRENT_PROJECT_VERSION`)**: `1`（アップロードごとにインクリメント）
   - **Minimum Deployments**: iOS 15.0 以上（1.1 で変更）
4. **Product → Archive** → **Distribute App → App Store Connect** で TestFlight へアップロード。

## 4. App Store Connect メタデータ案（日本語）

- **アプリ名**: `割り勘アプリ WARICA - 立て替え・旅行の精算`（1.8 から。1.5〜1.7 は `割り勘 WARICA - 立て替え・旅行の精算`、1.4 までは `WARICA - 割り勘・立て替え精算`）
- **サブタイトル（30文字以内）**: `旅行や食事の割り勘をすっきり精算`
- **カテゴリ**: プライマリ `ファイナンス` / セカンダリ `ユーティリティ`
- **価格**: 無料（アプリ内課金なし）
- **プロモーション用テキスト**:
  > 登録もログインも不要。旅行や食事の立て替えをサッと記録して、誰が誰にいくら送るかを一発で整理できます。
- **概要（説明文）**:
  > 楽しい時間の、そのあとに。
  >
  > WARICA（ワリカ）は、旅行や食事、いつもの集まりでの立て替えを記録し、「誰が・誰に・いくら送るか」を最小限の送金回数で整理する割り勘アプリです。
  >
  > 【主な特徴】
  > ・ログイン・アカウント登録不要ですぐに使える
  > ・「この支払いだけ特定のメンバーで割る」対象者別の配分に対応
  > ・1円単位の端数も取りこぼさず正確に計算
  > ・精算結果をそのまま共有シートやLINEへ送信可能
  > ・発行済みのPayPay請求リンクを精算結果に紐づけて整理
  > ・完全オフライン動作・データはすべて端末内のみに保存
- **キーワード（100文字以内）**:
  > 割り勘,わりかん,立て替え,精算,旅行,飲み会,食事,計算,PayPay,グループ,会計,ワリカ
- **プライバシーポリシー URL**: `https://warica.bright-broom.com/privacy`（1.8 から。1.7 までは `https://warica.brightbroom.dpdns.org/privacy`）
- **サポート URL**: `https://github.com/bright-broom/warica`（または専用サポートページ）

## 5. App Privacy（プライバシーのプラクティス）回答ガイド

- **このアプリからデータを収集しますか？**: **いいえ（このアプリからデータは収集しません）**
- すべてのデータは端末内（`localStorage` + `UserDefaults` ミラー）のみで完結し、外部送信・トラッキング・広告 SDK は一切ありません。

## 6. App Review 審査メモ（Review Notes）

### 1.5 で使うメモ

1.0 のメモには「サーバーはない」「ほかの利用者と共有する内容はない」とあり、1.5 では事実と違う。次の文に**置き換える**（App Store Connect の上限は4,000文字）。

```
WHAT IS NEW IN 1.5
"Record together" (みんなで記録): the user can choose to share one event through an invite link, so that people they invite can add expenses to it. It is optional and off by default. Everything else works as before, on the device and offline.

HOW TO TEST (no login or sample files needed)
1. Launch the app. A sample event with two members is shown.
2. Scroll to "Record together" and tap 共有を始める (Start sharing).
3. Tap 参加リンクを送る (Send invite link) and open the link in any browser on another device, or tap 参加用QRコード (Invite QR code) and scan it with another phone's camera. Tap 参加する (Join).
4. Add an expense on either device. It appears on the other within a few seconds.
5. Tap 全員の共有を終える (End sharing for everyone) to delete the event from our server at once.
A received link can also be opened in the app: イベント (Events) > 参加リンクを貼り付ける (Paste an invite link).
The app follows the device language; the labels above are for Japanese.

PRIVACY
- Events that are not shared stay only on the device.
- A shared event (event name, member names, currency, expenses, paid transfers) is encrypted on the device with AES-256-GCM before it is sent. The key is derived from a random secret that exists only in the invite link and is never sent to our server. We store only ciphertext and cannot read it. For this reason we answer "Data Not Collected".
- The stored ciphertext is deleted 90 days after the last change, or immediately when a user ends sharing for everyone.
- IP addresses are used only for rate limiting and are not stored by the app's service.
- There are no accounts, analytics, advertising, tracking or third-party SDKs that collect data.
- Privacy policy: https://warica.bright-broom.com/privacy

SHARED CONTENT
There is no public feed, search, profile, chat or contact with strangers. Only people who receive a private invite link from the user can see an event. Any participant can leave, or end sharing for everyone.

ENCRYPTION
The app uses only the encryption built into iOS (Web Crypto in WebKit, and HTTPS).

EXTERNAL SERVICES
Our own small service hosted on Cloudflare stores the encrypted shared events. The app does not process, hold or send money. The optional PayPay helper only opens a request link that the user created in the PayPay app.
```

1.5 の提出前に決めたこと・確かめたこと（2026-12-27）：

- プライバシーの回答は「データの収集なし」のまま（所有者の判断）。根拠は上の PRIVACY
- `ITSAppUsesNonExemptEncryption` は `false` のまま。使う暗号は iOS に組み込まれたものだけで、[Apple の表](https://developer.apple.com/help/app-store-connect/reference/app-information/export-compliance-documentation-for-encryption/)では App Store Connect への書類は不要。Apple は、これとは別に米国政府への年次の自己分類報告が要る場合があると案内している。WARICA に要るかは未確認

### 1.0 で使ったメモ

1.0 の初回提出（2026-12-04）は Guideline 2.1「Information Needed」で差し戻され、次の情報を求められた。

1. 実機（最新 iOS）での画面録画。アプリの起動から始め、典型的な操作を見せる。
2. 目的と対象者
3. 主な機能の使い方
4. 利用している外部サービス
5. 地域による違い
6. 規制業種・第三者の保護素材の証明

再提出用のメモは英語で次のとおり。録画は App Review に関する情報の「添付ファイル」に付ける。

```
1. Screen recording
A screen recording captured on a physical iPhone running the latest iOS is attached to this App Review Information section. It starts by launching the app and shows the typical flow: naming an event, adding members, adding payments, viewing the settlement result, copying and sharing it, and the optional PayPay link helper.
The app has no account registration, no login, no user-generated content shared with other users, and no paid content or in-app purchases.

2. Purpose and target audience
WARICA is a bill-splitting calculator for small groups in Japan (friends, family, coworkers) who share costs on trips, dinners and events. When several people pay for shared expenses, it records who paid how much and for whom, and calculates who should send how much to whom so that everyone ends up paying their fair share, to the yen. It removes the tedious, error-prone manual calculation after a group outing.

3. How to use the main features
No login, credentials or sample files are needed. On first launch a sample event 「みんなでごはん」 with two members is shown.
- Members (first screen): enter an event name and add member names, then tap 「支払いを記録する」.
- Payments: enter what it was for, the amount, who paid and who shares it, then tap 「この支払いを追加する」.
- Result: shows each transfer (e.g. 「はる → あおい：¥1,000」). Tap a transfer to copy it, or share the summary through the iOS share sheet.
- Optional: a user can attach a PayPay payment request link that they created themselves in the PayPay app; WARICA only stores and opens that link.
- Backup: export the data as a JSON file through the share sheet and import it again from the menu.
All data is stored only on the device, and recording and calculation work offline.

4. External services
None. WARICA has no servers, accounts, analytics, advertising, AI services or payment processors. It does not process, hold or send money. The PayPay helper only opens a link (https://paypay.ne.jp/...) that the user created in the PayPay app; any payment happens inside PayPay, outside WARICA. Sharing uses the standard iOS share sheet.

5. Regional differences
The app works the same in every region where it is available. The interface is Japanese and amounts are in Japanese yen. It is not distributed in mainland China.

6. Regulated industry / third-party material
Not applicable. WARICA is a calculation and record-keeping tool. It does not provide financial or payment services and contains no protected third-party material. PayPay is mentioned only to describe opening the user's own PayPay link.
```

初回提出時の日本語メモ（参考）：

```
・ログインやアカウントは不要です。起動後すぐに初期イベント「みんなでごはん（メンバーA・B）」が表示され、そのまま支払い入力から精算結果の共有までお試しいただけます。
・すべてのデータは端末内にのみ保存され、オフラインでも完全に動作します。
・精算画面の「PayPay」機能は、ユーザーが各自で発行した PayPay 請求リンク（https://paypay.ne.jp/...）をメモ・共有するための補助機能であり、アプリ内課金や決済代行は行いません。
```

## 7. 提出前最終チェックリスト

- [ ] Apple Developer Program の Team と Bundle Identifier を Xcode で設定した
- [ ] 実機 iPhone（または TestFlight）で以下を確認した
  - [ ] 初期起動・メンバー追加・支払い登録・精算結果表示
  - [ ] iOS Share Sheet での精算結果共有
  - [ ] ノッチ / Dynamic Island・ホームインジケータとの重なりなし
  - [ ] キーボード表示時に入力欄・ボタンが操作可能
  - [ ] 機内モード（完全オフライン）での起動・入力・再起動後のデータ保持
  - [ ] PayPay 請求リンクの登録と外部遷移（実機確認：WAR-007）
- [x] iPhone用スクリーンショットを登録した（2026-12-04の画面では6.1／6.3インチが必須。6.3インチと任意の6.9インチを登録）
- [x] iPad 13インチのスクリーンショットを2枚登録した（2026-12-04、Simulator で撮影）
- [x] `https://warica.brightbroom.dpdns.org/privacy` が本番で HTTP 200 を返すことを確認した（2026-12-04。Vercel の URL から変更）
- [x] ビルドをアップロードし、App Store 審査へ提出した（2026-12-05、審査待ち。TestFlight での配布テストは未実施）
