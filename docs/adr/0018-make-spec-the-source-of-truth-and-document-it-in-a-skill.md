---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# spec を正本にし、spec と ADR の決まりをスキルに書く

## 背景と問題

仕様は `docs/spec.md` に、決定は `docs/adr/` に MADR 4.0 で書くことにした（[ADR-0000](0000-use-markdown-architectural-decision-records.md)）。
AI がこれを毎回同じように運用するには、spec と ADR の役割と書き方を決めておく必要がある。
spec と ADR をどういう関係にし、その決まりをどこに書くか。

## 検討した選択肢

* spec を正本にし、ADR には議論の道筋を書く。この決まりを英語のスキルに書き、ADR は MADR 4.0 を厳守させる

## 決定

採用した選択肢:「spec を正本にし、ADR には議論の道筋を書く。この決まりを英語のスキルに書き、ADR は MADR 4.0 を厳守させる」。理由: Taka が「specは正本でadrに議論の道筋を立てる」「adrは4.0を厳守させたい」とし、spec と ADR の内容もスキルにして英語で書くよう求めたため。

### 結果

* 良い点: いまの決まりを知りたいときは spec だけを読めばよい。
* 良い点: ADR を読めば、なぜその決まりになったかを追える。
* どちらでもない点: spec と ADR は日本語、スキルは英語になる。

## 補足

- スキルは `.claude/skills/spec-adr/SKILL.md`。
