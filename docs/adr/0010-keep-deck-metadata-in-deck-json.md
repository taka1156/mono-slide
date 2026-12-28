---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# Keep deck metadata in deck.json

## Context and Problem Statement

一覧ページ、OGP、title タグには、デッキのタイトル・説明・日付などが要る。
デッキの情報をどこに書くか。

## Considered Options

* デッキごとに deck.json（タイトル・説明・日付など）と中身の HTML を分けて置く
* 中身の HTML の先頭に meta タグとして書き、1 ファイルにまとめる

## Decision Outcome

Chosen option: "deck.json と中身の HTML を分けて置く", because Taka が deck.json を分けることを選んだため。

### Consequences

* Good, because 形式が決まっていて、機械でチェックしやすい。
* Good, because AI に書かせるのが中身だけで済む。
* Bad, because AI に渡すファイルが 2 つになる。

## More Information

- deck.json にはタグも入れる（[ADR-0011](0011-use-nanoid-like-deck-ids-in-urls.md)）。
- 項目の細かい形は、実装するときに決めて ADR を追加する。
