---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# Scale a fixed-size stage to fit the screen without scrolling

## Context and Problem Statement

スライドを PC とスマホの両方で見られるようにしたい。
最初は「拡大表示は横向きに最適化、縦のときはレイアウト優先で高さは妥協でいい」として、縦向きは縦に伸びてスクロールする形にした。
その後 Taka が「スマホ表示の時は縮小表示してスクロール発生しないようにしたい」とした。
画面の大きさの違いをどう吸収するか。

## Considered Options

* 横向きは画面の高さに収め、縦向きは縦に並べて高さが伸びる（スクロールあり）
* 決まった大きさの舞台に描き、画面に合わせて舞台ごと縮小・拡大する（スクロールなし）

## Decision Outcome

Chosen option: "決まった大きさの舞台に描き、画面に合わせて舞台ごと縮小・拡大する（スクロールなし）", because スマホでもスクロールを出したくないため（Taka）。

### Consequences

* Good, because どの画面でもスクロールが出ず、スライドとして 1 枚ずつ見られる。
* Good, because 中身は舞台の大きさだけを前提に書ける。
* Bad, because スマホの縦向きでは縮小されて文字が小さくなるので、縦向きの舞台では文字を大きめにしておく必要がある。
* Bad, because 中身が舞台からはみ出すと下が切れるので、収まっているかの確認が要る（ブラウザでの確認は後回し、[ADR-0016](0016-validate-decks-at-build-and-pre-push.md)）。

## More Information

- 舞台は 2 種類。横長の画面は 1280×720（比較は左右）、縦長の画面は 720×1280（比較は上下）。
- ページ送りと進捗バーは舞台の外に置き、縮小しない。
