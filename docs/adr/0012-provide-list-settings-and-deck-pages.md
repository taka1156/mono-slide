---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# Provide list, settings and deck pages

## Context and Problem Statement

スライドを一覧できるページと、アクセントカラーを設定するページが欲しい（Taka）。
ページと URL をどうするか。

## Considered Options

* 一覧を `/`（タグで絞り込み）、設定を `/settings`（アクセントカラーの切り替え）、各デッキを `/<ID>/` にし、何枚目かは `#番号` で表す

## Decision Outcome

Chosen option: "一覧 `/`、設定 `/settings`、デッキ `/<ID>/#番号`", because Taka が一覧ページと設定ページを求め、デッキは ID の URL にすると決めたため（[ADR-0011](0011-use-nanoid-like-deck-ids-in-urls.md)）。

### Consequences

* Good, because 何枚目かが URL に入るので、途中のスライドを直接開ける。
