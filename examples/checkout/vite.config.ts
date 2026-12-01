import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

const librarySource = fileURLToPath(
  new URL("../../packages/flexvalidate/src/", import.meta.url),
);

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      { find: "flexvalidate/rules", replacement: `${librarySource}rules/index.ts` },
      { find: "flexvalidate/contracts", replacement: `${librarySource}contracts/index.ts` },
      { find: "flexvalidate", replacement: `${librarySource}index.ts` },
    ],
  },
});
