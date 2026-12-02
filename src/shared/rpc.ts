//@ts-ignore
import type { RPCSchema } from "electrobun/view";

export type AppRPC = {
  // Fonctions exécutées côté Bun (back)
  bun: RPCSchema<{
    requests: {
      prompt: {
        params: { ask: string, tools?: Record<string, boolean> };
        response: { ia: string };
      };
    };
    messages: {};
  }>;
  // Fonctions exécutées côté webview (front)
  webview: RPCSchema<{
    requests: {};
    messages: {
      newMessage: {
        message: string;
      };
    };
  }>;
};
/*
export type AppRPC = {
  bun: RPCSchema<{
    requests: {
      generate: {
        params: {
          prompt: string;
          requestId: string;
        };
        response: {
          accepted: boolean;
        };
      };
    };

    messages: {};
  }>;

  webview: RPCSchema<{
    requests: {};

    messages: {
      token: {
        requestId: string;
        text: string;
      };

      generationFinished: {
        requestId: string;
      };

      generationError: {
        requestId: string;
        error: string;
      };
    };
  }>;
};
*/
