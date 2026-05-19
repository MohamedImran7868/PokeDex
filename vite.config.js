import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
export default defineConfig({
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
