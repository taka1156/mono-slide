---
name: spec-adr
description: >
  How this repository's spec (docs/spec.md) and decision records (docs/adr/) are written and kept
  up to date. Use whenever something is built or decided, when reading what the project is supposed
  to do, or when adding, changing or superseding an ADR.
---

# Spec and ADR rules

## Roles

- `docs/spec.md` is the source of truth. It describes what mono-slide is and does right now.
  To learn the current rules, read the spec, not the ADRs.
- `docs/adr/` records the path of discussion that led to each decision: the problem, the options that
  were considered, what was chosen and why. ADRs explain the spec; they do not override it.

## When to write

- Every time something is built or decided, add an ADR to `docs/adr/`, one decision per file.
- Update `docs/spec.md` alongside, so the spec states the result and links to the ADR.
- Add the new ADR to the list in `docs/adr/README.md`.
- Something still undecided does not get an accepted ADR. Keep it in the spec's list of open items
  (「未決のこと」) until it is decided.

## ADRs must strictly follow MADR 4.0.0

These are hard rules. The only deliberate difference is that headings and fixed phrases are written in
Japanese (see the translation table). The official MADR 4.0.0 templates are in `docs/adr/` and must not
be edited:
`adr-template.md`, `adr-template-minimal.md`, `adr-template-bare.md`, `adr-template-bare-minimal.md`
and `.markdownlint.yml`. Documentation: <https://adr.github.io/madr/>.

### File name

- `docs/adr/NNNN-title-with-dashes.md`.
- `NNNN` is the next consecutive number after the highest existing one (four digits, from `0000`).
- The title part is lowercase words joined with dashes.

### Structure

- Start from one of the official template files. Keep its sections in the same order and do not add
  sections. Write every heading and fixed phrase with the Japanese translation in the table below,
  exactly as written there (Taka's decision, ADR-0021).
- The mandatory parts are the title (`# ...`, written in Japanese), `## 背景と問題`, `## 検討した選択肢`
  and `## 決定`. Optional sections may be left out entirely, but not renamed.
- `## 決定` starts with `採用した選択肢:「{title of option}」。理由: {justification}`, using the exact
  title of one of the listed options.
- Consequences and pros/cons are list items that start with `良い点:`, `どちらでもない点:` or
  `悪い点:`.

#### Translation table

| MADR 4.0.0 template | Write as |
| --- | --- |
| `## Context and Problem Statement` | `## 背景と問題` |
| `## Decision Drivers` | `## 決定の要因` |
| `## Considered Options` | `## 検討した選択肢` |
| `## Decision Outcome` | `## 決定` |
| `### Consequences` | `### 結果` |
| `### Confirmation` | `### 確認方法` |
| `## Pros and Cons of the Options` | `## 選択肢ごとの長所と短所` |
| `## More Information` | `## 補足` |
| `Chosen option: "X", because Y.` | `採用した選択肢:「X」。理由: Y` |
| `Good, because` | `良い点:` |
| `Neutral, because` | `どちらでもない点:` |
| `Bad, because` | `悪い点:` |

### Front matter

- Use only the template's front matter keys: `status`, `date`, `decision-makers`, `consulted`,
  `informed`.
- `status` is one of `proposed`, `rejected`, `accepted`, `deprecated` or `superseded by ADR-NNNN`.
- `date` is `YYYY-MM-DD`, the day the decision was last updated.

### Changing a decision

- Never delete an ADR or rewrite its decision. Add a new ADR for the new decision and set the old
  ADR's `status` to `superseded by ADR-NNNN`, pointing to the new one.
- Then update `docs/spec.md` to the new decision.

## Content of an ADR

- List the options that were actually discussed in `## 検討した選択肢`. Do not invent options
  that nobody raised.
- In the justification, say who decided and give their reason. Do not add reasons they did not give.
- Do not record a proposal that was never answered as a decision.

## Language

- Only skills are written in English. `docs/spec.md` and ADRs (title, headings, fixed phrases and body)
  are written in Japanese.
- These stay in English, because they are not headings: front matter keys and `status` values
  (machine-read; `superseded by ADR-NNNN` links ADRs), and ADR file names (MADR naming rule).
