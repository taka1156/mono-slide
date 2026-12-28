---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# Validate decks at build time and in a required pre-push hook

## Context and Problem Statement

中身の決まりをスキルに書くだけでは定性的なので、バリデーションを組みたい（Taka）。
検品をいつ、どこで必須にするか。

## Decision Drivers

* 決まりを守っていない中身を公開しないこと
* ローカルで push する前に気づけること

## Considered Options

* ビルドで失敗させ、ローカルでは Vite+ の staged に入れてコミット時に止める
* ビルドで失敗させ、ローカルでは `.githooks/pre-push` を置いて push 時に止める（`prepare` で git の hooksPath を向ける）

## Decision Outcome

Chosen option: "ビルドで失敗させ、ローカルでは `.githooks/pre-push` で push 時に止める", because Taka がビルドでも失敗させたうえで、push 前の検品も必須にしたいとし、止めるのは push 時（pre-push）を選んだため。

### Consequences

* Good, because 依存を増やさずにローカルで止められる。
* Good, because ビルドでも止まるので、フックを外されても公開されない。
* Bad, because どちらのフックも人間が `--no-verify` で外せるので、最後に止めるのはビルドになる。

## More Information

- 検品する内容：deck.json の形（必須項目、ID の形、タグ）、色の直書きがないこと（使えるのは 5 役割とテキスト・アクセントだけ）、構造（`section class="slide"` の並び、`script` がないこと、許可した要素だけ）、SVG の文字の最小サイズ。
- 1 枚が舞台に収まっているかは実際に描画しないと分からないので、ブラウザでの確認になり、後回しにする。
- Vite+ 自体に pre-push の仕組みがあるかは確かめていない。
