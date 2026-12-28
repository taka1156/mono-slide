import { formatProblems, loadDecks } from "./decks.ts";

const { decks, problems } = loadDecks();
if (problems.length > 0) {
  process.stderr.write(
    `Deck validation failed:\n${formatProblems(problems)}\n`,
  );
  process.exit(1);
}
process.stdout.write(`Deck validation passed: ${decks.length} deck(s)\n`);
