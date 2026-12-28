---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# Hono の SSG で静的なページを出す

## 背景と問題

OGP 画像もビルド時に作るので（[ADR-0009](0009-generate-ogp-images-at-build-with-satori-and-resvg.md)）、ページは全部静的に出せる。
Hono をどこで使うか。

## 検討した選択肢

* 一覧・設定・デッキのページを Hono の SSG（hono/ssg）でビルド時に HTML にし、動く部分だけ hono/jsx/dom にして、Workers の静的アセットとして配る
* Worker で Hono がリクエストごとにページを返す

## 決定

採用した選択肢:「Hono の SSG で静的に出す」。理由: Taka がそう決めたため。

### 結果

* 良い点: リクエストのたびに Worker の処理が走らない。
* 悪い点: あとで API を足すときは、Worker の処理を別に足す必要がある。

## 補足

- 動く部分は、ページ送り、進捗バー、設定の切り替え。
