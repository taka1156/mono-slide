---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# デッキの ID は自前の nanoid 相当にして URL に使う

## 背景と問題

デッキは `decks/<フォルダ名>/` に置き、URL にもそのフォルダ名を使う。
フォルダ名（URL）に何を使うか。

## 検討した選択肢

* デッキ名（Hono のスライドなら `hono`）
* UUID（`crypto.randomUUID()`、依存なし、36 文字）
* nanoid のパッケージを入れる（21 文字）
* nanoid 相当を `crypto.getRandomValues` で自前で書く（依存なし）

## 決定

採用した選択肢:「nanoid 相当を `crypto.getRandomValues` で自前で書く」。理由: Taka が nanoid や UUID のような ID にしたいとし、その中から nanoid 相当の自前を選んだため。

### 結果

* 良い点: 依存を増やさずに、UUID より短い URL になる。
* 悪い点: ID からはデッキの内容が分からず探しにくいので、deck.json にタグを入れて一覧ページでタグで絞り込めるようにする（Taka）。

## 補足

- ID は手で書くとぶれるので、`pnpm new` で発行する（[ADR-0013](0013-add-new-script-to-create-decks.md)）。
