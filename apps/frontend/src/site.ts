export const siteUrl = "https://slide.taka1156.site/";

export const siteName = "mono-slide";

export const absolute = (path: string): string =>
  new URL(path.replace(/^\//, ""), siteUrl).toString();

export const defaultAccent = "cyan";
