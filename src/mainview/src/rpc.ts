//@ts-ignore
import { Electroview } from "electrobun/view";
import type { AppRPC } from "../../shared/rpc";
import { addMsg } from "./hooks/messages"

export const rpc = Electroview.defineRPC<AppRPC>({
  maxRequestTime: 10_000,
  handlers: {
    requests: {
    },
    messages: {
      newMessage: ({ message }: { message: string}) => {
        addMsg(message)
      },
    },
  },
});
const electroview = new Electroview({ rpc });
void electroview;
