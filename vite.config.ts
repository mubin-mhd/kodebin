import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@app": fileURLToPath(new URL("./src/app", import.meta.url)),
      "@features": fileURLToPath(new URL("./src/features", import.meta.url)),
      "@shared": fileURLToPath(new URL("./src/shared", import.meta.url)),
      "@integrations": fileURLToPath(new URL("./src/integrations", import.meta.url)),
      "@state": fileURLToPath(new URL("./src/state", import.meta.url)),
      "@design-system": fileURLToPath(new URL("./src/design-system", import.meta.url)),
      "@styles": fileURLToPath(new URL("./src/styles", import.meta.url))
    }
  }
});
