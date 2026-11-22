//@ts-ignore
import type { RPCSchema } from "electrobun/view";

export type AppRPC = {
  // Fonctions exécutées côté Bun (back)
  bun: RPCSchema<{
    requests: {
      add: {
        params: { a: number; b: number },
        response: { sum: number }
      };
    };
    messages: { rendererReady: { title: string } };
  }>;
  // Fonctions exécutées côté webview (front)
  webview: RPCSchema<{
    requests: {
      getDocumentTitle: { 
        params: {}, 
        response: string 
      }
      /*
      setProject: {
        params: { title: string },
        response: boolean
      }*/
    };
    messages:  { showStatus: { message: string } };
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