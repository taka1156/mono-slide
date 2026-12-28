import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { decksDir } from "./decks.ts";
import { createId } from "./id.ts";

let id = createId();
while (existsSync(join(decksDir, id))) {
  id = createId();
}
const dir = join(decksDir, id);
mkdirSync(dir, { recursive: true });
const now = new Date();
const date = [
  now.getFullYear(),
  String(now.getMonth() + 1).padStart(2, "0"),
  String(now.getDate()).padStart(2, "0"),
].join("-");
const meta = {
  id,
  title: "",
  description: "",
  date,
  tags: [],
};
writeFileSync(join(dir, "deck.json"), `${JSON.stringify(meta, null, 2)}\n`);
writeFileSync(
  join(dir, "slides.html"),
  '<section class="slide">\n  <h1></h1>\n</section>\n',
);
process.stdout.write(`${relative(process.cwd(), dir)}\n`);
