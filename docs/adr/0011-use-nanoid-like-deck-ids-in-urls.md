---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# Use self-written nanoid-like deck IDs in URLs

## Context and Problem Statement

デッキは `decks/<フォルダ名>/` に置き、URL にもそのフォルダ名を使う。
フォルダ名（URL）に何を使うか。

## Considered Options

* デッキ名（Hono のスライドなら `hono`）
* UUID（`crypto.randomUUID()`、依存なし、36 文字）
* nanoid のパッケージを入れる（21 文字）
* nanoid 相当を `crypto.getRandomValues` で自前で書く（依存なし）

## Decision Outcome

Chosen option: "nanoid 相当を `crypto.getRandomValues` で自前で書く", because Taka が nanoid や UUID のような ID にしたいとし、その中から nanoid 相当の自前を選んだため。

### Consequences

* Good, because 依存を増やさずに、UUID より短い URL になる。
* Bad, because ID からはデッキの内容が分からず探しにくいので、deck.json にタグを入れて一覧ページでタグで絞り込めるようにする（Taka）。

## More Information

- ID は手で書くとぶれるので、`pnpm new` で発行する（[ADR-0013](0013-add-new-script-to-create-decks.md)）。
