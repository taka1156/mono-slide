export type DeckSummary = {
  id: string;
  title: string;
  description: string;
  date: string;
  tags: Array<string>;
  count: number;
};

export type DeckData = { id: string; title: string; count: number };

const isObject = (value: unknown): value is object =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isStrings = (value: unknown): value is Array<string> =>
  Array.isArray(value) && value.every((item) => typeof item === "string");

const parseData = <T>(parse: (value: unknown) => T): T => {
  const text = document.getElementById("data")?.textContent ?? "null";
  const parsed: unknown = JSON.parse(text);
  return parse(parsed);
};

const toSummary = (item: unknown): Array<DeckSummary> =>
  isObject(item) &&
  "id" in item &&
  typeof item.id === "string" &&
  "title" in item &&
  typeof item.title === "string" &&
  "description" in item &&
  typeof item.description === "string" &&
  "date" in item &&
  typeof item.date === "string" &&
  "tags" in item &&
  isStrings(item.tags) &&
  "count" in item &&
  typeof item.count === "number"
    ? [
        {
          id: item.id,
          title: item.title,
          description: item.description,
          date: item.date,
          tags: item.tags,
          count: item.count,
        },
      ]
    : [];

export const readSummaries = (): Array<DeckSummary> =>
  parseData((value) => (Array.isArray(value) ? value.flatMap(toSummary) : []));

export const readDeckData = (): DeckData | undefined =>
  parseData((value) =>
    isObject(value) &&
    "id" in value &&
    typeof value.id === "string" &&
    "title" in value &&
    typeof value.title === "string" &&
    "count" in value &&
    typeof value.count === "number"
      ? { id: value.id, title: value.title, count: value.count }
      : undefined,
  );
