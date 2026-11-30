//
//import SlopMenuAside from "./components/slop-menu-aside/index";
//import SlopFooter from "./components/slop-footer/index";
//@ts-ignore
import { Electroview } from "electrobun/view";
import { createSignal } from "solid-js";
import { For } from "@solidjs/web";
import { useToggle } from "./hooks/toggle";
import { messages, addMsg } from "./hooks/messages"
import { rpc } from "./rpc";
import "./app.css";

export default function App() {
  const { open, toggle } = useToggle(true);
  let champ!: HTMLTextAreaElement;

  const [ready, setReady] = createSignal(true);

  const send = async () => {
    let message = "";
    let p = document.getElementById("my-prompt") as HTMLInputElement;
    if (p) {
      message = p.value;
      p.value = "";
      console.log("p : ", message);
      addMsg(message)
      //setMessages((m) => [...m, message]);
    }
    setReady(false);
    rpc?.request?.prompt({ ask: message }).then((r: { ia: string }) => {
      //setMessages((m) => [...m, r?.ia ?? "pas de réponse"]);
      addMsg(r?.ia ?? "pas de réponse")
      setReady(true);
    });
  };

  return (
    <div class="container page">
      <header class="section haut">
        <button onClick={toggle}> S </button>
        <h1 class="title"> SLOP-GPT </h1>
      </header>

      <div class={`section principal ${open() ? "aside-open" : "aside-close"}`}>
        <aside class="menu-aside">burger button</aside>
        <main class="prompt-container">
          <div class="prompt-messages">
            <For each={messages}>{(msg) => <p>{msg.msg}</p>}</For>
          </div>
          <footer>
            <form class="prompt-form">
              <textarea
                id="my-prompt"
                ref={(element) => (champ = element)}
                class="prompt-textarea"
                placeholder="tapez votre question ici"
              ></textarea>
              <input
                type="button"
                value={"envoyer"}
                onClick={[send, champ.value]}
                disabled={!ready()}
              />
              <input type="button" value={"annuler"} disabled={ready()} />
            </form>
          </footer>
        </main>
      </div>

      <footer class="section pied">@benevolar</footer>
    </div>
  );
}
