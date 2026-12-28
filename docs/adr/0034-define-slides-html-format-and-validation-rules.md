---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# slides.html の書き方と検品の基準を決める

## 背景と問題

中身は `decks/<ID>/slides.html` に書き（[ADR-0032](0032-define-deck-json-fields-and-slides-html.md)）、スクリプトなしの iframe で見せる（[ADR-0033](0033-control-same-origin-iframe-content-directly-from-the-shell.md)）。
検品では、構造、使える要素、色の直書き、SVG の文字の最小サイズを確かめる（[ADR-0022](0022-run-pre-push-validation-with-vite-plus-hooks.md)）が、その基準が決まっていなかった。
slides.html をどう書き、検品で何を通すか。

## 検討した選択肢

* `section class="slide"` を並べるだけにしてビルドが共通の CSS で包み、色は 5 役割の CSS 変数と mono-kit のトークンだけ、要素は文章系と SVG の図形系だけ、SVG の文字は舞台の単位で 16 以上にする

## 決定

採用した選択肢:「`section class="slide"` を並べるだけにしてビルドが共通の CSS で包み、色は 5 役割の CSS 変数と mono-kit のトークンだけ、要素は文章系と SVG の図形系だけ、SVG の文字は舞台の単位で 16 以上にする」。理由: Taka が「その案で」としたため。

### 結果

* 良い点: 検品で通すものがはっきりし、AI が書く中身の形がそろう。
* 良い点: 中身から外部のものを読み込まない。
* 悪い点: 画像（`img`）が使えないので、図は SVG で描く必要がある。

## 補足

- slides.html には `section class="slide"` を並べるだけにし、`html`、`head`、`body` は書かない。ビルドが舞台の大きさと 5 役割の色などの共通の CSS で包み、iframe 用のページにする。
- 色は 5 役割の CSS 変数と mono-kit のトークンだけを使う。`#…`、`rgb()`、色の名前の直書きは通さない。
- 使える要素は文章系（`h1`〜`h3`、`p`、`ul`・`ol`・`li`、`strong`、`em`、`code`、`span`、`div`、`table` など）と SVG の図形系（`svg`、`g`、`rect`、`circle`、`line`、`path`、`text`、`marker` など）だけ。`script`、`iframe`、`object`、`embed`、`link`、`style`、`img` と外部の URL は通さない。
- SVG の文字は舞台の単位で 16 以上。16 は Hono のスライドで使った一番小さい大きさ。
- 要素の一覧の細かい中身は、実装で決めて検品のコードに持ち、変えるときは ADR を足す。
