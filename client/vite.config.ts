import path from "node:path";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import { defineConfig, type Plugin } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { HOME_META } from "./src/config/seo.ts";

const injectMeta = (): Plugin => ({
  name: "inject-home-meta",
  transformIndexHtml: (html) =>
    html
      .replaceAll("%META_TITLE%", HOME_META.title)
      .replaceAll("%META_DESCRIPTION%", HOME_META.description),
});

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    injectMeta(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
  server: {
    // In dev the browser talks to Vite only, and Vite forwards /api to the backend. That
    // keeps every request same-origin, so the refresh cookie just works without CORS.
    proxy: {
      "/api": { target: "http://localhost:5000", changeOrigin: true },
    },
  },
});
