export const siteUrl = "https://slide.taka1156.site/";

export const siteName = "mono-slide";

export const monoKit = "https://mono-kit.taka1156.site/cp/";

export const absolute = (path: string): string =>
  new URL(path.replace(/^\//, ""), siteUrl).toString();

export const defaultAccent = "cyan";
