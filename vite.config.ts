/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import { viteEnvs } from "vite-envs";
import { tanstackRouter } from "@tanstack/router-vite-plugin";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
    plugins: [
        tanstackRouter({
            target: "react",
            autoCodeSplitting: true
        }),
        react({
            babel: {
                plugins: ["babel-plugin-react-compiler"]
            }
        }),
        viteEnvs({
            declarationFile: ".env"
        })
    ],
    resolve: {
        alias: {
            components: path.resolve(import.meta.dirname, "src/components"),
            hooks: path.resolve(import.meta.dirname, "src/hooks"),
            utils: path.resolve(import.meta.dirname, "src/utils"),
            types: path.resolve(import.meta.dirname, "src/types"),
            pages: path.resolve(import.meta.dirname, "src/pages"),
            models: path.resolve(import.meta.dirname, "src/models"),
            routes: path.resolve(import.meta.dirname, "src/routes"),
            themes: path.resolve(import.meta.dirname, "src/themes"),
            "todos-api": path.resolve(import.meta.dirname, "src/todos-api"),
            constantes: path.resolve(import.meta.dirname, "src/constantes"),
            assets: path.resolve(import.meta.dirname, "src/assets"),
            styles: path.resolve(import.meta.dirname, "src/styles"),
            store: path.resolve(import.meta.dirname, "src/store")
        }
    },
    test: {
        environment: "jsdom",
        globals: true,
        setupFiles: "./vitest.setup.ts",
        coverage: {
            reporter: ["lcovonly"],
            reportsDirectory: "./coverage"
        },
        include: ["**/*.test.ts", "**/*.test.tsx"]
    }
});
