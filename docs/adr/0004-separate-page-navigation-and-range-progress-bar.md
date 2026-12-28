---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# Separate page navigation and a range-based progress bar

## Context and Problem Statement

スライドを送る方法として、前後ボタンと ← → キーに加えて、YouTube のように操作できる進捗バーが欲しい（Taka）。
ページ送りと進捗バーをどう作るか。

## Considered Options

* ページ送りと進捗バーを別の部品にし、進捗バーは `input type="range"` で作る

## Decision Outcome

Chosen option: "ページ送りと進捗バーを別の部品にし、進捗バーは `input type="range"` で作る", because Taka が進捗バーの実装を range と考えており、ページ送りと進捗 UI を分離できることを前提に埋め込み方を決めたため（[ADR-0001](0001-embed-ai-written-html-content-in-sandboxed-iframe.md)）。

### Consequences

* Good, because 進捗バーをつまんで、離れたスライドへすぐ移れる。
* Good, because 進捗バーだけをほかのサイトでも使える部品にできる（[ADR-0006](0006-add-new-components-to-mono-kit.md)）。
* Neutral, because range にフォーカスがあるときは矢印キーを range 自身が使うので、ページ送りのキー操作と二重に動かないようにする必要がある。

## More Information

- ページ送りは前後ボタン、← → キー、`#番号` で行う。
