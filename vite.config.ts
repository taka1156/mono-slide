import cloudflare from "@cloudflare/oxlint-config/vite-plus";
import { defineConfig } from "vite-plus";

export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  fmt: {
    ignorePatterns: ["**/*.md"],
    printWidth: 80,
    sortImports: { newlinesBetween: false },
  },
  lint: {
    extends: [cloudflare],
    env: cloudflare.env,
    ignorePatterns: cloudflare.ignorePatterns,
    categories: { correctness: "error" },
    plugins: ["jsx-a11y", "vitest"],
    options: { typeAware: true, typeCheck: true, denyWarnings: true },
    jsPlugins: [
      { name: "vite-plus", specifier: "vite-plus/oxlint-plugin" },
      { name: "mono-kit", specifier: "mono-kit/oxlint" },
    ],
    rules: {
      "vitest/require-mock-type-parameters": "off",
      "vitest/valid-expect": ["error", { maxArgs: 2 }],
      "vite-plus/prefer-vite-plus-imports": "error",
      "vite-plus/vitest-matcher-types": "error",
      "mono-kit/valid-usage": "error",
    },
    overrides: [
      {
        files: ["**/*.tsx"],
        rules: {
          "react/no-unknown-property": [
            "error",
            { ignore: ["class", "for", "tabindex"] },
          ],
        },
      },
    ],
  },
  test: {
    include: ["tools/*/test/**/*.test.ts"],
  },
});
