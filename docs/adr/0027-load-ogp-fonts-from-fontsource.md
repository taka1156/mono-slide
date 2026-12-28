---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# OGP 画像の日本語フォントは @fontsource/noto-sans-jp から読み込む

## 背景と問題

OGP 画像はビルド時に satori と resvg で作る（[ADR-0009](0009-generate-ogp-images-at-build-with-satori-and-resvg.md)）。
satori は日本語を描くのにフォントのデータを渡す必要がある。
Noto Sans JP のフォントをどう用意するか。

## 検討した選択肢

* `@fontsource/noto-sans-jp` を devDependencies に入れる
* フォントファイルを一度ダウンロードしてリポジトリに置く
* ビルドのたびに Google Fonts から使う文字だけ取る

## 決定

採用した選択肢:「`@fontsource/noto-sans-jp` を devDependencies に入れる」。理由: Taka が「fontsourceを入れる」としたため。

### 結果

* 良い点: lockfile でフォントの版が固定される。
* 良い点: フォントのバイナリが git に入らず、ビルドが外部サービスに頼らない。
* どちらでもない点: woff2 が文字の範囲ごとに分かれているので、使う太さのファイルをまとめて satori に渡す。

## 補足

- ライセンスは OFL-1.1（npm の `@fontsource/noto-sans-jp` 6.0.0 で確認）。
- satori 0.67.1 は README で TTF、OTF、WOFF、WOFF2 に対応している。
