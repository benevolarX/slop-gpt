import { mainWindow } from "./index";

export const send = (msg: string = "") => {
  console.log("msg back : ", msg);
  mainWindow.webview.rpc?.send.newMessage({
    message: msg,
  });
};
