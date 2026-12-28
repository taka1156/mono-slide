import { defaultAccent } from "../site.ts";

export const accents = [
  { value: "teal", label: "Teal" },
  { value: "cyan", label: "Cyan" },
  { value: "sky", label: "Sky" },
  { value: "indigo", label: "Indigo" },
  { value: "lavender", label: "Lavender" },
  { value: "orchid", label: "Orchid" },
  { value: "pink", label: "Pink" },
] as const;

const key = "mono-slide:accent";

const isAccent = (value: string | null): value is string =>
  value !== null && accents.some((accent) => accent.value === value);

export const loadAccent = (): string => {
  try {
    const value = localStorage.getItem(key);
    return isAccent(value) ? value : defaultAccent;
  } catch {
    return defaultAccent;
  }
};

export const saveAccent = (value: string): void => {
  try {
    localStorage.setItem(key, value);
  } catch {
    return;
  }
};

export const applyAccent = (doc: Document, value: string): void => {
  doc.documentElement.dataset.accent = value;
};
