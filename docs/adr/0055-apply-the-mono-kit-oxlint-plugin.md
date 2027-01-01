---
status: "accepted"
date: 2027-01-01
decision-makers: Taka
---

# mono-kit の oxlint のプラグインを入れる

## 背景と問題

mono-kit v0.5.0 は oxlint のプラグイン `mono-kit/oxlint` を持ち、ルール `mono-kit/valid-usage` で mk-* タグと Mk* ラッパーのタグ・属性・値・slot・親子、`querySelector` や `addEventListener` に書いたタグとイベントを部品と照らし合わせる。
Taka が「mono-kitのoxtlintも適用して」とした。

## 検討した選択肢

* ルートの `vite.config.ts` の `lint` で `mono-kit/oxlint` を登録し、`mono-kit/valid-usage` を `error` にする

## 決定

採用した選択肢:「ルートの `vite.config.ts` の `lint` で `mono-kit/oxlint` を登録し、`mono-kit/valid-usage` を `error` にする」。理由: Taka が適用するとしたため。

### 結果

* 良い点: mono-kit に無い属性やイベントを書くと `vp check` で止まる。入れたときに、mk-button の `expanded` が v0.5.0 に無い属性だと見つかった。
* どちらでもない点: プラグインを読むため、ルートの `package.json` にも mono-kit を開発用の依存として入れる。
