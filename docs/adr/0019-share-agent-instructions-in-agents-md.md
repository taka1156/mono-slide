---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# エージェントへの共通の指示を AGENTS.md に書く

## 背景と問題

Claude Code と GitHub Copilot に、応答の仕方、作業前の確認、変更の提案の仕方、確認を求める場面、スキルなどの書き方を同じように守らせたい。
その指示をどこに置くか。

## 検討した選択肢

* 共通の指示を `AGENTS.md` に書き、`CLAUDE.md` は `@AGENTS.md` で読み込むだけにする

## 決定

採用した選択肢:「共通の指示を `AGENTS.md` に書き、`CLAUDE.md` は `@AGENTS.md` で読み込むだけにする」。理由: Taka がこの内容を、ほかのプロジェクトに依存した内容がないか確かめたうえで追加するよう求めたため。

### 結果

* 良い点: Claude Code と GitHub Copilot が同じ指示を読む。
* 良い点: 指示が 1 か所にまとまり、`CLAUDE.md` との重複がない。
* どちらでもない点: `AGENTS.md`、スキル（`.claude/skills/`）、エージェント（`.claude/agents/`）は英語で書く。

## 補足

- 追加する前に、ほかのプロジェクトの名前や URL など、このリポジトリ以外に依存した内容がないことを確かめた。
