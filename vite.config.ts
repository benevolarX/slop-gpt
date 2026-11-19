//import { defineConfig, lazyPlugins } from "vite-plus";
import { defineConfig } from "vite";
import solidPlugin from "@solidjs/vite-plugin";
import { resolve } from "node:path";
import { electrobunViteAliases } from "./.hutch/devkit/api/config/electrobun-vite.ts";

export default defineConfig({
  plugins: [solidPlugin()],
  resolve: {
    alias: electrobunViteAliases(resolve(import.meta.dirname, ".hutch/devkit")),
  },
  root: "src/mainview",
  build: {
    outDir: "../../dist",
    emptyOutDir: true,
  },
  server: {
    port: 5173,
    strictPort: true,
  },
});

/*
export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  fmt: {
    //ignorePatterns: ["* * /*.md", "** / *.rs"],
  },
  lint: {
    plugins: ["typescript", "unicorn", "oxc"],
    categories: {
      correctness: "error",
    },
    options: {
      typeAware: true,
      typeCheck: true,
    },
    rules: {
      "typescript/no-floating-promises": "error",
      "typescript/no-misused-promises": "error",
      "vite-plus/prefer-vite-plus-imports": "error",
    },
    env: {
      builtin: true,
    },
    //ignorePatterns: ["** / *.md", "* * / *.rs"],
    jsPlugins: [
      {
        name: "vite-plus",
        specifier: "vite-plus/oxlint-plugin",
      },
    ],
  },
  plugins: [solid()],
  //plugins: lazyPlugins(() => [solidPlugin()]),
  resolve: {
    alias: electrobunViteAliases(resolve(import.meta.dirname, ".hutch/devkit")),
    //alias: electrobunViteAliases(resolve(__dirname, ".hutch/devkit")),
  },
  root: "src/mainview",
  build: {
    outDir: "../../dist",
    emptyOutDir: true,
    //assetsDir: "assets",
    //rollupOptions: {
    //  external: ["fs", "path"], // Pour éviter les erreurs avec Bun
    //},
  },
  server: {
    port: 5173,
    strictPort: true,
    //proxy: {
    //  "/api": {
    //    changeOrigin: true,
    //    target: "http://localhost:3001"
    //  }
    //}
  },
});
*/
