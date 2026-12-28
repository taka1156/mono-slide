---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# Document deck rules in a skill

## Context and Problem Statement

中身を AI に書かせるとき、毎回同じ形で出てくるようにしたい。
決まりをどこに書くか。

## Considered Options

* スキルに、仕様、OGP、中身のフォーマット、色の決まりを書く

## Decision Outcome

Chosen option: "スキルに、仕様、OGP、中身のフォーマット、色の決まりを書く", because Taka がスキルには仕様や OGP、フォーマットを書くとしたため。

### Consequences

* Good, because AI に中身を頼むたびに同じ決まりを渡せる。
* Bad, because スキルは定性的なので、守られたかは検品で確かめる（[ADR-0016](0016-validate-decks-at-build-and-pre-push.md)）。
