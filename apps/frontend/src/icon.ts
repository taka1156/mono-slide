import { Resvg } from "@resvg/resvg-js";
import satori from "satori";
import { box, color, fontFamily, fonts } from "./ogp.ts";

const size = 180;

const mark = (radius: string) =>
  box(
    {
      width: `${size}px`,
      height: `${size}px`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: color.bg,
      borderRadius: radius,
      color: color.accent,
      fontFamily,
      fontSize: "92px",
      fontWeight: 700,
      letterSpacing: "-4px",
    },
    "MS",
  );

const svgOf = (radius: string) =>
  satori(mark(radius), { width: size, height: size, fonts });

export const faviconSvg = (): Promise<string> => svgOf("36px");

export const appleTouchIcon = async (): Promise<Uint8Array<ArrayBuffer>> => {
  const png = new Resvg(await svgOf("0px"), {
    fitTo: { mode: "width", value: size },
  })
    .render()
    .asPng();
  return new Uint8Array(png);
};
