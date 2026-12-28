---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# Load mono-kit from /cp/

## Context and Problem Statement

ベースの部品には mono-kit を使う（Taka）。
mono-kit をどう読み込むか。npm での配布は以前に保留になっている。

## Considered Options

* `mono-kit.taka1156.site` の `/cp/` からトークンと部品のスクリプトを読み込む
* Git の依存として入れる

## Decision Outcome

Chosen option: "`mono-kit.taka1156.site` の `/cp/` から読み込む", because 今のところほかのサイトもそうなっているため（Taka）。

### Consequences

* Good, because ほかのサイトと同じ読み込み方になり、mono-kit の更新がそのまま反映される。
* Bad, because mono-kit の公開先が止まると、スライドの見た目も影響を受ける。
