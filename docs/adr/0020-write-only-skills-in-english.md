---
status: "superseded by ADR-0021"
date: 2026-12-28
decision-makers: Taka
---

# 英語で書くのはスキルだけにする

## 背景と問題

スキルは英語で書くことにした（[ADR-0018](0018-make-spec-the-source-of-truth-and-document-it-in-a-skill.md)）。
spec-adr スキルには、spec と ADR の言語を「既存のドキュメントに合わせる」と書いていたが、これは Taka が決めたものではなかった。
spec と ADR は何語で書くか。

## 検討した選択肢

* 英語で書くのはスキルだけにし、spec と ADR の本文は日本語で書く

## 決定

採用した選択肢:「英語で書くのはスキルだけにし、spec と ADR の本文は日本語で書く」。理由: Taka が「あくまで英語なのはスキルだけ」としたため。

### 結果

* 良い点: spec と ADR を日本語で読める。
* どちらでもない点: MADR 4.0.0 を厳守するので、ADR の見出し、front matter、決まった言い回し（`Chosen option`、`Good, because` など）とファイル名はテンプレートのまま英語になる。
