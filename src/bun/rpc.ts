//@ts-ignore
import { BrowserView } from "electrobun/main";
import type { AppRPC } from "../shared/rpc";
import { askIA } from "./ia";

export const rpc = BrowserView.defineRPC<AppRPC>({
  handlers: {
    requests: {
      prompt: async ({ ask }: { ask: string }) => {
        return askIA(ask);
      },
    },
    messages: {},
  },
});
