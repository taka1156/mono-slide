---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# Limit figure colors to five roles

## Context and Problem Statement

最初の Hono のスライドでは、図の色を直書きしていた。
図の色をどう決めるか。色がばらけすぎるとストレスになる（Taka）。

## Considered Options

* 図の色をすべて mono-kit のトークンに置き換える
* テキストとアクセント以外の図の色は自由にするが、説明の色を 5 つの役割に限る

## Decision Outcome

Chosen option: "テキストとアクセント以外の図の色は自由にするが、説明の色を 5 つの役割に限る", because Taka が図の色は自由にしてよいとしたうえで、ばらけすぎないよう説明の色を決めておきたいとしたため。

### Consequences

* Good, because 図を描く人（AI）が使える色が決まり、デッキどうしで色の意味がそろう。
* Bad, because 決まりを書くだけでは守られたか分からないので、検品が要る（[ADR-0016](0016-validate-decks-at-build-and-pre-push.md)）。

## More Information

5 つの役割は、Hono のスライドで実際に使った色から決めた。図ごとに色を増やすことは原則しない。

| 役割 | 色 | 使いどころ |
| --- | --- | --- |
| 主役 | `#6aa5f5`（青） | 中心になるもの |
| 相手 | `#e57fb5`（ピンク） | 相手側・外側のもの |
| つなぎ | `#7d8796`（灰） | つなぐ線、ハブ、補助的な箱 |
| 良い | `#5fd3a3`（緑） | うまくいく側 |
| 悪い | `#ef7b86`（赤） | うまくいかない側 |

テキストとアクセントは mono-kit のトークンに従う。
