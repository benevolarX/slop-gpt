import { createSignal } from "solid-js"
//import SlopMenuAside from "./components/slop-menu-aside/index";
//import SlopFooter from "./components/slop-footer/index";
import "./app.css";
import { useToggle } from "./hooks/toggle";

export default function App() {
  const { open, toggle} = useToggle(true)
  //const [open, setOpen] = createSignal(true)

  return (
    <div class="container page">
      <header class="section haut">
        <button onClick={toggle}> S </button>
        <h1 class="title"> SLOP-GPT </h1>
      </header>

      <div class={`section principal ${open() ? "aside-open" : "aside-close"}`}>
        <aside class="menu-aside">
          burger button
        </aside>
        <main class="prompt-container">
          <div class="prompt-messages">
            <p>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Consectetur, repellat ipsum. Debitis deserunt et ipsum consectetur aperiam. Explicabo, assumenda iure, nostrum soluta dolore impedit officia vero sequi aperiam, modi ex.
            </p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Consectetur, repellat ipsum. Debitis deserunt et ipsum consectetur aperiam. Explicabo, assumenda iure, nostrum soluta dolore impedit officia vero sequi aperiam, modi ex.
            </p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Consectetur, repellat ipsum. Debitis deserunt et ipsum consectetur aperiam. Explicabo, assumenda iure, nostrum soluta dolore impedit officia vero sequi aperiam, modi ex.
            </p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Consectetur, repellat ipsum. Debitis deserunt et ipsum consectetur aperiam. Explicabo, assumenda iure, nostrum soluta dolore impedit officia vero sequi aperiam, modi ex.
            </p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Consectetur, repellat ipsum. Debitis deserunt et ipsum consectetur aperiam. Explicabo, assumenda iure, nostrum soluta dolore impedit officia vero sequi aperiam, modi ex.
            </p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Consectetur, repellat ipsum. Debitis deserunt et ipsum consectetur aperiam. Explicabo, assumenda iure, nostrum soluta dolore impedit officia vero sequi aperiam, modi ex.
            </p>
          </div>
          <footer>
            <form class="prompt-form">
              <textarea class="prompt-textarea" placeholder="tapez votre question ici" ></textarea>
              <input type="submit" value={"envoyer"}/>
              <input type="button" value={"annuler"} disabled={true} />
            </form>
          </footer>
        </main>
      </div>

      <footer class="section pied">@benevolar</footer>
    </div>
  );
}
