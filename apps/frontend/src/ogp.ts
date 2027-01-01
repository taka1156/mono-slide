import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import type { Deck } from "@mono-slide/deck";
import { Resvg } from "@resvg/resvg-js";
import satori from "satori";

type Weight = 400 | 700;

const require = createRequire(import.meta.url);
const fontDir = join(
  dirname(require.resolve("@fontsource/noto-sans-jp/package.json")),
  "files",
);

const subsets = ["latin", "japanese"];

export const fontFamily = subsets
  .map((subset) => `Noto Sans JP ${subset}`)
  .join(", ");

const fontsOf = (weight: Weight) =>
  subsets.map((subset) => ({
    name: `Noto Sans JP ${subset}`,
    data: readFileSync(
      join(fontDir, `noto-sans-jp-${subset}-${weight}-normal.woff2`),
    ),
    weight,
    style: "normal" as const,
  }));

export const fonts = [...fontsOf(400), ...fontsOf(700)];

export const color = {
  bg: "#0a0e14",
  surface: "#111823",
  line: "#1e2d3d",
  fg: "#cdd9e5",
  fg2: "#7d8b9d",
  accent: "#4fd8d0",
};

type Style = Record<string, string | number>;

export type SatoriNode = {
  type: string;
  props: {
    style?: Style;
    children?: SatoriNode | string | Array<SatoriNode | string>;
  };
};

export const box = (
  style: Style,
  children: SatoriNode | string | Array<SatoriNode | string>,
): SatoriNode => ({ type: "div", props: { style, children } });

type Content = Pick<Deck, "title" | "description" | "tags">;

const card = (
  { title, description, tags }: Content,
  label?: string,
): SatoriNode =>
  box(
    {
      width: "1200px",
      height: "630px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: color.bg,
      fontFamily,
    },
    box(
      {
        boxSizing: "border-box",
        width: "1120px",
        height: "550px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "56px 64px",
        background: color.surface,
        border: `2px solid ${color.line}`,
        borderRadius: "28px",
      },
      [
        box({ display: "flex", flexDirection: "column" }, [
          ...(label
            ? [
                box(
                  { fontSize: "30px", color: color.accent, fontWeight: 700 },
                  label,
                ),
              ]
            : []),
          box(
            {
              marginTop: label ? "24px" : "0px",
              fontSize: "60px",
              lineHeight: 1.3,
              fontWeight: 700,
              color: color.fg,
            },
            title,
          ),
          box(
            {
              marginTop: "24px",
              fontSize: "28px",
              lineHeight: 1.5,
              color: color.fg2,
            },
            description,
          ),
        ]),
        box(
          { display: "flex", gap: "12px", flexWrap: "wrap" },
          tags.map((tag) =>
            box(
              {
                padding: "6px 20px",
                fontSize: "24px",
                color: color.fg,
                border: `2px solid ${color.line}`,
                borderRadius: "999px",
              },
              `#${tag}`,
            ),
          ),
        ),
      ],
    ),
  );

export const ogpImage = async (
  content: Content,
  label?: string,
): Promise<Uint8Array<ArrayBuffer>> => {
  const svg = await satori(card(content, label), {
    width: 1200,
    height: 630,
    fonts,
  });
  const png = new Resvg(svg, { fitTo: { mode: "width", value: 1200 } })
    .render()
    .asPng();
  return new Uint8Array(png);
};
