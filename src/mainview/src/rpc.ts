//@ts-ignore
import { Electroview } from "electrobun/view";
import type { AppRPC } from "../../shared/rpc";

export const rpc = Electroview.defineRPC<AppRPC>({
  maxRequestTime: 10_000,
  handlers: {
    requests: {
      setProject: (name: string) => document.title = name
    },
    messages: {},
  },
});
const electroview = new Electroview({ rpc });
void electroview;
/*
import { Electroview } from "electrobun/view";
import type { AppRPC } from "../shared/rpc";

export const rpc = Electroview.defineRPC<AppRPC>({
  maxRequestTime: 10_000,
  handlers: {
    requests: {},
    messages: {},
  },
});

export const electroview = new Electroview({ rpc });
*/
