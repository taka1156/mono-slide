import { render } from "hono/jsx/dom";
import { applyAccent, loadAccent } from "./accent.ts";
import type { DeckData } from "./data.ts";

const size = { width: 1280, height: 720 };
const framePadding = 16;
const narrowPortrait = "(orientation: portrait) and (max-width: 600px)";
const hintSeconds = 5;

const showRotateHint = (region: HTMLElement): void => {
  const toast = document.createElement("mk-toast");
  toast.setAttribute("close-label", "閉じる");
  toast.textContent = "横にすると大きく見られます";
  const timer = setTimeout(() => toast.remove(), hintSeconds * 1000);
  toast.addEventListener("mk-close", () => {
    clearTimeout(timer);
    toast.remove();
  });
  region.append(toast);
};

const Viewer = ({ deck }: { deck: DeckData }) => (
  <>
    <mk-app-bar id="head" class="deck-head">
      <a slot="brand" href="/">
        mono-slide
      </a>
      <mk-link slot="actions" href="/">
        一覧
      </mk-link>
      <mk-link slot="actions" href="/settings">
        設定
      </mk-link>
    </mk-app-bar>
    <div class="viewport">
      <div class="stage">
        <iframe
          src={`/${deck.id}/frame.html`}
          sandbox="allow-same-origin"
          title={deck.title}
          tabindex={-1}
        />
      </div>
    </div>
    <nav class="nav" aria-label="スライド送り">
      <mk-button id="prev" label="前のスライド">
        ←
      </mk-button>
      <mk-seek
        id="seek"
        value="1"
        min="1"
        max={String(deck.count)}
        label="スライドの位置"
      />
      <span id="count" class="count" />
      <mk-button id="next" label="次のスライド">
        →
      </mk-button>
      <mk-button
        id="toggle-head"
        variant="secondary"
        label="ヘッダーを隠す"
        expanded="true"
      >
        ☰
      </mk-button>
    </nav>
    <mk-toast-region id="toasts" placement="top-end" />
  </>
);

const fromHash = (): number => {
  const n = Number.parseInt(location.hash.slice(1), 10);
  return Number.isNaN(n) ? 0 : n - 1;
};

const numberFrom = (event: Event): number | undefined => {
  if (!("detail" in event)) {
    return undefined;
  }
  const detail: unknown = event.detail;
  if (typeof detail !== "object" || detail === null || !("value" in detail)) {
    return undefined;
  }
  const { value } = detail;
  return typeof value === "number" ? value : undefined;
};

export const mountDeck = (root: HTMLElement, deck: DeckData): void => {
  render(<Viewer deck={deck} />, root);
  const viewport = root.querySelector<HTMLElement>(".viewport");
  const stage = root.querySelector<HTMLElement>(".stage");
  const frame = root.querySelector("iframe");
  const seek = root.querySelector<HTMLElement>("#seek");
  const count = root.querySelector<HTMLElement>("#count");
  const prev = root.querySelector<HTMLElement>("#prev");
  const next = root.querySelector<HTMLElement>("#next");
  const head = root.querySelector<HTMLElement>("#head");
  const toggleHead = root.querySelector<HTMLElement>("#toggle-head");
  if (
    !viewport ||
    !stage ||
    !frame ||
    !seek ||
    !count ||
    !prev ||
    !next ||
    !head ||
    !toggleHead
  ) {
    return;
  }
  const accent = loadAccent();
  applyAccent(document, accent);
  let slides: Array<Element> = [];
  let index = 0;

  const show = (i: number): void => {
    const last = Math.max(0, slides.length - 1);
    index = Math.min(Math.max(i, 0), last);
    slides.forEach((slide, n) => slide.classList.toggle("active", n === index));
    seek.setAttribute("value", String(index + 1));
    count.textContent = `${index + 1} / ${slides.length}`;
    prev.toggleAttribute("disabled", index === 0);
    next.toggleAttribute("disabled", index === last);
    history.replaceState(null, "", `#${index + 1}`);
  };

  const fit = (): void => {
    viewport.style.top = head.hidden ? "0" : `${head.offsetHeight}px`;
    const w = viewport.clientWidth;
    const h = viewport.clientHeight;
    frame.width = String(size.width);
    frame.height = String(size.height);
    stage.style.width = `${size.width}px`;
    stage.style.height = `${size.height}px`;
    const room = 2 * framePadding;
    const scale = Math.min((w - room) / size.width, (h - room) / size.height);
    stage.style.setProperty("--scale", String(scale));
    stage.style.transform = `translate(-50%, -50%) scale(${scale})`;
  };

  const onKey = (event: KeyboardEvent): void => {
    if (event.target === seek) {
      return;
    }
    if (event.key === "ArrowRight" || event.key === "PageDown") {
      show(index + 1);
    } else if (event.key === "ArrowLeft" || event.key === "PageUp") {
      show(index - 1);
    }
  };

  const attach = (): void => {
    const doc = frame.contentDocument;
    if (!doc) {
      return;
    }
    applyAccent(doc, accent);
    slides = [...doc.querySelectorAll("section.slide")];
    doc.addEventListener("keydown", onKey);
    show(fromHash());
  };

  toggleHead.addEventListener("click", () => {
    head.hidden = !head.hidden;
    toggleHead.setAttribute("expanded", String(!head.hidden));
    toggleHead.setAttribute(
      "label",
      head.hidden ? "ヘッダーを出す" : "ヘッダーを隠す",
    );
    fit();
  });
  frame.addEventListener("load", attach);
  prev.addEventListener("click", () => show(index - 1));
  next.addEventListener("click", () => show(index + 1));
  seek.addEventListener("mk-input", (event) => {
    const value = numberFrom(event);
    if (value !== undefined) {
      show(value - 1);
    }
  });
  seek.addEventListener("mk-change", (event) => {
    const value = numberFrom(event);
    if (value !== undefined) {
      show(value - 1);
    }
  });
  document.addEventListener("keydown", onKey);
  const observer = new ResizeObserver(fit);
  observer.observe(viewport);
  observer.observe(head);
  fit();
  const toasts = root.querySelector<HTMLElement>("#toasts");
  if (toasts && window.matchMedia(narrowPortrait).matches) {
    showRotateHint(toasts);
  }
};
