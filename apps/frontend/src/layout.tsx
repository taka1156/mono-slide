import { raw } from "hono/html";
import type { Child } from "hono/jsx";
import { defaultAccent, siteName } from "./site.ts";

type Og = { title: string; description: string; url: string; image?: string };

const clientScript = import.meta.env.DEV
  ? "/src/client/main.tsx"
  : "/assets/main.js";

export const Layout = ({
  title,
  description,
  og,
  page,
  data,
  children,
}: {
  title: string;
  description: string;
  og: Og;
  page: "list" | "deck";
  data: unknown;
  children?: Child;
}) => (
  <>
    {raw("<!doctype html>")}
    <html lang="ja" data-accent={defaultAccent}>
      <head>
        <meta charset="utf-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover"
        />
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={siteName} />
        <meta property="og:title" content={og.title} />
        <meta property="og:description" content={og.description} />
        <meta property="og:url" content={og.url} />
        <meta property="og:locale" content="ja_JP" />
        {og.image ? (
          <>
            <meta property="og:image" content={og.image} />
            <meta property="og:image:width" content="1200" />
            <meta property="og:image:height" content="630" />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:image" content={og.image} />
          </>
        ) : (
          <meta name="twitter:card" content="summary" />
        )}
        <meta name="twitter:title" content={og.title} />
        <meta name="twitter:description" content={og.description} />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="stylesheet" href="/tokens.css" />
        <link rel="stylesheet" href="/shell.css" />
        <script type="module" src={clientScript} />
      </head>
      <body data-page={page}>
        <script
          id="data"
          type="application/json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(data).replaceAll("<", String.raw`\u003c`),
          }}
        />
        {children}
      </body>
    </html>
  </>
);
