---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# OGP 画像はビルド時に satori と resvg で作る

## 背景と問題

最初の Hono のスライドでは、OGP 画像を Python の Pillow で描いたが、その描画スクリプトは残っていない。
デッキごとの OGP 画像をどう作るか。

## 検討した選択肢

* ビルド時に deck.json から satori と resvg で自動生成する
* Worker がアクセス時に描く
* 依存を入れず、デッキごとに ogp.png を置いておく（画像はその都度 AI か手で作る）

## 決定

採用した選択肢:「ビルド時に deck.json から satori と resvg で自動生成する」。理由: Taka がビルド時の自動生成を選んだため。

### 結果

* 良い点: デッキを足すたびに画像を作る手間がない。
* 良い点: Worker の処理が増えない。
* 悪い点: satori と resvg という新しい依存が入る。

## 補足

- OGP のタグは枠の HTML に出す。og:url と og:image は公開 URL（[ADR-0014](0014-set-site-url-in-one-place.md)）を使った絶対 URL にする。最初のスライドでは og:image を仮の値のまま公開して画像が出なかった。
