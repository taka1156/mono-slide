---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# Add a new script to create decks

## Context and Problem Statement

ID は手で書くとぶれるので、ID を発行して `decks/<ID>/` に deck.json のひな形と空の中身 HTML を作る小さなスクリプトを置く。
そのスクリプトをどう実行する形にするか。

## Considered Options

* package.json の scripts には足さず、`scripts/` のファイルを直接実行する
* package.json の scripts に `new` として足す

## Decision Outcome

Chosen option: "package.json の scripts に `new` として足す", because 人間も触る可能性があるため（Taka）。

### Consequences

* Good, because 人間も AI も `pnpm new` で同じようにデッキを作れる。
* Neutral, because Taka の標準の scripts の組み合わせに 1 つ増える。
