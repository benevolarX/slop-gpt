//@ts-ignore
import { BrowserView } from "electrobun/main";
import type { AppRPC } from "../shared/rpc";
import { askIA } from "./ia";

interface PromptParams {
  ask: string,
  tools?: Record<string, boolean>
}

export const rpc = BrowserView.defineRPC<AppRPC>({
  handlers: {
    requests: {
      prompt: async (params: PromptParams) => {
        let tools: Record<string, boolean> = params.tools ?? {}
        // todo : askAI(prompt, tool_list)
        return askIA(params.ask, tools);
      },
    },
    messages: {},
  },
});
