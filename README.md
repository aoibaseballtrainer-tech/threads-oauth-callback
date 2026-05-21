# Threads OAuth Callback

「AIで別事業を作る」講座 第2回｜Meta for Developers の Threads API で必要な3つのコールバックURLを **1クリックでデプロイ** するためのテンプレ。

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Faoibaseballtrainer-tech%2Fthreads-oauth-callback)

---

## これは何？

Meta for Developers でアプリを作るとき、Threads API の設定画面で以下3つの **公開URL** を求められます。

- リダイレクトURL（OAuth認証後の戻り先）
- アンインストールコールバックURL
- データ削除コールバックURL

localhostではダメ、HTTPS必須。受講生がここで詰まらないように用意したテンプレです。

---

## デプロイ後にできること

Vercelにデプロイすると、以下のURLが手に入ります（`your-app` は自分のVercelプロジェクト名に置き換え）。

| 用途 | URL |
|---|---|
| リダイレクト | `https://your-app.vercel.app/redirect` |
| アンインストール | `https://your-app.vercel.app/uninstall` |
| 削除 | `https://your-app.vercel.app/delete` |

### 講師がデプロイ済みの本番URL（受講生が直接使ってもOK）

```
https://threads-oauth-callback.vercel.app/redirect
https://threads-oauth-callback.vercel.app/uninstall
https://threads-oauth-callback.vercel.app/delete
```

自分でデプロイしなくても、上の3つをそのままMeta設定欄に貼って動きます。

この3つを Meta for Developers のアプリ設定画面（**STEP 10**）にコピペするだけで、PDFの手順を最後まで通せます。

`/redirect` には `?code=...` 付きでアクセスされると、認可コードを画面に表示します（万が一UIからトークンが取れないときの保険）。

---

## デプロイ手順

### A. Vercelにそのまま（推奨）

1. このリポジトリを自分のGitHubにFork or Clone
2. README上部の **Deploy with Vercel** ボタンを押す
3. プロジェクト名を決めて Deploy
4. デプロイされた URL に `/redirect` `/uninstall` `/delete` を付けたものを Meta側のコールバックURL欄にコピペ

### B. ローカルで動作確認

```bash
npm install
npm run dev
```

→ http://localhost:3000 を開いて動作確認

> ⚠️ Meta側はlocalhostのURLを受け付けません。本番URL（Vercel等）を必ず使うこと。

---

## ファイル構成

```
app/
├── page.tsx          ← ランディング（デプロイ確認用）
├── redirect/page.tsx ← OAuthリダイレクト先（codeを表示）
├── uninstall/route.ts ← アンインストールping用エンドポイント
└── delete/route.ts   ← データ削除リクエスト用エンドポイント
```

---

## セキュリティ注意

- このアプリは **認可コードを画面表示** します。共有PCで使う場合はブラウザを閉じる前にコピーを完了させること。
- 本番運用するならアクセス制限（Vercel認証 or BASIC認証）を入れること。
- 本番のアクセストークン保存場所は **`.env` ファイル経由で Claude Code に渡す**。直接Claudeのチャットに貼らない。

---

## ライセンス

MIT｜株式会社PROST「AIで別事業を作る」講座用テンプレ
