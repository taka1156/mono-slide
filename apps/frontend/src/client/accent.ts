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

export const loadAccent = (): string | undefined => {
  try {
    const value = localStorage.getItem(key);
    return isAccent(value) ? value : undefined;
  } catch {
    return undefined;
  }
};

export const saveAccent = (value: string): void => {
  try {
    localStorage.setItem(key, value);
  } catch {
    return;
  }
};

export const applyAccent = (doc: Document, value: string | undefined): void => {
  if (value) {
    doc.documentElement.dataset.accent = value;
  } else {
    delete doc.documentElement.dataset.accent;
  }
};
