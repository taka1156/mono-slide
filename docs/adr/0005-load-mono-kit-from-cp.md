---
status: "superseded by ADR-0053"
date: 2026-12-28
decision-makers: Taka
---

# mono-kit は /cp/ から読み込む

## 背景と問題

ベースの部品には mono-kit を使う（Taka）。
mono-kit をどう読み込むか。npm での配布は以前に保留になっている。

## 検討した選択肢

* `mono-kit.taka1156.site` の `/cp/` からトークンと部品のスクリプトを読み込む
* Git の依存として入れる

## 決定

採用した選択肢:「`mono-kit.taka1156.site` の `/cp/` から読み込む」。理由: 今のところほかのサイトもそうなっているため（Taka）。

### 結果

* 良い点: ほかのサイトと同じ読み込み方になり、mono-kit の更新がそのまま反映される。
* 悪い点: mono-kit の公開先が止まると、スライドの見た目も影響を受ける。
