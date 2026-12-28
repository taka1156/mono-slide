---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# Set the site URL to slide.taka1156.site in one place

## Context and Problem Statement

OGP の画像は絶対 URL が要るので、ビルド時にサイトの URL を入れる必要がある。
公開 URL を何にするか。

## Considered Options

* 今の `https://slide.tomo05061.workers.dev/`
* 独自ドメインの slide ドメイン（`https://slide.taka1156.site/`）

## Decision Outcome

Chosen option: "`https://slide.taka1156.site/`", because Taka が slide ドメインを使うと決めたため。

### Consequences

* Good, because 設定 1 か所に書けば、og:url・og:image などの絶対 URL がそこから作られる。
* Neutral, because ドメインの設定は Taka の作業になる。
