//@ts-ignore
import { BrowserWindow, Updater } from "electrobun/main";
import { rpc } from "./rpc";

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

export const mainWindow = new BrowserWindow({
  title: "SLOP-GPT",
  url,
  frame: {
    width: 1280,
    height: 720,
    x: 10,
    y: 10,
  },
  rpc,
});

void mainWindow;
// console.log("Solid app started! ", mainWindow?.title ?? "title");
