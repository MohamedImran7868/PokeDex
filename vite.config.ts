import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA, type VitePWAOptions } from "vite-plugin-pwa";
import path from "path";

type RuntimeCaching = NonNullable<
  NonNullable<VitePWAOptions["workbox"]>["runtimeCaching"]
>[number];

const DAY_SECONDS = 24 * 60 * 60;

/**
 * Keeps the most recently used responses of one kind for offline use.
 * Requests are made with CORS, because browsers charge several megabytes of
 * storage for each picture cached without it.
 */
function keepRecent(
  cacheName: string,
  urlPattern: RegExp,
  handler: "CacheFirst" | "StaleWhileRevalidate",
  maxEntries: number
): RuntimeCaching {
  return {
    urlPattern,
    handler,
    options: {
      cacheName,
      cacheableResponse: { statuses: [200] },
      expiration: {
        maxEntries,
        maxAgeSeconds: 60 * DAY_SECONDS,
        purgeOnQuotaError: true,
      },
      fetchOptions: { mode: "cors", credentials: "omit" },
    },
  };
}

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
    VitePWA({
      registerType: "autoUpdate",
      injectRegister: "script-defer",
      includeAssets: ["icon.svg", "apple-touch-icon.png"],
      manifest: {
        name: "Pokédex",
        short_name: "Pokédex",
        description:
          "Browse animated Pokémon, watch them evolve, compare stats and build a team.",
        theme_color: "#ee1515",
        background_color: "#0b1120",
        display: "standalone",
        icons: [
          { src: "icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "icon-512.png", sizes: "512x512", type: "image/png" },
          {
            src: "icon-maskable-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
      },
      workbox: {
        // Take over the first visit too, so pages viewed during it are kept.
        skipWaiting: true,
        clientsClaim: true,
        runtimeCaching: [
          keepRecent(
            "pokeapi",
            /^https:\/\/pokeapi\.co\/api\//,
            "StaleWhileRevalidate",
            400
          ),
          // Artwork first: lists load many small sprites, which must not push out viewed pages.
          keepRecent(
            "artwork-and-cries",
            /^https:\/\/raw\.githubusercontent\.com\/PokeAPI\/.*(official-artwork|cries).*/,
            "CacheFirst",
            200
          ),
          keepRecent(
            "sprites",
            /^https:\/\/raw\.githubusercontent\.com\/PokeAPI\/sprites\/.*/,
            "CacheFirst",
            600
          ),
          keepRecent(
            "fonts",
            /^https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/,
            "StaleWhileRevalidate",
            30
          ),
        ],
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
