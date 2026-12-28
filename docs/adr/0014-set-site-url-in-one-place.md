---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# 公開 URL は slide.taka1156.site にし、設定 1 か所に書く

## 背景と問題

OGP の画像は絶対 URL が要るので、ビルド時にサイトの URL を入れる必要がある。
公開 URL を何にするか。

## 検討した選択肢

* 今の `https://slide.tomo05061.workers.dev/`
* 独自ドメインの slide ドメイン（`https://slide.taka1156.site/`）

## 決定

採用した選択肢:「`https://slide.taka1156.site/`」。理由: Taka が slide ドメインを使うと決めたため。

### 結果

* 良い点: 設定 1 か所に書けば、og:url・og:image などの絶対 URL がそこから作られる。
* どちらでもない点: ドメインの設定は Taka の作業になる。
