// @hutch cli=0.27.1 cottontail=0.7.1
//@ts-ignore
import type { ElectrobunConfig } from "electrobun";

export default {
  scripts: {
    install: ["hutch", "install", "--frozen-lockfile"],
    start: ["hutch", "electrobun", "dev"],
    dev: ["hutch", "electrobun", "dev", "--watch"],
    build: ["hutch", "electrobun", "build", "--env=stable"],
    canary: ["hutch", "electrobun", "build", "--env=canary"],
  },
  electrobun: {
    version: "2.0.2-beta.36",
  },
} satisfies ElectrobunConfig;
