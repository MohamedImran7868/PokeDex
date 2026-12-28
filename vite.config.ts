import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  // GitHub Pages serves the site from /<repo name>/, so the deploy workflow sets this.
  base: process.env.BASE_PATH ?? "/",
  plugins: [
    react({
      jsxImportSource: "@emotion/react",
      babel: {
        plugins: ["@emotion/babel-plugin"],
      },
    }),
  ],
  resolve: {
    alias: {
      "@PokeComponent": path.resolve(__dirname, "./src/components"),
      "@PokeFeature": path.resolve(__dirname, "./src/pages"),
      "@PokeStore": path.resolve(__dirname, "./src/store"),
      "@PokeTheme": path.resolve(__dirname, "./src/theme"),
      "@PokeUtils": path.resolve(__dirname, "./src/utils"),
      "@PokeTypes": path.resolve(__dirname, "./src/types"),
      "@PokeI18n": path.resolve(__dirname, "./src/i18n"),
    },
  },
});
