//@ts-ignore
import type { ElectrobunConfig } from "electrobun";

export default {
  app: {
    name: "solid-app",
    identifier: "slopgpt.electrobun.dev",
    version: "0.0.1",
  },
  build: {
    mainProcess: "bun",
    bun: {
      entrypoint: "src/bun/index.ts",
      external: [
        "node-llama-cpp",
        "@node-llama-cpp/*",
      ],
    },
    copy: {
      "dist/index.html": "views/mainview/index.html",
      "dist/assets": "views/mainview/assets",
    },
    watchIgnore: ["dist/**"],
    /*
    mac: {
      bundleCEF: false,
    },
    linux: {
      bundleCEF: false,
    },*/
    win: {
      bundleCEF: false,
      bundleWGPU: false,
    },
  },
} satisfies ElectrobunConfig;
