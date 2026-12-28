---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# Use Markdown Architectural Decision Records

## Context and Problem Statement

mono-slide で決めたことを、アーキテクチャに限らずコードやその他の分野も含めて記録したい。
記録はどの形式と構造にするか。

## Considered Options

* [MADR](https://adr.github.io/madr/) 4.0.0 – The Markdown Architectural Decision Records
* 形式を決めない

## Decision Outcome

Chosen option: "MADR 4.0.0", because Taka が「運用は MADR 4.0 に合わせて」と決めたため。

### Consequences

* Good, because 暗黙の前提を書き残せ、あとから決定の理由を追える。
* Good, because どの決定も同じ構造で書ける。
* Neutral, because MADR の例の `docs/decisions` ではなく `docs/adr` に置くので、MADR 前提の道具がそのまま使えないことがある。

## More Information

- 仕様は `docs/spec.md` にまとめ、何かを作るたび・決めるたびに `docs/adr/` に ADR を追加する（Taka の指示、2026-12-28）。
- 運用の詳細は [README.md](README.md)。
