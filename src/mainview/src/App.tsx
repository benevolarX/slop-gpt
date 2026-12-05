//
//import SlopMenuAside from "./components/slop-menu-aside/index";
//import SlopFooter from "./components/slop-footer/index";
//import { Electroview } from "electrobun/view";
import { createSignal } from "solid-js";
import { For } from "@solidjs/web";
import { messages, addMsg } from "./store/messages";
import { getToolsList, sendToAI } from "./rpc";
import MessageMD from "./components/msgmd";
import { ToolsList, type ToolState } from "./components/toolslist";
import { SlopTextarea } from "./components/slop-textarea";
import { SlopModel } from "./components/slop-model";
import "./app.css";

export default function App() {
  //let champ!: HTMLTextAreaElement;
  const [ready, setReady] = createSignal(true);
  const [textarea, setTextarea] = createSignal("");
  const [checked, setChecked] = createSignal<{ [key: string]: ToolState }>(() => {
    return getToolsList().then(r => {
      let rep: Record<string, ToolState> = {}
      for (let [n, desc] of Object.entries(r)) {
        rep = { ...rep, [n]: { desc, enable: false }}
      }
      return rep
    })
  });
  const [model, setModel] = createSignal<string|null>(null)

  const send = async (msg: string, tools: { [key: string]: ToolState }, gguf: string|null) => {
    console.log("send ai tools", JSON.stringify(tools))
    if (msg != "") {
      console.log("me : ", msg);
      setTextarea("")
      addMsg(msg);
    }
    setReady(false);
    let t = {}
    for (let [k, v] of Object.entries(tools)) {
      t = { ...t, [k]: v.enable }
    }
    sendToAI(msg, t, gguf).then(_ => setReady(true))
  };

  const handleSubmit = (e: SubmitEvent) => {
    e.preventDefault();
    console.log("checked", JSON.stringify(checked()))
    send(textarea(), checked(), model());
  };

  return (
    <div class="page">
      <header class="section-title">
        <h1 class="title"> SLOP-GPT </h1>
      </header>

      <main class="prompt-container">
        <div class="prompt-messages">
          <For each={messages}>{(msg) => <MessageMD msg={msg}/>}</For>
        </div>
      </main>

      <footer class="slop-footer">
        <form class="prompt-form" onSubmit={handleSubmit}>
          <SlopModel model={model} setModel={setModel} />
          <ToolsList value={checked()} setChecked={setChecked} />
          <SlopTextarea value={textarea()} onChange={setTextarea} />
          <fieldset>
            <legend>actions</legend>
            <input
              type="submit"
              value={"envoyer"}
              disabled={!ready()}
            />
            <input type="button" value={"annuler"} disabled={ready()} />
          </fieldset>
        </form>
      </footer>
    </div>
  );
}
