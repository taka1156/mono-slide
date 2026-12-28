---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# Use Hono, hono/jsx/dom, Vite+ and pnpm

## Context and Problem Statement

mono-slide を何で作るか。

## Considered Options

* Hono、hono/jsx/dom、Vite+、pnpm

## Decision Outcome

Chosen option: "Hono、hono/jsx/dom、Vite+、pnpm", because Taka がこの組み合わせを指定したため。

### Consequences

* Good, because Taka のほかのリポジトリと同じ道具で、Vite+ の設定（scripts など）をそろえられる。

## More Information

- ブランチは master。
- package.json の scripts は Taka の標準の組み合わせ（`check: vp check`、`fix: vp check --fix`、`test: vp test run`、`dev: vp dev`、`build: vp build`、`preview: vp preview`）に、`new` を足す（[ADR-0013](0013-add-new-script-to-create-decks.md)）。
