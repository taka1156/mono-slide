# mono-slide 仕様

AI に書かせた HTML（SVG の図を含む）のスライドを、共通の枠に埋め込んで公開するためのサイトの仕様。
ここに書いてあることは 2026-12-28 時点で決まった内容で、それぞれの決定の理由と比べた案は [docs/adr/](adr/) にある。

## ドキュメントの運用

- この仕様（`docs/spec.md`）が正本。`docs/adr/` の ADR には、決定に至った議論の道筋を書く。（[ADR-0018](adr/0018-make-spec-the-source-of-truth-and-document-it-in-a-skill.md)）
- 何かを作るたび・決めるたびに、その決定を `docs/adr/` に ADR として 1 決定 1 ファイルで追加する。
- ADR は [MADR 4.0.0](https://adr.github.io/madr/) を厳守する。詳しくは [docs/adr/README.md](adr/README.md)。
- この決まりは英語のスキル `.claude/skills/spec-adr/SKILL.md` に書いてある。
- 英語で書くのはスキルだけで、spec と ADR は日本語で書く。ADR は構成と順番を MADR 4.0.0 どおりにし、見出しと決まった言い回しはスキルの対応表の日本語訳に固定する。front matter のキーと `status` の値、ファイル名は英語のまま。（[ADR-0020](adr/0020-write-only-skills-in-english.md)、[ADR-0021](adr/0021-write-adr-headings-and-fixed-phrases-in-japanese.md)）
- Claude Code と GitHub Copilot への共通の指示は `AGENTS.md` に書き、`CLAUDE.md` はそれを読み込むだけにする。（[ADR-0019](adr/0019-share-agent-instructions-in-agents-md.md)）
- 仕様が変わったら、ADR を追加したうえでこのファイルも直す。

## 全体の形

- スライドは「枠」と「中身」に分ける。（[ADR-0001](adr/0001-embed-ai-written-html-content-in-sandboxed-iframe.md)、[ADR-0033](adr/0033-control-same-origin-iframe-content-directly-from-the-shell.md)）
  - 枠：ページ送り、進捗バー、舞台の縮小表示、OGP など、デッキに依存しない部分。mono-slide が持つ。
  - 中身：スライド本文の HTML と SVG の図。AI に書かせる。
- 中身を HTML にするのは、SVG の図を AI に描かせるため。
- 中身は iframe に入れ、sandbox は `allow-same-origin` だけにする（中ではスクリプトが動かない）。枠が中のページを直接読んで、何枚目を出すか、全部で何枚か、キー入力を扱う。postMessage は使わない。（[ADR-0033](adr/0033-control-same-origin-iframe-content-directly-from-the-shell.md)）

## ページと URL

（[ADR-0011](adr/0011-use-nanoid-like-deck-ids-in-urls.md)、[ADR-0050](adr/0050-share-one-header-and-drop-the-settings-page.md)）

| ページ | URL | 内容 |
| --- | --- | --- |
| 一覧 | `/` | デッキの一覧。deck.json のタグで絞り込める |
| デッキ | `/<ID>/#<番号>` | 1 つのデッキ。何枚目かは `#番号` で表す |

- 公開 URL は `https://slide.taka1156.site/`。設定 1 か所に書き、og:url・og:image などの絶対 URL はそこから作る。（[ADR-0014](adr/0014-set-site-url-in-one-place.md)）

## スライドの見せ方

- 操作はページ送りだけ。スライドの中に切り替えボタンなどの操作は置かない。（[ADR-0002](adr/0002-limit-interaction-to-page-navigation.md)）
- 比較（以前と以後など）は、同じスライドの中に横に並べる。
- 舞台（スライド 1 枚の大きさ）は 1280×720（16:9）の 1 種類で、画面に合わせて舞台ごと縮小・拡大し、スクロールは出さない。縦長の画面でも同じ舞台を小さく出し、上下に余白を出す。比較はいつも左右に並べる。（[ADR-0044](adr/0044-use-one-16x9-stage-in-portrait-too.md)）
- デッキのページを開いたときに縦向きで幅が 600px 以下なら、mono-kit の mk-toast で「横にすると大きく見られます」と 5 秒出し、×でも消せるようにする。トーストは画面の右上に出す。（[ADR-0046](adr/0046-show-the-rotate-hint-as-a-toast.md)）
- 舞台の倍率は、表示領域とヘッダーを ResizeObserver で見張り、大きさが変わるたびに計算し直す。（[ADR-0049](adr/0049-recompute-the-stage-scale-with-resizeobserver.md)）
- 下の帯の高さは `calc(52px + env(safe-area-inset-bottom))` にし、画面下の余白の分を足す。（[ADR-0048](adr/0048-add-the-safe-area-to-the-bottom-bar-height.md)）
- 舞台のまわりには mono-kit の `--line` の線と `--radius-md` の角丸の枠を描き、画面の端から 16px 離す。（[ADR-0043](adr/0043-draw-a-frame-around-the-stage.md)）
- ページ送りは、前後ボタン、← → キー、`#番号` で行う。
- 進捗バーは動画プレイヤーのように操作でき、`input type="range"` で作る。ページ送りと進捗バーは別の部品として分ける。（[ADR-0004](adr/0004-separate-page-navigation-and-range-progress-bar.md)）

## デッキの形式

（[ADR-0010](adr/0010-keep-deck-metadata-in-deck-json.md)、[ADR-0011](adr/0011-use-nanoid-like-deck-ids-in-urls.md)、[ADR-0013](adr/0013-add-new-script-to-create-decks.md)）

```text
decks/
  <ID>/
    deck.json   … デッキの情報
    slides.html … スライド本文（AI が書く）
```

- デッキの情報（タイトル・説明・日付・タグなど）は deck.json に書き、中身の HTML とは分ける。一覧ページ・OGP・title タグは deck.json から作る。
- ID は nanoid 相当のものを自前で作る（`crypto.getRandomValues` を使い、依存は入れない）。フォルダ名と URL に使う。
- 検索しやすさは ID では落ちるので、deck.json にタグを入れて一覧で絞り込めるようにする。
- 新しいデッキは `pnpm new` で作る（ID を発行して `decks/<ID>/` にひな形を作る）。人間も使う。
- deck.json の項目は次の 5 つで、5 つとも必須。（[ADR-0032](adr/0032-define-deck-json-fields-and-slides-html.md)）

| 項目 | 形 | 内容 |
| --- | --- | --- |
| `id` | 文字列 | フォルダ名と同じ ID |
| `title` | 文字列 | タイトル |
| `description` | 文字列 | 説明（一覧と OGP に使う） |
| `date` | `YYYY-MM-DD` | 日付 |
| `tags` | 文字列の配列 | 一覧で絞り込むためのタグ |

## 図の色

（[ADR-0015](adr/0015-limit-figure-colors-to-five-roles.md)）

- テキストとアクセント以外の図の色は自由にしてよいが、使ってよい色は次の 5 つの役割に限る。図ごとに増やすことは原則しない。
- テキストとアクセントは mono-kit のトークンに従う。

| 役割 | 色 | 使いどころ（Hono のスライドでの例） |
| --- | --- | --- |
| 主役 | `#6aa5f5`（青） | 中心になるもの（アプリ、本体同梱のミドルウェア） |
| 相手 | `#e57fb5`（ピンク） | 相手側・外側のもの（ランタイム、別パッケージ） |
| つなぎ | `#7d8796`（灰） | つなぐ線、ハブ、補助的な箱 |
| 良い | `#5fd3a3`（緑） | うまくいく側（型が最後まで通る線） |
| 悪い | `#ef7b86`（赤） | うまくいかない側（型が切れる札や ×） |

## 検品（バリデーション）

（[ADR-0016](adr/0016-validate-decks-at-build-and-pre-push.md)、[ADR-0022](adr/0022-run-pre-push-validation-with-vite-plus-hooks.md)）

- 静的な検品を組み込み、違反があればビルドを失敗させる。
- 同じ検品をローカルの pre-push フックでも必須にする（Vite+ の仕組みに乗り、`.vite-hooks/pre-push` に置く。`prepare` はほかのリポジトリと同じ `vp config`）。
- 検品する内容（[ADR-0034](adr/0034-define-slides-html-format-and-validation-rules.md)）：
  - deck.json の形（5 つの必須項目、ID の形、タグ）
  - 構造：slides.html は `section class="slide"` を並べるだけで、`html`、`head`、`body` を書かない
  - 色：5 役割の CSS 変数と mono-kit のトークンだけ。`#…`、`rgb()`、色の名前の直書きは通さない
  - 要素：文章系（`h1`〜`h3`、`p`、`ul`・`ol`・`li`、`strong`、`em`、`code`、`span`、`div`、`table` など）と SVG の図形系（`svg`、`g`、`rect`、`circle`、`line`、`path`、`text`、`marker` など）だけ。`script`、`iframe`、`object`、`embed`、`link`、`style`、`img` と外部の URL は通さない
  - SVG の文字：舞台の単位で 16 以上
- ビルドは slides.html を、舞台の大きさと 5 役割の色などの共通の CSS で包み、iframe 用のページにする。
- 中身の HTML は parse5 で読む。（[ADR-0028](adr/0028-parse-deck-html-with-parse5.md)）
- 1 枚が舞台に収まっているかの確認は、実際に描画しないと分からないのでブラウザでの確認になり、後回しにする。

## OGP

（[ADR-0009](adr/0009-generate-ogp-images-at-build-with-satori-and-resvg.md)）

- デッキごとの OGP 画像は、ビルド時に deck.json から satori と resvg で自動生成する。
- OGP のタグ（og:title・og:description・og:url・og:image・twitter:card など）は枠の HTML に出す。読み取り側は iframe の中を見ないため。
- og:url と og:image は公開 URL を使った絶対 URL にする。
- OGP 画像の日本語フォントは Noto Sans JP で、`@fontsource/noto-sans-jp` から読み込む。（[ADR-0027](adr/0027-load-ogp-fonts-from-fontsource.md)）
- トップページの説明は「Taka の個人スライドを管理するサイト」にし、OGP 画像 `/ogp.png` はデッキと同じカードに大きくサイト名と説明を載せる（上の小さいサイト名とタグは出さない）。サイト名は「MonoSlide」で、title タグ、og:site_name、OGP 画像で共通にする。（[ADR-0056](adr/0056-make-the-top-page-ogp-generic-with-its-own-card.md)）

## 技術

（[ADR-0006](adr/0006-add-new-components-to-mono-kit.md)、[ADR-0007](adr/0007-use-hono-vite-plus-and-pnpm.md)、[ADR-0008](adr/0008-build-static-pages-with-hono-ssg.md)）

- Hono、hono/jsx/dom、Vite+、pnpm を使う。ブランチは master。
- リポジトリは vite-plus-template や mono-kit と同じモノレポにし、アプリは `apps/` に置く。ルートの `dev` と `build` はアプリに任せる。（[ADR-0030](adr/0030-use-a-monorepo-like-vite-plus-template.md)）
- サイトは `apps/frontend`、デッキはルートの `decks/`、`new` と検品のスクリプトは `tools/` に置く。ルートの `new` は `tools/` のスクリプトを呼び、`build` は `apps/frontend` に任せる。（[ADR-0031](adr/0031-place-the-site-in-apps-frontend-decks-at-root-and-scripts-in-tools.md)）
- 一覧とデッキのページは Hono の SSG（hono/ssg）でビルド時に HTML にし、ページ送りやヘッダーの切り替えだけ hono/jsx/dom で動かす。Workers の静的アセットとして配る。
- Worker の名前は `slide` にする（`apps/frontend/wrangler.jsonc` の `name`）。Workers Builds はルートディレクトリを `apps/frontend`、ビルドを `pnpm exec vp build`、デプロイを `wrangler deploy` にする。（[ADR-0041](adr/0041-name-the-worker-slide.md)）
- SSG は Hono 公式の Vite プラグイン（`@hono/vite-ssg`、`@hono/vite-dev-server`）で `vp build` と `vp dev` につなぐ。（[ADR-0029](adr/0029-connect-hono-ssg-with-official-vite-plugins.md)）
- ベースの部品は mono-kit を使い、GitHub Release の v0.5.0 のパッケージを依存に入れて、`mono-kit/hono` の Mk* ラッパーで書く。（[ADR-0053](adr/0053-use-mono-kit-v0-5-0-hono-wrappers.md)）
- mono-kit の `tokens.css` はパッケージから読み、Hono のルートで `/tokens.css` としてビルド時に書き出す。一覧とデッキのページもスライドの枠もこれを読む。（[ADR-0054](adr/0054-serve-mono-kit-tokens-css-from-the-package.md)）
- mono-kit にない部品（進捗バーのレンジ、アクセントのスウォッチ）は mono-kit に部品として足す（mono-kit 側はブランチと PR で、マージは Taka）。

- 開発用の依存として、vite-plus-template と同じ `@cloudflare/oxlint-config`、`typescript`、`@types/node` と、`wrangler` を入れる。（[ADR-0025](adr/0025-add-template-dev-dependencies-and-wrangler.md)）
- lint のルールを外すときは対象のファイルに絞る。hono/jsx のために外すルールは `**/*.tsx` の overrides に書き、全体で外すのはどこにでも当てはまるルールだけにする。設定ファイルにはコメントを書かない。（[ADR-0026](adr/0026-scope-lint-overrides-and-keep-config-files-comment-free.md)）
- lint に mono-kit の oxlint のプラグイン（`mono-kit/oxlint`）を入れ、`mono-kit/valid-usage` を `error` にする。（[ADR-0055](adr/0055-apply-the-mono-kit-oxlint-plugin.md)）

### package.json の scripts

Taka の標準の組み合わせに `new` を足す。

| script | 中身 |
| --- | --- |
| `check` | `vp check` |
| `fix` | `vp check --fix` |
| `test` | `vp test run` |
| `dev` | `vp dev` |
| `build` | `vp build` |
| `preview` | `vp preview` |
| `new` | 新しいデッキを作る |

## スキル

（[ADR-0017](adr/0017-document-deck-rules-in-a-skill.md)）

- 中身を AI に書かせるためのスキルを置き、仕様、OGP、中身のフォーマット、色の決まりを書く。

## 進め方

- 最初のデッキとして、2026-12-28 の Hono の強みのスライドを移し、図の色は 5 つの役割に当てはめる。（[ADR-0023](adr/0023-move-the-hono-slides-in-as-the-first-deck.md)）
- mono-kit の部品から作り始め、mono-slide を並行して進める。部品がデプロイされるまでは、mono-slide に仮の部品を置く。（[ADR-0024](adr/0024-build-mono-kit-components-first-and-mono-slide-in-parallel.md)）

## 実装で決めたこと

- slides.html の見た目は frame.css の共通のクラスで付け、図の役割はクラス名の末尾で表す。（[ADR-0035](adr/0035-style-slides-with-shared-classes-in-frame-css.md)）
- 一覧のタグの絞り込みは `/?tag=<タグ>` のリンクで行う。（[ADR-0036](adr/0036-filter-the-list-by-tag-with-query-links.md)）
- デッキの deck.json と slides.html も `vp fmt` で整える。（[ADR-0037](adr/0037-format-deck-files-with-vp-fmt.md)）
- OGP 画像は暗い背景にサイト名、タイトル、説明、タグを載せたカードにする。（[ADR-0038](adr/0038-design-the-ogp-card.md)）
- アクセントカラーは localStorage の `mono-slide:accent` に覚え、枠と iframe の中の両方に入れる。選んでいないときは cyan にし、SSG の html にも最初から `data-accent="cyan"` を付ける。（[ADR-0042](adr/0042-default-the-accent-to-cyan.md)）
- 一覧とデッキのページで、mono-kit のカタログと同じ見た目の共通のヘッダー（左端のメニューボタンはなし）を使う。左寄せはロゴ「MonoSlide」（一覧へのリンク）だけで、アクセントの選択（mk-accent-picker）と表示モードの選択（mk-dropdown）はまとめて右寄せにし、1 行に並べる。幅 760px 以下では mk-accent-picker に `size="sm"` を付けて色見本を小さくする（[ADR-0052](adr/0052-shrink-the-accent-picker-on-narrow-screens.md)）。設定ページはない。デッキのページでは、ヘッダーを下の帯の右端の ☰ で隠したり出したりでき、隠した状態は覚えずに毎回出した状態で開く。（[ADR-0050](adr/0050-share-one-header-and-drop-the-settings-page.md)）
- 表示モードは自動・ダーク・ライトから選べ、既定は自動。選んだモードは localStorage の `mono-slide:theme` に覚え、枠と iframe の中の両方の `data-theme` に入れる。（[ADR-0051](adr/0051-switch-the-display-mode-auto-dark-light.md)）
- ファビコンと apple-touch-icon は暗い背景にアクセント色の「MS」の 2 文字にし、ビルド時に `/favicon.svg` と `/apple-touch-icon.png` として書き出す。（[ADR-0057](adr/0057-add-an-ms-favicon-and-apple-touch-icon.md)）

## 未決のこと

- 1 枚が舞台に収まっているかをブラウザで確かめる方法。
