//@ts-ignore
import { BrowserView } from "electrobun/main";
import type { AppRPC } from "../shared/rpc";
import { askIA } from "./ia";
import { tools } from "./tools/index"  

interface PromptParams {
  ask: string,
  tools?: Record<string, boolean>
}

export const rpc = BrowserView.defineRPC<AppRPC>({
  handlers: {
    requests: {
      prompt: async (params: PromptParams): Promise<string> => {
        let tools: Record<string, boolean> = params.tools ?? {}
        // todo : askAI(prompt, tool_list)
        return askIA(params.ask, tools);
      },
      getToolsList: async() => {
        let rep = {}
        for (let [k, v] of Object.entries(tools)) {
          if (v) {
            rep = { ...rep, [k]: v.description }
          }
        }
        return rep
      }
    },
    messages: {},
  },
});
