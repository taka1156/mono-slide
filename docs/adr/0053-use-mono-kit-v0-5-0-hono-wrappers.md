---
status: "accepted"
date: 2027-01-01
decision-makers: Taka
---

# mono-kit は v0.5.0 のパッケージの Hono ラッパーで使う

## 背景と問題

mono-kit は `/cp/` の `components.js` と `tokens.css` から読み込んでいた（[ADR-0005](0005-load-mono-kit-from-cp.md)）。
mono-kit v0.5.0 は GitHub Release の tgz として配られ、部品の入口、`tokens.css`、React と Hono のラッパー、oxlint のプラグインを持つ。Taka が「mono-kit v0.5.0のモジュールを使うように変更して」とした。
クライアントは mk-* タグを hono/jsx/dom の JSX にそのまま書き、型は手書きの `jsx.d.ts` で付けていた。パッケージの部品をどの形で使うか。

## 検討した選択肢

* mk-* タグのまま書き、クライアントで `import "mono-kit"` して部品を登録する
* `mono-kit/hono` の Mk* ラッパーに書き換える

## 決定

採用した選択肢:「`mono-kit/hono` の Mk* ラッパーに書き換える」。理由: Taka が「Honoラッパーに書き換える」としたため。

### 結果

* 良い点: 部品の版が v0.5.0 に固定され、ラッパーを import すると部品が登録されるので、`/cp/components.js` の読み込みが要らなくなる。
* 良い点: props の型が mono-kit から付くので、手書きの `jsx.d.ts` を消せる。
* どちらでもない点: 属性やイベントは今まで通り id で要素を探して扱い、ラッパーのイベントのハンドラには移していない。
* 悪い点: mono-kit の更新は、依存の URL の版を上げるまで反映されない。

## 補足

- 依存は `pnpm-workspace.yaml` の catalog に `https://github.com/taka1156/mono-kit/releases/download/v0.5.0/mono-kit-0.5.0.tgz` を書き、ルート（oxlint のプラグイン用）と `apps/frontend` から `catalog:` で参照する。
- v0.5.0 の mk-button では `expanded` は `aria-expanded` 属性に対応するプロパティなので、ヘッダーを隠すボタンの開閉では `aria-expanded` を付け替える（Taka「aria-expandedに直す」）。
