import { defineConfig } from "vite";
import solidPlugin from "@solidjs/vite-plugin";
import { resolve } from "node:path";
import { electrobunViteAliases } from "./.hutch/devkit/api/config/electrobun-vite";

export default defineConfig({
  plugins: [solidPlugin()],
  resolve: {
    alias: electrobunViteAliases(resolve(import.meta.dirname, ".hutch/devkit")),
    //alias: electrobunViteAliases(resolve(__dirname, ".hutch/devkit")),
  },
  root: "src/mainview",
  build: {
    outDir: "../../dist",
    emptyOutDir: true,
    /*
    assetsDir: "assets",
    rollupOptions: {
      external: ["fs", "path"], // Pour éviter les erreurs avec Bun
    },*/
  },
  server: {
    port: 5173,
    strictPort: true,
    /*
    proxy: {
      "/api": {
        changeOrigin: true,
        target: "http://localhost:3001"
      }
    }*/
  },
});
