//@ts-ignore
import { BrowserWindow, Updater } from "electrobun/main";

const DEV_SERVER_PORT = 5173;
const DEV_SERVER_URL = `http://localhost:${DEV_SERVER_PORT}`;

// Check if Vite dev server is running for HMR
async function getMainViewUrl(): Promise<string> {
  const channel = await Updater.localInfo.channel();
  if (channel === "dev") {
    try {
      await fetch(DEV_SERVER_URL, { method: "HEAD" });
      console.log(`HMR enabled: Using Vite dev server at ${DEV_SERVER_URL}`);
      return DEV_SERVER_URL;
    } catch {
      console.log("Vite dev server not running. Run 'hutch run dev:hmr' for HMR support.");
    }
  }
  return "views://mainview/index.html";
}

const url = await getMainViewUrl();
/*
const rpc = BrowserView.defineRPC<AppRPC>({
  handlers: {
    requests: {
      add: ({ a, b }) => {
        return { sum: a + b };
      },
    },
    messages: {},
  },
});
*/

const mainWindow = new BrowserWindow({
  title: "SLOP-GPT",
  url,
  frame: {
    width: 1920,
    height: 1080,
    x: 20,
    y: 20,
  },
  // rpc 
});

mainWindow.webview.on("will-navigate", (event: unknown) => {
  console.log("This view will navigate", event);
});

console.log("Solid app started!");
