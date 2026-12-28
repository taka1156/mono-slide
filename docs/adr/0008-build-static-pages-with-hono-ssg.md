---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# Build static pages with Hono SSG

## Context and Problem Statement

OGP 画像もビルド時に作るので（[ADR-0009](0009-generate-ogp-images-at-build-with-satori-and-resvg.md)）、ページは全部静的に出せる。
Hono をどこで使うか。

## Considered Options

* 一覧・設定・デッキのページを Hono の SSG（hono/ssg）でビルド時に HTML にし、動く部分だけ hono/jsx/dom にして、Workers の静的アセットとして配る
* Worker で Hono がリクエストごとにページを返す

## Decision Outcome

Chosen option: "Hono の SSG で静的に出す", because Taka がそう決めたため。

### Consequences

* Good, because リクエストのたびに Worker の処理が走らない。
* Bad, because あとで API を足すときは、Worker の処理を別に足す必要がある。

## More Information

- 動く部分は、ページ送り、進捗バー、設定の切り替え。
