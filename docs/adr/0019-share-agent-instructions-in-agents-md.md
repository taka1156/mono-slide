---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# Share agent instructions in AGENTS.md

## Context and Problem Statement

Claude Code と GitHub Copilot に、応答の仕方、作業前の確認、変更の提案の仕方、確認を求める場面、スキルなどの書き方を同じように守らせたい。
その指示をどこに置くか。

## Considered Options

* 共通の指示を `AGENTS.md` に書き、`CLAUDE.md` は `@AGENTS.md` で読み込むだけにする

## Decision Outcome

Chosen option: "共通の指示を `AGENTS.md` に書き、`CLAUDE.md` は `@AGENTS.md` で読み込むだけにする", because Taka がこの内容を、ほかのプロジェクトに依存した内容がないか確かめたうえで追加するよう求めたため。

### Consequences

* Good, because Claude Code と GitHub Copilot が同じ指示を読む。
* Good, because 指示が 1 か所にまとまり、`CLAUDE.md` との重複がない。
* Neutral, because `AGENTS.md`、スキル（`.claude/skills/`）、エージェント（`.claude/agents/`）は英語で書く。

## More Information

- 追加する前に、ほかのプロジェクトの名前や URL など、このリポジトリ以外に依存した内容がないことを確かめた。
