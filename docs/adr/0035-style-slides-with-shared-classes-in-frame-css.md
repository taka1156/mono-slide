---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# slides.html の見た目は frame.css の共通のクラスで付ける

## 背景と問題

slides.html には `style` 要素を書けず、色は 5 役割の CSS 変数と mono-kit のトークンだけに限る（[ADR-0034](0034-define-slides-html-format-and-validation-rules.md)）。
ビルドは slides.html を共通の CSS で包むが、その CSS にどんなクラスを用意し、図の箱や線の色をどう付けるかは決めていなかった。

## 検討した選択肢

* frame.css に文章と図の共通のクラスを用意し、図の役割はクラス名の末尾（`-main`、`-peer`、`-link`、`-good`、`-bad`）で表す
* クラスを用意せず、色や線の太さを要素ごとに `style` 属性と属性で直接書く

## 決定

採用した選択肢:「frame.css に文章と図の共通のクラスを用意し、図の役割はクラス名の末尾で表す」。理由: 実装で必要になり Claude が提案し、Taka が「採用する」としたため。Hono のデッキの見た目を変えずに移せ、AI に書かせるときもクラス名を選ぶだけで済むため。

### 結果

* 良い点: デッキどうしで見た目がそろい、色の決まりも守りやすい。
* 良い点: 縦長の舞台に合わせた文字の大きさなどを frame.css でまとめて変えられる。
* 悪い点: 新しい見た目が要るときは frame.css にクラスを足す必要がある。

## 選択肢ごとの長所と短所

### frame.css に共通のクラスを用意する

* 良い点: slides.html が短くなる。
* 悪い点: クラスの一覧をスキルに書いて、AI に伝える必要がある。

### 要素ごとに直接書く

* 良い点: frame.css を知らなくても書ける。
* 悪い点: 同じ指定がデッキ中に何度も出て、見た目がばらつきやすい。

## 補足

- 図のクラス：`box-main`、`box-peer`、`box-link`、`hub`、`edge`、`edge-faint`、`arrow-head`、`band-good`、`chip-bad`、`chip-bad-text`、`mark-bad`、`label-good`、`small`、`t18`。
- 文章のクラス：`kicker`、`lead`、`compare`、`side`、`tag`（`after`）、`panel`、`cap`、`legend`、`sw`、`note`、`src`、`core`、`groups`、`group`、`chips`、`c`（`ext`）、`pillars`、`pillar`、`num`、`subs`。
- 縦長の舞台では iframe の中の `@media (orientation: portrait)` で文字を大きくし、比較を上下に並べる。
