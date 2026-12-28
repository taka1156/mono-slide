---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# Worker の名前を slide にする

## 背景と問題

Workers Builds は、ダッシュボードの Worker の名前と `apps/frontend/wrangler.jsonc` の `name` が違うとビルドに失敗する。
`wrangler.jsonc` の `name` は `mono-slide` だが、今公開している Worker は `slide`（`slide.tomo05061.workers.dev`）だった。どちらに合わせるか。

## 検討した選択肢

* `wrangler.jsonc` の `name` を `slide` に直す
* ダッシュボードの Worker を `mono-slide` にする

## 決定

採用した選択肢:「`wrangler.jsonc` の `name` を `slide` に直す」。理由: Taka が「nameをslideに直す」としたため。

### 結果

* 良い点: 今公開している Worker をそのまま使え、ダッシュボードの設定を変えずに済む。
* どちらでもない点: リポジトリ名（mono-slide）と Worker 名（slide）が違う。

## 補足

- Workers Builds の設定は、ルートディレクトリを `apps/frontend`、ビルドを `pnpm exec vp build`、デプロイを `wrangler deploy` にする。
