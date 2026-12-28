import { expect, test } from "vite-plus/test";
import { checkMeta } from "../src/meta.ts";

const id = "bXrjrMCbb23vgmN_b2Cd8";
const valid = {
  id,
  title: "Title",
  description: "Description",
  date: "2026-12-28",
  tags: ["hono"],
};

test("accepts the five fields", () => {
  expect(checkMeta(valid, id)).toEqual({ ok: true, meta: valid });
});

test("rejects an unknown field", () => {
  expect(checkMeta({ ...valid, author: "me" }, id).ok).toBe(false);
});

test("rejects an id that does not match the folder", () => {
  expect(checkMeta(valid, "aaaaaaaaaaaaaaaaaaaaa").ok).toBe(false);
});

test("rejects an empty title or description", () => {
  expect(checkMeta({ ...valid, title: " " }, id).ok).toBe(false);
  expect(checkMeta({ ...valid, description: "" }, id).ok).toBe(false);
});

test("rejects a date that does not exist", () => {
  expect(checkMeta({ ...valid, date: "2026-02-30" }, id).ok).toBe(false);
  expect(checkMeta({ ...valid, date: "2026/12/28" }, id).ok).toBe(false);
});

test("rejects tags that are not non-empty strings", () => {
  expect(checkMeta({ ...valid, tags: "hono" }, id).ok).toBe(false);
  expect(checkMeta({ ...valid, tags: [""] }, id).ok).toBe(false);
});

test("rejects a value that is not an object", () => {
  expect(checkMeta([], id).ok).toBe(false);
});
