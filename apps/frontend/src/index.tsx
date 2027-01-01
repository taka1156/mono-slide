import { Hono } from "hono";
import { ssgParams } from "hono/ssg";
import { decks, findDeck } from "./decks.ts";
import { framePage } from "./frame.ts";
import { appleTouchIcon, faviconSvg } from "./icon.ts";
import { Layout } from "./layout.tsx";
import { ogpImage } from "./ogp.ts";
import { absolute, siteName } from "./site.ts";
import { tokens } from "./tokens.ts";

const app = new Hono();

const listDescription = "Taka の個人スライドを管理するサイト";

app.get("/", (c) =>
  c.html(
    <Layout
      title={siteName}
      description={listDescription}
      og={{
        title: siteName,
        description: listDescription,
        url: absolute("/"),
        image: absolute("/ogp.png"),
      }}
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

app.get("/ogp.png", async (c) =>
  c.body(
    await ogpImage({
      title: "MonoSlide",
      description: listDescription,
      tags: [],
    }),
    200,
    { "Content-Type": "image/png" },
  ),
);

app.get("/favicon.svg", async (c) =>
  c.body(await faviconSvg(), 200, { "Content-Type": "image/svg+xml" }),
);

app.get("/apple-touch-icon.png", async (c) =>
  c.body(await appleTouchIcon(), 200, { "Content-Type": "image/png" }),
);

app.get("/tokens.css", (c) =>
  c.body(tokens, 200, { "Content-Type": "text/css; charset=utf-8" }),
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
  return c.body(await ogpImage(deck, siteName), 200, {
    "Content-Type": "image/png",
  });
});

export default app;
