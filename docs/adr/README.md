# Decisions

mono-slide の決定記録（ADR）を置く場所。書き方と運用は [MADR 4.0.0](https://adr.github.io/madr/) を厳守する。

正本は [docs/spec.md](../spec.md) で、ADR には決定に至った議論の道筋を書く。決まりの詳細は [spec-adr スキル](../../.claude/skills/spec-adr/SKILL.md)。

## 運用

- 何かを作るたび・決めるたびに、ADR を 1 決定 1 ファイルで追加する。
- 新しい ADR は、下のテンプレートのどれかを `NNNN-title-with-dashes.md` という名前でコピーして書く。
  - `NNNN` は 0000 から続く連番。
  - ファイル名のタイトル部分は英語の小文字とダッシュで書く（MADR の決まり）。
  - タイトル、見出し、決まった言い回し、本文は日本語で書く。見出しと決まった言い回しは [spec-adr スキル](../../.claude/skills/spec-adr/SKILL.md) の対応表の訳に固定する（構成と順番は MADR 4.0.0 のまま）。
  - front matter のキーと `status` の値、ファイル名は英語のままにする。
- 先頭の front matter には `status`、`date`、`decision-makers` を書く。
  - `status` は `proposed`、`rejected`、`accepted`、`deprecated`、`superseded by ADR-NNNN` のどれか。
  - 決定を変えるときは古い ADR を消さず、新しい ADR を追加して、古い方の `status` を `superseded by ADR-NNNN` にする。
- ADR を追加したら、[docs/spec.md](../spec.md) も合わせて直す。
- MADR はフォルダを `docs/decisions` にする例を挙げているが、ここでは `docs/adr` を使う（MADR はフォルダ名を変えてよいとしている）。

## テンプレート

MADR 4.0.0 のテンプレートをそのまま置いている。

* [adr-template.md](adr-template.md) has all sections, with explanations about them.
* [adr-template-minimal.md](adr-template-minimal.md) only contains mandatory sections, with explanations about them. <!-- ### Consequences also contained, though marked as "optional" -->
* [adr-template-bare.md](adr-template-bare.md) has all sections, which are empty (no explanations).
* [adr-template-bare-minimal.md](adr-template-bare-minimal.md) has the mandatory sections, without explanations. <!-- ### Consequences also contained, though marked as "optional" -->

The MADR documentation is available at <https://adr.github.io/madr/> while general information about ADRs is available at <https://adr.github.io/>.

## 一覧

| ADR | 決定 |
| --- | --- |
| [0000](0000-use-markdown-architectural-decision-records.md) | 決定の記録に MADR 4.0.0 を使う |
| [0001](0001-embed-ai-written-html-content-in-sandboxed-iframe.md) | AI が書いた HTML の中身を sandbox 付き iframe に埋め込む（ADR-0033 で置き換え） |
| [0002](0002-limit-interaction-to-page-navigation.md) | スライドの操作はページ送りだけにし、比較は同じスライドに横に並べる |
| [0003](0003-scale-fixed-size-stage-without-scrolling.md) | 決まった大きさの舞台を画面に合わせて縮小し、スクロールを出さない（ADR-0044 で置き換え） |
| [0004](0004-separate-page-navigation-and-range-progress-bar.md) | ページ送りと range の進捗バーを別の部品にする |
| [0005](0005-load-mono-kit-from-cp.md) | mono-kit は /cp/ から読み込む（ADR-0053 で置き換え） |
| [0006](0006-add-new-components-to-mono-kit.md) | 新しく要る部品は mono-kit に足す |
| [0007](0007-use-hono-vite-plus-and-pnpm.md) | Hono、hono/jsx/dom、Vite+、pnpm を使う |
| [0008](0008-build-static-pages-with-hono-ssg.md) | Hono の SSG で静的なページを出す |
| [0009](0009-generate-ogp-images-at-build-with-satori-and-resvg.md) | OGP 画像はビルド時に satori と resvg で作る |
| [0010](0010-keep-deck-metadata-in-deck-json.md) | デッキの情報は deck.json に分ける |
| [0011](0011-use-nanoid-like-deck-ids-in-urls.md) | デッキの ID は自前の nanoid 相当にして URL に使う |
| [0012](0012-provide-list-settings-and-deck-pages.md) | 一覧・設定・デッキの 3 種類のページを置く（ADR-0050 で置き換え） |
| [0013](0013-add-new-script-to-create-decks.md) | 新しいデッキは pnpm new で作る |
| [0014](0014-set-site-url-in-one-place.md) | 公開 URL は slide.taka1156.site にし、設定 1 か所に書く |
| [0015](0015-limit-figure-colors-to-five-roles.md) | 図の色は 5 つの役割に限る |
| [0016](0016-validate-decks-at-build-and-pre-push.md) | 検品をビルドと必須の pre-push フックで行う（ADR-0022 で置き換え） |
| [0017](0017-document-deck-rules-in-a-skill.md) | 中身の決まりをスキルに書く |
| [0018](0018-make-spec-the-source-of-truth-and-document-it-in-a-skill.md) | spec を正本にし、spec と ADR の決まりをスキルに書く |
| [0019](0019-share-agent-instructions-in-agents-md.md) | エージェントへの共通の指示を AGENTS.md に書く |
| [0020](0020-write-only-skills-in-english.md) | 英語で書くのはスキルだけにする（ADR-0021 で置き換え） |
| [0021](0021-write-adr-headings-and-fixed-phrases-in-japanese.md) | ADR の見出しと決まった言い回しも日本語にする |
| [0022](0022-run-pre-push-validation-with-vite-plus-hooks.md) | 検品を Vite+ の pre-push フックとビルドで必須にする |
| [0023](0023-move-the-hono-slides-in-as-the-first-deck.md) | 最初のデッキとして Hono のスライドを移す |
| [0024](0024-build-mono-kit-components-first-and-mono-slide-in-parallel.md) | mono-kit の部品から作り始め、mono-slide を並行して進める |
| [0025](0025-add-template-dev-dependencies-and-wrangler.md) | vite-plus-template と同じ開発用の依存と wrangler を入れる |
| [0026](0026-scope-lint-overrides-and-keep-config-files-comment-free.md) | lint のルールを外すときは対象のファイルに絞り、設定ファイルにコメントを書かない |
| [0027](0027-load-ogp-fonts-from-fontsource.md) | OGP 画像の日本語フォントは @fontsource/noto-sans-jp から読み込む |
| [0028](0028-parse-deck-html-with-parse5.md) | デッキの中身の検品は parse5 で HTML を読む |
| [0029](0029-connect-hono-ssg-with-official-vite-plugins.md) | Hono の SSG は公式の Vite プラグインで vp build と vp dev につなぐ |
| [0030](0030-use-a-monorepo-like-vite-plus-template.md) | vite-plus-template と同じモノレポにする |
| [0031](0031-place-the-site-in-apps-frontend-decks-at-root-and-scripts-in-tools.md) | サイトは apps/frontend、デッキはルートの decks/、スクリプトは tools/ に置く |
| [0032](0032-define-deck-json-fields-and-slides-html.md) | deck.json の項目を 5 つにし、中身を slides.html に書く |
| [0033](0033-control-same-origin-iframe-content-directly-from-the-shell.md) | 中身はスクリプトなしの同一オリジンの iframe に入れ、枠が直接動かす |
| [0034](0034-define-slides-html-format-and-validation-rules.md) | slides.html の書き方と検品の基準を決める |
| [0035](0035-style-slides-with-shared-classes-in-frame-css.md) | slides.html の見た目は frame.css の共通のクラスで付ける |
| [0036](0036-filter-the-list-by-tag-with-query-links.md) | 一覧のタグの絞り込みは ?tag= のリンクで行う |
| [0037](0037-format-deck-files-with-vp-fmt.md) | デッキの deck.json と slides.html も vp fmt で整える |
| [0038](0038-design-the-ogp-card.md) | OGP 画像はサイト名、タイトル、説明、タグを載せたカードにする |
| [0039](0039-store-the-accent-in-local-storage.md) | アクセントカラーはブラウザの localStorage に覚える（ADR-0042 で置き換え） |
| [0040](0040-link-the-list-and-settings-pages.md) | 一覧と設定のページを互いにリンクし、デッキのページにはリンクを置かない（ADR-0047 で置き換え） |
| [0041](0041-name-the-worker-slide.md) | Worker の名前を slide にする |
| [0042](0042-default-the-accent-to-cyan.md) | アクセントカラーは localStorage に覚え、選んでいないときは cyan にする |
| [0043](0043-draw-a-frame-around-the-stage.md) | 舞台のまわりにスライドの枠を描く |
| [0044](0044-use-one-16x9-stage-in-portrait-too.md) | 舞台を 1280×720 の 1 種類にし、縦長の画面でも小さく出す |
| [0045](0045-suggest-rotating-on-narrow-portrait-screens.md) | 幅 600px 以下の縦向きの画面では、横にするよう案内を出す（ADR-0046 で置き換え） |
| [0046](0046-show-the-rotate-hint-as-a-toast.md) | 横にするよう案内は mk-toast で数秒出し、×でも消せるようにする |
| [0047](0047-add-a-hideable-header-to-the-deck-page.md) | デッキのページに、ボタンで隠せるヘッダーを置く（ADR-0050 で置き換え） |
| [0048](0048-add-the-safe-area-to-the-bottom-bar-height.md) | 下の帯の高さに、画面下の余白を足す |
| [0049](0049-recompute-the-stage-scale-with-resizeobserver.md) | 舞台の倍率は、表示領域を ResizeObserver で見張って計算し直す |
| [0050](0050-share-one-header-and-drop-the-settings-page.md) | 一覧とデッキで共通のヘッダーを使い、設定ページをなくす |
| [0051](0051-switch-the-display-mode-auto-dark-light.md) | 表示モードを自動・ダーク・ライトから選べるようにし、既定は自動にする |
| [0052](0052-shrink-the-accent-picker-on-narrow-screens.md) | 幅 760px 以下では mk-accent-picker を size="sm" にして、ヘッダーを 1 行に収める |
| [0053](0053-use-mono-kit-v0-5-0-hono-wrappers.md) | mono-kit は v0.5.0 のパッケージの Hono ラッパーで使う |
| [0054](0054-serve-mono-kit-tokens-css-from-the-package.md) | mono-kit の tokens.css はパッケージから /tokens.css として出す |
| [0055](0055-apply-the-mono-kit-oxlint-plugin.md) | mono-kit の oxlint のプラグインを入れる |
| [0056](0056-make-the-top-page-ogp-generic-with-its-own-card.md) | トップページの OGP は AI に限らない説明にし、デッキと同じカードの画像を付ける |
| [0057](0057-add-an-ms-favicon-and-apple-touch-icon.md) | ファビコンと apple-touch-icon は「MS」の 2 文字にする |
