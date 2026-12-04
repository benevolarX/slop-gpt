//@ts-ignore
import type { RPCSchema } from "electrobun/view";

export type AppRPC = {
  // Fonctions exécutées côté Bun (back)
  bun: RPCSchema<{
    requests: {
      prompt: {
        // ask => prompt
        params: { ask: string, tools?: Record<string, boolean> };
        response: { ia: string }; // return id request generated
      };
      getToolsList: {
        params: {};
        response: { tools: Record<string, string> } // name - description
      }
    };
    messages: {};
  }>;
  // Fonctions exécutées côté webview (front)
  webview: RPCSchema<{
    requests: {};
    messages: {
      newMessage: {
        // idrequest 
        message: string;
      };
      // sendToolsList
    };
  }>;
};
