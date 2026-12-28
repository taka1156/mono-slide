export { createId, idLength, idPattern } from "./id.ts";
export { checkMeta } from "./meta.ts";
export type { DeckMeta, MetaResult } from "./meta.ts";
export { checkSlides, colorProblem, fontSizeProblem } from "./slides.ts";
export type { SlidesResult } from "./slides.ts";
export { decksDir, formatProblems, loadDecks } from "./decks.ts";
export type { Deck, DeckProblem, LoadResult } from "./decks.ts";
export { allowedVariables, roles, tokens, minSvgFontSize } from "./rules.ts";
