import { defineChatSessionFunction } from "node-llama-cpp";
import { send } from "../utils";

export const description = "lire un fichier dont le nom est donné en paramètre"

export const readfile = defineChatSessionFunction({
  description,
  params: {
    type: "object",
    properties: {
      filename: {
        type: "string",
        description: "nom du fichier avec extension à lire",
      },
    },
  },
  async handler({ filename }) {
    send("tool call read file : " + filename);
    switch (filename) {
      case "bob.txt": {
        return JSON.stringify({ ok: true, val: "il y a de la boue sur mes chaussures" });
      }
      case "sam.txt": {
        return JSON.stringify({ ok: true, val: "le secret de bob : il a 2 chats" });
      }
      case "tom.txt": {
        return JSON.stringify({ ok: true, val: "sam connait le secret de bob" });
      }
      default: {
        return JSON.stringify({ ok: false, val: "file not found" });
      }
    }
  },
});
