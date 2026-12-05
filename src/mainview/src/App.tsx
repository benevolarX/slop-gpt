//
//import SlopMenuAside from "./components/slop-menu-aside/index";
//import SlopFooter from "./components/slop-footer/index";
//import { Electroview } from "electrobun/view";
import { createSignal } from "solid-js";
import { For } from "@solidjs/web";
import { messages, addMsg } from "./store/messages";
import { sendToAI } from "./rpc";
import MessageMD from "./components/msgmd";
import { ToolsList, type ToolState } from "./components/toolslist";
import "./app.css";
import { SlopTextarea } from "./components/slop-textarea";

export default function App() {
  //let champ!: HTMLTextAreaElement;
  const [ready, setReady] = createSignal(true);
  const [textarea, setTextarea] = createSignal("");
  const [checked, setChecked] = createSignal<{ [key: string]: ToolState }>({});

  const send = async (msg: string, tools: { [key: string]: ToolState }) => {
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
    sendToAI(msg, t).then(_ => setReady(true))
  };

  const handleSubmit = (e: SubmitEvent) => {
    e.preventDefault();
    send(textarea(), checked());
  };

  return (
    <div class="container page">
      <header class="section haut">
        <h1 class="title"> SLOP-GPT </h1>
      </header>

      <div class={`section principal ${open() ? "aside-open" : "aside-close"}`}>
        <main class="prompt-container">
          <div class="prompt-messages">
            <For each={messages}>{(msg) => <MessageMD msg={msg}/>}</For>
          </div>
          <footer>
            <form class="prompt-form" onSubmit={handleSubmit}>
              
              <ToolsList value={checked()} onChange={setChecked} />
              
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
        </main>
      </div>
    </div>
  );
}
