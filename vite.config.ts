import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import { fileURLToPath, URL } from "node:url";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const apiProxyTarget = env.VITE_API_PROXY_TARGET || "http://localhost:3001";

  return {
    plugins: [react()],
    resolve: {
      alias: {
        "@app": fileURLToPath(new URL("./src/app", import.meta.url)),
        "@features": fileURLToPath(new URL("./src/features", import.meta.url)),
        "@shared": fileURLToPath(new URL("./src/shared", import.meta.url)),
        "@integrations": fileURLToPath(new URL("./src/integrations", import.meta.url)),
        "@state": fileURLToPath(new URL("./src/state", import.meta.url)),
        "@design-system": fileURLToPath(new URL("./src/design-system", import.meta.url)),
        "@styles": fileURLToPath(new URL("./src/styles", import.meta.url)),
        "@hooks": fileURLToPath(new URL("./src/hooks", import.meta.url)),
        "@providers": fileURLToPath(new URL("./src/providers", import.meta.url)),
        "@components": fileURLToPath(new URL("./src/components", import.meta.url)),
        "@pages": fileURLToPath(new URL("./src/pages", import.meta.url)),
        "@lib": fileURLToPath(new URL("./src/lib", import.meta.url))
      }
    },
    server: {
      proxy: {
        "/auth": {
          target: apiProxyTarget,
          changeOrigin: true,
        },
        "/health": {
          target: apiProxyTarget,
          changeOrigin: true,
        },
        "/api/v1/deep-dives": {
          target: apiProxyTarget,
          changeOrigin: true,
        },
        "/api/v1/performance-analyzer": {
          target: apiProxyTarget,
          changeOrigin: true,
        },
        // Only the episode API subpath — not the SPA's /deep-dive/:slug routes.
        "/deep-dive/episodes": {
          target: apiProxyTarget,
          changeOrigin: true,
        },
        // Admin write/read APIs — distinct from SPA /deep-dive/:slug routes.
        "/deep-dive/series": {
          target: apiProxyTarget,
          changeOrigin: true,
        },
        "/deep-dive/sections": {
          target: apiProxyTarget,
          changeOrigin: true,
        },
        "/api/v1/elements": {
          target: apiProxyTarget,
          changeOrigin: true,
        },
      },
    },
  };
});

