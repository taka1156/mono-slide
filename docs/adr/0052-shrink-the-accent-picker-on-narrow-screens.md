---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# 幅 760px 以下では mk-accent-picker を size="sm" にして、ヘッダーを 1 行に収める

## 背景と問題

共通のヘッダー（[ADR-0050](0050-share-one-header-and-drop-the-settings-page.md)）を iPhone で見ると 2 行になっていた（Taka「一列にして欲しかったんだけど」）。
mk-accent-picker の色見本は押せる範囲 36px、間 8px で縮まず、7 色で約 300px になり、ロゴと表示モードのボタンと 1 行に収まらなかった。mono-kit のカタログは自前の色見本を幅 760px 以下で 22px に縮めて 1 行に収めていた。

## 検討した選択肢

* mono-kit の mk-accent-picker に小さい大きさ（`size="sm"`）を足し、カタログもその部品に置き換えて、mono-slide でも使う
* カタログと同じ自前の色見本を mono-slide に作る

## 決定

採用した選択肢:「mono-kit の mk-accent-picker に `size="sm"` を足し、カタログもその部品に置き換えて、mono-slide でも使う」。理由: Taka が「MonoKitに出してMonoKitもその部品を使うように変えて」とし、`size="sm"` の形に「その形で」としたため。

### 結果

* 良い点: mono-kit の部品のまま、カタログと同じく狭い幅でヘッダーが 1 行に収まる。
* どちらでもない点: mono-slide は幅 760px 以下のとき、スクリプトで mk-accent-picker に `size="sm"` を付ける。mono-kit のその変更がデプロイされるまでは、属性を付けても大きさは変わらない。

## 補足

- `size="sm"` は、丸 22px、押せる範囲は幅 26px・高さ 36px で、丸どうしは 4px 離れて見える。
- mono-kit 側の変更は taka1156/mono-kit の PR #38。
