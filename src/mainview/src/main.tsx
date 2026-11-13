import { render } from "@solidjs/web";
import App from "./App";

/*
const rpc = Electroview.defineRPC<AppRPC>({
  handlers: {
    requests: {},
    messages: {},
  },
});

const electroview = new Electroview({ rpc });
*/

render(() => <App />, document.getElementById("root")!);
