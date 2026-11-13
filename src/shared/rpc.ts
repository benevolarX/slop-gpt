//@ts-ignore
import type { RPCSchema } from "electrobun/view";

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
