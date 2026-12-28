import "hono/jsx";
import type { Child } from "hono/jsx";

type Base = {
  id?: string;
  class?: string;
  slot?: string;
  key?: string;
  children?: Child;
};

declare module "hono/jsx" {
  namespace JSX {
    interface IntrinsicElements {
      "mk-button": Base & {
        label?: string;
        disabled?: boolean;
        variant?: string;
        size?: string;
        expanded?: string;
      };
      "mk-dropdown": Base;
      "mk-menu-item": Base & { value?: string };
      "mk-seek": Base & {
        value?: string;
        min?: string;
        max?: string;
        label?: string;
      };
      "mk-link": Base & { href?: string };
      "mk-tag": Base & { selected?: boolean };
      "mk-card": Base;
      "mk-toast-region": Base & { placement?: string };
      "mk-accent-picker": Base & { label?: string };
      "mk-accent": Base & { value?: string; selected?: boolean };
    }
  }
}
