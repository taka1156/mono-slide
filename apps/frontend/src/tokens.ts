import { readFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

export const tokens = readFileSync(
  require.resolve("mono-kit/tokens.css"),
  "utf8",
);
