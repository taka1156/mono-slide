---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# デッキの中身の検品は parse5 で HTML を読む

## 背景と問題

検品では、中身の HTML に `script` がないか、許可した要素だけか、色が直書きされていないかを確かめる（[ADR-0022](0022-run-pre-push-validation-with-vite-plus-hooks.md)）。
そのためには HTML をブラウザと同じ規格どおりに読める必要がある。
HTML を何で読むか。

## 検討した選択肢

* `parse5` を devDependencies に入れる
* 依存を増やさず、文字列で探す自前のチェックを書く
* mono-kit のバックエンドと同じ `cheerio` を使う

## 決定

採用した選択肢:「`parse5` を devDependencies に入れる」。理由: Taka が「parse5」を選んだため。

### 結果

* 良い点: 規格どおりに HTML を読めるので、書き方の違いで見落とさない。
* 良い点: 依存は `entities` の 1 つだけで小さい（npm の parse5 8.1.1 で確認）。
* 悪い点: 依存が 1 つ増える。
