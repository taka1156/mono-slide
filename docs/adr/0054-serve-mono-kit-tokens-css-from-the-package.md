---
status: "accepted"
date: 2027-01-01
decision-makers: Taka
---

# mono-kit の tokens.css はパッケージから /tokens.css として出す

## 背景と問題

部品を v0.5.0 のパッケージから使うようにした（[ADR-0053](0053-use-mono-kit-v0-5-0-hono-wrappers.md)）あとも、一覧とデッキのページ（layout）とスライドの枠（frame.html）は `tokens.css` を `/cp/` から読んでいた。
`/cp/` は mono-kit の最新版なので、部品とトークンの版がずれることがある。frame.html はスクリプトのない素の HTML で、パッケージの CSS を JS から読み込めない。

## 検討した選択肢

* パッケージの `mono-kit/tokens.css` を Hono のルートで `/tokens.css` として返し、ビルド時に書き出す
* `/cp/` から読み込むままにする

## 決定

採用した選択肢:「パッケージの `mono-kit/tokens.css` を Hono のルートで `/tokens.css` として返し、ビルド時に書き出す」。理由: Taka が「パッケージから出す」としたため。

### 結果

* 良い点: layout と frame.html の両方が、部品と同じ版のトークンを読む。
* 良い点: OGP 画像と同じく SSG で書き出すので、`vp dev` でも `vp build` でも同じパスで読める。
* 悪い点: `mono-kit.taka1156.site` の `/cp/` に上がったトークンの変更は、依存の版を上げるまで反映されない。

## 補足

- ファイルは OGP のフォント（[ADR-0027](0027-load-ogp-fonts-from-fontsource.md)）と同じく、`createRequire` で `mono-kit/tokens.css` の場所を引いて読む（`apps/frontend/src/tokens.ts`）。
