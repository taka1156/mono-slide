---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# 中身はスクリプトなしの同一オリジンの iframe に入れ、枠が直接動かす

## 背景と問題

[ADR-0001](0001-embed-ai-written-html-content-in-sandboxed-iframe.md) では、中身を sandbox 付きの iframe に入れ、枠とは postMessage でやりとりするとした。
その後、検品で中身の `script` を禁止した（[ADR-0016](0016-validate-decks-at-build-and-pre-push.md)、[ADR-0022](0022-run-pre-push-validation-with-vite-plus-hooks.md)）。
中身にスクリプトがないと、中から postMessage を送れない。
枠と中身をどうやりとりさせるか。

## 検討した選択肢

* iframe の sandbox を `allow-same-origin` だけにし（中ではスクリプトが動かない）、枠が中のページを直接読んで、何枚目を出すか、全部で何枚か、キー入力を扱う
* sandbox で `allow-scripts` を許し、ビルドが枠用の小さなスクリプトを中身に足して postMessage でやりとりする

## 決定

採用した選択肢:「iframe の sandbox を `allow-same-origin` だけにし（中ではスクリプトが動かない）、枠が中のページを直接読んで、何枚目を出すか、全部で何枚か、キー入力を扱う」。理由: Taka が「枠が直接動かす」を選んだため。

### 結果

* 良い点: 中身はスクリプトなしのままで済み、中でスクリプトが動かない。
* 良い点: postMessage のメッセージの形式を決めなくてよい。
* どちらでもない点: 中身を iframe に入れて枠と分けること、外側の CSS が中に効かないので見た目の決まりを中にも読み込むこと、OGP を枠に置くことは ADR-0001 と変わらない。

## 補足

- この決定で ADR-0001 を置き換える。
