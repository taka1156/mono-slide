import { idPattern } from "./id.ts";

export type DeckMeta = {
  id: string;
  title: string;
  description: string;
  date: string;
  tags: Array<string>;
};

const fields = ["id", "title", "description", "date", "tags"] as const;

const datePattern = /^\d{4}-\d{2}-\d{2}$/;

const isObject = (value: unknown): value is object =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isValidDate = (value: string): boolean => {
  if (!datePattern.test(value)) {
    return false;
  }
  const date = new Date(`${value}T00:00:00Z`);
  return (
    !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
  );
};

const nonEmpty = (value: unknown): value is string =>
  typeof value === "string" && value.trim() !== "";

export type MetaResult =
  | { ok: true; meta: DeckMeta }
  | { ok: false; errors: Array<string> };

export const checkMeta = (value: unknown, folder: string): MetaResult => {
  if (!isObject(value)) {
    return { ok: false, errors: ["deck.json must be an object"] };
  }
  const errors: Array<string> = [];
  for (const key of Object.keys(value)) {
    if (!fields.some((field) => field === key)) {
      errors.push(`deck.json has an unknown field "${key}"`);
    }
  }
  const id = "id" in value ? value.id : undefined;
  const title = "title" in value ? value.title : undefined;
  const description = "description" in value ? value.description : undefined;
  const date = "date" in value ? value.date : undefined;
  const tags = "tags" in value ? value.tags : undefined;
  if (typeof id !== "string" || !idPattern.test(id)) {
    errors.push("id must be a 21-character ID (A-Z, a-z, 0-9, _ and -)");
  } else if (id !== folder) {
    errors.push(`id "${id}" does not match the folder name "${folder}"`);
  }
  if (!nonEmpty(title)) {
    errors.push("title must be a non-empty string");
  }
  if (!nonEmpty(description)) {
    errors.push("description must be a non-empty string");
  }
  if (typeof date !== "string" || !isValidDate(date)) {
    errors.push("date must be a date written as YYYY-MM-DD");
  }
  if (!Array.isArray(tags) || !tags.every(nonEmpty)) {
    errors.push("tags must be an array of non-empty strings");
  }
  if (
    errors.length > 0 ||
    typeof id !== "string" ||
    !nonEmpty(title) ||
    !nonEmpty(description) ||
    typeof date !== "string" ||
    !Array.isArray(tags) ||
    !tags.every(nonEmpty)
  ) {
    return { ok: false, errors };
  }
  return { ok: true, meta: { id, title, description, date, tags } };
};
