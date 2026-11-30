//import { fileURLToPath } from "node:url";
import path from "node:path";
import { getLlama, LlamaChatSession, defineChatSessionFunction, type Token } from "node-llama-cpp";
import { evaluate, format } from "mathjs";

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

const functions = {
  listfiles: defineChatSessionFunction({
    description: "Liste les fichiers accessibles en lecture",
    async handler() {
      console.log("tool call : list files")
      return "liste des fichiers: ['tom.txt', 'sam.txt', 'bob.txt']"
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
      console.log("tool call read file : ", filename)
      switch (filename) {
        case "bob.txt": {
          return "il y a de la boue sur mes chaussures EOF"
        }
        case "sam.txt": {
          return "le secret de bob : il a 2 chats EOF"
        }
        case "tom.txt": {
          return "sam connait le secret de bob EOF"
        }
        default: {
          return "file not found"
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
        console.log("tool is called for ", expression.toString());
        let result = evaluate(expression);
        console.log("result : ", result);
        let correct = format(result, { precision: 14 });
        console.log("result correct : ", correct);
        return `résultat du tool : ${String(correct)} (ne pas refaire le calcul)` ;
      } catch (err) {
        let message = `Erreur : ${(err as Error).message}`
        console.log(message)
        return String(message);
      }
      finally {
        return "error tool calling calculator"
      }
    },
  }),
};
/*
export async function loadModel({ url }: { url: string }) {
  return true
}
*/
export async function askIA(ask: string): Promise<string> {
  return await session.prompt(ask, { functions });
}
