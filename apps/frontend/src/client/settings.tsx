import { render } from "hono/jsx/dom";
import { accents, applyAccent, loadAccent, saveAccent } from "./accent.ts";

const Settings = ({ current }: { current: string | undefined }) => (
  <main class="settings">
    <header class="list-head">
      <h1>設定</h1>
      <mk-link href="/">一覧</mk-link>
    </header>
    <mk-accent-picker id="accent" label="アクセントカラー">
      {accents.map((accent) => (
        <mk-accent
          key={accent.value}
          value={accent.value}
          selected={accent.value === current}
        >
          {accent.label}
        </mk-accent>
      ))}
    </mk-accent-picker>
  </main>
);

export const mountSettings = (root: HTMLElement): void => {
  const current = loadAccent();
  applyAccent(document, current);
  render(<Settings current={current} />, root);
  root.querySelector("#accent")?.addEventListener("mk-change", (event) => {
    if (!("detail" in event)) {
      return;
    }
    const detail: unknown = event.detail;
    if (
      typeof detail === "object" &&
      detail !== null &&
      "value" in detail &&
      typeof detail.value === "string"
    ) {
      saveAccent(detail.value);
      applyAccent(document, detail.value);
    }
  });
};
