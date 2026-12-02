//import { fileURLToPath } from "node:url";
import path from "node:path";
import { getLlama, LlamaChatSession } from "node-llama-cpp";
import { send } from "./utils";
import { calculator, listfiles, readfile } from "./tools/index";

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

const fns = {
  calculator: calculator,
  listfiles: listfiles,
  readfile: readfile,
};
/*
export async function loadModel({ url }: { url: string }) {
  return true
}
*/
export async function askIA(ask: string, tools: Record<string, boolean> = {}): Promise<void> {
  let functions = Object.fromEntries(Object.entries(fns).filter(([key]) => tools[key] === true)) as Partial<typeof fns>;
  send("tools autorisés : " + Object.keys(functions).join(' '))
  await session.promptWithMeta(ask, { functions }).then((result) => {
    console.log("Stop reason:", result.stopReason);
    send(result.responseText);
  });
}
