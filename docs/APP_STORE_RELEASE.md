# WARICA — App Store リリース準備ガイド

本書は WARICA を Capacitor 7 経由で iOS App Store へ提出するための設定一覧・メタデータ案・申請チェックリストです。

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
- **プライバシーポリシー画面**: `/privacy`（Web 公開 URL: `https://warica.vercel.app/privacy` を App Store Connect の Privacy Policy URL にそのまま指定可能）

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
   - **Minimum Deployments**: iOS 14.0 以上（Capacitor 7 要件）
4. **Product → Archive** → **Distribute App → App Store Connect** で TestFlight へアップロード。

## 4. App Store Connect メタデータ案（日本語）

- **アプリ名**: `WARICA - 割り勘・立て替え精算`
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
- **プライバシーポリシー URL**: `https://warica.vercel.app/privacy`
- **サポート URL**: `https://github.com/bright-broom/warica`（または専用サポートページ）

## 5. App Privacy（プライバシーのプラクティス）回答ガイド

- **このアプリからデータを収集しますか？**: **いいえ（このアプリからデータは収集しません）**
- すべてのデータは端末内（`localStorage` + `UserDefaults` ミラー）のみで完結し、外部送信・トラッキング・広告 SDK は一切ありません。

## 6. App Review 審査メモ（Review Notes 記載例）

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
- [ ] App Store Connect 用スクリーンショットを用意した（6.9インチ / 6.7インチ iPhone 必須）
- [ ] `https://warica.vercel.app/privacy` が本番で HTTP 200 を返すことを確認した
- [ ] TestFlight ビルドをアップロードし、App Store 審査へ提出した
