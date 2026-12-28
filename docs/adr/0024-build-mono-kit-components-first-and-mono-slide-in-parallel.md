---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# mono-kit の部品から作り始め、mono-slide を並行して進める

## 背景と問題

進捗バーとアクセントのスウォッチは mono-kit に部品として足す（[ADR-0006](0006-add-new-components-to-mono-kit.md)）。
mono-slide はその部品を使うので、どの順番で作るか。

## 検討した選択肢

* mono-kit の部品から作り始め、mono-slide を並行して進める

## 決定

採用した選択肢:「mono-kit の部品から作り始め、mono-slide を並行して進める」。理由: Taka が「それで始めて」と答えたため。

### 結果

* 良い点: mono-slide の作業を mono-kit の PR とデプロイを待たずに進められる。
* 悪い点: mono-kit の部品がデプロイされるまで、mono-slide では仮の部品を置き、あとで差し替える必要がある。
