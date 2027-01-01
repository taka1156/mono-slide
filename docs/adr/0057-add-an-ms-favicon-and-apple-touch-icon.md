---
status: "accepted"
date: 2027-01-02
decision-makers: Taka
---

# ファビコンと apple-touch-icon は「MS」の 2 文字にする

## 背景と問題

サイトにファビコンも apple-touch-icon もなかった。どんな絵柄にし、どう作るか。

## 検討した選択肢

* 暗い背景にアクセント色の「M」の 1 文字
* 暗い背景にアクセント色の線で 16:9 のスライドの枠
* 暗い背景にアクセント色の「MS」の 2 文字

## 決定

採用した選択肢:「暗い背景にアクセント色の「MS」の 2 文字」。理由: Taka が「MS の 2 文字」としたため。

### 結果

* 良い点: ヘッダーのロゴ「MonoSlide」と結びつく。
* 悪い点: 16px のタブでは 1 文字より読みにくい。

## 補足

- 色と文字は OGP 画像と同じ（背景 `#0a0e14`、アクセント `#4fd8d0`、Noto Sans JP の太字）。
- OGP 画像と同じく satori で描き、ビルド時に `/favicon.svg`（角丸）と `/apple-touch-icon.png`（180×180、角は iOS が丸めるので四角）として書き出す（`apps/frontend/src/icon.ts`）。
