export type Theme = "" | "light" | "dark";

const key = "mono-slide:theme";

const isTheme = (value: string | null): value is Theme =>
  value === "" || value === "light" || value === "dark";

export const loadTheme = (): Theme => {
  try {
    const value = localStorage.getItem(key);
    return isTheme(value) ? value : "";
  } catch {
    return "";
  }
};

export const saveTheme = (value: Theme): void => {
  try {
    localStorage.setItem(key, value);
  } catch {
    return;
  }
};

export const applyTheme = (doc: Document, value: Theme): void => {
  if (value) {
    doc.documentElement.dataset.theme = value;
  } else {
    delete doc.documentElement.dataset.theme;
  }
};
