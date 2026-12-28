---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# Limit interaction to page navigation and place comparisons side by side

## Context and Problem Statement

最初の Hono のスライドでは、図の上の「以前 / 以後」ボタンで比較を切り替えていた。
スライドの中にどこまで操作を置くか、比較をどう見せるか。

## Considered Options

* 図ごとに「以前 / 以後」の切り替えボタンを置く
* 操作はページ送りだけにし、比較は同じスライドの中に横に並べる

## Decision Outcome

Chosen option: "操作はページ送りだけにし、比較は同じスライドの中に横に並べる", because スライドなのでインタラクションはページ送りだけにしたいため（Taka）。

### Consequences

* Good, because 1 枚を見れば比較の両方が分かり、ボタンを押し忘れて片方を見落とすことがない。
* Bad, because 比較の図は横幅が半分になるので、並べて読める形に描く必要がある（Hono のスライドでは型安全とテストの図を上から下へ流れる形に描き直した）。

## More Information

- 縦長の画面では比較を上下に並べる（[ADR-0003](0003-scale-fixed-size-stage-without-scrolling.md)）。
