---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# vite-plus-template と同じ開発用の依存と wrangler を入れる

## 背景と問題

lint の設定（Cloudflare の preset と型チェック）は、Taka の vite-plus-template の catalog にある依存を前提にしている。
また、Workers の静的アセットとして配るには wrangler が要る。
Hono、Vite+、satori、resvg のほかに、どの依存を入れるか。

## 検討した選択肢

* vite-plus-template と同じ `@cloudflare/oxlint-config`、`typescript`、`@types/node` と、`wrangler` を devDependencies に入れる

## 決定

採用した選択肢:「vite-plus-template と同じ `@cloudflare/oxlint-config`、`typescript`、`@types/node` と、`wrangler` を devDependencies に入れる」。理由: Taka が「入れていい」としたため。

### 結果

* 良い点: lint と型チェックの設定を vite-plus-template とそろえられる。
* 良い点: Workers の静的アセットとしての設定と配信を wrangler で扱える。
