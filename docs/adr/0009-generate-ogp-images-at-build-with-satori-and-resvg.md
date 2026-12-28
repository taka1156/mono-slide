---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# Generate OGP images at build time with satori and resvg

## Context and Problem Statement

最初の Hono のスライドでは、OGP 画像を Python の Pillow で描いたが、その描画スクリプトは残っていない。
デッキごとの OGP 画像をどう作るか。

## Considered Options

* ビルド時に deck.json から satori と resvg で自動生成する
* Worker がアクセス時に描く
* 依存を入れず、デッキごとに ogp.png を置いておく（画像はその都度 AI か手で作る）

## Decision Outcome

Chosen option: "ビルド時に deck.json から satori と resvg で自動生成する", because Taka がビルド時の自動生成を選んだため。

### Consequences

* Good, because デッキを足すたびに画像を作る手間がない。
* Good, because Worker の処理が増えない。
* Bad, because satori と resvg という新しい依存が入る。

## More Information

- OGP のタグは枠の HTML に出す。og:url と og:image は公開 URL（[ADR-0014](0014-set-site-url-in-one-place.md)）を使った絶対 URL にする。最初のスライドでは og:image を仮の値のまま公開して画像が出なかった。
