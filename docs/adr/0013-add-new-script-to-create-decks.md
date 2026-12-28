---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# 新しいデッキは pnpm new で作る

## 背景と問題

ID は手で書くとぶれるので、ID を発行して `decks/<ID>/` に deck.json のひな形と空の中身 HTML を作る小さなスクリプトを置く。
そのスクリプトをどう実行する形にするか。

## 検討した選択肢

* package.json の scripts には足さず、`scripts/` のファイルを直接実行する
* package.json の scripts に `new` として足す

## 決定

採用した選択肢:「package.json の scripts に `new` として足す」。理由: 人間も触る可能性があるため（Taka）。

### 結果

* 良い点: 人間も AI も `pnpm new` で同じようにデッキを作れる。
* どちらでもない点: Taka の標準の scripts の組み合わせに 1 つ増える。
