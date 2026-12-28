---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# サイトは apps/frontend、デッキはルートの decks/、スクリプトは tools/ に置く

## 背景と問題

リポジトリはモノレポにした（[ADR-0030](0030-use-a-monorepo-like-vite-plus-template.md)）。
サイト、デッキ、`new` と検品のスクリプトを、モノレポの中のどこに置くか。

## 検討した選択肢

* サイトは `apps/web`、デッキはルートの `decks/`、`new` と検品のスクリプトは `tools/` に置く
* サイトは mono-kit と同じ名前の `apps/frontend`、デッキはルートの `decks/`、`new` と検品のスクリプトは `tools/` に置く

## 決定

採用した選択肢:「サイトは mono-kit と同じ名前の `apps/frontend`、デッキはルートの `decks/`、`new` と検品のスクリプトは `tools/` に置く」。理由: Taka が「apps/frontendで」としたため。

### 結果

* 良い点: アプリの名前が mono-kit とそろい、`tools/` は vite-plus-template の workspace とそろう。
* 良い点: AI が書くデッキの中身がアプリのコードから離れ、検品の対象がはっきりする。

## 補足

- ルートの `new` は `tools/` のスクリプトを呼び、`build` は `apps/frontend` に任せる。
