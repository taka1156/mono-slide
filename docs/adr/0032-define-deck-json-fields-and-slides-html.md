---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# deck.json の項目を 5 つにし、中身を slides.html に書く

## 背景と問題

デッキの情報は deck.json に分けて書く（[ADR-0010](0010-keep-deck-metadata-in-deck-json.md)）が、項目の細かい形と中身の HTML のファイル名は決めていなかった。
deck.json に何を入れ、中身をどのファイル名にするか。

## 検討した選択肢

* deck.json に `id`、`title`、`description`、`date`、`tags` の 5 つを入れて 5 つとも必須にし、中身は `decks/<ID>/slides.html` に書く

## 決定

採用した選択肢:「deck.json に `id`、`title`、`description`、`date`、`tags` の 5 つを入れて 5 つとも必須にし、中身は `decks/<ID>/slides.html` に書く」。理由: Taka が「その形で」としたため。

### 結果

* 良い点: 一覧ページ、OGP、title タグ、タグでの絞り込みに要るものがそろう。
* 良い点: 項目が少なく、検品で形を確かめやすい。
* どちらでもない点: 公開 URL はサイト全体の設定から作るので、デッキごとには持たない（[ADR-0014](0014-set-site-url-in-one-place.md)）。

## 補足

- `id` はフォルダ名と同じ ID。
- `date` は `YYYY-MM-DD`。
- `tags` は文字列の配列。
