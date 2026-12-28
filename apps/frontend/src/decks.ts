import { formatProblems, loadDecks } from "@mono-slide/deck";
import type { Deck } from "@mono-slide/deck";

const loaded = loadDecks();
if (loaded.problems.length > 0) {
  throw new Error(
    `Deck validation failed:\n${formatProblems(loaded.problems)}`,
  );
}

export const decks: Array<Deck> = loaded.decks;

export const findDeck = (id: string): Deck | undefined =>
  decks.find((deck) => deck.id === id);
