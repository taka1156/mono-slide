---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# アクセントカラーは localStorage に覚え、選んでいないときは cyan にする

## 背景と問題

[ADR-0039](0039-store-the-accent-in-local-storage.md) では、アクセントカラーを localStorage に覚え、何も選んでいないときは mono-kit の既定の色になるとしていた。
ところが mono-kit の tokens.css に既定の色はなく、`html` に `data-accent` のプリセットがないと `--accent` が空になる。
公開したサイトでは、一度も選んでいないときに `data-accent` を外していたため、背景が `--accent` の mk-button と、埋まった部分が `--accent` の mk-seek が透明になり、ページ送りのボタンと進捗バーが見えなかった。
選んでいないときの色をどうするか。

## 検討した選択肢

* 選んでいないときは cyan を `data-accent` に入れる
* 選んでいないときは teal を `data-accent` に入れる

## 決定

採用した選択肢:「選んでいないときは cyan を `data-accent` に入れる」。理由: Taka が「cyan」としたため。

### 結果

* 良い点: アクセントを選んだことがなくても、ボタンと進捗バーに色が付く。
* 良い点: mono-kit のトップとカタログと同じ色になる。
* どちらでもない点: 選んだ色は、これまでどおり localStorage の `mono-slide:accent` に覚え、枠と iframe の中の両方に入れる。

## 選択肢ごとの長所と短所

### cyan

* 良い点: mono-kit のサイトと見た目がそろう。

### teal

* 良い点: OGP 画像のアクセントと同じ色になる。
* 悪い点: mono-kit のサイトとは色が違う。

## 補足

- SSG で出す `html`（一覧、設定、デッキ、iframe の中のページ）にも最初から `data-accent="cyan"` を付け、スクリプトが動く前でも色が付くようにする。
