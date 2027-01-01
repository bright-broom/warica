# セキュリティ

## 問題を見つけたとき

公開の Issues には書かず、GitHub の[非公開の報告フォーム](https://github.com/bright-broom/warica/security/advisories/new)から知らせてください。再現の手順と、影響の範囲が分かると助かります。実在の参加リンクや、ほかの人の名前・金額は書かないでください。

Please report vulnerabilities privately through the form above, in Japanese or English.

対象は、最新の Web 版（https://warica.bright-broom.com ）と、App Store で公開中の最新版です。

## 守り方

| 対象                           | 仕組み                                                                                                                                                                                      |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| みんなで記録の内容             | 端末で暗号化（AES-GCM 256ビット）してから送る。鍵は参加リンクの `#` より後ろの合言葉から作り、サーバーには送らない                                                                          |
| サーバーへの書き込み           | 合言葉から作った札がないと読み書きできない。大きさ・回数・期間（90日）に上限がある。回数は回線ごとに数え、IPv6 は番号を変えても同じ回線として数える（[`worker/index.ts`](worker/index.ts)） |
| 画面で動くスクリプト           | ページごとの Content Security Policy で、書き出したものだけを許可する（[`content-security-policy.mjs`](scripts/content-security-policy.mjs)）。Web 版だけ                                   |
| ほかのサイトへの送信・埋め込み | 同じ手順で、入力した内容の送り先を自分のサイトだけに限る。ほかのサイトの枠の中では開けない（[`public/_headers`](public/_headers)）                                                          |
| 受け取ったデータ               | 共有・バックアップ・リンクの内容は、保存する前に形式と上限を検査する（[`storage.ts`](src/lib/persistence/storage.ts)）                                                                      |
| 受け取った名前                 | リンクの名前に混ぜた改行と文字の向きの指定を除き、コピーした文に偽の送金の行を足したり、読む順を変えたりできないようにする（[`plain-text.ts`](src/lib/plain-text.ts)）                      |
| 通信                           | `http://` で開いた人を `https://` へ送る。記録が http 側にある人だけは、見失わないよう残す（[`former-address.ts`](src/lib/former-address.ts)）                                              |
| 依存関係                       | 毎週の更新 PR、CI での監査、公開から3日以内の版を入れない設定（[`pnpm-workspace.yaml`](pnpm-workspace.yaml)）                                                                               |

## 知っておいてほしいこと

- 参加リンクを知っている人は、誰でもそのイベントを見て編集できます。送る相手を選んでください。
- 端末の中の記録とバックアップファイルは暗号化していません。
- サーバーの上限は1つの回線からの乱用を抑えるもので、多数の回線からの大量の書き込みは防ぎきれません。

## 保守

`public/.well-known/security.txt` の期限（`Expires`）は 2027-12-31。切れる前に、連絡先を確かめて1年延ばす。
