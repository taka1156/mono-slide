---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# Embed AI-written HTML content in a sandboxed iframe

## Context and Problem Statement

最初のスライド（Hono の強み）は、ページ送りや縮小表示と中身が 1 つの HTML に入っていた。
スライドの UI や OGP の仕組みを切り出して汎用化し、中身だけを AI に作らせて埋め込みたい。
中身は SVG の図を AI に描かせるため、あえて HTML にする（Taka）。
中身の HTML を枠にどう埋め込むか。

## Decision Drivers

* 中身は AI が書いた HTML と SVG で、枠とは別に作れること
* 枠のページ送りから中身の表示枚数を動かせること
* AI が書いた中身が枠を壊さないこと

## Considered Options

* sandbox 付きの iframe に入れ、postMessage でやりとりする
* 枠の JS が別ファイルの中身を読み込む
* ビルド時に中身を枠に差し込む
* カスタム要素で中身を包む

## Decision Outcome

Chosen option: "sandbox 付きの iframe に入れ、postMessage でやりとりする", because ページ送りと進捗 UI を枠の側に分けられ、中身を枠から切り離せるため（Taka「ページ送りとプログレスui、を分離できるからそれでいいと思う」）。

### Consequences

* Good, because 中身のスクリプトが外側の枠を壊さない。
* Good, because 枠と中身を別々に作り直せる。
* Bad, because 外側の CSS は iframe の中に効かないので、見た目の決まり（CSS）は中側でも読み込む必要がある。
* Bad, because 中にフォーカスがあると ← → キーが外側に届かないので、中から外へキーを転送する必要がある。
* Neutral, because OGP は読み取り側が外側の HTML しか見ないので、外側（枠）に置く。

## More Information

- postMessage でやりとりするのは「◯枚目を表示する」「全部で◯枚ある」「キー入力の転送」。
- メッセージの形式と、sandbox で何を許すかはまだ決めていない。決めたら ADR を追加する。
