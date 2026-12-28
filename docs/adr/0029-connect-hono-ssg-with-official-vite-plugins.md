---
status: "accepted"
date: 2026-12-28
decision-makers: Taka
---

# Hono の SSG は公式の Vite プラグインで vp build と vp dev につなぐ

## 背景と問題

ページは Hono の SSG で静的に出す（[ADR-0008](0008-build-static-pages-with-hono-ssg.md)）。
scripts を標準の `vp build` と `vp dev` のままにするには、Vite から hono/ssg を呼ぶ仕組みが要る。
どうつなぐか。

## 検討した選択肢

* Hono 公式の Vite プラグイン `@hono/vite-ssg` と `@hono/vite-dev-server` を devDependencies に入れる
* 自前の小さな Vite プラグインで hono/ssg の `toSSG` を呼ぶ

## 決定

採用した選択肢:「Hono 公式の Vite プラグイン `@hono/vite-ssg` と `@hono/vite-dev-server` を devDependencies に入れる」。理由: Taka が「公式プラグイン」を選んだため。

### 結果

* 良い点: ビルドと開発サーバーのつなぎを自分で書いて保守しなくてよい。
* 悪い点: 依存が 2 つ増える。

## 補足

- `@hono/vite-ssg` 0.3.3（MIT、honojs/vite-plugins）と `@hono/vite-dev-server` 0.26.1（npm で確認）。
