import { applyAccent, loadAccent } from "./accent.ts";
import { readDeckData, readSummaries } from "./data.ts";
import { mountDeck } from "./deck.tsx";
import { mountList } from "./list.tsx";
import { applyTheme, loadTheme } from "./theme.ts";

const root = document.getElementById("app");
const page = document.body.dataset.page;
applyAccent(document, loadAccent());
applyTheme(document, loadTheme());

if (root && page === "list") {
  mountList(root, readSummaries());
} else if (root && page === "deck") {
  const deck = readDeckData();
  if (deck) {
    mountDeck(root, deck);
  }
}
