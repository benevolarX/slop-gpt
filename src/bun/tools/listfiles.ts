import { defineChatSessionFunction } from "node-llama-cpp";
import { send } from "../utils";

export const listfiles = defineChatSessionFunction({
  description: "Liste les fichiers accessibles en lecture",
  async handler() {
    send("tool call : list files");
    return JSON.stringify({ ok: true, val: ["tom.txt", "sam.txt", "bob.txt"] });
  },
});
