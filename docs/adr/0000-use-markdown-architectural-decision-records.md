---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# 決定の記録に MADR 4.0.0 を使う

## 背景と問題

mono-slide で決めたことを、アーキテクチャに限らずコードやその他の分野も含めて記録したい。
記録はどの形式と構造にするか。

## 検討した選択肢

* [MADR](https://adr.github.io/madr/) 4.0.0 – The Markdown Architectural Decision Records
* 形式を決めない

## 決定

採用した選択肢:「MADR 4.0.0」。理由: Taka が「運用は MADR 4.0 に合わせて」と決めたため。

### 結果

* 良い点: 暗黙の前提を書き残せ、あとから決定の理由を追える。
* 良い点: どの決定も同じ構造で書ける。
* どちらでもない点: MADR の例の `docs/decisions` ではなく `docs/adr` に置くので、MADR 前提の道具がそのまま使えないことがある。

## 補足

- 仕様は `docs/spec.md` にまとめ、何かを作るたび・決めるたびに `docs/adr/` に ADR を追加する（Taka の指示、2026-12-28）。
- 運用の詳細は [README.md](README.md)。
