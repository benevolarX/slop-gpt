//import { fileURLToPath } from "node:url";
import path from "node:path";
import { getLlama, LlamaChatSession, defineChatSessionFunction, type Token } from "node-llama-cpp";
import { evaluate, format } from "mathjs";
import { mainWindow } from "./index"

const EXT = "gguf";
const NAME = "Qwen3.5-9B.Q4_K_M";
const LLM = "C:\\Users\\victo\\Documents\\0_PROJETS\\_BAC_A_SABLE\\AI_MODELS\\Qwen3.5-9B.Q4_K_M.gguf";
const __dirname = path.dirname(LLM);
// const __dirname = path.dirname(fileURLToPath(import.meta.url));

const llama = await getLlama({ gpu: "vulkan" });

const model = await llama.loadModel({
  // modelPath: path.join(__dirname, "modeles", `${NAME}.${EXT}`),
  modelPath: path.join(__dirname, `${NAME}.${EXT}`),
});
const context = await model.createContext();

const session = new LlamaChatSession({
  contextSequence: context.getSequence(),
});

const send = (msg: string = "") => {
  console.log("msg back : ", msg)
  mainWindow.webview.rpc?.send.newMessage({
    message: msg,
  })
}

const functions = {
  listfiles: defineChatSessionFunction({
    description: "Liste les fichiers accessibles en lecture",
    async handler() {
      send("tool call : list files")
      return JSON.stringify({ ok: true, val: ['tom.txt', 'sam.txt', 'bob.txt'] })
    }
  }),
  readfile: defineChatSessionFunction({
    description: "",
    params: {
      type: "object",
      properties: {
        filename: {
          type: "string",
          description: "nom du fichier avec extension à lire"
        }
      }
    },
    async handler({ filename }) {
      send("tool call read file : " + filename)
      switch (filename) {
        case "bob.txt": {
          return JSON.stringify({ ok: true, val: "il y a de la boue sur mes chaussures" })
        }
        case "sam.txt": {
          return JSON.stringify({ ok: true, val: "le secret de bob : il a 2 chats" })
        }
        case "tom.txt": {
          return JSON.stringify({ ok: true, val: "sam connait le secret de bob" })
        }
        default: {
          return JSON.stringify({ ok: false, val: "file not found" })
        } 
      }
    }
  }),
  calculator: defineChatSessionFunction({
    description: "Évalue une expression mathématique (ex: '2 * (3 + 4) ^ 2', 'sqrt(144)'). attention utiliser le symbole '*' et non 'x' pour la multiplication",
    params: {
      type: "object",
      properties: {
        expression: {
          type: "string",
          description: "L'expression mathématique à calculer",
        },
      },
      required: ["expression"],
    },
    async handler({ expression }) {
      try {
        console.log("toll called for : ", expression.toString())
        send("tool is called for " + expression.toString())
        let result = evaluate(expression);
        send("result : " + result)
        let correct = format(result, { precision: 14 });
        send("result correct : " + correct)
        return JSON.stringify({ ok: true, val: Number(correct) })
      } catch (err) {
        let message = `Erreur : ${(err as Error).message}`
        send(message)
        return JSON.stringify({ ok: false, val: String(message) })
      }
    },
  }),
};
/*
export async function loadModel({ url }: { url: string }) {
  return true
}
*/
export async function askIA(ask: string): Promise<void> {
  await session.promptWithMeta(ask, { functions }).then(result => {
    console.log("Stop reason:", result.stopReason);
    send(result.responseText)
  });
}
