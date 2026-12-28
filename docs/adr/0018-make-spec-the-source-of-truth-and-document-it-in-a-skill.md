---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# Make the spec the source of truth and document the spec and ADR rules in a skill

## Context and Problem Statement

仕様は `docs/spec.md` に、決定は `docs/adr/` に MADR 4.0 で書くことにした（[ADR-0000](0000-use-markdown-architectural-decision-records.md)）。
AI がこれを毎回同じように運用するには、spec と ADR の役割と書き方を決めておく必要がある。
spec と ADR をどういう関係にし、その決まりをどこに書くか。

## Considered Options

* spec を正本にし、ADR には議論の道筋を書く。この決まりを英語のスキルに書き、ADR は MADR 4.0 を厳守させる

## Decision Outcome

Chosen option: "spec を正本にし、ADR には議論の道筋を書く。この決まりを英語のスキルに書き、ADR は MADR 4.0 を厳守させる", because Taka が「specは正本でadrに議論の道筋を立てる」「adrは4.0を厳守させたい」とし、spec と ADR の内容もスキルにして英語で書くよう求めたため。

### Consequences

* Good, because いまの決まりを知りたいときは spec だけを読めばよい。
* Good, because ADR を読めば、なぜその決まりになったかを追える。
* Neutral, because spec と ADR は日本語、スキルは英語になる。

## More Information

- スキルは `.claude/skills/spec-adr/SKILL.md`。
