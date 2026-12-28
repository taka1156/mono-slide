import type { Deck } from "@mono-slide/deck";
import { defaultAccent, monoKit } from "./site.ts";

const escapeText = (text: string): string =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

export const framePage = (deck: Deck): string =>
  [
    "<!doctype html>",
    `<html lang="ja" data-accent="${defaultAccent}">`,
    "<head>",
    '<meta charset="utf-8">',
    `<title>${escapeText(deck.title)}</title>`,
    `<link rel="stylesheet" href="${monoKit}tokens.css">`,
    '<link rel="stylesheet" href="/frame.css">',
    "</head>",
    "<body>",
    deck.slides,
    "</body>",
    "</html>",
    "",
  ].join("\n");
