import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { spaFallbackPlugin } from "./spaFallbackPlugin.js";

export default defineConfig(({ command }) => ({
  base: command === "build" ? "/portfolio/" : "/",
  plugins: [react(), spaFallbackPlugin()],
  test: {
    environment: "jsdom",
    setupFiles: "./src/test/setup.ts",
  },
}));
