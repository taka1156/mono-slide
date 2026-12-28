---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# Write only skills in English

## Context and Problem Statement

スキルは英語で書くことにした（[ADR-0018](0018-make-spec-the-source-of-truth-and-document-it-in-a-skill.md)）。
spec-adr スキルには、spec と ADR の言語を「既存のドキュメントに合わせる」と書いていたが、これは Taka が決めたものではなかった。
spec と ADR は何語で書くか。

## Considered Options

* 英語で書くのはスキルだけにし、spec と ADR の本文は日本語で書く

## Decision Outcome

Chosen option: "英語で書くのはスキルだけにし、spec と ADR の本文は日本語で書く", because Taka が「あくまで英語なのはスキルだけ」としたため。

### Consequences

* Good, because spec と ADR を日本語で読める。
* Neutral, because MADR 4.0.0 を厳守するので、ADR の見出し、front matter、決まった言い回し（`Chosen option`、`Good, because` など）とファイル名はテンプレートのまま英語になる。
