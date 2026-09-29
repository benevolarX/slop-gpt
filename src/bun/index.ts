//@ts-ignore
import { BrowserWindow } from "electrobun/main";

// Create the main application window
const mainWindow = new BrowserWindow({
  title: "SLOP-GPT",
  url: "views://mainview/index.html",
  frame: {
    width: 1920,
    height: 1080,
    x: 50,
    y: 5,
  },
});

console.log("Hello Electrobun app started!", mainWindow.getPosition());
