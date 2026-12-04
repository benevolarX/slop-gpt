import { defineChatSessionFunction } from "node-llama-cpp";
import { send } from "../utils";

export const description = "Liste les fichiers accessibles en lecture"

export const listfiles = defineChatSessionFunction({
  description,
  async handler() {
    send("tool call : list files");
    return JSON.stringify({ ok: true, val: ["tom.txt", "sam.txt", "bob.txt"] });
  },
});

