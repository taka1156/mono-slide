import { Hono } from "hono";
import { ssgParams } from "hono/ssg";
import { decks, findDeck } from "./decks.ts";
import { framePage } from "./frame.ts";
import { Layout } from "./layout.tsx";
import { ogpImage } from "./ogp.ts";
import { absolute, siteName } from "./site.ts";

const app = new Hono();

const listDescription = "AI が書いた HTML と SVG のスライドを集めたサイト";

app.get("/", (c) =>
  c.html(
    <Layout
      title={siteName}
      description={listDescription}
      og={{ title: siteName, description: listDescription, url: absolute("/") }}
      page="list"
      data={decks.map(({ id, title, description, date, tags, count }) => ({
        id,
        title,
        description,
        date,
        tags,
        count,
      }))}
    >
      <div id="app" />
    </Layout>,
  ),
);

app.get("/settings", (c) =>
  c.html(
    <Layout
      title={`設定 | ${siteName}`}
      description="アクセントカラーの設定"
      og={{
        title: `設定 | ${siteName}`,
        description: "アクセントカラーの設定",
        url: absolute("/settings"),
      }}
      page="settings"
      data={null}
    >
      <div id="app" />
    </Layout>,
  ),
);

const deckParams = ssgParams(() => decks.map(({ id }) => ({ id })));

app.get("/:id/", deckParams, (c) => {
  const deck = findDeck(c.req.param("id"));
  if (!deck) {
    return c.notFound();
  }
  const url = absolute(`/${deck.id}/`);
  return c.html(
    <Layout
      title={`${deck.title} | ${siteName}`}
      description={deck.description}
      og={{
        title: deck.title,
        description: deck.description,
        url,
        image: absolute(`/${deck.id}/ogp.png`),
      }}
      page="deck"
      data={{ id: deck.id, title: deck.title, count: deck.count }}
    >
      <div id="app" />
    </Layout>,
  );
});

app.get("/:id/frame.html", deckParams, (c) => {
  const deck = findDeck(c.req.param("id"));
  return deck ? c.html(framePage(deck)) : c.notFound();
});

app.get("/:id/ogp.png", deckParams, async (c) => {
  const deck = findDeck(c.req.param("id"));
  if (!deck) {
    return c.notFound();
  }
  return c.body(await ogpImage(deck), 200, { "Content-Type": "image/png" });
});

export default app;
