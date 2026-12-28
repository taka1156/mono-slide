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

These are hard rules. The official MADR 4.0.0 templates are in `docs/adr/` and must not be edited:
`adr-template.md`, `adr-template-minimal.md`, `adr-template-bare.md`, `adr-template-bare-minimal.md`
and `.markdownlint.yml`. Documentation: <https://adr.github.io/madr/>.

### File name

- `docs/adr/NNNN-title-with-dashes.md`.
- `NNNN` is the next consecutive number after the highest existing one (four digits, from `0000`).
- The title part is lowercase words joined with dashes.

### Structure

- Start from one of the template files. Keep its section headings exactly as written and in the same
  order. Do not rename, translate, reorder or add sections.
- The mandatory parts are the title (`# ...`), `## Context and Problem Statement`,
  `## Considered Options` and `## Decision Outcome`. Optional sections (`## Decision Drivers`,
  `### Consequences`, `### Confirmation`, `## Pros and Cons of the Options`, `## More Information`)
  may be left out entirely, but not changed.
- `## Decision Outcome` starts with `Chosen option: "{title of option}", because {justification}.`,
  using the exact title of one of the listed options.
- Consequences and pros/cons are list items that start with `Good, because`, `Neutral, because` or
  `Bad, because`.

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

- List the options that were actually discussed in `## Considered Options`. Do not invent options
  that nobody raised.
- In the justification, say who decided and give their reason. Do not add reasons they did not give.
- Do not record a proposal that was never answered as a decision.

## Language

- Only skills are written in English. `docs/spec.md` and ADR bodies are written in Japanese.
- Because MADR 4.0.0 is followed strictly, ADR section headings, front matter keys and values, and the
  fixed phrases (`Chosen option`, `Good, because`, ...) stay exactly as in the official template, in
  English. ADR file names stay lowercase English words joined with dashes.
