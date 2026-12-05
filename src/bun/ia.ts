//import { fileURLToPath } from "node:url";
import path from "node:path";
import { getLlama, LlamaChatSession } from "node-llama-cpp";
import { send } from "./utils";
import { tools as toolList } from "./tools/index";
import { nanoid } from "nanoid"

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

export async function askIA(ask: string, tools: Record<string, boolean> = {}): Promise<string> {
  let id = nanoid()

  let functions = Object.fromEntries(Object.entries(toolList).filter(([key]) => tools[key] === true)) as Partial<typeof toolList>;
  
  send("tools autorisés : " + Object.keys(functions).join(' '))
  let fns = {}
  for (let [k, v] of Object.entries(functions)) {
    if (v) {
      fns = { ...fns, [k]: v.fn }
    }
  }
  // 
  session.promptWithMeta(ask, { functions: fns }).then((result) => {
    console.log("Stop reason:", result.stopReason);
    send(result.responseText); // id 
  });
  return id;
}
