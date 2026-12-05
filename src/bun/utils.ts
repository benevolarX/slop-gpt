import { mainWindow } from "./index";

export const send = (msg: string = "") => { // ajout id 
  console.log("msg back : ", msg);
  mainWindow.webview.rpc?.send.newMessage({
    message: msg,
  });
};
