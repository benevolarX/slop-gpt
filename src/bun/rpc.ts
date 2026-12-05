//@ts-ignore
import { BrowserView, Utils } from "electrobun/main";
import type { AppRPC } from "../shared/rpc";
import { askIA } from "./ia";
import { tools } from "./tools/index"  

interface PromptParams {
  ask: string,
  tools?: Record<string, boolean>
  gguf?: string|null
}

// Main process
async function selectModel() {
  const paths = await Utils.openFileDialog({
    allowedFileTypes: "gguf",
    canChooseFiles: true,
    canChooseDirectory: false,
    allowsMultipleSelection: false
  });
  return paths[0] ?? null;
}

export const rpc = BrowserView.defineRPC<AppRPC>({
  handlers: {
    requests: {
      prompt: async (params: PromptParams): Promise<string> => {
        let tools: Record<string, boolean> = params.tools ?? {}
        let gguf = params.gguf ?? null
        return askIA(params.ask, tools, gguf);
      },
      getToolsList: async() => {
        let rep = {}
        for (let [k, v] of Object.entries(tools)) {
          if (v) {
            rep = { ...rep, [k]: v.description }
          }
        }
        return rep
      },
      selectModel: async() => {
        let fileName = await selectModel()
        console.log("model file : ", fileName)
        return { fileName }
      }
    },
    messages: {},
  },
});
