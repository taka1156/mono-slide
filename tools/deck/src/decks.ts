import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { checkMeta } from "./meta.ts";
import type { DeckMeta, MetaResult } from "./meta.ts";
import { checkSlides } from "./slides.ts";

export type Deck = DeckMeta & { slides: string; count: number };

export type DeckProblem = { folder: string; errors: Array<string> };

export type LoadResult = { decks: Array<Deck>; problems: Array<DeckProblem> };

export const decksDir = join(import.meta.dirname, "..", "..", "..", "decks");

const readMeta = (path: string, folder: string): MetaResult => {
  try {
    const parsed: unknown = JSON.parse(readFileSync(path, "utf8"));
    return checkMeta(parsed, folder);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return { ok: false, errors: [`deck.json is not valid JSON: ${message}`] };
  }
};

export const loadDecks = (dir: string = decksDir): LoadResult => {
  const decks: Array<Deck> = [];
  const problems: Array<DeckProblem> = [];
  const folders = existsSync(dir)
    ? readdirSync(dir, { withFileTypes: true })
        .filter((entry) => entry.isDirectory())
        .map((entry) => entry.name)
        .sort()
    : [];
  for (const folder of folders) {
    const metaPath = join(dir, folder, "deck.json");
    const slidesPath = join(dir, folder, "slides.html");
    const errors: Array<string> = [];
    if (!existsSync(metaPath)) {
      errors.push("deck.json is missing");
    }
    if (!existsSync(slidesPath)) {
      errors.push("slides.html is missing");
    }
    if (errors.length > 0) {
      problems.push({ folder, errors });
      continue;
    }
    const meta = readMeta(metaPath, folder);
    const slides = readFileSync(slidesPath, "utf8");
    const checked = checkSlides(slides);
    const all = [
      ...(meta.ok ? [] : meta.errors),
      ...checked.errors.map((error) => `slides.html ${error}`),
    ];
    if (!meta.ok || all.length > 0) {
      problems.push({ folder, errors: all });
      continue;
    }
    decks.push({ ...meta.meta, slides, count: checked.slides });
  }
  decks.sort(
    (a, b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id),
  );
  return { decks, problems };
};

export const formatProblems = (problems: Array<DeckProblem>): string =>
  problems
    .map(
      ({ folder, errors }) =>
        `decks/${folder}:\n${errors.map((error) => `  - ${error}`).join("\n")}`,
    )
    .join("\n");
