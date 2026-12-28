import devServer from "@hono/vite-dev-server";
import ssg from "@hono/vite-ssg";
import { defineConfig } from "vite-plus";

const entry = "src/index.tsx";

export default defineConfig({
  plugins: [
    ssg({ entry }),
    devServer({
      entry,
      exclude: [/^\/src\/.+/, /^\/@.+/, /^\/node_modules\/.*/],
    }),
  ],
  build: {
    rollupOptions: {
      input: ["src/client/main.tsx"],
      output: { entryFileNames: "assets/[name].js" },
    },
  },
});
