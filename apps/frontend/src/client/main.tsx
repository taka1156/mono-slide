import { applyAccent, loadAccent } from "./accent.ts";
import { readDeckData, readSummaries } from "./data.ts";
import { mountDeck } from "./deck.tsx";
import { mountList } from "./list.tsx";
import { mountSettings } from "./settings.tsx";

const root = document.getElementById("app");
const page = document.body.dataset.page;
applyAccent(document, loadAccent());

if (root && page === "list") {
  mountList(root, readSummaries());
} else if (root && page === "settings") {
  mountSettings(root);
} else if (root && page === "deck") {
  const deck = readDeckData();
  if (deck) {
    mountDeck(root, deck);
  }
}
