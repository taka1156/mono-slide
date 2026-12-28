import { expect, test } from "vite-plus/test";
import { createId, idPattern } from "../src/id.ts";

test("createId makes 21-character IDs that match the pattern", () => {
  const ids = Array.from({ length: 100 }, createId);
  for (const id of ids) {
    expect(id).toMatch(idPattern);
  }
  expect(new Set(ids).size).toBe(ids.length);
});
