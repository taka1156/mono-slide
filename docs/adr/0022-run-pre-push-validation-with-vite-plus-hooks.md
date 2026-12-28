---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# 検品を Vite+ の pre-push フックとビルドで必須にする

## 背景と問題

[ADR-0016](0016-validate-decks-at-build-and-pre-push.md) では、検品をビルドで失敗させ、ローカルでは `.githooks/pre-push` を置いて `prepare` で git の hooksPath を向けることにした。
実装の前に確かめたところ、Vite+ 1.12.0 は `.vite-hooks/pre-push` を公式の仕組みとして扱える（同梱の `docs/guide/commit-hooks.md`）。
また `prepare` で動かす `vp config` は、git の hooksPath が `.vite-hooks` 以外を向いていると自分のフックを入れずに飛ばすので、ADR-0016 の形だとぶつかる。
ローカルの pre-push をどの仕組みで動かすか。

## 検討した選択肢

* `.vite-hooks/pre-push` に検品を置き、`prepare` はほかのリポジトリと同じ `vp config` にする
* `.githooks/pre-push` のままにし、`prepare` で hooksPath を自分で向ける（`vp config` のフックは入らない）

## 決定

採用した選択肢:「`.vite-hooks/pre-push` に検品を置き、`prepare` はほかのリポジトリと同じ `vp config` にする」。理由: Taka が「viteの仕組みに乗る形で」としたため。

### 結果

* 良い点: ほかのリポジトリと同じ `prepare: vp config` のまま、pre-push で止められる。
* 良い点: 依存を増やさずにすむ。
* どちらでもない点: ビルドでも失敗させること、検品する内容は ADR-0016 と変わらない。
* 悪い点: フックは `--no-verify` や `vp hooks disable` で外せるので、最後に止めるのはビルドになる。

## 補足

- この決定で ADR-0016 を置き換える。
