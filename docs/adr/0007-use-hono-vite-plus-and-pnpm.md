---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# Hono、hono/jsx/dom、Vite+、pnpm を使う

## 背景と問題

mono-slide を何で作るか。

## 検討した選択肢

* Hono、hono/jsx/dom、Vite+、pnpm

## 決定

採用した選択肢:「Hono、hono/jsx/dom、Vite+、pnpm」。理由: Taka がこの組み合わせを指定したため。

### 結果

* 良い点: Taka のほかのリポジトリと同じ道具で、Vite+ の設定（scripts など）をそろえられる。

## 補足

- ブランチは master。
- package.json の scripts は Taka の標準の組み合わせ（`check: vp check`、`fix: vp check --fix`、`test: vp test run`、`dev: vp dev`、`build: vp build`、`preview: vp preview`）に、`new` を足す（[ADR-0013](0013-add-new-script-to-create-decks.md)）。
