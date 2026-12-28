---
name: deck
description: >
  How to write a mono-slide deck: the deck.json fields, the slides.html format, the stage sizes,
  the five figure color roles, the shared classes in frame.css, OGP and the validation that every
  deck must pass. Use whenever a deck is created, written, changed or reviewed in decks/.
---

# Writing a deck

`docs/spec.md` is the source of truth. This skill restates the parts needed to write a deck; if the
two ever disagree, follow the spec and fix this skill.

## Create the deck

Run `pnpm new`. It issues a 21-character ID and creates `decks/<ID>/deck.json` and
`decks/<ID>/slides.html`. Never make the folder or the ID by hand.

## deck.json

Exactly these five fields, all required. Any other field fails validation.

| Field | Shape | Notes |
| --- | --- | --- |
| `id` | string | The folder name. Do not change it. |
| `title` | non-empty string | Used for the list, the title tag and OGP. |
| `description` | non-empty string | Used for the list and OGP. |
| `date` | `YYYY-MM-DD` | A real date. The list is sorted by it, newest first. |
| `tags` | array of non-empty strings | Used to filter the list. Lowercase words such as `hono`. |

## slides.html

- Write only `<section class="slide">…</section>` elements, one per slide, one after another.
  No `<!doctype>`, `html`, `head` or `body`.
- The site wraps the file in a page with mono-kit's tokens.css and `frame.css`, puts it in an iframe
  with no scripts, and shows one slide at a time.
- Interaction is page navigation only. Do not put buttons, toggles or anything else to operate inside
  a slide. To compare before and after, put both sides next to each other in one slide.
- Allowed HTML elements: `section`, `div`, `span`, `p`, `h1`–`h3`, `ul`, `ol`, `li`, `strong`, `em`,
  `code`, `small`, `br`, `table`, `thead`, `tbody`, `tr`, `th`, `td`, `figure`, `figcaption`.
- Allowed SVG elements: `svg`, `g`, `defs`, `marker`, `title`, `desc`, `rect`, `circle`, `ellipse`,
  `line`, `polyline`, `polygon`, `path`, `text`, `tspan`.
- Not allowed: `script`, `style`, `link`, `img`, `iframe`, `object`, `embed`, any `on*` attribute,
  `href`, `src`, `srcset`, external URLs, `javascript:` and `data:`. `url()` may only point inside the
  slide, as `url(#id)` (for example a marker).
- Give every `svg` a `viewBox`, `role="img"` and an `aria-label` that says what the figure shows.

## The stage

- A slide is drawn on a fixed stage and scaled to fit the screen with no scrolling.
  - Landscape screens: 1280×720. Comparisons sit side by side.
  - Portrait screens: 720×1280. frame.css stacks comparisons and enlarges text with
    `@media (orientation: portrait)`; the iframe itself is portrait then.
- Every slide must fit both stages. This is not validated yet (it needs a browser), so keep each
  slide short and let `.panel svg` shrink to the space it has.
- SVG text must be at least 16 in stage units (`font-size` as a number or px).

## Colors

- Text and the accent follow mono-kit tokens. Allowed tokens: `--bg`, `--surface`, `--fg`, `--fg-2`,
  `--line`, `--chip`, `--accent`, `--on-accent`, `--accent-soft`.
- Figures may use only these five roles. Do not add colors per figure.

| Role | Variable | Use for |
| --- | --- | --- |
| main | `--role-main` (blue) | The thing in the center (the app, built-in middleware) |
| peer | `--role-peer` (pink) | The other side (runtimes, separate packages) |
| link | `--role-link` (gray) | Connecting lines, hubs, supporting boxes |
| good | `--role-good` (green) | The side that works (a type that flows through) |
| bad | `--role-bad` (red) | The side that fails (a broken type, an ×) |

- Hex colors, color functions (`rgb()`, `hsl()`, `oklch()`…), color names and any other variable
  fail validation. Setting a custom property in `style` also fails. `none`, `transparent` and
  `currentColor` are fine.

## Shared classes (frame.css)

Prefer these classes over inline styles; they already follow the color rules.

- Text: `kicker` (small accent label above a heading), `h1`, `h2`, `h3`, `lead`, `note`, `cap`
  (caption under a panel), `src` (sources, smallest).
- Comparison: `compare` > two `side` > `tag` (`tag after` for the right-hand side) + `panel` (holds the
  `svg`) + `cap`.
- Legend: `legend` > `span` > `span class="sw main|peer|hub|link|good"` + text.
- Cards: `pillars` > `pillar` (with `num` and `subs`), `core` + `groups` > `group` > `h3` + `chips` >
  `c` (`c ext` for separate packages).
- SVG: `box-main`, `box-peer`, `box-link` (dashed), `hub`, `edge`, `edge-faint`, `arrow-head` (the
  marker's path), `band-good`, `chip-bad` with `chip-bad-text`, `mark-bad`, `label-good`, `small`,
  `t18`. `svg text` is centered by default.

## OGP

Nothing to write. The build makes `/<ID>/ogp.png` and the OGP tags from deck.json.

## Validate

- `node tools/deck/src/validate.ts` checks every deck. It also runs in the pre-push hook, and the
  build fails on the same problems.
- Run `pnpm check` and `pnpm build` before pushing. `pnpm dev` shows the site locally; open the deck
  in both a landscape and a portrait window to check that every slide fits.
