---
status: "accepted"
date: 2027-01-02
decision-makers: Taka
---

# トップページの OGP は AI に限らない説明にし、デッキと同じカードの画像を付ける

## 背景と問題

トップページ（一覧）の説明は「AI が書いた HTML と SVG のスライドを集めたサイト」で、OGP 画像はなく小さいカード（`summary`）で出ていた。
サイトは AI に書かせたスライドに限らないので、もう少し汎用的な説明にしたい。

## 検討した選択肢

* 説明を「Taka の個人スライドを管理するサイト」にし、デッキと同じカードの `/ogp.png` を付ける
* 説明を「HTML と SVG で書いたスライドを集めたサイト」にし、画像はなしのままにする

## 決定

採用した選択肢:「説明を「Taka の個人スライドを管理するサイト」にし、デッキと同じカードの `/ogp.png` を付ける」。理由: Taka が画像はデッキと同じカードにするとし、説明は「Taka の個人スライド」で、集めるより管理するくらいだとしたため。

### 結果

* 良い点: トップページも大きいカード（`summary_large_image`）で出る。
* 良い点: デッキの OGP 画像と同じ仕組み（[ADR-0009](0009-generate-ogp-images-at-build-with-satori-and-resvg.md)、[ADR-0038](0038-design-the-ogp-card.md)）で作れる。
* どちらでもない点: トップのカードは大きい文字がサイト名なので、上の小さいサイト名とタグ欄は出さない。

## 補足

- 説明は meta description、og:description、twitter:description と OGP 画像で共通にする。
- 画像の大きい文字は、Taka が「MonoSlide にして」としたので、ヘッダーのロゴと同じ「MonoSlide」にする。
- Taka が「揃える」としたので、サイト名（`apps/frontend/src/site.ts` の `siteName`）も「mono-slide」から「MonoSlide」にする。title タグ、og:title、og:site_name、デッキの OGP 画像の小さいサイト名もこれになる。
