//
//import SlopMenuAside from "./components/slop-menu-aside/index";
//import SlopFooter from "./components/slop-footer/index";
//import { Electroview } from "electrobun/view";
import { createSignal } from "solid-js";
import { For } from "@solidjs/web";
import { messages, addMsg } from "./hooks/messages";
import { sendToAI } from "./rpc";
import MessageMD from "./components/msgmd";
import { ToolsList } from "./components/toolslist";
import "./app.css";

export default function App() {
  let champ!: HTMLTextAreaElement;
  const [ready, setReady] = createSignal(true);

  const send = async () => {
    let message = "";
    let p = document.getElementById("my-prompt") as HTMLInputElement;
    if (p) {
      message = p.value;
      p.value = "";
      console.log("me : ", message);
      addMsg(message);
    }
    setReady(false);
    sendToAI(message).then(_ => setReady(true))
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
            <form class="prompt-form">
              <fieldset>
                <legend>tools</legend>
                <ToolsList/>
              </fieldset>
              
              <fieldset>
                <legend>prompt</legend>
                <textarea
                  id="my-prompt"
                  ref={(element) => (champ = element)}
                  class="prompt-textarea"
                  placeholder="tapez votre question ici"
                ></textarea>
              </fieldset>

              <fieldset>
                <legend>actions</legend>
                <input
                  type="button"
                  value={"envoyer"}
                  onClick={[send, champ.value]}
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
