import { render } from "hono/jsx/dom";
import { MkCard, MkTag } from "mono-kit/hono";
import type { DeckSummary } from "./data.ts";
import { Header, setupHeader } from "./header.tsx";

const tagHref = (tag: string, selected: string | undefined): string =>
  tag === selected ? "/" : `/?tag=${encodeURIComponent(tag)}`;

const List = ({
  decks,
  tags,
  selected,
}: {
  decks: Array<DeckSummary>;
  tags: Array<string>;
  selected: string | undefined;
}) => {
  const shown = selected
    ? decks.filter((deck) => deck.tags.includes(selected))
    : decks;
  return (
    <main class="list">
      {tags.length > 0 ? (
        <nav class="tags" aria-label="タグで絞り込む">
          {tags.map((tag) => (
            <MkTag key={tag}>
              <a
                href={tagHref(tag, selected)}
                aria-current={tag === selected ? "true" : undefined}
              >
                {`#${tag}`}
              </a>
            </MkTag>
          ))}
        </nav>
      ) : null}
      <div class="cards">
        {shown.map((deck) => (
          <MkCard key={deck.id}>
            <h2 slot="title">
              <a href={`/${deck.id}/`}>{deck.title}</a>
            </h2>
            {deck.tags.map((tag) => (
              <MkTag key={tag} slot="meta">{`#${tag}`}</MkTag>
            ))}
            <p>{deck.description}</p>
            <p class="meta">{`${deck.date} · ${deck.count} 枚`}</p>
          </MkCard>
        ))}
      </div>
    </main>
  );
};

export const mountList = (
  root: HTMLElement,
  decks: Array<DeckSummary>,
): void => {
  const tags = [...new Set(decks.flatMap((deck) => deck.tags))].sort();
  const wanted = new URLSearchParams(location.search).get("tag") ?? undefined;
  const selected = wanted && tags.includes(wanted) ? wanted : undefined;
  render(
    <>
      <Header />
      <List decks={decks} tags={tags} selected={selected} />
    </>,
    root,
  );
  setupHeader(root, () => [document]);
};
