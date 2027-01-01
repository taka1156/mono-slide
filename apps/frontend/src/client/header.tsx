import type { Child } from "hono/jsx";
import { render } from "hono/jsx/dom";
import {
  MkAccent,
  MkAccentPicker,
  MkButton,
  MkDropdown,
  MkMenuItem,
} from "mono-kit/hono";
import { accents, applyAccent, loadAccent, saveAccent } from "./accent.ts";
import { applyTheme, loadTheme, saveTheme } from "./theme.ts";
import type { Theme } from "./theme.ts";

const modes: Array<{ value: Theme; label: string; icon: Child }> = [
  {
    value: "",
    label: "自動",
    icon: (
      <>
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M8 20h8M12 16v4" />
      </>
    ),
  },
  {
    value: "dark",
    label: "ダーク",
    icon: <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />,
  },
  {
    value: "light",
    label: "ライト",
    icon: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </>
    ),
  },
];

const Icon = ({ icon, slot }: { icon: Child; slot?: string }) => (
  <svg
    slot={slot}
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    aria-hidden="true"
  >
    {icon}
  </svg>
);

export const Header = () => (
  <div id="head" class="bar">
    <h1>
      <a href="/">MonoSlide</a>
    </h1>
    <div class="tools">
      <MkAccentPicker id="accent" label="アクセントカラー">
        {accents.map((accent) => (
          <MkAccent key={accent.value} value={accent.value}>
            {accent.label}
          </MkAccent>
        ))}
      </MkAccentPicker>
      <MkDropdown id="mode">
        <MkButton id="mode-now" slot="trigger" variant="secondary" size="sm" />
        {modes.map((mode) => (
          <MkMenuItem key={mode.label} value={mode.value}>
            <Icon icon={mode.icon} />
            {mode.label}
          </MkMenuItem>
        ))}
      </MkDropdown>
    </div>
  </div>
);

const valueOf = (event: Event): string | undefined => {
  if (!("detail" in event)) {
    return undefined;
  }
  const detail: unknown = event.detail;
  return typeof detail === "object" &&
    detail !== null &&
    "value" in detail &&
    typeof detail.value === "string"
    ? detail.value
    : undefined;
};

const isTheme = (value: string): value is Theme =>
  modes.some((mode) => mode.value === value);

export const setupHeader = (
  root: HTMLElement,
  docs: () => Array<Document>,
): void => {
  const picker = root.querySelector("#accent");
  const dropdown = root.querySelector("#mode");
  const now = root.querySelector<HTMLElement>("#mode-now");
  const showAccent = (value: string): void => {
    for (const item of picker?.querySelectorAll("mk-accent") ?? []) {
      item.toggleAttribute("selected", item.getAttribute("value") === value);
    }
    for (const doc of docs()) {
      applyAccent(doc, value);
    }
  };
  const showTheme = (value: Theme): void => {
    const mode = modes.find((item) => item.value === value) ?? modes[0];
    if (now && mode) {
      render(<Icon slot="icon" icon={mode.icon} />, now);
      now.setAttribute("label", `表示モード：${mode.label}`);
    }
    for (const doc of docs()) {
      applyTheme(doc, value);
    }
  };
  const narrow = window.matchMedia("(max-width: 760px)");
  const fitPicker = (): void => {
    if (narrow.matches) {
      picker?.setAttribute("size", "sm");
    } else {
      picker?.removeAttribute("size");
    }
  };
  fitPicker();
  narrow.addEventListener("change", fitPicker);
  showAccent(loadAccent());
  showTheme(loadTheme());
  picker?.addEventListener("mk-change", (event) => {
    const value = valueOf(event);
    if (value !== undefined) {
      saveAccent(value);
      showAccent(value);
    }
  });
  dropdown?.addEventListener("mk-select", (event) => {
    const value = valueOf(event);
    if (value !== undefined && isTheme(value)) {
      saveTheme(value);
      showTheme(value);
    }
  });
};
