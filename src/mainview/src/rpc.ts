//@ts-ignore
import { Electroview } from "electrobun/view";
import type { AppRPC } from "../../shared/rpc";
import { addMsg } from "./store/messages";

const TOOLS = {
  calculator: true,
  listfiles: true,
  readfile: true
}

export const rpc = Electroview.defineRPC<AppRPC>({
  maxRequestTime: 10_000,
  handlers: {
    requests: {},
    messages: {
      newMessage: ({ message }: { message: string }) => {
        if (message.startsWith("tool")) {
          addMsg(message, "tool");
        }
        else {
          addMsg(message, "ia");
        }
      },
    },
  },
});

export async function sendToAI(prompt: string, tools?: Record<string, boolean>, gguf?: string|null) {
  rpc?.request?.prompt({ ask: prompt, tools: tools ?? TOOLS, gguf: gguf ?? null })
  return true
}

export async function getToolsList(): Promise<Record<string, string>> {
  return await rpc?.request?.getToolsList() as Record<string, string>
}

export async function openModel(): Promise<{ fileName: string }> {
  return await rpc?.request?.selectModel()
}

const electroview = new Electroview({ rpc });
void electroview;
