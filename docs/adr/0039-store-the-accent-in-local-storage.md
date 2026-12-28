---
status: "superseded by ADR-0042"
date: 2026-12-28
decision-makers: Taka
---

# アクセントカラーはブラウザの localStorage に覚える

## 背景と問題

設定ページでアクセントカラーを切り替える（[ADR-0012](0012-provide-list-settings-and-deck-pages.md)）が、選んだ色をどこに覚え、どのページに効かせるかは決めていなかった。

## 検討した選択肢

* localStorage の `mono-slide:accent` に覚え、すべてのページと iframe の中の `html` の `data-accent` に入れる
* 覚えず、そのページの中だけで切り替える

## 決定

採用した選択肢:「localStorage の `mono-slide:accent` に覚え、すべてのページと iframe の中に入れる」。理由: 実装で必要になり Claude が提案し、Taka が「採用する」としたため。サイトは静的で、サーバーに覚える場所がないため。

### 結果

* 良い点: 一度選べば、一覧とデッキにも効く。
* 悪い点: ブラウザごとに選び直す必要がある。

## 補足

- 選べる色は mono-kit の tokens.css にある 7 つ（teal、cyan、sky、indigo、lavender、orchid、pink）。
- 何も選んでいないときは mono-kit の既定の色になる。
