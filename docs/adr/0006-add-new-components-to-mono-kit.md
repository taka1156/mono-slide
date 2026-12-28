---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# Add new components to mono-kit

## Context and Problem Statement

mono-kit にはレンジ（スライダー）の部品がなく、アクセントカラーを選ぶスウォッチもカタログ側にあるだけで部品になっていない。
進捗バーと、設定ページのアクセント切り替えに使う部品をどこに作るか。

## Considered Options

* mono-kit に部品として足す
* mono-slide の中だけで作る

## Decision Outcome

Chosen option: "mono-kit に部品として足す", because Taka がそう決めたため。

### Consequences

* Good, because ほかのサイトでも同じ部品を使える。
* Bad, because mono-kit 側の PR とデプロイが先に要る。

## More Information

- mono-kit 側はブランチと PR で進め、マージは Taka が行う。
- 足す部品は、進捗バー（range）とアクセントのスウォッチ。アクセントの色は mono-kit の tokens.css にある data-accent のプリセットを使う。
