---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# vite-plus-template と同じモノレポにする

## 背景と問題

mono-slide はアプリが 1 つで、今のところ分けて配る部品はない。
一方、vite-plus-template と mono-kit は `apps/` と `packages/` を持つモノレポになっている。
リポジトリをどういう構成にするか。

## 検討した選択肢

* 1 つのパッケージにし、ルートの package.json に標準の scripts と `new` を書く
* vite-plus-template や mono-kit と同じく `apps/` にアプリを置くモノレポにし、ルートの `dev` と `build` はアプリに任せる

## 決定

採用した選択肢:「vite-plus-template や mono-kit と同じく `apps/` にアプリを置くモノレポにし、ルートの `dev` と `build` はアプリに任せる」。理由: Taka が「モノレポ」を選んだため。

### 結果

* 良い点: ほかのリポジトリと構成がそろう。
* 良い点: あとで部品を分けやすい。
* 悪い点: 今は階層が 1 つ増える。
